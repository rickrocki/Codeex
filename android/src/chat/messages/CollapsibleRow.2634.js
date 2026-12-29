// Metro 2634 · CollapsibleRow
module.exports = function(H) {
  // F2635
  function make2635(env) {
    return H.capture(function module2634(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_CollapsibleRow = make17739(scope);
      scope[11] = fn_CollapsibleRow;
      scope[12] = make17740(void 0);
      scope[13] = make17742(void 0);
      scope[14] = make17744(scope);
      scope[15] = make17745(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CollapsibleRow = fn_CollapsibleRow;
      exports.CommandRow = make17748(scope);
      exports.CompactionRow = make17741(scope);
      exports.MaxTokensRow = make17747(scope);
      exports.PhaseRow = make17749(scope);
      exports.RetryRow = make17743(scope);
      exports.TurnErrorRow = make17746(scope);
      exports.WakeRow = make17750(scope);
      exports.refChipSpans = make17738(scope);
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
      const value15 = dependencies[4];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[4];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[9];
      const imported14 = metroRequire(value21);
      scope[9] = imported14;
      const value22 = {compaction: "misc.structural.compaction", compactionRunning: "misc.structural.compactionRunning", compactionFailed: "misc.structural.compactionFailed", compactionExpand: "misc.structural.compactionExpand", compactionUnavailable: "misc.structural.compactionUnavailable", compactionTurns: "misc.structural.compactionTurns", compactionJump: "misc.structural.compactionJump", retryWaiting: "misc.structural.retry.waiting", retryStarted: "misc.structural.retry.started", retryCancelled: "misc.structural.retry.cancelled", retryDelay: "misc.structural.retry.delay", retryFailure: "misc.structural.retry.failure", maxTokens: "misc.structural.maxTokens", maxTokensHint: "misc.structural.maxTokensHint", commandRunning: "misc.structural.command.running", commandDone: "misc.structural.command.done", commandFailed: "misc.structural.command.failed", commandFallback: "misc.structural.command.fallback"};
      scope[10] = value22;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value23 = {rowWrap: null, foldRow: null, row: null, rowPressed: null, leading: null, timeText: null, wakeBody: null, tagTitle: null, chevron: null, body: null, bodyText: null, retryTitle: null, retryDetails: null, retryDetailRow: null, retryDetail: null, retryDetailLabel: null, statusRow: null, statusDotSlot: null, statusDot: null, statusCopy: null, statusLine: null, statusTitle: null, statusMessage: null, statusRaw: null, statusCode: null, statusContinue: null, statusContinuePressed: null, statusContinueText: null, rowTitle: null, rowDot: null, rowSummary: null, compactionSummary: null, compactionFlip: null, compactionOccupancy: null, compactionOccupancyText: null, commandBody: null, compactionJump: null, refChip: null};
      const value24 = {marginBottom: 16};
      value23.rowWrap = value24;
      const value25 = {marginBottom: 0};
      value23.foldRow = value25;
      const value26 = {flexDirection: "row", alignItems: "center", gap: 8, minHeight: 32, paddingHorizontal: 2, paddingVertical: 2};
      value23.row = value26;
      const value27 = {borderRadius: 6};
      value23.rowPressed = value27;
      const value28 = {width: 16, alignItems: "center", justifyContent: "center"};
      value23.leading = value28;
      const value29 = {fontSize: 12, lineHeight: 20};
      value23.timeText = value29;
      const value30 = {fontSize: 12, lineHeight: 20};
      value23.wakeBody = value30;
      const value31 = {flex: 1, minWidth: 0, fontSize: 14, lineHeight: 24};
      value23.tagTitle = value31;
      const value32 = {width: 14, height: 14, marginLeft: "auto"};
      value23.chevron = value32;
      const value33 = {paddingLeft: 24, paddingBottom: 4};
      value23.body = value33;
      const value34 = {fontSize: 15, lineHeight: 24};
      value23.bodyText = value34;
      const value35 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 20};
      value23.retryTitle = value35;
      const value36 = {gap: 2, marginTop: 3, paddingLeft: 14, paddingBottom: 4};
      value23.retryDetails = value36;
      const value37 = {flexDirection: "row", alignItems: "baseline", gap: 2};
      value23.retryDetailRow = value37;
      const value38 = {fontSize: 12, lineHeight: 18};
      value23.retryDetail = value38;
      const value39 = {fontWeight: "600"};
      value23.retryDetailLabel = value39;
      const value40 = {flexDirection: "row", alignItems: "flex-start", gap: 8, paddingVertical: 2, marginBottom: 16};
      value23.statusRow = value40;
      const value41 = {width: 10, height: 20, alignItems: "center", justifyContent: "center"};
      value23.statusDotSlot = value41;
      const value42 = {width: 6, height: 6, borderRadius: 3};
      value23.statusDot = value42;
      const value43 = {flex: 1, minWidth: 0};
      value23.statusCopy = value43;
      const value44 = {flexDirection: "row", flexWrap: "wrap", alignItems: "baseline"};
      value23.statusLine = value44;
      const value45 = {marginRight: 6, fontSize: 13, lineHeight: 20, fontWeight: "600"};
      value23.statusTitle = value45;
      const value46 = {flexShrink: 1, fontSize: 13, lineHeight: 20};
      value23.statusMessage = value46;
      const value47 = {marginTop: 2, fontSize: 11, lineHeight: 16};
      value23.statusRaw = value47;
      const value48 = {fontSize: 11, lineHeight: 16, fontFamily: null, marginTop: 2};
      const value49 = dependencies[22];
      const imported15 = metroRequire(value49);
      const get_monoFamilyFor = imported15.monoFamilyFor;
      const value50 = get_monoFamilyFor("android", "monospace");
      value48.fontFamily = value50;
      value23.statusCode = value48;
      const value51 = {alignSelf: "flex-start", paddingHorizontal: 1, paddingVertical: 0, marginTop: 2};
      value23.statusContinue = value51;
      const value52 = {opacity: 0.7};
      value23.statusContinuePressed = value52;
      const value53 = {fontSize: 13, lineHeight: 20, fontWeight: "600"};
      value23.statusContinueText = value53;
      const value54 = {fontSize: 15, lineHeight: 24, flexGrow: 0, flexShrink: 0, flexBasis: "auto"};
      value23.rowTitle = value54;
      const value55 = {width: 2, height: 2, borderRadius: 1};
      value23.rowDot = value55;
      const value56 = {flex: 1, minWidth: 0, fontSize: 15, lineHeight: 24};
      value23.rowSummary = value56;
      const value57 = {flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center"};
      value23.compactionSummary = value57;
      const value58 = {flexDirection: "row", alignItems: "center", gap: 5, minWidth: 0};
      value23.compactionFlip = value58;
      const value59 = {flexDirection: "row", alignItems: "center", gap: 3, flexShrink: 0, marginLeft: 6};
      value23.compactionOccupancy = value59;
      const value60 = {fontSize: 11, lineHeight: 16, fontVariant: null};
      const value61 = ["tabular-nums"];
      value60.fontVariant = value61;
      value23.compactionOccupancyText = value60;
      const value62 = {fontSize: 12, lineHeight: 20, fontFamily: null};
      const value63 = dependencies[22];
      const imported16 = metroRequire(value63);
      const get_monoFamilyFor2 = imported16.monoFamilyFor;
      const value64 = get_monoFamilyFor2("android", "monospace");
      value62.fontFamily = value64;
      value23.commandBody = value62;
      const value65 = {marginTop: 6, fontSize: 12, lineHeight: 20};
      value23.compactionJump = value65;
      const value66 = {backgroundColor: null, borderRadius: 6, paddingHorizontal: 8, marginHorizontal: 2, fontSize: 11, lineHeight: 18, flexShrink: 1};
      const value67 = dependencies[23];
      const imported17 = metroRequire(value67);
      const get_ink = imported17.ink;
      const get_refChipBg = get_ink.refChipBg;
      value66.backgroundColor = get_refChipBg;
      value23.refChip = value66;
      const value68 = Reflect.apply(get_create, get_StyleSheet, [value23]);
      scope[16] = value68;
      return void 0;
    }, env);
  }

  // F17738 · refChipSpans
  function make17738(env) {
    return H.capture(function refChipSpans(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r8 = arg1;
            r13 = arg2;
            r12 = new RegExp("(^|\\s)([/@][\\w-]+)(?=\\s|$)", "g");
            r7 = [];
            r9 = r12.exec;
            r9 = Reflect.apply(r9, r12, [r8]);
            r3 = 0;
            r5 = null;
            r2 = 1;
            r6 = void 0;
            r0 = 0;
            r10 = 0;
            r11 = 0;
            if (r9 === r5) { block = 234; continue; }
          case 59:
            r16 = r9.index;
            r15 = r9[1];
            r15 = r15.length;
            r16 = r16 + r15;
            r15 = r9[2];
            r1 = r0;
            r19 = r10;
            if (!(r16 > r19)) { block = 112; continue; }
            r18 = r7.push;
            r17 = r8.slice;
            r17 = Reflect.apply(r17, r8, [r19, r16]);
            r17 = Reflect.apply(r18, r7, [r17]);
          case 112:
            r18 = r7.push;
            r17 = r14[9];
            r20 = r17.jsx;
            r17 = r14[8];
            r19 = r17.default;
            r17 = r14[16];
            r17 = r17.refChip;
            r21 = [];
            r21[0] = r17;
            r22 = null;
            if (!r13) { block = 171; continue; }
            r17 = {color: null};
            r17.color = r13;
            r22 = r17;
          case 171:
            r17 = {style: null, children: null};
            r21[1] = r22;
            r17.style = r21;
            r17.children = r15;
            r0 = r1 + r2;
            r17 = Reflect.apply(r20, r6, [r19, r17, r1]);
            r17 = Reflect.apply(r18, r7, [r17]);
            r15 = r15.length;
            r10 = r16 + r15;
            r15 = r12.exec;
            r9 = Reflect.apply(r15, r12, [r8]);
            r11 = r10;
            if (!(r9 === r5)) { block = 59; continue; }
          case 234:
            r9 = r7.length;
            if (r9 === r3) { block = 274; continue; }
            r9 = r8.length;
            if (!(r11 < r9)) { block = 272; continue; }
            r10 = r7.push;
            r9 = r8.slice;
            r9 = Reflect.apply(r9, r8, [r11]);
            r9 = Reflect.apply(r10, r7, [r9]);
          case 272:
            return r7;
          case 274:
            r7 = [];
            r7[0] = r8;
            return r7;
        }
      }
    }, env);
  }

  // F17739 · CollapsibleRow
  function make17739(env) {
    return H.capture(function CollapsibleRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r14 = arg1;
            r16 = r9[0];
            r8 = r9[1];
            r10 = r8[10];
            r2 = void 0;
            r10 = Reflect.apply(r16, r2, [r10]);
            r10 = r10.c;
            r0 = 44;
            r10 = Reflect.apply(r10, r2, [r0]);
            r30 = r14.glyph;
            r27 = r14.title;
            r20 = r14.titleStyle;
            r28 = r14.titleColor;
            r25 = r14.middle;
            r18 = r14.bodyStyle;
            r11 = r14.wrapStyle;
            r15 = r14.disclosure;
            r13 = r14.expandable;
            r12 = r14.defaultExpanded;
            r19 = r14.children;
            r26 = "trailing";
            r14 = r26;
            if (r15 === r2) { block = 116; continue; }
            r14 = r15;
          case 116:
            r21 = true;
            if (r13 === r2) { block = 125; continue; }
            r21 = r13;
          case 125:
            r22 = H.scope(env);
            r22[0] = r21;
            r5 = false;
            r13 = false;
            if (r12 === r2) { block = 143; continue; }
            r13 = r12;
          case 143:
            r12 = r9[2];
            r12 = r12.useState;
            r13 = Reflect.apply(r12, r2, [r13]);
            r17 = r13;
            r12 = H.begin(r17);
            r13 = r17;
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r13 = r12;
            r3 = r13 === r2;
            r13 = void 0;
            if (r3) { block = 185; continue; }
            r13 = r15;
          case 185:
            r15 = void 0;
            if (r3) { block = 215; continue; }
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r23 = r12;
            r4 = r23 === r2;
            r15 = void 0;
            r3 = r4;
            if (r4) { block = 215; continue; }
            r15 = r17;
            r3 = r4;
          case 215:
            r22[1] = r15;
            if (r3) { block = 225; continue; }
            H.close(r12, false);
          case 225:
            r12 = r8[11];
            r12 = Reflect.apply(r16, r2, [r12]);
            r12 = r12.useTheme;
            r12 = Reflect.apply(r12, r2, []);
            r17 = r12.colors;
            r22[2] = r17;
            r12 = r8[12];
            r12 = Reflect.apply(r16, r2, [r12]);
            r12 = r12.useReduceMotionPreference;
            r12 = Reflect.apply(r12, r2, []);
            r15 = r21;
            if (!r15) { block = 280; continue; }
            r15 = r13;
          case 280:
            r1 = 90;
            if (!r15) { block = 292; continue; }
            r1 = -90;
          case 292:
            r13 = "leading";
            r7 = r14 === r13;
            r29 = void 0;
            if (r7) { block = 315; continue; }
            r13 = r9[16];
            r29 = r13.chevron;
          case 315:
            r3 = null;
            r23 = r28;
            if (!(r28 == r3)) { block = 329; continue; }
            r23 = r17.textSecondary;
          case 329:
            r13 = r10[0];
            if (!(r13 === r23)) { block = 343; continue; }
            r24 = r10[1];
            block = 403; continue;
          case 343:
            r13 = r9[9];
            r32 = r13.jsx;
            r13 = r8[13];
            r13 = Reflect.apply(r16, r2, [r13]);
            r31 = r13.IconChevronRightOutline14;
            r13 = {size: 14, color: null};
            r13.color = r23;
            r13 = Reflect.apply(r32, r2, [r31, r13]);
            r0 = 0;
            r10[r0] = r23;
            r0 = 1;
            r10[r0] = r13;
            r24 = r13;
          case 403:
            r13 = r10[2];
            if (!(r13 === r1)) { block = 433; continue; }
            r13 = r10[3];
            if (!(r13 === r29)) { block = 433; continue; }
            r13 = r10[4];
            if (!(r13 === r24)) { block = 433; continue; }
            r13 = r10[5];
            block = 516; continue;
          case 433:
            r23 = r9[9];
            r32 = r23.jsx;
            r23 = r8[14];
            r23 = Reflect.apply(r16, r2, [r23]);
            r31 = r23.SpringRotate;
            r23 = {degrees: null, style: null, children: null};
            r23.degrees = r1;
            r23.style = r29;
            r23.children = r24;
            r23 = Reflect.apply(r32, r2, [r31, r23]);
            r0 = 2;
            r10[r0] = r1;
            r0 = 3;
            r10[r0] = r29;
            r0 = 4;
            r10[r0] = r24;
            r0 = 5;
            r10[r0] = r23;
            r13 = r23;
          case 516:
            if (!(r11 == r3)) { block = 530; continue; }
            r23 = r9[16];
            r11 = r23.rowWrap;
          case 530:
            r23 = r10[6];
            if (!(r23 === r17)) { block = 544; continue; }
            r24 = r10[7];
            block = 566; continue;
          case 544:
            r23 = make28186(r22);
            r0 = 6;
            r10[r0] = r17;
            r0 = 7;
            r10[r0] = r23;
            r24 = r23;
          case 566:
            r23 = r10[8];
            if (!(r23 === r21)) { block = 580; continue; }
            r23 = r10[9];
            block = 602; continue;
          case 580:
            r22 = make28187(r22);
            r0 = 8;
            r10[r0] = r21;
            r0 = 9;
            r10[r0] = r22;
            r23 = r22;
          case 602:
            r4 = !r21;
            r21 = r10[10];
            if (!(r21 === r15)) { block = 619; continue; }
            r22 = r10[11];
            block = 646; continue;
          case 619:
            r21 = {expanded: null};
            r21.expanded = r15;
            r0 = 10;
            r10[r0] = r15;
            r0 = 11;
            r10[r0] = r21;
            r22 = r21;
          case 646:
            r21 = r10[12];
            if (!(r21 === r13)) { block = 676; continue; }
            r21 = r10[13];
            if (!(r21 === r30)) { block = 676; continue; }
            r21 = r10[14];
            if (!(r21 === r7)) { block = 676; continue; }
            r21 = r10[15];
            block = 776; continue;
          case 676:
            if (r7) { block = 688; continue; }
            r6 = r30 != r3;
            r29 = null;
            if (!r6) { block = 745; continue; }
          case 688:
            r31 = r9[9];
            r33 = r31.jsx;
            r31 = r9[3];
            r32 = r31.View;
            r31 = {style: null, children: null};
            r34 = r9[16];
            r34 = r34.leading;
            r31.style = r34;
            r34 = r30;
            if (!r7) { block = 735; continue; }
            r34 = r13;
          case 735:
            r31.children = r34;
            r29 = Reflect.apply(r33, r2, [r32, r31]);
          case 745:
            r0 = 12;
            r10[r0] = r13;
            r0 = 13;
            r10[r0] = r30;
            r0 = 14;
            r10[r0] = r7;
            r0 = 15;
            r10[r0] = r29;
            r21 = r29;
          case 776:
            if (!(r28 == r3)) { block = 785; continue; }
            r28 = r17.textSecondary;
          case 785:
            r17 = r10[16];
            if (!(r17 === r28)) { block = 799; continue; }
            r29 = r10[17];
            block = 826; continue;
          case 799:
            r17 = {color: null};
            r17.color = r28;
            r0 = 16;
            r10[r0] = r28;
            r0 = 17;
            r10[r0] = r17;
            r29 = r17;
          case 826:
            r17 = r10[18];
            if (!(r17 === r29)) { block = 848; continue; }
            r17 = r10[19];
            if (!(r17 === r20)) { block = 848; continue; }
            r28 = r10[20];
            block = 898; continue;
          case 848:
            r17 = r9[16];
            r30 = r17.tagTitle;
            r17 = [];
            r17[0] = r30;
            r17[1] = r20;
            r17[2] = r29;
            r0 = 18;
            r10[r0] = r29;
            r0 = 19;
            r10[r0] = r20;
            r0 = 20;
            r10[r0] = r17;
            r28 = r17;
          case 898:
            r17 = r10[21];
            if (!(r17 === r28)) { block = 920; continue; }
            r17 = r10[22];
            if (!(r17 === r27)) { block = 920; continue; }
            r20 = r10[23];
            block = 986; continue;
          case 920:
            r17 = r9[9];
            r30 = r17.jsx;
            r17 = r9[8];
            r29 = r17.default;
            r17 = {style: null, numberOfLines: 1, children: null};
            r17.style = r28;
            r17.children = r27;
            r17 = Reflect.apply(r30, r2, [r29, r17]);
            r0 = 21;
            r10[r0] = r28;
            r0 = 22;
            r10[r0] = r27;
            r0 = 23;
            r10[r0] = r17;
            r20 = r17;
          case 986:
            r17 = null;
            if (!(r14 === r26)) { block = 995; continue; }
            r17 = r13;
          case 995:
            r13 = r10[24];
            if (!(r13 === r25)) { block = 1068; continue; }
            r13 = r10[25];
            if (!(r13 === r24)) { block = 1068; continue; }
            r13 = r10[26];
            if (!(r13 === r23)) { block = 1068; continue; }
            r13 = r10[27];
            if (!(r13 === r4)) { block = 1068; continue; }
            r13 = r10[28];
            if (!(r13 === r22)) { block = 1068; continue; }
            r13 = r10[29];
            if (!(r13 === r21)) { block = 1068; continue; }
            r13 = r10[30];
            if (!(r13 === r20)) { block = 1068; continue; }
            r13 = r10[31];
            if (!(r13 === r17)) { block = 1068; continue; }
            r13 = r10[32];
            block = 1208; continue;
          case 1068:
            r14 = r9[9];
            r27 = r14.jsxs;
            r14 = r9[3];
            r26 = r14.Pressable;
            r14 = {style: null, onPress: null, disabled: null, accessibilityRole: "button", accessibilityState: null, children: null};
            r14.style = r24;
            r14.onPress = r23;
            r14.disabled = r4;
            r14.accessibilityState = r22;
            r28 = [];
            r28[0] = r21;
            r28[1] = r20;
            r28[2] = r25;
            r28[3] = r17;
            r14.children = r28;
            r14 = Reflect.apply(r27, r2, [r26, r14]);
            r0 = 24;
            r10[r0] = r25;
            r0 = 25;
            r10[r0] = r24;
            r0 = 26;
            r10[r0] = r23;
            r0 = 27;
            r10[r0] = r4;
            r0 = 28;
            r10[r0] = r22;
            r0 = 29;
            r10[r0] = r21;
            r0 = 30;
            r10[r0] = r20;
            r0 = 31;
            r10[r0] = r17;
            r0 = 32;
            r10[r0] = r14;
            r13 = r14;
          case 1208:
            if (!(r18 == r3)) { block = 1221; continue; }
            r14 = r9[16];
            r18 = r14.body;
          case 1221:
            r14 = r10[33];
            if (!(r14 === r19)) { block = 1243; continue; }
            r14 = r10[34];
            if (!(r14 === r18)) { block = 1243; continue; }
            r14 = r10[35];
            block = 1305; continue;
          case 1243:
            r17 = r9[9];
            r21 = r17.jsx;
            r17 = r9[3];
            r20 = r17.View;
            r17 = {style: null, children: null};
            r17.style = r18;
            r17.children = r19;
            r17 = Reflect.apply(r21, r2, [r20, r17]);
            r0 = 33;
            r10[r0] = r19;
            r0 = 34;
            r10[r0] = r18;
            r0 = 35;
            r10[r0] = r17;
            r14 = r17;
          case 1305:
            r5 = r12 === r5;
            r12 = r10[36];
            if (!(r12 === r5)) { block = 1339; continue; }
            r12 = r10[37];
            if (!(r12 === r15)) { block = 1339; continue; }
            r12 = r10[38];
            if (!(r12 === r14)) { block = 1339; continue; }
            r12 = r10[39];
            block = 1422; continue;
          case 1339:
            r17 = r9[9];
            r17 = r17.jsx;
            r8 = r8[15];
            r8 = Reflect.apply(r16, r2, [r8]);
            r16 = r8.CollapsibleSection;
            r8 = {expanded: null, animate: null, children: null};
            r8.expanded = r15;
            r8.animate = r5;
            r8.children = r14;
            r8 = Reflect.apply(r17, r2, [r16, r8]);
            r0 = 36;
            r10[r0] = r5;
            r0 = 37;
            r10[r0] = r15;
            r0 = 38;
            r10[r0] = r14;
            r0 = 39;
            r10[r0] = r8;
            r12 = r8;
          case 1422:
            r8 = r10[40];
            if (!(r8 === r13)) { block = 1452; continue; }
            r8 = r10[41];
            if (!(r8 === r12)) { block = 1452; continue; }
            r8 = r10[42];
            if (!(r8 === r11)) { block = 1452; continue; }
            r8 = r10[43];
            block = 1533; continue;
          case 1452:
            r14 = r9[9];
            r15 = r14.jsxs;
            r9 = r9[3];
            r14 = r9.View;
            r9 = {style: null, children: null};
            r9.style = r11;
            r16 = [];
            r16[0] = r13;
            r16[1] = r12;
            r9.children = r16;
            r9 = Reflect.apply(r15, r2, [r14, r9]);
            r0 = 40;
            r10[r0] = r13;
            r0 = 41;
            r10[r0] = r12;
            r0 = 42;
            r10[r0] = r11;
            r0 = 43;
            r10[r0] = r9;
            r8 = r9;
          case 1533:
            return r8;
        }
      }
    }, env);
  }

  // F17740 · _temp
  function make17740(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F17741 · CompactionRow
  function make17741(env) {
    return H.capture(function CompactionRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = env;
            r27 = H.scope(null);
            r9 = arg1;
            r37 = r22[0];
            r36 = r22[1];
            r10 = r36[10];
            r1 = void 0;
            r10 = Reflect.apply(r37, r1, [r10]);
            r10 = r10.c;
            r0 = 58;
            r11 = Reflect.apply(r10, r1, [r0]);
            r17 = r9.item;
            r27[0] = r17;
            r10 = r9.inFold;
            r21 = r9.onJumpToTurn;
            r27[1] = r21;
            r6 = false;
            r9 = false;
            if (r10 === r1) { block = 82; continue; }
            r9 = r10;
          case 82:
            r10 = r36[11];
            r10 = Reflect.apply(r37, r1, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r1, []);
            r23 = r10.colors;
            r10 = r36[16];
            r10 = Reflect.apply(r37, r1, [r10]);
            r10 = r10.useT;
            r20 = Reflect.apply(r10, r1, []);
            r10 = r22[2];
            r13 = r10.useContext;
            r12 = r36[17];
            r12 = Reflect.apply(r37, r1, [r12]);
            r12 = r12.CompactionMeterContext;
            r12 = Reflect.apply(r13, r1, [r12]);
            r26 = r12.percent;
            r19 = r12.refresh;
            r27[2] = r19;
            r18 = r12.settle;
            r27[3] = r18;
            r12 = r36[12];
            r12 = Reflect.apply(r37, r1, [r12]);
            r12 = r12.useReduceMotionPreference;
            r25 = Reflect.apply(r12, r1, []);
            r12 = r10.useRef;
            r12 = Reflect.apply(r12, r1, [r6]);
            r27[4] = r12;
            r13 = r17.compactionState;
            r12 = "running";
            r8 = r13 === r12;
            r27[5] = r8;
            r14 = r17.compactionState;
            r13 = r11[0];
            r12 = r17.id;
            if (!(r13 === r12)) { block = 283; continue; }
            r12 = r11[1];
            if (!(r12 === r19)) { block = 283; continue; }
            r12 = r11[2];
            if (!(r12 === r8)) { block = 283; continue; }
            r12 = r11[3];
            if (!(r12 === r18)) { block = 283; continue; }
            r13 = r11[4];
            r12 = r11[5];
            block = 365; continue;
          case 283:
            r15 = make28188(r27);
            r16 = [];
            r16[0] = r8;
            r16[1] = r19;
            r16[2] = r18;
            r24 = r17.id;
            r16[3] = r24;
            r24 = r17.id;
            r0 = 0;
            r11[r0] = r24;
            r0 = 1;
            r11[r0] = r19;
            r0 = 2;
            r11[r0] = r8;
            r0 = 3;
            r11[r0] = r18;
            r0 = 4;
            r11[r0] = r15;
            r0 = 5;
            r11[r0] = r16;
            r12 = r16;
            r13 = r15;
          case 365:
            r43 = "failed";
            r7 = r14 === r43;
            r10 = r10.useEffect;
            r10 = Reflect.apply(r10, r1, [r13, r12]);
            r3 = null;
            r24 = null;
            if (!r7) { block = 406; continue; }
            r10 = r17.compactionError;
            if (!(r10 == r3)) { block = 403; continue; }
            r10 = null;
          case 403:
            r24 = r10;
          case 406:
            r4 = !r8;
            if (r8) { block = 434; continue; }
            if (r7) { block = 427; continue; }
            r10 = r17.compactionSummary;
            r2 = r10 != r3;
            block = 431; continue;
          case 427:
            r2 = r24 !== r3;
          case 431:
            r4 = r2;
          case 434:
            r2 = !r7;
            if (r7) { block = 450; continue; }
            r10 = r17.shadowedItemCount;
            r2 = r10 != r3;
          case 450:
            if (!r2) { block = 463; continue; }
            r10 = r17.shadowedTokenCount;
            r2 = r10 != r3;
          case 463:
            r19 = r17.shadowedTurnFrom;
            if (!(r19 == r3)) { block = 475; continue; }
            r19 = null;
          case 475:
            r16 = r17.shadowedTurnTo;
            if (!(r16 == r3)) { block = 487; continue; }
            r16 = null;
          case 487:
            r10 = r11[6];
            if (!(r10 === r2)) { block = 634; continue; }
            r10 = r11[7];
            if (!(r10 === r24)) { block = 634; continue; }
            r10 = r11[8];
            if (!(r10 === r4)) { block = 634; continue; }
            r10 = r11[9];
            if (!(r10 === r7)) { block = 634; continue; }
            r12 = r11[10];
            r10 = r17.compactionFallbackSummary;
            if (!(r12 === r10)) { block = 634; continue; }
            r12 = r11[11];
            r10 = r17.compactionTitle;
            if (!(r12 === r10)) { block = 634; continue; }
            r12 = r11[12];
            r10 = r17.shadowedItemCount;
            if (!(r12 === r10)) { block = 634; continue; }
            r12 = r11[13];
            r10 = r17.shadowedTokenCount;
            if (!(r12 === r10)) { block = 634; continue; }
            r10 = r11[14];
            if (!(r10 === r8)) { block = 634; continue; }
            r10 = r11[15];
            if (!(r10 === r20)) { block = 634; continue; }
            r10 = r11[16];
            if (!(r10 === r19)) { block = 634; continue; }
            r10 = r11[17];
            if (!(r10 === r16)) { block = 634; continue; }
            r18 = r11[18];
            r12 = r11[19];
            r10 = r11[20];
            r27[6] = r10;
            block = 1180; continue;
          case 634:
            r15 = null;
            if (r7) { block = 674; continue; }
            r5 = r19 != r3;
            r15 = null;
            if (!r5) { block = 674; continue; }
            r5 = r16 != r3;
            r15 = null;
            if (!r5) { block = 674; continue; }
            r13 = {from: null, to: null};
            r13.from = r19;
            r13.to = r16;
            r15 = r13;
          case 674:
            r27[6] = r15;
            r13 = r11[21];
            if (!(r13 === r7)) { block = 714; continue; }
            r14 = r11[22];
            r13 = r17.compactionTitle;
            if (!(r14 === r13)) { block = 714; continue; }
            r13 = r11[23];
            if (!(r13 === r20)) { block = 714; continue; }
            r14 = r11[24];
            block = 813; continue;
          case 714:
            if (r7) { block = 761; continue; }
            r29 = r17.compactionTitle;
            r5 = r29 == r3;
            r13 = void 0;
            if (r5) { block = 741; continue; }
            r28 = r29.trim;
            r13 = Reflect.apply(r28, r29, []);
          case 741:
            if (r13) { block = 759; continue; }
            r28 = r22[10];
            r28 = r28.compaction;
            r13 = Reflect.apply(r20, r1, [r28]);
          case 759:
            block = 776; continue;
          case 761:
            r28 = r22[10];
            r28 = r28.compactionFailed;
            r13 = Reflect.apply(r20, r1, [r28]);
          case 776:
            r0 = 21;
            r11[r0] = r7;
            r28 = r17.compactionTitle;
            r0 = 22;
            r11[r0] = r28;
            r0 = 23;
            r11[r0] = r20;
            r0 = 24;
            r11[r0] = r13;
            r14 = r13;
          case 813:
            if (r8) { block = 1027; continue; }
            if (r7) { block = 1011; continue; }
            if (r2) { block = 881; continue; }
            r13 = r17.compactionFallbackSummary;
            if (r13) { block = 870; continue; }
            r28 = r22[10];
            if (r4) { block = 857; continue; }
            r13 = r28.compactionUnavailable;
            r13 = Reflect.apply(r20, r1, [r13]);
            block = 868; continue;
          case 857:
            r28 = r28.compactionExpand;
            r13 = Reflect.apply(r20, r1, [r28]);
          case 868:
            block = 876; continue;
          case 870:
            r13 = r17.compactionFallbackSummary;
          case 876:
            block = 1009; continue;
          case 881:
            r30 = r17.shadowedItemCount;
            r28 = r17.shadowedTokenCount;
            r29 = {items: null, tokens: null};
            r29.items = r30;
            r29.tokens = r28;
            r28 = "misc.structural.compactionCompleted";
            r31 = Reflect.apply(r20, r1, [r28, r29]);
            r30 = "";
            r29 = r30;
            if (!r15) { block = 990; continue; }
            r28 = r22[10];
            r32 = r28.compactionTurns;
            r28 = {from: null, to: null};
            r33 = r15.from;
            r28.from = r33;
            r33 = r15.to;
            r28.to = r33;
            r33 = Reflect.apply(r20, r1, [r32, r28]);
            r28 = globalThis;
            r28 = H.globalValue("HermesInternal");
            r32 = r28.concat;
            r28 = " · ";
            r29 = Reflect.apply(r32, r28, [r33]);
          case 990:
            r28 = globalThis;
            r28 = H.globalValue("HermesInternal");
            r28 = r28.concat;
            r13 = Reflect.apply(r28, r30, [r31, r29]);
          case 1009:
            block = 1025; continue;
          case 1011:
            r28 = r24;
            if (!(r28 == r3)) { block = 1022; continue; }
            r28 = "";
          case 1022:
            r13 = r28;
          case 1025:
            block = 1042; continue;
          case 1027:
            r28 = r22[10];
            r28 = r28.compactionRunning;
            r13 = Reflect.apply(r20, r1, [r28]);
          case 1042:
            r0 = 6;
            r11[r0] = r2;
            r0 = 7;
            r11[r0] = r24;
            r0 = 8;
            r11[r0] = r4;
            r0 = 9;
            r11[r0] = r7;
            r28 = r17.compactionFallbackSummary;
            r0 = 10;
            r11[r0] = r28;
            r28 = r17.compactionTitle;
            r0 = 11;
            r11[r0] = r28;
            r28 = r17.shadowedItemCount;
            r0 = 12;
            r11[r0] = r28;
            r28 = r17.shadowedTokenCount;
            r0 = 13;
            r11[r0] = r28;
            r0 = 14;
            r11[r0] = r8;
            r0 = 15;
            r11[r0] = r20;
            r0 = 16;
            r11[r0] = r19;
            r0 = 17;
            r11[r0] = r16;
            r0 = 18;
            r11[r0] = r13;
            r0 = 19;
            r11[r0] = r14;
            r0 = 20;
            r11[r0] = r15;
            r18 = r13;
            r10 = r15;
            r12 = r14;
          case 1180:
            r16 = "none";
            if (!r4) { block = 1191; continue; }
            r16 = "leading";
          case 1191:
            r15 = void 0;
            if (!r9) { block = 1206; continue; }
            r9 = r22[16];
            r15 = r9.foldRow;
          case 1206:
            r13 = void 0;
            if (!r7) { block = 1216; continue; }
            r13 = r23.error;
          case 1216:
            r9 = r11[25];
            if (!(r9 === r13)) { block = 1230; continue; }
            r14 = r11[26];
            block = 1285; continue;
          case 1230:
            r9 = r22[9];
            r28 = r9.jsx;
            r9 = r22[7];
            r19 = r9.default;
            r9 = {kind: "compaction", color: null};
            r9.color = r13;
            r9 = Reflect.apply(r28, r1, [r19, r9]);
            r0 = 25;
            r11[r0] = r13;
            r0 = 26;
            r11[r0] = r9;
            r14 = r9;
          case 1285:
            if (r7) { block = 1295; continue; }
            r13 = r23.textMuted;
            block = 1300; continue;
          case 1295:
            r13 = r23.error;
          case 1300:
            r19 = r11[27];
            r9 = r23.error;
            if (!(r19 === r9)) { block = 1396; continue; }
            r19 = r11[28];
            r9 = r23.text;
            if (!(r19 === r9)) { block = 1396; continue; }
            r19 = r11[29];
            r9 = r23.textMuted;
            if (!(r19 === r9)) { block = 1396; continue; }
            r9 = r11[30];
            if (!(r9 === r26)) { block = 1396; continue; }
            r9 = r11[31];
            if (!(r9 === r7)) { block = 1396; continue; }
            r9 = r11[32];
            if (!(r9 === r25)) { block = 1396; continue; }
            r9 = r11[33];
            if (!(r9 === r8)) { block = 1396; continue; }
            r9 = r11[34];
            if (!(r9 === r18)) { block = 1396; continue; }
            r9 = r11[35];
            if (!(r9 === r12)) { block = 1396; continue; }
            r19 = r11[36];
            block = 2188; continue;
          case 1396:
            r28 = "";
            r9 = null;
            if (r12 === r28) { block = 2100; continue; }
            r38 = r22[9];
            r30 = r38.jsxs;
            r29 = r38.Fragment;
            r33 = r38.jsx;
            r28 = r22[3];
            r32 = r28.View;
            r39 = r22[16];
            r31 = r39.rowDot;
            r34 = [];
            r34[0] = r31;
            if (r7) { block = 1465; continue; }
            r40 = r23.textMuted;
            block = 1470; continue;
          case 1465:
            r40 = r23.error;
          case 1470:
            r31 = {style: null};
            r35 = {backgroundColor: null};
            r35.backgroundColor = r40;
            r34[1] = r35;
            r31.style = r34;
            r32 = Reflect.apply(r33, r1, [r32, r31]);
            r31 = [];
            r31[0] = r32;
            r34 = r38.jsx;
            r33 = r28.View;
            r32 = {style: null, children: null};
            r35 = r39.compactionSummary;
            r32.style = r35;
            if (r8) { block = 1779; continue; }
            r42 = r38.jsxs;
            r44 = r22[4];
            r35 = r44.default;
            r41 = r35.View;
            r40 = {style: null, entering: null, children: null};
            r35 = r39.compactionFlip;
            r40.style = r35;
            r35 = void 0;
            if (!(r25 === r6)) { block = 1604; continue; }
            r45 = r44.FadeIn;
            r44 = r45.duration;
            r0 = 220;
            r35 = Reflect.apply(r44, r45, [r0]);
          case 1604:
            r40.entering = r35;
            r44 = null;
            if (r7) { block = 1663; continue; }
            r44 = null;
            if (r8) { block = 1663; continue; }
            r46 = r38.jsx;
            r35 = r36[13];
            r35 = Reflect.apply(r37, r1, [r35]);
            r45 = r35.IconCheckOutline16;
            r35 = {size: 13, color: null};
            r47 = r23.textMuted;
            r35.color = r47;
            r44 = Reflect.apply(r46, r1, [r45, r35]);
          case 1663:
            r35 = [];
            r35[0] = r44;
            r46 = r38.jsx;
            r44 = r22[8];
            r45 = r44.default;
            r44 = r39.rowSummary;
            r47 = [];
            r47[0] = r44;
            if (r7) { block = 1709; continue; }
            r49 = r23.textMuted;
            block = 1714; continue;
          case 1709:
            r49 = r23.error;
          case 1714:
            r44 = {style: null, numberOfLines: 1, children: null};
            r48 = {color: null};
            r48.color = r49;
            r47[1] = r48;
            r44.style = r47;
            r44.children = r18;
            r44 = Reflect.apply(r46, r1, [r45, r44]);
            r35[1] = r44;
            r40.children = r35;
            r35 = "done";
            if (!r7) { block = 1770; continue; }
            r35 = r43;
          case 1770:
            r35 = Reflect.apply(r42, r1, [r41, r40, r35]);
            block = 1868; continue;
          case 1779:
            r42 = r38.jsx;
            r40 = r22[6];
            r41 = r40.default;
            r40 = {text: null, baseColor: null, shimmerColor: null, style: null};
            r40.text = r18;
            r43 = r23.textMuted;
            r40.baseColor = r43;
            r43 = r23.text;
            r40.shimmerColor = r43;
            r44 = r39.rowSummary;
            r43 = [];
            r43[0] = r44;
            r44 = {color: null};
            r45 = r23.textMuted;
            r44.color = r45;
            r43[1] = r44;
            r40.style = r43;
            r35 = Reflect.apply(r42, r1, [r41, r40]);
          case 1868:
            r32.children = r35;
            r32 = Reflect.apply(r34, r1, [r33, r32]);
            r31[1] = r32;
            r32 = null;
            if (r26 === r3) { block = 2080; continue; }
            r34 = r38.jsxs;
            r33 = r28.View;
            r28 = {style: null, children: null};
            r35 = r39.compactionOccupancy;
            r28.style = r35;
            r41 = r38.jsx;
            r35 = r36[18];
            r35 = Reflect.apply(r37, r1, [r35]);
            r40 = r35.EdgeRailRing;
            r35 = {progress: null, color: null, size: 13, strokeWidth: 2};
            r0 = 100;
            r0 = r26 / r0;
            r35.progress = r0;
            r42 = r23.textMuted;
            r35.color = r42;
            r40 = Reflect.apply(r41, r1, [r40, r35]);
            r35 = [];
            r35[0] = r40;
            r38 = r38.jsx;
            r36 = r36[19];
            r36 = Reflect.apply(r37, r1, [r36]);
            r37 = r36.CountUpText;
            r36 = {value: null, format: null, style: null};
            r36.value = r26;
            r40 = r22[13];
            r36.format = r40;
            r40 = r39.compactionOccupancyText;
            r39 = [];
            r39[0] = r40;
            r40 = {color: null};
            r41 = r23.textMuted;
            r40.color = r41;
            r39[1] = r40;
            r36.style = r39;
            r36 = Reflect.apply(r38, r1, [r37, r36]);
            r35[1] = r36;
            r28.children = r35;
            r32 = Reflect.apply(r34, r1, [r33, r28]);
          case 2080:
            r28 = {children: null};
            r31[2] = r32;
            r28.children = r31;
            r9 = Reflect.apply(r30, r1, [r29, r28]);
          case 2100:
            r28 = r23.error;
            r0 = 27;
            r11[r0] = r28;
            r28 = r23.text;
            r0 = 28;
            r11[r0] = r28;
            r28 = r23.textMuted;
            r0 = 29;
            r11[r0] = r28;
            r0 = 30;
            r11[r0] = r26;
            r0 = 31;
            r11[r0] = r7;
            r0 = 32;
            r11[r0] = r25;
            r0 = 33;
            r11[r0] = r8;
            r0 = 34;
            r11[r0] = r18;
            r0 = 35;
            r11[r0] = r12;
            r0 = 36;
            r11[r0] = r9;
            r19 = r9;
          case 2188:
            r18 = r11[37];
            r9 = r23.textSecondary;
            if (!(r18 === r9)) { block = 2240; continue; }
            r9 = r11[38];
            if (!(r9 === r24)) { block = 2240; continue; }
            r9 = r11[39];
            if (!(r9 === r7)) { block = 2240; continue; }
            r18 = r11[40];
            r9 = r17.compactionSummary;
            if (!(r18 === r9)) { block = 2240; continue; }
            r18 = r11[41];
            block = 2412; continue;
          case 2240:
            r9 = r22[9];
            r28 = r9.jsx;
            if (r7) { block = 2297; continue; }
            r9 = r22[5];
            r25 = r9.default;
            r26 = r17.compactionSummary;
            if (!(r26 == r3)) { block = 2275; continue; }
            r26 = "";
          case 2275:
            r9 = {size: 15, children: null};
            r9.children = r26;
            r9 = Reflect.apply(r28, r1, [r25, r9]);
            block = 2363; continue;
          case 2297:
            r25 = r22[8];
            r26 = r25.default;
            r25 = {style: null, selectable: true, children: null};
            r29 = r22[16];
            r30 = r29.bodyText;
            r29 = [];
            r29[0] = r30;
            r30 = {color: null};
            r31 = r23.textSecondary;
            r30.color = r31;
            r29[1] = r30;
            r25.style = r29;
            r25.children = r24;
            r9 = Reflect.apply(r28, r1, [r26, r25]);
          case 2363:
            r25 = r23.textSecondary;
            r0 = 37;
            r11[r0] = r25;
            r0 = 38;
            r11[r0] = r24;
            r0 = 39;
            r11[r0] = r7;
            r17 = r17.compactionSummary;
            r0 = 40;
            r11[r0] = r17;
            r0 = 41;
            r11[r0] = r9;
            r18 = r9;
          case 2412:
            r17 = r11[42];
            r9 = r23.textMuted;
            if (!(r17 === r9)) { block = 2466; continue; }
            r9 = r11[43];
            if (!(r9 === r4)) { block = 2466; continue; }
            r9 = r11[44];
            if (!(r9 === r21)) { block = 2466; continue; }
            r9 = r11[45];
            if (!(r9 === r20)) { block = 2466; continue; }
            r9 = r11[46];
            if (!(r9 === r10)) { block = 2466; continue; }
            r17 = r11[47];
            block = 2659; continue;
          case 2466:
            r9 = null;
            if (!r4) { block = 2609; continue; }
            r7 = r21 != r3;
            r9 = null;
            if (!r7) { block = 2609; continue; }
            r9 = null;
            if (!r10) { block = 2609; continue; }
            r24 = r22[9];
            r26 = r24.jsx;
            r24 = r22[8];
            r25 = r24.default;
            r24 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r28 = r22[16];
            r29 = r28.compactionJump;
            r28 = [];
            r28[0] = r29;
            r29 = {color: null};
            r30 = r23.textMuted;
            r29.color = r30;
            r28[1] = r29;
            r24.style = r28;
            r27 = make28189(r27);
            r24.onPress = r27;
            r27 = r22[10];
            r28 = r27.compactionJump;
            r28 = Reflect.apply(r20, r1, [r28]);
            r24.accessibilityLabel = r28;
            r27 = r27.compactionJump;
            r27 = Reflect.apply(r20, r1, [r27]);
            r24.children = r27;
            r9 = Reflect.apply(r26, r1, [r25, r24]);
          case 2609:
            r23 = r23.textMuted;
            r0 = 42;
            r11[r0] = r23;
            r0 = 43;
            r11[r0] = r4;
            r0 = 44;
            r11[r0] = r21;
            r0 = 45;
            r11[r0] = r20;
            r0 = 46;
            r11[r0] = r10;
            r0 = 47;
            r11[r0] = r9;
            r17 = r9;
          case 2659:
            r9 = r11[48];
            if (!(r9 === r4)) { block = 2740; continue; }
            r9 = r11[49];
            if (!(r9 === r19)) { block = 2740; continue; }
            r9 = r11[50];
            if (!(r9 === r18)) { block = 2740; continue; }
            r9 = r11[51];
            if (!(r9 === r17)) { block = 2740; continue; }
            r9 = r11[52];
            if (!(r9 === r16)) { block = 2740; continue; }
            r9 = r11[53];
            if (!(r9 === r15)) { block = 2740; continue; }
            r9 = r11[54];
            if (!(r9 === r14)) { block = 2740; continue; }
            r9 = r11[55];
            if (!(r9 === r13)) { block = 2740; continue; }
            r9 = r11[56];
            if (!(r9 === r12)) { block = 2740; continue; }
            r9 = r11[57];
            block = 2900; continue;
          case 2740:
            r10 = r22[9];
            r21 = r10.jsxs;
            r20 = r22[11];
            r10 = {expandable: null, disclosure: null, wrapStyle: null, glyph: null, title: null, titleStyle: null, titleColor: null, middle: null, children: null};
            r10.expandable = r4;
            r10.disclosure = r16;
            r10.wrapStyle = r15;
            r10.glyph = r14;
            r10.title = r12;
            r22 = r22[16];
            r22 = r22.rowTitle;
            r10.titleStyle = r22;
            r10.titleColor = r13;
            r10.middle = r19;
            r22 = [];
            r22[0] = r18;
            r22[1] = r17;
            r10.children = r22;
            r10 = Reflect.apply(r21, r1, [r20, r10]);
            r0 = 48;
            r11[r0] = r4;
            r0 = 49;
            r11[r0] = r19;
            r0 = 50;
            r11[r0] = r18;
            r0 = 51;
            r11[r0] = r17;
            r0 = 52;
            r11[r0] = r16;
            r0 = 53;
            r11[r0] = r15;
            r0 = 54;
            r11[r0] = r14;
            r0 = 55;
            r11[r0] = r13;
            r0 = 56;
            r11[r0] = r12;
            r0 = 57;
            r11[r0] = r10;
            r9 = r10;
          case 2900:
            return r9;
        }
      }
    }, env);
  }

  // F17742 · _temp2
  function make17742(env) {
    return H.capture(function _temp2(arg1) {
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value = Reflect.apply(get_round, global_Math, [arg1]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, "%"]);
    }, env);
  }

  // F17743 · RetryRow
  function make17743(env) {
    return H.capture(function RetryRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r19 = H.scope(null);
            r17 = r15[0];
            r16 = r15[1];
            r6 = r16[10];
            r2 = void 0;
            r6 = Reflect.apply(r17, r2, [r6]);
            r6 = r6.c;
            r0 = 31;
            r8 = Reflect.apply(r6, r2, [r0]);
            r6 = arg1;
            r10 = r6.item;
            r19[0] = r10;
            r6 = r16[11];
            r6 = Reflect.apply(r17, r2, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r2, []);
            r12 = r6.colors;
            r6 = r16[16];
            r6 = Reflect.apply(r17, r2, [r6]);
            r6 = r6.useT;
            r7 = Reflect.apply(r6, r2, []);
            r9 = r10.retryStatus;
            r6 = "scheduled";
            r5 = r9 === r6;
            r19[1] = r5;
            r9 = globalThis;
            r11 = H.globalValue("Date");
            r6 = r11.now;
            r13 = Reflect.apply(r6, r11, []);
            r11 = r10.delayMs;
            r6 = null;
            if (!(r11 == r6)) { block = 143; continue; }
            r11 = 0;
          case 143:
            r21 = r13 + r11;
            r19[2] = r21;
            r11 = r8[0];
            if (!(r11 === r21)) { block = 165; continue; }
            r14 = r8[1];
            block = 186; continue;
          case 165:
            r11 = make28190(r19);
            r0 = 0;
            r8[r0] = r21;
            r0 = 1;
            r8[r0] = r11;
            r14 = r11;
          case 186:
            r11 = r15[2];
            r13 = r11.useState;
            r13 = Reflect.apply(r13, r2, [r14]);
            r20 = r13;
            r14 = H.begin(r20);
            r13 = r20;
            step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
            r13 = r14;
            r3 = r13 === r2;
            r13 = void 0;
            if (r3) { block = 228; continue; }
            r13 = r18;
          case 228:
            r18 = void 0;
            if (r3) { block = 258; continue; }
            step = H.next(r14); if (step) { r20 = step.value; } else { r14 = r20 = void 0; };
            r22 = r14;
            r4 = r22 === r2;
            r18 = void 0;
            r3 = r4;
            if (r4) { block = 258; continue; }
            r18 = r20;
            r3 = r4;
          case 258:
            r19[3] = r18;
            if (r3) { block = 268; continue; }
            H.close(r14, false);
          case 268:
            r14 = r8[2];
            if (!(r14 === r5)) { block = 308; continue; }
            r14 = r8[3];
            if (!(r14 === r21)) { block = 308; continue; }
            r18 = r8[4];
            r14 = r10.delayMs;
            if (!(r18 === r14)) { block = 308; continue; }
            r18 = r8[5];
            r14 = r8[6];
            block = 382; continue;
          case 308:
            r19 = make28191(r19);
            r20 = [];
            r20[0] = r5;
            r20[1] = r21;
            r22 = r10.delayMs;
            r20[2] = r22;
            r0 = 2;
            r8[r0] = r5;
            r0 = 3;
            r8[r0] = r21;
            r21 = r10.delayMs;
            r0 = 4;
            r8[r0] = r21;
            r0 = 5;
            r8[r0] = r19;
            r0 = 6;
            r8[r0] = r20;
            r14 = r20;
            r18 = r19;
          case 382:
            r11 = r11.useEffect;
            r11 = Reflect.apply(r11, r2, [r18, r14]);
            r11 = r8[7];
            if (!(r11 === r5)) { block = 429; continue; }
            r14 = r8[8];
            r11 = r10.retryStatus;
            if (!(r14 === r11)) { block = 429; continue; }
            r11 = r8[9];
            if (!(r11 === r7)) { block = 429; continue; }
            r22 = r8[10];
            block = 528; continue;
          case 429:
            r14 = r10.retryStatus;
            r11 = "cancelled";
            if (r14 === r11) { block = 476; continue; }
            r14 = r15[10];
            if (r5) { block = 463; continue; }
            r11 = r14.retryStarted;
            r11 = Reflect.apply(r7, r2, [r11]);
            block = 474; continue;
          case 463:
            r14 = r14.retryWaiting;
            r11 = Reflect.apply(r7, r2, [r14]);
          case 474:
            block = 491; continue;
          case 476:
            r14 = r15[10];
            r14 = r14.retryCancelled;
            r11 = Reflect.apply(r7, r2, [r14]);
          case 491:
            r0 = 7;
            r8[r0] = r5;
            r14 = r10.retryStatus;
            r0 = 8;
            r8[r0] = r14;
            r0 = 9;
            r8[r0] = r7;
            r0 = 10;
            r8[r0] = r11;
            r22 = r11;
          case 528:
            r18 = r10.retryMode;
            r11 = "∞";
            r14 = "always";
            r21 = r11;
            if (r18 === r14) { block = 586; continue; }
            r14 = r10.maxRetries;
            r3 = r14 == r6;
            r21 = r11;
            if (r3) { block = 586; continue; }
            r14 = H.globalValue("String");
            r11 = r10.maxRetries;
            r21 = Reflect.apply(r14, r2, [r11]);
          case 586:
            r11 = r8[11];
            if (!(r11 === r5)) { block = 622; continue; }
            r14 = r8[12];
            r11 = r10.delayMs;
            if (!(r14 === r11)) { block = 622; continue; }
            r11 = r8[13];
            if (!(r11 === r13)) { block = 622; continue; }
            r20 = r8[14];
            block = 743; continue;
          case 622:
            r11 = r13;
            if (r5) { block = 706; continue; }
            r25 = r10.delayMs;
            r3 = r25 == r6;
            r0 = 1;
            r14 = r0;
            if (r3) { block = 703; continue; }
            r1 = 0;
            r3 = r25 <= r1;
            r14 = r0;
            if (r3) { block = 703; continue; }
            r23 = H.globalValue("Math");
            r19 = r23.max;
            r24 = H.globalValue("Math");
            r18 = r24.ceil;
            r1 = 1000;
            r1 = r25 / r1;
            r18 = Reflect.apply(r18, r24, [r1]);
            r14 = Reflect.apply(r19, r23, [r0, r18]);
          case 703:
            r11 = r14;
          case 706:
            r0 = 11;
            r8[r0] = r5;
            r14 = r10.delayMs;
            r0 = 12;
            r8[r0] = r14;
            r0 = 13;
            r8[r0] = r13;
            r0 = 14;
            r8[r0] = r11;
            r20 = r11;
          case 743:
            r11 = r10.delayMs;
            r5 = r11 != r6;
            r14 = null;
            if (!r5) { block = 789; continue; }
            r19 = r10.delayMs;
            r11 = H.globalValue("HermesInternal");
            r18 = r11.concat;
            r13 = "ms";
            r11 = "";
            r14 = Reflect.apply(r18, r11, [r19, r13]);
          case 789:
            r13 = r8[15];
            r11 = r10.failure;
            if (!(r13 === r11)) { block = 817; continue; }
            r11 = r8[16];
            if (!(r11 === r7)) { block = 817; continue; }
            r13 = r8[17];
            block = 924; continue;
          case 817:
            r18 = r10.failure;
            r11 = null;
            if (!r18) { block = 894; continue; }
            r16 = r16[20];
            r16 = Reflect.apply(r17, r2, [r16]);
            r18 = r16.formatTurnFailure;
            r16 = r10.failure;
            r17 = r16.message;
            r16 = r10.failure;
            r16 = r16.code;
            r16 = Reflect.apply(r18, r2, [r17, r16, r7]);
            if (r16) { block = 886; continue; }
            r17 = r10.failure;
            r16 = r17.code;
          case 886:
            if (r16) { block = 891; continue; }
            r16 = null;
          case 891:
            r11 = r16;
          case 894:
            r16 = r10.failure;
            r0 = 15;
            r8[r0] = r16;
            r0 = 16;
            r8[r0] = r7;
            r0 = 17;
            r8[r0] = r11;
            r13 = r11;
          case 924:
            r19 = r10.retryCount;
            if (!(r19 == r6)) { block = 937; continue; }
            r19 = 1;
          case 937:
            r9 = H.globalValue("HermesInternal");
            r18 = r9.concat;
            r28 = "s";
            r30 = "） · ";
            r32 = "/";
            r34 = "（";
            r36 = "";
            r35 = r22;
            r33 = r19;
            r31 = r21;
            r29 = r20;
            r11 = Reflect.apply(r18, r36, [r35, r34, r33, r32, r31, r30, r29, r28]);
            r10 = r8[18];
            r9 = r12.textSecondary;
            if (!(r10 === r9)) { block = 1026; continue; }
            r9 = r8[19];
            if (!(r9 === r14)) { block = 1026; continue; }
            r9 = r8[20];
            if (!(r9 === r7)) { block = 1026; continue; }
            r10 = r8[21];
            block = 1276; continue;
          case 1026:
            r9 = null;
            if (r14 === r6) { block = 1240; continue; }
            r21 = r15[9];
            r18 = r21.jsxs;
            r16 = r15[3];
            r17 = r16.View;
            r16 = {style: null, children: null};
            r23 = r15[16];
            r19 = r23.retryDetailRow;
            r16.style = r19;
            r24 = r21.jsx;
            r20 = r15[8];
            r22 = r20.default;
            r19 = {style: null, children: null};
            r26 = r23.retryDetailLabel;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r12.textSecondary;
            r26.color = r27;
            r25[1] = r26;
            r19.style = r25;
            r25 = r15[10];
            r25 = r25.retryDelay;
            r25 = Reflect.apply(r7, r2, [r25]);
            r19.children = r25;
            r22 = Reflect.apply(r24, r2, [r22, r19]);
            r19 = [];
            r19[0] = r22;
            r22 = r21.jsx;
            r21 = r20.default;
            r20 = {style: null, selectable: true, children: null};
            r24 = r23.retryDetail;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r12.textSecondary;
            r24.color = r25;
            r23[1] = r24;
            r20.style = r23;
            r20.children = r14;
            r20 = Reflect.apply(r22, r2, [r21, r20]);
            r19[1] = r20;
            r16.children = r19;
            r9 = Reflect.apply(r18, r2, [r17, r16]);
          case 1240:
            r16 = r12.textSecondary;
            r0 = 18;
            r8[r0] = r16;
            r0 = 19;
            r8[r0] = r14;
            r0 = 20;
            r8[r0] = r7;
            r0 = 21;
            r8[r0] = r9;
            r10 = r9;
          case 1276:
            r14 = r8[22];
            r9 = r12.textSecondary;
            if (!(r14 === r9)) { block = 1314; continue; }
            r9 = r8[23];
            if (!(r9 === r13)) { block = 1314; continue; }
            r9 = r8[24];
            if (!(r9 === r7)) { block = 1314; continue; }
            r9 = r8[25];
            block = 1564; continue;
          case 1314:
            r6 = null;
            if (r13 === r6) { block = 1528; continue; }
            r20 = r15[9];
            r17 = r20.jsxs;
            r14 = r15[3];
            r16 = r14.View;
            r14 = {style: null, children: null};
            r22 = r15[16];
            r18 = r22.retryDetailRow;
            r14.style = r18;
            r23 = r20.jsx;
            r19 = r15[8];
            r21 = r19.default;
            r18 = {style: null, children: null};
            r25 = r22.retryDetailLabel;
            r24 = [];
            r24[0] = r25;
            r25 = {color: null};
            r26 = r12.textSecondary;
            r25.color = r26;
            r24[1] = r25;
            r18.style = r24;
            r24 = r15[10];
            r24 = r24.retryFailure;
            r24 = Reflect.apply(r7, r2, [r24]);
            r18.children = r24;
            r21 = Reflect.apply(r23, r2, [r21, r18]);
            r18 = [];
            r18[0] = r21;
            r21 = r20.jsx;
            r20 = r19.default;
            r19 = {style: null, selectable: true, children: null};
            r23 = r22.retryDetail;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r12.textSecondary;
            r23.color = r24;
            r22[1] = r23;
            r19.style = r22;
            r19.children = r13;
            r19 = Reflect.apply(r21, r2, [r20, r19]);
            r18[1] = r19;
            r14.children = r18;
            r6 = Reflect.apply(r17, r2, [r16, r14]);
          case 1528:
            r14 = r12.textSecondary;
            r0 = 22;
            r8[r0] = r14;
            r0 = 23;
            r8[r0] = r13;
            r0 = 24;
            r8[r0] = r7;
            r0 = 25;
            r8[r0] = r6;
            r9 = r6;
          case 1564:
            r7 = r8[26];
            r6 = r12.textMuted;
            if (!(r7 === r6)) { block = 1610; continue; }
            r6 = r8[27];
            if (!(r6 === r11)) { block = 1610; continue; }
            r6 = r8[28];
            if (!(r6 === r10)) { block = 1610; continue; }
            r6 = r8[29];
            if (!(r6 === r9)) { block = 1610; continue; }
            r6 = r8[30];
            block = 1735; continue;
          case 1610:
            r7 = r15[9];
            r14 = r7.jsxs;
            r13 = r15[11];
            r7 = {title: null, titleStyle: null, titleColor: null, bodyStyle: null, children: null};
            r7.title = r11;
            r15 = r15[16];
            r16 = r15.retryTitle;
            r7.titleStyle = r16;
            r16 = r12.textMuted;
            r7.titleColor = r16;
            r15 = r15.retryDetails;
            r7.bodyStyle = r15;
            r15 = [];
            r15[0] = r10;
            r15[1] = r9;
            r7.children = r15;
            r7 = Reflect.apply(r14, r2, [r13, r7]);
            r12 = r12.textMuted;
            r0 = 26;
            r8[r0] = r12;
            r0 = 27;
            r8[r0] = r11;
            r0 = 28;
            r8[r0] = r10;
            r0 = 29;
            r8[r0] = r9;
            r0 = 30;
            r8[r0] = r7;
            r6 = r7;
          case 1735:
            return r6;
        }
      }
    }, env);
  }

  // F17744 · StatusRow
  function make17744(env) {
    return H.capture(function StatusRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r21 = H.scope(null);
            r5 = arg1;
            r11 = r9[0];
            r2 = r9[1];
            r3 = r2[10];
            r1 = void 0;
            r3 = Reflect.apply(r11, r1, [r3]);
            r3 = r3.c;
            r0 = 35;
            r4 = Reflect.apply(r3, r1, [r0]);
            r6 = r5.tone;
            r8 = r5.title;
            r10 = r5.message;
            r3 = r5.code;
            r7 = r5.raw;
            r12 = r5.onContinue;
            r21[0] = r12;
            r5 = r2[11];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r14 = r5.colors;
            r5 = r2[16];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useT;
            r5 = Reflect.apply(r5, r1, []);
            r2 = r2[21];
            r2 = Reflect.apply(r11, r1, [r2]);
            r2 = r2.useRetryFeedback;
            r2 = Reflect.apply(r2, r1, []);
            r11 = r2.pending;
            r16 = r2.begin;
            r21[1] = r16;
            r15 = r2.cancel;
            r21[2] = r15;
            r13 = r2.finish;
            r21[3] = r13;
            r2 = "error";
            if (r6 === r2) { block = 191; continue; }
            r17 = r14.warn;
            block = 196; continue;
          case 191:
            r17 = r14.error;
          case 196:
            r2 = r4[0];
            if (!(r2 === r17)) { block = 210; continue; }
            r6 = r4[1];
            block = 328; continue;
          case 210:
            r22 = r9[9];
            r19 = r22.jsx;
            r20 = r9[3];
            r18 = r20.View;
            r2 = {style: null, children: null};
            r24 = r9[16];
            r23 = r24.statusDotSlot;
            r2.style = r23;
            r23 = r22.jsx;
            r22 = r20.View;
            r20 = {style: null};
            r25 = r24.statusDot;
            r24 = [];
            r24[0] = r25;
            r25 = {backgroundColor: null};
            r25.backgroundColor = r17;
            r24[1] = r25;
            r20.style = r24;
            r20 = Reflect.apply(r23, r1, [r22, r20]);
            r2.children = r20;
            r2 = Reflect.apply(r19, r1, [r18, r2]);
            r0 = 0;
            r4[r0] = r17;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 328:
            r2 = r4[2];
            if (!(r2 === r17)) { block = 342; continue; }
            r18 = r4[3];
            block = 391; continue;
          case 342:
            r2 = r9[16];
            r19 = r2.statusTitle;
            r2 = [];
            r2[0] = r19;
            r19 = {color: null};
            r19.color = r17;
            r2[1] = r19;
            r0 = 2;
            r4[r0] = r17;
            r0 = 3;
            r4[r0] = r2;
            r18 = r2;
          case 391:
            r2 = r4[4];
            if (!(r2 === r18)) { block = 413; continue; }
            r2 = r4[5];
            if (!(r2 === r8)) { block = 413; continue; }
            r17 = r4[6];
            block = 475; continue;
          case 413:
            r2 = r9[9];
            r20 = r2.jsx;
            r2 = r9[8];
            r19 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r18;
            r2.children = r8;
            r2 = Reflect.apply(r20, r1, [r19, r2]);
            r0 = 4;
            r4[r0] = r18;
            r0 = 5;
            r4[r0] = r8;
            r0 = 6;
            r4[r0] = r2;
            r17 = r2;
          case 475:
            r8 = r4[7];
            r2 = r14.textSecondary;
            if (!(r8 === r2)) { block = 502; continue; }
            r2 = r4[8];
            if (!(r2 === r10)) { block = 502; continue; }
            r8 = r4[9];
            block = 611; continue;
          case 502:
            r2 = null;
            if (!r10) { block = 582; continue; }
            r18 = r9[9];
            r20 = r18.jsx;
            r18 = r9[8];
            r19 = r18.default;
            r18 = {style: null, children: null};
            r22 = r9[16];
            r23 = r22.statusMessage;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r14.textSecondary;
            r23.color = r24;
            r22[1] = r23;
            r18.style = r22;
            r18.children = r10;
            r2 = Reflect.apply(r20, r1, [r19, r18]);
          case 582:
            r18 = r14.textSecondary;
            r0 = 7;
            r4[r0] = r18;
            r0 = 8;
            r4[r0] = r10;
            r0 = 9;
            r4[r0] = r2;
            r8 = r2;
          case 611:
            r2 = r4[10];
            if (!(r2 === r17)) { block = 633; continue; }
            r2 = r4[11];
            if (!(r2 === r8)) { block = 633; continue; }
            r10 = r4[12];
            block = 717; continue;
          case 633:
            r2 = r9[9];
            r19 = r2.jsxs;
            r2 = r9[3];
            r18 = r2.View;
            r2 = {style: null, children: null};
            r20 = r9[16];
            r20 = r20.statusLine;
            r2.style = r20;
            r20 = [];
            r20[0] = r17;
            r20[1] = r8;
            r2.children = r20;
            r2 = Reflect.apply(r19, r1, [r18, r2]);
            r0 = 10;
            r4[r0] = r17;
            r0 = 11;
            r4[r0] = r8;
            r0 = 12;
            r4[r0] = r2;
            r10 = r2;
          case 717:
            r8 = r4[13];
            r2 = r14.textMuted;
            if (!(r8 === r2)) { block = 744; continue; }
            r2 = r4[14];
            if (!(r2 === r7)) { block = 744; continue; }
            r8 = r4[15];
            block = 853; continue;
          case 744:
            r2 = null;
            if (!r7) { block = 824; continue; }
            r17 = r9[9];
            r19 = r17.jsx;
            r17 = r9[8];
            r18 = r17.default;
            r17 = {style: null, selectable: true, children: null};
            r20 = r9[16];
            r22 = r20.statusRaw;
            r20 = [];
            r20[0] = r22;
            r22 = {color: null};
            r23 = r14.textMuted;
            r22.color = r23;
            r20[1] = r22;
            r17.style = r20;
            r17.children = r7;
            r2 = Reflect.apply(r19, r1, [r18, r17]);
          case 824:
            r17 = r14.textMuted;
            r0 = 13;
            r4[r0] = r17;
            r0 = 14;
            r4[r0] = r7;
            r0 = 15;
            r4[r0] = r2;
            r8 = r2;
          case 853:
            r2 = r4[16];
            if (!(r2 === r3)) { block = 880; continue; }
            r7 = r4[17];
            r2 = r14.textMuted;
            if (!(r7 === r2)) { block = 880; continue; }
            r7 = r4[18];
            block = 989; continue;
          case 880:
            r2 = null;
            if (!r3) { block = 960; continue; }
            r17 = r9[9];
            r19 = r17.jsx;
            r17 = r9[8];
            r18 = r17.default;
            r17 = {style: null, selectable: true, children: null};
            r20 = r9[16];
            r22 = r20.statusCode;
            r20 = [];
            r20[0] = r22;
            r22 = {color: null};
            r23 = r14.textMuted;
            r22.color = r23;
            r20[1] = r22;
            r17.style = r20;
            r17.children = r3;
            r2 = Reflect.apply(r19, r1, [r18, r17]);
          case 960:
            r0 = 16;
            r4[r0] = r3;
            r3 = r14.textMuted;
            r0 = 17;
            r4[r0] = r3;
            r0 = 18;
            r4[r0] = r2;
            r7 = r2;
          case 989:
            r2 = r4[19];
            if (!(r2 === r16)) { block = 1059; continue; }
            r2 = r4[20];
            if (!(r2 === r15)) { block = 1059; continue; }
            r3 = r4[21];
            r2 = r14.accent;
            if (!(r3 === r2)) { block = 1059; continue; }
            r2 = r4[22];
            if (!(r2 === r13)) { block = 1059; continue; }
            r2 = r4[23];
            if (!(r2 === r12)) { block = 1059; continue; }
            r2 = r4[24];
            if (!(r2 === r11)) { block = 1059; continue; }
            r2 = r4[25];
            if (!(r2 === r5)) { block = 1059; continue; }
            r3 = r4[26];
            block = 1311; continue;
          case 1059:
            r2 = null;
            if (!r12) { block = 1247; continue; }
            r20 = r9[9];
            r19 = r20.jsx;
            r17 = r9[3];
            r18 = r17.Pressable;
            r17 = {onPress: null, disabled: null, accessibilityState: null, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 6, style: null, children: null};
            r21 = make28192(r21);
            r17.onPress = r21;
            r17.disabled = r11;
            r21 = {busy: null, disabled: null};
            r21.busy = r11;
            r21.disabled = r11;
            r17.accessibilityState = r21;
            r23 = "chat.continue.action";
            r21 = Reflect.apply(r5, r1, [r23]);
            r17.accessibilityLabel = r21;
            r21 = r9[15];
            r17.style = r21;
            r22 = r20.jsx;
            r20 = r9[8];
            r21 = r20.default;
            r20 = {style: null, children: null};
            r24 = r9[16];
            r25 = r24.statusContinueText;
            r24 = [];
            r24[0] = r25;
            r25 = {color: null};
            r26 = r14.accent;
            r25.color = r26;
            r24[1] = r25;
            r20.style = r24;
            if (r11) { block = 1218; continue; }
            r23 = Reflect.apply(r5, r1, [r23]);
            block = 1227; continue;
          case 1218:
            r24 = "common.retrying";
            r23 = Reflect.apply(r5, r1, [r24]);
          case 1227:
            r20.children = r23;
            r20 = Reflect.apply(r22, r1, [r21, r20]);
            r17.children = r20;
            r2 = Reflect.apply(r19, r1, [r18, r17]);
          case 1247:
            r0 = 19;
            r4[r0] = r16;
            r0 = 20;
            r4[r0] = r15;
            r14 = r14.accent;
            r0 = 21;
            r4[r0] = r14;
            r0 = 22;
            r4[r0] = r13;
            r0 = 23;
            r4[r0] = r12;
            r0 = 24;
            r4[r0] = r11;
            r0 = 25;
            r4[r0] = r5;
            r0 = 26;
            r4[r0] = r2;
            r3 = r2;
          case 1311:
            r2 = r4[27];
            if (!(r2 === r10)) { block = 1349; continue; }
            r2 = r4[28];
            if (!(r2 === r8)) { block = 1349; continue; }
            r2 = r4[29];
            if (!(r2 === r7)) { block = 1349; continue; }
            r2 = r4[30];
            if (!(r2 === r3)) { block = 1349; continue; }
            r5 = r4[31];
            block = 1455; continue;
          case 1349:
            r2 = r9[9];
            r12 = r2.jsxs;
            r2 = r9[3];
            r11 = r2.View;
            r2 = {style: null, children: null};
            r13 = r9[16];
            r13 = r13.statusCopy;
            r2.style = r13;
            r13 = [];
            r13[0] = r10;
            r13[1] = r8;
            r13[2] = r7;
            r13[3] = r3;
            r2.children = r13;
            r2 = Reflect.apply(r12, r1, [r11, r2]);
            r0 = 27;
            r4[r0] = r10;
            r0 = 28;
            r4[r0] = r8;
            r0 = 29;
            r4[r0] = r7;
            r0 = 30;
            r4[r0] = r3;
            r0 = 31;
            r4[r0] = r2;
            r5 = r2;
          case 1455:
            r2 = r4[32];
            if (!(r2 === r6)) { block = 1477; continue; }
            r2 = r4[33];
            if (!(r2 === r5)) { block = 1477; continue; }
            r2 = r4[34];
            block = 1561; continue;
          case 1477:
            r3 = r9[9];
            r8 = r3.jsxs;
            r3 = r9[3];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[16];
            r9 = r9.statusRow;
            r3.style = r9;
            r9 = [];
            r9[0] = r6;
            r9[1] = r5;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 32;
            r4[r0] = r6;
            r0 = 33;
            r4[r0] = r5;
            r0 = 34;
            r4[r0] = r3;
            r2 = r3;
          case 1561:
            return r2;
        }
      }
    }, env);
  }

  // F17745 · _temp3
  function make17745(env) {
    return H.capture(function _temp3(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r3 = r0.pressed;
      r0 = env;
      r2 = r0[16];
      r1 = r2.statusContinue;
      r0 = [];
      r0[0] = r1;
      r1 = null;
      if (r3) {
        r1 = r2.statusContinuePressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F17746 · TurnErrorRow
  function make17746(env) {
    return H.capture(function TurnErrorRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r12 = r4[0];
            r3 = r4[1];
            r5 = r3[10];
            r1 = void 0;
            r5 = Reflect.apply(r12, r1, [r5]);
            r5 = r5.c;
            r0 = 15;
            r5 = Reflect.apply(r5, r1, [r0]);
            r11 = r6.item;
            r9 = r6.onContinue;
            r6 = r3[16];
            r6 = Reflect.apply(r12, r1, [r6]);
            r6 = r6.useT;
            r6 = Reflect.apply(r6, r1, []);
            r8 = r5[0];
            r7 = r11.errorCode;
            if (!(r8 === r7)) { block = 109; continue; }
            r8 = r5[1];
            r7 = r11.errorMessage;
            if (!(r8 === r7)) { block = 109; continue; }
            r7 = r5[2];
            if (!(r7 === r6)) { block = 109; continue; }
            r10 = r5[3];
            block = 185; continue;
          case 109:
            r7 = r3[20];
            r7 = Reflect.apply(r12, r1, [r7]);
            r13 = r7.formatTurnFailure;
            r8 = r11.errorMessage;
            r7 = r11.errorCode;
            r7 = Reflect.apply(r13, r1, [r8, r7, r6]);
            r8 = r11.errorCode;
            r0 = 0;
            r5[r0] = r8;
            r8 = r11.errorMessage;
            r0 = 1;
            r5[r0] = r8;
            r0 = 2;
            r5[r0] = r6;
            r0 = 3;
            r5[r0] = r7;
            r10 = r7;
          case 185:
            r7 = r11.errorMessage;
            r2 = null;
            if (!(r7 == r2)) { block = 201; continue; }
            r7 = "";
          case 201:
            r13 = "";
            r8 = r13;
            if (r10 === r7) { block = 228; continue; }
            r7 = r11.errorMessage;
            if (!(r7 == r2)) { block = 225; continue; }
            r7 = r13;
          case 225:
            r8 = r7;
          case 228:
            r13 = r5[4];
            r7 = r11.errorCode;
            if (!(r13 === r7)) { block = 256; continue; }
            r7 = r5[5];
            if (!(r7 === r6)) { block = 256; continue; }
            r7 = r5[6];
            block = 313; continue;
          case 256:
            r3 = r3[20];
            r3 = Reflect.apply(r12, r1, [r3]);
            r12 = r3.turnFailureTitle;
            r3 = r11.errorCode;
            r3 = Reflect.apply(r12, r1, [r3, r6]);
            r12 = r11.errorCode;
            r0 = 4;
            r5[r0] = r12;
            r0 = 5;
            r5[r0] = r6;
            r0 = 6;
            r5[r0] = r3;
            r7 = r3;
          case 313:
            r6 = r5[7];
            r3 = r11.errorCode;
            if (!(r6 === r3)) { block = 333; continue; }
            r6 = r5[8];
            block = 404; continue;
          case 333:
            r3 = r11.errorCode;
            if (!r3) { block = 358; continue; }
            r12 = r11.errorCode;
            r3 = "INTERRUPTED";
            if (!(r12 === r3)) { block = 362; continue; }
          case 358:
            r3 = {};
            block = 381; continue;
          case 362:
            r12 = {code: null};
            r13 = r11.errorCode;
            r12.code = r13;
            r3 = r12;
          case 381:
            r11 = r11.errorCode;
            r0 = 7;
            r5[r0] = r11;
            r0 = 8;
            r5[r0] = r3;
            r6 = r3;
          case 404:
            r3 = r5[9];
            if (!(r3 === r10)) { block = 450; continue; }
            r3 = r5[10];
            if (!(r3 === r9)) { block = 450; continue; }
            r3 = r5[11];
            if (!(r3 === r8)) { block = 450; continue; }
            r3 = r5[12];
            if (!(r3 === r7)) { block = 450; continue; }
            r3 = r5[13];
            if (!(r3 === r6)) { block = 450; continue; }
            r3 = r5[14];
            block = 554; continue;
          case 450:
            r11 = r4[9];
            r12 = r11.jsx;
            r11 = r4[14];
            r4 = {tone: "error", title: null, message: null};
            r4.title = r7;
            r4.message = r10;
            r16 = r4;
            r15 = r6;
            r13 = H.spread(r16, r15);
            H.own(r4, "raw", r8);
            H.own(r4, "onContinue", r9);
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r0 = 9;
            r5[r0] = r10;
            r0 = 10;
            r5[r0] = r9;
            r0 = 11;
            r5[r0] = r8;
            r0 = 12;
            r5[r0] = r7;
            r0 = 13;
            r5[r0] = r6;
            r0 = 14;
            r5[r0] = r4;
            r3 = r4;
          case 554:
            return r3;
        }
      }
    }, env);
  }

  // F17747 · MaxTokensRow
  function make17747(env) {
    return H.capture(function MaxTokensRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = r3[0];
            r2 = r3[1];
            r4 = r2[10];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 8;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = arg1;
            r7 = r6.onContinue;
            r2 = r2[16];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useT;
            r8 = Reflect.apply(r2, r1, []);
            r2 = r4[0];
            if (!(r2 === r8)) { block = 76; continue; }
            r6 = r4[1];
            block = 107; continue;
          case 76:
            r2 = r3[10];
            r2 = r2.maxTokens;
            r2 = Reflect.apply(r8, r1, [r2]);
            r0 = 0;
            r4[r0] = r8;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 107:
            r2 = r4[2];
            if (!(r2 === r8)) { block = 121; continue; }
            r5 = r4[3];
            block = 153; continue;
          case 121:
            r2 = r3[10];
            r2 = r2.maxTokensHint;
            r2 = Reflect.apply(r8, r1, [r2]);
            r0 = 2;
            r4[r0] = r8;
            r0 = 3;
            r4[r0] = r2;
            r5 = r2;
          case 153:
            r2 = r4[4];
            if (!(r2 === r7)) { block = 183; continue; }
            r2 = r4[5];
            if (!(r2 === r6)) { block = 183; continue; }
            r2 = r4[6];
            if (!(r2 === r5)) { block = 183; continue; }
            r2 = r4[7];
            block = 255; continue;
          case 183:
            r8 = r3[9];
            r9 = r8.jsx;
            r8 = r3[14];
            r3 = {tone: "warn", title: null, message: null, onContinue: null};
            r3.title = r6;
            r3.message = r5;
            r3.onContinue = r7;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 4;
            r4[r0] = r7;
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r3;
            r2 = r3;
          case 255:
            return r2;
        }
      }
    }, env);
  }

  // F17748 · CommandRow
  function make17748(env) {
    return H.capture(function CommandRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r6 = r15[0];
            r5 = r15[1];
            r7 = r5[10];
            r1 = void 0;
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.c;
            r0 = 32;
            r7 = Reflect.apply(r7, r1, [r0]);
            r8 = arg1;
            r14 = r8.item;
            r8 = r5[11];
            r8 = Reflect.apply(r6, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r11 = r8.colors;
            r5 = r5[16];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useT;
            r6 = Reflect.apply(r5, r1, []);
            r10 = r14.commandStatus;
            r9 = r14.commandResultKind;
            r8 = r7[0];
            r5 = r14.commandName;
            if (!(r8 === r5)) { block = 124; continue; }
            r5 = r7[1];
            if (!(r5 === r6)) { block = 124; continue; }
            r8 = r7[2];
            block = 180; continue;
          case 124:
            r5 = r14.commandName;
            r2 = null;
            if (!(r5 == r2)) { block = 151; continue; }
            r12 = r15[10];
            r12 = r12.commandFallback;
            r5 = Reflect.apply(r6, r1, [r12]);
          case 151:
            r12 = r14.commandName;
            r0 = 0;
            r7[r0] = r12;
            r0 = 1;
            r7[r0] = r6;
            r0 = 2;
            r7[r0] = r5;
            r8 = r5;
          case 180:
            r5 = "running";
            r3 = r10 === r5;
            r5 = "error";
            r4 = r9 === r5;
            r5 = r7[3];
            if (!(r5 === r4)) { block = 240; continue; }
            r9 = r7[4];
            r5 = r14.commandText;
            if (!(r9 === r5)) { block = 240; continue; }
            r5 = r7[5];
            if (!(r5 === r3)) { block = 240; continue; }
            r5 = r7[6];
            if (!(r5 === r6)) { block = 240; continue; }
            r17 = r7[7];
            block = 347; continue;
          case 240:
            if (r3) { block = 288; continue; }
            r5 = r14.commandText;
            if (r5) { block = 286; continue; }
            r10 = r15[10];
            if (r4) { block = 272; continue; }
            r9 = r10.commandDone;
            r9 = Reflect.apply(r6, r1, [r9]);
            block = 283; continue;
          case 272:
            r10 = r10.commandFailed;
            r9 = Reflect.apply(r6, r1, [r10]);
          case 283:
            r5 = r9;
          case 286:
            block = 303; continue;
          case 288:
            r9 = r15[10];
            r9 = r9.commandRunning;
            r5 = Reflect.apply(r6, r1, [r9]);
          case 303:
            r0 = 3;
            r7[r0] = r4;
            r9 = r14.commandText;
            r0 = 4;
            r7[r0] = r9;
            r0 = 5;
            r7[r0] = r3;
            r0 = 6;
            r7[r0] = r6;
            r0 = 7;
            r7[r0] = r5;
            r17 = r5;
          case 347:
            r2 = null;
            r5 = null;
            if (r3) { block = 396; continue; }
            r6 = r14.commandText;
            r5 = null;
            if (!r6) { block = 396; continue; }
            r10 = r14.commandText;
            r9 = r10.includes;
            r6 = "\n";
            r6 = Reflect.apply(r9, r10, [r6]);
            r5 = null;
            if (!r6) { block = 396; continue; }
            r5 = r14.commandText;
          case 396:
            r9 = void 0;
            if (!r4) { block = 406; continue; }
            r9 = r11.error;
          case 406:
            r6 = r7[8];
            if (!(r6 === r9)) { block = 420; continue; }
            r10 = r7[9];
            block = 475; continue;
          case 420:
            r6 = r15[9];
            r13 = r6.jsx;
            r6 = r15[7];
            r12 = r6.default;
            r6 = {kind: "command", color: null};
            r6.color = r9;
            r6 = Reflect.apply(r13, r1, [r12, r6]);
            r0 = 8;
            r7[r0] = r9;
            r0 = 9;
            r7[r0] = r6;
            r10 = r6;
          case 475:
            if (r4) { block = 485; continue; }
            r9 = r11.textSecondary;
            block = 490; continue;
          case 485:
            r9 = r11.error;
          case 490:
            r12 = r7[10];
            r6 = r11.textMuted;
            if (!(r12 === r6)) { block = 509; continue; }
            r13 = r7[11];
            block = 602; continue;
          case 509:
            r6 = r15[9];
            r16 = r6.jsx;
            r6 = r15[3];
            r12 = r6.View;
            r6 = {style: null};
            r18 = r15[16];
            r19 = r18.rowDot;
            r18 = [];
            r18[0] = r19;
            r19 = {backgroundColor: null};
            r20 = r11.textMuted;
            r19.backgroundColor = r20;
            r18[1] = r19;
            r6.style = r18;
            r6 = Reflect.apply(r16, r1, [r12, r6]);
            r12 = r11.textMuted;
            r0 = 10;
            r7[r0] = r12;
            r0 = 11;
            r7[r0] = r6;
            r13 = r6;
          case 602:
            if (r4) { block = 612; continue; }
            r16 = r11.textMuted;
            block = 617; continue;
          case 612:
            r16 = r11.error;
          case 617:
            r6 = r7[12];
            if (!(r6 === r16)) { block = 631; continue; }
            r12 = r7[13];
            block = 680; continue;
          case 631:
            r6 = r15[16];
            r18 = r6.rowSummary;
            r6 = [];
            r6[0] = r18;
            r18 = {color: null};
            r18.color = r16;
            r6[1] = r18;
            r0 = 12;
            r7[r0] = r16;
            r0 = 13;
            r7[r0] = r6;
            r12 = r6;
          case 680:
            r6 = r7[14];
            if (!(r6 === r17)) { block = 702; continue; }
            r6 = r7[15];
            if (!(r6 === r12)) { block = 702; continue; }
            r16 = r7[16];
            block = 768; continue;
          case 702:
            r6 = r15[9];
            r19 = r6.jsx;
            r6 = r15[8];
            r18 = r6.default;
            r6 = {style: null, numberOfLines: 1, children: null};
            r6.style = r12;
            r6.children = r17;
            r6 = Reflect.apply(r19, r1, [r18, r6]);
            r0 = 14;
            r7[r0] = r17;
            r0 = 15;
            r7[r0] = r12;
            r0 = 16;
            r7[r0] = r6;
            r16 = r6;
          case 768:
            r6 = r7[17];
            if (!(r6 === r16)) { block = 790; continue; }
            r6 = r7[18];
            if (!(r6 === r13)) { block = 790; continue; }
            r12 = r7[19];
            block = 856; continue;
          case 790:
            r6 = r15[9];
            r18 = r6.jsxs;
            r17 = r6.Fragment;
            r6 = {children: null};
            r19 = [];
            r19[0] = r13;
            r19[1] = r16;
            r6.children = r19;
            r6 = Reflect.apply(r18, r1, [r17, r6]);
            r0 = 17;
            r7[r0] = r16;
            r0 = 18;
            r7[r0] = r13;
            r0 = 19;
            r7[r0] = r6;
            r12 = r6;
          case 856:
            r13 = r7[20];
            r6 = r11.textSecondary;
            if (!(r13 === r6)) { block = 875; continue; }
            r13 = r7[21];
            block = 934; continue;
          case 875:
            r6 = r15[16];
            r16 = r6.commandBody;
            r6 = [];
            r6[0] = r16;
            r16 = {color: null};
            r17 = r11.textSecondary;
            r16.color = r17;
            r6[1] = r16;
            r11 = r11.textSecondary;
            r0 = 20;
            r7[r0] = r11;
            r0 = 21;
            r7[r0] = r6;
            r13 = r6;
          case 934:
            r11 = r7[22];
            r6 = r14.commandText;
            if (!(r11 === r6)) { block = 962; continue; }
            r6 = r7[23];
            if (!(r6 === r13)) { block = 962; continue; }
            r11 = r7[24];
            block = 1036; continue;
          case 962:
            r6 = r15[9];
            r17 = r6.jsx;
            r6 = r15[8];
            r16 = r6.default;
            r6 = {style: null, selectable: true, children: null};
            r6.style = r13;
            r18 = r14.commandText;
            r6.children = r18;
            r6 = Reflect.apply(r17, r1, [r16, r6]);
            r14 = r14.commandText;
            r0 = 22;
            r7[r0] = r14;
            r0 = 23;
            r7[r0] = r13;
            r0 = 24;
            r7[r0] = r6;
            r11 = r6;
          case 1036:
            r2 = r5 !== r2;
            r5 = r7[25];
            if (!(r5 === r12)) { block = 1094; continue; }
            r5 = r7[26];
            if (!(r5 === r11)) { block = 1094; continue; }
            r5 = r7[27];
            if (!(r5 === r2)) { block = 1094; continue; }
            r5 = r7[28];
            if (!(r5 === r10)) { block = 1094; continue; }
            r5 = r7[29];
            if (!(r5 === r9)) { block = 1094; continue; }
            r5 = r7[30];
            if (!(r5 === r8)) { block = 1094; continue; }
            r5 = r7[31];
            block = 1213; continue;
          case 1094:
            r6 = r15[9];
            r14 = r6.jsx;
            r13 = r15[11];
            r6 = {expandable: null, glyph: null, title: null, titleStyle: null, titleColor: null, middle: null, children: null};
            r6.expandable = r2;
            r6.glyph = r10;
            r6.title = r8;
            r15 = r15[16];
            r15 = r15.rowTitle;
            r6.titleStyle = r15;
            r6.titleColor = r9;
            r6.middle = r12;
            r6.children = r11;
            r6 = Reflect.apply(r14, r1, [r13, r6]);
            r0 = 25;
            r7[r0] = r12;
            r0 = 26;
            r7[r0] = r11;
            r0 = 27;
            r7[r0] = r2;
            r0 = 28;
            r7[r0] = r10;
            r0 = 29;
            r7[r0] = r9;
            r0 = 30;
            r7[r0] = r8;
            r0 = 31;
            r7[r0] = r6;
            r5 = r6;
          case 1213:
            return r5;
        }
      }
    }, env);
  }

  // F17749 · PhaseRow
  function make17749(env) {
    return H.capture(function PhaseRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r6 = r13[0];
            r3 = r13[1];
            r2 = r3[10];
            r1 = void 0;
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.c;
            r0 = 22;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = arg1;
            r2 = r2.mark;
            r5 = r3[11];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r5 = r5.colors;
            r3 = r3[16];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.useT;
            r6 = Reflect.apply(r3, r1, []);
            r7 = r4[0];
            r3 = r2.index;
            if (!(r7 === r3)) { block = 138; continue; }
            r7 = r4[1];
            r3 = r2.label;
            if (!(r7 === r3)) { block = 138; continue; }
            r7 = r4[2];
            r3 = r2.total;
            if (!(r7 === r3)) { block = 138; continue; }
            r3 = r4[3];
            if (!(r3 === r6)) { block = 138; continue; }
            r8 = r4[4];
            block = 237; continue;
          case 138:
            r7 = {index: null, total: null, label: null};
            r3 = r2.index;
            r7.index = r3;
            r3 = r2.total;
            r7.total = r3;
            r3 = r2.label;
            r7.label = r3;
            r3 = "chat.phase.a11y";
            r3 = Reflect.apply(r6, r1, [r3, r7]);
            r7 = r2.index;
            r0 = 0;
            r4[r0] = r7;
            r7 = r2.label;
            r0 = 1;
            r4[r0] = r7;
            r7 = r2.total;
            r0 = 2;
            r4[r0] = r7;
            r0 = 3;
            r4[r0] = r6;
            r0 = 4;
            r4[r0] = r3;
            r8 = r3;
          case 237:
            r6 = r4[5];
            r3 = r5.textMuted;
            if (!(r6 === r3)) { block = 256; continue; }
            r7 = r4[6];
            block = 365; continue;
          case 256:
            r10 = r13[9];
            r9 = r10.jsx;
            r3 = r13[3];
            r6 = r3.View;
            r3 = {style: null, children: null};
            r11 = r13[16];
            r11 = r11.leading;
            r3.style = r11;
            r12 = r10.jsx;
            r10 = r13[7];
            r11 = r10.default;
            r10 = {kind: "phase", color: null};
            r14 = r5.textMuted;
            r10.color = r14;
            r10 = Reflect.apply(r12, r1, [r11, r10]);
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r6, r3]);
            r6 = r5.textMuted;
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r3;
            r7 = r3;
          case 365:
            r6 = r4[7];
            r3 = r5.textMuted;
            if (!(r6 === r3)) { block = 384; continue; }
            r9 = r4[8];
            block = 443; continue;
          case 384:
            r3 = r13[16];
            r6 = r3.rowSummary;
            r3 = [];
            r3[0] = r6;
            r6 = {color: null};
            r10 = r5.textMuted;
            r6.color = r10;
            r3[1] = r6;
            r6 = r5.textMuted;
            r0 = 7;
            r4[r0] = r6;
            r0 = 8;
            r4[r0] = r3;
            r9 = r3;
          case 443:
            r6 = r4[9];
            r3 = r2.label;
            if (!(r6 === r3)) { block = 470; continue; }
            r3 = r4[10];
            if (!(r3 === r9)) { block = 470; continue; }
            r6 = r4[11];
            block = 546; continue;
          case 470:
            r3 = r13[9];
            r11 = r3.jsx;
            r3 = r13[8];
            r10 = r3.default;
            r3 = {style: null, numberOfLines: 1, children: null};
            r3.style = r9;
            r12 = r2.label;
            r3.children = r12;
            r3 = Reflect.apply(r11, r1, [r10, r3]);
            r10 = r2.label;
            r0 = 9;
            r4[r0] = r10;
            r0 = 10;
            r4[r0] = r9;
            r0 = 11;
            r4[r0] = r3;
            r6 = r3;
          case 546:
            r9 = r4[12];
            r3 = r5.textMuted;
            if (!(r9 === r3)) { block = 565; continue; }
            r9 = r4[13];
            block = 624; continue;
          case 565:
            r3 = r13[16];
            r10 = r3.timeText;
            r3 = [];
            r3[0] = r10;
            r10 = {color: null};
            r11 = r5.textMuted;
            r10.color = r11;
            r3[1] = r10;
            r5 = r5.textMuted;
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r3;
            r9 = r3;
          case 624:
            r11 = r2.index;
            r10 = r2.total;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r5 = r2.concat;
            r3 = "/";
            r2 = "";
            r3 = Reflect.apply(r5, r2, [r11, r3, r10]);
            r2 = r4[14];
            if (!(r2 === r9)) { block = 684; continue; }
            r2 = r4[15];
            if (!(r2 === r3)) { block = 684; continue; }
            r5 = r4[16];
            block = 746; continue;
          case 684:
            r2 = r13[9];
            r11 = r2.jsx;
            r2 = r13[8];
            r10 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r9;
            r2.children = r3;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r0 = 14;
            r4[r0] = r9;
            r0 = 15;
            r4[r0] = r3;
            r0 = 16;
            r4[r0] = r2;
            r5 = r2;
          case 746:
            r2 = r4[17];
            if (!(r2 === r8)) { block = 787; continue; }
            r2 = r4[18];
            if (!(r2 === r7)) { block = 787; continue; }
            r2 = r4[19];
            if (!(r2 === r6)) { block = 787; continue; }
            r2 = r4[20];
            if (!(r2 === r5)) { block = 787; continue; }
            r2 = r4[21];
            block = 928; continue;
          case 787:
            r12 = r13[9];
            r10 = r12.jsx;
            r11 = r13[3];
            r9 = r11.View;
            r3 = {style: null, children: null};
            r14 = r13[16];
            r13 = r14.rowWrap;
            r3.style = r13;
            r13 = r12.jsxs;
            r12 = r11.View;
            r11 = {style: null, accessible: true, accessibilityLabel: null, children: null};
            r14 = r14.row;
            r11.style = r14;
            r11.accessibilityLabel = r8;
            r14 = [];
            r14[0] = r7;
            r14[1] = r6;
            r14[2] = r5;
            r11.children = r14;
            r11 = Reflect.apply(r13, r1, [r12, r11]);
            r3.children = r11;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 17;
            r4[r0] = r8;
            r0 = 18;
            r4[r0] = r7;
            r0 = 19;
            r4[r0] = r6;
            r0 = 20;
            r4[r0] = r5;
            r0 = 21;
            r4[r0] = r3;
            r2 = r3;
          case 928:
            return r2;
        }
      }
    }, env);
  }

  // F17750 · WakeRow
  function make17750(env) {
    return H.capture(function WakeRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r9 = r16[0];
            r5 = r16[1];
            r6 = r5[10];
            r2 = void 0;
            r6 = Reflect.apply(r9, r2, [r6]);
            r6 = r6.c;
            r0 = 23;
            r7 = Reflect.apply(r6, r2, [r0]);
            r6 = arg1;
            r14 = r6.item;
            r6 = r5[11];
            r6 = Reflect.apply(r9, r2, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r2, []);
            r13 = r6.colors;
            r6 = r5[16];
            r6 = Reflect.apply(r9, r2, [r6]);
            r6 = r6.useT;
            r8 = Reflect.apply(r6, r2, []);
            r10 = r7[0];
            r6 = r14.time;
            if (!(r10 === r6)) { block = 107; continue; }
            r6 = r7[1];
            block = 368; continue;
          case 107:
            r10 = r14.time;
            r0 = 0;
            r3 = r10 > r0;
            r20 = "";
            r10 = r20;
            if (!r3) { block = 348; continue; }
            r11 = globalThis;
            r17 = H.globalValue("Date");
            r26 = r14.time;
            r15 = void 0;
            r27 = r15;
            r12 = Reflect.construct(r17, [r26]);
            r15 = H.isObject(r12) ? r12 : r15;
            r12 = r15.getHours;
            r12 = Reflect.apply(r12, r15, []);
            r1 = 10;
            r3 = r12 < r1;
            r19 = r20;
            if (!r3) { block = 190; continue; }
            r19 = "0";
          case 190:
            r17 = H.globalValue("Date");
            r26 = r14.time;
            r15 = void 0;
            r27 = r15;
            r12 = Reflect.construct(r17, [r26]);
            r15 = H.isObject(r12) ? r12 : r15;
            r12 = r15.getHours;
            r18 = Reflect.apply(r12, r15, []);
            r17 = H.globalValue("Date");
            r26 = r14.time;
            r15 = void 0;
            r27 = r15;
            r12 = Reflect.construct(r17, [r26]);
            r15 = H.isObject(r12) ? r12 : r15;
            r12 = r15.getMinutes;
            r12 = Reflect.apply(r12, r15, []);
            r3 = r12 < r1;
            r17 = r20;
            if (!r3) { block = 280; continue; }
            r17 = "0";
          case 280:
            r21 = H.globalValue("Date");
            r26 = r14.time;
            r15 = void 0;
            r27 = r15;
            r12 = Reflect.construct(r21, [r26]);
            r15 = H.isObject(r12) ? r12 : r15;
            r12 = r15.getMinutes;
            r22 = Reflect.apply(r12, r15, []);
            r11 = H.globalValue("HermesInternal");
            r12 = r11.concat;
            r24 = ":";
            r27 = r20;
            r26 = r19;
            r25 = r18;
            r23 = r17;
            r10 = Reflect.apply(r12, r27, [r26, r25, r24, r23, r22]);
          case 348:
            r11 = r14.time;
            r7[r0] = r11;
            r0 = 1;
            r7[r0] = r10;
            r6 = r10;
          case 368:
            r11 = r7[2];
            r10 = r13.textSecondary;
            if (!(r11 === r10)) { block = 387; continue; }
            r12 = r7[3];
            block = 458; continue;
          case 387:
            r10 = r16[9];
            r10 = r10.jsx;
            r5 = r5[13];
            r5 = Reflect.apply(r9, r2, [r5]);
            r9 = r5.IconClockOutline16;
            r5 = {size: 14, color: null};
            r11 = r13.textSecondary;
            r5.color = r11;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r9 = r13.textSecondary;
            r0 = 2;
            r7[r0] = r9;
            r0 = 3;
            r7[r0] = r5;
            r12 = r5;
          case 458:
            r5 = r7[4];
            if (!(r5 === r8)) { block = 472; continue; }
            r11 = r7[5];
            block = 498; continue;
          case 472:
            r5 = "misc.structural.wake";
            r5 = Reflect.apply(r8, r2, [r5]);
            r0 = 4;
            r7[r0] = r8;
            r0 = 5;
            r7[r0] = r5;
            r11 = r5;
          case 498:
            r5 = r7[6];
            if (!(r5 === r6)) { block = 525; continue; }
            r8 = r7[7];
            r5 = r13.textMuted;
            if (!(r8 === r5)) { block = 525; continue; }
            r10 = r7[8];
            block = 639; continue;
          case 525:
            r8 = "";
            r5 = null;
            if (r6 === r8) { block = 610; continue; }
            r8 = r16[9];
            r15 = r8.jsx;
            r8 = r16[8];
            r9 = r8.default;
            r8 = {style: null, children: null};
            r17 = r16[16];
            r18 = r17.timeText;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r19 = r13.textMuted;
            r18.color = r19;
            r17[1] = r18;
            r8.style = r17;
            r8.children = r6;
            r5 = Reflect.apply(r15, r2, [r9, r8]);
          case 610:
            r0 = 6;
            r7[r0] = r6;
            r6 = r13.textMuted;
            r0 = 7;
            r7[r0] = r6;
            r0 = 8;
            r7[r0] = r5;
            r10 = r5;
          case 639:
            r6 = r7[9];
            r5 = r14.text;
            if (!(r6 === r5)) { block = 658; continue; }
            r9 = r7[10];
            block = 720; continue;
          case 658:
            r5 = r14.text;
            r3 = typeof r5 === "string";
            if (!(typeof r5 === "string")) { block = 698; continue; }
            r6 = r14.text;
            r5 = r6.trim;
            r6 = Reflect.apply(r5, r6, []);
            r5 = "";
            r3 = r6 !== r5;
          case 698:
            r5 = r14.text;
            r0 = 9;
            r7[r0] = r5;
            r0 = 10;
            r7[r0] = r3;
            r9 = r3;
          case 720:
            r6 = r7[11];
            r5 = r13.textSecondary;
            if (!(r6 === r5)) { block = 739; continue; }
            r6 = r7[12];
            block = 798; continue;
          case 739:
            r5 = r16[16];
            r8 = r5.wakeBody;
            r5 = [];
            r5[0] = r8;
            r8 = {color: null};
            r15 = r13.textSecondary;
            r8.color = r15;
            r5[1] = r8;
            r8 = r13.textSecondary;
            r0 = 11;
            r7[r0] = r8;
            r0 = 12;
            r7[r0] = r5;
            r6 = r5;
          case 798:
            r8 = r7[13];
            r5 = r14.text;
            if (!(r8 === r5)) { block = 825; continue; }
            r5 = r7[14];
            if (!(r5 === r6)) { block = 825; continue; }
            r8 = r7[15];
            block = 897; continue;
          case 825:
            r5 = r16[9];
            r17 = r5.jsx;
            r5 = r16[8];
            r15 = r5.default;
            r5 = {style: null, selectable: true, children: null};
            r5.style = r6;
            r18 = r14.text;
            r5.children = r18;
            r5 = Reflect.apply(r17, r2, [r15, r5]);
            r14 = r14.text;
            r0 = 13;
            r7[r0] = r14;
            r0 = 14;
            r7[r0] = r6;
            r0 = 15;
            r7[r0] = r5;
            r8 = r5;
          case 897:
            r6 = r7[16];
            r5 = r13.textSecondary;
            if (!(r6 === r5)) { block = 959; continue; }
            r5 = r7[17];
            if (!(r5 === r12)) { block = 959; continue; }
            r5 = r7[18];
            if (!(r5 === r11)) { block = 959; continue; }
            r5 = r7[19];
            if (!(r5 === r10)) { block = 959; continue; }
            r5 = r7[20];
            if (!(r5 === r9)) { block = 959; continue; }
            r5 = r7[21];
            if (!(r5 === r8)) { block = 959; continue; }
            r5 = r7[22];
            block = 1118; continue;
          case 959:
            r17 = r16[9];
            r15 = r17.jsx;
            r6 = r16[3];
            r14 = r6.View;
            r6 = {style: null, children: null};
            r18 = r16[16];
            r18 = r18.rowWrap;
            r6.style = r18;
            r18 = r17.jsx;
            r17 = r16[11];
            r16 = {glyph: null, title: null, titleColor: null, middle: null, expandable: null, children: null};
            r16.glyph = r12;
            r16.title = r11;
            r19 = r13.textSecondary;
            r16.titleColor = r19;
            r16.middle = r10;
            r16.expandable = r9;
            r16.children = r8;
            r16 = Reflect.apply(r18, r2, [r17, r16]);
            r6.children = r16;
            r6 = Reflect.apply(r15, r2, [r14, r6]);
            r13 = r13.textSecondary;
            r0 = 16;
            r7[r0] = r13;
            r0 = 17;
            r7[r0] = r12;
            r0 = 18;
            r7[r0] = r11;
            r0 = 19;
            r7[r0] = r10;
            r0 = 20;
            r7[r0] = r9;
            r0 = 21;
            r7[r0] = r8;
            r0 = 22;
            r7[r0] = r6;
            r5 = r6;
          case 1118:
            return r5;
        }
      }
    }, env);
  }

  // F28186 · t10
  function make28186(env) {
    return H.capture(function t10(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[16];
      r3 = r2.row;
      r0 = [];
      r0[0] = r3;
      r3 = r1;
      if (r1) {
        r5 = env;
        r4 = {backgroundColor: null};
        r5 = r5[2];
        r5 = r5.surface;
        r4.backgroundColor = r5;
        r3 = r4;
      }
      r0[1] = r3;
      if (r1) {
        r1 = r2.rowPressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F28187 · t11
  function make28187(env) {
    return H.capture(function t11() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[0];
      if (r1) {
        r3 = r2[1];
        r2 = env.p;
        r2 = r2[12];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F28188 · t2
  function make28188(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[4];
      r3 = r4.current;
      if (r3) {
        r0 = r2[5];
        r3 = !r0;
      }
      r0 = r2[5];
      r4.current = r0;
      if (r3) {
        r3 = r2[2];
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, []);
      }
      if (!(r0)) {
        r3 = r2[3];
        r2 = r2[0];
        r2 = r2.id;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28189 · onPress
  function make28189(env) {
    return H.capture(function onPress() {
      const value = env[1];
      const value2 = env[6];
      const get_from = value2.from;
      return value(get_from);
    }, env);
  }

  // F28190 · t1
  function make28190(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[2];
      r3 = globalThis;
      r5 = H.globalValue("Date");
      r2 = r5.now;
      r2 = Reflect.apply(r2, r5, []);
      r7 = r4 - r2;
      r1 = 1;
      r0 = 0;
      r2 = r1;
      if (!(r7 <= r0)) {
        r5 = H.globalValue("Math");
        r4 = r5.max;
        r6 = H.globalValue("Math");
        r3 = r6.ceil;
        r0 = 1000;
        r0 = r7 / r0;
        r3 = Reflect.apply(r3, r6, [r0]);
        r2 = Reflect.apply(r4, r5, [r1, r3]);
      }
      return r2;
    }, env);
  }

  // F28191 · t2
  function make28191(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = env;
      r2 = r7[1];
      if (r2) {
        r3 = r7[0];
        r4 = r3.delayMs;
        r2 = null;
        if (!(r4 == r2)) {
          r3 = r3.delayMs;
          r0 = 0;
          if (!(r3 <= r0)) {
            r5 = r7[2];
            r4 = globalThis;
            r6 = H.globalValue("Date");
            r3 = r6.now;
            r3 = Reflect.apply(r3, r6, []);
            r10 = r5 - r3;
            r1 = 1;
            r8 = r1;
            if (!(r10 <= r0)) {
              r6 = H.globalValue("Math");
              r5 = r6.max;
              r9 = H.globalValue("Math");
              r3 = r9.ceil;
              r0 = 1000;
              r0 = r10 / r0;
              r3 = Reflect.apply(r3, r9, [r0]);
              r8 = Reflect.apply(r5, r6, [r1, r3]);
            }
            r3 = H.scope(env);
            r5 = make34669(r7);
            r6 = H.scope(null);
            r6[0] = r8;
            r7 = r7[3];
            r2 = void 0;
            r6 = make37711(r6);
            r6 = Reflect.apply(r7, r2, [r6]);
            r4 = H.globalValue("setInterval");
            r1 = 250;
            r4 = Reflect.apply(r4, r2, [r5, r1]);
            r3[0] = r4;
            r3 = make34670(r3);
            return r3;
          }
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F28192 · onPress
  function make28192(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[1];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      if (!(r2)) {
        return r0;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r4 = Reflect.apply(r2, r3, []);
      r3 = r4.then;
      r2 = r1[0];
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r4.then;
      r2 = r1[2];
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r3.catch;
      r1 = make34671(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F34669 · update
  function make34669(env) {
    return H.capture(function update() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r6 = r4[2];
      r3 = globalThis;
      r7 = H.globalValue("Date");
      r5 = r7.now;
      r5 = Reflect.apply(r5, r7, []);
      r9 = r6 - r5;
      r1 = 1;
      r0 = 0;
      r5 = r1;
      if (!(r9 <= r0)) {
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r8 = H.globalValue("Math");
        r3 = r8.ceil;
        r0 = 1000;
        r0 = r9 / r0;
        r3 = Reflect.apply(r3, r8, [r0]);
        r5 = Reflect.apply(r6, r7, [r1, r3]);
      }
      r3 = H.scope(null);
      r3[0] = r5;
      r4 = r4[3];
      r2 = void 0;
      r3 = make37711(r3);
      r3 = Reflect.apply(r4, r2, [r3]);
      return r2;
    }, env);
  }

  // F34670
  function make34670(env) {
    return H.capture(function fn34670() {
      const global_clearInterval = H.globalValue("clearInterval");
      const value = env[0];
      return global_clearInterval(value);
    }, env);
  }

  // F34671
  function make34671(env) {
    return H.capture(function fn34671() {
      const value = env[3];
      return value(false);
    }, env);
  }

  // F37711
  function make37711(env) {
    return H.capture(function fn37711(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = env;
      r0 = r0[0];
      if (!(!(r1 === r0))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make2635(void 0);
};
