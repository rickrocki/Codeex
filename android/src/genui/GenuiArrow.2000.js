// Metro 2000 · GenuiArrow
module.exports = function(H) {
  // F2001
  function make2001(env) {
    return H.capture(function module2000(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_diffLines = make14077(void 0);
      scope[11] = fn_diffLines;
      scope[12] = make14079(void 0);
      scope[13] = make14081(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiArrow = make14085(scope);
      exports.GenuiAvatar = make14082(scope);
      exports.GenuiBadge = make14067(scope);
      exports.GenuiBlocks = make14083(scope);
      exports.GenuiBreadcrumb = make14078(scope);
      exports.GenuiCallout = make14073(scope);
      exports.GenuiCode = make14075(scope);
      exports.GenuiDiff = make14076(scope);
      exports.GenuiFileTree = make14080(scope);
      exports.GenuiJson = make14084(scope);
      exports.GenuiKeyValue = make14071(scope);
      exports.GenuiList = make14070(scope);
      exports.GenuiProgress = make14069(scope);
      exports.GenuiStat = make14068(scope);
      exports.GenuiSteps = make14074(scope);
      exports.GenuiText = make14066(scope);
      exports.GenuiTimeline = make14072(scope);
      exports.diffLines = fn_diffLines;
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
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      scope[8] = 4;
      scope[9] = "transparent";
      const value16 = {display: 26, h1: 22, h2: 18, h3: 16, body: 15, muted: 13, caption: 12};
      scope[10] = value16;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value17 = {mono: null, alignCenter: null, alignRight: null, badge: null, badgeText: null, stat: null, statLabel: null, statValue: null, statValueHero: null, statDelta: null, progressWrap: null, progressHead: null, progressLabel: null, progressValue: null, progressTrack: null, progressFill: null, progressTarget: null, ringWrap: null, ringCenter: null, ringValue: null, ringLabel: null, list: null, listRow: null, listDot: null, listBody: null, listTitle: null, kv: null, kvRow: null, kvKey: null, kvValue: null, timeline: null, timelineRow: null, timelineRail: null, timelineDot: null, timelineLine: null, timelineBody: null, timelineHead: null, timelineTime: null, callout: null, calloutTitle: null, steps: null, stepRow: null, stepIndex: null, stepIndexText: null, stepsAction: null, diffWrap: null, diffBlock: null, diffPath: null, diffLine: null, breadcrumb: null, breadcrumbItem: null, breadcrumbText: null, breadcrumbSep: null, fileTree: null, fileTreeRow: null, fileTreeIcon: null, fileTreeName: null, avatar: null, avatarText: null, blocks: null, blockRow: null, blockCell: null, blockCellFixed: null, blockCellFlexible: null, blockCellOutlined: null, blockCellText: null, blockCellSub: null, blockCaption: null, json: null, jsonText: null, arrowRow: null, arrowCol: null, arrowLine: null, arrowHead: null, arrowLabel: null};
      const value18 = {fontVariant: null};
      const value19 = ["tabular-nums"];
      value18.fontVariant = value19;
      value17.mono = value18;
      const value20 = {alignItems: "center"};
      value17.alignCenter = value20;
      const value21 = {alignItems: "flex-end"};
      value17.alignRight = value21;
      const value22 = {flexDirection: "row", alignItems: "center", alignSelf: "flex-start", columnGap: 4, borderWidth: null, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value22.borderWidth = get_hairlineWidth;
      value17.badge = value22;
      const value23 = {fontSize: 12, fontWeight: "500"};
      value17.badgeText = value23;
      const value24 = {borderRadius: 12, borderWidth: null, paddingHorizontal: 14, paddingVertical: 12, rowGap: 4};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value24.borderWidth = get_hairlineWidth2;
      value17.stat = value24;
      const value25 = {fontSize: 12};
      value17.statLabel = value25;
      const value26 = {fontSize: 22, fontWeight: "600", fontVariant: null};
      const value27 = ["tabular-nums"];
      value26.fontVariant = value27;
      value17.statValue = value26;
      const value28 = {fontSize: 34, fontWeight: "700", fontVariant: null};
      const value29 = ["tabular-nums"];
      value28.fontVariant = value29;
      value17.statValueHero = value28;
      const value30 = {fontSize: 12, fontWeight: "600"};
      value17.statDelta = value30;
      const value31 = {rowGap: 6};
      value17.progressWrap = value31;
      const value32 = {flexDirection: "row", justifyContent: "space-between", alignItems: "baseline"};
      value17.progressHead = value32;
      const value33 = {fontSize: 13};
      value17.progressLabel = value33;
      const value34 = {fontSize: 13, fontWeight: "600", fontVariant: null};
      const value35 = ["tabular-nums"];
      value34.fontVariant = value35;
      value17.progressValue = value34;
      const value36 = {height: 8, borderRadius: 4, overflow: "hidden", justifyContent: "center"};
      value17.progressTrack = value36;
      const value37 = {height: 8, borderRadius: 4};
      value17.progressFill = value37;
      const value38 = {position: "absolute", width: 2, height: 12, opacity: 0.6};
      value17.progressTarget = value38;
      const value39 = {alignItems: "center", rowGap: 6, alignSelf: "flex-start"};
      value17.ringWrap = value39;
      const value40 = {position: "absolute", alignItems: "center", justifyContent: "center"};
      value17.ringCenter = value40;
      const value41 = {fontSize: 17, fontWeight: "600", fontVariant: null};
      const value42 = ["tabular-nums"];
      value41.fontVariant = value42;
      value17.ringValue = value41;
      const value43 = {fontSize: 12};
      value17.ringLabel = value43;
      const value44 = {rowGap: 8};
      value17.list = value44;
      const value45 = {flexDirection: "row", columnGap: 8};
      value17.listRow = value45;
      const value46 = {width: 5, height: 5, borderRadius: 3, marginTop: 8};
      value17.listDot = value46;
      const value47 = {flex: 1, minWidth: 0, rowGap: 2};
      value17.listBody = value47;
      const value48 = {fontSize: 14, fontWeight: "600"};
      value17.listTitle = value48;
      const value49 = {borderWidth: null, borderRadius: 12, paddingHorizontal: 12};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value49.borderWidth = get_hairlineWidth3;
      value17.kv = value49;
      const value50 = {flexDirection: "row", justifyContent: "space-between", columnGap: 12, paddingVertical: 9};
      value17.kvRow = value50;
      const value51 = {fontSize: 13};
      value17.kvKey = value51;
      const value52 = {fontSize: 13, fontWeight: "500", flexShrink: 1, textAlign: "right"};
      value17.kvValue = value52;
      const value53 = {rowGap: 0};
      value17.timeline = value53;
      const value54 = {flexDirection: "row", columnGap: 10};
      value17.timelineRow = value54;
      const value55 = {width: 10, alignItems: "center"};
      value17.timelineRail = value55;
      const value56 = {width: 8, height: 8, borderRadius: 4, marginTop: 6};
      value17.timelineDot = value56;
      const value57 = {width: null, flex: 1, marginTop: 2};
      const get_StyleSheet5 = imported3.StyleSheet;
      const get_hairlineWidth4 = get_StyleSheet5.hairlineWidth;
      value57.width = get_hairlineWidth4;
      value17.timelineLine = value57;
      const value58 = {flex: 1, paddingBottom: 14, rowGap: 2};
      value17.timelineBody = value58;
      const value59 = {flexDirection: "row", justifyContent: "space-between", columnGap: 8};
      value17.timelineHead = value59;
      const value60 = {fontSize: 12};
      value17.timelineTime = value60;
      const value61 = {borderRadius: 12, borderLeftWidth: 3, paddingHorizontal: 12, paddingVertical: 10, rowGap: 4};
      value17.callout = value61;
      const value62 = {fontSize: 13, fontWeight: "600"};
      value17.calloutTitle = value62;
      const value63 = {rowGap: 10};
      value17.steps = value63;
      const value64 = {flexDirection: "row", columnGap: 10, alignItems: "flex-start"};
      value17.stepRow = value64;
      const value65 = {width: 22, height: 22, borderRadius: 11, borderWidth: 1, alignItems: "center", justifyContent: "center"};
      value17.stepIndex = value65;
      const value66 = {fontSize: 11, fontWeight: "600"};
      value17.stepIndexText = value66;
      const value67 = {alignSelf: "flex-start"};
      value17.stepsAction = value67;
      const value68 = {rowGap: 8};
      value17.diffWrap = value68;
      const value69 = {borderWidth: null, borderRadius: 12, overflow: "hidden"};
      const get_StyleSheet6 = imported3.StyleSheet;
      const get_hairlineWidth5 = get_StyleSheet6.hairlineWidth;
      value69.borderWidth = get_hairlineWidth5;
      value17.diffBlock = value69;
      const value70 = {fontSize: 12, paddingHorizontal: 10, paddingVertical: 6};
      value17.diffPath = value70;
      const value71 = {fontSize: 12, paddingHorizontal: 10, lineHeight: 18};
      value17.diffLine = value71;
      const value72 = {flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 6};
      value17.breadcrumb = value72;
      const value73 = {flexDirection: "row", alignItems: "center", columnGap: 6};
      value17.breadcrumbItem = value73;
      const value74 = {fontSize: 13};
      value17.breadcrumbText = value74;
      const value75 = {fontSize: 13};
      value17.breadcrumbSep = value75;
      const value76 = {borderWidth: null, borderRadius: 12, paddingVertical: 6, rowGap: 2};
      const get_StyleSheet7 = imported3.StyleSheet;
      const get_hairlineWidth6 = get_StyleSheet7.hairlineWidth;
      value76.borderWidth = get_hairlineWidth6;
      value17.fileTree = value76;
      const value77 = {flexDirection: "row", columnGap: 6, paddingVertical: 2, paddingRight: 10};
      value17.fileTreeRow = value77;
      const value78 = {fontSize: 12, paddingRight: 4};
      value17.fileTreeIcon = value78;
      const value79 = {fontSize: 13, flexShrink: 1};
      value17.fileTreeName = value79;
      const value80 = {width: 36, height: 36, borderRadius: 18, borderWidth: null, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet8 = imported3.StyleSheet;
      const get_hairlineWidth7 = get_StyleSheet8.hairlineWidth;
      value80.borderWidth = get_hairlineWidth7;
      value17.avatar = value80;
      const value81 = {fontSize: 15, fontWeight: "600"};
      value17.avatarText = value81;
      const value82 = {rowGap: 6};
      value17.blocks = value82;
      const value83 = {flexDirection: "row", flexWrap: "wrap", columnGap: 4, rowGap: 4};
      value17.blockRow = value83;
      const value84 = {alignItems: "center", justifyContent: "center", paddingVertical: 6, paddingHorizontal: 4, borderRadius: 6, minHeight: 30};
      value17.blockCell = value84;
      const value85 = {flexGrow: 0, flexBasis: 0};
      value17.blockCellFixed = value85;
      const value86 = {flexGrow: 1, flexBasis: 0};
      value17.blockCellFlexible = value86;
      const value87 = {borderWidth: null};
      const get_StyleSheet9 = imported3.StyleSheet;
      const get_hairlineWidth8 = get_StyleSheet9.hairlineWidth;
      value87.borderWidth = get_hairlineWidth8;
      value17.blockCellOutlined = value87;
      const value88 = {fontSize: 12, fontWeight: "600"};
      value17.blockCellText = value88;
      const value89 = {fontSize: 9};
      value17.blockCellSub = value89;
      const value90 = {fontSize: 12};
      value17.blockCaption = value90;
      const value91 = {borderRadius: 12, borderWidth: null, padding: 10};
      const get_StyleSheet10 = imported3.StyleSheet;
      const get_hairlineWidth9 = get_StyleSheet10.hairlineWidth;
      value91.borderWidth = get_hairlineWidth9;
      value17.json = value91;
      const value92 = {fontSize: 12, lineHeight: 18};
      value17.jsonText = value92;
      const value93 = {flexDirection: "row", alignItems: "center", columnGap: 6};
      value17.arrowRow = value93;
      const value94 = {alignItems: "center", rowGap: 2};
      value17.arrowCol = value94;
      const value95 = {borderRadius: 1};
      value17.arrowLine = value95;
      const value96 = {fontSize: 14};
      value17.arrowHead = value96;
      const value97 = {fontSize: 12};
      value17.arrowLabel = value97;
      const value98 = Reflect.apply(get_create, get_StyleSheet, [value17]);
      scope[14] = value98;
      return void 0;
    }, env);
  }

  // F14066 · GenuiText
  function make14066(env) {
    return H.capture(function GenuiText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r8 = r6[0];
            r5 = r6[1];
            r7 = r5[8];
            r2 = void 0;
            r7 = Reflect.apply(r8, r2, [r7]);
            r7 = r7.c;
            r1 = 23;
            r7 = Reflect.apply(r7, r2, [r1]);
            r9 = arg1;
            r12 = r9.node;
            r9 = r5[11];
            r9 = Reflect.apply(r8, r2, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r2, []);
            r14 = r9.colors;
            r9 = H.scope(env);
            r13 = "text";
            r9[0] = r13;
            r9[1] = r2;
            r9[2] = r2;
            r10 = r5[8];
            r10 = Reflect.apply(r8, r2, [r10]);
            r10 = r10.c;
            r1 = 4;
            r10 = Reflect.apply(r10, r2, [r1]);
            r11 = r5[9];
            r11 = Reflect.apply(r8, r2, [r11]);
            r11 = r11.useGenuiComputedValues;
            r11 = Reflect.apply(r11, r2, []);
            r9[1] = r11;
            r15 = r5[9];
            r15 = Reflect.apply(r8, r2, [r15]);
            r15 = r15.useGenuiComputedFormats;
            r16 = Reflect.apply(r15, r2, []);
            r9[2] = r16;
            r15 = r10[0];
            if (!(r15 === r16)) { block = 183; continue; }
            r15 = r10[1];
            if (!(r15 === r13)) { block = 183; continue; }
            r15 = r10[2];
            if (!(r15 === r11)) { block = 183; continue; }
            r15 = r10[3];
            block = 218; continue;
          case 183:
            r9 = make24768(r9);
            r0 = 0;
            r10[r0] = r16;
            r0 = 1;
            r10[r0] = r13;
            r0 = 2;
            r10[r0] = r11;
            r0 = 3;
            r10[r0] = r9;
            r15 = r9;
          case 218:
            r9 = r7[0];
            if (!(r9 === r15)) { block = 275; continue; }
            r10 = r7[1];
            r9 = r12.props;
            r9 = r9.content;
            if (!(r10 === r9)) { block = 275; continue; }
            r10 = r7[2];
            r9 = r12.props;
            r9 = r9.text;
            if (!(r10 === r9)) { block = 275; continue; }
            r9 = r7[3];
            r10 = r7[4];
            block = 418; continue;
          case 275:
            r11 = r5[12];
            r11 = Reflect.apply(r8, r2, [r11]);
            r13 = r11.asString;
            r11 = r12.props;
            r11 = r11.content;
            r11 = Reflect.apply(r13, r2, [r11]);
            r3 = null;
            if (!(r11 == r3)) { block = 339; continue; }
            r13 = r5[12];
            r13 = Reflect.apply(r8, r2, [r13]);
            r16 = r13.asString;
            r13 = r12.props;
            r13 = r13.text;
            r11 = Reflect.apply(r16, r2, [r13]);
          case 339:
            if (!(r11 == r3)) { block = 347; continue; }
            r11 = "";
          case 347:
            r11 = Reflect.apply(r15, r2, [r11]);
            r13 = r11.trim;
            r13 = Reflect.apply(r13, r11, []);
            r0 = 0;
            r7[r0] = r15;
            r15 = r12.props;
            r15 = r15.content;
            r0 = 1;
            r7[r0] = r15;
            r15 = r12.props;
            r15 = r15.text;
            r0 = 2;
            r7[r0] = r15;
            r0 = 3;
            r7[r0] = r11;
            r7[r1] = r13;
            r10 = r13;
            r9 = r11;
          case 418:
            if (r10) { block = 425; continue; }
            r3 = null;
            return r3;
          case 425:
            r10 = r5[12];
            r10 = Reflect.apply(r8, r2, [r10]);
            r11 = r10.asString;
            r10 = r12.props;
            r10 = r10.size;
            r11 = Reflect.apply(r11, r2, [r10]);
            r3 = null;
            r4 = r11 == r3;
            r13 = void 0;
            if (r4) { block = 474; continue; }
            r10 = r11.toLowerCase;
            r13 = Reflect.apply(r10, r11, []);
          case 474:
            r1 = 15;
            r10 = r1;
            if (!r13) { block = 501; continue; }
            r11 = r6[10];
            r11 = r11[r13];
            if (!(r11 == r3)) { block = 498; continue; }
            r11 = r1;
          case 498:
            r10 = r11;
          case 501:
            r11 = r7[5];
            if (!(r11 === r14)) { block = 536; continue; }
            r13 = r7[6];
            r11 = r12.props;
            r11 = r11.tone;
            if (!(r13 === r11)) { block = 536; continue; }
            r11 = r7[7];
            block = 728; continue;
          case 536:
            r13 = r5[12];
            r13 = Reflect.apply(r8, r2, [r13]);
            r15 = r13.asString;
            r13 = r12.props;
            r13 = r13.tone;
            r15 = Reflect.apply(r15, r2, [r13]);
            r4 = r15 == r3;
            r16 = void 0;
            if (r4) { block = 583; continue; }
            r13 = r15.toLowerCase;
            r16 = Reflect.apply(r13, r15, []);
          case 583:
            r13 = "danger";
            if (r13 === r16) { block = 679; continue; }
            r13 = "error";
            if (r13 === r16) { block = 679; continue; }
            r13 = "success";
            if (r13 === r16) { block = 671; continue; }
            r13 = "warning";
            if (r13 === r16) { block = 663; continue; }
            r13 = "warn";
            if (r13 === r16) { block = 663; continue; }
            r13 = "info";
            if (r13 === r16) { block = 656; continue; }
            r13 = "accent";
            if (r13 === r16) { block = 656; continue; }
            r15 = "muted";
            r13 = void 0;
            if (!(r15 === r16)) { block = 685; continue; }
            r13 = r14.textMuted;
            block = 685; continue;
          case 656:
            r13 = r14.accent;
            block = 685; continue;
          case 663:
            r13 = r14.warn;
            block = 685; continue;
          case 671:
            r13 = r14.success;
            block = 685; continue;
          case 679:
            r13 = r14.danger;
          case 685:
            if (!(r13 == r3)) { block = 694; continue; }
            r13 = r14.text;
          case 694:
            r0 = 5;
            r7[r0] = r14;
            r14 = r12.props;
            r14 = r14.tone;
            r0 = 6;
            r7[r0] = r14;
            r0 = 7;
            r7[r0] = r13;
            r11 = r13;
          case 728:
            r13 = r5[12];
            r13 = Reflect.apply(r8, r2, [r13]);
            r14 = r13.asBool;
            r13 = r12.props;
            r13 = r13.mono;
            r13 = Reflect.apply(r14, r2, [r13]);
            r14 = r12.props;
            r15 = r14.align;
            if (!(r15 == r3)) { block = 817; continue; }
            r14 = r5[12];
            r14 = Reflect.apply(r8, r2, [r14]);
            r14 = r14.asBool;
            r12 = r12.props;
            r12 = r12.center;
            r14 = Reflect.apply(r14, r2, [r12]);
            r12 = void 0;
            if (!r14) { block = 814; continue; }
            r12 = "center";
          case 814:
            r15 = r12;
          case 817:
            r12 = r7[8];
            if (!(r12 === r15)) { block = 831; continue; }
            r12 = r7[9];
            block = 868; continue;
          case 831:
            r14 = r5[13];
            r14 = Reflect.apply(r8, r2, [r14]);
            r14 = r14.alignOf;
            r14 = Reflect.apply(r14, r2, [r15]);
            r0 = 8;
            r7[r0] = r15;
            r0 = 9;
            r7[r0] = r14;
            r12 = r14;
          case 868:
            r3 = true;
            if (r13 === r3) { block = 1093; continue; }
            r13 = "center";
            if (r12 === r13) { block = 907; continue; }
            r13 = "right";
            r14 = void 0;
            if (!(r12 === r13)) { block = 905; continue; }
            r13 = r6[14];
            r14 = r13.alignRight;
          case 905:
            block = 917; continue;
          case 907:
            r13 = r6[14];
            r14 = r13.alignCenter;
          case 917:
            r13 = r7[17];
            if (!(r13 === r9)) { block = 939; continue; }
            r13 = r7[18];
            if (!(r13 === r10)) { block = 939; continue; }
            r13 = r7[19];
            block = 1007; continue;
          case 939:
            r15 = r6[7];
            r15 = r15.jsx;
            r5 = r5[13];
            r5 = Reflect.apply(r8, r2, [r5]);
            r8 = r5.GenuiRichText;
            r5 = {content: null, size: null};
            r5.content = r9;
            r5.size = r10;
            r5 = Reflect.apply(r15, r2, [r8, r5]);
            r0 = 17;
            r7[r0] = r9;
            r0 = 18;
            r7[r0] = r10;
            r0 = 19;
            r7[r0] = r5;
            r13 = r5;
          case 1007:
            r5 = r7[20];
            if (!(r5 === r14)) { block = 1029; continue; }
            r5 = r7[21];
            if (!(r5 === r13)) { block = 1029; continue; }
            r5 = r7[22];
            block = 1091; continue;
          case 1029:
            r8 = r6[7];
            r16 = r8.jsx;
            r8 = r6[3];
            r15 = r8.View;
            r8 = {style: null, children: null};
            r8.style = r14;
            r8.children = r13;
            r8 = Reflect.apply(r16, r2, [r15, r8]);
            r0 = 20;
            r7[r0] = r14;
            r0 = 21;
            r7[r0] = r13;
            r0 = 22;
            r7[r0] = r8;
            r5 = r8;
          case 1091:
            return r5;
          case 1093:
            r5 = r7[10];
            if (!(r5 === r12)) { block = 1123; continue; }
            r5 = r7[11];
            if (!(r5 === r11)) { block = 1123; continue; }
            r5 = r7[12];
            if (!(r5 === r10)) { block = 1123; continue; }
            r8 = r7[13];
            block = 1198; continue;
          case 1123:
            r5 = r6[14];
            r13 = r5.mono;
            r5 = [];
            r5[0] = r13;
            r13 = {color: null, fontSize: null, textAlign: null};
            r13.color = r11;
            r13.fontSize = r10;
            r13.textAlign = r12;
            r5[1] = r13;
            r0 = 10;
            r7[r0] = r12;
            r0 = 11;
            r7[r0] = r11;
            r0 = 12;
            r7[r0] = r10;
            r0 = 13;
            r7[r0] = r5;
            r8 = r5;
          case 1198:
            r5 = r7[14];
            if (!(r5 === r9)) { block = 1220; continue; }
            r5 = r7[15];
            if (!(r5 === r8)) { block = 1220; continue; }
            r5 = r7[16];
            block = 1279; continue;
          case 1220:
            r10 = r6[7];
            r11 = r10.jsx;
            r6 = r6[5];
            r10 = r6.default;
            r6 = {style: null, selectable: true, children: null};
            r6.style = r8;
            r6.children = r9;
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r0 = 14;
            r7[r0] = r9;
            r7[r1] = r8;
            r1 = 16;
            r7[r1] = r6;
            r5 = r6;
          case 1279:
            return r5;
        }
      }
    }, env);
  }

  // F14067 · GenuiBadge
  function make14067(env) {
    return H.capture(function GenuiBadge(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r13 = r6[0];
            r5 = r6[1];
            r7 = r5[8];
            r2 = void 0;
            r7 = Reflect.apply(r13, r2, [r7]);
            r7 = r7.c;
            r0 = 23;
            r7 = Reflect.apply(r7, r2, [r0]);
            r8 = arg1;
            r10 = r8.node;
            r8 = r5[11];
            r8 = Reflect.apply(r13, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r9 = r8.colors;
            r8 = H.scope(env);
            r15 = "badge";
            r8[0] = r15;
            r8[1] = r2;
            r8[2] = r2;
            r11 = r5[8];
            r11 = Reflect.apply(r13, r2, [r11]);
            r11 = r11.c;
            r0 = 4;
            r12 = Reflect.apply(r11, r2, [r0]);
            r11 = r5[9];
            r11 = Reflect.apply(r13, r2, [r11]);
            r11 = r11.useGenuiComputedValues;
            r14 = Reflect.apply(r11, r2, []);
            r8[1] = r14;
            r11 = r5[9];
            r11 = Reflect.apply(r13, r2, [r11]);
            r11 = r11.useGenuiComputedFormats;
            r16 = Reflect.apply(r11, r2, []);
            r8[2] = r16;
            r11 = r12[0];
            if (!(r11 === r16)) { block = 183; continue; }
            r11 = r12[1];
            if (!(r11 === r15)) { block = 183; continue; }
            r11 = r12[2];
            if (!(r11 === r14)) { block = 183; continue; }
            r11 = r12[3];
            block = 218; continue;
          case 183:
            r8 = make24768(r8);
            r1 = 0;
            r12[r1] = r16;
            r1 = 1;
            r12[r1] = r15;
            r1 = 2;
            r12[r1] = r14;
            r1 = 3;
            r12[r1] = r8;
            r11 = r8;
          case 218:
            r8 = r7[0];
            if (!(r8 === r11)) { block = 250; continue; }
            r12 = r7[1];
            r8 = r10.props;
            r8 = r8.label;
            if (!(r12 === r8)) { block = 250; continue; }
            r12 = r7[2];
            block = 327; continue;
          case 250:
            r8 = r5[12];
            r8 = Reflect.apply(r13, r2, [r8]);
            r14 = r8.asString;
            r8 = r10.props;
            r8 = r8.label;
            r8 = Reflect.apply(r14, r2, [r8]);
            r3 = null;
            if (!(r8 == r3)) { block = 289; continue; }
            r8 = "";
          case 289:
            r8 = Reflect.apply(r11, r2, [r8]);
            r1 = 0;
            r7[r1] = r11;
            r11 = r10.props;
            r11 = r11.label;
            r1 = 1;
            r7[r1] = r11;
            r1 = 2;
            r7[r1] = r8;
            r12 = r8;
          case 327:
            if (r12) { block = 334; continue; }
            r3 = null;
            return r3;
          case 334:
            r8 = r7[3];
            if (!(r8 === r9)) { block = 369; continue; }
            r11 = r7[4];
            r8 = r10.props;
            r8 = r8.tone;
            if (!(r11 === r8)) { block = 369; continue; }
            r8 = r7[5];
            block = 560; continue;
          case 369:
            r11 = r5[12];
            r11 = Reflect.apply(r13, r2, [r11]);
            r14 = r11.asString;
            r11 = r10.props;
            r11 = r11.tone;
            r14 = Reflect.apply(r14, r2, [r11]);
            r3 = null;
            r4 = r14 == r3;
            r15 = void 0;
            if (r4) { block = 418; continue; }
            r11 = r14.toLowerCase;
            r15 = Reflect.apply(r11, r14, []);
          case 418:
            r11 = "danger";
            if (r11 === r15) { block = 514; continue; }
            r11 = "error";
            if (r11 === r15) { block = 514; continue; }
            r11 = "success";
            if (r11 === r15) { block = 506; continue; }
            r11 = "warning";
            if (r11 === r15) { block = 498; continue; }
            r11 = "warn";
            if (r11 === r15) { block = 498; continue; }
            r11 = "info";
            if (r11 === r15) { block = 491; continue; }
            r11 = "accent";
            if (r11 === r15) { block = 491; continue; }
            r14 = "muted";
            r11 = void 0;
            if (!(r14 === r15)) { block = 520; continue; }
            r11 = r9.textMuted;
            block = 520; continue;
          case 491:
            r11 = r9.accent;
            block = 520; continue;
          case 498:
            r11 = r9.warn;
            block = 520; continue;
          case 506:
            r11 = r9.success;
            block = 520; continue;
          case 514:
            r11 = r9.danger;
          case 520:
            if (!(r11 == r3)) { block = 529; continue; }
            r11 = r9.textSecondary;
          case 529:
            r1 = 3;
            r7[r1] = r9;
            r14 = r10.props;
            r14 = r14.tone;
            r7[r0] = r14;
            r0 = 5;
            r7[r0] = r11;
            r8 = r11;
          case 560:
            r14 = r7[6];
            r11 = r10.props;
            r11 = r11.icon;
            if (!(r14 === r11)) { block = 584; continue; }
            r11 = r7[7];
            block = 640; continue;
          case 584:
            r5 = r5[12];
            r5 = Reflect.apply(r13, r2, [r5]);
            r13 = r5.asString;
            r5 = r10.props;
            r5 = r5.icon;
            r5 = Reflect.apply(r13, r2, [r5]);
            r10 = r10.props;
            r10 = r10.icon;
            r0 = 6;
            r7[r0] = r10;
            r0 = 7;
            r7[r0] = r5;
            r11 = r5;
          case 640:
            r10 = r7[8];
            r5 = r9.border;
            if (!(r10 === r5)) { block = 673; continue; }
            r10 = r7[9];
            r5 = r9.innerBlockBg;
            if (!(r10 === r5)) { block = 673; continue; }
            r10 = r7[10];
            block = 755; continue;
          case 673:
            r5 = r6[14];
            r13 = r5.badge;
            r5 = [];
            r5[0] = r13;
            r13 = {borderColor: null, backgroundColor: null};
            r14 = r9.border;
            r13.borderColor = r14;
            r14 = r9.innerBlockBg;
            r13.backgroundColor = r14;
            r5[1] = r13;
            r13 = r9.border;
            r0 = 8;
            r7[r0] = r13;
            r9 = r9.innerBlockBg;
            r0 = 9;
            r7[r0] = r9;
            r0 = 10;
            r7[r0] = r5;
            r10 = r5;
          case 755:
            r5 = r7[11];
            if (!(r5 === r8)) { block = 777; continue; }
            r5 = r7[12];
            if (!(r5 === r11)) { block = 777; continue; }
            r9 = r7[13];
            block = 876; continue;
          case 777:
            r5 = null;
            if (!r11) { block = 852; continue; }
            r13 = r6[7];
            r15 = r13.jsx;
            r13 = r6[5];
            r14 = r13.default;
            r13 = {style: null, children: null};
            r16 = r6[14];
            r17 = r16.badgeText;
            r16 = [];
            r16[0] = r17;
            r17 = {color: null};
            r17.color = r8;
            r16[1] = r17;
            r13.style = r16;
            r13.children = r11;
            r5 = Reflect.apply(r15, r2, [r14, r13]);
          case 852:
            r0 = 11;
            r7[r0] = r8;
            r0 = 12;
            r7[r0] = r11;
            r0 = 13;
            r7[r0] = r5;
            r9 = r5;
          case 876:
            r5 = r7[14];
            if (!(r5 === r8)) { block = 890; continue; }
            r11 = r7[15];
            block = 939; continue;
          case 890:
            r5 = r6[14];
            r13 = r5.badgeText;
            r5 = [];
            r5[0] = r13;
            r13 = {color: null};
            r13.color = r8;
            r5[1] = r13;
            r0 = 14;
            r7[r0] = r8;
            r0 = 15;
            r7[r0] = r5;
            r11 = r5;
          case 939:
            r5 = r7[16];
            if (!(r5 === r12)) { block = 961; continue; }
            r5 = r7[17];
            if (!(r5 === r11)) { block = 961; continue; }
            r8 = r7[18];
            block = 1023; continue;
          case 961:
            r5 = r6[7];
            r14 = r5.jsx;
            r5 = r6[5];
            r13 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r11;
            r5.children = r12;
            r5 = Reflect.apply(r14, r2, [r13, r5]);
            r0 = 16;
            r7[r0] = r12;
            r0 = 17;
            r7[r0] = r11;
            r0 = 18;
            r7[r0] = r5;
            r8 = r5;
          case 1023:
            r5 = r7[19];
            if (!(r5 === r10)) { block = 1053; continue; }
            r5 = r7[20];
            if (!(r5 === r9)) { block = 1053; continue; }
            r5 = r7[21];
            if (!(r5 === r8)) { block = 1053; continue; }
            r5 = r7[22];
            block = 1134; continue;
          case 1053:
            r11 = r6[7];
            r12 = r11.jsxs;
            r6 = r6[3];
            r11 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r10;
            r13 = [];
            r13[0] = r9;
            r13[1] = r8;
            r6.children = r13;
            r6 = Reflect.apply(r12, r2, [r11, r6]);
            r0 = 19;
            r7[r0] = r10;
            r0 = 20;
            r7[r0] = r9;
            r0 = 21;
            r7[r0] = r8;
            r0 = 22;
            r7[r0] = r6;
            r5 = r6;
          case 1134:
            return r5;
        }
      }
    }, env);
  }

  // F14068 · GenuiStat
  function make14068(env) {
    return H.capture(function GenuiStat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r17 = r6[0];
            r10 = r6[1];
            r5 = r10[8];
            r2 = void 0;
            r5 = Reflect.apply(r17, r2, [r5]);
            r5 = r5.c;
            r0 = 35;
            r7 = Reflect.apply(r5, r2, [r0]);
            r5 = arg1;
            r11 = r5.node;
            r5 = r10[11];
            r5 = Reflect.apply(r17, r2, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r2, []);
            r15 = r5.colors;
            r5 = H.scope(env);
            r12 = "stat";
            r5[0] = r12;
            r5[1] = r2;
            r5[2] = r2;
            r8 = r10[8];
            r8 = Reflect.apply(r17, r2, [r8]);
            r8 = r8.c;
            r0 = 4;
            r8 = Reflect.apply(r8, r2, [r0]);
            r9 = r10[9];
            r9 = Reflect.apply(r17, r2, [r9]);
            r9 = r9.useGenuiComputedValues;
            r9 = Reflect.apply(r9, r2, []);
            r5[1] = r9;
            r13 = r10[9];
            r13 = Reflect.apply(r17, r2, [r13]);
            r13 = r13.useGenuiComputedFormats;
            r13 = Reflect.apply(r13, r2, []);
            r5[2] = r13;
            r14 = r8[0];
            if (!(r14 === r13)) { block = 183; continue; }
            r14 = r8[1];
            if (!(r14 === r12)) { block = 183; continue; }
            r14 = r8[2];
            if (!(r14 === r9)) { block = 183; continue; }
            r16 = r8[3];
            block = 218; continue;
          case 183:
            r5 = make24768(r5);
            r1 = 0;
            r8[r1] = r13;
            r1 = 1;
            r8[r1] = r12;
            r1 = 2;
            r8[r1] = r9;
            r1 = 3;
            r8[r1] = r5;
            r16 = r5;
          case 218:
            r5 = r7[0];
            if (!(r5 === r16)) { block = 250; continue; }
            r8 = r7[1];
            r5 = r11.props;
            r5 = r5.label;
            if (!(r8 === r5)) { block = 250; continue; }
            r9 = r7[2];
            block = 327; continue;
          case 250:
            r5 = r10[12];
            r5 = Reflect.apply(r17, r2, [r5]);
            r8 = r5.asString;
            r5 = r11.props;
            r5 = r5.label;
            r5 = Reflect.apply(r8, r2, [r5]);
            r3 = null;
            if (!(r5 == r3)) { block = 289; continue; }
            r5 = "";
          case 289:
            r5 = Reflect.apply(r16, r2, [r5]);
            r1 = 0;
            r7[r1] = r16;
            r8 = r11.props;
            r8 = r8.label;
            r1 = 1;
            r7[r1] = r8;
            r1 = 2;
            r7[r1] = r5;
            r9 = r5;
          case 327:
            r5 = r7[3];
            if (!(r5 === r16)) { block = 359; continue; }
            r8 = r7[4];
            r5 = r11.props;
            r5 = r5.value;
            if (!(r8 === r5)) { block = 359; continue; }
            r8 = r7[5];
            block = 434; continue;
          case 359:
            r5 = r10[12];
            r5 = Reflect.apply(r17, r2, [r5]);
            r12 = r5.asString;
            r5 = r11.props;
            r5 = r5.value;
            r5 = Reflect.apply(r12, r2, [r5]);
            r3 = null;
            if (!(r5 == r3)) { block = 398; continue; }
            r5 = "";
          case 398:
            r5 = Reflect.apply(r16, r2, [r5]);
            r1 = 3;
            r7[r1] = r16;
            r12 = r11.props;
            r12 = r12.value;
            r7[r0] = r12;
            r0 = 5;
            r7[r0] = r5;
            r8 = r5;
          case 434:
            r12 = r7[6];
            r5 = r15.danger;
            if (!(r12 === r5)) { block = 537; continue; }
            r12 = r7[7];
            r5 = r15.success;
            if (!(r12 === r5)) { block = 537; continue; }
            r12 = r7[8];
            r5 = r15.textSecondary;
            if (!(r12 === r5)) { block = 537; continue; }
            r5 = r7[9];
            if (!(r5 === r16)) { block = 537; continue; }
            r12 = r7[10];
            r5 = r11.props;
            r5 = r5.delta;
            if (!(r12 === r5)) { block = 537; continue; }
            r12 = r7[11];
            r5 = r11.props;
            r5 = r5.size;
            if (!(r12 === r5)) { block = 537; continue; }
            r13 = r7[12];
            r14 = r7[13];
            r12 = r7[14];
            block = 900; continue;
          case 537:
            r5 = r10[12];
            r5 = Reflect.apply(r17, r2, [r5]);
            r18 = r5.asString;
            r5 = r11.props;
            r5 = r5.delta;
            r19 = Reflect.apply(r18, r2, [r5]);
            r3 = null;
            r4 = r19 == r3;
            r5 = void 0;
            if (r4) { block = 587; continue; }
            r18 = r19.trim;
            r5 = Reflect.apply(r18, r19, []);
          case 587:
            if (!(r5 == r3)) { block = 595; continue; }
            r5 = "";
          case 595:
            r18 = Reflect.apply(r16, r2, [r5]);
            r5 = r18.trim;
            r5 = Reflect.apply(r5, r18, []);
            r19 = r7[15];
            r18 = r11.props;
            r18 = r18.size;
            if (!(r19 === r18)) { block = 633; continue; }
            r18 = r7[16];
            block = 707; continue;
          case 633:
            r10 = r10[12];
            r10 = Reflect.apply(r17, r2, [r10]);
            r17 = r10.asString;
            r10 = r11.props;
            r10 = r10.size;
            r19 = Reflect.apply(r17, r2, [r10]);
            r4 = r19 == r3;
            r10 = void 0;
            if (r4) { block = 680; continue; }
            r17 = r19.toLowerCase;
            r10 = Reflect.apply(r17, r19, []);
          case 680:
            r17 = r11.props;
            r17 = r17.size;
            r0 = 15;
            r7[r0] = r17;
            r0 = 16;
            r7[r0] = r10;
            r18 = r10;
          case 707:
            r4 = r5 == r3;
            r10 = void 0;
            if (r4) { block = 730; continue; }
            r19 = r5.startsWith;
            r17 = "-";
            r10 = Reflect.apply(r19, r5, [r17]);
          case 730:
            if (r10) { block = 776; continue; }
            r3 = r5 == r3;
            r10 = void 0;
            if (r3) { block = 758; continue; }
            r19 = r5.startsWith;
            r17 = "+";
            r10 = Reflect.apply(r19, r5, [r17]);
          case 758:
            if (r10) { block = 768; continue; }
            r10 = r15.textSecondary;
            block = 774; continue;
          case 768:
            r10 = r15.success;
          case 774:
            block = 782; continue;
          case 776:
            r10 = r15.danger;
          case 782:
            r17 = "hero";
            r3 = r18 === r17;
            r17 = r15.danger;
            r0 = 6;
            r7[r0] = r17;
            r17 = r15.success;
            r0 = 7;
            r7[r0] = r17;
            r17 = r15.textSecondary;
            r0 = 8;
            r7[r0] = r17;
            r0 = 9;
            r7[r0] = r16;
            r16 = r11.props;
            r16 = r16.delta;
            r0 = 10;
            r7[r0] = r16;
            r11 = r11.props;
            r11 = r11.size;
            r0 = 11;
            r7[r0] = r11;
            r0 = 12;
            r7[r0] = r5;
            r0 = 13;
            r7[r0] = r3;
            r0 = 14;
            r7[r0] = r10;
            r12 = r10;
            r14 = r3;
            r13 = r5;
          case 900:
            r10 = r7[17];
            r5 = r15.border;
            if (!(r10 === r5)) { block = 933; continue; }
            r10 = r7[18];
            r5 = r15.sunkenBg;
            if (!(r10 === r5)) { block = 933; continue; }
            r11 = r7[19];
            block = 1015; continue;
          case 933:
            r5 = r6[14];
            r10 = r5.stat;
            r5 = [];
            r5[0] = r10;
            r10 = {backgroundColor: null, borderColor: null};
            r16 = r15.sunkenBg;
            r10.backgroundColor = r16;
            r16 = r15.border;
            r10.borderColor = r16;
            r5[1] = r10;
            r10 = r15.border;
            r0 = 17;
            r7[r0] = r10;
            r10 = r15.sunkenBg;
            r0 = 18;
            r7[r0] = r10;
            r0 = 19;
            r7[r0] = r5;
            r11 = r5;
          case 1015:
            r10 = r7[20];
            r5 = r15.textSecondary;
            if (!(r10 === r5)) { block = 1042; continue; }
            r5 = r7[21];
            if (!(r5 === r9)) { block = 1042; continue; }
            r10 = r7[22];
            block = 1155; continue;
          case 1042:
            r5 = null;
            if (!r9) { block = 1126; continue; }
            r16 = r6[7];
            r18 = r16.jsx;
            r16 = r6[5];
            r17 = r16.default;
            r16 = {style: null, numberOfLines: 2, children: null};
            r19 = r6[14];
            r20 = r19.statLabel;
            r19 = [];
            r19[0] = r20;
            r20 = {color: null};
            r21 = r15.textSecondary;
            r20.color = r21;
            r19[1] = r20;
            r16.style = r19;
            r16.children = r9;
            r5 = Reflect.apply(r18, r2, [r17, r16]);
          case 1126:
            r16 = r15.textSecondary;
            r0 = 20;
            r7[r0] = r16;
            r0 = 21;
            r7[r0] = r9;
            r0 = 22;
            r7[r0] = r5;
            r10 = r5;
          case 1155:
            r9 = r7[23];
            r5 = r15.text;
            if (!(r9 === r5)) { block = 1193; continue; }
            r5 = r7[24];
            if (!(r5 === r14)) { block = 1193; continue; }
            r5 = r7[25];
            if (!(r5 === r8)) { block = 1193; continue; }
            r9 = r7[26];
            block = 1331; continue;
          case 1193:
            r5 = null;
            if (!r8) { block = 1295; continue; }
            r16 = r6[7];
            r18 = r16.jsx;
            r16 = r6[5];
            r17 = r16.default;
            r16 = {scaleFont: null, style: null, numberOfLines: 1, children: null};
            r3 = !r14;
            r16.scaleFont = r3;
            r19 = r6[14];
            if (r14) { block = 1248; continue; }
            r20 = r19.statValue;
            block = 1254; continue;
          case 1248:
            r20 = r19.statValueHero;
          case 1254:
            r19 = [];
            r19[0] = r20;
            r20 = {color: null};
            r21 = r15.text;
            r20.color = r21;
            r19[1] = r20;
            r16.style = r19;
            r16.children = r8;
            r5 = Reflect.apply(r18, r2, [r17, r16]);
          case 1295:
            r15 = r15.text;
            r0 = 23;
            r7[r0] = r15;
            r0 = 24;
            r7[r0] = r14;
            r0 = 25;
            r7[r0] = r8;
            r0 = 26;
            r7[r0] = r5;
            r9 = r5;
          case 1331:
            r5 = r7[27];
            if (!(r5 === r13)) { block = 1353; continue; }
            r5 = r7[28];
            if (!(r5 === r12)) { block = 1353; continue; }
            r8 = r7[29];
            block = 1452; continue;
          case 1353:
            r5 = null;
            if (!r13) { block = 1428; continue; }
            r14 = r6[7];
            r16 = r14.jsx;
            r14 = r6[5];
            r15 = r14.default;
            r14 = {style: null, children: null};
            r17 = r6[14];
            r18 = r17.statDelta;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r18.color = r12;
            r17[1] = r18;
            r14.style = r17;
            r14.children = r13;
            r5 = Reflect.apply(r16, r2, [r15, r14]);
          case 1428:
            r0 = 27;
            r7[r0] = r13;
            r0 = 28;
            r7[r0] = r12;
            r0 = 29;
            r7[r0] = r5;
            r8 = r5;
          case 1452:
            r5 = r7[30];
            if (!(r5 === r11)) { block = 1490; continue; }
            r5 = r7[31];
            if (!(r5 === r10)) { block = 1490; continue; }
            r5 = r7[32];
            if (!(r5 === r9)) { block = 1490; continue; }
            r5 = r7[33];
            if (!(r5 === r8)) { block = 1490; continue; }
            r5 = r7[34];
            block = 1582; continue;
          case 1490:
            r12 = r6[7];
            r13 = r12.jsxs;
            r6 = r6[3];
            r12 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r11;
            r14 = [];
            r14[0] = r10;
            r14[1] = r9;
            r14[2] = r8;
            r6.children = r14;
            r6 = Reflect.apply(r13, r2, [r12, r6]);
            r0 = 30;
            r7[r0] = r11;
            r0 = 31;
            r7[r0] = r10;
            r0 = 32;
            r7[r0] = r9;
            r0 = 33;
            r7[r0] = r8;
            r0 = 34;
            r7[r0] = r6;
            r5 = r6;
          case 1582:
            return r5;
        }
      }
    }, env);
  }

  // F14069 · GenuiProgress
  function make14069(env) {
    return H.capture(function GenuiProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r15 = r13[0];
            r14 = r13[1];
            r6 = r14[8];
            r4 = void 0;
            r6 = Reflect.apply(r15, r4, [r6]);
            r6 = r6.c;
            r1 = 59;
            r8 = Reflect.apply(r6, r4, [r1]);
            r6 = arg1;
            r6 = r6.node;
            r7 = r14[11];
            r7 = Reflect.apply(r15, r4, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r4, []);
            r11 = r7.colors;
            r7 = H.scope(env);
            r12 = "progress";
            r7[0] = r12;
            r7[1] = r4;
            r7[2] = r4;
            r9 = r14[8];
            r9 = Reflect.apply(r15, r4, [r9]);
            r9 = r9.c;
            r1 = 4;
            r9 = Reflect.apply(r9, r4, [r1]);
            r10 = r14[9];
            r10 = Reflect.apply(r15, r4, [r10]);
            r10 = r10.useGenuiComputedValues;
            r10 = Reflect.apply(r10, r4, []);
            r7[1] = r10;
            r16 = r14[9];
            r16 = Reflect.apply(r15, r4, [r16]);
            r16 = r16.useGenuiComputedFormats;
            r16 = Reflect.apply(r16, r4, []);
            r7[2] = r16;
            r17 = r9[0];
            if (!(r17 === r16)) { block = 183; continue; }
            r17 = r9[1];
            if (!(r17 === r12)) { block = 183; continue; }
            r17 = r9[2];
            if (!(r17 === r10)) { block = 183; continue; }
            r17 = r9[3];
            block = 218; continue;
          case 183:
            r7 = make24768(r7);
            r0 = 0;
            r9[r0] = r16;
            r0 = 1;
            r9[r0] = r12;
            r0 = 2;
            r9[r0] = r10;
            r0 = 3;
            r9[r0] = r7;
            r17 = r7;
          case 218:
            r7 = r8[0];
            if (!(r7 === r17)) { block = 250; continue; }
            r9 = r8[1];
            r7 = r6.props;
            r7 = r7.label;
            if (!(r9 === r7)) { block = 250; continue; }
            r7 = r8[2];
            block = 327; continue;
          case 250:
            r9 = r14[12];
            r9 = Reflect.apply(r15, r4, [r9]);
            r10 = r9.asString;
            r9 = r6.props;
            r9 = r9.label;
            r9 = Reflect.apply(r10, r4, [r9]);
            r5 = null;
            if (!(r9 == r5)) { block = 289; continue; }
            r9 = "";
          case 289:
            r9 = Reflect.apply(r17, r4, [r9]);
            r0 = 0;
            r8[r0] = r17;
            r10 = r6.props;
            r10 = r10.label;
            r0 = 1;
            r8[r0] = r10;
            r0 = 2;
            r8[r0] = r9;
            r7 = r9;
          case 327:
            r10 = r8[3];
            r9 = r6.props;
            r9 = r9.value;
            if (!(r10 === r9)) { block = 351; continue; }
            r19 = r8[4];
            block = 413; continue;
          case 351:
            r9 = r14[12];
            r9 = Reflect.apply(r15, r4, [r9]);
            r10 = r9.asNumber;
            r9 = r6.props;
            r9 = r9.value;
            r9 = Reflect.apply(r10, r4, [r9]);
            r5 = null;
            if (!(r9 == r5)) { block = 389; continue; }
            r9 = 0;
          case 389:
            r10 = r6.props;
            r10 = r10.value;
            r0 = 3;
            r8[r0] = r10;
            r8[r1] = r9;
            r19 = r9;
          case 413:
            r9 = globalThis;
            r16 = H.globalValue("Math");
            r12 = r16.max;
            r18 = H.globalValue("Math");
            r10 = r18.min;
            r2 = 100;
            r10 = Reflect.apply(r10, r18, [r2, r19]);
            r1 = 0;
            r12 = Reflect.apply(r12, r16, [r1, r10]);
            r10 = r8[5];
            if (!(r10 === r17)) { block = 498; continue; }
            r16 = r8[6];
            r10 = r6.props;
            r10 = r10.valueLabel;
            if (!(r16 === r10)) { block = 498; continue; }
            r10 = r8[7];
            if (!(r10 === r12)) { block = 498; continue; }
            r10 = r8[8];
            block = 624; continue;
          case 498:
            r16 = r14[12];
            r16 = Reflect.apply(r15, r4, [r16]);
            r18 = r16.asString;
            r16 = r6.props;
            r16 = r16.valueLabel;
            r16 = Reflect.apply(r18, r4, [r16]);
            r5 = null;
            if (!(r16 == r5)) { block = 577; continue; }
            r19 = H.globalValue("Math");
            r18 = r19.round;
            r21 = Reflect.apply(r18, r19, [r12]);
            r18 = H.globalValue("HermesInternal");
            r20 = r18.concat;
            r19 = "%";
            r18 = "";
            r16 = Reflect.apply(r20, r18, [r21, r19]);
          case 577:
            r16 = Reflect.apply(r17, r4, [r16]);
            r0 = 5;
            r8[r0] = r17;
            r17 = r6.props;
            r17 = r17.valueLabel;
            r0 = 6;
            r8[r0] = r17;
            r0 = 7;
            r8[r0] = r12;
            r0 = 8;
            r8[r0] = r16;
            r10 = r16;
          case 624:
            r16 = r14[12];
            r16 = Reflect.apply(r15, r4, [r16]);
            r17 = r16.asNumber;
            r16 = r6.props;
            r16 = r16.target;
            r17 = Reflect.apply(r17, r4, [r16]);
            r14 = r14[12];
            r14 = Reflect.apply(r15, r4, [r14]);
            r14 = r14.asString;
            r6 = r6.props;
            r6 = r6.variant;
            r16 = Reflect.apply(r14, r4, [r6]);
            r6 = null;
            r5 = r16 == r6;
            r15 = void 0;
            if (r5) { block = 704; continue; }
            r14 = r16.toLowerCase;
            r15 = Reflect.apply(r14, r16, []);
          case 704:
            r14 = "ring";
            if (r15 === r14) { block = 1797; continue; }
            r15 = r8[33];
            r14 = r11.textSecondary;
            if (!(r15 === r14)) { block = 744; continue; }
            r14 = r8[34];
            if (!(r14 === r7)) { block = 744; continue; }
            r18 = r8[35];
            block = 853; continue;
          case 744:
            r14 = null;
            if (!r7) { block = 824; continue; }
            r15 = r13[7];
            r19 = r15.jsx;
            r15 = r13[5];
            r16 = r15.default;
            r15 = {style: null, children: null};
            r20 = r13[14];
            r21 = r20.progressLabel;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r22 = r11.textSecondary;
            r21.color = r22;
            r20[1] = r21;
            r15.style = r20;
            r15.children = r7;
            r14 = Reflect.apply(r19, r4, [r16, r15]);
          case 824:
            r15 = r11.textSecondary;
            r0 = 33;
            r8[r0] = r15;
            r0 = 34;
            r8[r0] = r7;
            r0 = 35;
            r8[r0] = r14;
            r18 = r14;
          case 853:
            r15 = r8[36];
            r14 = r11.text;
            if (!(r15 === r14)) { block = 872; continue; }
            r16 = r8[37];
            block = 931; continue;
          case 872:
            r14 = r13[14];
            r15 = r14.progressValue;
            r14 = [];
            r14[0] = r15;
            r15 = {color: null};
            r19 = r11.text;
            r15.color = r19;
            r14[1] = r15;
            r15 = r11.text;
            r0 = 36;
            r8[r0] = r15;
            r0 = 37;
            r8[r0] = r14;
            r16 = r14;
          case 931:
            r14 = r8[38];
            if (!(r14 === r16)) { block = 953; continue; }
            r14 = r8[39];
            if (!(r14 === r10)) { block = 953; continue; }
            r15 = r8[40];
            block = 1015; continue;
          case 953:
            r14 = r13[7];
            r20 = r14.jsx;
            r14 = r13[5];
            r19 = r14.default;
            r14 = {style: null, children: null};
            r14.style = r16;
            r14.children = r10;
            r14 = Reflect.apply(r20, r4, [r19, r14]);
            r0 = 38;
            r8[r0] = r16;
            r0 = 39;
            r8[r0] = r10;
            r0 = 40;
            r8[r0] = r14;
            r15 = r14;
          case 1015:
            r14 = r8[41];
            if (!(r14 === r18)) { block = 1037; continue; }
            r14 = r8[42];
            if (!(r14 === r15)) { block = 1037; continue; }
            r16 = r8[43];
            block = 1121; continue;
          case 1037:
            r14 = r13[7];
            r20 = r14.jsxs;
            r14 = r13[3];
            r19 = r14.View;
            r14 = {style: null, children: null};
            r21 = r13[14];
            r21 = r21.progressHead;
            r14.style = r21;
            r21 = [];
            r21[0] = r18;
            r21[1] = r15;
            r14.children = r21;
            r14 = Reflect.apply(r20, r4, [r19, r14]);
            r0 = 41;
            r8[r0] = r18;
            r0 = 42;
            r8[r0] = r15;
            r0 = 43;
            r8[r0] = r14;
            r16 = r14;
          case 1121:
            r15 = r8[44];
            r14 = r11.sunkenBg;
            if (!(r15 === r14)) { block = 1141; continue; }
            r15 = r8[45];
            block = 1202; continue;
          case 1141:
            r14 = r13[14];
            r18 = r14.progressTrack;
            r14 = [];
            r14[0] = r18;
            r18 = {backgroundColor: null};
            r19 = r11.sunkenBg;
            r18.backgroundColor = r19;
            r14[1] = r18;
            r18 = r11.sunkenBg;
            r0 = 44;
            r8[r0] = r18;
            r0 = 45;
            r8[r0] = r14;
            r15 = r14;
          case 1202:
            r14 = H.globalValue("HermesInternal");
            r14 = r14.concat;
            r28 = "%";
            r27 = "";
            r18 = Reflect.apply(r14, r27, [r12, r28]);
            r19 = r8[46];
            r14 = r11.accent;
            if (!(r19 === r14)) { block = 1256; continue; }
            r14 = r8[47];
            if (!(r14 === r18)) { block = 1256; continue; }
            r19 = r8[48];
            block = 1360; continue;
          case 1256:
            r14 = r13[7];
            r21 = r14.jsx;
            r14 = r13[3];
            r20 = r14.View;
            r14 = {style: null};
            r22 = r13[14];
            r23 = r22.progressFill;
            r22 = [];
            r22[0] = r23;
            r23 = {width: null, backgroundColor: null};
            r23.width = r18;
            r24 = r11.accent;
            r23.backgroundColor = r24;
            r22[1] = r23;
            r14.style = r22;
            r14 = Reflect.apply(r21, r4, [r20, r14]);
            r20 = r11.accent;
            r0 = 46;
            r8[r0] = r20;
            r0 = 47;
            r8[r0] = r18;
            r0 = 48;
            r8[r0] = r14;
            r19 = r14;
          case 1360:
            r18 = r8[49];
            r14 = r11.text;
            if (!(r18 === r14)) { block = 1390; continue; }
            r14 = r8[50];
            if (!(r14 === r17)) { block = 1390; continue; }
            r18 = r8[51];
            block = 1578; continue;
          case 1390:
            r14 = null;
            if (r17 === r4) { block = 1549; continue; }
            r5 = r17 >= r1;
            r14 = null;
            if (!r5) { block = 1549; continue; }
            r5 = r17 <= r2;
            r14 = null;
            if (!r5) { block = 1549; continue; }
            r20 = r13[7];
            r22 = r20.jsx;
            r20 = r13[3];
            r21 = r20.View;
            r20 = {style: null};
            r23 = r13[14];
            r24 = r23.progressTarget;
            r23 = [];
            r23[0] = r24;
            r24 = {left: null, backgroundColor: null};
            r29 = H.globalValue("Math");
            r26 = r29.max;
            r30 = H.globalValue("Math");
            r25 = r30.min;
            r25 = Reflect.apply(r25, r30, [r2, r17]);
            r26 = Reflect.apply(r26, r29, [r1, r25]);
            r25 = H.globalValue("HermesInternal");
            r25 = r25.concat;
            r25 = Reflect.apply(r25, r27, [r26, r28]);
            r24.left = r25;
            r25 = r11.text;
            r24.backgroundColor = r25;
            r23[1] = r24;
            r20.style = r23;
            r14 = Reflect.apply(r22, r4, [r21, r20]);
          case 1549:
            r20 = r11.text;
            r1 = 49;
            r8[r1] = r20;
            r1 = 50;
            r8[r1] = r17;
            r1 = 51;
            r8[r1] = r14;
            r18 = r14;
          case 1578:
            r14 = r8[52];
            if (!(r14 === r19)) { block = 1608; continue; }
            r14 = r8[53];
            if (!(r14 === r18)) { block = 1608; continue; }
            r14 = r8[54];
            if (!(r14 === r15)) { block = 1608; continue; }
            r17 = r8[55];
            block = 1689; continue;
          case 1608:
            r14 = r13[7];
            r21 = r14.jsxs;
            r14 = r13[3];
            r20 = r14.View;
            r14 = {style: null, children: null};
            r14.style = r15;
            r22 = [];
            r22[0] = r19;
            r22[1] = r18;
            r14.children = r22;
            r14 = Reflect.apply(r21, r4, [r20, r14]);
            r1 = 52;
            r8[r1] = r19;
            r1 = 53;
            r8[r1] = r18;
            r1 = 54;
            r8[r1] = r15;
            r1 = 55;
            r8[r1] = r14;
            r17 = r14;
          case 1689:
            r14 = r8[56];
            if (!(r14 === r17)) { block = 1711; continue; }
            r14 = r8[57];
            if (!(r14 === r16)) { block = 1711; continue; }
            r14 = r8[58];
            block = 1795; continue;
          case 1711:
            r15 = r13[7];
            r19 = r15.jsxs;
            r15 = r13[3];
            r18 = r15.View;
            r15 = {style: null, children: null};
            r20 = r13[14];
            r20 = r20.progressWrap;
            r15.style = r20;
            r20 = [];
            r20[0] = r16;
            r20[1] = r17;
            r15.children = r20;
            r15 = Reflect.apply(r19, r4, [r18, r15]);
            r1 = 56;
            r8[r1] = r17;
            r1 = 57;
            r8[r1] = r16;
            r1 = 58;
            r8[r1] = r15;
            r14 = r15;
          case 1795:
            return r14;
          case 1797:
            r14 = H.globalValue("Math");
            r14 = r14.PI;
            r1 = 2;
            r0 = r1 * r14;
            r15 = r8[9];
            r17 = H.globalValue("Symbol");
            r14 = r17.for;
            r16 = "react.memo_cache_sentinel";
            r14 = Reflect.apply(r14, r17, [r16]);
            if (r15 === r14) { block = 1850; continue; }
            r17 = r8[9];
            block = 1870; continue;
          case 1850:
            r14 = {width: 72, height: 72};
            r1 = 9;
            r8[r1] = r14;
            r17 = r14;
          case 1870:
            r15 = r8[10];
            r14 = r11.border;
            if (!(r15 === r14)) { block = 1889; continue; }
            r18 = r8[11];
            block = 1955; continue;
          case 1889:
            r14 = r13[7];
            r19 = r14.jsx;
            r14 = r13[4];
            r15 = r14.Circle;
            r14 = {cx: 36, cy: 36, r: 32, stroke: null, strokeWidth: 8, fill: "none"};
            r20 = r11.border;
            r14.stroke = r20;
            r14 = Reflect.apply(r19, r4, [r15, r14]);
            r15 = r11.border;
            r1 = 10;
            r8[r1] = r15;
            r1 = 11;
            r8[r1] = r14;
            r18 = r14;
          case 1955:
            r1 = 32;
            r0 = r0 * r1;
            r3 = r12 / r2;
            r2 = 1;
            r2 = r2 - r3;
            r2 = r0 * r2;
            r14 = r8[12];
            r12 = r11.accent;
            if (!(r14 === r12)) { block = 2004; continue; }
            r12 = r8[13];
            if (!(r12 === r2)) { block = 2004; continue; }
            r15 = r8[14];
            block = 2111; continue;
          case 2004:
            r12 = r13[7];
            r19 = r12.jsx;
            r12 = r13[4];
            r14 = r12.Circle;
            r12 = {cx: 36, cy: 36, r: 32, stroke: null, strokeWidth: 8, fill: "none", strokeLinecap: "round", strokeDasharray: null, strokeDashoffset: null, transform: "rotate(-90 36 36)"};
            r20 = r11.accent;
            r12.stroke = r20;
            r20 = H.globalValue("HermesInternal");
            r22 = r20.concat;
            r21 = " ";
            r20 = "";
            r20 = Reflect.apply(r22, r20, [r0, r21, r0]);
            r12.strokeDasharray = r20;
            r12.strokeDashoffset = r2;
            r12 = Reflect.apply(r19, r4, [r14, r12]);
            r14 = r11.accent;
            r0 = 12;
            r8[r0] = r14;
            r0 = 13;
            r8[r0] = r2;
            r0 = 14;
            r8[r0] = r12;
            r15 = r12;
          case 2111:
            r12 = r8[15];
            if (!(r12 === r18)) { block = 2133; continue; }
            r12 = r8[16];
            if (!(r12 === r15)) { block = 2133; continue; }
            r12 = r8[17];
            block = 2207; continue;
          case 2133:
            r14 = r13[7];
            r20 = r14.jsxs;
            r14 = r13[4];
            r19 = r14.default;
            r14 = {width: 72, height: 72, children: null};
            r21 = [];
            r21[0] = r18;
            r21[1] = r15;
            r14.children = r21;
            r14 = Reflect.apply(r20, r4, [r19, r14]);
            r0 = 15;
            r8[r0] = r18;
            r0 = 16;
            r8[r0] = r15;
            r0 = 17;
            r8[r0] = r14;
            r12 = r14;
          case 2207:
            r14 = r8[18];
            r15 = H.globalValue("Symbol");
            r9 = r15.for;
            r9 = Reflect.apply(r9, r15, [r16]);
            if (r14 === r9) { block = 2237; continue; }
            r20 = r8[18];
            block = 2279; continue;
          case 2237:
            r9 = r13[14];
            r14 = r9.ringCenter;
            r9 = [];
            r9[0] = r14;
            r14 = {top: 8, left: 8, width: 56, height: 56, borderRadius: 28};
            r9[1] = r14;
            r0 = 18;
            r8[r0] = r9;
            r20 = r9;
          case 2279:
            r14 = r8[19];
            r9 = r11.text;
            if (!(r14 === r9)) { block = 2298; continue; }
            r15 = r8[20];
            block = 2357; continue;
          case 2298:
            r9 = r13[14];
            r14 = r9.ringValue;
            r9 = [];
            r9[0] = r14;
            r14 = {color: null};
            r16 = r11.text;
            r14.color = r16;
            r9[1] = r14;
            r14 = r11.text;
            r0 = 19;
            r8[r0] = r14;
            r0 = 20;
            r8[r0] = r9;
            r15 = r9;
          case 2357:
            r9 = r8[21];
            if (!(r9 === r15)) { block = 2379; continue; }
            r9 = r8[22];
            if (!(r9 === r10)) { block = 2379; continue; }
            r14 = r8[23];
            block = 2479; continue;
          case 2379:
            r19 = r13[7];
            r18 = r19.jsx;
            r9 = r13[3];
            r16 = r9.View;
            r9 = {style: null, children: null};
            r9.style = r20;
            r21 = r19.jsx;
            r19 = r13[5];
            r20 = r19.default;
            r19 = {style: null, numberOfLines: 1, children: null};
            r19.style = r15;
            r19.children = r10;
            r19 = Reflect.apply(r21, r4, [r20, r19]);
            r9.children = r19;
            r9 = Reflect.apply(r18, r4, [r16, r9]);
            r0 = 21;
            r8[r0] = r15;
            r0 = 22;
            r8[r0] = r10;
            r0 = 23;
            r8[r0] = r9;
            r14 = r9;
          case 2479:
            r9 = r8[24];
            if (!(r9 === r14)) { block = 2501; continue; }
            r9 = r8[25];
            if (!(r9 === r12)) { block = 2501; continue; }
            r10 = r8[26];
            block = 2575; continue;
          case 2501:
            r9 = r13[7];
            r16 = r9.jsxs;
            r9 = r13[3];
            r15 = r9.View;
            r9 = {style: null, children: null};
            r9.style = r17;
            r17 = [];
            r17[0] = r12;
            r17[1] = r14;
            r9.children = r17;
            r9 = Reflect.apply(r16, r4, [r15, r9]);
            r0 = 24;
            r8[r0] = r14;
            r0 = 25;
            r8[r0] = r12;
            r0 = 26;
            r8[r0] = r9;
            r10 = r9;
          case 2575:
            r12 = r8[27];
            r9 = r11.textSecondary;
            if (!(r12 === r9)) { block = 2602; continue; }
            r9 = r8[28];
            if (!(r9 === r7)) { block = 2602; continue; }
            r9 = r8[29];
            block = 2711; continue;
          case 2602:
            r6 = null;
            if (!r7) { block = 2682; continue; }
            r12 = r13[7];
            r15 = r12.jsx;
            r12 = r13[5];
            r14 = r12.default;
            r12 = {style: null, children: null};
            r16 = r13[14];
            r17 = r16.ringLabel;
            r16 = [];
            r16[0] = r17;
            r17 = {color: null};
            r18 = r11.textSecondary;
            r17.color = r18;
            r16[1] = r17;
            r12.style = r16;
            r12.children = r7;
            r6 = Reflect.apply(r15, r4, [r14, r12]);
          case 2682:
            r11 = r11.textSecondary;
            r0 = 27;
            r8[r0] = r11;
            r0 = 28;
            r8[r0] = r7;
            r0 = 29;
            r8[r0] = r6;
            r9 = r6;
          case 2711:
            r6 = r8[30];
            if (!(r6 === r10)) { block = 2733; continue; }
            r6 = r8[31];
            if (!(r6 === r9)) { block = 2733; continue; }
            r6 = r8[32];
            block = 2814; continue;
          case 2733:
            r7 = r13[7];
            r12 = r7.jsxs;
            r7 = r13[3];
            r11 = r7.View;
            r7 = {style: null, children: null};
            r13 = r13[14];
            r13 = r13.ringWrap;
            r7.style = r13;
            r13 = [];
            r13[0] = r10;
            r13[1] = r9;
            r7.children = r13;
            r7 = Reflect.apply(r12, r4, [r11, r7]);
            r0 = 30;
            r8[r0] = r10;
            r0 = 31;
            r8[r0] = r9;
            r8[r1] = r7;
            r6 = r7;
          case 2814:
            return r6;
        }
      }
    }, env);
  }

  // F14070 · GenuiList
  function make14070(env) {
    return H.capture(function GenuiList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r18 = H.scope(env);
            r11 = r6[0];
            r5 = r6[1];
            r4 = r5[8];
            r3 = void 0;
            r4 = Reflect.apply(r11, r3, [r4]);
            r4 = r4.c;
            r1 = 25;
            r7 = Reflect.apply(r4, r3, [r1]);
            r4 = arg1;
            r15 = r4.node;
            r4 = r5[11];
            r4 = Reflect.apply(r11, r3, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r3, []);
            r17 = r4.colors;
            r18[0] = r17;
            r4 = H.scope(env);
            r10 = "list";
            r4[0] = r10;
            r4[1] = r3;
            r4[2] = r3;
            r8 = r5[8];
            r8 = Reflect.apply(r11, r3, [r8]);
            r8 = r8.c;
            r1 = 4;
            r8 = Reflect.apply(r8, r3, [r1]);
            r9 = r5[9];
            r9 = Reflect.apply(r11, r3, [r9]);
            r9 = r9.useGenuiComputedValues;
            r9 = Reflect.apply(r9, r3, []);
            r4[1] = r9;
            r12 = r5[9];
            r12 = Reflect.apply(r11, r3, [r12]);
            r12 = r12.useGenuiComputedFormats;
            r12 = Reflect.apply(r12, r3, []);
            r4[2] = r12;
            r13 = r8[0];
            if (!(r13 === r12)) { block = 190; continue; }
            r13 = r8[1];
            if (!(r13 === r10)) { block = 190; continue; }
            r13 = r8[2];
            if (!(r13 === r9)) { block = 190; continue; }
            r16 = r8[3];
            block = 225; continue;
          case 190:
            r4 = make24768(r4);
            r2 = 0;
            r8[r2] = r12;
            r2 = 1;
            r8[r2] = r10;
            r2 = 2;
            r8[r2] = r9;
            r2 = 3;
            r8[r2] = r4;
            r16 = r4;
          case 225:
            r18[1] = r16;
            r4 = r5[14];
            r4 = Reflect.apply(r11, r3, [r4]);
            r4 = r4.useRenderNode;
            r14 = Reflect.apply(r4, r3, []);
            r18[2] = r14;
            r4 = r7[0];
            if (!(r4 === r17)) { block = 328; continue; }
            r4 = r7[1];
            if (!(r4 === r16)) { block = 328; continue; }
            r8 = r7[2];
            r4 = r15.items;
            if (!(r8 === r4)) { block = 328; continue; }
            r8 = r7[3];
            r4 = r15.props;
            r4 = r4.items;
            if (!(r8 === r4)) { block = 328; continue; }
            r4 = r7[4];
            if (!(r4 === r14)) { block = 328; continue; }
            r10 = r7[5];
            r9 = r7[6];
            r8 = r7[7];
            r4 = r7[8];
            block = 815; continue;
          case 328:
            r12 = globalThis;
            r19 = H.globalValue("Symbol");
            r13 = r19.for;
            r12 = "react.early_return_sentinel";
            r13 = Reflect.apply(r13, r19, [r12]);
            r5 = r5[12];
            r5 = Reflect.apply(r11, r3, [r5]);
            r11 = r5.asArray;
            r5 = r15.props;
            r5 = r5.items;
            r19 = Reflect.apply(r11, r3, [r5]);
            r5 = r19.length;
            r2 = 0;
            if (!(r5 === r2)) { block = 407; continue; }
            r5 = r15.items;
            r5 = r5.length;
            if (r5 > r2) { block = 506; continue; }
          case 407:
            r5 = r6[3];
            r5 = r5.View;
            r11 = r6[14];
            r11 = r11.list;
            r12 = r7[18];
            if (!(r12 === r17)) { block = 448; continue; }
            r12 = r7[19];
            if (!(r12 === r16)) { block = 448; continue; }
            r20 = r7[20];
            block = 477; continue;
          case 448:
            r12 = make24770(r18);
            r0 = 18;
            r7[r0] = r17;
            r0 = 19;
            r7[r0] = r16;
            r0 = 20;
            r7[r0] = r12;
            r20 = r12;
          case 477:
            r12 = r19.slice;
            r0 = 60;
            r19 = Reflect.apply(r12, r19, [r2, r0]);
            r12 = r19.map;
            r12 = Reflect.apply(r12, r19, [r20]);
            block = 731; continue;
          case 506:
            r19 = r7[9];
            if (!(r19 === r17)) { block = 541; continue; }
            r20 = r7[10];
            r19 = r15.items;
            if (!(r20 === r19)) { block = 541; continue; }
            r19 = r7[11];
            if (!(r19 === r14)) { block = 541; continue; }
            r20 = r7[12];
            block = 643; continue;
          case 541:
            r19 = r7[13];
            if (!(r19 === r17)) { block = 563; continue; }
            r19 = r7[14];
            if (!(r19 === r14)) { block = 563; continue; }
            r21 = r7[15];
            block = 592; continue;
          case 563:
            r18 = make24769(r18);
            r0 = 13;
            r7[r0] = r17;
            r0 = 14;
            r7[r0] = r14;
            r0 = 15;
            r7[r0] = r18;
            r21 = r18;
          case 592:
            r19 = r15.items;
            r18 = r19.map;
            r18 = Reflect.apply(r18, r19, [r21]);
            r0 = 9;
            r7[r0] = r17;
            r19 = r15.items;
            r0 = 10;
            r7[r0] = r19;
            r0 = 11;
            r7[r0] = r14;
            r0 = 12;
            r7[r0] = r18;
            r20 = r18;
          case 643:
            r18 = r7[16];
            if (!(r18 === r20)) { block = 657; continue; }
            r18 = r7[17];
            block = 722; continue;
          case 657:
            r19 = r6[7];
            r22 = r19.jsx;
            r19 = r6[3];
            r21 = r19.View;
            r19 = {style: null, children: null};
            r23 = r6[14];
            r23 = r23.list;
            r19.style = r23;
            r19.children = r20;
            r19 = Reflect.apply(r22, r3, [r21, r19]);
            r0 = 16;
            r7[r0] = r20;
            r0 = 17;
            r7[r0] = r19;
            r18 = r19;
          case 722:
            r13 = r18;
            r12 = void 0;
            r11 = void 0;
            r5 = void 0;
          case 731:
            r7[r2] = r17;
            r2 = 1;
            r7[r2] = r16;
            r16 = r15.items;
            r2 = 2;
            r7[r2] = r16;
            r15 = r15.props;
            r15 = r15.items;
            r2 = 3;
            r7[r2] = r15;
            r7[r1] = r14;
            r1 = 5;
            r7[r1] = r5;
            r1 = 6;
            r7[r1] = r11;
            r1 = 7;
            r7[r1] = r12;
            r1 = 8;
            r7[r1] = r13;
            r4 = r13;
            r8 = r12;
            r9 = r11;
            r10 = r5;
          case 815:
            r5 = globalThis;
            r12 = H.globalValue("Symbol");
            r11 = r12.for;
            r5 = "react.early_return_sentinel";
            r5 = Reflect.apply(r11, r12, [r5]);
            if (!(r4 === r5)) { block = 935; continue; }
            r5 = r7[21];
            if (!(r5 === r10)) { block = 873; continue; }
            r5 = r7[22];
            if (!(r5 === r9)) { block = 873; continue; }
            r5 = r7[23];
            if (!(r5 === r8)) { block = 873; continue; }
            r5 = r7[24];
            block = 933; continue;
          case 873:
            r6 = r6[7];
            r11 = r6.jsx;
            r6 = {style: null, children: null};
            r6.style = r9;
            r6.children = r8;
            r6 = Reflect.apply(r11, r3, [r10, r6]);
            r1 = 21;
            r7[r1] = r10;
            r1 = 22;
            r7[r1] = r9;
            r1 = 23;
            r7[r1] = r8;
            r1 = 24;
            r7[r1] = r6;
            r5 = r6;
          case 933:
            return r5;
          case 935:
            return r4;
        }
      }
    }, env);
  }

  // F14071 · GenuiKeyValue
  function make14071(env) {
    return H.capture(function GenuiKeyValue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r14 = H.scope(env);
            r7 = r12[0];
            r6 = r12[1];
            r4 = r6[8];
            r3 = void 0;
            r4 = Reflect.apply(r7, r3, [r4]);
            r4 = r4.c;
            r2 = 12;
            r8 = Reflect.apply(r4, r3, [r2]);
            r4 = arg1;
            r9 = r4.node;
            r4 = r6[11];
            r4 = Reflect.apply(r7, r3, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r3, []);
            r11 = r4.colors;
            r14[0] = r11;
            r4 = H.scope(env);
            r15 = "keyvalue";
            r4[0] = r15;
            r4[1] = r3;
            r4[2] = r3;
            r5 = r6[8];
            r5 = Reflect.apply(r7, r3, [r5]);
            r5 = r5.c;
            r2 = 4;
            r5 = Reflect.apply(r5, r3, [r2]);
            r10 = r6[9];
            r10 = Reflect.apply(r7, r3, [r10]);
            r10 = r10.useGenuiComputedValues;
            r13 = Reflect.apply(r10, r3, []);
            r4[1] = r13;
            r10 = r6[9];
            r10 = Reflect.apply(r7, r3, [r10]);
            r10 = r10.useGenuiComputedFormats;
            r16 = Reflect.apply(r10, r3, []);
            r4[2] = r16;
            r10 = r5[0];
            if (!(r10 === r16)) { block = 192; continue; }
            r10 = r5[1];
            if (!(r10 === r15)) { block = 192; continue; }
            r10 = r5[2];
            if (!(r10 === r13)) { block = 192; continue; }
            r10 = r5[3];
            block = 227; continue;
          case 192:
            r4 = make24768(r4);
            r1 = 0;
            r5[r1] = r16;
            r1 = 1;
            r5[r1] = r15;
            r1 = 2;
            r5[r1] = r13;
            r1 = 3;
            r5[r1] = r4;
            r10 = r4;
          case 227:
            r14[1] = r10;
            r4 = r8[0];
            if (!(r4 === r11)) { block = 279; continue; }
            r4 = r8[1];
            if (!(r4 === r10)) { block = 279; continue; }
            r5 = r8[2];
            r4 = r9.props;
            r4 = r4.pairs;
            if (!(r5 === r4)) { block = 279; continue; }
            r5 = r8[3];
            r4 = r8[4];
            block = 652; continue;
          case 279:
            r13 = globalThis;
            r16 = H.globalValue("Symbol");
            r15 = r16.for;
            r13 = "react.early_return_sentinel";
            r13 = Reflect.apply(r15, r16, [r13]);
            r6 = r6[12];
            r6 = Reflect.apply(r7, r3, [r6]);
            r7 = r6.asArray;
            r6 = r9.props;
            r6 = r6.pairs;
            r17 = Reflect.apply(r7, r3, [r6]);
            r15 = r17.length;
            r1 = 0;
            r7 = null;
            r6 = void 0;
            if (r15 === r1) { block = 606; continue; }
            r16 = r8[5];
            r15 = r11.border;
            if (!(r16 === r15)) { block = 371; continue; }
            r16 = r8[6];
            block = 430; continue;
          case 371:
            r15 = r12[14];
            r18 = r15.kv;
            r15 = [];
            r15[0] = r18;
            r18 = {borderColor: null};
            r19 = r11.border;
            r18.borderColor = r19;
            r15[1] = r18;
            r18 = r11.border;
            r0 = 5;
            r8[r0] = r18;
            r0 = 6;
            r8[r0] = r15;
            r16 = r15;
          case 430:
            r18 = r8[7];
            r15 = r11.border;
            if (!(r18 === r15)) { block = 483; continue; }
            r18 = r8[8];
            r15 = r11.text;
            if (!(r18 === r15)) { block = 483; continue; }
            r18 = r8[9];
            r15 = r11.textSecondary;
            if (!(r18 === r15)) { block = 483; continue; }
            r15 = r8[10];
            if (!(r15 === r10)) { block = 483; continue; }
            r18 = r8[11];
            block = 541; continue;
          case 483:
            r14 = make24771(r14);
            r15 = r11.border;
            r0 = 7;
            r8[r0] = r15;
            r15 = r11.text;
            r0 = 8;
            r8[r0] = r15;
            r15 = r11.textSecondary;
            r0 = 9;
            r8[r0] = r15;
            r0 = 10;
            r8[r0] = r10;
            r0 = 11;
            r8[r0] = r14;
            r18 = r14;
          case 541:
            r14 = r12[7];
            r15 = r14.jsx;
            r12 = r12[3];
            r14 = r12.View;
            r12 = {style: null, children: null};
            r12.style = r16;
            r16 = r17.slice;
            r0 = 60;
            r17 = Reflect.apply(r16, r17, [r1, r0]);
            r16 = r17.map;
            r16 = Reflect.apply(r16, r17, [r18]);
            r12.children = r16;
            r6 = Reflect.apply(r15, r3, [r14, r12]);
            r7 = r13;
          case 606:
            r8[r1] = r11;
            r1 = 1;
            r8[r1] = r10;
            r9 = r9.props;
            r9 = r9.pairs;
            r1 = 2;
            r8[r1] = r9;
            r1 = 3;
            r8[r1] = r6;
            r8[r2] = r7;
            r4 = r7;
            r5 = r6;
          case 652:
            r6 = globalThis;
            r8 = H.globalValue("Symbol");
            r7 = r8.for;
            r6 = "react.early_return_sentinel";
            r6 = Reflect.apply(r7, r8, [r6]);
            if (!(r4 === r6)) { block = 682; continue; }
            return r5;
          case 682:
            return r4;
        }
      }
    }, env);
  }

  // F14072 · GenuiTimeline
  function make14072(env) {
    return H.capture(function GenuiTimeline(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r19 = H.scope(env);
            r11 = r6[0];
            r5 = r6[1];
            r4 = r5[8];
            r3 = void 0;
            r4 = Reflect.apply(r11, r3, [r4]);
            r4 = r4.c;
            r0 = 11;
            r7 = Reflect.apply(r4, r3, [r0]);
            r4 = arg1;
            r14 = r4.node;
            r4 = r5[11];
            r4 = Reflect.apply(r11, r3, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r3, []);
            r16 = r4.colors;
            r19[0] = r16;
            r4 = H.scope(env);
            r10 = "timeline";
            r4[0] = r10;
            r4[1] = r3;
            r4[2] = r3;
            r8 = r5[8];
            r8 = Reflect.apply(r11, r3, [r8]);
            r8 = r8.c;
            r0 = 4;
            r8 = Reflect.apply(r8, r3, [r0]);
            r9 = r5[9];
            r9 = Reflect.apply(r11, r3, [r9]);
            r9 = r9.useGenuiComputedValues;
            r9 = Reflect.apply(r9, r3, []);
            r4[1] = r9;
            r12 = r5[9];
            r12 = Reflect.apply(r11, r3, [r12]);
            r12 = r12.useGenuiComputedFormats;
            r12 = Reflect.apply(r12, r3, []);
            r4[2] = r12;
            r13 = r8[0];
            if (!(r13 === r12)) { block = 190; continue; }
            r13 = r8[1];
            if (!(r13 === r10)) { block = 190; continue; }
            r13 = r8[2];
            if (!(r13 === r9)) { block = 190; continue; }
            r15 = r8[3];
            block = 225; continue;
          case 190:
            r4 = make24768(r4);
            r1 = 0;
            r8[r1] = r12;
            r1 = 1;
            r8[r1] = r10;
            r1 = 2;
            r8[r1] = r9;
            r1 = 3;
            r8[r1] = r4;
            r15 = r4;
          case 225:
            r19[1] = r15;
            r4 = r7[0];
            if (!(r4 === r16)) { block = 284; continue; }
            r4 = r7[1];
            if (!(r4 === r15)) { block = 284; continue; }
            r8 = r7[2];
            r4 = r14.props;
            r4 = r4.items;
            if (!(r8 === r4)) { block = 284; continue; }
            r10 = r7[3];
            r9 = r7[4];
            r8 = r7[5];
            r4 = r7[6];
            block = 477; continue;
          case 284:
            r12 = globalThis;
            r17 = H.globalValue("Symbol");
            r13 = r17.for;
            r12 = "react.early_return_sentinel";
            r20 = Reflect.apply(r13, r17, [r12]);
            r5 = r5[12];
            r5 = Reflect.apply(r11, r3, [r5]);
            r11 = r5.asArray;
            r5 = r14.props;
            r5 = r5.items;
            r22 = Reflect.apply(r11, r3, [r5]);
            r19[2] = r22;
            r17 = r22.length;
            r1 = 0;
            r13 = null;
            r12 = void 0;
            r11 = void 0;
            r5 = void 0;
            if (r17 === r1) { block = 412; continue; }
            r17 = r6[3];
            r5 = r17.View;
            r18 = r6[14];
            r11 = r18.timeline;
            r21 = r22.slice;
            r2 = 40;
            r22 = Reflect.apply(r21, r22, [r1, r2]);
            r21 = r22.map;
            r19 = make24772(r19);
            r12 = Reflect.apply(r21, r22, [r19]);
            r13 = r20;
          case 412:
            r7[r1] = r16;
            r1 = 1;
            r7[r1] = r15;
            r14 = r14.props;
            r14 = r14.items;
            r1 = 2;
            r7[r1] = r14;
            r1 = 3;
            r7[r1] = r5;
            r7[r0] = r11;
            r0 = 5;
            r7[r0] = r12;
            r0 = 6;
            r7[r0] = r13;
            r4 = r13;
            r8 = r12;
            r9 = r11;
            r10 = r5;
          case 477:
            r5 = globalThis;
            r12 = H.globalValue("Symbol");
            r11 = r12.for;
            r5 = "react.early_return_sentinel";
            r5 = Reflect.apply(r11, r12, [r5]);
            if (!(r4 === r5)) { block = 597; continue; }
            r5 = r7[7];
            if (!(r5 === r10)) { block = 535; continue; }
            r5 = r7[8];
            if (!(r5 === r9)) { block = 535; continue; }
            r5 = r7[9];
            if (!(r5 === r8)) { block = 535; continue; }
            r5 = r7[10];
            block = 595; continue;
          case 535:
            r6 = r6[7];
            r11 = r6.jsx;
            r6 = {style: null, children: null};
            r6.style = r9;
            r6.children = r8;
            r6 = Reflect.apply(r11, r3, [r10, r6]);
            r0 = 7;
            r7[r0] = r10;
            r0 = 8;
            r7[r0] = r9;
            r0 = 9;
            r7[r0] = r8;
            r0 = 10;
            r7[r0] = r6;
            r5 = r6;
          case 595:
            return r5;
          case 597:
            return r4;
        }
      }
    }, env);
  }

  // F14073 · GenuiCallout
  function make14073(env) {
    return H.capture(function GenuiCallout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r13 = r6[0];
            r12 = r6[1];
            r5 = r12[8];
            r2 = void 0;
            r5 = Reflect.apply(r13, r2, [r5]);
            r5 = r5.c;
            r0 = 27;
            r7 = Reflect.apply(r5, r2, [r0]);
            r5 = arg1;
            r18 = r5.node;
            r5 = r12[11];
            r5 = Reflect.apply(r13, r2, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r2, []);
            r5 = r5.colors;
            r8 = H.scope(env);
            r11 = "callout";
            r8[0] = r11;
            r8[1] = r2;
            r8[2] = r2;
            r9 = r12[8];
            r9 = Reflect.apply(r13, r2, [r9]);
            r9 = r9.c;
            r0 = 4;
            r9 = Reflect.apply(r9, r2, [r0]);
            r10 = r12[9];
            r10 = Reflect.apply(r13, r2, [r10]);
            r10 = r10.useGenuiComputedValues;
            r10 = Reflect.apply(r10, r2, []);
            r8[1] = r10;
            r14 = r12[9];
            r14 = Reflect.apply(r13, r2, [r14]);
            r14 = r14.useGenuiComputedFormats;
            r14 = Reflect.apply(r14, r2, []);
            r8[2] = r14;
            r15 = r9[0];
            if (!(r15 === r14)) { block = 183; continue; }
            r15 = r9[1];
            if (!(r15 === r11)) { block = 183; continue; }
            r15 = r9[2];
            if (!(r15 === r10)) { block = 183; continue; }
            r19 = r9[3];
            block = 218; continue;
          case 183:
            r8 = make24768(r8);
            r1 = 0;
            r9[r1] = r14;
            r1 = 1;
            r9[r1] = r11;
            r1 = 2;
            r9[r1] = r10;
            r1 = 3;
            r9[r1] = r8;
            r19 = r8;
          case 218:
            r8 = r7[0];
            if (!(r8 === r5)) { block = 309; continue; }
            r8 = r7[1];
            if (!(r8 === r19)) { block = 309; continue; }
            r9 = r7[2];
            r8 = r18.props;
            r8 = r8.content;
            if (!(r9 === r8)) { block = 309; continue; }
            r9 = r7[3];
            r8 = r18.props;
            r8 = r8.title;
            if (!(r9 === r8)) { block = 309; continue; }
            r9 = r7[4];
            r8 = r18.props;
            r8 = r8.tone;
            if (!(r9 === r8)) { block = 309; continue; }
            r11 = r7[5];
            r14 = r7[6];
            r8 = r7[7];
            r10 = r7[8];
            block = 786; continue;
          case 309:
            r9 = r12[12];
            r9 = Reflect.apply(r13, r2, [r9]);
            r15 = r9.asString;
            r9 = r18.props;
            r9 = r9.tone;
            r15 = Reflect.apply(r15, r2, [r9]);
            r3 = null;
            r4 = r15 == r3;
            r17 = void 0;
            if (r4) { block = 358; continue; }
            r9 = r15.toLowerCase;
            r17 = Reflect.apply(r9, r15, []);
          case 358:
            r9 = r7[9];
            if (!(r9 === r19)) { block = 390; continue; }
            r15 = r7[10];
            r9 = r18.props;
            r9 = r9.title;
            if (!(r15 === r9)) { block = 390; continue; }
            r16 = r7[11];
            block = 466; continue;
          case 390:
            r9 = r12[12];
            r9 = Reflect.apply(r13, r2, [r9]);
            r15 = r9.asString;
            r9 = r18.props;
            r9 = r9.title;
            r9 = Reflect.apply(r15, r2, [r9]);
            if (!(r9 == r3)) { block = 427; continue; }
            r9 = "";
          case 427:
            r9 = Reflect.apply(r19, r2, [r9]);
            r1 = 9;
            r7[r1] = r19;
            r15 = r18.props;
            r15 = r15.title;
            r1 = 10;
            r7[r1] = r15;
            r1 = 11;
            r7[r1] = r9;
            r16 = r9;
          case 466:
            r9 = r7[12];
            if (!(r9 === r19)) { block = 498; continue; }
            r15 = r7[13];
            r9 = r18.props;
            r9 = r9.content;
            if (!(r15 === r9)) { block = 498; continue; }
            r9 = r7[14];
            block = 574; continue;
          case 498:
            r15 = r12[12];
            r15 = Reflect.apply(r13, r2, [r15]);
            r20 = r15.asString;
            r15 = r18.props;
            r15 = r15.content;
            r15 = Reflect.apply(r20, r2, [r15]);
            if (!(r15 == r3)) { block = 535; continue; }
            r15 = "";
          case 535:
            r15 = Reflect.apply(r19, r2, [r15]);
            r1 = 12;
            r7[r1] = r19;
            r20 = r18.props;
            r20 = r20.content;
            r1 = 13;
            r7[r1] = r20;
            r1 = 14;
            r7[r1] = r15;
            r9 = r15;
          case 574:
            r15 = "danger";
            if (r15 === r17) { block = 670; continue; }
            r15 = "error";
            if (r15 === r17) { block = 670; continue; }
            r15 = "success";
            if (r15 === r17) { block = 662; continue; }
            r15 = "warning";
            if (r15 === r17) { block = 654; continue; }
            r15 = "warn";
            if (r15 === r17) { block = 654; continue; }
            r15 = "info";
            if (r15 === r17) { block = 647; continue; }
            r15 = "accent";
            if (r15 === r17) { block = 647; continue; }
            r20 = "muted";
            r15 = void 0;
            if (!(r20 === r17)) { block = 676; continue; }
            r15 = r5.textMuted;
            block = 676; continue;
          case 647:
            r15 = r5.accent;
            block = 676; continue;
          case 654:
            r15 = r5.warn;
            block = 676; continue;
          case 662:
            r15 = r5.success;
            block = 676; continue;
          case 670:
            r15 = r5.danger;
          case 676:
            if (!(r15 == r3)) { block = 685; continue; }
            r15 = r5.accent;
          case 685:
            r1 = 0;
            r7[r1] = r5;
            r1 = 1;
            r7[r1] = r19;
            r19 = r18.props;
            r19 = r19.content;
            r1 = 2;
            r7[r1] = r19;
            r19 = r18.props;
            r19 = r19.title;
            r1 = 3;
            r7[r1] = r19;
            r18 = r18.props;
            r18 = r18.tone;
            r7[r0] = r18;
            r0 = 5;
            r7[r0] = r9;
            r0 = 6;
            r7[r0] = r15;
            r0 = 7;
            r7[r0] = r16;
            r0 = 8;
            r7[r0] = r17;
            r14 = r15;
            r10 = r17;
            r8 = r16;
            r11 = r9;
          case 786:
            r9 = "error";
            if (r10 === r9) { block = 826; continue; }
            r9 = "danger";
            if (r10 === r9) { block = 826; continue; }
            r9 = "success";
            if (r10 === r9) { block = 818; continue; }
            r9 = r5.sunkenBg;
            block = 824; continue;
          case 818:
            r9 = r5.successBannerBg;
          case 824:
            block = 832; continue;
          case 826:
            r9 = r5.errorBg;
          case 832:
            r5 = r7[15];
            if (!(r5 === r14)) { block = 854; continue; }
            r5 = r7[16];
            if (!(r5 === r9)) { block = 854; continue; }
            r10 = r7[17];
            block = 914; continue;
          case 854:
            r5 = r6[14];
            r15 = r5.callout;
            r5 = [];
            r5[0] = r15;
            r15 = {backgroundColor: null, borderLeftColor: null};
            r15.backgroundColor = r9;
            r15.borderLeftColor = r14;
            r5[1] = r15;
            r0 = 15;
            r7[r0] = r14;
            r0 = 16;
            r7[r0] = r9;
            r0 = 17;
            r7[r0] = r5;
            r10 = r5;
          case 914:
            r5 = r7[18];
            if (!(r5 === r14)) { block = 936; continue; }
            r5 = r7[19];
            if (!(r5 === r8)) { block = 936; continue; }
            r9 = r7[20];
            block = 1035; continue;
          case 936:
            r5 = null;
            if (!r8) { block = 1011; continue; }
            r15 = r6[7];
            r17 = r15.jsx;
            r15 = r6[5];
            r16 = r15.default;
            r15 = {style: null, children: null};
            r18 = r6[14];
            r19 = r18.calloutTitle;
            r18 = [];
            r18[0] = r19;
            r19 = {color: null};
            r19.color = r14;
            r18[1] = r19;
            r15.style = r18;
            r15.children = r8;
            r5 = Reflect.apply(r17, r2, [r16, r15]);
          case 1011:
            r0 = 18;
            r7[r0] = r14;
            r0 = 19;
            r7[r0] = r8;
            r0 = 20;
            r7[r0] = r5;
            r9 = r5;
          case 1035:
            r5 = r7[21];
            if (!(r5 === r11)) { block = 1049; continue; }
            r8 = r7[22];
            block = 1115; continue;
          case 1049:
            r5 = null;
            if (!r11) { block = 1098; continue; }
            r14 = r6[7];
            r14 = r14.jsx;
            r12 = r12[13];
            r12 = Reflect.apply(r13, r2, [r12]);
            r13 = r12.GenuiRichText;
            r12 = {content: null, size: 14};
            r12.content = r11;
            r5 = Reflect.apply(r14, r2, [r13, r12]);
          case 1098:
            r0 = 21;
            r7[r0] = r11;
            r0 = 22;
            r7[r0] = r5;
            r8 = r5;
          case 1115:
            r5 = r7[23];
            if (!(r5 === r10)) { block = 1145; continue; }
            r5 = r7[24];
            if (!(r5 === r9)) { block = 1145; continue; }
            r5 = r7[25];
            if (!(r5 === r8)) { block = 1145; continue; }
            r5 = r7[26];
            block = 1226; continue;
          case 1145:
            r11 = r6[7];
            r12 = r11.jsxs;
            r6 = r6[3];
            r11 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r10;
            r13 = [];
            r13[0] = r9;
            r13[1] = r8;
            r6.children = r13;
            r6 = Reflect.apply(r12, r2, [r11, r6]);
            r0 = 23;
            r7[r0] = r10;
            r0 = 24;
            r7[r0] = r9;
            r0 = 25;
            r7[r0] = r8;
            r0 = 26;
            r7[r0] = r6;
            r5 = r6;
          case 1226:
            return r5;
        }
      }
    }, env);
  }

  // F14074 · GenuiSteps
  function make14074(env) {
    return H.capture(function GenuiSteps(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = H.scope(env);
            r20 = r8[0];
            r14 = r8[1];
            r9 = r14[8];
            r3 = void 0;
            r9 = Reflect.apply(r20, r3, [r9]);
            r9 = r9.c;
            r1 = 26;
            r9 = Reflect.apply(r9, r3, [r1]);
            r10 = arg1;
            r12 = r10.node;
            r10 = r14[11];
            r10 = Reflect.apply(r20, r3, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r3, []);
            r10 = r10.colors;
            r7[0] = r10;
            r10 = r14[15];
            r10 = Reflect.apply(r20, r3, [r10]);
            r10 = r10.useT;
            r19 = Reflect.apply(r10, r3, []);
            r7[1] = r19;
            r10 = H.scope(env);
            r15 = "steps";
            r10[0] = r15;
            r10[1] = r3;
            r10[2] = r3;
            r11 = r14[8];
            r11 = Reflect.apply(r20, r3, [r11]);
            r11 = r11.c;
            r0 = 4;
            r11 = Reflect.apply(r11, r3, [r0]);
            r13 = r14[9];
            r13 = Reflect.apply(r20, r3, [r13]);
            r13 = r13.useGenuiComputedValues;
            r13 = Reflect.apply(r13, r3, []);
            r10[1] = r13;
            r16 = r14[9];
            r16 = Reflect.apply(r20, r3, [r16]);
            r16 = r16.useGenuiComputedFormats;
            r16 = Reflect.apply(r16, r3, []);
            r10[2] = r16;
            r17 = r11[0];
            if (!(r17 === r16)) { block = 212; continue; }
            r17 = r11[1];
            if (!(r17 === r15)) { block = 212; continue; }
            r17 = r11[2];
            if (!(r17 === r13)) { block = 212; continue; }
            r24 = r11[3];
            block = 247; continue;
          case 212:
            r10 = make24768(r10);
            r1 = 0;
            r11[r1] = r16;
            r1 = 1;
            r11[r1] = r15;
            r1 = 2;
            r11[r1] = r13;
            r1 = 3;
            r11[r1] = r10;
            r24 = r10;
          case 247:
            r7[2] = r24;
            r10 = r14[12];
            r10 = Reflect.apply(r20, r3, [r10]);
            r11 = r10.asArray;
            r10 = r12.props;
            r10 = r10.steps;
            r15 = Reflect.apply(r11, r3, [r10]);
            r7[3] = r15;
            r11 = r9[0];
            r10 = r12.props;
            r10 = r10.current;
            if (!(r11 === r10)) { block = 310; continue; }
            r10 = r9[1];
            block = 366; continue;
          case 310:
            r11 = r14[12];
            r11 = Reflect.apply(r20, r3, [r11]);
            r13 = r11.asNumber;
            r11 = r12.props;
            r11 = r11.current;
            r11 = Reflect.apply(r13, r3, [r11]);
            r12 = r12.props;
            r12 = r12.current;
            r1 = 0;
            r9[r1] = r12;
            r1 = 1;
            r9[r1] = r11;
            r10 = r11;
          case 366:
            r7[4] = r10;
            r6 = r10 !== r3;
            r7[5] = r6;
            r16 = globalThis;
            r13 = H.globalValue("Math");
            r12 = r13.min;
            r11 = r15.length;
            r1 = 20;
            r18 = Reflect.apply(r12, r13, [r11, r1]);
            r7[6] = r18;
            r11 = r9[2];
            if (!(r11 === r10)) { block = 431; continue; }
            r11 = r9[3];
            if (!(r11 === r18)) { block = 431; continue; }
            r17 = r9[4];
            block = 457; continue;
          case 431:
            r11 = make24773(r7);
            r2 = 2;
            r9[r2] = r10;
            r2 = 3;
            r9[r2] = r18;
            r9[r0] = r11;
            r17 = r11;
          case 457:
            r11 = r8[2];
            r13 = r11.default;
            r12 = r13.useState;
            r13 = Reflect.apply(r12, r13, [r17]);
            r21 = r13;
            r12 = H.begin(r21);
            r13 = r21;
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r17 = r12;
            r4 = r17 === r3;
            r17 = void 0;
            if (r4) { block = 504; continue; }
            r17 = r13;
          case 504:
            r13 = void 0;
            if (r4) { block = 534; continue; }
            step = H.next(r12); if (step) { r21 = step.value; } else { r12 = r21 = void 0; };
            r22 = r12;
            r5 = r22 === r3;
            r13 = void 0;
            r4 = r5;
            if (r5) { block = 534; continue; }
            r13 = r21;
            r4 = r5;
          case 534:
            r7[7] = r13;
            if (r4) { block = 544; continue; }
            H.close(r12, false);
          case 544:
            r13 = r11.default;
            r12 = r13.useRef;
            r12 = Reflect.apply(r12, r13, [r10]);
            r7[8] = r12;
            r12 = r9[5];
            if (!(r12 === r10)) { block = 589; continue; }
            r12 = r9[6];
            if (!(r12 === r18)) { block = 589; continue; }
            r21 = r9[7];
            r13 = r9[8];
            block = 640; continue;
          case 589:
            r12 = make24774(r7);
            r22 = [];
            r22[0] = r10;
            r22[1] = r18;
            r0 = 5;
            r9[r0] = r10;
            r0 = 6;
            r9[r0] = r18;
            r0 = 7;
            r9[r0] = r12;
            r0 = 8;
            r9[r0] = r22;
            r13 = r22;
            r21 = r12;
          case 640:
            r12 = r11.default;
            r11 = r12.useEffect;
            r11 = Reflect.apply(r11, r12, [r21, r13]);
            r11 = r9[9];
            if (!(r11 === r18)) { block = 670; continue; }
            r13 = r9[10];
            block = 692; continue;
          case 670:
            r11 = make24775(r7);
            r0 = 9;
            r9[r0] = r18;
            r0 = 10;
            r9[r0] = r11;
            r13 = r11;
          case 692:
            r0 = 0;
            if (r18 === r0) { block = 1433; continue; }
            r11 = make24776(r7);
            r7[9] = r11;
            r11 = r9[11];
            if (!(r11 === r17)) { block = 740; continue; }
            r11 = r9[12];
            if (!(r11 === r6)) { block = 740; continue; }
            r11 = r9[13];
            if (!(r11 === r18)) { block = 740; continue; }
            r11 = r9[14];
            block = 818; continue;
          case 740:
            r12 = r18;
            if (!r6) { block = 787; continue; }
            r22 = H.globalValue("Math");
            r21 = r22.max;
            r16 = r14[16];
            r16 = Reflect.apply(r20, r3, [r16]);
            r16 = r16.learnVisibleCount;
            r16 = Reflect.apply(r16, r3, [r17, r18]);
            r2 = 1;
            r12 = Reflect.apply(r21, r22, [r2, r16]);
          case 787:
            r2 = 11;
            r9[r2] = r17;
            r2 = 12;
            r9[r2] = r6;
            r2 = 13;
            r9[r2] = r18;
            r2 = 14;
            r9[r2] = r12;
            r11 = r12;
          case 818:
            r21 = r6;
            if (!r21) { block = 845; continue; }
            r12 = r14[16];
            r12 = Reflect.apply(r20, r3, [r12]);
            r12 = r12.learnFinished;
            r21 = Reflect.apply(r12, r3, [r17, r18]);
          case 845:
            r12 = "";
            r16 = r12;
            if (!r6) { block = 1022; continue; }
            r16 = r12;
            if (r21) { block = 1022; continue; }
            r21 = r14[16];
            r21 = Reflect.apply(r20, r3, [r21]);
            r21 = r21.learnStepHint;
            r22 = r15[r11];
            if (!r22) { block = 901; continue; }
            r22 = r15[r11];
            if (typeof r22 === "object") { block = 905; continue; }
          case 901:
            r22 = {};
            block = 909; continue;
          case 905:
            r22 = r15[r11];
          case 909:
            r23 = r14[12];
            r23 = Reflect.apply(r20, r3, [r23]);
            r25 = r23.asString;
            r23 = r22.title;
            r23 = Reflect.apply(r25, r3, [r23]);
            r4 = null;
            if (!(r23 == r4)) { block = 942; continue; }
            r23 = r12;
          case 942:
            r23 = Reflect.apply(r24, r3, [r23]);
            r25 = r14[12];
            r25 = Reflect.apply(r20, r3, [r25]);
            r25 = r25.asString;
            r22 = r22.desc;
            r22 = Reflect.apply(r25, r3, [r22]);
            if (!(r22 == r4)) { block = 979; continue; }
            r22 = r12;
          case 979:
            r22 = Reflect.apply(r24, r3, [r22]);
            if (r22 === r12) { block = 1004; continue; }
            r12 = {summary: null, desc: null};
            r12.summary = r23;
            r12.desc = r22;
            block = 1017; continue;
          case 1004:
            r22 = {summary: null};
            r22.summary = r23;
            r12 = r22;
          case 1017:
            r16 = Reflect.apply(r21, r3, [r12]);
          case 1022:
            r4 = null;
            r12 = null;
            if (!r6) { block = 1062; continue; }
            r14 = r14[16];
            r14 = Reflect.apply(r20, r3, [r14]);
            r14 = r14.learnNextLabel;
            r30 = void 0;
            r29 = r17;
            r28 = r18;
            r27 = r16;
            r26 = r19;
            r12 = Reflect.apply(r14, r30, [r29, r28, r27, r26]);
          case 1062:
            if (!(r10 == r4)) { block = 1072; continue; }
            r10 = -1;
          case 1072:
            r7[10] = r10;
            r10 = r8[3];
            r14 = r10.View;
            r17 = r8[14];
            r10 = r15.slice;
            r11 = Reflect.apply(r10, r15, [r0, r11]);
            r10 = r11.map;
            r7 = make24777(r7);
            r11 = Reflect.apply(r10, r11, [r7]);
            r7 = r9[15];
            if (!(r7 === r14)) { block = 1151; continue; }
            r10 = r9[16];
            r7 = r17.steps;
            if (!(r10 === r7)) { block = 1151; continue; }
            r7 = r9[17];
            if (!(r7 === r11)) { block = 1151; continue; }
            r10 = r9[18];
            block = 1223; continue;
          case 1151:
            r7 = r8[7];
            r15 = r7.jsx;
            r7 = {style: null, children: null};
            r16 = r17.steps;
            r7.style = r16;
            r7.children = r11;
            r7 = Reflect.apply(r15, r3, [r14, r7]);
            r0 = 15;
            r9[r0] = r14;
            r14 = r17.steps;
            r0 = 16;
            r9[r0] = r14;
            r0 = 17;
            r9[r0] = r11;
            r0 = 18;
            r9[r0] = r7;
            r10 = r7;
          case 1223:
            r7 = r9[19];
            if (!(r7 === r13)) { block = 1253; continue; }
            r7 = r9[20];
            if (!(r7 === r6)) { block = 1253; continue; }
            r7 = r9[21];
            if (!(r7 === r12)) { block = 1253; continue; }
            r11 = r9[22];
            block = 1343; continue;
          case 1253:
            r7 = null;
            if (!r6) { block = 1315; continue; }
            r7 = null;
            if (!r12) { block = 1315; continue; }
            r14 = r8[7];
            r16 = r14.jsx;
            r14 = r8[6];
            r15 = r14.default;
            r14 = {variant: "text", compact: true, title: null, onPress: null, style: null};
            r14.title = r12;
            r14.onPress = r13;
            r17 = r17.stepsAction;
            r14.style = r17;
            r7 = Reflect.apply(r16, r3, [r15, r14]);
          case 1315:
            r0 = 19;
            r9[r0] = r13;
            r9[r1] = r6;
            r1 = 21;
            r9[r1] = r12;
            r1 = 22;
            r9[r1] = r7;
            r11 = r7;
          case 1343:
            r7 = r9[23];
            if (!(r7 === r11)) { block = 1365; continue; }
            r7 = r9[24];
            if (!(r7 === r10)) { block = 1365; continue; }
            r7 = r9[25];
            block = 1431; continue;
          case 1365:
            r8 = r8[7];
            r13 = r8.jsxs;
            r12 = r8.Fragment;
            r8 = {children: null};
            r14 = [];
            r14[0] = r10;
            r14[1] = r11;
            r8.children = r14;
            r8 = Reflect.apply(r13, r3, [r12, r8]);
            r1 = 23;
            r9[r1] = r11;
            r1 = 24;
            r9[r1] = r10;
            r1 = 25;
            r9[r1] = r8;
            r7 = r8;
          case 1431:
            return r7;
          case 1433:
            r3 = null;
            return r3;
        }
      }
    }, env);
  }

  // F14075 · GenuiCode
  function make14075(env) {
    return H.capture(function GenuiCode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = env;
      r7 = r8[0];
      r4 = r8[1];
      r3 = r4[8];
      r1 = void 0;
      r3 = Reflect.apply(r7, r1, [r3]);
      r3 = r3.c;
      r0 = 6;
      r5 = Reflect.apply(r3, r1, [r0]);
      r3 = arg1;
      r6 = r3.node;
      r9 = r5[0];
      r3 = r6.props;
      r3 = r3.code;
      if (!(!(r9 === r3))) {
        r12 = r5[1];
      } else {
        r3 = r4[10];
        r3 = Reflect.apply(r7, r1, [r3]);
        r9 = r3.sourceText;
        r3 = r6.props;
        r3 = r3.code;
        r3 = Reflect.apply(r9, r1, [r3]);
        r9 = r6.props;
        r9 = r9.code;
        r0 = 0;
        r5[r0] = r9;
        r0 = 1;
        r5[r0] = r3;
        r12 = r3;
      }
      r9 = r5[2];
      r3 = r6.props;
      r3 = r3.lang;
      if (!(!(r9 === r3))) {
        r11 = r5[3];
      } else {
        r3 = r4[12];
        r3 = Reflect.apply(r7, r1, [r3]);
        r9 = r3.asString;
        r3 = r6.props;
        r3 = r3.lang;
        r3 = Reflect.apply(r9, r1, [r3]);
        r2 = null;
        if (!(!(r3 == r2))) {
          r3 = "";
        }
        r6 = r6.props;
        r6 = r6.lang;
        r0 = 2;
        r5[r0] = r6;
        r0 = 3;
        r5[r0] = r3;
        r11 = r3;
      }
      if (!(r12)) {
        r2 = null;
        return r2;
      }
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r10 = r3.concat;
      r13 = "\n```";
      r15 = "\n";
      r17 = "```";
      r16 = r11;
      r14 = r12;
      r6 = Reflect.apply(r10, r17, [r16, r15, r14, r13]);
      r3 = r5[4];
      if (!(!(r3 === r6))) {
        r3 = r5[5];
      } else {
        r8 = r8[7];
        r8 = r8.jsx;
        r4 = r4[13];
        r4 = Reflect.apply(r7, r1, [r4]);
        r7 = r4.GenuiRichText;
        r4 = {content: null, size: 13};
        r4.content = r6;
        r4 = Reflect.apply(r8, r1, [r7, r4]);
        r0 = 4;
        r5[r0] = r6;
        r0 = 5;
        r5[r0] = r4;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F14076 · GenuiDiff
  function make14076(env) {
    return H.capture(function GenuiDiff(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r17 = H.scope(env);
            r10 = r5[0];
            r4 = r5[1];
            r3 = r4[8];
            r2 = void 0;
            r3 = Reflect.apply(r10, r2, [r3]);
            r3 = r3.c;
            r0 = 12;
            r6 = Reflect.apply(r3, r2, [r0]);
            r3 = arg1;
            r13 = r3.node;
            r3 = r4[11];
            r3 = Reflect.apply(r10, r2, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r2, []);
            r14 = r3.colors;
            r17[0] = r14;
            r3 = r6[0];
            if (!(r3 === r14)) { block = 121; continue; }
            r7 = r6[1];
            r3 = r13.props;
            r3 = r3.diffs;
            if (!(r7 === r3)) { block = 121; continue; }
            r9 = r6[2];
            r8 = r6[3];
            r7 = r6[4];
            r3 = r6[5];
            block = 345; continue;
          case 121:
            r11 = globalThis;
            r15 = H.globalValue("Symbol");
            r12 = r15.for;
            r11 = "react.early_return_sentinel";
            r18 = Reflect.apply(r12, r15, [r11]);
            r4 = r4[12];
            r4 = Reflect.apply(r10, r2, [r4]);
            r10 = r4.asArray;
            r4 = r13.props;
            r4 = r4.diffs;
            r19 = Reflect.apply(r10, r2, [r4]);
            r15 = r19.length;
            r0 = 0;
            r12 = null;
            r11 = void 0;
            r10 = void 0;
            r4 = void 0;
            if (r15 === r0) { block = 283; continue; }
            r15 = r5[3];
            r15 = r15.View;
            r16 = r5[14];
            r16 = r16.diffWrap;
            r20 = r6[6];
            if (!(r20 === r14)) { block = 228; continue; }
            r20 = r6[7];
            block = 250; continue;
          case 228:
            r17 = make24778(r17);
            r1 = 6;
            r6[r1] = r14;
            r1 = 7;
            r6[r1] = r17;
            r20 = r17;
          case 250:
            r17 = r19.slice;
            r1 = 10;
            r19 = Reflect.apply(r17, r19, [r0, r1]);
            r17 = r19.map;
            r11 = Reflect.apply(r17, r19, [r20]);
            r12 = r18;
            r10 = r16;
            r4 = r15;
          case 283:
            r6[r0] = r14;
            r13 = r13.props;
            r13 = r13.diffs;
            r0 = 1;
            r6[r0] = r13;
            r0 = 2;
            r6[r0] = r4;
            r0 = 3;
            r6[r0] = r10;
            r0 = 4;
            r6[r0] = r11;
            r0 = 5;
            r6[r0] = r12;
            r3 = r12;
            r7 = r11;
            r8 = r10;
            r9 = r4;
          case 345:
            r4 = globalThis;
            r11 = H.globalValue("Symbol");
            r10 = r11.for;
            r4 = "react.early_return_sentinel";
            r4 = Reflect.apply(r10, r11, [r4]);
            if (!(r3 === r4)) { block = 465; continue; }
            r4 = r6[8];
            if (!(r4 === r9)) { block = 403; continue; }
            r4 = r6[9];
            if (!(r4 === r8)) { block = 403; continue; }
            r4 = r6[10];
            if (!(r4 === r7)) { block = 403; continue; }
            r4 = r6[11];
            block = 463; continue;
          case 403:
            r5 = r5[7];
            r10 = r5.jsx;
            r5 = {style: null, children: null};
            r5.style = r8;
            r5.children = r7;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 8;
            r6[r0] = r9;
            r0 = 9;
            r6[r0] = r8;
            r0 = 10;
            r6[r0] = r7;
            r0 = 11;
            r6[r0] = r5;
            r4 = r5;
          case 463:
            return r4;
          case 465:
            return r3;
        }
      }
    }, env);
  }

  // F14077 · diffLines
  function make14077(env) {
    return H.capture(function diffLines(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = arg1;
            r15 = arg2;
            r13 = r16.split;
            r14 = "\n";
            r16 = Reflect.apply(r13, r16, [r14]);
            r13 = r15.split;
            r15 = Reflect.apply(r13, r15, [r14]);
            r13 = [];
            r14 = r16.length;
            r0 = 0;
            r10 = r0 < r14;
            r8 = 0;
            r9 = 0;
            if (r10) { block = 71; continue; }
            r14 = r15.length;
            r10 = r0 < r14;
            r8 = 0;
            r9 = 0;
            if (!r10) { block = 449; continue; }
          case 71:
            r14 = r16.length;
            r6 = r8;
            r5 = r9;
            if (!(r5 < r14)) { block = 110; continue; }
            r14 = r15.length;
            if (!(r6 < r14)) { block = 110; continue; }
            r17 = r16[r5];
            r14 = r15[r6];
            if (r17 === r14) { block = 374; continue; }
          case 110:
            r14 = globalThis;
            r19 = H.globalValue("Math");
            r18 = r19.min;
            r17 = r15.length;
            r0 = 8;
            r7 = r6 + r0;
            r17 = Reflect.apply(r18, r19, [r17, r7]);
            r11 = r6 < r17;
            r4 = 1;
            r0 = r6;
            r10 = false;
            r2 = r0;
            if (!r11) { block = 279; continue; }
          case 159:
            r17 = r16.length;
            r1 = r0;
            if (!(r5 < r17)) { block = 183; continue; }
            r18 = r15[r1];
            r17 = r16[r5];
            if (r18 === r17) { block = 226; continue; }
          case 183:
            r3 = r1 + r4;
            r19 = H.globalValue("Math");
            r18 = r19.min;
            r17 = r15.length;
            r17 = Reflect.apply(r18, r19, [r17, r7]);
            r11 = r3 < r17;
            r0 = r3;
            r10 = false;
            r2 = r6;
            if (r11) { block = 159; continue; }
            block = 279; continue;
          case 226:
            r0 = r6;
            r10 = true;
            r2 = r1;
            if (!(r6 < r1)) { block = 279; continue; }
          case 238:
            r17 = r13.push;
            r14 = {kind: "add", text: null};
            r18 = r15[r0];
            r14.text = r18;
            r14 = Reflect.apply(r17, r13, [r14]);
            r0 = r0 + r4;
            r10 = true;
            r2 = r1;
            if (r0 < r2) { block = 238; continue; }
          case 279:
            r0 = r2;
            r1 = r5;
            if (r10) { block = 413; continue; }
            r14 = r16.length;
            if (r5 < r14) { block = 337; continue; }
            r17 = r13.push;
            r14 = {kind: "add", text: null};
            r18 = r15[r2];
            r14.text = r18;
            r14 = Reflect.apply(r17, r13, [r14]);
            r0 = r2 + r4;
            r1 = r5;
            block = 413; continue;
          case 337:
            r17 = r13.push;
            r14 = {kind: "del", text: null};
            r18 = r16[r5];
            r14.text = r18;
            r14 = Reflect.apply(r17, r13, [r14]);
            r1 = r5 + r4;
            r0 = r2;
            block = 413; continue;
          case 374:
            r17 = r13.push;
            r14 = {kind: "same", text: null};
            r18 = r16[r5];
            r14.text = r18;
            r14 = Reflect.apply(r17, r13, [r14]);
            r4 = 1;
            r1 = r5 + r4;
            r0 = r6 + r4;
          case 413:
            r14 = r16.length;
            r8 = r0;
            r9 = r1;
            if (r1 < r14) { block = 71; continue; }
            r14 = r15.length;
            r9 = r1;
            r8 = r0;
            if (r8 < r14) { block = 71; continue; }
          case 449:
            return r13;
        }
      }
    }, env);
  }

  // F14078 · GenuiBreadcrumb
  function make14078(env) {
    return H.capture(function GenuiBreadcrumb(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r18 = H.scope(env);
            r10 = r5[0];
            r4 = r5[1];
            r3 = r4[8];
            r2 = void 0;
            r3 = Reflect.apply(r10, r2, [r3]);
            r3 = r3.c;
            r1 = 13;
            r6 = Reflect.apply(r3, r2, [r1]);
            r3 = arg1;
            r13 = r3.node;
            r3 = r4[11];
            r3 = Reflect.apply(r10, r2, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r2, []);
            r15 = r3.colors;
            r18[0] = r15;
            r3 = H.scope(env);
            r9 = "breadcrumb";
            r3[0] = r9;
            r3[1] = r2;
            r3[2] = r2;
            r7 = r4[8];
            r7 = Reflect.apply(r10, r2, [r7]);
            r7 = r7.c;
            r1 = 4;
            r7 = Reflect.apply(r7, r2, [r1]);
            r8 = r4[9];
            r8 = Reflect.apply(r10, r2, [r8]);
            r8 = r8.useGenuiComputedValues;
            r8 = Reflect.apply(r8, r2, []);
            r3[1] = r8;
            r11 = r4[9];
            r11 = Reflect.apply(r10, r2, [r11]);
            r11 = r11.useGenuiComputedFormats;
            r11 = Reflect.apply(r11, r2, []);
            r3[2] = r11;
            r12 = r7[0];
            if (!(r12 === r11)) { block = 190; continue; }
            r12 = r7[1];
            if (!(r12 === r9)) { block = 190; continue; }
            r12 = r7[2];
            if (!(r12 === r8)) { block = 190; continue; }
            r14 = r7[3];
            block = 225; continue;
          case 190:
            r3 = make24768(r3);
            r0 = 0;
            r7[r0] = r11;
            r0 = 1;
            r7[r0] = r9;
            r0 = 2;
            r7[r0] = r8;
            r0 = 3;
            r7[r0] = r3;
            r14 = r3;
          case 225:
            r18[1] = r14;
            r3 = r6[0];
            if (!(r3 === r15)) { block = 284; continue; }
            r3 = r6[1];
            if (!(r3 === r14)) { block = 284; continue; }
            r7 = r6[2];
            r3 = r13.props;
            r3 = r3.items;
            if (!(r7 === r3)) { block = 284; continue; }
            r9 = r6[3];
            r8 = r6[4];
            r7 = r6[5];
            r3 = r6[6];
            block = 523; continue;
          case 284:
            r11 = globalThis;
            r16 = H.globalValue("Symbol");
            r12 = r16.for;
            r11 = "react.early_return_sentinel";
            r19 = Reflect.apply(r12, r16, [r11]);
            r11 = r6[7];
            if (!(r11 === r14)) { block = 322; continue; }
            r11 = r6[8];
            block = 344; continue;
          case 322:
            r12 = make24779(r18);
            r0 = 7;
            r6[r0] = r14;
            r0 = 8;
            r6[r0] = r12;
            r11 = r12;
          case 344:
            r4 = r4[12];
            r4 = Reflect.apply(r10, r2, [r4]);
            r10 = r4.asArray;
            r4 = r13.props;
            r4 = r4.items;
            r10 = Reflect.apply(r10, r2, [r4]);
            r4 = r10.map;
            r11 = Reflect.apply(r4, r10, [r11]);
            r10 = r11.filter;
            r4 = r5[12];
            r21 = Reflect.apply(r10, r11, [r4]);
            r18[2] = r21;
            r16 = r21.length;
            r0 = 0;
            r12 = null;
            r11 = void 0;
            r10 = void 0;
            r4 = void 0;
            if (r16 === r0) { block = 458; continue; }
            r16 = r5[3];
            r4 = r16.View;
            r17 = r5[14];
            r10 = r17.breadcrumb;
            r20 = r21.map;
            r18 = make24780(r18);
            r11 = Reflect.apply(r20, r21, [r18]);
            r12 = r19;
          case 458:
            r6[r0] = r15;
            r0 = 1;
            r6[r0] = r14;
            r13 = r13.props;
            r13 = r13.items;
            r0 = 2;
            r6[r0] = r13;
            r0 = 3;
            r6[r0] = r4;
            r6[r1] = r10;
            r1 = 5;
            r6[r1] = r11;
            r1 = 6;
            r6[r1] = r12;
            r3 = r12;
            r7 = r11;
            r8 = r10;
            r9 = r4;
          case 523:
            r4 = globalThis;
            r11 = H.globalValue("Symbol");
            r10 = r11.for;
            r4 = "react.early_return_sentinel";
            r4 = Reflect.apply(r10, r11, [r4]);
            if (!(r3 === r4)) { block = 643; continue; }
            r4 = r6[9];
            if (!(r4 === r9)) { block = 581; continue; }
            r4 = r6[10];
            if (!(r4 === r8)) { block = 581; continue; }
            r4 = r6[11];
            if (!(r4 === r7)) { block = 581; continue; }
            r4 = r6[12];
            block = 641; continue;
          case 581:
            r5 = r5[7];
            r10 = r5.jsx;
            r5 = {style: null, children: null};
            r5.style = r8;
            r5.children = r7;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r1 = 9;
            r6[r1] = r9;
            r1 = 10;
            r6[r1] = r8;
            r1 = 11;
            r6[r1] = r7;
            r1 = 12;
            r6[r1] = r5;
            r4 = r5;
          case 641:
            return r4;
          case 643:
            return r3;
        }
      }
    }, env);
  }

  // F14079 · _temp
  function make14079(env) {
    return H.capture(function _temp(arg1) {
      const value = !arg1;
      return !value;
    }, env);
  }

  // F14080 · GenuiFileTree
  function make14080(env) {
    return H.capture(function GenuiFileTree(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r10 = H.scope(env);
            r6 = r14[0];
            r5 = r14[1];
            r3 = r5[8];
            r2 = void 0;
            r3 = Reflect.apply(r6, r2, [r3]);
            r3 = r3.c;
            r1 = 10;
            r7 = Reflect.apply(r3, r2, [r1]);
            r3 = arg1;
            r8 = r3.node;
            r3 = r5[11];
            r3 = Reflect.apply(r6, r2, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r2, []);
            r9 = r3.colors;
            r10[0] = r9;
            r3 = r7[0];
            if (!(r3 === r9)) { block = 112; continue; }
            r4 = r7[1];
            r3 = r8.props;
            r3 = r3.items;
            if (!(r4 === r3)) { block = 112; continue; }
            r4 = r7[2];
            r3 = r7[3];
            block = 474; continue;
          case 112:
            r11 = globalThis;
            r13 = H.globalValue("Symbol");
            r12 = r13.for;
            r11 = "react.early_return_sentinel";
            r11 = Reflect.apply(r12, r13, [r11]);
            r5 = r5[12];
            r5 = Reflect.apply(r6, r2, [r5]);
            r6 = r5.asArray;
            r5 = r8.props;
            r5 = r5.items;
            r15 = Reflect.apply(r6, r2, [r5]);
            r12 = r15.length;
            r1 = 0;
            r6 = null;
            r5 = void 0;
            if (r12 === r1) { block = 433; continue; }
            r13 = r7[4];
            r12 = r9.border;
            if (!(r13 === r12)) { block = 203; continue; }
            r17 = r7[5];
            block = 262; continue;
          case 203:
            r12 = r14[14];
            r13 = r12.fileTree;
            r12 = [];
            r12[0] = r13;
            r13 = {borderColor: null};
            r16 = r9.border;
            r13.borderColor = r16;
            r12[1] = r13;
            r13 = r9.border;
            r0 = 4;
            r7[r0] = r13;
            r0 = 5;
            r7[r0] = r12;
            r17 = r12;
          case 262:
            r13 = r7[6];
            r12 = r9.text;
            if (!(r13 === r12)) { block = 307; continue; }
            r13 = r7[7];
            r12 = r9.textMuted;
            if (!(r13 === r12)) { block = 307; continue; }
            r13 = r7[8];
            r12 = r9.textSecondary;
            if (!(r13 === r12)) { block = 307; continue; }
            r16 = r7[9];
            block = 358; continue;
          case 307:
            r10 = make24781(r10);
            r12 = r9.text;
            r0 = 6;
            r7[r0] = r12;
            r12 = r9.textMuted;
            r0 = 7;
            r7[r0] = r12;
            r12 = r9.textSecondary;
            r0 = 8;
            r7[r0] = r12;
            r0 = 9;
            r7[r0] = r10;
            r16 = r10;
          case 358:
            r10 = r14[7];
            r13 = r10.jsx;
            r10 = r14[3];
            r12 = r10.View;
            r10 = {style: null, children: null};
            r10.style = r17;
            r14 = r14[13];
            r15 = Reflect.apply(r14, r2, [r15, r1]);
            r14 = r15.slice;
            r0 = 120;
            r15 = Reflect.apply(r14, r15, [r1, r0]);
            r14 = r15.map;
            r14 = Reflect.apply(r14, r15, [r16]);
            r10.children = r14;
            r5 = Reflect.apply(r13, r2, [r12, r10]);
            r6 = r11;
          case 433:
            r7[r1] = r9;
            r8 = r8.props;
            r8 = r8.items;
            r1 = 1;
            r7[r1] = r8;
            r1 = 2;
            r7[r1] = r5;
            r1 = 3;
            r7[r1] = r6;
            r3 = r6;
            r4 = r5;
          case 474:
            r5 = globalThis;
            r7 = H.globalValue("Symbol");
            r6 = r7.for;
            r5 = "react.early_return_sentinel";
            r5 = Reflect.apply(r6, r7, [r5]);
            if (!(r3 === r5)) { block = 504; continue; }
            return r4;
          case 504:
            return r3;
        }
      }
    }, env);
  }

  // F14081 · flattenTree
  function make14081(env) {
    return H.capture(function flattenTree(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = env;
              r9 = arg2;
              r8 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r0 = [];
              r7 = arg1;
              r2 = H.begin(r7);
              r6 = 1;
              r4 = "dir";
              r3 = "";
              r1 = null;
            case 37:
              handler = -1;
              r14 = r7;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r15 = r2;
              if (r15 === r8) { block = 297; continue; }
              handler = 290;
              r12 = r14;
              if (!r14) { block = 285; continue; }
              r14 = r12;
              if (!(typeof r14 === "object")) { block = 285; continue; }
              r15 = r12;
              r11 = r15;
              r16 = r13[0];
              r14 = r13[1];
              r17 = r14[12];
              r17 = Reflect.apply(r16, r8, [r17]);
              r17 = r17.asString;
              r15 = r15.name;
              r15 = Reflect.apply(r17, r8, [r15]);
              if (!(r15 == r1)) { block = 119; continue; }
              r15 = r3;
            case 119:
              handler = 290;
              r10 = r15;
              r15 = r14[12];
              r15 = Reflect.apply(r16, r8, [r15]);
              r17 = r15.asString;
              r15 = r11;
              r15 = r15.type;
              r17 = Reflect.apply(r17, r8, [r15]);
              if (!(r17 == r1)) { block = 156; continue; }
              r17 = r3;
            case 156:
              handler = 290;
              r15 = r17.toLowerCase;
              r15 = Reflect.apply(r15, r17, []);
              r15 = r15 === r4;
              r18 = r0.push;
              r17 = {name: null, dir: null, depth: null};
              r19 = r10;
              r17.name = r19;
              r17.dir = r15;
              r17.depth = r9;
              r17 = Reflect.apply(r18, r0, [r17]);
              if (!r15) { block = 280; continue; }
              r15 = r0.push;
              r17 = r13[13];
              r14 = r14[12];
              r14 = Reflect.apply(r16, r8, [r14]);
              r16 = r14.asArray;
              r14 = r11;
              r14 = r14.children;
              r16 = Reflect.apply(r16, r8, [r14]);
              r14 = r9 + r6;
              r21 = Reflect.apply(r17, r8, [r16, r14]);
              r14 = [];
              r22 = r14;
              r20 = 0;
              r16 = H.append(r22, r21, r20);
              r22 = r15;
              r21 = r14;
              r20 = r0;
              r14 = Reflect.apply(r22, r20, r21);
            case 280:
              handler = 290;
              block = 37; continue;
            case 285:
              handler = 290;
              block = 37; continue;
            case 290:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 297:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F14082 · GenuiAvatar
  function make14082(env) {
    return H.capture(function GenuiAvatar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r19 = r5[0];
            r16 = r5[1];
            r3 = r16[8];
            r1 = void 0;
            r3 = Reflect.apply(r19, r1, [r3]);
            r3 = r3.c;
            r0 = 20;
            r6 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r12 = r3.node;
            r3 = r16[11];
            r3 = Reflect.apply(r19, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r4 = r3.colors;
            r3 = r6[0];
            if (!(r3 === r4)) { block = 127; continue; }
            r7 = r6[1];
            r3 = r12.props;
            r3 = r3.color;
            if (!(r7 === r3)) { block = 127; continue; }
            r7 = r6[2];
            r3 = r12.props;
            r3 = r3.name;
            if (!(r7 === r3)) { block = 127; continue; }
            r7 = r6[3];
            r10 = r6[4];
            r3 = r6[5];
            block = 436; continue;
          case 127:
            r14 = globalThis;
            r11 = H.globalValue("Symbol");
            r9 = r11.for;
            r8 = "react.early_return_sentinel";
            r15 = Reflect.apply(r9, r11, [r8]);
            r8 = r16[12];
            r8 = Reflect.apply(r19, r1, [r8]);
            r9 = r8.asString;
            r8 = r12.props;
            r8 = r8.name;
            r18 = Reflect.apply(r9, r1, [r8]);
            r2 = null;
            if (!(r18 == r2)) { block = 190; continue; }
            r18 = "";
          case 190:
            r11 = null;
            r9 = void 0;
            r8 = void 0;
            if (!r18) { block = 366; continue; }
            r13 = r6[6];
            if (!(r13 === r4)) { block = 234; continue; }
            r17 = r6[7];
            r13 = r12.props;
            r13 = r13.color;
            if (!(r17 === r13)) { block = 234; continue; }
            r13 = r6[8];
            block = 318; continue;
          case 234:
            r17 = r16[17];
            r17 = Reflect.apply(r19, r1, [r17]);
            r17 = r17.accentBorder;
            r16 = r16[12];
            r16 = Reflect.apply(r19, r1, [r16]);
            r19 = r16.asString;
            r16 = r12.props;
            r16 = r16.color;
            r16 = Reflect.apply(r19, r1, [r16]);
            r16 = Reflect.apply(r17, r1, [r16, r4]);
            r0 = 6;
            r6[r0] = r4;
            r17 = r12.props;
            r17 = r17.color;
            r0 = 7;
            r6[r0] = r17;
            r0 = 8;
            r6[r0] = r16;
            r13 = r16;
          case 318:
            r17 = H.globalValue("Array");
            r16 = r17.from;
            r14 = r18.trim;
            r14 = Reflect.apply(r14, r18, []);
            r14 = Reflect.apply(r16, r17, [r14]);
            r14 = r14[0];
            if (!(r14 == r2)) { block = 357; continue; }
            r14 = "?";
          case 357:
            r9 = r14;
            r11 = r15;
            r8 = r13;
          case 366:
            r0 = 0;
            r6[r0] = r4;
            r13 = r12.props;
            r13 = r13.color;
            r0 = 1;
            r6[r0] = r13;
            r12 = r12.props;
            r12 = r12.name;
            r0 = 2;
            r6[r0] = r12;
            r0 = 3;
            r6[r0] = r8;
            r0 = 4;
            r6[r0] = r9;
            r0 = 5;
            r6[r0] = r11;
            r3 = r11;
            r10 = r9;
            r7 = r8;
          case 436:
            r8 = globalThis;
            r11 = H.globalValue("Symbol");
            r9 = r11.for;
            r8 = "react.early_return_sentinel";
            r8 = Reflect.apply(r9, r11, [r8]);
            if (!(r3 === r8)) { block = 828; continue; }
            r2 = null;
            r11 = r7;
            if (!(r11 == r2)) { block = 482; continue; }
            r11 = r4.innerBlockBg;
          case 482:
            r9 = r6[9];
            r8 = r4.border;
            if (!(r9 === r8)) { block = 509; continue; }
            r8 = r6[10];
            if (!(r8 === r11)) { block = 509; continue; }
            r8 = r6[11];
            block = 579; continue;
          case 509:
            r9 = r5[14];
            r12 = r9.avatar;
            r9 = [];
            r9[0] = r12;
            r12 = {backgroundColor: null, borderColor: null};
            r12.backgroundColor = r11;
            r13 = r4.border;
            r12.borderColor = r13;
            r9[1] = r12;
            r12 = r4.border;
            r0 = 9;
            r6[r0] = r12;
            r0 = 10;
            r6[r0] = r11;
            r0 = 11;
            r6[r0] = r9;
            r8 = r9;
          case 579:
            if (r7) { block = 589; continue; }
            r7 = r4.text;
            block = 595; continue;
          case 589:
            r7 = r4.white;
          case 595:
            r4 = r6[12];
            if (!(r4 === r7)) { block = 609; continue; }
            r9 = r6[13];
            block = 658; continue;
          case 609:
            r4 = r5[14];
            r11 = r4.avatarText;
            r4 = [];
            r4[0] = r11;
            r11 = {color: null};
            r11.color = r7;
            r4[1] = r11;
            r0 = 12;
            r6[r0] = r7;
            r0 = 13;
            r6[r0] = r4;
            r9 = r4;
          case 658:
            r4 = r6[14];
            if (!(r4 === r10)) { block = 680; continue; }
            r4 = r6[15];
            if (!(r4 === r9)) { block = 680; continue; }
            r7 = r6[16];
            block = 742; continue;
          case 680:
            r4 = r5[7];
            r12 = r4.jsx;
            r4 = r5[5];
            r11 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r9;
            r4.children = r10;
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r0 = 14;
            r6[r0] = r10;
            r0 = 15;
            r6[r0] = r9;
            r0 = 16;
            r6[r0] = r4;
            r7 = r4;
          case 742:
            r4 = r6[17];
            if (!(r4 === r8)) { block = 764; continue; }
            r4 = r6[18];
            if (!(r4 === r7)) { block = 764; continue; }
            r4 = r6[19];
            block = 826; continue;
          case 764:
            r9 = r5[7];
            r10 = r9.jsx;
            r5 = r5[3];
            r9 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r8;
            r5.children = r7;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 17;
            r6[r0] = r8;
            r0 = 18;
            r6[r0] = r7;
            r0 = 19;
            r6[r0] = r5;
            r4 = r5;
          case 826:
            return r4;
          case 828:
            return r3;
        }
      }
    }, env);
  }

  // F14083 · GenuiBlocks
  function make14083(env) {
    return H.capture(function GenuiBlocks(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = H.scope(env);
            r23 = r5[0];
            r22 = r5[1];
            r6 = r22[8];
            r2 = void 0;
            r6 = Reflect.apply(r23, r2, [r6]);
            r6 = r6.c;
            r0 = 26;
            r6 = Reflect.apply(r6, r2, [r0]);
            r7 = arg1;
            r18 = r7.node;
            r7 = r22[11];
            r7 = Reflect.apply(r23, r2, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r2, []);
            r13 = r7.colors;
            r4[0] = r13;
            r7 = H.scope(env);
            r10 = "blocks";
            r7[0] = r10;
            r7[1] = r2;
            r7[2] = r2;
            r8 = r22[8];
            r8 = Reflect.apply(r23, r2, [r8]);
            r8 = r8.c;
            r0 = 4;
            r8 = Reflect.apply(r8, r2, [r0]);
            r9 = r22[9];
            r9 = Reflect.apply(r23, r2, [r9]);
            r9 = r9.useGenuiComputedValues;
            r9 = Reflect.apply(r9, r2, []);
            r7[1] = r9;
            r11 = r22[9];
            r11 = Reflect.apply(r23, r2, [r11]);
            r11 = r11.useGenuiComputedFormats;
            r11 = Reflect.apply(r11, r2, []);
            r7[2] = r11;
            r12 = r8[0];
            if (!(r12 === r11)) { block = 190; continue; }
            r12 = r8[1];
            if (!(r12 === r10)) { block = 190; continue; }
            r12 = r8[2];
            if (!(r12 === r9)) { block = 190; continue; }
            r16 = r8[3];
            block = 225; continue;
          case 190:
            r7 = make24768(r7);
            r1 = 0;
            r8[r1] = r11;
            r1 = 1;
            r8[r1] = r10;
            r1 = 2;
            r8[r1] = r9;
            r1 = 3;
            r8[r1] = r7;
            r16 = r7;
          case 225:
            r4[1] = r16;
            r7 = r22[12];
            r7 = Reflect.apply(r23, r2, [r7]);
            r8 = r7.asArray;
            r7 = r18.props;
            r7 = r7.rows;
            r7 = Reflect.apply(r8, r2, [r7]);
            r9 = r6[0];
            r8 = r18.props;
            r8 = r8.columns;
            if (!(r9 === r8)) { block = 285; continue; }
            r17 = r6[1];
            block = 343; continue;
          case 285:
            r8 = r22[12];
            r8 = Reflect.apply(r23, r2, [r8]);
            r9 = r8.asNumber;
            r8 = r18.props;
            r8 = r8.columns;
            r8 = Reflect.apply(r9, r2, [r8]);
            r9 = r18.props;
            r9 = r9.columns;
            r1 = 0;
            r6[r1] = r9;
            r1 = 1;
            r6[r1] = r8;
            r17 = r8;
          case 343:
            r4[2] = r17;
            r8 = r6[2];
            if (!(r8 === r16)) { block = 380; continue; }
            r9 = r6[3];
            r8 = r18.props;
            r8 = r8.caption;
            if (!(r9 === r8)) { block = 380; continue; }
            r14 = r6[4];
            block = 457; continue;
          case 380:
            r8 = r22[12];
            r8 = Reflect.apply(r23, r2, [r8]);
            r9 = r8.asString;
            r8 = r18.props;
            r8 = r8.caption;
            r8 = Reflect.apply(r9, r2, [r8]);
            r3 = null;
            if (!(r8 == r3)) { block = 420; continue; }
            r8 = "";
          case 420:
            r8 = Reflect.apply(r16, r2, [r8]);
            r1 = 2;
            r6[r1] = r16;
            r9 = r18.props;
            r9 = r9.caption;
            r1 = 3;
            r6[r1] = r9;
            r6[r0] = r8;
            r14 = r8;
          case 457:
            r8 = r22[18];
            r8 = Reflect.apply(r23, r2, [r8]);
            r8 = r8.useSettledMeasured;
            r1 = 0;
            r9 = Reflect.apply(r8, r2, [r1]);
            r4[3] = r9;
            r15 = r9.value;
            r4[4] = r15;
            r8 = r6[5];
            if (!(r8 === r9)) { block = 506; continue; }
            r11 = r6[6];
            block = 528; continue;
          case 506:
            r8 = make24782(r4);
            r0 = 5;
            r6[r0] = r9;
            r0 = 6;
            r6[r0] = r8;
            r11 = r8;
          case 528:
            r8 = r7.length;
            if (r8 === r1) { block = 1189; continue; }
            r8 = r5[3];
            r12 = r8.View;
            r10 = r5[14];
            r8 = r6[7];
            if (!(r8 === r13)) { block = 596; continue; }
            r8 = r6[8];
            if (!(r8 === r16)) { block = 596; continue; }
            r9 = r6[9];
            r8 = r18.props;
            r8 = r8.title;
            if (!(r9 === r8)) { block = 596; continue; }
            r9 = r6[10];
            block = 786; continue;
          case 596:
            r8 = r22[12];
            r8 = Reflect.apply(r23, r2, [r8]);
            r19 = r8.asString;
            r8 = r18.props;
            r8 = r8.title;
            r19 = Reflect.apply(r19, r2, [r8]);
            r3 = null;
            r8 = null;
            if (!r19) { block = 745; continue; }
            r19 = r5[7];
            r21 = r19.jsx;
            r19 = r5[5];
            r20 = r19.default;
            r19 = {style: null, children: null};
            r25 = r10.listTitle;
            r24 = [];
            r24[0] = r25;
            r25 = {color: null};
            r26 = r13.text;
            r25.color = r26;
            r24[1] = r25;
            r19.style = r24;
            r22 = r22[12];
            r22 = Reflect.apply(r23, r2, [r22]);
            r23 = r22.asString;
            r22 = r18.props;
            r22 = r22.title;
            r22 = Reflect.apply(r23, r2, [r22]);
            if (!(r22 == r3)) { block = 730; continue; }
            r22 = "";
          case 730:
            r22 = Reflect.apply(r16, r2, [r22]);
            r19.children = r22;
            r8 = Reflect.apply(r21, r2, [r20, r19]);
          case 745:
            r0 = 7;
            r6[r0] = r13;
            r0 = 8;
            r6[r0] = r16;
            r18 = r18.props;
            r18 = r18.title;
            r0 = 9;
            r6[r0] = r18;
            r0 = 10;
            r6[r0] = r8;
            r9 = r8;
          case 786:
            r8 = r6[11];
            if (!(r8 === r13)) { block = 824; continue; }
            r8 = r6[12];
            if (!(r8 === r17)) { block = 824; continue; }
            r8 = r6[13];
            if (!(r8 === r16)) { block = 824; continue; }
            r8 = r6[14];
            if (!(r8 === r15)) { block = 824; continue; }
            r8 = r6[15];
            block = 867; continue;
          case 824:
            r4 = make24783(r4);
            r0 = 11;
            r6[r0] = r13;
            r0 = 12;
            r6[r0] = r17;
            r0 = 13;
            r6[r0] = r16;
            r0 = 14;
            r6[r0] = r15;
            r0 = 15;
            r6[r0] = r4;
            r8 = r4;
          case 867:
            r4 = r7.slice;
            r0 = 20;
            r7 = Reflect.apply(r4, r7, [r1, r0]);
            r4 = r7.map;
            r8 = Reflect.apply(r4, r7, [r8]);
            r4 = r6[16];
            if (!(r4 === r14)) { block = 913; continue; }
            r4 = r6[17];
            if (!(r4 === r13)) { block = 913; continue; }
            r7 = r6[18];
            block = 1013; continue;
          case 913:
            r4 = null;
            if (!r14) { block = 989; continue; }
            r15 = r5[7];
            r17 = r15.jsx;
            r15 = r5[5];
            r16 = r15.default;
            r15 = {style: null, children: null};
            r19 = r10.blockCaption;
            r18 = [];
            r18[0] = r19;
            r19 = {color: null};
            r20 = r13.textMuted;
            r19.color = r20;
            r18[1] = r19;
            r15.style = r18;
            r15.children = r14;
            r4 = Reflect.apply(r17, r2, [r16, r15]);
          case 989:
            r1 = 16;
            r6[r1] = r14;
            r1 = 17;
            r6[r1] = r13;
            r1 = 18;
            r6[r1] = r4;
            r7 = r4;
          case 1013:
            r4 = r6[19];
            if (!(r4 === r12)) { block = 1073; continue; }
            r4 = r6[20];
            if (!(r4 === r11)) { block = 1073; continue; }
            r13 = r6[21];
            r4 = r10.blocks;
            if (!(r13 === r4)) { block = 1073; continue; }
            r4 = r6[22];
            if (!(r4 === r9)) { block = 1073; continue; }
            r4 = r6[23];
            if (!(r4 === r8)) { block = 1073; continue; }
            r4 = r6[24];
            if (!(r4 === r7)) { block = 1073; continue; }
            r4 = r6[25];
            block = 1187; continue;
          case 1073:
            r5 = r5[7];
            r13 = r5.jsxs;
            r5 = {style: null, onLayout: null, children: null};
            r14 = r10.blocks;
            r5.style = r14;
            r5.onLayout = r11;
            r14 = [];
            r14[0] = r9;
            r14[1] = r8;
            r14[2] = r7;
            r5.children = r14;
            r5 = Reflect.apply(r13, r2, [r12, r5]);
            r1 = 19;
            r6[r1] = r12;
            r6[r0] = r11;
            r10 = r10.blocks;
            r0 = 21;
            r6[r0] = r10;
            r0 = 22;
            r6[r0] = r9;
            r0 = 23;
            r6[r0] = r8;
            r0 = 24;
            r6[r0] = r7;
            r0 = 25;
            r6[r0] = r5;
            r4 = r5;
          case 1187:
            return r4;
          case 1189:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F14084 · GenuiJson
  function make14084(env) {
    return H.capture(function GenuiJson(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r10 = r5[0];
            r4 = r5[1];
            r6 = r4[8];
            r2 = void 0;
            r6 = Reflect.apply(r10, r2, [r6]);
            r6 = r6.c;
            r0 = 15;
            r6 = Reflect.apply(r6, r2, [r0]);
            r7 = arg1;
            r7 = r7.node;
            r8 = r4[11];
            r8 = Reflect.apply(r10, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r9 = r8.colors;
            r7 = r7.props;
            r8 = r7.value;
            r7 = r6[0];
            if (!(r7 === r8)) { block = 90; continue; }
            r7 = r6[1];
            block = 126; continue;
          case 90:
            r4 = r4[10];
            r4 = Reflect.apply(r10, r2, [r4]);
            r4 = r4.sourceJson;
            r4 = Reflect.apply(r4, r2, [r8]);
            r0 = 0;
            r6[r0] = r8;
            r0 = 1;
            r6[r0] = r4;
            r7 = r4;
          case 126:
            if (r7) { block = 133; continue; }
            r3 = null;
            return r3;
          case 133:
            r8 = r6[2];
            r4 = r9.border;
            if (!(r8 === r4)) { block = 166; continue; }
            r8 = r6[3];
            r4 = r9.sunkenBg;
            if (!(r8 === r4)) { block = 166; continue; }
            r8 = r6[4];
            block = 248; continue;
          case 166:
            r4 = r5[14];
            r10 = r4.json;
            r4 = [];
            r4[0] = r10;
            r10 = {backgroundColor: null, borderColor: null};
            r11 = r9.sunkenBg;
            r10.backgroundColor = r11;
            r11 = r9.border;
            r10.borderColor = r11;
            r4[1] = r10;
            r10 = r9.border;
            r0 = 2;
            r6[r0] = r10;
            r10 = r9.sunkenBg;
            r0 = 3;
            r6[r0] = r10;
            r0 = 4;
            r6[r0] = r4;
            r8 = r4;
          case 248:
            r10 = r6[5];
            r4 = r9.text;
            if (!(r10 === r4)) { block = 267; continue; }
            r10 = r6[6];
            block = 326; continue;
          case 267:
            r4 = r5[14];
            r11 = r4.jsonText;
            r4 = [];
            r4[0] = r11;
            r11 = {color: null};
            r12 = r9.text;
            r11.color = r12;
            r4[1] = r11;
            r9 = r9.text;
            r0 = 5;
            r6[r0] = r9;
            r0 = 6;
            r6[r0] = r4;
            r10 = r4;
          case 326:
            r4 = r6[7];
            if (!(r4 === r7)) { block = 340; continue; }
            r9 = r6[8];
            block = 417; continue;
          case 340:
            r11 = r7.length;
            r1 = 8000;
            r4 = r7;
            if (!(r11 > r1)) { block = 400; continue; }
            r11 = r7.slice;
            r0 = 0;
            r14 = Reflect.apply(r11, r7, [r0, r1]);
            r11 = globalThis;
            r11 = H.globalValue("HermesInternal");
            r13 = r11.concat;
            r12 = "…";
            r11 = "";
            r4 = Reflect.apply(r13, r11, [r14, r12]);
          case 400:
            r0 = 7;
            r6[r0] = r7;
            r0 = 8;
            r6[r0] = r4;
            r9 = r4;
          case 417:
            r4 = r6[9];
            if (!(r4 === r10)) { block = 439; continue; }
            r4 = r6[10];
            if (!(r4 === r9)) { block = 439; continue; }
            r7 = r6[11];
            block = 501; continue;
          case 439:
            r4 = r5[7];
            r12 = r4.jsx;
            r4 = r5[5];
            r11 = r4.default;
            r4 = {selectable: true, style: null, children: null};
            r4.style = r10;
            r4.children = r9;
            r4 = Reflect.apply(r12, r2, [r11, r4]);
            r0 = 9;
            r6[r0] = r10;
            r0 = 10;
            r6[r0] = r9;
            r0 = 11;
            r6[r0] = r4;
            r7 = r4;
          case 501:
            r4 = r6[12];
            if (!(r4 === r8)) { block = 523; continue; }
            r4 = r6[13];
            if (!(r4 === r7)) { block = 523; continue; }
            r4 = r6[14];
            block = 585; continue;
          case 523:
            r9 = r5[7];
            r10 = r9.jsx;
            r5 = r5[3];
            r9 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r8;
            r5.children = r7;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 12;
            r6[r0] = r8;
            r0 = 13;
            r6[r0] = r7;
            r0 = 14;
            r6[r0] = r5;
            r4 = r5;
          case 585:
            return r4;
        }
      }
    }, env);
  }

  // F14085 · GenuiArrow
  function make14085(env) {
    return H.capture(function GenuiArrow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r15 = r13[0];
            r11 = r13[1];
            r5 = r11[8];
            r3 = void 0;
            r5 = Reflect.apply(r15, r3, [r5]);
            r5 = r5.c;
            r1 = 29;
            r7 = Reflect.apply(r5, r3, [r1]);
            r5 = arg1;
            r12 = r5.node;
            r5 = r11[11];
            r5 = Reflect.apply(r15, r3, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r3, []);
            r6 = r5.colors;
            r5 = H.scope(env);
            r10 = "arrow";
            r5[0] = r10;
            r5[1] = r3;
            r5[2] = r3;
            r8 = r11[8];
            r8 = Reflect.apply(r15, r3, [r8]);
            r8 = r8.c;
            r0 = 4;
            r8 = Reflect.apply(r8, r3, [r0]);
            r9 = r11[9];
            r9 = Reflect.apply(r15, r3, [r9]);
            r9 = r9.useGenuiComputedValues;
            r9 = Reflect.apply(r9, r3, []);
            r5[1] = r9;
            r14 = r11[9];
            r14 = Reflect.apply(r15, r3, [r14]);
            r14 = r14.useGenuiComputedFormats;
            r16 = Reflect.apply(r14, r3, []);
            r5[2] = r16;
            r14 = r8[0];
            if (!(r14 === r16)) { block = 185; continue; }
            r14 = r8[1];
            if (!(r14 === r10)) { block = 185; continue; }
            r14 = r8[2];
            if (!(r14 === r9)) { block = 185; continue; }
            r14 = r8[3];
            block = 220; continue;
          case 185:
            r5 = make24768(r5);
            r1 = 0;
            r8[r1] = r16;
            r1 = 1;
            r8[r1] = r10;
            r1 = 2;
            r8[r1] = r9;
            r1 = 3;
            r8[r1] = r5;
            r14 = r5;
          case 220:
            r5 = r11[12];
            r5 = Reflect.apply(r15, r3, [r5]);
            r8 = r5.asString;
            r5 = r12.props;
            r5 = r5.dir;
            r8 = Reflect.apply(r8, r3, [r5]);
            r10 = "down";
            r5 = "right";
            if (!(r8 === r5)) { block = 265; continue; }
            r10 = r5;
          case 265:
            r9 = r7[0];
            r8 = r12.props;
            r8 = r8.length;
            if (!(r9 === r8)) { block = 289; continue; }
            r18 = r7[1];
            block = 354; continue;
          case 289:
            r8 = r11[12];
            r8 = Reflect.apply(r15, r3, [r8]);
            r9 = r8.asNumber;
            r8 = r12.props;
            r8 = r8.length;
            r8 = Reflect.apply(r9, r3, [r8]);
            r4 = null;
            if (!(r8 == r4)) { block = 328; continue; }
            r8 = 24;
          case 328:
            r9 = r12.props;
            r9 = r9.length;
            r1 = 0;
            r7[r1] = r9;
            r1 = 1;
            r7[r1] = r8;
            r18 = r8;
          case 354:
            r8 = globalThis;
            r16 = H.globalValue("Math");
            r9 = r16.max;
            r17 = H.globalValue("Math");
            r8 = r17.min;
            r1 = 96;
            r8 = Reflect.apply(r8, r17, [r1, r18]);
            r1 = 16;
            r9 = Reflect.apply(r9, r16, [r1, r8]);
            r8 = r7[2];
            if (!(r8 === r14)) { block = 428; continue; }
            r16 = r7[3];
            r8 = r12.props;
            r8 = r8.label;
            if (!(r16 === r8)) { block = 428; continue; }
            r8 = r7[4];
            block = 508; continue;
          case 428:
            r11 = r11[12];
            r11 = Reflect.apply(r15, r3, [r11]);
            r15 = r11.asString;
            r11 = r12.props;
            r11 = r11.label;
            r11 = Reflect.apply(r15, r3, [r11]);
            r4 = null;
            if (!(r11 == r4)) { block = 467; continue; }
            r11 = "";
          case 467:
            r11 = Reflect.apply(r14, r3, [r11]);
            if (r11) { block = 477; continue; }
            r11 = void 0;
          case 477:
            r2 = 2;
            r7[r2] = r14;
            r12 = r12.props;
            r12 = r12.label;
            r2 = 3;
            r7[r2] = r12;
            r7[r0] = r11;
            r8 = r11;
          case 508:
            if (r10 === r5) { block = 1025; continue; }
            r10 = r7[17];
            r5 = r6.border;
            if (!(r10 === r5)) { block = 542; continue; }
            r5 = r7[18];
            if (!(r5 === r9)) { block = 542; continue; }
            r14 = r7[19];
            block = 646; continue;
          case 542:
            r5 = r13[7];
            r11 = r5.jsx;
            r5 = r13[3];
            r10 = r5.View;
            r5 = {style: null};
            r12 = r13[14];
            r15 = r12.arrowLine;
            r12 = [];
            r12[0] = r15;
            r15 = {height: null, backgroundColor: null};
            r15.height = r9;
            r16 = r6.border;
            r15.backgroundColor = r16;
            r12[1] = r15;
            r5.style = r12;
            r5 = Reflect.apply(r11, r3, [r10, r5]);
            r10 = r6.border;
            r0 = 17;
            r7[r0] = r10;
            r0 = 18;
            r7[r0] = r9;
            r0 = 19;
            r7[r0] = r5;
            r14 = r5;
          case 646:
            r10 = r7[20];
            r5 = r6.textMuted;
            if (!(r10 === r5)) { block = 673; continue; }
            r5 = r7[21];
            if (!(r5 === r8)) { block = 673; continue; }
            r12 = r7[22];
            block = 782; continue;
          case 673:
            r5 = null;
            if (!r8) { block = 753; continue; }
            r10 = r13[7];
            r15 = r10.jsx;
            r10 = r13[5];
            r11 = r10.default;
            r10 = {style: null, children: null};
            r16 = r13[14];
            r17 = r16.arrowLabel;
            r16 = [];
            r16[0] = r17;
            r17 = {color: null};
            r18 = r6.textMuted;
            r17.color = r18;
            r16[1] = r17;
            r10.style = r16;
            r10.children = r8;
            r5 = Reflect.apply(r15, r3, [r11, r10]);
          case 753:
            r10 = r6.textMuted;
            r0 = 20;
            r7[r0] = r10;
            r0 = 21;
            r7[r0] = r8;
            r0 = 22;
            r7[r0] = r5;
            r12 = r5;
          case 782:
            r10 = r7[23];
            r5 = r6.textMuted;
            if (!(r10 === r5)) { block = 801; continue; }
            r11 = r7[24];
            block = 898; continue;
          case 801:
            r5 = r13[7];
            r15 = r5.jsx;
            r5 = r13[5];
            r10 = r5.default;
            r5 = {style: null, children: "⌄"};
            r16 = r13[14];
            r17 = r16.arrowHead;
            r16 = [];
            r16[0] = r17;
            r17 = {color: null};
            r18 = r6.textMuted;
            r17.color = r18;
            r16[1] = r17;
            r5.style = r16;
            r5 = Reflect.apply(r15, r3, [r10, r5]);
            r10 = r6.textMuted;
            r0 = 23;
            r7[r0] = r10;
            r0 = 24;
            r7[r0] = r5;
            r11 = r5;
          case 898:
            r5 = r7[25];
            if (!(r5 === r14)) { block = 928; continue; }
            r5 = r7[26];
            if (!(r5 === r12)) { block = 928; continue; }
            r5 = r7[27];
            if (!(r5 === r11)) { block = 928; continue; }
            r5 = r7[28];
            block = 1023; continue;
          case 928:
            r10 = r13[7];
            r16 = r10.jsxs;
            r10 = r13[3];
            r15 = r10.View;
            r10 = {style: null, children: null};
            r17 = r13[14];
            r17 = r17.arrowCol;
            r10.style = r17;
            r17 = [];
            r17[0] = r14;
            r17[1] = r12;
            r17[2] = r11;
            r10.children = r17;
            r10 = Reflect.apply(r16, r3, [r15, r10]);
            r0 = 25;
            r7[r0] = r14;
            r0 = 26;
            r7[r0] = r12;
            r0 = 27;
            r7[r0] = r11;
            r0 = 28;
            r7[r0] = r10;
            r5 = r10;
          case 1023:
            return r5;
          case 1025:
            r10 = r7[5];
            r5 = r6.border;
            if (!(r10 === r5)) { block = 1052; continue; }
            r5 = r7[6];
            if (!(r5 === r9)) { block = 1052; continue; }
            r10 = r7[7];
            block = 1156; continue;
          case 1052:
            r5 = r13[7];
            r12 = r5.jsx;
            r5 = r13[3];
            r11 = r5.View;
            r5 = {style: null};
            r14 = r13[14];
            r15 = r14.arrowLine;
            r14 = [];
            r14[0] = r15;
            r15 = {width: null, backgroundColor: null};
            r15.width = r9;
            r16 = r6.border;
            r15.backgroundColor = r16;
            r14[1] = r15;
            r5.style = r14;
            r5 = Reflect.apply(r12, r3, [r11, r5]);
            r11 = r6.border;
            r0 = 5;
            r7[r0] = r11;
            r0 = 6;
            r7[r0] = r9;
            r0 = 7;
            r7[r0] = r5;
            r10 = r5;
          case 1156:
            r9 = r7[8];
            r5 = r6.textMuted;
            if (!(r9 === r5)) { block = 1183; continue; }
            r5 = r7[9];
            if (!(r5 === r8)) { block = 1183; continue; }
            r9 = r7[10];
            block = 1292; continue;
          case 1183:
            r5 = null;
            if (!r8) { block = 1263; continue; }
            r11 = r13[7];
            r14 = r11.jsx;
            r11 = r13[5];
            r12 = r11.default;
            r11 = {style: null, children: null};
            r15 = r13[14];
            r16 = r15.arrowLabel;
            r15 = [];
            r15[0] = r16;
            r16 = {color: null};
            r17 = r6.textMuted;
            r16.color = r17;
            r15[1] = r16;
            r11.style = r15;
            r11.children = r8;
            r5 = Reflect.apply(r14, r3, [r12, r11]);
          case 1263:
            r11 = r6.textMuted;
            r0 = 8;
            r7[r0] = r11;
            r0 = 9;
            r7[r0] = r8;
            r0 = 10;
            r7[r0] = r5;
            r9 = r5;
          case 1292:
            r8 = r7[11];
            r5 = r6.textMuted;
            if (!(r8 === r5)) { block = 1311; continue; }
            r8 = r7[12];
            block = 1408; continue;
          case 1311:
            r5 = r13[7];
            r12 = r5.jsx;
            r5 = r13[5];
            r11 = r5.default;
            r5 = {style: null, children: "›"};
            r14 = r13[14];
            r15 = r14.arrowHead;
            r14 = [];
            r14[0] = r15;
            r15 = {color: null};
            r16 = r6.textMuted;
            r15.color = r16;
            r14[1] = r15;
            r5.style = r14;
            r5 = Reflect.apply(r12, r3, [r11, r5]);
            r6 = r6.textMuted;
            r0 = 11;
            r7[r0] = r6;
            r0 = 12;
            r7[r0] = r5;
            r8 = r5;
          case 1408:
            r5 = r7[13];
            if (!(r5 === r10)) { block = 1438; continue; }
            r5 = r7[14];
            if (!(r5 === r9)) { block = 1438; continue; }
            r5 = r7[15];
            if (!(r5 === r8)) { block = 1438; continue; }
            r5 = r7[16];
            block = 1530; continue;
          case 1438:
            r6 = r13[7];
            r12 = r6.jsxs;
            r6 = r13[3];
            r11 = r6.View;
            r6 = {style: null, children: null};
            r13 = r13[14];
            r13 = r13.arrowRow;
            r6.style = r13;
            r13 = [];
            r13[0] = r10;
            r13[1] = r9;
            r13[2] = r8;
            r6.children = r13;
            r6 = Reflect.apply(r12, r3, [r11, r6]);
            r0 = 13;
            r7[r0] = r10;
            r0 = 14;
            r7[r0] = r9;
            r0 = 15;
            r7[r0] = r8;
            r7[r1] = r6;
            r5 = r6;
          case 1530:
            return r5;
        }
      }
    }, env);
  }

  // F24768 · t0
  function make24768(env) {
    return H.capture(function t0(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_displayTextFor = value4.displayTextFor;
      const value5 = env[0];
      const value6 = env[1];
      const value7 = env[2];
      return get_displayTextFor(value5, arg1, value6, value7);
    }, env);
  }

  // F24769 · _t13
  function make24769(env) {
    return H.capture(function _t13(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsxs = value.jsxs;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[14];
      const get_listRow = value4.listRow;
      value3.style = get_listRow;
      const get_jsx = value.jsx;
      const get_View2 = value2.View;
      const value5 = {style: null};
      const get_listDot = value4.listDot;
      const value6 = [];
      value6[0] = get_listDot;
      const value7 = {backgroundColor: null};
      const value8 = env[0];
      const get_textMuted = value8.textMuted;
      value7.backgroundColor = get_textMuted;
      value6[1] = value7;
      value5.style = value6;
      const value9 = get_jsx(get_View2, value5);
      const value10 = [];
      value10[0] = value9;
      const get_jsx2 = value.jsx;
      const get_View3 = value2.View;
      const value11 = {style: null, children: null};
      const get_listBody = value4.listBody;
      value11.style = get_listBody;
      const value12 = env[2];
      const value13 = value12(arg1);
      value11.children = value13;
      const value14 = get_jsx2(get_View3, value11);
      value10[1] = value14;
      value3.children = value10;
      const get_key = arg1.key;
      return get_jsxs(get_View, value3, get_key);
    }, env);
  }

  // F24770 · _t14
  function make24770(env) {
    return H.capture(function _t14(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r14 = arg1;
            r4 = arg2;
            if (typeof r14 === "string") { block = 657; continue; }
            if (typeof r14 === "number") { block = 657; continue; }
            if (!r14) { block = 36; continue; }
            if (typeof r14 === "object") { block = 40; continue; }
          case 36:
            r0 = null;
            return r0;
          case 40:
            r2 = r12[1];
            r11 = env.p;
            r3 = r11[0];
            r1 = r11[1];
            r1 = r1[12];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r3 = r1.asString;
            r1 = r14.title;
            r1 = Reflect.apply(r3, r0, [r1]);
            r10 = null;
            if (!(r1 == r10)) { block = 119; continue; }
            r5 = r11[0];
            r3 = r11[1];
            r3 = r3[12];
            r3 = Reflect.apply(r5, r0, [r3]);
            r5 = r3.asString;
            r3 = r14.label;
            r1 = Reflect.apply(r5, r0, [r3]);
          case 119:
            if (!(r1 == r10)) { block = 155; continue; }
            r5 = r11[0];
            r3 = r11[1];
            r3 = r3[12];
            r3 = Reflect.apply(r5, r0, [r3]);
            r5 = r3.asString;
            r3 = r14.name;
            r1 = Reflect.apply(r5, r0, [r3]);
          case 155:
            if (!(r1 == r10)) { block = 163; continue; }
            r1 = "";
          case 163:
            r18 = Reflect.apply(r2, r0, [r1]);
            r3 = r11[0];
            r1 = r11[1];
            r1 = r1[12];
            r1 = Reflect.apply(r3, r0, [r1]);
            r3 = r1.asString;
            r1 = r14.desc;
            r1 = Reflect.apply(r3, r0, [r1]);
            if (!(r1 == r10)) { block = 237; continue; }
            r5 = r11[0];
            r3 = r11[1];
            r3 = r3[12];
            r3 = Reflect.apply(r5, r0, [r3]);
            r5 = r3.asString;
            r3 = r14.description;
            r1 = Reflect.apply(r5, r0, [r3]);
          case 237:
            if (!(r1 == r10)) { block = 273; continue; }
            r5 = r11[0];
            r3 = r11[1];
            r3 = r3[12];
            r3 = Reflect.apply(r5, r0, [r3]);
            r5 = r3.asString;
            r3 = r14.content;
            r1 = Reflect.apply(r5, r0, [r3]);
          case 273:
            if (!(r1 == r10)) { block = 309; continue; }
            r5 = r11[0];
            r3 = r11[1];
            r3 = r3[12];
            r3 = Reflect.apply(r5, r0, [r3]);
            r5 = r3.asString;
            r3 = r14.text;
            r1 = Reflect.apply(r5, r0, [r3]);
          case 309:
            if (!(r1 == r10)) { block = 317; continue; }
            r1 = "";
          case 317:
            r16 = Reflect.apply(r2, r0, [r1]);
            r1 = r11[7];
            r3 = r1.jsxs;
            r1 = r11[3];
            r2 = r1.View;
            r1 = {style: null, children: null};
            r5 = r11[14];
            r5 = r5.listRow;
            r1.style = r5;
            r5 = r11[7];
            r7 = r5.jsx;
            r5 = r11[3];
            r6 = r5.View;
            r5 = {style: null};
            r8 = r11[14];
            r9 = r8.listDot;
            r8 = [];
            r8[0] = r9;
            r9 = {backgroundColor: null};
            r21 = r12[0];
            r13 = r21.textMuted;
            r9.backgroundColor = r13;
            r8[1] = r9;
            r5.style = r8;
            r6 = Reflect.apply(r7, r0, [r6, r5]);
            r5 = [];
            r5[0] = r6;
            r6 = r11[7];
            r8 = r6.jsxs;
            r6 = r11[3];
            r7 = r6.View;
            r6 = {style: null, children: null};
            r9 = r11[14];
            r9 = r9.listBody;
            r6.style = r9;
            r13 = null;
            if (!r18) { block = 561; continue; }
            r9 = r11[7];
            r17 = r9.jsx;
            r9 = r11[5];
            r15 = r9.default;
            r9 = {style: null, children: null};
            r19 = r11[14];
            r20 = r19.listTitle;
            r19 = [];
            r19[0] = r20;
            r20 = {color: null};
            r21 = r21.text;
            r20.color = r21;
            r19[1] = r20;
            r9.style = r19;
            r9.children = r18;
            r13 = Reflect.apply(r17, r0, [r15, r9]);
          case 561:
            r9 = [];
            r9[0] = r13;
            r10 = null;
            if (!r16) { block = 626; continue; }
            r13 = r11[7];
            r15 = r13.jsx;
            r13 = r11[0];
            r11 = r11[1];
            r11 = r11[13];
            r11 = Reflect.apply(r13, r0, [r11]);
            r13 = r11.GenuiRichText;
            r11 = {content: null, size: 13};
            r11.content = r16;
            r10 = Reflect.apply(r15, r0, [r13, r11]);
          case 626:
            r9[1] = r10;
            r6.children = r9;
            r6 = Reflect.apply(r8, r0, [r7, r6]);
            r5[1] = r6;
            r1.children = r5;
            r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
            return r1;
          case 657:
            r9 = env.p;
            r1 = r9[7];
            r3 = r1.jsxs;
            r1 = r9[3];
            r2 = r1.View;
            r1 = {style: null, children: null};
            r5 = r9[14];
            r5 = r5.listRow;
            r1.style = r5;
            r5 = r9[7];
            r7 = r5.jsx;
            r5 = r9[3];
            r6 = r5.View;
            r5 = {style: null};
            r8 = r9[14];
            r10 = r8.listDot;
            r8 = [];
            r8[0] = r10;
            r10 = {backgroundColor: null};
            r11 = r12[0];
            r11 = r11.textMuted;
            r10.backgroundColor = r11;
            r8[1] = r10;
            r5.style = r8;
            r0 = void 0;
            r6 = Reflect.apply(r7, r0, [r6, r5]);
            r5 = [];
            r5[0] = r6;
            r6 = r9[7];
            r8 = r6.jsx;
            r6 = r9[3];
            r7 = r6.View;
            r6 = {style: null, children: null};
            r10 = r9[14];
            r10 = r10.listBody;
            r6.style = r10;
            r10 = r9[7];
            r11 = r10.jsx;
            r10 = r9[0];
            r9 = r9[1];
            r9 = r9[13];
            r9 = Reflect.apply(r10, r0, [r9]);
            r10 = r9.GenuiRichText;
            r9 = {content: null, size: 14};
            r13 = r12[1];
            r12 = globalThis;
            r12 = H.globalValue("String");
            r12 = Reflect.apply(r12, r0, [r14]);
            r12 = Reflect.apply(r13, r0, [r12]);
            r9.content = r12;
            r9 = Reflect.apply(r11, r0, [r10, r9]);
            r6.children = r9;
            r6 = Reflect.apply(r8, r0, [r7, r6]);
            r5[1] = r6;
            r1.children = r5;
            r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
            return r1;
        }
      }
    }, env);
  }

  // F24771 · t4
  function make24771(env) {
    return H.capture(function t4(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!r3) { block = 14; continue; }
            if (typeof r3 === "object") { block = 16; continue; }
          case 14:
            r3 = {};
          case 16:
            r14 = env;
            r4 = r14[1];
            r7 = env.p;
            r6 = r7[0];
            r5 = r7[1];
            r8 = r5[12];
            r1 = void 0;
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.asString;
            r8 = r3.key;
            r8 = Reflect.apply(r9, r1, [r8]);
            r10 = null;
            if (!(r8 == r10)) { block = 70; continue; }
            r8 = "";
          case 70:
            r15 = Reflect.apply(r4, r1, [r8]);
            r5 = r5[12];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.asString;
            r3 = r3.value;
            r3 = Reflect.apply(r5, r1, [r3]);
            if (!(r3 == r10)) { block = 107; continue; }
            r3 = "";
          case 107:
            r6 = arg2;
            r11 = Reflect.apply(r4, r1, [r3]);
            r9 = r7[7];
            r5 = r9.jsxs;
            r13 = r7[3];
            r4 = r13.View;
            r12 = r7[14];
            r3 = r12.kvRow;
            r8 = [];
            r8[0] = r3;
            r0 = 0;
            r2 = r6 > r0;
            r10 = null;
            if (!r2) { block = 198; continue; }
            r3 = {borderTopWidth: null, borderTopColor: null};
            r13 = r13.StyleSheet;
            r13 = r13.hairlineWidth;
            r3.borderTopWidth = r13;
            r13 = r14[0];
            r13 = r13.border;
            r3.borderTopColor = r13;
            r10 = r3;
          case 198:
            r3 = {style: null, children: null};
            r8[1] = r10;
            r3.style = r8;
            r13 = r9.jsx;
            r8 = r7[5];
            r10 = r8.default;
            r7 = {style: null, children: null};
            r17 = r12.kvKey;
            r16 = [];
            r16[0] = r17;
            r17 = {color: null};
            r14 = r14[0];
            r18 = r14.textSecondary;
            r17.color = r18;
            r16[1] = r17;
            r7.style = r16;
            r7.children = r15;
            r10 = Reflect.apply(r13, r1, [r10, r7]);
            r7 = [];
            r7[0] = r10;
            r10 = r9.jsx;
            r9 = r8.default;
            r8 = {style: null, selectable: true, children: null};
            r13 = r12.kvValue;
            r12 = [];
            r12[0] = r13;
            r13 = {color: null};
            r14 = r14.text;
            r13.color = r14;
            r12[1] = r13;
            r8.style = r12;
            r8.children = r11;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r7[1] = r8;
            r3.children = r7;
            r3 = Reflect.apply(r5, r1, [r4, r3, r6]);
            return r3;
        }
      }
    }, env);
  }

  // F24772
  function make24772(env) {
    return H.capture(function fn24772(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 14; continue; }
            if (typeof r2 === "object") { block = 16; continue; }
          case 14:
            r2 = {};
          case 16:
            r21 = env;
            r3 = r21[1];
            r20 = env.p;
            r13 = r20[0];
            r12 = r20[1];
            r4 = r12[12];
            r1 = void 0;
            r4 = Reflect.apply(r13, r1, [r4]);
            r5 = r4.asString;
            r4 = r2.title;
            r4 = Reflect.apply(r5, r1, [r4]);
            r11 = null;
            if (!(r4 == r11)) { block = 70; continue; }
            r4 = "";
          case 70:
            r25 = Reflect.apply(r3, r1, [r4]);
            r4 = r12[12];
            r4 = Reflect.apply(r13, r1, [r4]);
            r5 = r4.asString;
            r4 = r2.desc;
            r4 = Reflect.apply(r5, r1, [r4]);
            if (!(r4 == r11)) { block = 128; continue; }
            r5 = r12[12];
            r5 = Reflect.apply(r13, r1, [r5]);
            r6 = r5.asString;
            r5 = r2.description;
            r4 = Reflect.apply(r6, r1, [r5]);
          case 128:
            if (!(r4 == r11)) { block = 136; continue; }
            r4 = "";
          case 136:
            r15 = Reflect.apply(r3, r1, [r4]);
            r4 = r12[12];
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.asString;
            r2 = r2.time;
            r2 = Reflect.apply(r4, r1, [r2]);
            if (!(r2 == r11)) { block = 174; continue; }
            r2 = "";
          case 174:
            r5 = arg2;
            r23 = Reflect.apply(r3, r1, [r2]);
            r2 = globalThis;
            r4 = H.globalValue("Math");
            r3 = r4.min;
            r2 = r21[2];
            r2 = r2.length;
            r0 = 40;
            r2 = Reflect.apply(r3, r4, [r2, r0]);
            r0 = 1;
            r0 = r2 - r0;
            r14 = r20[7];
            r4 = r14.jsxs;
            r10 = r20[3];
            r3 = r10.View;
            r2 = {style: null, children: null};
            r24 = r20[14];
            r6 = r24.timelineRow;
            r2.style = r6;
            r8 = r14.jsxs;
            r7 = r10.View;
            r6 = {style: null, children: null};
            r9 = r24.timelineRail;
            r6.style = r9;
            r17 = r14.jsx;
            r16 = r10.View;
            r9 = {style: null};
            r19 = r24.timelineDot;
            r18 = [];
            r18[0] = r19;
            r19 = {backgroundColor: null};
            r26 = r21[0];
            r21 = r26.accent;
            r19.backgroundColor = r21;
            r18[1] = r19;
            r9.style = r18;
            r16 = Reflect.apply(r17, r1, [r16, r9]);
            r9 = [];
            r9[0] = r16;
            r16 = null;
            if (r5 === r0) { block = 420; continue; }
            r19 = r14.jsx;
            r18 = r10.View;
            r17 = {style: null};
            r22 = r24.timelineLine;
            r21 = [];
            r21[0] = r22;
            r22 = {backgroundColor: null};
            r27 = r26.border;
            r22.backgroundColor = r27;
            r21[1] = r22;
            r17.style = r21;
            r16 = Reflect.apply(r19, r1, [r18, r17]);
          case 420:
            r9[1] = r16;
            r6.children = r9;
            r7 = Reflect.apply(r8, r1, [r7, r6]);
            r6 = [];
            r6[0] = r7;
            r9 = r14.jsxs;
            r8 = r10.View;
            r7 = {style: null, children: null};
            r16 = r24.timelineBody;
            r7.style = r16;
            r17 = r14.jsxs;
            r16 = r10.View;
            r10 = {style: null, children: null};
            r18 = r24.timelineHead;
            r10.style = r18;
            r19 = null;
            if (!r25) { block = 566; continue; }
            r22 = r14.jsx;
            r18 = r20[5];
            r21 = r18.default;
            r18 = {style: null, children: null};
            r28 = r24.listTitle;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r29 = r26.text;
            r28.color = r29;
            r27[1] = r28;
            r18.style = r27;
            r18.children = r25;
            r19 = Reflect.apply(r22, r1, [r21, r18]);
          case 566:
            r18 = [];
            r18[0] = r19;
            r19 = null;
            if (!r23) { block = 646; continue; }
            r22 = r14.jsx;
            r20 = r20[5];
            r21 = r20.default;
            r20 = {style: null, children: null};
            r25 = r24.timelineTime;
            r24 = [];
            r24[0] = r25;
            r25 = {color: null};
            r26 = r26.textMuted;
            r25.color = r26;
            r24[1] = r25;
            r20.style = r24;
            r20.children = r23;
            r19 = Reflect.apply(r22, r1, [r21, r20]);
          case 646:
            r18[1] = r19;
            r10.children = r18;
            r16 = Reflect.apply(r17, r1, [r16, r10]);
            r10 = [];
            r10[0] = r16;
            r11 = null;
            if (!r15) { block = 713; continue; }
            r14 = r14.jsx;
            r12 = r12[13];
            r12 = Reflect.apply(r13, r1, [r12]);
            r13 = r12.GenuiRichText;
            r12 = {content: null, size: 13};
            r12.content = r15;
            r11 = Reflect.apply(r14, r1, [r13, r12]);
          case 713:
            r10[1] = r11;
            r7.children = r10;
            r7 = Reflect.apply(r9, r1, [r8, r7]);
            r6[1] = r7;
            r2.children = r6;
            r2 = Reflect.apply(r4, r1, [r3, r2, r5]);
            return r2;
        }
      }
    }, env);
  }

  // F24773 · t2
  function make24773(env) {
    return H.capture(function t2() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_learnInitialState = value4.learnInitialState;
      const value5 = env[4];
      const value6 = env[6];
      return get_learnInitialState(value5, value6);
    }, env);
  }

  // F24774 · t3
  function make24774(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[8];
      r3 = r2.current;
      r4 = r1[4];
      if (!(r3 === r4)) {
        r2.current = r4;
        r2 = r1[7];
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[16];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.learnInitialState;
        r1 = r1[6];
        r1 = Reflect.apply(r3, r0, [r4, r1]);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24775 · t5
  function make24775(env) {
    return H.capture(function t5() {
      const value = env[7];
      const value2 = make32891(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F24776 · stepAt
  function make24776(env) {
    return H.capture(function stepAt(arg1) {
    }, env);
  }

  // F24777
  function make24777(env) {
    return H.capture(function fn24777(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = r4[9];
            if (typeof r5 === "function") { block = 25; continue; }
            r30 = "Trying to call a non-function";
            r5 = H.invalid(r30);
          case 25:
            r7 = arg2;
            r6 = r4[3];
            r5 = r6[r7];
            if (!r5) { block = 51; continue; }
            r5 = r6[r7];
            if (typeof r5 === "object") { block = 55; continue; }
          case 51:
            r5 = {};
            block = 59; continue;
          case 55:
            r5 = r6[r7];
          case 59:
            r6 = r4[2];
            r13 = env.p;
            r16 = r13[0];
            r15 = r13[1];
            r8 = r15[12];
            r1 = void 0;
            r8 = Reflect.apply(r16, r1, [r8]);
            r9 = r8.asString;
            r8 = r5.title;
            r8 = Reflect.apply(r9, r1, [r8]);
            r14 = null;
            if (!(r8 == r14)) { block = 110; continue; }
            r8 = "";
          case 110:
            r9 = Reflect.apply(r6, r1, [r8]);
            r8 = r15[12];
            r8 = Reflect.apply(r16, r1, [r8]);
            r8 = r8.asString;
            r5 = r5.desc;
            r5 = Reflect.apply(r8, r1, [r5]);
            if (!(r5 == r14)) { block = 148; continue; }
            r5 = "";
          case 148:
            r8 = Reflect.apply(r6, r1, [r5]);
            r5 = "";
            if (r8 === r5) { block = 177; continue; }
            r6 = {summary: null, desc: null};
            r6.summary = r9;
            r6.desc = r8;
            block = 190; continue;
          case 177:
            r8 = {summary: null};
            r8.summary = r9;
            r6 = r8;
          case 190:
            r20 = r6.summary;
            r22 = r6.desc;
            r6 = r4[10];
            r0 = 0;
            r2 = r6 >= r0;
            if (!r2) { block = 218; continue; }
            r2 = r7 < r6;
          case 218:
            r3 = r6 === r7;
            r9 = r4[0];
            if (r2) { block = 252; continue; }
            if (r3) { block = 242; continue; }
            r8 = r9.border;
            r12 = r9;
            block = 250; continue;
          case 242:
            r8 = r9.accent;
            r12 = r9;
          case 250:
            block = 261; continue;
          case 252:
            r8 = r9.success;
            r12 = r9;
          case 261:
            r2 = r4[5];
            r18 = r5;
            if (!r2) { block = 329; continue; }
            r6 = r15[16];
            r6 = Reflect.apply(r16, r1, [r6]);
            r6 = r6.learnReason;
            if (r22 === r5) { block = 306; continue; }
            r5 = {summary: null, desc: null};
            r5.summary = r20;
            r5.desc = r22;
            block = 319; continue;
          case 306:
            r9 = {summary: null};
            r9.summary = r20;
            r5 = r9;
          case 319:
            r4 = r4[1];
            r18 = Reflect.apply(r6, r1, [r5, r4]);
          case 329:
            r17 = r13[7];
            r6 = r17.jsxs;
            r9 = r13[3];
            r5 = r9.View;
            r4 = {style: null, children: null};
            r21 = r13[14];
            r10 = r21.stepRow;
            r4.style = r10;
            r11 = r17.jsx;
            r10 = r9.View;
            r23 = r21.stepIndex;
            r19 = [];
            r19[0] = r23;
            r23 = {borderColor: null, backgroundColor: null};
            r23.borderColor = r8;
            if (r3) { block = 410; continue; }
            r24 = r13[9];
            block = 415; continue;
          case 410:
            r24 = r12.accent;
          case 415:
            r8 = {style: null, children: null};
            r23.backgroundColor = r24;
            r19[1] = r23;
            r8.style = r19;
            r24 = r17.jsx;
            r13 = r13[5];
            r23 = r13.default;
            r19 = r21.stepIndexText;
            r25 = [];
            r25[0] = r19;
            if (r3) { block = 471; continue; }
            r27 = r12.textSecondary;
            block = 477; continue;
          case 471:
            r27 = r12.white;
          case 477:
            r19 = {style: null, children: null};
            r26 = {color: null};
            r26.color = r27;
            r25[1] = r26;
            r19.style = r25;
            r0 = 1;
            r25 = r7 + r0;
            r19.children = r25;
            r19 = Reflect.apply(r24, r1, [r23, r19]);
            r8.children = r19;
            r10 = Reflect.apply(r11, r1, [r10, r8]);
            r8 = [];
            r8[0] = r10;
            r11 = r17.jsxs;
            r10 = r9.View;
            r9 = {style: null, children: null};
            r19 = r21.listBody;
            r9.style = r19;
            r19 = r17.jsx;
            r13 = r13.default;
            r23 = r21.listTitle;
            r21 = [];
            r21[0] = r23;
            if (r3) { block = 596; continue; }
            r24 = r12.textSecondary;
            block = 601; continue;
          case 596:
            r24 = r12.text;
          case 601:
            r12 = {style: null, children: null};
            r23 = {color: null};
            r23.color = r24;
            r21[1] = r23;
            r12.style = r21;
            r12.children = r20;
            r13 = Reflect.apply(r19, r1, [r13, r12]);
            r12 = [];
            r12[0] = r13;
            if (r2) { block = 693; continue; }
            r13 = null;
            if (!r22) { block = 691; continue; }
            r21 = r17.jsx;
            r19 = r15[13];
            r19 = Reflect.apply(r16, r1, [r19]);
            r20 = r19.GenuiRichText;
            r19 = {content: null, size: 13};
            r19.content = r22;
            r13 = Reflect.apply(r21, r1, [r20, r19]);
          case 691:
            block = 741; continue;
          case 693:
            r14 = null;
            if (!r18) { block = 738; continue; }
            r17 = r17.jsx;
            r15 = r15[13];
            r15 = Reflect.apply(r16, r1, [r15]);
            r16 = r15.GenuiRichText;
            r15 = {content: null, size: 13};
            r15.content = r18;
            r14 = Reflect.apply(r17, r1, [r16, r15]);
          case 738:
            r13 = r14;
          case 741:
            r12[1] = r13;
            r9.children = r12;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r8[1] = r9;
            r4.children = r8;
            r4 = Reflect.apply(r6, r1, [r5, r4, r7]);
            return r4;
        }
      }
    }, env);
  }

  // F24778 · _t17
  function make24778(env) {
    return H.capture(function _t17(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 14; continue; }
            if (typeof r4 === "object") { block = 16; continue; }
          case 14:
            r4 = {};
          case 16:
            r3 = env.p;
            r7 = r3[0];
            r5 = r3[1];
            r6 = r5[12];
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6]);
            r8 = r6.asString;
            r6 = r4.path;
            r12 = Reflect.apply(r8, r2, [r6]);
            r9 = null;
            if (!(r12 == r9)) { block = 63; continue; }
            r12 = "";
          case 63:
            r6 = r5[12];
            r6 = Reflect.apply(r7, r2, [r6]);
            r8 = r6.asString;
            r6 = r4.oldText;
            r6 = Reflect.apply(r8, r2, [r6]);
            if (!(r6 == r9)) { block = 96; continue; }
            r6 = "";
          case 96:
            r5 = r5[12];
            r5 = Reflect.apply(r7, r2, [r5]);
            r5 = r5.asString;
            r4 = r4.newText;
            r5 = Reflect.apply(r5, r2, [r4]);
            if (!(r5 == r9)) { block = 129; continue; }
            r5 = "";
          case 129:
            r8 = env;
            r4 = r3[11];
            r10 = Reflect.apply(r4, r2, [r6, r5]);
            r7 = r3[7];
            r6 = r7.jsxs;
            r4 = r3[3];
            r5 = r4.View;
            r4 = {style: null, children: null};
            r13 = r3[14];
            r14 = r13.diffBlock;
            r11 = [];
            r11[0] = r14;
            r14 = {borderColor: null};
            r15 = r8[0];
            r16 = r15.border;
            r14.borderColor = r16;
            r11[1] = r14;
            r4.style = r11;
            r9 = null;
            if (!r12) { block = 287; continue; }
            r11 = r7.jsx;
            r3 = r3[5];
            r7 = r3.default;
            r3 = {style: null, numberOfLines: 1, children: null};
            r14 = r13.diffPath;
            r13 = [];
            r13[0] = r14;
            r14 = {color: null};
            r15 = r15.textSecondary;
            r14.color = r15;
            r13[1] = r14;
            r3.style = r13;
            r3.children = r12;
            r9 = Reflect.apply(r11, r2, [r7, r3]);
          case 287:
            r3 = arg2;
            r7 = [];
            r7[0] = r9;
            r9 = r10.slice;
            r0 = 120;
            r1 = 0;
            r10 = Reflect.apply(r9, r10, [r1, r0]);
            r9 = r10.map;
            r8 = make32892(r8);
            r8 = Reflect.apply(r9, r10, [r8]);
            r7[1] = r8;
            r4.children = r7;
            r3 = Reflect.apply(r6, r2, [r5, r4, r3]);
            return r3;
        }
      }
    }, env);
  }

  // F24779 · _t18
  function make24779(env) {
    return H.capture(function _t18(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[1];
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[12];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r4 = r2.asString;
      r2 = arg1;
      r2 = Reflect.apply(r4, r0, [r2]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = "";
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F24780
  function make24780(env) {
    return H.capture(function fn24780(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r8 = env;
      r7 = arg2;
      r9 = env.p;
      r11 = r9[7];
      r6 = r11.jsxs;
      r4 = r9[3];
      r5 = r4.View;
      r4 = {style: null, children: null};
      r13 = r9[14];
      r10 = r13.breadcrumbItem;
      r4.style = r10;
      r14 = r11.jsx;
      r10 = r9[5];
      r12 = r10.default;
      r9 = r13.breadcrumbText;
      r17 = [];
      r17[0] = r9;
      r9 = r8[2];
      r15 = r9.length;
      r0 = 1;
      r1 = r15 - r0;
      if (!(r7 === r1)) {
        r15 = r8[0];
        r19 = r15.textMuted;
      } else {
        r16 = r8[0];
        r19 = r16.text;
        r15 = r16;
      }
      r16 = arg1;
      r8 = {style: null, numberOfLines: 1, children: null};
      r18 = {color: null};
      r18.color = r19;
      r17[1] = r18;
      r8.style = r17;
      r8.children = r16;
      r2 = void 0;
      r12 = Reflect.apply(r14, r2, [r12, r8]);
      r8 = [];
      r8[0] = r12;
      r9 = r9.length;
      r0 = r9 - r0;
      r3 = r7 < r0;
      r9 = null;
      if (r3) {
        r12 = r11.jsx;
        r11 = r10.default;
        r10 = {style: null, children: "/"};
        r14 = r13.breadcrumbSep;
        r13 = [];
        r13[0] = r14;
        r14 = {color: null};
        r15 = r15.textMuted;
        r14.color = r15;
        r13[1] = r14;
        r10.style = r13;
        r9 = Reflect.apply(r12, r2, [r11, r10]);
      }
      r8[1] = r9;
      r4.children = r8;
      r4 = Reflect.apply(r6, r2, [r5, r4, r7]);
      return r4;
    }, env);
  }

  // F24781 · t4
  function make24781(env) {
    return H.capture(function t4(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r11 = arg1;
      r3 = env.p;
      r10 = r3[7];
      r6 = r10.jsxs;
      r4 = r3[3];
      r5 = r4.View;
      r4 = {style: null, children: null};
      r8 = r3[14];
      r9 = r8.fileTreeRow;
      r7 = [];
      r7[0] = r9;
      r9 = {paddingLeft: null};
      r12 = r11.depth;
      r0 = 14;
      r1 = r12 * r0;
      r0 = 10;
      r0 = r0 + r1;
      r9.paddingLeft = r0;
      r7[1] = r9;
      r4.style = r7;
      r13 = r10.jsx;
      r9 = r3[5];
      r12 = r9.default;
      r7 = {style: null, children: null};
      r3 = r8.fileTreeIcon;
      r14 = [];
      r14[0] = r3;
      r15 = {color: null};
      r3 = env;
      r3 = r3[0];
      r16 = r3.textMuted;
      r15.color = r16;
      r14[1] = r15;
      r7.style = r14;
      r15 = r11.dir;
      r14 = "·";
      if (r15) {
        r14 = "▸";
      }
      r7.children = r14;
      r2 = void 0;
      r12 = Reflect.apply(r13, r2, [r12, r7]);
      r7 = [];
      r7[0] = r12;
      r10 = r10.jsx;
      r9 = r9.default;
      r8 = r8.fileTreeName;
      r12 = [];
      r12[0] = r8;
      r8 = r11.dir;
      if (!(r8)) {
        r14 = r3.textSecondary;
      } else {
        r14 = r3.text;
      }
      r3 = arg2;
      r8 = {style: null, numberOfLines: 1, children: null};
      r13 = {color: null};
      r13.color = r14;
      r12[1] = r13;
      r8.style = r12;
      r11 = r11.name;
      r8.children = r11;
      r8 = Reflect.apply(r10, r2, [r9, r8]);
      r7[1] = r8;
      r4.children = r7;
      r3 = Reflect.apply(r6, r2, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F24782 · t3
  function make24782(env) {
    return H.capture(function t3(arg1) {
      const value = env[3];
      const get_report = value.report;
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      const value2 = Reflect.apply(get_round, global_Math, [get_width]);
      Reflect.apply(get_report, value, [value2]);
      return void 0;
    }, env);
  }

  // F24783 · t6
  function make24783(env) {
    return H.capture(function t6(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            if (!r7) { block = 14; continue; }
            if (typeof r7 === "object") { block = 16; continue; }
          case 14:
            r7 = {};
          case 16:
            r6 = env;
            r10 = env.p;
            r13 = r10[0];
            r8 = r10[1];
            r5 = r8[12];
            r2 = void 0;
            r5 = Reflect.apply(r13, r2, [r5]);
            r9 = r5.asArray;
            r5 = r7.cells;
            r11 = Reflect.apply(r9, r2, [r5]);
            r9 = globalThis;
            r14 = H.globalValue("Math");
            r12 = r14.max;
            r5 = r6[2];
            r3 = null;
            if (!(r5 == r3)) { block = 106; continue; }
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r9 = r11.length;
            r0 = 1;
            r5 = Reflect.apply(r15, r16, [r0, r9]);
          case 106:
            r9 = H.scope(env);
            r0 = 1;
            r5 = Reflect.apply(r12, r14, [r0, r5]);
            r12 = r8[12];
            r12 = Reflect.apply(r13, r2, [r12]);
            r14 = r12.asString;
            r12 = r7.variant;
            r12 = Reflect.apply(r14, r2, [r12]);
            r9[0] = r12;
            r12 = r8[17];
            r12 = Reflect.apply(r13, r2, [r12]);
            r12 = r12.accentBorder;
            r8 = r8[12];
            r8 = Reflect.apply(r13, r2, [r8]);
            r8 = r8.asString;
            r7 = r7.color;
            r8 = Reflect.apply(r8, r2, [r7]);
            r7 = r6[0];
            r7 = Reflect.apply(r12, r2, [r8, r7]);
            r9[1] = r7;
            r6 = r6[4];
            r1 = 0;
            r4 = r6 > r1;
            r3 = void 0;
            if (!r4) { block = 235; continue; }
            r4 = r10[8];
            r0 = r5 - r0;
            r0 = r4 * r0;
            r0 = r6 - r0;
            r3 = r0 / r5;
          case 235:
            r8 = arg2;
            r9[2] = r3;
            r5 = r10[7];
            r7 = r5.jsx;
            r5 = r10[3];
            r6 = r5.View;
            r5 = {style: null, children: null};
            r10 = r10[14];
            r10 = r10.blockRow;
            r5.style = r10;
            r10 = r11.slice;
            r0 = 40;
            r11 = Reflect.apply(r10, r11, [r1, r0]);
            r10 = r11.map;
            r9 = make32893(r9);
            r9 = Reflect.apply(r10, r11, [r9]);
            r5.children = r9;
            r5 = Reflect.apply(r7, r2, [r6, r5, r8]);
            return r5;
        }
      }
    }, env);
  }

  // F32891
  function make32891(env) {
    return H.capture(function fn32891(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_learnAdvance = value4.learnAdvance;
      const value5 = env[6];
      return get_learnAdvance(arg1, value5);
    }, env);
  }

  // F32892
  function make32892(env) {
    return H.capture(function fn32892(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = arg1;
      r1 = env.p;
      r2 = r1[7];
      r4 = r2.jsxs;
      r2 = r1[5];
      r3 = r2.default;
      r1 = r1[14];
      r2 = r1.diffLine;
      r1 = [];
      r1[0] = r2;
      r7 = {color: null, backgroundColor: null};
      r2 = env;
      r2 = r2[0];
      r5 = r2.text;
      r7.color = r5;
      r8 = r6.kind;
      r5 = "add";
      if (!(r8 === r5)) {
        r10 = r6.kind;
        r8 = "transparent";
        r9 = "del";
        if (!(!(r10 === r9))) {
          r8 = r2.errorBg;
        }
      } else {
        r8 = r2.successBannerBg;
      }
      r2 = {selectable: true, style: null, children: null};
      r7.backgroundColor = r8;
      r1[1] = r7;
      r2.style = r1;
      r1 = r6.kind;
      r7 = "+ ";
      if (!(r1 === r5)) {
        r8 = r6.kind;
        r1 = "  ";
        r5 = "del";
        if (!(!(r8 === r5))) {
          r1 = "- ";
        }
        r7 = r1;
      }
      r1 = arg2;
      r5 = [];
      r5[0] = r7;
      r6 = r6.text;
      r5[1] = r6;
      r2.children = r5;
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F32893
  function make32893(env) {
    return H.capture(function fn32893(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r8 = null;
            r10 = null;
            if (!r4) { block = 23; continue; }
            r10 = null;
            if (!(typeof r4 === "object")) { block = 23; continue; }
            r10 = r4;
          case 23:
            r3 = env.p;
            r5 = r3[1];
            r7 = env.p.p;
            r9 = r7[0];
            r6 = r7[1];
            r6 = r6[12];
            r1 = void 0;
            r6 = Reflect.apply(r9, r1, [r6]);
            r9 = r6.asString;
            if (r10) { block = 75; continue; }
            r4 = Reflect.apply(r9, r1, [r4]);
            if (!(r4 == r8)) { block = 73; continue; }
            r4 = "";
          case 73:
            block = 96; continue;
          case 75:
            r6 = r10.text;
            r6 = Reflect.apply(r9, r1, [r6]);
            if (!(r6 == r8)) { block = 93; continue; }
            r6 = "";
          case 93:
            r4 = r6;
          case 96:
            r16 = Reflect.apply(r5, r1, [r4]);
            r11 = void 0;
            if (!r10) { block = 152; continue; }
            r6 = r7[0];
            r4 = r7[1];
            r4 = r4[12];
            r4 = Reflect.apply(r6, r1, [r4]);
            r6 = r4.asString;
            r4 = r10.sub;
            r4 = Reflect.apply(r6, r1, [r4]);
            if (!(r4 == r8)) { block = 147; continue; }
            r4 = "";
          case 147:
            r11 = Reflect.apply(r5, r1, [r4]);
          case 152:
            r4 = void 0;
            if (!r10) { block = 319; continue; }
            r6 = r7[0];
            r5 = r7[1];
            r5 = r5[12];
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.asString;
            r5 = r10.tone;
            r6 = Reflect.apply(r6, r1, [r5]);
            r2 = r6 == r8;
            r12 = void 0;
            if (r2) { block = 210; continue; }
            r5 = r6.toLowerCase;
            r12 = Reflect.apply(r5, r6, []);
          case 210:
            r6 = r3[0];
            r5 = "danger";
            if (r5 === r12) { block = 310; continue; }
            r5 = "error";
            if (r5 === r12) { block = 310; continue; }
            r5 = "success";
            if (r5 === r12) { block = 302; continue; }
            r5 = "warning";
            if (r5 === r12) { block = 294; continue; }
            r5 = "warn";
            if (r5 === r12) { block = 294; continue; }
            r5 = "info";
            if (r5 === r12) { block = 287; continue; }
            r5 = "accent";
            if (r5 === r12) { block = 287; continue; }
            r9 = "muted";
            r5 = void 0;
            if (!(r9 === r12)) { block = 316; continue; }
            r5 = r6.textMuted;
            block = 316; continue;
          case 287:
            r5 = r6.accent;
            block = 316; continue;
          case 294:
            r5 = r6.warn;
            block = 316; continue;
          case 302:
            r5 = r6.success;
            block = 316; continue;
          case 310:
            r5 = r6.danger;
          case 316:
            r4 = r5;
          case 319:
            r6 = r7[0];
            r5 = r7[1];
            r5 = r5[17];
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.accentBorder;
            r9 = r7[0];
            r5 = r7[1];
            r5 = r5[12];
            r5 = Reflect.apply(r9, r1, [r5]);
            r9 = r5.asString;
            r2 = r10 == r8;
            r5 = void 0;
            if (r2) { block = 378; continue; }
            r5 = r10.color;
          case 378:
            r5 = Reflect.apply(r9, r1, [r5]);
            r3 = r3[0];
            r13 = Reflect.apply(r6, r1, [r5, r3]);
            if (!(r13 == r8)) { block = 400; continue; }
            r13 = r4;
          case 400:
            r4 = env;
            if (!(r13 == r8)) { block = 411; continue; }
            r13 = r4[1];
          case 411:
            r10 = r7[7];
            r6 = r10.jsxs;
            r5 = r7[3];
            r5 = r5.View;
            r12 = r7[14];
            r14 = r12.blockCell;
            r9 = [];
            r9[0] = r14;
            r2 = r4[2];
            if (r2) { block = 462; continue; }
            r14 = r12.blockCellFlexible;
            block = 468; continue;
          case 462:
            r14 = r12.blockCellFixed;
          case 468:
            r9[1] = r14;
            r15 = r4[0];
            r4 = "outline";
            if (r15 === r4) { block = 489; continue; }
            r4 = null;
            if (r13) { block = 495; continue; }
          case 489:
            r4 = r12.blockCellOutlined;
          case 495:
            r9[2] = r4;
            if (!(r2 == r8)) { block = 505; continue; }
            r2 = 0;
          case 505:
            r14 = {width: null, backgroundColor: null, borderColor: null};
            r14.width = r2;
            r4 = "plain";
            if (r15 === r4) { block = 542; continue; }
            r15 = r13;
            if (!(r15 == r8)) { block = 540; continue; }
            r15 = r3.innerBlockBg;
          case 540:
            block = 546; continue;
          case 542:
            r15 = r7[9];
          case 546:
            r4 = {style: null, children: null};
            r14.backgroundColor = r15;
            r15 = r3.border;
            r14.borderColor = r15;
            r9[3] = r14;
            r4.style = r9;
            r15 = r10.jsx;
            r9 = r7[5];
            r14 = r9.default;
            r7 = r12.blockCellText;
            r17 = [];
            r17[0] = r7;
            if (r13) { block = 611; continue; }
            r19 = r3.text;
            block = 617; continue;
          case 611:
            r19 = r3.white;
          case 617:
            r7 = {style: null, children: null};
            r18 = {color: null};
            r18.color = r19;
            r17[1] = r18;
            r7.style = r17;
            r7.children = r16;
            r14 = Reflect.apply(r15, r1, [r14, r7]);
            r7 = [];
            r7[0] = r14;
            r8 = null;
            if (!r11) { block = 738; continue; }
            r10 = r10.jsx;
            r9 = r9.default;
            r14 = r12.blockCellSub;
            r12 = [];
            r12[0] = r14;
            if (r13) { block = 698; continue; }
            r14 = r3.textMuted;
            block = 704; continue;
          case 698:
            r14 = r3.white;
          case 704:
            r3 = {style: null, children: null};
            r13 = {color: null};
            r13.color = r14;
            r12[1] = r13;
            r3.style = r12;
            r3.children = r11;
            r8 = Reflect.apply(r10, r1, [r9, r3]);
          case 738:
            r3 = arg2;
            r7[1] = r8;
            r4.children = r7;
            r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
            return r3;
        }
      }
    }, env);
  }

  return make2001(void 0);
};
