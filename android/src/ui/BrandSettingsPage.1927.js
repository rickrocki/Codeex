// Metro 1927 · BrandSettingsPage
module.exports = function(H) {
  // F1928
  function make1928(env) {
    return H.capture(function module1927(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[23] = make13590(scope);
      scope[24] = make13591(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13592(scope);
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
      const value12 = dependencies[2];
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
      const value21 = dependencies[0];
      const imported14 = metroRequire(value21);
      const get_default7 = imported14.default;
      const value22 = dependencies[9];
      const imported15 = metroRequire(value22);
      const value23 = Reflect.apply(get_default7, imported14, [imported15]);
      scope[9] = value23;
      const value24 = dependencies[0];
      const imported16 = metroRequire(value24);
      const get_default8 = imported16.default;
      const value25 = dependencies[10];
      const imported17 = metroRequire(value25);
      const value26 = Reflect.apply(get_default8, imported16, [imported17]);
      scope[10] = value26;
      const value27 = dependencies[0];
      const imported18 = metroRequire(value27);
      const get_default9 = imported18.default;
      const value28 = dependencies[11];
      const imported19 = metroRequire(value28);
      const value29 = Reflect.apply(get_default9, imported18, [imported19]);
      scope[11] = value29;
      const value30 = dependencies[0];
      const imported20 = metroRequire(value30);
      const get_default10 = imported20.default;
      const value31 = dependencies[12];
      const imported21 = metroRequire(value31);
      const value32 = Reflect.apply(get_default10, imported20, [imported21]);
      scope[12] = value32;
      const value33 = dependencies[0];
      const imported22 = metroRequire(value33);
      const get_default11 = imported22.default;
      const value34 = dependencies[13];
      const imported23 = metroRequire(value34);
      const value35 = Reflect.apply(get_default11, imported22, [imported23]);
      scope[13] = value35;
      const value36 = dependencies[0];
      const imported24 = metroRequire(value36);
      const get_default12 = imported24.default;
      const value37 = dependencies[14];
      const imported25 = metroRequire(value37);
      const value38 = Reflect.apply(get_default12, imported24, [imported25]);
      scope[14] = value38;
      const value39 = dependencies[15];
      const imported26 = metroRequire(value39);
      scope[15] = imported26;
      const value40 = [];
      const value41 = {value: "cover", labelKey: "settings.brand.backgroundFitCover"};
      value40[0] = value41;
      const value42 = {value: "contain", labelKey: "settings.brand.backgroundFitContain"};
      value40[1] = value42;
      scope[16] = value40;
      const value43 = [];
      const value44 = {value: "messages", labelKey: "settings.brand.backgroundScopeMessages"};
      value43[0] = value44;
      const value45 = {value: "page", labelKey: "settings.brand.backgroundScopePage"};
      value43[1] = value45;
      scope[17] = value43;
      const value46 = [];
      const value47 = {value: "small", labelKey: "settings.brand.font.small"};
      value46[0] = value47;
      const value48 = {value: "standard", labelKey: "settings.brand.font.standard"};
      value46[1] = value48;
      const value49 = {value: "large", labelKey: "settings.brand.font.large"};
      value46[2] = value49;
      const value50 = {value: "xlarge", labelKey: "settings.brand.font.xlarge"};
      value46[3] = value50;
      scope[18] = value46;
      const value51 = {left: "settings.brand.font.zone.left", center: "settings.brand.font.zone.center", right: "settings.brand.font.zone.right"};
      scope[19] = value51;
      const value52 = [];
      const value53 = {value: "auto", labelKey: "settings.brand.theme.auto"};
      value52[0] = value53;
      const value54 = {value: "light", labelKey: "settings.brand.theme.light"};
      value52[1] = value54;
      const value55 = {value: "dark", labelKey: "settings.brand.theme.dark"};
      value52[2] = value55;
      scope[20] = value52;
      const value56 = {nearBlack: "settings.brand.answer.color.nearBlack", darkGray: "settings.brand.answer.color.darkGray", warmBrown: "settings.brand.answer.color.warmBrown", blueGray: "settings.brand.answer.color.blueGray", darkGreen: "settings.brand.answer.color.darkGreen"};
      scope[21] = value56;
      const value57 = [];
      const value58 = {value: null, labelKey: "settings.brand.answer.weight.follow"};
      value57[0] = value58;
      const value59 = {value: "normal", labelKey: "settings.brand.answer.weight.normal"};
      value57[1] = value59;
      const value60 = {value: "bold", labelKey: "settings.brand.answer.weight.bold"};
      value57[2] = value60;
      scope[22] = value57;
      const value61 = {code: "(function BrandSettingsPageTsx1(){let[previewScrim]=this.__closure;return{opacity:previewScrim.value};})"};
      scope[25] = value61;
      scope[26] = 600;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value62 = {groupRow: null, groupLabel: null, headerActions: null, headerActionButton: null, headerAction: null, card: null, captionLabel: null, stage: null, stageName: null, scopeHint: null, editCard: null, editRow: null, column: null, slot: null, captionBand: null, caption: null, divider: null, logoWell: null, dimmed: null, backgroundColumn: null, backgroundSlot: null, backgroundImage: null, backgroundEmpty: null, previewBadge: null, previewBadgeText: null, scopeBlock: null, composerBackgroundRow: null, composerBackgroundCopy: null, composerBackgroundLabel: null, composerBackgroundHint: null, disabled: null, scopeLabel: null, answerHint: null, answerSwatchRow: null, answerFollow: null, answerFollowText: null, answerSwatch: null, customSwatch: null, answerSwatchCheck: null, segmented: null, segment: null, scopeDot: null, segmentLabel: null, nameInput: null};
      const value63 = {width: "100%", flexDirection: "row", alignItems: "center", marginTop: 8, marginBottom: 8, paddingHorizontal: 4};
      value62.groupRow = value63;
      const value64 = {fontSize: 13, fontWeight: "700"};
      value62.groupLabel = value64;
      const value65 = {marginLeft: "auto", flexShrink: 1, minWidth: 0, flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 12};
      value62.headerActions = value65;
      const value66 = {flexShrink: 1, minWidth: 0};
      value62.headerActionButton = value66;
      const value67 = {fontSize: 13, fontWeight: "600"};
      value62.headerAction = value67;
      const value68 = {width: "100%", borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 4, marginBottom: 14, overflow: "hidden"};
      value62.card = value68;
      const value69 = {marginTop: 12, marginBottom: 8, fontSize: 11, fontWeight: "700", letterSpacing: 0.6};
      value62.captionLabel = value69;
      const value70 = {height: 56, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, flexDirection: "row", alignItems: "center", gap: 7};
      value62.stage = value70;
      const value71 = {flex: 1, minWidth: 0, fontSize: 16, fontWeight: "700", letterSpacing: 0.2};
      value62.stageName = value71;
      const value72 = {marginTop: 10, marginBottom: 12, fontSize: 12, lineHeight: 17, textAlign: "center"};
      value62.scopeHint = value72;
      const value73 = {paddingVertical: 0, marginBottom: 14};
      value62.editCard = value73;
      const value74 = {flexDirection: "row", alignItems: "stretch"};
      value62.editRow = value74;
      const value75 = {flex: 1, minWidth: 0, alignItems: "center", paddingVertical: 16, gap: 10};
      value62.column = value75;
      const value76 = {width: "100%", height: 72, alignItems: "center", justifyContent: "center"};
      value62.slot = value76;
      const value77 = {minHeight: 34, width: "100%", justifyContent: "center"};
      value62.captionBand = value77;
      const value78 = {fontSize: 12, lineHeight: 16, textAlign: "center"};
      value62.caption = value78;
      const value79 = {width: null, marginVertical: 16};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value79.width = get_hairlineWidth;
      value62.divider = value79;
      const value80 = {width: 72, height: 72, borderRadius: 16, borderCurve: "continuous", alignItems: "center", justifyContent: "center"};
      value62.logoWell = value80;
      const value81 = {opacity: 0.5};
      value62.dimmed = value81;
      const value82 = {width: "100%", paddingTop: 14};
      value62.backgroundColumn = value82;
      const value83 = {width: "100%", height: 148, borderRadius: 12, borderCurve: "continuous", overflow: "hidden", alignItems: "center", justifyContent: "center"};
      value62.backgroundSlot = value83;
      const value84 = {width: "100%", height: "100%"};
      value62.backgroundImage = value84;
      const value85 = {fontSize: 13, lineHeight: 19, textAlign: "center", paddingHorizontal: 16};
      value62.backgroundEmpty = value85;
      const value86 = {position: "absolute", right: 10, bottom: 10, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5};
      value62.previewBadge = value86;
      const value87 = {fontSize: 11, fontWeight: "600"};
      value62.previewBadgeText = value87;
      const value88 = {width: "100%"};
      value62.scopeBlock = value88;
      const value89 = {minHeight: 52, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 14};
      value62.composerBackgroundRow = value89;
      const value90 = {flex: 1, gap: 4};
      value62.composerBackgroundCopy = value90;
      const value91 = {fontSize: 12, fontWeight: "600"};
      value62.composerBackgroundLabel = value91;
      const value92 = {fontSize: 12, lineHeight: 16};
      value62.composerBackgroundHint = value92;
      const value93 = {opacity: 0.45};
      value62.disabled = value93;
      const value94 = {marginTop: 14, fontSize: 12, fontWeight: "600"};
      value62.scopeLabel = value94;
      const value95 = {marginTop: 8, fontSize: 12, lineHeight: 17, textAlign: "center"};
      value62.answerHint = value95;
      const value96 = {marginTop: 8, flexDirection: "row", alignItems: "center", gap: 10};
      value62.answerSwatchRow = value96;
      const value97 = {minHeight: 34, justifyContent: "center", paddingHorizontal: 2};
      value62.answerFollow = value97;
      const value98 = {fontSize: 13, fontWeight: "600"};
      value62.answerFollowText = value98;
      const value99 = {width: 34, height: 34, borderRadius: 17, alignItems: "center", justifyContent: "center"};
      value62.answerSwatch = value99;
      const value100 = {borderWidth: 1, borderStyle: "dashed", borderColor: null};
      const value101 = dependencies[28];
      const imported27 = metroRequire(value101);
      const get_colors = imported27.colors;
      const get_border = get_colors.border;
      value100.borderColor = get_border;
      value62.customSwatch = value100;
      const value102 = {fontSize: 16, fontWeight: "700"};
      value62.answerSwatchCheck = value102;
      const value103 = {flexDirection: "row", gap: 3, marginTop: 8, padding: 3, borderRadius: 10, borderWidth: null};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value103.borderWidth = get_hairlineWidth2;
      value62.segmented = value103;
      const value104 = {flex: 1, minHeight: 34, borderRadius: 8, alignItems: "center", justifyContent: "center", paddingHorizontal: 6};
      value62.segment = value104;
      const value105 = {position: "absolute", top: 3, right: 3, width: 6, height: 6, borderRadius: 3};
      value62.scopeDot = value105;
      const value106 = {fontSize: 13, fontWeight: "600"};
      value62.segmentLabel = value106;
      const value107 = {width: "100%", height: 72, borderRadius: 16, borderCurve: "continuous", borderWidth: 1, paddingHorizontal: 10, paddingVertical: 0, fontSize: 18, fontWeight: "600", textAlign: "center", textAlignVertical: "center"};
      value62.nameInput = value107;
      const value108 = Reflect.apply(get_create, get_StyleSheet, [value62]);
      scope[27] = value108;
      return void 0;
    }, env);
  }

  // F13590 · HeaderAction
  function make13590(env) {
    return H.capture(function HeaderAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r2 = arg1;
            r4 = r10[0];
            r3 = r10[1];
            r3 = r3[16];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.c;
            r0 = 9;
            r4 = Reflect.apply(r3, r1, [r0]);
            r5 = r2.title;
            r6 = r2.colors;
            r7 = r2.onPress;
            r3 = r4[0];
            r2 = r6.primary;
            if (!(r3 === r2)) { block = 72; continue; }
            r3 = r4[1];
            block = 130; continue;
          case 72:
            r2 = r10[27];
            r8 = r2.headerAction;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r9 = r6.primary;
            r8.color = r9;
            r2[1] = r8;
            r6 = r6.primary;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r2;
            r3 = r2;
          case 130:
            r2 = r4[2];
            if (!(r2 === r3)) { block = 152; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 152; continue; }
            r6 = r4[4];
            block = 218; continue;
          case 152:
            r2 = r10[15];
            r9 = r2.jsx;
            r2 = r10[7];
            r8 = r2.default;
            r2 = {style: null, numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.85, children: null};
            r2.style = r3;
            r2.children = r5;
            r2 = Reflect.apply(r9, r1, [r8, r2]);
            r0 = 2;
            r4[r0] = r3;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r2;
            r6 = r2;
          case 218:
            r2 = r4[5];
            if (!(r2 === r7)) { block = 248; continue; }
            r2 = r4[6];
            if (!(r2 === r6)) { block = 248; continue; }
            r2 = r4[7];
            if (!(r2 === r5)) { block = 248; continue; }
            r2 = r4[8];
            block = 340; continue;
          case 248:
            r3 = r10[15];
            r9 = r3.jsx;
            r3 = r10[4];
            r8 = r3.TouchableOpacity;
            r3 = {style: null, onPress: null, activeOpacity: 0.7, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 6, children: null};
            r10 = r10[27];
            r10 = r10.headerActionButton;
            r3.style = r10;
            r3.onPress = r7;
            r3.accessibilityLabel = r5;
            r3.children = r6;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r5;
            r0 = 8;
            r4[r0] = r3;
            r2 = r3;
          case 340:
            return r2;
        }
      }
    }, env);
  }

  // F13591 · SectionHeader
  function make13591(env) {
    return H.capture(function SectionHeader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r14 = H.scope(env);
            r4 = arg1;
            r6 = r11[0];
            r5 = r11[1];
            r5 = r5[16];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 11;
            r6 = Reflect.apply(r5, r1, [r0]);
            r7 = r4.title;
            r5 = r4.colors;
            r14[0] = r5;
            r9 = r4.actions;
            r8 = r6[0];
            r4 = r5.textMuted;
            if (!(r8 === r4)) { block = 80; continue; }
            r10 = r6[1];
            block = 138; continue;
          case 80:
            r4 = r11[27];
            r8 = r4.groupLabel;
            r4 = [];
            r4[0] = r8;
            r8 = {color: null};
            r12 = r5.textMuted;
            r8.color = r12;
            r4[1] = r8;
            r8 = r5.textMuted;
            r0 = 0;
            r6[r0] = r8;
            r0 = 1;
            r6[r0] = r4;
            r10 = r4;
          case 138:
            r4 = r6[2];
            if (!(r4 === r10)) { block = 160; continue; }
            r4 = r6[3];
            if (!(r4 === r7)) { block = 160; continue; }
            r8 = r6[4];
            block = 226; continue;
          case 160:
            r4 = r11[15];
            r13 = r4.jsx;
            r4 = r11[7];
            r12 = r4.default;
            r4 = {style: null, numberOfLines: 1, children: null};
            r4.style = r10;
            r4.children = r7;
            r4 = Reflect.apply(r13, r1, [r12, r4]);
            r0 = 2;
            r6[r0] = r10;
            r0 = 3;
            r6[r0] = r7;
            r0 = 4;
            r6[r0] = r4;
            r8 = r4;
          case 226:
            r4 = r6[5];
            if (!(r4 === r9)) { block = 248; continue; }
            r4 = r6[6];
            if (!(r4 === r5)) { block = 248; continue; }
            r7 = r6[7];
            block = 356; continue;
          case 248:
            r4 = null;
            if (!r9) { block = 332; continue; }
            r10 = r9.length;
            r0 = 0;
            r3 = r10 > r0;
            r4 = null;
            if (!r3) { block = 332; continue; }
            r10 = r11[15];
            r13 = r10.jsx;
            r10 = r11[4];
            r12 = r10.View;
            r10 = {style: null, children: null};
            r15 = r11[27];
            r15 = r15.headerActions;
            r10.style = r15;
            r15 = r9.map;
            r14 = make24469(r14);
            r14 = Reflect.apply(r15, r9, [r14]);
            r10.children = r14;
            r4 = Reflect.apply(r13, r1, [r12, r10]);
          case 332:
            r0 = 5;
            r6[r0] = r9;
            r0 = 6;
            r6[r0] = r5;
            r0 = 7;
            r6[r0] = r4;
            r7 = r4;
          case 356:
            r4 = r6[8];
            if (!(r4 === r8)) { block = 378; continue; }
            r4 = r6[9];
            if (!(r4 === r7)) { block = 378; continue; }
            r4 = r6[10];
            block = 462; continue;
          case 378:
            r5 = r11[15];
            r10 = r5.jsxs;
            r5 = r11[4];
            r9 = r5.View;
            r5 = {style: null, children: null};
            r11 = r11[27];
            r11 = r11.groupRow;
            r5.style = r11;
            r11 = [];
            r11[0] = r8;
            r11[1] = r7;
            r5.children = r11;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 8;
            r6[r0] = r8;
            r0 = 9;
            r6[r0] = r7;
            r0 = 10;
            r6[r0] = r5;
            r4 = r5;
          case 462:
            return r4;
        }
      }
    }, env);
  }

  // F13592 · BrandSettingsPage
  function make13592(env) {
    return H.capture(function BrandSettingsPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, step;
      r10 = env;
      r13 = H.scope(env);
      r6 = make24470(r13);
      r13[24] = r6;
      r6 = make24471(r13);
      r13[25] = r6;
      r6 = make24472(r13);
      r13[26] = r6;
      r6 = make24473(r13);
      r13[27] = r6;
      r39 = r10[0];
      r37 = r10[1];
      r6 = r37[17];
      r1 = void 0;
      r6 = Reflect.apply(r39, r1, [r6]);
      r6 = r6.useT;
      r28 = Reflect.apply(r6, r1, []);
      r13[0] = r28;
      r6 = r37[18];
      r6 = Reflect.apply(r39, r1, [r6]);
      r6 = r6.useTheme;
      r6 = Reflect.apply(r6, r1, []);
      r40 = r6.colors;
      r13[1] = r40;
      r8 = r6.mode;
      r13[2] = r8;
      r7 = r6.preference;
      r13[3] = r7;
      r6 = r6.setPreference;
      r13[4] = r6;
      r6 = r37[19];
      r6 = Reflect.apply(r39, r1, [r6]);
      r6 = r6.useFontScale;
      r11 = Reflect.apply(r6, r1, []);
      r13[5] = r11;
      r6 = r37[20];
      r6 = Reflect.apply(r39, r1, [r6]);
      r6 = r6.useAnswerTextPrefs;
      r6 = Reflect.apply(r6, r1, []);
      r13[6] = r6;
      r7 = r10[3];
      r9 = r7.useState;
      r51 = "global";
      r12 = Reflect.apply(r9, r1, [r51]);
      r14 = r12;
      r9 = H.begin(r14);
      r12 = r14;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r15 = r9;
      r4 = r15 === r1;
      r49 = void 0;
      if (!(r4)) {
        r49 = r12;
      }
      r13[7] = r49;
      r12 = void 0;
      if (!(r4)) {
        step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
        r15 = r9;
        r2 = r15 === r1;
        r12 = void 0;
        r4 = r2;
        if (!(r2)) {
          r12 = r14;
          r4 = r2;
        }
      }
      r13[8] = r12;
      if (!(r4)) {
        H.close(r9, false);
      }
      r6 = r6.prefs;
      r22 = r6[r49];
      r13[9] = r22;
      r6 = r7.useState;
      r2 = false;
      r9 = Reflect.apply(r6, r1, [r2]);
      r12 = r9;
      r6 = H.begin(r12);
      r9 = r12;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r14 = r6;
      r4 = r14 === r1;
      r24 = void 0;
      if (!(r4)) {
        r24 = r9;
      }
      r9 = void 0;
      if (!(r4)) {
        step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
        r14 = r6;
        r3 = r14 === r1;
        r9 = void 0;
        r4 = r3;
        if (!(r3)) {
          r9 = r12;
          r4 = r3;
        }
      }
      r13[10] = r9;
      if (!(r4)) {
        H.close(r6, false);
      }
      r6 = r7.useState;
      r9 = Reflect.apply(r6, r1, [r2]);
      r12 = r9;
      r6 = H.begin(r12);
      r9 = r12;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r14 = r6;
      r4 = r14 === r1;
      r23 = void 0;
      if (!(r4)) {
        r23 = r9;
      }
      r9 = void 0;
      if (!(r4)) {
        step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
        r14 = r6;
        r3 = r14 === r1;
        r9 = void 0;
        r4 = r3;
        if (!(r3)) {
          r9 = r12;
          r4 = r3;
        }
      }
      r13[11] = r9;
      if (!(r4)) {
        H.close(r6, false);
      }
      r6 = r37[21];
      r6 = Reflect.apply(r39, r1, [r6]);
      r9 = r6.colorValueOf;
      r6 = r22.color;
      r25 = Reflect.apply(r9, r1, [r6]);
      r13[12] = r25;
      r6 = r37[22];
      r6 = Reflect.apply(r39, r1, [r6]);
      r6 = r6.useBrand;
      r14 = Reflect.apply(r6, r1, []);
      r13[13] = r14;
      r6 = r7.useState;
      r4 = null;
      r9 = Reflect.apply(r6, r1, [r4]);
      r12 = r9;
      r6 = H.begin(r12);
      r9 = r12;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r15 = r6;
      r3 = r15 === r1;
      r47 = void 0;
      if (!(r3)) {
        r47 = r9;
      }
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
        r15 = r6;
        r5 = r15 === r1;
        r9 = void 0;
        r3 = r5;
        if (!(r5)) {
          r9 = r12;
          r3 = r5;
        }
      }
      r13[14] = r9;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r7.useState;
      r9 = Reflect.apply(r6, r1, [r2]);
      r12 = r9;
      r6 = H.begin(r12);
      r9 = r12;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r15 = r6;
      r3 = r15 === r1;
      r36 = void 0;
      if (!(r3)) {
        r36 = r9;
      }
      r13[15] = r36;
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
        r15 = r6;
        r5 = r15 === r1;
        r9 = void 0;
        r3 = r5;
        if (!(r5)) {
          r9 = r12;
          r3 = r5;
        }
      }
      r13[16] = r9;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r7.useState;
      r9 = Reflect.apply(r6, r1, [r2]);
      r12 = r9;
      r6 = H.begin(r12);
      r9 = r12;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r15 = r6;
      r3 = r15 === r1;
      r21 = void 0;
      if (!(r3)) {
        r21 = r9;
      }
      r13[17] = r21;
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
        r15 = r6;
        r5 = r15 === r1;
        r9 = void 0;
        r3 = r5;
        if (!(r5)) {
          r9 = r12;
          r3 = r5;
        }
      }
      r13[18] = r9;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r7.useState;
      r9 = Reflect.apply(r6, r1, [r2]);
      r12 = r9;
      r6 = H.begin(r12);
      r9 = r12;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r15 = r6;
      r3 = r15 === r1;
      r15 = void 0;
      if (!(r3)) {
        r15 = r9;
      }
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
        r16 = r6;
        r5 = r16 === r1;
        r9 = void 0;
        r3 = r5;
        if (!(r5)) {
          r9 = r12;
          r3 = r5;
        }
      }
      r13[19] = r9;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r7.useState;
      r9 = Reflect.apply(r6, r1, [r2]);
      r12 = r9;
      r6 = H.begin(r12);
      r9 = r12;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r16 = r6;
      r2 = r16 === r1;
      r41 = void 0;
      if (!(r2)) {
        r41 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
        r16 = r6;
        r3 = r16 === r1;
        r9 = void 0;
        r2 = r3;
        if (!(r3)) {
          r9 = r12;
          r2 = r3;
        }
      }
      r13[20] = r9;
      if (!(r2)) {
        H.close(r6, false);
      }
      r33 = r14.name;
      if (!(r33)) {
        r6 = r37[23];
        r6 = Reflect.apply(r39, r1, [r6]);
        r33 = r6.DEFAULT_BRAND_NAME;
      }
      if (!(!(r47 == r4))) {
        r47 = r14.name;
      }
      r6 = globalThis;
      r12 = H.globalValue("Boolean");
      r9 = r14.logoFile;
      r18 = Reflect.apply(r12, r1, [r9]);
      r9 = H.globalValue("Boolean");
      r6 = r14.backgroundFile;
      r6 = Reflect.apply(r9, r1, [r6]);
      r13[21] = r6;
      r9 = r37[23];
      r9 = Reflect.apply(r39, r1, [r9]);
      r12 = r9.resolveBackgroundScrim;
      r9 = r14.backgroundDim;
      r29 = Reflect.apply(r12, r1, [r9, r8]);
      r13[22] = r29;
      r34 = r10[6];
      r9 = r34.useSharedValue;
      r27 = Reflect.apply(r9, r1, [r29]);
      r13[23] = r27;
      r16 = r7.useEffect;
      r12 = [];
      r12[0] = r29;
      r12[1] = r27;
      r9 = make24474(r13);
      r9 = Reflect.apply(r16, r1, [r9, r12]);
      r12 = r34.useAnimatedStyle;
      r9 = r10[25];
      r16 = [];
      r16[0] = r9;
      r16[1] = r27;
      r9 = H.scope(null);
      r9[0] = r1;
      r20 = r16;
      r17 = H.begin(r20);
      r16 = r20;
      step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
      r16 = r17;
      r2 = r16 === r1;
      r16 = void 0;
      if (!(r2)) {
        r16 = r19;
      }
      r19 = void 0;
      if (!(r2)) {
        step = H.next(r17); if (step) { r20 = step.value; } else { r17 = r20 = void 0; };
        r26 = r17;
        r3 = r26 === r1;
        r19 = void 0;
        r2 = r3;
        if (!(r3)) {
          r19 = r20;
          r2 = r3;
        }
      }
      r9[0] = r19;
      if (!(r2)) {
        H.close(r17, false);
      }
      r9 = make32769(r9);
      r17 = [];
      r17[0] = r19;
      r9.__closure = r17;
      r0 = 7507101918453.0;
      r9.__workletHash = r0;
      r9.__initData = r16;
      r43 = Reflect.apply(r12, r1, [r9]);
      r16 = r7.useCallback;
      r12 = [];
      r9 = make24475(r10);
      r26 = Reflect.apply(r16, r1, [r9, r12]);
      r16 = r7.useMemo;
      r9 = r14.backgroundUri;
      r12 = [];
      r12[0] = r9;
      r9 = make24476(r13);
      r44 = Reflect.apply(r16, r1, [r9, r12]);
      r9 = r37[23];
      r9 = Reflect.apply(r39, r1, [r9]);
      r12 = r9.backgroundResizeMode;
      r9 = r14.backgroundFit;
      r42 = Reflect.apply(r12, r1, [r9]);
      r38 = r10[27];
      r9 = r38.card;
      r20 = [];
      r20[0] = r9;
      r9 = {backgroundColor: null, paddingBottom: 12};
      r12 = r40.cardBg;
      r9.backgroundColor = r12;
      r20[1] = r9;
      r16 = r34.useSharedValue;
      r9 = r37[26];
      r9 = Reflect.apply(r39, r1, [r9]);
      r17 = r9.scaleProgress;
      r9 = r11.zones;
      r12 = r9.left;
      if (!(!(r12 == r4))) {
        r12 = r11.scale;
      }
      r9 = {left: null, center: null, right: null};
      r12 = Reflect.apply(r17, r1, [r12]);
      r12 = Reflect.apply(r16, r1, [r12]);
      r9.left = r12;
      r16 = r34.useSharedValue;
      r12 = r37[26];
      r12 = Reflect.apply(r39, r1, [r12]);
      r17 = r12.scaleProgress;
      r12 = r11.zones;
      r12 = r12.center;
      if (!(!(r12 == r4))) {
        r12 = r11.scale;
      }
      r12 = Reflect.apply(r17, r1, [r12]);
      r12 = Reflect.apply(r16, r1, [r12]);
      r9.center = r12;
      r16 = r34.useSharedValue;
      r12 = r37[26];
      r12 = Reflect.apply(r39, r1, [r12]);
      r17 = r12.scaleProgress;
      r12 = r11.zones;
      r12 = r12.right;
      if (!(!(r12 == r4))) {
        r12 = r11.scale;
      }
      r12 = Reflect.apply(r17, r1, [r12]);
      r12 = Reflect.apply(r16, r1, [r12]);
      r9.right = r12;
      r13[28] = r9;
      r16 = r7.useEffect;
      r9 = r11.zones;
      r12 = [];
      r12[0] = r9;
      r9 = r11.scale;
      r12[1] = r9;
      r9 = make24477(r13);
      r9 = Reflect.apply(r16, r1, [r9, r12]);
      r9 = r37[26];
      r9 = Reflect.apply(r39, r1, [r9]);
      r16 = r9.FONT_ZONES;
      r12 = r16.some;
      r9 = make24478(r13);
      r9 = Reflect.apply(r12, r16, [r9]);
      r13[29] = r9;
      r12 = r11.level;
      r11 = r37[26];
      r11 = Reflect.apply(r39, r1, [r11]);
      r11 = r11.DEFAULT_FONT_SCALE_LEVEL;
      r16 = r12 !== r11;
      if (!(r16)) {
        r16 = r9;
      }
      r11 = r34.useSharedValue;
      r9 = r37[26];
      r9 = Reflect.apply(r39, r1, [r9]);
      r12 = r9.scaleProgress;
      r9 = r22.scale;
      if (!(!(r9 == r4))) {
        r9 = 1;
      }
      r9 = Reflect.apply(r12, r1, [r9]);
      r48 = Reflect.apply(r11, r1, [r9]);
      r13[30] = r48;
      r11 = r7.useEffect;
      r7 = r22.scale;
      r9 = [];
      r9[0] = r7;
      r9[1] = r49;
      r9[2] = r48;
      r7 = make24479(r13);
      r7 = Reflect.apply(r11, r1, [r7, r9]);
      r7 = r22.scale;
      r2 = r7 != r4;
      if (!(r2)) {
        r7 = r22.color;
        r2 = r7 != r4;
      }
      if (!(r2)) {
        r7 = r22.weight;
        r2 = r7 != r4;
      }
      if (!(r2)) {
        r7 = r22.family;
        r2 = r7 != r4;
      }
      r7 = "dark";
      if (!(r8 === r7)) {
        r62 = r40.white;
      } else {
        r62 = r40.background;
      }
      r13[31] = r62;
      r11 = r10[15];
      r8 = r11.jsxs;
      r7 = r11.Fragment;
      r12 = r11.jsx;
      r17 = r10[24];
      r9 = {title: null, colors: null, actions: null};
      r19 = "settings.brand.font.group";
      r19 = Reflect.apply(r28, r1, [r19]);
      r9.title = r19;
      r9.colors = r40;
      if (!(r16)) {
        r16 = [];
      } else {
        r30 = {title: null, onPress: null};
        r19 = "settings.brand.fontReset";
        r19 = Reflect.apply(r28, r1, [r19]);
        r30.title = r19;
        r19 = make24480(r13);
        r30.onPress = r19;
        r19 = [];
        r19[0] = r30;
        r16 = r19;
      }
      r9.actions = r16;
      r12 = Reflect.apply(r12, r1, [r17, r9]);
      r9 = [];
      r9[0] = r12;
      r19 = r11.jsxs;
      r30 = r10[4];
      r16 = r30.View;
      r12 = {style: null, children: null};
      r12.style = r20;
      r35 = r11.jsx;
      r32 = r30.View;
      r31 = {style: null, children: null};
      r46 = r38.segmented;
      r45 = [];
      r45[0] = r46;
      r46 = {backgroundColor: null, borderColor: null};
      r50 = r40.sunkenBg;
      r46.backgroundColor = r50;
      r50 = r40.border;
      r46.borderColor = r50;
      r45[1] = r46;
      r31.style = r45;
      r50 = r10[18];
      r46 = r50.map;
      r45 = make24481(r13);
      r45 = Reflect.apply(r46, r50, [r45]);
      r31.children = r45;
      r32 = Reflect.apply(r35, r1, [r32, r31]);
      r31 = [];
      r31[0] = r32;
      r46 = r11.jsx;
      r35 = r10[7];
      r45 = r35.default;
      r32 = {style: null, children: null};
      r52 = r38.captionLabel;
      r50 = [];
      r50[0] = r52;
      r52 = {color: null};
      r53 = r40.textMuted;
      r52.color = r53;
      r50[1] = r52;
      r32.style = r50;
      r50 = "settings.brand.font.zoneHint";
      r50 = Reflect.apply(r28, r1, [r50]);
      r32.children = r50;
      r32 = Reflect.apply(r46, r1, [r45, r32]);
      r31[1] = r32;
      r32 = r37[26];
      r32 = Reflect.apply(r39, r1, [r32]);
      r46 = r32.FONT_ZONES;
      r45 = r46.map;
      r32 = make24482(r13);
      r32 = Reflect.apply(r45, r46, [r32]);
      r31[2] = r32;
      r12.children = r31;
      r12 = Reflect.apply(r19, r1, [r16, r12]);
      r9[1] = r12;
      r16 = r11.jsx;
      r12 = {title: null, colors: null, actions: null};
      r19 = "settings.brand.answer.group";
      r19 = Reflect.apply(r28, r1, [r19]);
      r12.title = r19;
      r12.colors = r40;
      if (!(r2)) {
        r19 = [];
      } else {
        r32 = {title: null, onPress: null};
        r31 = "settings.brand.answer.reset";
        r31 = Reflect.apply(r28, r1, [r31]);
        r32.title = r31;
        r31 = make24483(r13);
        r32.onPress = r31;
        r31 = [];
        r31[0] = r32;
        r19 = r31;
      }
      r12.actions = r19;
      r12 = Reflect.apply(r16, r1, [r17, r12]);
      r9[2] = r12;
      r19 = r11.jsxs;
      r16 = r30.View;
      r12 = {style: null, children: null};
      r12.style = r20;
      r45 = r11.jsx;
      r32 = r35.default;
      r31 = {style: null, children: null};
      r50 = r38.scopeLabel;
      r46 = [];
      r46[0] = r50;
      r50 = {color: null};
      r52 = r40.textMuted;
      r50.color = r52;
      r46[1] = r50;
      r31.style = r46;
      r46 = "settings.brand.answer.scope";
      r46 = Reflect.apply(r28, r1, [r46]);
      r31.children = r46;
      r32 = Reflect.apply(r45, r1, [r32, r31]);
      r31 = [];
      r31[0] = r32;
      r46 = r11.jsx;
      r45 = r30.View;
      r32 = {style: null, children: null};
      r52 = r38.segmented;
      r50 = [];
      r50[0] = r52;
      r52 = {backgroundColor: null, borderColor: null};
      r53 = r40.sunkenBg;
      r52.backgroundColor = r53;
      r53 = r40.border;
      r52.borderColor = r53;
      r50[1] = r52;
      r32.style = r50;
      r50 = r37[21];
      r50 = Reflect.apply(r39, r1, [r50]);
      r53 = r50.ANSWER_SCOPES;
      r52 = r53.map;
      r50 = make24484(r13);
      r50 = Reflect.apply(r52, r53, [r50]);
      r32.children = r50;
      r32 = Reflect.apply(r46, r1, [r45, r32]);
      r31[1] = r32;
      r46 = r11.jsx;
      r45 = r35.default;
      r32 = {style: null, children: null};
      r52 = r38.answerHint;
      r50 = [];
      r50[0] = r52;
      r52 = {color: null};
      r53 = r40.textMuted;
      r52.color = r53;
      r50[1] = r52;
      r32.style = r50;
      r50 = "settings.brand.answer.scopeHint";
      r50 = Reflect.apply(r28, r1, [r50]);
      r32.children = r50;
      r32 = Reflect.apply(r46, r1, [r45, r32]);
      r31[2] = r32;
      r46 = r11.jsx;
      r32 = r10[10];
      r45 = r32.default;
      r32 = {label: null, value: null, fallback: 1, progress: null, onCommit: null, followLabel: null, onFollowGlobal: null};
      r50 = "settings.brand.answer.size";
      r50 = Reflect.apply(r28, r1, [r50]);
      r32.label = r50;
      r50 = r22.scale;
      r32.value = r50;
      r32.progress = r48;
      r48 = make24485(r13);
      r32.onCommit = r48;
      r48 = r22.scale;
      r2 = r48 != r4;
      r48 = void 0;
      if (r2) {
        r50 = "settings.brand.answer.followGlobal";
        if (!(!(r49 === r51))) {
          r50 = "settings.brand.answer.followUiFont";
        }
        r48 = Reflect.apply(r28, r1, [r50]);
      }
      r32.followLabel = r48;
      r48 = r22.scale;
      r2 = r48 != r4;
      r48 = void 0;
      if (r2) {
        r48 = make24486(r13);
      }
      r32.onFollowGlobal = r48;
      r32 = Reflect.apply(r46, r1, [r45, r32]);
      r31[3] = r32;
      r46 = r11.jsx;
      r45 = r35.default;
      r32 = {style: null, children: null};
      r50 = r38.scopeLabel;
      r48 = [];
      r48[0] = r50;
      r50 = {color: null};
      r51 = r40.textMuted;
      r50.color = r51;
      r48[1] = r50;
      r32.style = r48;
      r48 = "settings.brand.answer.color";
      r48 = Reflect.apply(r28, r1, [r48]);
      r32.children = r48;
      r32 = Reflect.apply(r46, r1, [r45, r32]);
      r31[4] = r32;
      r48 = r11.jsxs;
      r46 = r30.View;
      r45 = {style: null, children: null};
      r32 = r38.answerSwatchRow;
      r45.style = r32;
      r51 = r11.jsx;
      r50 = r30.TouchableOpacity;
      r32 = {style: null, onPress: null, activeOpacity: 0.7, accessibilityRole: "button", accessibilityState: null, children: null};
      r52 = r38.answerFollow;
      r32.style = r52;
      r52 = make24487(r13);
      r32.onPress = r52;
      r52 = {selected: null};
      r53 = r22.color;
      r2 = r53 == r4;
      r52.selected = r2;
      r32.accessibilityState = r52;
      r54 = r11.jsx;
      r53 = r35.default;
      r52 = r38.answerFollowText;
      r55 = [];
      r55[0] = r52;
      r52 = r22.color;
      if (!(r52 == r4)) {
        r57 = r40.textMuted;
      } else {
        r57 = r40.primary;
      }
      r52 = {style: null, numberOfLines: 1, children: null};
      r56 = {color: null};
      r56.color = r57;
      r55[1] = r56;
      r52.style = r55;
      r55 = "settings.brand.answer.color.follow";
      r55 = Reflect.apply(r28, r1, [r55]);
      r52.children = r55;
      r52 = Reflect.apply(r54, r1, [r53, r52]);
      r32.children = r52;
      r32 = Reflect.apply(r51, r1, [r50, r32]);
      r50 = [];
      r50[0] = r32;
      r32 = r37[21];
      r32 = Reflect.apply(r39, r1, [r32]);
      r52 = r32.ANSWER_COLORS;
      r51 = r52.map;
      r32 = make24488(r13);
      r32 = Reflect.apply(r51, r52, [r32]);
      r50[1] = r32;
      r53 = r11.jsx;
      r52 = r30.TouchableOpacity;
      r51 = {onPress: null, activeOpacity: 0.7, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
      r32 = make24489(r13);
      r51.onPress = r32;
      r2 = r25 == r4;
      r55 = void 0;
      if (!(r2)) {
        r55 = r25.kind;
      }
      r54 = {selected: null};
      r32 = "custom";
      r2 = r55 === r32;
      r54.selected = r2;
      r51.accessibilityState = r54;
      r54 = "settings.brand.answer.color.custom";
      r54 = Reflect.apply(r28, r1, [r54]);
      r51.accessibilityLabel = r54;
      r56 = r11.jsx;
      r55 = r30.View;
      r54 = r38.answerSwatch;
      r57 = [];
      r57[0] = r54;
      r54 = r38.customSwatch;
      r57[1] = r54;
      r2 = r25 == r4;
      r54 = void 0;
      if (!(r2)) {
        r54 = r25.kind;
      }
      if (!(r54 === r32)) {
        r59 = r40.sunkenBg;
      } else {
        r59 = r25.value;
      }
      r54 = {style: null, children: null};
      r58 = {backgroundColor: null};
      r58.backgroundColor = r59;
      r57[2] = r58;
      r54.style = r57;
      r59 = r11.jsx;
      r58 = r35.default;
      r57 = r38.answerSwatchCheck;
      r60 = [];
      r60[0] = r57;
      r2 = r25 == r4;
      r57 = void 0;
      if (!(r2)) {
        r57 = r25.kind;
      }
      if (!(r57 === r32)) {
        r62 = r40.textMuted;
      }
      r57 = {style: null, children: "＋"};
      r61 = {color: null};
      r61.color = r62;
      r60[1] = r61;
      r57.style = r60;
      r57 = Reflect.apply(r59, r1, [r58, r57]);
      r54.children = r57;
      r54 = Reflect.apply(r56, r1, [r55, r54]);
      r51.children = r54;
      r51 = Reflect.apply(r53, r1, [r52, r51]);
      r50[2] = r51;
      r45.children = r50;
      r45 = Reflect.apply(r48, r1, [r46, r45]);
      r31[5] = r45;
      r48 = r11.jsx;
      r46 = r35.default;
      r45 = {style: null, children: null};
      r51 = r38.scopeLabel;
      r50 = [];
      r50[0] = r51;
      r51 = {color: null};
      r52 = r40.textMuted;
      r51.color = r52;
      r50[1] = r51;
      r45.style = r50;
      r50 = "settings.brand.answer.weight";
      r50 = Reflect.apply(r28, r1, [r50]);
      r45.children = r50;
      r45 = Reflect.apply(r48, r1, [r46, r45]);
      r31[6] = r45;
      r48 = r11.jsx;
      r46 = r30.View;
      r45 = {style: null, children: null};
      r51 = r38.segmented;
      r50 = [];
      r50[0] = r51;
      r51 = {backgroundColor: null, borderColor: null};
      r52 = r40.sunkenBg;
      r51.backgroundColor = r52;
      r52 = r40.border;
      r51.borderColor = r52;
      r50[1] = r51;
      r45.style = r50;
      r52 = r10[22];
      r51 = r52.map;
      r50 = make24490(r13);
      r50 = Reflect.apply(r51, r52, [r50]);
      r45.children = r50;
      r45 = Reflect.apply(r48, r1, [r46, r45]);
      r31[7] = r45;
      r48 = r11.jsx;
      r46 = r35.default;
      r45 = {style: null, children: null};
      r51 = r38.scopeLabel;
      r50 = [];
      r50[0] = r51;
      r51 = {color: null};
      r52 = r40.textMuted;
      r51.color = r52;
      r50[1] = r51;
      r45.style = r50;
      r50 = "settings.brand.answer.family";
      r50 = Reflect.apply(r28, r1, [r50]);
      r45.children = r50;
      r45 = Reflect.apply(r48, r1, [r46, r45]);
      r31[8] = r45;
      r48 = r11.jsxs;
      r46 = r30.View;
      r45 = {style: null, children: null};
      r51 = r38.segmented;
      r50 = [];
      r50[0] = r51;
      r51 = {backgroundColor: null, borderColor: null};
      r52 = r40.sunkenBg;
      r51.backgroundColor = r52;
      r52 = r40.border;
      r51.borderColor = r52;
      r50[1] = r51;
      r45.style = r50;
      r52 = r11.jsx;
      r51 = r30.TouchableOpacity;
      r50 = r38.segment;
      r53 = [];
      r53[0] = r50;
      r50 = r22.family;
      r54 = null;
      if (!(!(r50 === r4))) {
        r50 = {backgroundColor: null};
        r55 = r40.cardBg;
        r50.backgroundColor = r55;
        r54 = r50;
      }
      r50 = {style: null, onPress: null, activeOpacity: 0.8, accessibilityRole: "button", accessibilityState: null, children: null};
      r53[1] = r54;
      r50.style = r53;
      r53 = make24491(r13);
      r50.onPress = r53;
      r53 = {selected: null};
      r54 = r22.family;
      r2 = r54 === r4;
      r53.selected = r2;
      r50.accessibilityState = r53;
      r55 = r11.jsx;
      r54 = r35.default;
      r53 = r38.segmentLabel;
      r56 = [];
      r56[0] = r53;
      r53 = r22.family;
      if (!(r53 === r4)) {
        r58 = r40.textMuted;
      } else {
        r58 = r40.text;
      }
      r53 = {style: null, numberOfLines: 1, children: null};
      r57 = {color: null};
      r57.color = r58;
      r56[1] = r57;
      r53.style = r56;
      r56 = "settings.brand.answer.family.system";
      r56 = Reflect.apply(r28, r1, [r56]);
      r53.children = r56;
      r53 = Reflect.apply(r55, r1, [r54, r53]);
      r50.children = r53;
      r51 = Reflect.apply(r52, r1, [r51, r50]);
      r50 = [];
      r50[0] = r51;
      r53 = r11.jsx;
      r52 = r30.TouchableOpacity;
      r51 = r38.segment;
      r54 = [];
      r54[0] = r51;
      r51 = r22.family;
      r55 = null;
      if (!(r51 === r4)) {
        r51 = {backgroundColor: null};
        r56 = r40.cardBg;
        r51.backgroundColor = r56;
        r55 = r51;
      }
      r51 = {style: null, onPress: null, activeOpacity: 0.8, accessibilityRole: "button", accessibilityState: null, children: null};
      r54[1] = r55;
      r51.style = r54;
      r54 = make24492(r13);
      r51.onPress = r54;
      r54 = {selected: null};
      r55 = r22.family;
      r2 = r55 !== r4;
      r54.selected = r2;
      r51.accessibilityState = r54;
      r56 = r11.jsx;
      r55 = r35.default;
      r54 = r38.segmentLabel;
      r57 = [];
      r57[0] = r54;
      r54 = r22.family;
      if (!(!(r54 === r4))) {
        r59 = r40.textMuted;
      } else {
        r59 = r40.text;
      }
      r54 = {style: null, numberOfLines: 1, children: null};
      r58 = {color: null};
      r58.color = r59;
      r57[1] = r58;
      r54.style = r57;
      r57 = r22.family;
      if (!(!(r57 == r4))) {
        r58 = "settings.brand.answer.font.pick";
        r57 = Reflect.apply(r28, r1, [r58]);
      }
      r54.children = r57;
      r54 = Reflect.apply(r56, r1, [r55, r54]);
      r51.children = r54;
      r51 = Reflect.apply(r53, r1, [r52, r51]);
      r50[1] = r51;
      r45.children = r50;
      r45 = Reflect.apply(r48, r1, [r46, r45]);
      r31[9] = r45;
      r48 = r11.jsx;
      r45 = r10[12];
      r46 = r45.default;
      r45 = {scope: null};
      r45.scope = r49;
      r45 = Reflect.apply(r48, r1, [r46, r45]);
      r31[10] = r45;
      r12.children = r31;
      r12 = Reflect.apply(r19, r1, [r16, r12]);
      r9[3] = r12;
      r19 = r11.jsx;
      r12 = r10[13];
      r16 = r12.default;
      r12 = {visible: null, initialHex: null, onPick: null, onClose: null};
      r12.visible = r24;
      r2 = r25 == r4;
      r31 = void 0;
      if (!(r2)) {
        r31 = r25.kind;
      }
      r24 = null;
      if (!(!(r31 === r32))) {
        r24 = r25.value;
      }
      r12.initialHex = r24;
      r24 = make24493(r13);
      r12.onPick = r24;
      r24 = make24494(r13);
      r12.onClose = r24;
      r12 = Reflect.apply(r19, r1, [r16, r12]);
      r9[4] = r12;
      r19 = r11.jsx;
      r12 = r10[14];
      r16 = r12.default;
      r12 = {visible: null, current: null, onPick: null, onClear: null, onClose: null};
      r12.visible = r23;
      r22 = r22.family;
      r12.current = r22;
      r22 = make24495(r13);
      r12.onPick = r22;
      r22 = make24496(r13);
      r12.onClear = r22;
      r22 = make24497(r13);
      r12.onClose = r22;
      r12 = Reflect.apply(r19, r1, [r16, r12]);
      r9[5] = r12;
      r16 = r11.jsx;
      r12 = {title: null, colors: null};
      r19 = "settings.brand.theme.group";
      r19 = Reflect.apply(r28, r1, [r19]);
      r12.title = r19;
      r12.colors = r40;
      r12 = Reflect.apply(r16, r1, [r17, r12]);
      r9[6] = r12;
      r19 = r11.jsx;
      r16 = r30.View;
      r12 = {style: null, children: null};
      r12.style = r20;
      r23 = r11.jsx;
      r22 = r30.View;
      r20 = {style: null, children: null};
      r25 = r38.segmented;
      r24 = [];
      r24[0] = r25;
      r25 = {backgroundColor: null, borderColor: null};
      r31 = r40.sunkenBg;
      r25.backgroundColor = r31;
      r31 = r40.border;
      r25.borderColor = r31;
      r24[1] = r25;
      r20.style = r24;
      r31 = r10[20];
      r25 = r31.map;
      r24 = make24498(r13);
      r24 = Reflect.apply(r25, r31, [r24]);
      r20.children = r24;
      r20 = Reflect.apply(r23, r1, [r22, r20]);
      r12.children = r20;
      r12 = Reflect.apply(r19, r1, [r16, r12]);
      r9[7] = r12;
      r16 = r11.jsx;
      r12 = {title: null, colors: null, actions: null};
      r19 = "settings.brand.group";
      r19 = Reflect.apply(r28, r1, [r19]);
      r12.title = r19;
      r12.colors = r40;
      if (!(r18)) {
        r19 = [];
      } else {
        r20 = {title: null, onPress: null};
        r18 = "settings.brand.logoReset";
        r18 = Reflect.apply(r28, r1, [r18]);
        r20.title = r18;
        r18 = make24499(r10);
        r20.onPress = r18;
        r18 = [];
        r18[0] = r20;
        r19 = r18;
      }
      r18 = [];
      r63 = 0;
      r65 = r18;
      r64 = r19;
      r0 = H.append(r65, r64, r63);
      r19 = r14.name;
      if (!(r19)) {
        r19 = [];
      } else {
        r22 = {title: null, onPress: null};
        r20 = "settings.brand.nameReset";
        r20 = Reflect.apply(r28, r1, [r20]);
        r22.title = r20;
        r20 = make24500(r13);
        r22.onPress = r20;
        r20 = [];
        r20[0] = r22;
        r19 = r20;
      }
      r65 = r18;
      r64 = r19;
      r63 = r0;
      r0 = H.append(r65, r64, r63);
      r12.actions = r18;
      r12 = Reflect.apply(r16, r1, [r17, r12]);
      r9[8] = r12;
      r18 = r11.jsxs;
      r16 = r30.View;
      r12 = {style: null, children: null};
      r20 = r38.card;
      r19 = [];
      r19[0] = r20;
      r20 = {backgroundColor: null};
      r22 = r40.cardBg;
      r20.backgroundColor = r22;
      r19[1] = r20;
      r12.style = r19;
      r22 = r11.jsx;
      r20 = r35.default;
      r19 = {style: null, children: null};
      r24 = r38.captionLabel;
      r23 = [];
      r23[0] = r24;
      r24 = {color: null};
      r25 = r40.textMuted;
      r24.color = r25;
      r23[1] = r24;
      r19.style = r23;
      r23 = "settings.brand.previewTag";
      r23 = Reflect.apply(r28, r1, [r23]);
      r19.children = r23;
      r20 = Reflect.apply(r22, r1, [r20, r19]);
      r19 = [];
      r19[0] = r20;
      r23 = r11.jsxs;
      r22 = r30.View;
      r20 = {style: null, children: null};
      r25 = r38.stage;
      r24 = [];
      r24[0] = r25;
      r25 = {backgroundColor: null};
      r31 = r40.sunkenBg;
      r25.backgroundColor = r31;
      r24[1] = r25;
      r20.style = r24;
      r31 = r11.jsx;
      r24 = r37[27];
      r24 = Reflect.apply(r39, r1, [r24]);
      r25 = r24.BrandLogo;
      r24 = {size: 24};
      r25 = Reflect.apply(r31, r1, [r25, r24]);
      r24 = [];
      r24[0] = r25;
      r32 = r11.jsx;
      r31 = r35.default;
      r25 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
      r46 = r38.stageName;
      r45 = [];
      r45[0] = r46;
      r46 = {color: null};
      r48 = r40.text;
      r46.color = r48;
      r45[1] = r46;
      r25.style = r45;
      r25.children = r33;
      r25 = Reflect.apply(r32, r1, [r31, r25]);
      r24[1] = r25;
      r20.children = r24;
      r20 = Reflect.apply(r23, r1, [r22, r20]);
      r19[1] = r20;
      r23 = r11.jsx;
      r22 = r35.default;
      r20 = {style: null, children: null};
      r25 = r38.scopeHint;
      r24 = [];
      r24[0] = r25;
      r25 = {color: null};
      r31 = r40.textMuted;
      r25.color = r31;
      r24[1] = r25;
      r20.style = r24;
      r24 = "settings.brand.scopeHint";
      r24 = Reflect.apply(r28, r1, [r24]);
      r20.children = r24;
      r20 = Reflect.apply(r23, r1, [r22, r20]);
      r19[2] = r20;
      r12.children = r19;
      r12 = Reflect.apply(r18, r1, [r16, r12]);
      r9[9] = r12;
      r18 = r11.jsx;
      r16 = r30.View;
      r12 = {style: null, children: null};
      r20 = r38.card;
      r19 = [];
      r19[0] = r20;
      r20 = r38.editCard;
      r19[1] = r20;
      r20 = {backgroundColor: null};
      r22 = r40.cardBg;
      r20.backgroundColor = r22;
      r19[2] = r20;
      r12.style = r19;
      r22 = r11.jsxs;
      r20 = r30.View;
      r19 = {style: null, children: null};
      r23 = r38.editRow;
      r19.style = r23;
      r25 = r11.jsxs;
      r24 = r30.Pressable;
      r23 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r31 = r38.column;
      r23.style = r31;
      r31 = make24501(r13);
      r23.onPress = r31;
      r31 = "settings.brand.logoTitle";
      r31 = Reflect.apply(r28, r1, [r31]);
      r23.accessibilityLabel = r31;
      r33 = r11.jsx;
      r32 = r30.View;
      r31 = {style: null, children: null};
      r45 = r38.slot;
      r31.style = r45;
      r46 = r11.jsx;
      r45 = r30.View;
      r49 = r38.logoWell;
      r48 = [];
      r48[0] = r49;
      r49 = {backgroundColor: null};
      r50 = r40.sunkenBg;
      r49.backgroundColor = r50;
      r48[1] = r49;
      r49 = null;
      if (r36) {
        r49 = r38.dimmed;
      }
      r36 = {style: null, children: null};
      r48[2] = r49;
      r36.style = r48;
      r50 = r11.jsx;
      r48 = r37[27];
      r48 = Reflect.apply(r39, r1, [r48]);
      r49 = r48.BrandLogo;
      r48 = {size: 64};
      r48 = Reflect.apply(r50, r1, [r49, r48]);
      r36.children = r48;
      r36 = Reflect.apply(r46, r1, [r45, r36]);
      r31.children = r36;
      r32 = Reflect.apply(r33, r1, [r32, r31]);
      r31 = [];
      r31[0] = r32;
      r36 = r11.jsx;
      r33 = r30.View;
      r32 = {style: null, children: null};
      r45 = r38.captionBand;
      r32.style = r45;
      r48 = r11.jsx;
      r46 = r35.default;
      r45 = {style: null, children: null};
      r50 = r38.caption;
      r49 = [];
      r49[0] = r50;
      r50 = {color: null};
      r51 = r40.textMuted;
      r50.color = r51;
      r49[1] = r50;
      r45.style = r49;
      r49 = "settings.brand.logoTapHint";
      r49 = Reflect.apply(r28, r1, [r49]);
      r45.children = r49;
      r45 = Reflect.apply(r48, r1, [r46, r45]);
      r32.children = r45;
      r32 = Reflect.apply(r36, r1, [r33, r32]);
      r31[1] = r32;
      r23.children = r31;
      r24 = Reflect.apply(r25, r1, [r24, r23]);
      r23 = [];
      r23[0] = r24;
      r31 = r11.jsx;
      r25 = r30.View;
      r24 = {style: null};
      r33 = r38.divider;
      r32 = [];
      r32[0] = r33;
      r33 = {backgroundColor: null};
      r36 = r40.border;
      r33.backgroundColor = r36;
      r32[1] = r33;
      r24.style = r32;
      r24 = Reflect.apply(r31, r1, [r25, r24]);
      r23[1] = r24;
      r31 = r11.jsxs;
      r25 = r30.View;
      r24 = {style: null, children: null};
      r32 = r38.column;
      r24.style = r32;
      r36 = r11.jsx;
      r33 = r30.View;
      r32 = {style: null, children: null};
      r45 = r38.slot;
      r32.style = r45;
      r46 = r11.jsx;
      r45 = r10[5];
      r45 = r45.default;
      r49 = r38.nameInput;
      r48 = [];
      r48[0] = r49;
      r49 = {backgroundColor: null, borderColor: null, color: null};
      r50 = r40.sunkenBg;
      r49.backgroundColor = r50;
      if (!(r41)) {
        r50 = r40.border;
      } else {
        r50 = r40.primary;
      }
      r41 = {style: null, value: null, onChangeText: null, onFocus: null, onBlur: null, placeholder: null, placeholderTextColor: null, accessibilityLabel: null, maxLength: null, autoCorrect: false, autoCapitalize: "none", returnKeyType: "done"};
      r49.borderColor = r50;
      r50 = r40.text;
      r49.color = r50;
      r48[1] = r49;
      r41.style = r48;
      r41.value = r47;
      r47 = make24502(r13);
      r41.onChangeText = r47;
      r47 = make24503(r13);
      r41.onFocus = r47;
      r47 = make24504(r13);
      r41.onBlur = r47;
      r47 = r37[23];
      r47 = Reflect.apply(r39, r1, [r47]);
      r47 = r47.DEFAULT_BRAND_NAME;
      r41.placeholder = r47;
      r47 = r40.placeholder;
      r41.placeholderTextColor = r47;
      r47 = "settings.brand.nameLabel";
      r47 = Reflect.apply(r28, r1, [r47]);
      r41.accessibilityLabel = r47;
      r47 = r37[23];
      r47 = Reflect.apply(r39, r1, [r47]);
      r47 = r47.BRAND_NAME_MAX_LENGTH;
      r41.maxLength = r47;
      r41 = Reflect.apply(r46, r1, [r45, r41]);
      r32.children = r41;
      r33 = Reflect.apply(r36, r1, [r33, r32]);
      r32 = [];
      r32[0] = r33;
      r41 = r11.jsx;
      r36 = r30.View;
      r33 = {style: null, children: null};
      r45 = r38.captionBand;
      r33.style = r45;
      r47 = r11.jsx;
      r46 = r35.default;
      r45 = {style: null, children: null};
      r49 = r38.caption;
      r48 = [];
      r48[0] = r49;
      r49 = {color: null};
      r50 = r40.textMuted;
      r49.color = r50;
      r48[1] = r49;
      r45.style = r48;
      r49 = {count: null};
      r48 = r37[23];
      r48 = Reflect.apply(r39, r1, [r48]);
      r48 = r48.BRAND_NAME_MAX_LENGTH;
      r49.count = r48;
      r48 = "settings.brand.nameHint";
      r48 = Reflect.apply(r28, r1, [r48, r49]);
      r45.children = r48;
      r45 = Reflect.apply(r47, r1, [r46, r45]);
      r33.children = r45;
      r33 = Reflect.apply(r41, r1, [r36, r33]);
      r32[1] = r33;
      r24.children = r32;
      r24 = Reflect.apply(r31, r1, [r25, r24]);
      r23[2] = r24;
      r19.children = r23;
      r19 = Reflect.apply(r22, r1, [r20, r19]);
      r12.children = r19;
      r12 = Reflect.apply(r18, r1, [r16, r12]);
      r9[10] = r12;
      r16 = r11.jsx;
      r12 = {title: null, colors: null, actions: null};
      r18 = "settings.brand.backgroundGroup";
      r18 = Reflect.apply(r28, r1, [r18]);
      r12.title = r18;
      r12.colors = r40;
      if (!(r6)) {
        r18 = [];
      } else {
        r20 = {title: null, onPress: null};
        r19 = "settings.brand.backgroundReset";
        r19 = Reflect.apply(r28, r1, [r19]);
        r20.title = r19;
        r19 = make24505(r10);
        r20.onPress = r19;
        r19 = [];
        r19[0] = r20;
        r18 = r19;
      }
      r12.actions = r18;
      r12 = Reflect.apply(r16, r1, [r17, r12]);
      r9[11] = r12;
      r17 = r11.jsxs;
      r16 = r30.View;
      r12 = {style: null, children: null};
      r19 = r38.card;
      r18 = [];
      r18[0] = r19;
      r19 = {backgroundColor: null};
      r20 = r40.cardBg;
      r19.backgroundColor = r20;
      r18[1] = r19;
      r12.style = r18;
      r20 = r11.jsxs;
      r19 = r30.Pressable;
      r18 = {style: null, onPress: null, onLongPress: null, delayLongPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r22 = r38.backgroundColumn;
      r18.style = r22;
      r22 = make24506(r13);
      r18.onPress = r22;
      r22 = make24507(r13);
      r18.onLongPress = r22;
      r2 = r10[26];
      r18.delayLongPress = r2;
      r22 = "settings.brand.backgroundTitle";
      r22 = Reflect.apply(r28, r1, [r22]);
      r18.accessibilityLabel = r22;
      r23 = r11.jsxs;
      r22 = r30.View;
      r25 = r38.backgroundSlot;
      r24 = [];
      r24[0] = r25;
      r25 = {backgroundColor: null};
      r31 = r40.sunkenBg;
      r25.backgroundColor = r31;
      r24[1] = r25;
      r25 = null;
      if (r21) {
        r25 = r38.dimmed;
      }
      r21 = {style: null, children: null};
      r24[2] = r25;
      r21.style = r24;
      r24 = r14.backgroundUri;
      if (!(r24)) {
        r31 = r11.jsx;
        r25 = r35.default;
        r24 = {style: null, numberOfLines: 2, children: null};
        r33 = r38.backgroundEmpty;
        r32 = [];
        r32[0] = r33;
        r33 = {color: null};
        r36 = r40.textMuted;
        r33.color = r36;
        r32[1] = r33;
        r24.style = r32;
        r32 = "settings.brand.backgroundEmpty";
        r32 = Reflect.apply(r28, r1, [r32]);
        r24.children = r32;
        r25 = Reflect.apply(r31, r1, [r25, r24]);
      } else {
        r32 = r11.jsxs;
        r31 = r11.Fragment;
        r24 = {children: null};
        r41 = r11.jsx;
        r36 = r30.Image;
        r33 = {source: null, style: null, resizeMode: null};
        r33.source = r44;
        r44 = r38.backgroundImage;
        r33.style = r44;
        r33.resizeMode = r42;
        r36 = Reflect.apply(r41, r1, [r36, r33]);
        r33 = [];
        r33[0] = r36;
        r41 = r11.jsx;
        r34 = r34.default;
        r36 = r34.View;
        r34 = {pointerEvents: "none", style: null};
        r42 = r30.StyleSheet;
        r44 = r42.absoluteFill;
        r42 = [];
        r42[0] = r44;
        r44 = {backgroundColor: null};
        r45 = r40.background;
        r44.backgroundColor = r45;
        r42[1] = r44;
        r42[2] = r43;
        r34.style = r42;
        r34 = Reflect.apply(r41, r1, [r36, r34]);
        r33[1] = r34;
        r24.children = r33;
        r25 = Reflect.apply(r32, r1, [r31, r24]);
      }
      r24 = [];
      r24[0] = r25;
      r25 = r6;
      if (r25) {
        r33 = r11.jsx;
        r32 = r30.View;
        r31 = {style: null, pointerEvents: "none", children: null};
        r36 = r38.previewBadge;
        r34 = [];
        r34[0] = r36;
        r36 = {backgroundColor: null};
        r37 = r37[28];
        r37 = Reflect.apply(r39, r1, [r37]);
        r37 = r37.overlay;
        r37 = r37.dim;
        r36.backgroundColor = r37;
        r34[1] = r36;
        r31.style = r34;
        r37 = r11.jsx;
        r36 = r35.default;
        r34 = {style: null, children: null};
        r41 = r38.previewBadgeText;
        r39 = [];
        r39[0] = r41;
        r41 = {color: null};
        r42 = r40.white;
        r41.color = r42;
        r39[1] = r41;
        r34.style = r39;
        r39 = "settings.brand.backgroundPreview";
        r39 = Reflect.apply(r28, r1, [r39]);
        r34.children = r39;
        r34 = Reflect.apply(r37, r1, [r36, r34]);
        r31.children = r34;
        r25 = Reflect.apply(r33, r1, [r32, r31]);
      }
      r24[1] = r25;
      r21.children = r24;
      r22 = Reflect.apply(r23, r1, [r22, r21]);
      r21 = [];
      r21[0] = r22;
      r24 = r11.jsx;
      r23 = r30.View;
      r22 = {style: null, children: null};
      r25 = r38.captionBand;
      r22.style = r25;
      r32 = r11.jsx;
      r31 = r35.default;
      r25 = {style: null, children: null};
      r34 = r38.caption;
      r33 = [];
      r33[0] = r34;
      r34 = {color: null};
      r36 = r40.textMuted;
      r34.color = r36;
      r33[1] = r34;
      r25.style = r33;
      r33 = "settings.brand.backgroundHint";
      r33 = Reflect.apply(r28, r1, [r33]);
      r25.children = r33;
      r25 = Reflect.apply(r32, r1, [r31, r25]);
      r22.children = r25;
      r22 = Reflect.apply(r24, r1, [r23, r22]);
      r21[1] = r22;
      r18.children = r21;
      r19 = Reflect.apply(r20, r1, [r19, r18]);
      r18 = [];
      r18[0] = r19;
      r21 = r11.jsxs;
      r20 = r30.View;
      r19 = r38.scopeBlock;
      r22 = [];
      r22[0] = r19;
      r23 = null;
      if (!(r6)) {
        r23 = r38.disabled;
      }
      r19 = {style: null, children: null};
      r22[1] = r23;
      r19.style = r22;
      r24 = r11.jsx;
      r23 = r35.default;
      r22 = {style: null, children: null};
      r31 = r38.scopeLabel;
      r25 = [];
      r25[0] = r31;
      r31 = {color: null};
      r32 = r40.textMuted;
      r31.color = r32;
      r25[1] = r31;
      r22.style = r25;
      r25 = "settings.brand.backgroundFitLabel";
      r25 = Reflect.apply(r28, r1, [r25]);
      r22.children = r25;
      r23 = Reflect.apply(r24, r1, [r23, r22]);
      r22 = [];
      r22[0] = r23;
      r25 = r11.jsx;
      r24 = r30.View;
      r23 = {style: null, children: null};
      r32 = r38.segmented;
      r31 = [];
      r31[0] = r32;
      r32 = {backgroundColor: null, borderColor: null};
      r33 = r40.sunkenBg;
      r32.backgroundColor = r33;
      r33 = r40.border;
      r32.borderColor = r33;
      r31[1] = r32;
      r23.style = r31;
      r33 = r10[16];
      r32 = r33.map;
      r31 = make24508(r13);
      r31 = Reflect.apply(r32, r33, [r31]);
      r23.children = r31;
      r23 = Reflect.apply(r25, r1, [r24, r23]);
      r22[1] = r23;
      r25 = r11.jsx;
      r24 = r35.default;
      r23 = {style: null, children: null};
      r32 = r38.scopeLabel;
      r31 = [];
      r31[0] = r32;
      r32 = {color: null};
      r33 = r40.textMuted;
      r32.color = r33;
      r31[1] = r32;
      r23.style = r31;
      r31 = "settings.brand.backgroundScopeLabel";
      r31 = Reflect.apply(r28, r1, [r31]);
      r23.children = r31;
      r23 = Reflect.apply(r25, r1, [r24, r23]);
      r22[2] = r23;
      r25 = r11.jsx;
      r24 = r30.View;
      r23 = {style: null, children: null};
      r32 = r38.segmented;
      r31 = [];
      r31[0] = r32;
      r32 = {backgroundColor: null, borderColor: null};
      r33 = r40.sunkenBg;
      r32.backgroundColor = r33;
      r33 = r40.border;
      r32.borderColor = r33;
      r31[1] = r32;
      r23.style = r31;
      r33 = r10[17];
      r32 = r33.map;
      r31 = make24509(r13);
      r31 = Reflect.apply(r32, r33, [r31]);
      r23.children = r31;
      r23 = Reflect.apply(r25, r1, [r24, r23]);
      r22[3] = r23;
      r25 = r11.jsxs;
      r24 = r30.View;
      r23 = {style: null, children: null};
      r31 = r38.composerBackgroundRow;
      r23.style = r31;
      r32 = r11.jsxs;
      r31 = r30.View;
      r30 = {style: null, children: null};
      r33 = r38.composerBackgroundCopy;
      r30.style = r33;
      r37 = r11.jsx;
      r36 = r35.default;
      r33 = {style: null, children: null};
      r39 = r38.composerBackgroundLabel;
      r34 = [];
      r34[0] = r39;
      r39 = {color: null};
      r41 = r40.text;
      r39.color = r41;
      r34[1] = r39;
      r33.style = r34;
      r34 = "settings.brand.backgroundComposerLabel";
      r39 = Reflect.apply(r28, r1, [r34]);
      r33.children = r39;
      r36 = Reflect.apply(r37, r1, [r36, r33]);
      r33 = [];
      r33[0] = r36;
      r37 = r11.jsx;
      r36 = r35.default;
      r35 = {style: null, children: null};
      r39 = r38.composerBackgroundHint;
      r38 = [];
      r38[0] = r39;
      r39 = {color: null};
      r40 = r40.textMuted;
      r39.color = r40;
      r38[1] = r39;
      r35.style = r38;
      r38 = "settings.brand.backgroundComposerHint";
      r38 = Reflect.apply(r28, r1, [r38]);
      r35.children = r38;
      r35 = Reflect.apply(r37, r1, [r36, r35]);
      r33[1] = r35;
      r30.children = r33;
      r31 = Reflect.apply(r32, r1, [r31, r30]);
      r30 = [];
      r30[0] = r31;
      r33 = r11.jsx;
      r31 = r10[8];
      r32 = r31.default;
      r31 = {value: null, onValueChange: null, disabled: null, hideKnob: null, accessibilityLabel: null};
      r35 = r14.backgroundComposer;
      r31.value = r35;
      r35 = make24510(r10);
      r31.onValueChange = r35;
      r2 = !r6;
      r31.disabled = r2;
      r2 = !r6;
      r31.hideKnob = r2;
      r34 = Reflect.apply(r28, r1, [r34]);
      r31.accessibilityLabel = r34;
      r31 = Reflect.apply(r33, r1, [r32, r31]);
      r30[1] = r31;
      r23.children = r30;
      r23 = Reflect.apply(r25, r1, [r24, r23]);
      r22[4] = r23;
      r25 = r11.jsx;
      r23 = r10[9];
      r24 = r23.default;
      r23 = {value: null, scrim: null, onCommit: null, disabled: null, hideKnob: null, resetLabel: null, onReset: null};
      r23.value = r29;
      r23.scrim = r27;
      r23.onCommit = r26;
      r2 = !r6;
      r23.disabled = r2;
      r2 = !r6;
      r23.hideKnob = r2;
      r26 = void 0;
      if (r6) {
        r27 = r14.backgroundDim;
        r26 = void 0;
        if (!(r27 === r4)) {
          r27 = "settings.brand.backgroundDimReset";
          r26 = Reflect.apply(r28, r1, [r27]);
        }
      }
      r23.resetLabel = r26;
      r26 = void 0;
      if (r6) {
        r6 = r14.backgroundDim;
        r26 = void 0;
        if (!(r6 === r4)) {
          r26 = make24511(r10);
        }
      }
      r6 = {children: null};
      r23.onReset = r26;
      r23 = Reflect.apply(r25, r1, [r24, r23]);
      r22[5] = r23;
      r19.children = r22;
      r19 = Reflect.apply(r21, r1, [r20, r19]);
      r18[1] = r19;
      r12.children = r18;
      r12 = Reflect.apply(r17, r1, [r16, r12]);
      r9[12] = r12;
      r12 = r11.jsx;
      r10 = r10[11];
      r11 = r10.default;
      r10 = {visible: null, scope: null, onClose: null};
      r10.visible = r15;
      r14 = r14.backgroundScope;
      r10.scope = r14;
      r13 = make24512(r13);
      r10.onClose = r13;
      r10 = Reflect.apply(r12, r1, [r11, r10]);
      r9[13] = r10;
      r6.children = r9;
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      return r6;
    }, env);
  }

  // F24469
  function make24469(env) {
    return H.capture(function fn24469(arg1) {
      const get_p = env.p;
      const value = get_p[15];
      const get_jsx = value.jsx;
      const value2 = get_p[23];
      const value3 = {title: null, colors: null, onPress: null};
      const get_title = arg1.title;
      value3.title = get_title;
      const value4 = env[0];
      value3.colors = value4;
      const get_onPress = arg1.onPress;
      value3.onPress = get_onPress;
      const get_title2 = arg1.title;
      return get_jsx(value2, value3, get_title2);
    }, env);
  }

  // F24470 · pickLogo
  function make24470(env) {
    return H.capture(function pickLogo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F24471 · _pickLogo
  function make24471(env) {
    return H.capture(function _pickLogo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make32767(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F24472 · pickBackground
  function make24472(env) {
    return H.capture(function pickBackground() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[27];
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

  // F24473 · _pickBackground
  function make24473(env) {
    return H.capture(function _pickBackground() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make32768(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[27] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F24474
  function make24474(env) {
    return H.capture(function fn24474() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.abs;
      r3 = r2[23];
      r4 = r3.value;
      r2 = r2[22];
      r4 = r4 - r2;
      r4 = Reflect.apply(r5, r6, [r4]);
      r0 = 0.002;
      if (!(!(r4 > r0))) {
        r3.value = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24475
  function make24475(env) {
    return H.capture(function fn24475(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[24];
      const value4 = value(value3);
      const get_setChatBackgroundDim = value4.setChatBackgroundDim;
      get_setChatBackgroundDim(arg1);
      return void 0;
    }, env);
  }

  // F24476
  function make24476(env) {
    return H.capture(function fn24476() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[13];
      r2 = r1.backgroundUri;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r1 = {uri: null};
      r1.uri = r2;
      return r1;
    }, env);
  }

  // F24477
  function make24477(env) {
    return H.capture(function fn24477() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r3 = r5[28];
      r7 = r3.left;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r6 = r2[26];
      r0 = void 0;
      r6 = Reflect.apply(r4, r0, [r6]);
      r8 = r6.scaleProgress;
      r5 = r5[5];
      r6 = r5.zones;
      r6 = r6.left;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = r5.scale;
      }
      r6 = Reflect.apply(r8, r0, [r6]);
      r7.value = r6;
      r7 = r3.center;
      r6 = r2[26];
      r6 = Reflect.apply(r4, r0, [r6]);
      r8 = r6.scaleProgress;
      r6 = r5.zones;
      r6 = r6.center;
      if (!(!(r6 == r1))) {
        r6 = r5.scale;
      }
      r6 = Reflect.apply(r8, r0, [r6]);
      r7.value = r6;
      r3 = r3.right;
      r2 = r2[26];
      r2 = Reflect.apply(r4, r0, [r2]);
      r4 = r2.scaleProgress;
      r2 = r5.zones;
      r2 = r2.right;
      if (!(!(r2 == r1))) {
        r2 = r5.scale;
      }
      r2 = Reflect.apply(r4, r0, [r2]);
      r3.value = r2;
      return r0;
    }, env);
  }

  // F24478
  function make24478(env) {
    return H.capture(function fn24478(arg1) {
      const value = env[5];
      const get_zones = value.zones;
      const value2 = get_zones[arg1];
      return value2 != null;
    }, env);
  }

  // F24479
  function make24479(env) {
    return H.capture(function fn24479() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[30];
      r5 = env.p;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[26];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.scaleProgress;
      r3 = r3[9];
      r3 = r3.scale;
      r2 = null;
      if (!(!(r3 == r2))) {
        r3 = 1;
      }
      r3 = Reflect.apply(r5, r1, [r3]);
      r4.value = r3;
      return r1;
    }, env);
  }

  // F24480 · onPress
  function make24480(env) {
    return H.capture(function onPress() {
      const value = env[5];
      const get_setLevel = value.setLevel;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[26];
      const value5 = value2(value4);
      const get_DEFAULT_FONT_SCALE_LEVEL = value5.DEFAULT_FONT_SCALE_LEVEL;
      Reflect.apply(get_setLevel, value, [get_DEFAULT_FONT_SCALE_LEVEL]);
      const get_resetZones = value.resetZones;
      Reflect.apply(get_resetZones, value, []);
      return void 0;
    }, env);
  }

  // F24481
  function make24481(env) {
    return H.capture(function fn24481(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r9 = env;
      r10 = H.scope(env);
      r2 = arg1;
      r10[0] = r2;
      r3 = r9[5];
      r4 = r3.level;
      r3 = r2.value;
      r0 = r4 === r3;
      if (r0) {
        r3 = r9[29];
        r0 = !r3;
      }
      r7 = env.p;
      r8 = r7[15];
      r5 = r8.jsx;
      r3 = r7[4];
      r4 = r3.TouchableOpacity;
      r6 = r7[27];
      r3 = r6.segment;
      r11 = [];
      r11[0] = r3;
      r12 = null;
      if (r0) {
        r3 = {backgroundColor: null};
        r13 = r9[1];
        r13 = r13.cardBg;
        r3.backgroundColor = r13;
        r12 = r3;
      }
      r3 = {style: null, onPress: null, activeOpacity: 0.8, accessibilityRole: "button", accessibilityState: null, children: null};
      r11[1] = r12;
      r3.style = r11;
      r10 = make32770(r10);
      r3.onPress = r10;
      r10 = {selected: null};
      r10.selected = r0;
      r3.accessibilityState = r10;
      r8 = r8.jsx;
      r7 = r7[7];
      r7 = r7.default;
      r6 = r6.segmentLabel;
      r10 = [];
      r10[0] = r6;
      r6 = r9[1];
      if (!(r0)) {
        r12 = r6.textMuted;
      } else {
        r12 = r6.text;
      }
      r6 = {style: null, numberOfLines: 1, children: null};
      r11 = {color: null};
      r11.color = r12;
      r10[1] = r11;
      r6.style = r10;
      r10 = r9[0];
      r9 = r2.labelKey;
      r0 = void 0;
      r9 = Reflect.apply(r10, r0, [r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r3.children = r6;
      r2 = r2.value;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F24482
  function make24482(env) {
    return H.capture(function fn24482(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r9 = env;
      r8 = H.scope(env);
      r6 = arg1;
      r8[0] = r6;
      r7 = env.p;
      r3 = r7[15];
      r5 = r3.jsx;
      r3 = r7[10];
      r4 = r3.default;
      r3 = {label: null, value: null, fallback: null, progress: null, onCommit: null, followLabel: null, onFollowGlobal: null};
      r11 = r9[0];
      r7 = r7[19];
      r7 = r7[r6];
      r0 = void 0;
      r7 = Reflect.apply(r11, r0, [r7]);
      r3.label = r7;
      r7 = r9[5];
      r10 = r7.zones;
      r10 = r10[r6];
      r3.value = r10;
      r10 = r7.scale;
      r3.fallback = r10;
      r9 = r9[28];
      r9 = r9[r6];
      r3.progress = r9;
      r9 = make32771(r8);
      r3.onCommit = r9;
      r9 = r7.zones;
      r9 = r9[r6];
      r1 = null;
      r2 = r9 != r1;
      r9 = void 0;
      if (r2) {
        r10 = "settings.brand.fontFollowGlobal";
        r9 = Reflect.apply(r11, r0, [r10]);
      }
      r3.followLabel = r9;
      r7 = r7.zones;
      r7 = r7[r6];
      r1 = r7 != r1;
      r7 = void 0;
      if (r1) {
        r7 = make32772(r8);
      }
      r3.onFollowGlobal = r7;
      r3 = Reflect.apply(r5, r0, [r4, r3, r6]);
      return r3;
    }, env);
  }

  // F24483 · onPress
  function make24483(env) {
    return H.capture(function onPress() {
      const value = env[6];
      const get_resetScope = value.resetScope;
      const value2 = env[7];
      Reflect.apply(get_resetScope, value, [value2]);
      return void 0;
    }, env);
  }

  // F24484
  function make24484(env) {
    return H.capture(function fn24484(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r11 = env;
      r5 = H.scope(env);
      r4 = arg1;
      r5[0] = r4;
      r1 = r11[7];
      r2 = "global";
      r9 = r4 !== r2;
      if (r9) {
        r2 = globalThis;
        r6 = H.globalValue("Object");
        r3 = r6.values;
        r2 = r11[6];
        r2 = r2.prefs;
        r2 = r2[r4];
        r6 = Reflect.apply(r3, r6, [r2]);
        r3 = r6.some;
        r0 = void 0;
        r2 = make32773(r0);
        r9 = Reflect.apply(r3, r6, [r2]);
      }
      r0 = r1 === r4;
      r15 = env.p;
      r8 = r15[15];
      r3 = r8.jsxs;
      r7 = r15[4];
      r2 = r7.TouchableOpacity;
      r10 = r15[27];
      r1 = r10.segment;
      r12 = [];
      r12[0] = r1;
      r13 = null;
      if (r0) {
        r1 = {backgroundColor: null};
        r14 = r11[1];
        r14 = r14.cardBg;
        r1.backgroundColor = r14;
        r13 = r1;
      }
      r1 = {style: null, onPress: null, activeOpacity: 0.8, accessibilityRole: "button", accessibilityState: null, children: null};
      r12[1] = r13;
      r1.style = r12;
      r5 = make32774(r5);
      r1.onPress = r5;
      r5 = {selected: null};
      r5.selected = r0;
      r1.accessibilityState = r5;
      r14 = r8.jsx;
      r5 = r15[7];
      r12 = r5.default;
      r5 = r10.segmentLabel;
      r16 = [];
      r16[0] = r5;
      r17 = r11[1];
      if (!(r0)) {
        r18 = r17.textMuted;
        r13 = r17;
      } else {
        r18 = r17.text;
        r13 = r17;
      }
      r5 = {style: null, numberOfLines: 1, children: null};
      r17 = {color: null};
      r17.color = r18;
      r16[1] = r17;
      r5.style = r16;
      r11 = r11[0];
      r16 = r15[0];
      r15 = r15[1];
      r15 = r15[21];
      r0 = void 0;
      r15 = Reflect.apply(r16, r0, [r15]);
      r15 = r15.ANSWER_SCOPE_LABELS;
      r15 = r15[r4];
      r15 = Reflect.apply(r11, r0, [r15]);
      r5.children = r15;
      r12 = Reflect.apply(r14, r0, [r12, r5]);
      r5 = [];
      r5[0] = r12;
      r6 = null;
      if (r9) {
        r9 = r8.jsx;
        r8 = r7.View;
        r7 = {style: null, accessibilityLabel: null};
        r12 = r10.scopeDot;
        r10 = [];
        r10[0] = r12;
        r12 = {backgroundColor: null};
        r13 = r13.primary;
        r12.backgroundColor = r13;
        r10[1] = r12;
        r7.style = r10;
        r10 = "settings.brand.answer.scope.customized";
        r10 = Reflect.apply(r11, r0, [r10]);
        r7.accessibilityLabel = r10;
        r6 = Reflect.apply(r9, r0, [r8, r7]);
      }
      r5[1] = r6;
      r1.children = r5;
      r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
      return r1;
    }, env);
  }

  // F24485 · onCommit
  function make24485(env) {
    return H.capture(function onCommit(arg1) {
      const value = env[6];
      const get_setField = value.setField;
      const value2 = env[7];
      Reflect.apply(get_setField, value, [value2, "scale", arg1]);
      return void 0;
    }, env);
  }

  // F24486
  function make24486(env) {
    return H.capture(function fn24486() {
      const value = env[6];
      const get_setField = value.setField;
      const value2 = env[7];
      Reflect.apply(get_setField, value, [value2, "scale", null]);
      return void 0;
    }, env);
  }

  // F24487 · onPress
  function make24487(env) {
    return H.capture(function onPress() {
      const value = env[6];
      const get_setField = value.setField;
      const value2 = env[7];
      Reflect.apply(get_setField, value, [value2, "color", null]);
      return void 0;
    }, env);
  }

  // F24488
  function make24488(env) {
    return H.capture(function fn24488(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r16 = env;
      r9 = H.scope(env);
      r6 = arg1;
      r9[0] = r6;
      r3 = r16[12];
      r10 = null;
      r0 = r3 == r10;
      r1 = void 0;
      r5 = void 0;
      if (!(r0)) {
        r5 = r3.kind;
      }
      r4 = "preset";
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.value;
        r0 = r3 === r6;
      }
      r11 = env.p;
      r4 = r11[0];
      r3 = r11[1];
      r3 = r3[21];
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.ANSWER_COLOR_VALUES;
      r7 = r3[r6];
      r12 = r11[15];
      r5 = r12.jsx;
      r8 = r11[4];
      r4 = r8.TouchableOpacity;
      r3 = {onPress: null, activeOpacity: 0.7, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
      r9 = make32775(r9);
      r3.onPress = r9;
      r9 = {selected: null};
      r9.selected = r0;
      r3.accessibilityState = r9;
      r13 = r16[0];
      r9 = r11[21];
      r9 = r9[r6];
      r9 = Reflect.apply(r13, r1, [r9]);
      r3.accessibilityLabel = r9;
      r9 = r12.jsx;
      r8 = r8.View;
      r14 = r11[27];
      r15 = r14.answerSwatch;
      r13 = [];
      r13[0] = r15;
      r17 = r16[2];
      r15 = "dark";
      if (!(r17 === r15)) {
        r17 = r7.light;
      } else {
        r17 = r7.dark;
      }
      r7 = {style: null, children: null};
      r15 = {backgroundColor: null};
      r15.backgroundColor = r17;
      r13[1] = r15;
      r7.style = r13;
      r10 = null;
      if (r0) {
        r13 = r12.jsx;
        r11 = r11[7];
        r12 = r11.default;
        r11 = {style: null, children: "✓"};
        r15 = r14.answerSwatchCheck;
        r14 = [];
        r14[0] = r15;
        r15 = {color: null};
        r16 = r16[31];
        r15.color = r16;
        r14[1] = r15;
        r11.style = r14;
        r10 = Reflect.apply(r13, r1, [r12, r11]);
      }
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r3.children = r7;
      r3 = Reflect.apply(r5, r1, [r4, r3, r6]);
      return r3;
    }, env);
  }

  // F24489 · onPress
  function make24489(env) {
    return H.capture(function onPress() {
      const value = env[10];
      value(true);
      return void 0;
    }, env);
  }

  // F24490
  function make24490(env) {
    return H.capture(function fn24490(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r8 = env;
      r9 = H.scope(env);
      r1 = arg1;
      r9[0] = r1;
      r2 = r8[9];
      r3 = r2.weight;
      r2 = r1.value;
      r0 = r3 === r2;
      r6 = env.p;
      r7 = r6[15];
      r4 = r7.jsx;
      r2 = r6[4];
      r3 = r2.TouchableOpacity;
      r5 = r6[27];
      r2 = r5.segment;
      r10 = [];
      r10[0] = r2;
      r11 = null;
      if (r0) {
        r2 = {backgroundColor: null};
        r12 = r8[1];
        r12 = r12.cardBg;
        r2.backgroundColor = r12;
        r11 = r2;
      }
      r2 = {style: null, onPress: null, activeOpacity: 0.8, accessibilityRole: "button", accessibilityState: null, children: null};
      r10[1] = r11;
      r2.style = r10;
      r9 = make32776(r9);
      r2.onPress = r9;
      r9 = {selected: null};
      r9.selected = r0;
      r2.accessibilityState = r9;
      r7 = r7.jsx;
      r6 = r6[7];
      r6 = r6.default;
      r5 = r5.segmentLabel;
      r9 = [];
      r9[0] = r5;
      r5 = r8[1];
      if (!(r0)) {
        r11 = r5.textMuted;
      } else {
        r11 = r5.text;
      }
      r5 = {style: null, numberOfLines: 1, children: null};
      r10 = {color: null};
      r10.color = r11;
      r9[1] = r10;
      r5.style = r9;
      r9 = r8[0];
      r8 = r1.labelKey;
      r0 = void 0;
      r8 = Reflect.apply(r9, r0, [r8]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = r1.labelKey;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F24491 · onPress
  function make24491(env) {
    return H.capture(function onPress() {
      const value = env[6];
      const get_setField = value.setField;
      const value2 = env[7];
      Reflect.apply(get_setField, value, [value2, "family", null]);
      return void 0;
    }, env);
  }

  // F24492 · onPress
  function make24492(env) {
    return H.capture(function onPress() {
      const value = env[11];
      value(true);
      return void 0;
    }, env);
  }

  // F24493 · onPick
  function make24493(env) {
    return H.capture(function onPick(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[21];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.customColorValue;
      r1 = arg1;
      r5 = Reflect.apply(r2, r0, [r1]);
      if (r5) {
        r1 = env;
        r4 = r1[6];
        r3 = r4.setField;
        r2 = r1[7];
        r1 = "color";
        r1 = Reflect.apply(r3, r4, [r2, r1, r5]);
      }
      return r0;
    }, env);
  }

  // F24494 · onClose
  function make24494(env) {
    return H.capture(function onClose() {
      const value = env[10];
      return value(false);
    }, env);
  }

  // F24495 · onPick
  function make24495(env) {
    return H.capture(function onPick(arg1) {
      const value = env[6];
      const get_setField = value.setField;
      const value2 = env[7];
      Reflect.apply(get_setField, value, [value2, "family", arg1]);
      return void 0;
    }, env);
  }

  // F24496 · onClear
  function make24496(env) {
    return H.capture(function onClear() {
      const value = env[6];
      const get_setField = value.setField;
      const value2 = env[7];
      Reflect.apply(get_setField, value, [value2, "family", null]);
      return void 0;
    }, env);
  }

  // F24497 · onClose
  function make24497(env) {
    return H.capture(function onClose() {
      const value = env[11];
      return value(false);
    }, env);
  }

  // F24498
  function make24498(env) {
    return H.capture(function fn24498(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r8 = env;
      r9 = H.scope(env);
      r1 = arg1;
      r9[0] = r1;
      r3 = r8[3];
      r2 = r1.value;
      r0 = r3 === r2;
      r6 = env.p;
      r7 = r6[15];
      r4 = r7.jsx;
      r2 = r6[4];
      r3 = r2.TouchableOpacity;
      r5 = r6[27];
      r2 = r5.segment;
      r10 = [];
      r10[0] = r2;
      r11 = null;
      if (r0) {
        r2 = {backgroundColor: null};
        r12 = r8[1];
        r12 = r12.cardBg;
        r2.backgroundColor = r12;
        r11 = r2;
      }
      r2 = {style: null, onPress: null, activeOpacity: 0.8, accessibilityRole: "button", accessibilityState: null, children: null};
      r10[1] = r11;
      r2.style = r10;
      r9 = make32777(r9);
      r2.onPress = r9;
      r9 = {selected: null};
      r9.selected = r0;
      r2.accessibilityState = r9;
      r7 = r7.jsx;
      r6 = r6[7];
      r6 = r6.default;
      r5 = r5.segmentLabel;
      r9 = [];
      r9[0] = r5;
      r5 = r8[1];
      if (!(r0)) {
        r11 = r5.textMuted;
      } else {
        r11 = r5.text;
      }
      r5 = {style: null, numberOfLines: 1, children: null};
      r10 = {color: null};
      r10.color = r11;
      r9[1] = r10;
      r5.style = r9;
      r9 = r8[0];
      r8 = r1.labelKey;
      r0 = void 0;
      r8 = Reflect.apply(r9, r0, [r8]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = r1.value;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F24499 · onPress
  function make24499(env) {
    return H.capture(function onPress() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[24];
      const value4 = value(value3);
      const get_clearBrandLogo = value4.clearBrandLogo;
      get_clearBrandLogo();
      return void 0;
    }, env);
  }

  // F24500 · onPress
  function make24500(env) {
    return H.capture(function onPress() {
      const value = env[14];
      value("");
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[24];
      const value5 = value2(value4);
      const get_setBrandName = value5.setBrandName;
      get_setBrandName("");
      return void 0;
    }, env);
  }

  // F24501 · onPress
  function make24501(env) {
    return H.capture(function onPress() {
      const value = env[24];
      value();
      return void 0;
    }, env);
  }

  // F24502 · onChangeText
  function make24502(env) {
    return H.capture(function onChangeText(arg1) {
      const value = env[14];
      value(arg1);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[24];
      const value5 = value2(value4);
      const get_setBrandName = value5.setBrandName;
      get_setBrandName(arg1);
      return void 0;
    }, env);
  }

  // F24503 · onFocus
  function make24503(env) {
    return H.capture(function onFocus() {
      const value = env[20];
      return value(true);
    }, env);
  }

  // F24504 · onBlur
  function make24504(env) {
    return H.capture(function onBlur() {
      const value = env[20];
      return value(false);
    }, env);
  }

  // F24505 · onPress
  function make24505(env) {
    return H.capture(function onPress() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[24];
      const value4 = value(value3);
      const get_clearChatBackground = value4.clearChatBackground;
      get_clearChatBackground();
      return void 0;
    }, env);
  }

  // F24506 · onPress
  function make24506(env) {
    return H.capture(function onPress() {
      const value = env[26];
      value();
      return void 0;
    }, env);
  }

  // F24507 · onLongPress
  function make24507(env) {
    return H.capture(function onLongPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[21];
      if (r3) {
        r2 = r2[19];
        r1 = true;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24508
  function make24508(env) {
    return H.capture(function fn24508(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r9 = env;
      r7 = env.p;
      r10 = H.scope(r7);
      r2 = arg1;
      r10[0] = r2;
      r3 = r9[13];
      r4 = r3.backgroundFit;
      r3 = r2.value;
      r0 = r4 === r3;
      r8 = r7[15];
      r5 = r8.jsx;
      r3 = r7[4];
      r4 = r3.TouchableOpacity;
      r6 = r7[27];
      r3 = r6.segment;
      r11 = [];
      r11[0] = r3;
      r12 = null;
      if (r0) {
        r3 = {backgroundColor: null};
        r13 = r9[1];
        r13 = r13.cardBg;
        r3.backgroundColor = r13;
        r12 = r3;
      }
      r3 = {style: null, onPress: null, activeOpacity: 0.8, disabled: null, accessibilityRole: "button", accessibilityState: null, children: null};
      r11[1] = r12;
      r3.style = r11;
      r10 = make32778(r10);
      r3.onPress = r10;
      r11 = r9[21];
      r1 = !r11;
      r3.disabled = r1;
      r10 = {selected: null, disabled: null};
      r10.selected = r0;
      r1 = !r11;
      r10.disabled = r1;
      r3.accessibilityState = r10;
      r8 = r8.jsx;
      r7 = r7[7];
      r7 = r7.default;
      r6 = r6.segmentLabel;
      r10 = [];
      r10[0] = r6;
      r6 = r9[1];
      if (!(r0)) {
        r12 = r6.textMuted;
      } else {
        r12 = r6.text;
      }
      r6 = {style: null, numberOfLines: 1, children: null};
      r11 = {color: null};
      r11.color = r12;
      r10[1] = r11;
      r6.style = r10;
      r10 = r9[0];
      r9 = r2.labelKey;
      r0 = void 0;
      r9 = Reflect.apply(r10, r0, [r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r3.children = r6;
      r2 = r2.value;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F24509
  function make24509(env) {
    return H.capture(function fn24509(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r9 = env;
      r7 = env.p;
      r10 = H.scope(r7);
      r2 = arg1;
      r10[0] = r2;
      r3 = r9[13];
      r4 = r3.backgroundScope;
      r3 = r2.value;
      r0 = r4 === r3;
      r8 = r7[15];
      r5 = r8.jsx;
      r3 = r7[4];
      r4 = r3.TouchableOpacity;
      r6 = r7[27];
      r3 = r6.segment;
      r11 = [];
      r11[0] = r3;
      r12 = null;
      if (r0) {
        r3 = {backgroundColor: null};
        r13 = r9[1];
        r13 = r13.cardBg;
        r3.backgroundColor = r13;
        r12 = r3;
      }
      r3 = {style: null, onPress: null, activeOpacity: 0.8, disabled: null, accessibilityRole: "button", accessibilityState: null, children: null};
      r11[1] = r12;
      r3.style = r11;
      r10 = make32779(r10);
      r3.onPress = r10;
      r11 = r9[21];
      r1 = !r11;
      r3.disabled = r1;
      r10 = {selected: null, disabled: null};
      r10.selected = r0;
      r1 = !r11;
      r10.disabled = r1;
      r3.accessibilityState = r10;
      r8 = r8.jsx;
      r7 = r7[7];
      r7 = r7.default;
      r6 = r6.segmentLabel;
      r10 = [];
      r10[0] = r6;
      r6 = r9[1];
      if (!(r0)) {
        r12 = r6.textMuted;
      } else {
        r12 = r6.text;
      }
      r6 = {style: null, numberOfLines: 1, children: null};
      r11 = {color: null};
      r11.color = r12;
      r10[1] = r11;
      r6.style = r10;
      r10 = r9[0];
      r9 = r2.labelKey;
      r0 = void 0;
      r9 = Reflect.apply(r10, r0, [r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r3.children = r6;
      r2 = r2.value;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F24510 · onValueChange
  function make24510(env) {
    return H.capture(function onValueChange(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[24];
      const value4 = value(value3);
      const get_setChatBackgroundComposer = value4.setChatBackgroundComposer;
      get_setChatBackgroundComposer(arg1);
      return void 0;
    }, env);
  }

  // F24511
  function make24511(env) {
    return H.capture(function fn24511() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[24];
      const value4 = value(value3);
      const get_setChatBackgroundDim = value4.setChatBackgroundDim;
      get_setChatBackgroundDim(null);
      return void 0;
    }, env);
  }

  // F24512 · onClose
  function make24512(env) {
    return H.capture(function onClose() {
      const value = env[19];
      return value(false);
    }, env);
  }

  // F32767
  function make32767(env) {
    return H.capture(function fn32767() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37022(scope));
    }, env);
  }

  // F32768
  function make32768(env) {
    return H.capture(function fn32768() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37023(scope));
    }, env);
  }

  // F32769 · BrandSettingsPageTsx1
  function make32769(env) {
    return H.capture(function BrandSettingsPageTsx1() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      return value;
    }, env);
  }

  // F32770 · onPress
  function make32770(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[5];
      const get_setLevel = value.setLevel;
      const value2 = env[0];
      const get_value = value2.value;
      Reflect.apply(get_setLevel, value, [get_value]);
      return void 0;
    }, env);
  }

  // F32771 · onCommit
  function make32771(env) {
    return H.capture(function onCommit(arg1) {
      const get_p = env.p;
      const value = get_p[5];
      const get_setZoneScale = value.setZoneScale;
      const value2 = env[0];
      Reflect.apply(get_setZoneScale, value, [value2, arg1]);
      return void 0;
    }, env);
  }

  // F32772
  function make32772(env) {
    return H.capture(function fn32772() {
      const get_p = env.p;
      const value = get_p[5];
      const get_setZoneScale = value.setZoneScale;
      const value2 = env[0];
      Reflect.apply(get_setZoneScale, value, [value2, null]);
      return void 0;
    }, env);
  }

  // F32773
  function make32773(env) {
    return H.capture(function fn32773(arg1) {
      return arg1 != null;
    }, env);
  }

  // F32774 · onPress
  function make32774(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[8];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F32775 · onPress
  function make32775(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[6];
      const get_setField = value.setField;
      const value2 = get_p[7];
      const value3 = env.p.p;
      const value4 = value3[0];
      const value5 = value3[1];
      const value6 = value5[21];
      const value7 = value4(value6);
      const get_presetColorValue = value7.presetColorValue;
      const value8 = env[0];
      const value9 = get_presetColorValue(value8);
      Reflect.apply(get_setField, value, [value2, "color", value9]);
      return void 0;
    }, env);
  }

  // F32776 · onPress
  function make32776(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[6];
      const get_setField = value.setField;
      const value2 = get_p[7];
      const value3 = env[0];
      const get_value = value3.value;
      Reflect.apply(get_setField, value, [value2, "weight", get_value]);
      return void 0;
    }, env);
  }

  // F32777 · onPress
  function make32777(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[4];
      const value2 = env[0];
      const get_value = value2.value;
      value(get_value);
      return void 0;
    }, env);
  }

  // F32778 · onPress
  function make32778(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[24];
      const value4 = value(value3);
      const get_setChatBackgroundFit = value4.setChatBackgroundFit;
      const value5 = env[0];
      const get_value = value5.value;
      get_setChatBackgroundFit(get_value);
      return void 0;
    }, env);
  }

  // F32779 · onPress
  function make32779(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[24];
      const value4 = value(value3);
      const get_setChatBackgroundScope = value4.setChatBackgroundScope;
      const value5 = env[0];
      const get_value = value5.value;
      get_setChatBackgroundScope(get_value);
      return void 0;
    }, env);
  }

  // F37022 · ?anon_0_
  function make37022(env) {
    return H.capture(function fn37022() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 506; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = true;
              r12 = void 0;
              r11 = env.p;
              r10 = false;
              r9 = "settings.brand.logoPickFailed";
              r8 = "failed";
              if (r15 === r7) { block = 472; continue; }
            case 61:
              handler = 437;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 283; continue; }
              if (r5 === r15) { block = 257; continue; }
              if (r3 === r5) { block = 248; continue; }
              if (r3 === r4) { block = 212; continue; }
              r15 = r1[0];
              r15[0] = r0;
              r15 = r15[0];
              r15 = r15.status;
              if (!(r15 === r8)) { block = 176; continue; }
              r17 = r1[1];
              r15 = r17.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[25];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r15.showToast;
              r15 = {text: null, tone: "warn"};
              r17 = r17[0];
              r17 = Reflect.apply(r17, r12, [r9]);
              r15.text = r17;
              r15 = Reflect.apply(r16, r12, [r15]);
            case 176:
              handler = 437;
              r1[3] = r14;
              r15 = r1[1];
              r15 = r15[16];
              r15 = Reflect.apply(r15, r12, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 212:
              handler = 437;
              r1[3] = r14;
              r15 = r1[1];
              r15 = r15[16];
              r15 = Reflect.apply(r15, r12, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 248:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 257:
              handler = 437;
              r16 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r16 = r16[16];
              r16 = Reflect.apply(r16, r12, [r10]);
              throw r15;
            case 283:
              handler = 437;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 409; continue; }
              r1[1] = r11;
              r15 = H.scope(null);
              r1[0] = r15;
              r15[0] = r12;
              r15 = r11[15];
              if (r15) { block = 390; continue; }
              r15 = r11[16];
              r15 = Reflect.apply(r15, r12, [r13]);
              r1[3] = r5;
              r15 = r11.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[24];
              r15 = Reflect.apply(r16, r12, [r15]);
              r15 = r15.pickBrandLogo;
              r16 = Reflect.apply(r15, r12, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 390:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 409:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 428:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 437:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 463; continue; }
              r1[4] = r5;
              block = 61; continue;
            case 463:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 472:
              handler = -1;
              if (r3 === r5) { block = 504; continue; }
              if (r3 === r4) { block = 492; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 492:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 504:
              handler = -1;
              throw r0;
            case 506:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37023 · ?anon_0_
  function make37023(env) {
    return H.capture(function fn37023() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 506; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = true;
              r12 = void 0;
              r11 = env.p;
              r10 = false;
              r9 = "settings.brand.backgroundPickFailed";
              r8 = "failed";
              if (r15 === r7) { block = 472; continue; }
            case 61:
              handler = 437;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 283; continue; }
              if (r5 === r15) { block = 257; continue; }
              if (r3 === r5) { block = 248; continue; }
              if (r3 === r4) { block = 212; continue; }
              r15 = r1[0];
              r15[0] = r0;
              r15 = r15[0];
              r15 = r15.status;
              if (!(r15 === r8)) { block = 176; continue; }
              r17 = r1[1];
              r15 = r17.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[25];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r15.showToast;
              r15 = {text: null, tone: "warn"};
              r17 = r17[0];
              r17 = Reflect.apply(r17, r12, [r9]);
              r15.text = r17;
              r15 = Reflect.apply(r16, r12, [r15]);
            case 176:
              handler = 437;
              r1[3] = r14;
              r15 = r1[1];
              r15 = r15[18];
              r15 = Reflect.apply(r15, r12, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 212:
              handler = 437;
              r1[3] = r14;
              r15 = r1[1];
              r15 = r15[18];
              r15 = Reflect.apply(r15, r12, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 248:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 257:
              handler = 437;
              r16 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r16 = r16[18];
              r16 = Reflect.apply(r16, r12, [r10]);
              throw r15;
            case 283:
              handler = 437;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 409; continue; }
              r1[1] = r11;
              r15 = H.scope(null);
              r1[0] = r15;
              r15[0] = r12;
              r15 = r11[17];
              if (r15) { block = 390; continue; }
              r15 = r11[18];
              r15 = Reflect.apply(r15, r12, [r13]);
              r1[3] = r5;
              r15 = r11.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[24];
              r15 = Reflect.apply(r16, r12, [r15]);
              r15 = r15.pickChatBackground;
              r16 = Reflect.apply(r15, r12, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 390:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 409:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 428:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 437:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 463; continue; }
              r1[4] = r5;
              block = 61; continue;
            case 463:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 472:
              handler = -1;
              if (r3 === r5) { block = 504; continue; }
              if (r3 === r4) { block = 492; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 492:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 504:
              handler = -1;
              throw r0;
            case 506:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1928(void 0);
};
