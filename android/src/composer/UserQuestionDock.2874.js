// Metro 2874 · UserQuestionDock
module.exports = function(H) {
  // F2875
  function make2875(env) {
    return H.capture(function module2874(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_useCardMaxHeight = make18615(scope);
      scope[18] = fn_useCardMaxHeight;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18616(scope);
      exports.useCardMaxHeight = fn_useCardMaxHeight;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      scope[5] = imported7;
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
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      scope[9] = "（跳过）";
      scope[10] = 24;
      scope[11] = 144;
      scope[12] = 520;
      scope[13] = 120;
      scope[14] = 240;
      scope[15] = 100;
      const get_4 = 0.4;
      scope[16] = get_4;
      scope[17] = 96;
      const value19 = dependencies[9];
      const imported13 = metroRequire(value19);
      const get_codeFontFamily = imported13.codeFontFamily;
      const value20 = get_codeFontFamily("android");
      const value21 = new RegExp("\\s*(?:\\((?:recommended|推荐)\\)|（(?:recommended|推荐)）)\\s*$", "i");
      scope[19] = value21;
      const get_StyleSheet = imported7.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value22 = {card: null, header: null, headingBlock: null, collapseToggle: null, collapseToggleText: null, chevronDown: null, chevronUp: null, togglePressed: null, eyebrow: null, title: null, titleScroll: null, body: null, detail: null, codeBlock: null, codeText: null, links: null, link: null, linkText: null, options: null, option: null, optionSelected: null, number: null, numberText: null, checkboxSlot: null, checkbox: null, optionLine: null, optionLabel: null, badge: null, optionDescription: null, customRow: null, customRowActive: null, customIcon: null, customInput: null, footerSection: null, error: null, footer: null, pager: null, pagerButton: null, progress: null, footerActions: null, secondaryButton: null, secondaryText: null, primaryButton: null, primaryText: null, disabled: null};
      const value23 = {marginHorizontal: 12, marginBottom: 6, paddingBottom: 10, borderRadius: 20, borderCurve: "continuous", overflow: "hidden", flexDirection: "column"};
      value22.card = value23;
      const value24 = {flexShrink: 0, flexDirection: "row", alignItems: "flex-start", paddingTop: 20, paddingLeft: 24, paddingRight: 16};
      value22.header = value24;
      const value25 = {flex: 1, minWidth: 0};
      value22.headingBlock = value25;
      const value26 = {flexDirection: "row", alignItems: "center", gap: 2, flexShrink: 0, paddingLeft: 8};
      value22.collapseToggle = value26;
      const value27 = {fontSize: 14, lineHeight: 20};
      value22.collapseToggleText = value27;
      const value28 = {transform: null};
      const value29 = [];
      const value30 = {rotate: "90deg"};
      value29[0] = value30;
      value28.transform = value29;
      value22.chevronDown = value28;
      const value31 = {transform: null};
      const value32 = [];
      const value33 = {rotate: "-90deg"};
      value32[0] = value33;
      value31.transform = value32;
      value22.chevronUp = value31;
      const value34 = {opacity: 0.6};
      value22.togglePressed = value34;
      const value35 = {fontSize: 11, lineHeight: 16, marginBottom: 5};
      value22.eyebrow = value35;
      const value36 = {fontSize: 16, lineHeight: 22, fontWeight: "500"};
      value22.title = value36;
      const value37 = {flexGrow: 0};
      value22.titleScroll = value37;
      const value38 = {flexShrink: 1};
      value22.body = value38;
      const value39 = {fontSize: 14, lineHeight: 24, marginLeft: 24, marginRight: 16, marginBottom: 8};
      value22.detail = value39;
      const value40 = {marginLeft: 24, marginRight: 16, marginBottom: 8, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 10};
      value22.codeBlock = value40;
      const value41 = {fontSize: 13, lineHeight: 20, fontFamily: null};
      value41.fontFamily = value20;
      value22.codeText = value41;
      const value42 = {flexDirection: "row", flexWrap: "wrap", gap: 8, marginLeft: 24, marginRight: 16, marginBottom: 8};
      value22.links = value42;
      const value43 = {flexShrink: 1, maxWidth: "100%", minHeight: 32, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 6, justifyContent: "center"};
      value22.link = value43;
      const value44 = {fontSize: 14, lineHeight: 20};
      value22.linkText = value44;
      const value45 = {marginTop: 8, paddingHorizontal: 12, gap: 1};
      value22.options = value45;
      const value46 = {flexDirection: "row", alignItems: "flex-start", gap: 8, minHeight: 40, paddingTop: 8, paddingBottom: 8, paddingLeft: 8, paddingRight: 12, borderRadius: 12, borderCurve: "continuous", borderWidth: 1, borderColor: "transparent"};
      value22.option = value46;
      const value47 = {};
      value22.optionSelected = value47;
      const value48 = {width: 20, height: 20, borderRadius: 4, marginTop: 2, alignItems: "center", justifyContent: "center"};
      value22.number = value48;
      const value49 = {fontSize: 12, lineHeight: 18, fontWeight: "500"};
      value22.numberText = value49;
      const value50 = {width: 20, height: 20, marginTop: 2, alignItems: "center", justifyContent: "center"};
      value22.checkboxSlot = value50;
      const value51 = {width: 14, height: 14, borderRadius: 4, borderWidth: null, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet2 = imported7.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value51.borderWidth = get_hairlineWidth;
      value22.checkbox = value51;
      const value52 = {flex: 1, minWidth: 0, flexDirection: "row", flexWrap: "wrap", alignItems: "baseline", columnGap: 6, rowGap: 2};
      value22.optionLine = value52;
      const value53 = {fontSize: 14, lineHeight: 24, fontWeight: "500"};
      value22.optionLabel = value53;
      const value54 = {fontSize: 11, lineHeight: 18, fontWeight: "600", borderRadius: 4, paddingHorizontal: 4};
      value22.badge = value54;
      const value55 = {fontSize: 14, lineHeight: 24};
      value22.optionDescription = value55;
      const value56 = {flexDirection: "row", alignItems: "flex-start", gap: 8, minHeight: 40, paddingTop: 8, paddingBottom: 8, paddingLeft: 8, paddingRight: 12, borderRadius: 12, borderCurve: "continuous", borderWidth: 1, borderColor: "transparent"};
      value22.customRow = value56;
      const value57 = {};
      value22.customRowActive = value57;
      const value58 = {width: 20, height: 20, marginTop: 2, alignItems: "center", justifyContent: "center"};
      value22.customIcon = value58;
      const value59 = {flex: 1, minWidth: 0, fontSize: 14, lineHeight: 24, paddingTop: 0, paddingBottom: 0, textAlignVertical: "top"};
      value22.customInput = value59;
      const value60 = {flexShrink: 0};
      value22.footerSection = value60;
      const value61 = {fontSize: 11, lineHeight: 16, paddingLeft: 18, paddingRight: 10, marginTop: 4};
      value22.error = value61;
      const value62 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 12, paddingLeft: 18, paddingRight: 10};
      value22.footer = value62;
      const value63 = {flexDirection: "row", alignItems: "center", gap: 6, flexShrink: 1, minWidth: 0};
      value22.pager = value63;
      const value64 = {width: 24, height: 24, alignItems: "center", justifyContent: "center"};
      value22.pagerButton = value64;
      const value65 = {fontSize: 14, lineHeight: 24, fontWeight: "500", flexShrink: 1, minWidth: 0};
      value22.progress = value65;
      const value66 = {flexDirection: "row", flexShrink: 1, minWidth: 0, alignItems: "center", gap: 12};
      value22.footerActions = value66;
      const value67 = {flexShrink: 1, minWidth: 0, height: 36, borderRadius: 12, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 14, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet3 = imported7.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value67.borderWidth = get_hairlineWidth2;
      value22.secondaryButton = value67;
      const value68 = {fontSize: 14, lineHeight: 22, maxWidth: "100%"};
      value22.secondaryText = value68;
      const value69 = {flexShrink: 1, minWidth: 0, height: 36, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 14, alignItems: "center", justifyContent: "center"};
      value22.primaryButton = value69;
      const value70 = {fontSize: 14, lineHeight: 22, fontWeight: "500", maxWidth: "100%"};
      value22.primaryText = value70;
      const value71 = {opacity: 0.4};
      value22.disabled = value71;
      const value72 = Reflect.apply(get_create, get_StyleSheet, [value22]);
      scope[20] = value72;
      return void 0;
    }, env);
  }

  // F18615 · useCardMaxHeight
  function make18615(env) {
    return H.capture(function useCardMaxHeight() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r11 = env;
      r5 = H.scope(env);
      r6 = r11[5];
      r6 = r6.useWindowDimensions;
      r2 = void 0;
      r6 = Reflect.apply(r6, r2, []);
      r8 = r6.height;
      r5[0] = r8;
      r6 = r11[4];
      r7 = r6.useState;
      r0 = 0;
      r7 = Reflect.apply(r7, r2, [r0]);
      r12 = r7;
      r9 = H.begin(r12);
      r7 = r12;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r7 = r9;
      r3 = r7 === r2;
      r7 = void 0;
      if (!(r3)) {
        r7 = r10;
      }
      r5[1] = r7;
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r4 = r13 === r2;
        r10 = void 0;
        r3 = r4;
        if (!(r4)) {
          r10 = r12;
          r3 = r4;
        }
      }
      r5[2] = r10;
      if (!(r3)) {
        H.close(r9, false);
      }
      r12 = r6.useEffect;
      r10 = [];
      r9 = make29402(r5);
      r9 = Reflect.apply(r12, r2, [r9, r10]);
      r9 = r6.useRef;
      r9 = Reflect.apply(r9, r2, [r8]);
      r5[3] = r9;
      r10 = r6.useEffect;
      r6 = [];
      r6[0] = r7;
      r6[1] = r8;
      r5 = make29403(r5);
      r5 = Reflect.apply(r10, r2, [r5, r6]);
      r6 = globalThis;
      r12 = H.globalValue("Math");
      r10 = r12.min;
      r3 = r11[12];
      r13 = H.globalValue("Math");
      r5 = r13.round;
      r1 = 0.6;
      r1 = r8 * r1;
      r5 = Reflect.apply(r5, r13, [r1]);
      r5 = Reflect.apply(r10, r12, [r3, r5]);
      if (!(r7 <= r0)) {
        r9 = r9.current;
        r2 = r11[15];
        r0 = r9 - r2;
        r10 = r8;
        if (!(r10 < r0)) {
          r10 = r8 - r7;
        }
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r2 = r11[14];
        r9 = H.globalValue("Math");
        r6 = r9.min;
        r4 = r11[13];
        r0 = r10 - r4;
        r6 = Reflect.apply(r6, r9, [r3, r0]);
        r6 = Reflect.apply(r7, r8, [r2, r6]);
        return r6;
      }
      return r5;
    }, env);
  }

  // F18616 · UserQuestionDock
  function make18616(env) {
    return H.capture(function UserQuestionDock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r41 = H.scope(env);
            r10 = arg1;
            r11 = r10.pending;
            r10 = r10.onSubmit;
            r41[0] = r10;
            r4 = void 0;
            r41[1] = r4;
            r41[2] = r4;
            r41[3] = r4;
            r41[4] = r4;
            r41[5] = r4;
            r41[6] = r4;
            r41[7] = r4;
            r41[8] = r4;
            r41[9] = r4;
            r41[10] = r4;
            r41[11] = r4;
            r41[12] = r4;
            r41[13] = r4;
            r41[14] = r4;
            r41[15] = r4;
            r41[16] = r4;
            r41[17] = r4;
            r41[18] = r4;
            r41[19] = r4;
            r41[20] = r4;
            r41[21] = r4;
            r8 = null;
            r6 = r11 == r8;
            r47 = void 0;
            if (r6) { block = 124; continue; }
            r47 = r11.questions;
          case 124:
            if (!(r47 == r8)) { block = 132; continue; }
            r47 = [];
          case 132:
            r32 = env;
            r41[1] = r47;
            r38 = r32[0];
            r37 = r32[1];
            r10 = r37[11];
            r10 = Reflect.apply(r38, r4, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r4, []);
            r44 = r10.colors;
            r41[2] = r44;
            r10 = r37[12];
            r10 = Reflect.apply(r38, r4, [r10]);
            r10 = r10.useT;
            r48 = Reflect.apply(r10, r4, []);
            r41[3] = r48;
            r10 = r32[18];
            r17 = Reflect.apply(r10, r4, []);
            r46 = globalThis;
            r13 = H.globalValue("Math");
            r12 = r13.max;
            r6 = r32[17];
            r14 = H.globalValue("Math");
            r10 = r14.round;
            r5 = r32[16];
            r1 = r17 * r5;
            r10 = Reflect.apply(r10, r14, [r1]);
            r29 = Reflect.apply(r12, r13, [r6, r10]);
            r13 = r32[4];
            r10 = r13.useState;
            r2 = 0;
            r12 = Reflect.apply(r10, r4, [r2]);
            r14 = r12;
            r10 = H.begin(r14);
            r12 = r14;
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r15 = r10;
            r6 = r15 === r4;
            r49 = void 0;
            if (r6) { block = 295; continue; }
            r49 = r12;
          case 295:
            r41[4] = r49;
            r12 = void 0;
            if (r6) { block = 329; continue; }
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r15 = r10;
            r5 = r15 === r4;
            r12 = void 0;
            r6 = r5;
            if (r5) { block = 329; continue; }
            r12 = r14;
            r6 = r5;
          case 329:
            r41[5] = r12;
            if (r6) { block = 339; continue; }
            H.close(r10, false);
          case 339:
            r12 = r13.useState;
            r10 = [];
            r10 = Reflect.apply(r12, r4, [r10]);
            r15 = r10;
            r12 = H.begin(r15);
            r10 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r10 = r12;
            r6 = r10 === r4;
            r10 = void 0;
            if (r6) { block = 381; continue; }
            r10 = r14;
          case 381:
            r41[6] = r10;
            r14 = void 0;
            if (r6) { block = 415; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r16 = r12;
            r5 = r16 === r4;
            r14 = void 0;
            r6 = r5;
            if (r5) { block = 415; continue; }
            r14 = r15;
            r6 = r5;
          case 415:
            r41[7] = r14;
            if (r6) { block = 425; continue; }
            H.close(r12, false);
          case 425:
            r12 = r13.useState;
            r6 = false;
            r14 = Reflect.apply(r12, r4, [r6]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r16 = r12;
            r5 = r16 === r4;
            r35 = void 0;
            if (r5) { block = 465; continue; }
            r35 = r14;
          case 465:
            r41[8] = r35;
            r14 = void 0;
            if (r5) { block = 499; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r16 = r12;
            r7 = r16 === r4;
            r14 = void 0;
            r5 = r7;
            if (r7) { block = 499; continue; }
            r14 = r15;
            r5 = r7;
          case 499:
            r41[9] = r14;
            if (r5) { block = 509; continue; }
            H.close(r12, false);
          case 509:
            r12 = r13.useState;
            r51 = "";
            r14 = Reflect.apply(r12, r4, [r51]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r16 = r12;
            r5 = r16 === r4;
            r26 = void 0;
            if (r5) { block = 551; continue; }
            r26 = r14;
          case 551:
            r14 = void 0;
            if (r5) { block = 581; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r16 = r12;
            r7 = r16 === r4;
            r14 = void 0;
            r5 = r7;
            if (r7) { block = 581; continue; }
            r14 = r15;
            r5 = r7;
          case 581:
            r41[10] = r14;
            if (r5) { block = 591; continue; }
            H.close(r12, false);
          case 591:
            r12 = r13.useState;
            r14 = Reflect.apply(r12, r4, [r8]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r16 = r12;
            r5 = r16 === r4;
            r19 = void 0;
            if (r5) { block = 629; continue; }
            r19 = r14;
          case 629:
            r14 = void 0;
            if (r5) { block = 659; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r16 = r12;
            r7 = r16 === r4;
            r14 = void 0;
            r5 = r7;
            if (r7) { block = 659; continue; }
            r14 = r15;
            r5 = r7;
          case 659:
            r41[11] = r14;
            if (r5) { block = 669; continue; }
            H.close(r12, false);
          case 669:
            r12 = r13.useState;
            r14 = Reflect.apply(r12, r4, [r6]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r16 = r12;
            r5 = r16 === r4;
            r16 = void 0;
            if (r5) { block = 707; continue; }
            r16 = r14;
          case 707:
            r14 = void 0;
            if (r5) { block = 737; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r18 = r12;
            r7 = r18 === r4;
            r14 = void 0;
            r5 = r7;
            if (r7) { block = 737; continue; }
            r14 = r15;
            r5 = r7;
          case 737:
            r41[12] = r14;
            if (r5) { block = 747; continue; }
            H.close(r12, false);
          case 747:
            r12 = r13.useRef;
            r12 = Reflect.apply(r12, r4, [r6]);
            r41[13] = r12;
            r12 = r13.useRef;
            r12 = Reflect.apply(r12, r4, [r51]);
            r41[14] = r12;
            r14 = [];
            r14[0] = r11;
            r14[1] = r49;
            r15 = r41[0];
            r14[2] = r15;
            r15 = make29413(r41);
            r14[3] = r15;
            r20 = r32[5];
            r18 = H.pilot.codeexQuestionActions;
            r14 = Reflect.apply(r18, r4, [r13, r20, r14]);
            r15 = r14[0];
            r41[0] = r15;
            r41[22] = r14;
            r18 = r13.useEffect;
            r6 = r11 == r8;
            r20 = void 0;
            if (r6) { block = 852; continue; }
            r20 = r11.rpcId;
          case 852:
            r15 = make29404(r41);
            r14 = [];
            r14[0] = r20;
            r20 = r47.length;
            r14[1] = r20;
            r14 = Reflect.apply(r18, r4, [r15, r14]);
            r18 = r13.useEffect;
            r15 = [];
            r15[0] = r49;
            r14 = make29405(r41);
            r14 = Reflect.apply(r18, r4, [r14, r15]);
            r25 = r47[r49];
            r41[15] = r25;
            r53 = r10[r49];
            r41[16] = r53;
            r14 = r13.useMemo;
            r13 = [];
            r13[0] = r10;
            r10 = r47.length;
            r13[1] = r10;
            r10 = make29406(r41);
            r10 = Reflect.apply(r14, r4, [r10, r13]);
            if (!r11) { block = 962; continue; }
            if (!r25) { block = 962; continue; }
            if (r53) { block = 964; continue; }
          case 962:
            return r8;
          case 964:
            r11 = r53.custom;
            r12.current = r11;
            r12 = r25.detailFormat;
            r11 = "code";
            r6 = r12 === r11;
            if (r6) { block = 1007; continue; }
            r12 = r25.detailFormat;
            r11 = "diff";
            r6 = r12 === r11;
          case 1007:
            r13 = r25.links;
            if (!(r13 == r8)) { block = 1021; continue; }
            r13 = [];
          case 1021:
            r12 = r13.filter;
            r11 = make29407(r4);
            r30 = Reflect.apply(r12, r13, [r11]);
            r55 = {minHeight: null, maxHeight: null, height: null};
            r7 = r32[10];
            r55.minHeight = r7;
            r5 = r32[11];
            r55.maxHeight = r5;
            r12 = r53.custom;
            r11 = r7;
            if (r12 === r51) { block = 1121; continue; }
            r9 = r19 == r8;
            r12 = void 0;
            if (r9) { block = 1118; continue; }
            r15 = H.globalValue("Math");
            r14 = r15.min;
            r18 = H.globalValue("Math");
            r13 = r18.max;
            r13 = Reflect.apply(r13, r18, [r7, r19]);
            r12 = Reflect.apply(r14, r15, [r5, r13]);
          case 1118:
            r11 = r12;
          case 1121:
            r55.height = r11;
            r11 = r47.length;
            r1 = 1;
            r0 = r11 - r1;
            r45 = r49 === r0;
            r41[17] = r45;
            r42 = r53.skipped;
            if (r42) { block = 1168; continue; }
            r11 = r53.selected;
            r11 = r11.length;
            r42 = r11 > r2;
          case 1168:
            if (r42) { block = 1190; continue; }
            r12 = r53.custom;
            r11 = r12.trim;
            r11 = Reflect.apply(r11, r12, []);
            r42 = r11 !== r51;
          case 1190:
            if (!r45) { block = 1196; continue; }
            r42 = r10;
          case 1196:
            r43 = make29408(r41);
            r41[18] = r43;
            r10 = make29410(r41);
            r41[19] = r10;
            r10 = make29411(r41);
            r41[20] = r10;
            r10 = H.scope(r41);
            r10[0] = r4;
            r11 = r32[2];
            r12 = r11.default;
            r11 = make35273(r10);
            r11 = Reflect.apply(r12, r4, [r11]);
            r10[0] = r11;
            r10 = make35274(r10);
            r41[21] = r10;
            if (r45) { block = 1280; continue; }
            r10 = "chat.question.next";
            r39 = Reflect.apply(r48, r4, [r10]);
            block = 1306; continue;
          case 1280:
            if (r35) { block = 1294; continue; }
            r10 = "chat.question.submit";
            r10 = Reflect.apply(r48, r4, [r10]);
            block = 1303; continue;
          case 1294:
            r11 = "chat.question.submitting";
            r10 = Reflect.apply(r48, r4, [r11]);
          case 1303:
            r39 = r10;
          case 1306:
            r36 = r32[8];
            r12 = r36.jsxs;
            r15 = r32[5];
            r11 = r15.View;
            r10 = {style: null, accessibilityLiveRegion: "polite", children: null};
            r40 = r32[20];
            r14 = r40.card;
            r13 = [];
            r13[0] = r14;
            r14 = {backgroundColor: null, maxHeight: null};
            r18 = r44.inputBg;
            r14.backgroundColor = r18;
            r14.maxHeight = r17;
            r13[1] = r14;
            r10.style = r13;
            r17 = r36.jsxs;
            r14 = r15.View;
            r13 = {style: null, children: null};
            r18 = r40.header;
            r13.style = r18;
            r20 = r36.jsxs;
            r19 = r15.View;
            r18 = {style: null, children: null};
            r21 = r40.headingBlock;
            r18.style = r21;
            r21 = r25.header;
            r22 = null;
            if (!r21) { block = 1515; continue; }
            r24 = r36.jsx;
            r21 = r32[7];
            r23 = r21.default;
            r21 = {style: null, children: null};
            r28 = r40.eyebrow;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r31 = r44.textMuted;
            r28.color = r31;
            r27[1] = r28;
            r21.style = r27;
            r27 = r25.header;
            r21.children = r27;
            r22 = Reflect.apply(r24, r4, [r23, r21]);
          case 1515:
            r21 = [];
            r21[0] = r22;
            r24 = r36.jsx;
            r23 = r15.ScrollView;
            r22 = {style: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", children: null};
            r28 = r40.titleScroll;
            r27 = [];
            r27[0] = r28;
            r28 = {maxHeight: null};
            r28.maxHeight = r29;
            r27[1] = r28;
            r22.style = r27;
            r29 = r36.jsx;
            r34 = r32[7];
            r28 = r34.default;
            r27 = {style: null, numberOfLines: null, children: null};
            r33 = r40.title;
            r31 = [];
            r31[0] = r33;
            r33 = {color: null};
            r50 = r44.text;
            r33.color = r50;
            r31[1] = r33;
            r27.style = r31;
            r5 = void 0;
            if (!r16) { block = 1644; continue; }
            r5 = r1;
          case 1644:
            r27.numberOfLines = r5;
            r31 = r25.question;
            r27.children = r31;
            r27 = Reflect.apply(r29, r4, [r28, r27]);
            r22.children = r27;
            r22 = Reflect.apply(r24, r4, [r23, r22]);
            r21[1] = r22;
            r18.children = r21;
            r19 = Reflect.apply(r20, r4, [r19, r18]);
            r18 = [];
            r18[0] = r19;
            r21 = r36.jsxs;
            r31 = r32[3];
            r20 = r31.default;
            r19 = {accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, hitSlop: 8, onPress: null, style: null, children: null};
            r22 = {expanded: null};
            r5 = !r16;
            r22.expanded = r5;
            r19.accessibilityState = r22;
            if (r16) { block = 1751; continue; }
            r22 = "chat.question.collapse";
            r22 = Reflect.apply(r48, r4, [r22]);
            block = 1760; continue;
          case 1751:
            r23 = "chat.question.expand";
            r22 = Reflect.apply(r48, r4, [r23]);
          case 1760:
            r19.accessibilityLabel = r22;
            r22 = make29414(r41);
            r19.onPress = r22;
            r22 = make29415(r32);
            r19.style = r22;
            r24 = r36.jsx;
            r23 = r34.default;
            r22 = {style: null, children: null};
            r28 = r40.collapseToggleText;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r29 = r44.textSecondary;
            r28.color = r29;
            r27[1] = r28;
            r22.style = r27;
            if (r16) { block = 1849; continue; }
            r27 = "chat.question.collapse";
            r27 = Reflect.apply(r48, r4, [r27]);
            block = 1858; continue;
          case 1849:
            r28 = "chat.question.expand";
            r27 = Reflect.apply(r48, r4, [r28]);
          case 1858:
            r22.children = r27;
            r23 = Reflect.apply(r24, r4, [r23, r22]);
            r22 = [];
            r22[0] = r23;
            r27 = r36.jsx;
            r23 = r37[14];
            r23 = Reflect.apply(r38, r4, [r23]);
            r24 = r23.SpringRotate;
            r0 = -90;
            if (!r16) { block = 1908; continue; }
            r0 = 90;
          case 1908:
            r23 = {degrees: null, children: null};
            r23.degrees = r0;
            r33 = r36.jsx;
            r28 = r37[15];
            r28 = Reflect.apply(r38, r4, [r28]);
            r29 = r28.IconChevronRightOutline14;
            r28 = {size: 14, color: null};
            r50 = r44.textSecondary;
            r28.color = r50;
            r28 = Reflect.apply(r33, r4, [r29, r28]);
            r23.children = r28;
            r23 = Reflect.apply(r27, r4, [r24, r23]);
            r22[1] = r23;
            r19.children = r22;
            r19 = Reflect.apply(r21, r4, [r20, r19]);
            r18[1] = r19;
            r13.children = r18;
            r14 = Reflect.apply(r17, r4, [r14, r13]);
            r13 = [];
            r13[0] = r14;
            r14 = null;
            if (r16) { block = 3944; continue; }
            r17 = r36.jsxs;
            r16 = r36.Fragment;
            r20 = r36.jsxs;
            r19 = r15.ScrollView;
            r18 = {style: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", nestedScrollEnabled: true, children: null};
            r21 = r40.body;
            r18.style = r21;
            r21 = r25.detail;
            r22 = null;
            if (!r21) { block = 2274; continue; }
            r27 = r36.jsx;
            if (r6) { block = 2145; continue; }
            r23 = r34.default;
            r21 = {style: null, children: null};
            r28 = r40.detail;
            r24 = [];
            r24[0] = r28;
            r28 = {color: null};
            r29 = r44.textSecondary;
            r28.color = r29;
            r24[1] = r28;
            r21.style = r24;
            r24 = r25.detail;
            r21.children = r24;
            r21 = Reflect.apply(r27, r4, [r23, r21]);
            block = 2271; continue;
          case 2145:
            r24 = r15.View;
            r23 = {style: null, children: null};
            r29 = r40.codeBlock;
            r28 = [];
            r28[0] = r29;
            r29 = {backgroundColor: null};
            r33 = r44.surface;
            r29.backgroundColor = r33;
            r28[1] = r29;
            r23.style = r28;
            r33 = r36.jsx;
            r29 = r34.default;
            r28 = {style: null, children: null};
            r52 = r40.codeText;
            r50 = [];
            r50[0] = r52;
            r52 = {color: null};
            r54 = r44.text;
            r52.color = r54;
            r50[1] = r52;
            r28.style = r50;
            r50 = r25.detail;
            r28.children = r50;
            r28 = Reflect.apply(r33, r4, [r29, r28]);
            r23.children = r28;
            r21 = Reflect.apply(r27, r4, [r24, r23]);
          case 2271:
            r22 = r21;
          case 2274:
            r21 = [];
            r21[0] = r22;
            r22 = r30.length;
            r6 = r22 > r2;
            r22 = null;
            if (!r6) { block = 2347; continue; }
            r27 = r36.jsx;
            r24 = r15.View;
            r23 = {style: null, children: null};
            r28 = r40.links;
            r23.style = r28;
            r29 = r30.map;
            r28 = make29416(r41);
            r28 = Reflect.apply(r29, r30, [r28]);
            r23.children = r28;
            r22 = Reflect.apply(r27, r4, [r24, r23]);
          case 2347:
            r21[1] = r22;
            r24 = r36.jsxs;
            r23 = r15.View;
            r22 = {style: null, children: null};
            r27 = r40.options;
            r22.style = r27;
            r28 = r25.options;
            if (!(r28 == r8)) { block = 2391; continue; }
            r28 = [];
          case 2391:
            r27 = r28.map;
            r25 = make29417(r41);
            r27 = Reflect.apply(r27, r28, [r25]);
            r25 = [];
            r25[0] = r27;
            r29 = r36.jsxs;
            r28 = r15.View;
            r27 = r40.customRow;
            r30 = [];
            r30[0] = r27;
            r33 = r53.custom;
            r27 = r33.trim;
            r27 = Reflect.apply(r27, r33, []);
            r33 = r27 !== r51;
            if (!r33) { block = 2506; continue; }
            r50 = r40.customRowActive;
            r27 = [];
            r27[0] = r50;
            r50 = {backgroundColor: null, borderColor: null};
            r52 = r44.surface;
            r50.backgroundColor = r52;
            r52 = r44.menuBorder;
            r50.borderColor = r52;
            r27[1] = r50;
            r33 = r27;
          case 2506:
            r52 = make29412(r41);
            r27 = {style: null, children: null};
            r30[1] = r33;
            r27.style = r30;
            r50 = r36.jsx;
            r33 = r15.View;
            r30 = {style: null, children: null};
            r54 = r40.customIcon;
            r30.style = r54;
            r57 = r36.jsx;
            r54 = r37[15];
            r54 = Reflect.apply(r38, r4, [r54]);
            r56 = r54.IconEditOutline16;
            r54 = {size: 12, color: null};
            r58 = r44.textMuted;
            r54.color = r58;
            r54 = Reflect.apply(r57, r4, [r56, r54]);
            r30.children = r54;
            r33 = Reflect.apply(r50, r4, [r33, r30]);
            r30 = [];
            r30[0] = r33;
            r50 = r36.jsx;
            r32 = r32[6];
            r33 = r32.default;
            r32 = {style: null, value: null, onChangeText: null, onContentSizeChange: null, placeholder: null, placeholderTextColor: null, editable: null, multiline: true, scrollEnabled: true};
            r56 = r40.customInput;
            r54 = [];
            r54[0] = r56;
            r54[1] = r55;
            r55 = {color: null};
            r56 = r44.text;
            r55.color = r56;
            r54[2] = r55;
            r32.style = r54;
            r53 = r53.custom;
            r32.value = r53;
            r32.onChangeText = r52;
            r52 = make29418(r41);
            r32.onContentSizeChange = r52;
            r52 = "chat.question.placeholder";
            r52 = Reflect.apply(r48, r4, [r52]);
            r32.placeholder = r52;
            r52 = r44.placeholder;
            r32.placeholderTextColor = r52;
            r6 = !r35;
            r32.editable = r6;
            r32 = Reflect.apply(r50, r4, [r33, r32]);
            r30[1] = r32;
            r27.children = r30;
            r27 = Reflect.apply(r29, r4, [r28, r27]);
            r25[1] = r27;
            r22.children = r25;
            r22 = Reflect.apply(r24, r4, [r23, r22]);
            r21[2] = r22;
            r18.children = r21;
            r19 = Reflect.apply(r20, r4, [r19, r18]);
            r18 = [];
            r18[0] = r19;
            r21 = r36.jsxs;
            r20 = r15.View;
            r19 = {style: null, children: null};
            r22 = r40.footerSection;
            r19.style = r22;
            r23 = null;
            if (!r26) { block = 2876; continue; }
            r25 = r36.jsx;
            r24 = r34.default;
            r22 = {style: null, children: null};
            r28 = r40.error;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r29 = r44.error;
            r28.color = r29;
            r27[1] = r28;
            r22.style = r27;
            r22.children = r26;
            r23 = Reflect.apply(r25, r4, [r24, r22]);
          case 2876:
            r22 = [];
            r22[0] = r23;
            r25 = r36.jsxs;
            r24 = r15.View;
            r23 = {style: null, children: null};
            r26 = r40.footer;
            r23.style = r26;
            r28 = r36.jsxs;
            r27 = r15.View;
            r26 = {style: null, children: null};
            r29 = r40.pager;
            r26.style = r29;
            r32 = r36.jsx;
            r30 = r31.default;
            r29 = r40.pagerButton;
            r33 = [];
            r33[0] = r29;
            r50 = r49 === r2;
            r52 = r50;
            if (r50) { block = 2973; continue; }
            r52 = r35;
          case 2973:
            if (!r52) { block = 2981; continue; }
            r52 = r40.disabled;
          case 2981:
            r29 = {style: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r33[1] = r52;
            r29.style = r33;
            if (r50) { block = 3005; continue; }
            r50 = r35;
          case 3005:
            r33 = make29409(r41);
            r29.disabled = r50;
            r50 = "chat.question.prev";
            r50 = Reflect.apply(r48, r4, [r50]);
            r29.accessibilityLabel = r50;
            r29.onPress = r33;
            r52 = r36.jsx;
            r33 = r37[15];
            r33 = Reflect.apply(r38, r4, [r33]);
            r50 = r33.IconArrowLeftOutline18;
            r33 = {size: 18, color: null};
            r53 = r44.textMuted;
            r33.color = r53;
            r33 = Reflect.apply(r52, r4, [r50, r33]);
            r29.children = r33;
            r30 = Reflect.apply(r32, r4, [r30, r29]);
            r29 = [];
            r29[0] = r30;
            r33 = r36.jsx;
            r32 = r34.default;
            r30 = {style: null, numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.85, children: null};
            r52 = r40.progress;
            r50 = [];
            r50[0] = r52;
            r52 = {color: null};
            r53 = r44.textSecondary;
            r52.color = r53;
            r50[1] = r52;
            r30.style = r50;
            r50 = r49 + r1;
            r49 = r47.length;
            r46 = H.globalValue("HermesInternal");
            r47 = r46.concat;
            r46 = " / ";
            r46 = Reflect.apply(r47, r51, [r50, r46, r49]);
            r30.children = r46;
            r30 = Reflect.apply(r33, r4, [r32, r30]);
            r29[1] = r30;
            r33 = r36.jsx;
            r32 = r31.default;
            r30 = r40.pagerButton;
            r46 = [];
            r46[0] = r30;
            r47 = r45;
            if (r45) { block = 3231; continue; }
            r47 = r35;
          case 3231:
            if (!r47) { block = 3239; continue; }
            r47 = r40.disabled;
          case 3239:
            r30 = {style: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r46[1] = r47;
            r30.style = r46;
            if (r45) { block = 3263; continue; }
            r45 = r35;
          case 3263:
            r30.disabled = r45;
            r45 = "chat.question.next";
            r45 = Reflect.apply(r48, r4, [r45]);
            r30.accessibilityLabel = r45;
            r30.onPress = r43;
            r46 = r36.jsx;
            r43 = r37[15];
            r43 = Reflect.apply(r38, r4, [r43]);
            r45 = r43.IconChevronRightOutline14;
            r43 = {size: 14, color: null};
            r47 = r44.textMuted;
            r43.color = r47;
            r43 = Reflect.apply(r46, r4, [r45, r43]);
            r30.children = r43;
            r30 = Reflect.apply(r33, r4, [r32, r30]);
            r29[2] = r30;
            r26.children = r29;
            r27 = Reflect.apply(r28, r4, [r27, r26]);
            r26 = [];
            r26[0] = r27;
            r29 = r36.jsxs;
            r28 = r15.View;
            r27 = {style: null, children: null};
            r30 = r40.footerActions;
            r27.style = r30;
            r33 = r36.jsx;
            r32 = r31.default;
            r30 = r40.secondaryButton;
            r45 = [];
            r45[0] = r30;
            r30 = {borderColor: null};
            r43 = r44.border;
            r30.borderColor = r43;
            r45[1] = r30;
            r46 = r35;
            if (!r35) { block = 3441; continue; }
            r46 = r40.disabled;
          case 3441:
            r43 = r41[22];
            r43 = r43[1];
            r30 = {style: null, disabled: null, accessibilityRole: "button", onPress: null, children: null};
            r45[2] = r46;
            r30.style = r45;
            r30.disabled = r35;
            r30.onPress = r43;
            r46 = r36.jsx;
            r45 = r34.default;
            r43 = {style: null, numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.85, children: null};
            r49 = r40.secondaryText;
            r47 = [];
            r47[0] = r49;
            r49 = {color: null};
            r50 = r44.text;
            r49.color = r50;
            r47[1] = r49;
            r43.style = r47;
            r47 = "chat.question.skip";
            r47 = Reflect.apply(r48, r4, [r47]);
            r50 = r41[22];
            r50 = r50[2];
            if (!r50) { block = 3555; continue; }
            r47 = r50;
          case 3555:
            r43.children = r47;
            r43 = Reflect.apply(r46, r4, [r45, r43]);
            r30.children = r43;
            r43 = r41[22];
            r45 = r43[3];
            if (!r45) { block = 3592; continue; }
            r32 = r45;
            r45 = r43[4];
            r45 = Reflect.apply(r45, r4, [r30]);
          case 3592:
            r32 = Reflect.apply(r33, r4, [r32, r30]);
            r30 = [];
            r30[0] = r32;
            r33 = r36.jsx;
            r32 = r31.default;
            r31 = r40.primaryButton;
            r43 = [];
            r43[0] = r31;
            r31 = {backgroundColor: null};
            r44 = r44.primary;
            r31.backgroundColor = r44;
            r43[1] = r31;
            r44 = !r42;
            if (!r42) { block = 3658; continue; }
            r44 = r35;
          case 3658:
            if (!r44) { block = 3666; continue; }
            r44 = r40.disabled;
          case 3666:
            r31 = {style: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, children: null};
            r43[2] = r44;
            r31.style = r43;
            r43 = !r42;
            if (!r42) { block = 3693; continue; }
            r43 = r35;
          case 3693:
            r31.disabled = r43;
            r31.accessibilityLabel = r39;
            r43 = !r42;
            if (!r42) { block = 3710; continue; }
            r43 = r35;
          case 3710:
            r42 = {disabled: null, busy: null};
            r42.disabled = r43;
            r42.busy = r35;
            r31.accessibilityState = r42;
            r41 = make29419(r41);
            r31.onPress = r41;
            r36 = r36.jsx;
            if (r35) { block = 3825; continue; }
            r35 = r34.default;
            r34 = {style: null, numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.85, children: null};
            r41 = r40.primaryText;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r42 = r37[17];
            r42 = Reflect.apply(r38, r4, [r42]);
            r42 = r42.ink;
            r42 = r42.onDark;
            r41.color = r42;
            r40[1] = r41;
            r34.style = r40;
            r34.children = r39;
            r34 = Reflect.apply(r36, r4, [r35, r34]);
            block = 3872; continue;
          case 3825:
            r35 = r15.ActivityIndicator;
            r15 = {size: "small", color: null};
            r37 = r37[17];
            r37 = Reflect.apply(r38, r4, [r37]);
            r37 = r37.ink;
            r37 = r37.onDark;
            r15.color = r37;
            r34 = Reflect.apply(r36, r4, [r35, r15]);
          case 3872:
            r15 = {children: null};
            r31.children = r34;
            r31 = Reflect.apply(r33, r4, [r32, r31]);
            r30[1] = r31;
            r27.children = r30;
            r27 = Reflect.apply(r29, r4, [r28, r27]);
            r26[1] = r27;
            r23.children = r26;
            r23 = Reflect.apply(r25, r4, [r24, r23]);
            r22[1] = r23;
            r19.children = r22;
            r19 = Reflect.apply(r21, r4, [r20, r19]);
            r18[1] = r19;
            r15.children = r18;
            r14 = Reflect.apply(r17, r4, [r16, r15]);
          case 3944:
            r13[1] = r14;
            r10.children = r13;
            r10 = Reflect.apply(r12, r4, [r11, r10]);
            return r10;
        }
      }
    }, env);
  }

  // F29402
  function make29402(env) {
    return H.capture(function fn29402() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[5];
      const get_Keyboard = value.Keyboard;
      const get_addListener = get_Keyboard.addListener;
      const value2 = make35263(env);
      const value3 = Reflect.apply(get_addListener, get_Keyboard, ["keyboardDidShow", value2]);
      scope[0] = value3;
      const get_Keyboard2 = value.Keyboard;
      const get_addListener2 = get_Keyboard2.addListener;
      const value4 = make35264(env);
      const value5 = Reflect.apply(get_addListener2, get_Keyboard2, ["keyboardDidHide", value4]);
      scope[1] = value5;
      const value6 = get_p[0];
      const value7 = get_p[1];
      const value8 = value7[10];
      const value9 = value6(value8);
      const get_subscribeKeyboardDockSettled = value9.subscribeKeyboardDockSettled;
      const value10 = make35265(env);
      const value11 = get_subscribeKeyboardDockSettled(value10);
      scope[2] = value11;
      return make35266(scope);
    }, env);
  }

  // F29403
  function make29403(env) {
    return H.capture(function fn29403() {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[1];
      r0 = 0;
      if (!(!(r3 === r0))) {
        r3 = r2[3];
        r2 = r2[0];
        r3.current = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29404
  function make29404(env) {
    return H.capture(function fn29404() {
      const value = env[5];
      value(0);
      const value2 = env[9];
      value2(false);
      const value3 = env[10];
      value3("");
      const value4 = env[11];
      value4(null);
      const value5 = env[12];
      value5(false);
      const value6 = env[7];
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value7 = {length: null};
      const value8 = env[1];
      const get_length = value8.length;
      value7.length = get_length;
      const value9 = make35267(void 0);
      const value10 = Reflect.apply(get_from, global_Array, [value7, value9]);
      value6(value10);
      return void 0;
    }, env);
  }

  // F29405
  function make29405(env) {
    return H.capture(function fn29405() {
      const value = env[11];
      value(null);
      return void 0;
    }, env);
  }

  // F29406
  function make29406(env) {
    return H.capture(function fn29406() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[6];
      r2 = r4.length;
      r1 = r1[1];
      r1 = r1.length;
      r1 = r2 === r1;
      if (r1) {
        r3 = r4.every;
        r0 = void 0;
        r2 = make35268(r0);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F29407
  function make29407(env) {
    return H.capture(function fn29407(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = arg1;
      r2 = r0.url;
      r0 = false;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r2 = Reflect.apply(r1, r2, []);
        r1 = r2.toLowerCase;
        r4 = Reflect.apply(r1, r2, []);
        r2 = r4.startsWith;
        r1 = "http://";
        r1 = Reflect.apply(r2, r4, [r1]);
        if (!(r1)) {
          r3 = r4.startsWith;
          r2 = "https://";
          r1 = Reflect.apply(r3, r4, [r2]);
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F29408 · goNext
  function make29408(env) {
    return H.capture(function goNext() {
      const value = env[5];
      const value2 = make35269(env);
      return value(value2);
    }, env);
  }

  // F29409 · goPrev
  function make29409(env) {
    return H.capture(function goPrev() {
      const value = env[5];
      const value2 = make35270(void 0);
      return value(value2);
    }, env);
  }

  // F29410 · replaceAt
  function make29410(env) {
    return H.capture(function replaceAt(arg1, arg2) {
    }, env);
  }

  // F29411 · choose
  function make29411(env) {
    return H.capture(function choose(arg1) {
    }, env);
  }

  // F29412 · typeCustom
  function make29412(env) {
    return H.capture(function typeCustom(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[19];
      r6 = r2[4];
      r4 = r2[15];
      r4 = r4.multiSelect;
      if (!(r4)) {
        r7 = [];
      } else {
        r4 = r2[16];
        r7 = r4.selected;
      }
      r4 = arg1;
      r5 = {selected: null, custom: null, skipped: false};
      r5.selected = r7;
      r5.custom = r4;
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r3 = H.scope(null);
      r3[0] = r6;
      r3[1] = r5;
      r5 = r2[7];
      r0 = void 0;
      r3 = make35271(r3);
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = "";
      if (!(!(r4 === r3))) {
        r4 = r2[11];
        r1 = null;
        r4 = Reflect.apply(r4, r0, [r1]);
      }
      r2 = r2[10];
      r2 = Reflect.apply(r2, r0, [r3]);
      return r0;
    }, env);
  }

  // F29413 · skipQuestion
  function make29413(env) {
    return H.capture(function skipQuestion() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[8];
      if (!(r3)) {
        r5 = r2[6];
        r4 = r5.map;
        r3 = make35275(r2);
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r2[7];
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r4]);
        r5 = r2[10];
        r3 = "";
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = r2[4];
        r5 = r2[1];
        r5 = r5.length;
        r0 = 1;
        r0 = r5 - r0;
        if (!(r3 < r0)) {
          r3 = r2[21];
          r3 = Reflect.apply(r3, r1, [r4]);
          return r1;
        }
        r3 = r2[18];
        if (!(typeof r3 === "function")) {
          r6 = "Trying to call a non-function";
          r3 = H.invalid(r6);
        }
        r3 = r2[5];
        r2 = make35269(r2);
        r2 = Reflect.apply(r3, r1, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29414 · onPress
  function make29414(env) {
    return H.capture(function onPress() {
      const value = env[12];
      const value2 = make35276(void 0);
      return value(value2);
    }, env);
  }

  // F29415 · style
  function make29415(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[20];
      r3 = r2.collapseToggle;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.togglePressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29416
  function make29416(env) {
    return H.capture(function fn29416(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r10 = env;
      r7 = H.scope(env);
      r1 = arg1;
      r7[0] = r1;
      r6 = env.p;
      r5 = r6[8];
      r4 = r5.jsx;
      r2 = r6[3];
      r3 = r2.default;
      r2 = {accessibilityRole: "link", accessibilityLabel: null, onPress: null, style: null, children: null};
      r8 = r1.label;
      r2.accessibilityLabel = r8;
      r7 = make35277(r7);
      r2.onPress = r7;
      r7 = make35278(r10);
      r2.style = r7;
      r8 = r5.jsx;
      r5 = r6[7];
      r7 = r5.default;
      r5 = {style: null, children: null};
      r6 = r6[20];
      r9 = r6.linkText;
      r6 = [];
      r6[0] = r9;
      r9 = {color: null};
      r10 = r10[2];
      r10 = r10.accent;
      r9.color = r10;
      r6[1] = r9;
      r5.style = r6;
      r9 = r1.label;
      if (!(r9)) {
        r9 = r1.url;
      }
      r6 = arg2;
      r5.children = r9;
      r0 = void 0;
      r5 = Reflect.apply(r8, r0, [r7, r5]);
      r2.children = r5;
      r8 = r1.url;
      r1 = globalThis;
      r5 = H.globalValue("String");
      r7 = Reflect.apply(r5, r0, [r6]);
      r1 = H.globalValue("HermesInternal");
      r6 = r1.concat;
      r5 = "-";
      r1 = "";
      r1 = Reflect.apply(r6, r1, [r8, r5, r7]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F29417
  function make29417(env) {
    return H.capture(function fn29417(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      r21 = env;
      r8 = H.scope(env);
      r2 = arg1;
      r8[0] = r2;
      r3 = r21[16];
      r5 = r3.selected;
      r4 = r5.includes;
      r3 = r2.label;
      r24 = Reflect.apply(r4, r5, [r3]);
      r11 = env.p;
      r7 = r2.label;
      r6 = r11[19];
      r3 = r6.test;
      r3 = Reflect.apply(r3, r6, [r7]);
      if (!(r3)) {
        r12 = {label: null, recommended: false};
        r12.label = r7;
      } else {
        r3 = {label: null, recommended: true};
        r5 = r7.replace;
        r4 = "";
        r4 = Reflect.apply(r5, r7, [r6, r4]);
        r3.label = r4;
        r12 = r3;
      }
      r7 = r24;
      if (r24) {
        r3 = r21[15];
        r3 = r3.multiSelect;
        r7 = !r3;
      }
      r14 = r11[8];
      r5 = r14.jsxs;
      r3 = r11[3];
      r4 = r3.default;
      r16 = r11[20];
      r3 = r16.option;
      r6 = [];
      r6[0] = r3;
      if (r7) {
        r9 = r16.optionSelected;
        r3 = [];
        r3[0] = r9;
        r9 = {backgroundColor: null, borderColor: null};
        r10 = r21[2];
        r13 = r10.surface;
        r9.backgroundColor = r13;
        r10 = r10.menuBorder;
        r9.borderColor = r10;
        r3[1] = r9;
        r7 = r3;
      }
      r3 = {style: null, feedbackDisabled: null, disabled: null, accessibilityRole: null, accessibilityState: null, onPress: null, children: null};
      r6[1] = r7;
      r3.style = r6;
      r6 = r21[15];
      r9 = r6.multiSelect;
      r7 = !r9;
      if (!(r9)) {
        r7 = r24;
      }
      if (r7) {
        r7 = r21[17];
      }
      r3.feedbackDisabled = r7;
      r10 = r21[8];
      r3.disabled = r10;
      r7 = r6.multiSelect;
      r9 = "radio";
      if (r7) {
        r9 = "checkbox";
      }
      r7 = arg2;
      r3.accessibilityRole = r9;
      r9 = {checked: null, disabled: null};
      r9.checked = r24;
      r9.disabled = r10;
      r3.accessibilityState = r9;
      r8 = make35279(r8);
      r3.onPress = r8;
      r8 = r6.multiSelect;
      r17 = r14.jsx;
      r13 = r11[5];
      r15 = r13.View;
      r6 = {style: null, children: null};
      if (!(r8)) {
        r9 = r16.number;
        r8 = [];
        r8[0] = r9;
        r9 = {backgroundColor: null};
        r18 = r21[2];
        r10 = r18.surface;
        r9.backgroundColor = r10;
        r8[1] = r9;
        r6.style = r8;
        r10 = r14.jsx;
        r8 = r11[7];
        r9 = r8.default;
        r8 = {style: null, children: null};
        r20 = r16.numberText;
        r19 = [];
        r19[0] = r20;
        r20 = {color: null};
        r22 = r18.textSecondary;
        r20.color = r22;
        r19[1] = r20;
        r8.style = r19;
        r0 = 1;
        r19 = r7 + r0;
        r8.children = r19;
        r1 = void 0;
        r8 = Reflect.apply(r10, r1, [r9, r8]);
        r6.children = r8;
        r9 = Reflect.apply(r17, r1, [r15, r6]);
        r8 = r13;
      } else {
        r10 = r16.checkboxSlot;
        r6.style = r10;
        r22 = r14.jsx;
        r20 = r13.View;
        r10 = r16.checkbox;
        r23 = [];
        r23[0] = r10;
        r26 = r21[2];
        if (!(r24)) {
          r25 = r26.textMuted;
          r10 = r26;
        } else {
          r25 = r26.text;
          r10 = r26;
        }
        r19 = {borderColor: null};
        r19.borderColor = r25;
        r23[1] = r19;
        r25 = r24;
        if (r25) {
          r19 = {backgroundColor: null};
          r26 = r10.text;
          r19.backgroundColor = r26;
          r25 = r19;
        }
        r19 = {style: null, children: null};
        r23[2] = r25;
        r19.style = r23;
        r23 = null;
        if (r24) {
          r26 = r14.jsx;
          r28 = r11[0];
          r27 = r11[1];
          r24 = r27[15];
          r1 = void 0;
          r24 = Reflect.apply(r28, r1, [r24]);
          r25 = r24.IconCheckOutline16;
          r24 = {size: 12, color: null};
          r27 = r27[17];
          r27 = Reflect.apply(r28, r1, [r27]);
          r27 = r27.ink;
          r27 = r27.onDark;
          r24.color = r27;
          r23 = Reflect.apply(r26, r1, [r25, r24]);
        }
        r19.children = r23;
        r1 = void 0;
        r19 = Reflect.apply(r22, r1, [r20, r19]);
        r6.children = r19;
        r9 = Reflect.apply(r17, r1, [r15, r6]);
        r8 = r13;
        r18 = r10;
      }
      r6 = [];
      r6[0] = r9;
      r10 = r14.jsxs;
      r9 = r8.View;
      r8 = {style: null, children: null};
      r13 = r16.optionLine;
      r8.style = r13;
      r17 = r14.jsx;
      r13 = r11[7];
      r15 = r13.default;
      r11 = {style: null, children: null};
      r20 = r16.optionLabel;
      r19 = [];
      r19[0] = r20;
      r20 = {color: null};
      r22 = r18.text;
      r20.color = r22;
      r19[1] = r20;
      r11.style = r19;
      r19 = r12.label;
      r11.children = r19;
      r1 = void 0;
      r15 = Reflect.apply(r17, r1, [r15, r11]);
      r11 = [];
      r11[0] = r15;
      r17 = r12.recommended;
      r15 = null;
      if (r17) {
        r20 = r14.jsx;
        r19 = r13.default;
        r17 = {style: null, children: null};
        r23 = r16.badge;
        r22 = [];
        r22[0] = r23;
        r23 = {backgroundColor: null, color: null};
        r24 = r18.surface;
        r23.backgroundColor = r24;
        r24 = r18.accent;
        r23.color = r24;
        r22[1] = r23;
        r17.style = r22;
        r22 = r21[3];
        r21 = "chat.question.recommended";
        r21 = Reflect.apply(r22, r1, [r21]);
        r17.children = r21;
        r15 = Reflect.apply(r20, r1, [r19, r17]);
      }
      r11[1] = r15;
      r15 = r2.description;
      r12 = null;
      if (r15) {
        r15 = r14.jsx;
        r14 = r13.default;
        r13 = {style: null, children: null};
        r17 = r16.optionDescription;
        r16 = [];
        r16[0] = r17;
        r17 = {color: null};
        r18 = r18.textSecondary;
        r17.color = r18;
        r16[1] = r17;
        r13.style = r16;
        r16 = r2.description;
        r13.children = r16;
        r12 = Reflect.apply(r15, r1, [r14, r13]);
      }
      r11[2] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r6[1] = r8;
      r3.children = r6;
      r9 = r2.label;
      r2 = globalThis;
      r6 = H.globalValue("String");
      r8 = Reflect.apply(r6, r1, [r7]);
      r2 = H.globalValue("HermesInternal");
      r7 = r2.concat;
      r6 = "-";
      r2 = "";
      r2 = Reflect.apply(r7, r2, [r9, r6, r8]);
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F29418 · onContentSizeChange
  function make29418(env) {
    return H.capture(function onContentSizeChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = r3[14];
      r4 = r2.current;
      r2 = "";
      if (!(r4 === r2)) {
        r2 = H.scope(null);
        r4 = arg1;
        r9 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.min;
        r10 = env.p;
        r0 = r10[11];
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r1 = r10[10];
        r10 = H.globalValue("Math");
        r9 = r10.ceil;
        r4 = r4.nativeEvent;
        r4 = r4.contentSize;
        r4 = r4.height;
        r4 = Reflect.apply(r9, r10, [r4]);
        r4 = Reflect.apply(r7, r8, [r1, r4]);
        r4 = Reflect.apply(r5, r6, [r0, r4]);
        r2[0] = r4;
        r3 = r3[11];
        r0 = void 0;
        r2 = make35280(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29419 · onPress
  function make29419(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[17];
      if (!(r0)) {
        r2 = r1[18];
        if (!(typeof r2 === "function")) {
          r4 = "Trying to call a non-function";
          r2 = H.invalid(r4);
        }
        r3 = r1[5];
        r0 = void 0;
        r2 = make35269(r1);
        r2 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r2 = r1[21];
      r1 = r1[6];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F35263
  function make35263(env) {
    return H.capture(function fn35263(arg1) {
      const value = env[2];
      const get_endCoordinates = arg1.endCoordinates;
      const get_height = get_endCoordinates.height;
      value(get_height);
      return void 0;
    }, env);
  }

  // F35264
  function make35264(env) {
    return H.capture(function fn35264() {
      const value = env[2];
      return value(0);
    }, env);
  }

  // F35265
  function make35265(env) {
    return H.capture(function fn35265(arg1) {
      const value = env[2];
      const get_height = arg1.height;
      return value(get_height);
    }, env);
  }

  // F35266
  function make35266(env) {
    return H.capture(function fn35266() {
      const value = env[0];
      const get_remove = value.remove;
      Reflect.apply(get_remove, value, []);
      const value2 = env[1];
      const get_remove2 = value2.remove;
      Reflect.apply(get_remove2, value2, []);
      const value3 = env[2];
      value3();
      return void 0;
    }, env);
  }

  // F35267
  function make35267(env) {
    return H.capture(function fn35267() {
      const value = {selected: null, custom: "", skipped: false};
      const value2 = [];
      value.selected = value2;
      return value;
    }, env);
  }

  // F35268
  function make35268(env) {
    return H.capture(function fn35268(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = r3.skipped;
      if (!(r2)) {
        r4 = r3.selected;
        r4 = r4.length;
        r0 = 0;
        r2 = r4 > r0;
      }
      if (!(r2)) {
        r4 = r3.custom;
        r3 = r4.trim;
        r4 = Reflect.apply(r3, r4, []);
        r3 = "";
        r2 = r4 !== r3;
      }
      return r2;
    }, env);
  }

  // F35269
  function make35269(env) {
    return H.capture(function fn35269(arg1) {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value = arg1 + 1;
      const value2 = env[1];
      const get_length = value2.length;
      const value3 = get_length - 1;
      return Reflect.apply(get_min, global_Math, [value, value3]);
    }, env);
  }

  // F35270
  function make35270(env) {
    return H.capture(function fn35270(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = arg1 - 1;
      return Reflect.apply(get_max, global_Math, [value, 0]);
    }, env);
  }

  // F35271
  function make35271(env) {
    return H.capture(function fn35271(arg1) {
      const get_map = arg1.map;
      const value = make37887(env);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F35272
  function make35272(env) {
    return H.capture(function fn35272(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F35273
  function make35273(env) {
    return H.capture(function fn35273(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37888(scope));
    }, env);
  }

  // F35274 · submitDrafts
  function make35274(env) {
    return H.capture(function submitDrafts(arg1) {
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

  // F35275
  function make35275(env) {
    return H.capture(function fn35275(arg1, arg2) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = env;
      r2 = r1[4];
      r1 = arg2;
      if (!(!(r1 === r2))) {
        r1 = {selected: null, custom: "", skipped: true};
        r2 = [];
        r1.selected = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F35276
  function make35276(env) {
    return H.capture(function fn35276(arg1) {
      return !arg1;
    }, env);
  }

  // F35277 · onPress
  function make35277(env) {
    return H.capture(function onPress() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[16];
      const value5 = value2(value4);
      const get_openMarkdownUrl = value5.openMarkdownUrl;
      const value6 = env[0];
      const get_url = value6.url;
      get_openMarkdownUrl(get_url);
      return void 0;
    }, env);
  }

  // F35278 · style
  function make35278(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[20];
      r3 = r2.link;
      r0 = [];
      r0[0] = r3;
      r3 = {backgroundColor: null};
      r4 = env;
      r4 = r4[2];
      r4 = r4.surface;
      r3.backgroundColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.togglePressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F35279 · onPress
  function make35279(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env.p;
            r4 = r3[20];
            r5 = env;
            r5 = r5[0];
            r8 = r5.label;
            if (typeof r4 === "function") { block = 37; continue; }
            r12 = "Trying to call a non-function";
            r4 = H.invalid(r12);
          case 37:
            r4 = H.scope(null);
            r4[0] = r8;
            r5 = r3[15];
            r5 = r5.multiSelect;
            if (r5) { block = 229; continue; }
            r6 = r3[19];
            r5 = r3[4];
            r7 = {selected: null, custom: "", skipped: false};
            r9 = [];
            r9[0] = r8;
            r7.selected = r9;
            if (typeof r6 === "function") { block = 111; continue; }
            r12 = "Trying to call a non-function";
            r6 = H.invalid(r12);
          case 111:
            r6 = H.scope(null);
            r6[0] = r5;
            r6[1] = r7;
            r7 = r3[7];
            r1 = void 0;
            r6 = make35271(r6);
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r3[11];
            r2 = null;
            r6 = Reflect.apply(r6, r1, [r2]);
            r7 = r3[10];
            r6 = "";
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r3[1];
            r6 = r6.length;
            r0 = 1;
            r0 = r6 - r0;
            if (!(r5 < r0)) { block = 390; continue; }
            r5 = r3[18];
            if (typeof r5 === "function") { block = 210; continue; }
            r12 = "Trying to call a non-function";
            r5 = H.invalid(r12);
          case 210:
            r6 = r3[5];
            r5 = make35269(r3);
            r5 = Reflect.apply(r6, r1, [r5]);
            block = 390; continue;
          case 229:
            r7 = r3[16];
            r6 = r7.selected;
            r5 = r6.includes;
            r5 = Reflect.apply(r5, r6, [r8]);
            r6 = r7.selected;
            if (r5) { block = 282; continue; }
            r5 = [];
            r10 = 0;
            r12 = r5;
            r11 = r6;
            r0 = H.append(r12, r11, r10);
            H.own(r5, r0, r8, true);
            r8 = r5;
            block = 297; continue;
          case 282:
            r5 = r6.filter;
            r4 = make35272(r4);
            r8 = Reflect.apply(r5, r6, [r4]);
          case 297:
            r4 = r3[19];
            r6 = r3[4];
            r5 = {selected: null, custom: null, skipped: false};
            r5.selected = r8;
            r7 = r7.custom;
            r5.custom = r7;
            if (typeof r4 === "function") { block = 347; continue; }
            r12 = "Trying to call a non-function";
            r4 = H.invalid(r12);
          case 347:
            r4 = H.scope(null);
            r4[0] = r6;
            r4[1] = r5;
            r5 = r3[7];
            r1 = void 0;
            r4 = make35271(r4);
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r3[10];
            r3 = "";
            r3 = Reflect.apply(r4, r1, [r3]);
          case 390:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F35280
  function make35280(env) {
    return H.capture(function fn35280(arg1) {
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

  // F37887
  function make37887(env) {
    return H.capture(function fn37887(arg1, arg2) {
      var r0, r1, r2, r3;
      r1 = env;
      r0 = arg1;
      r3 = r1[0];
      r2 = arg2;
      if (!(!(r2 === r3))) {
        r0 = r1[1];
      }
      return r0;
    }, env);
  }

  // F37888 · ?anon_0_
  function make37888(env) {
    return H.capture(function fn37888(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 743; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = "chat.question.incomplete";
              r15 = false;
              r14 = true;
              r13 = "";
              r12 = env.p;
              r11 = r12.p.p;
              r10 = r12.p;
              r9 = "chat.question.submitFailed";
              r8 = null;
              if (r19 === r7) { block = 709; continue; }
            case 75:
              handler = 661;
              r2 = r4;
              r1[6] = r4;
              r19 = r1[5];
              if (r18 === r19) { block = 386; continue; }
              if (r5 === r19) { block = 346; continue; }
              if (r4 === r19) { block = 180; continue; }
              if (r3 === r5) { block = 171; continue; }
              if (r3 === r4) { block = 121; continue; }
              r1[4] = r5;
              block = 296; continue;
            case 121:
              handler = 661;
              r1[4] = r18;
              r19 = r1[2];
              r19 = r19.p;
              r20 = r19[13];
              r20.current = r15;
              r19 = r19[9];
              r19 = Reflect.apply(r19, r17, [r15]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 171:
              handler = 661;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 180:
              handler = 661;
              r19 = r1[1];
              r20 = r1[2];
              r21 = r1[3];
              r6 = r21;
              r1[4] = r5;
              r19[1] = r21;
              r20 = r20.p;
              r20 = r20[10];
              r19 = r19[1];
              if (r19 == r8) { block = 274; continue; }
              r21 = r1[1];
              r19 = r1[2];
              r22 = r19.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[13];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r22.errMsg;
              r21 = r21[1];
              r19 = r19.p;
              r19 = r19[3];
              r19 = Reflect.apply(r22, r17, [r21, r19]);
              block = 291; continue;
            case 274:
              handler = 661;
              r21 = r1[2];
              r21 = r21.p;
              r21 = r21[3];
              r19 = Reflect.apply(r21, r17, [r9]);
            case 291:
              handler = 661;
              r19 = Reflect.apply(r20, r17, [r19]);
            case 296:
              handler = 661;
              r1[4] = r18;
              r19 = r1[2];
              r19 = r19.p;
              r20 = r19[13];
              r20.current = r15;
              r19 = r19[9];
              r19 = Reflect.apply(r19, r17, [r15]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 346:
              handler = 661;
              r20 = r1[2];
              r19 = r1[3];
              r6 = r19;
              r1[4] = r18;
              r20 = r20.p;
              r21 = r20[13];
              r21.current = r15;
              r20 = r20[9];
              r20 = Reflect.apply(r20, r17, [r15]);
              throw r19;
            case 386:
              handler = 661;
              if (r3 === r5) { block = 652; continue; }
              if (r3 === r4) { block = 633; continue; }
              r1[2] = r12;
              r19 = H.scope(r11);
              r1[1] = r19;
              r22 = r1[0];
              r19[0] = r22;
              r20 = r10[13];
              r20 = r20.current;
              if (r20) { block = 614; continue; }
              r20 = r10[13];
              r20.current = r14;
              r1[4] = r4;
              r21 = r22.findIndex;
              r20 = make38762(r17);
              r20 = Reflect.apply(r21, r22, [r20]);
              if (r20 >= r18) { block = 545; continue; }
              r21 = r10[9];
              r21 = Reflect.apply(r21, r17, [r14]);
              r21 = r10[10];
              r21 = Reflect.apply(r21, r17, [r13]);
              r21 = r10[0];
              r23 = r10[1];
              r22 = r23.map;
              r19 = make38763(r19);
              r19 = Reflect.apply(r22, r23, [r19]);
              r21 = Reflect.apply(r21, r17, [r19]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r21;
              return r19;
            case 545:
              handler = 661;
              r19 = r10[5];
              r19 = Reflect.apply(r19, r17, [r20]);
              r20 = r10[10];
              r19 = r10[3];
              r19 = Reflect.apply(r19, r17, [r16]);
              r19 = Reflect.apply(r20, r17, [r19]);
              r1[4] = r18;
              r19 = r10[13];
              r19.current = r15;
              r19 = r10[9];
              r19 = Reflect.apply(r19, r17, [r15]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 614:
              handler = 661;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 633:
              handler = 661;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 652:
              handler = 661;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 661:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[3] = r19;
              r19 = r1[4];
              if (r18 === r19) { block = 700; continue; }
              if (r5 === r19) { block = 691; continue; }
              r1[5] = r4;
              block = 75; continue;
            case 691:
              handler = -1;
              r1[5] = r5;
              block = 75; continue;
            case 700:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 709:
              handler = -1;
              if (r3 === r5) { block = 741; continue; }
              if (r3 === r4) { block = 729; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 729:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 741:
              handler = -1;
              throw r0;
            case 743:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38762
  function make38762(env) {
    return H.capture(function fn38762(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r4 = r3.skipped;
      r1 = !r4;
      if (!(r4)) {
        r4 = r3.selected;
        r4 = r4.length;
        r0 = 0;
        r1 = r4 === r0;
      }
      if (r1) {
        r4 = r3.custom;
        r3 = r4.trim;
        r4 = Reflect.apply(r3, r4, []);
        r3 = "";
        r1 = r4 === r3;
      }
      return r1;
    }, env);
  }

  // F38763
  function make38763(env) {
    return H.capture(function fn38763(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r0 = env;
      r2 = r0[0];
      r0 = arg2;
      r2 = r2[r0];
      r0 = r2.skipped;
      if (!(r0)) {
        r3 = r2.custom;
        r0 = r3.trim;
        r4 = Reflect.apply(r0, r3, []);
        r3 = r1.multiSelect;
        r0 = {id: null, selected: null};
        r5 = r1.id;
        r0.id = r5;
        if (!(r3)) {
          if (!(r4)) {
            r3 = r2.selected;
          } else {
            r3 = [];
          }
          r0.selected = r3;
          if (!(r4)) {
            r3 = {};
          } else {
            r5 = {custom: null};
            r5.custom = r4;
            r3 = r5;
          }
          r7 = r0;
          r6 = r3;
          r3 = H.spread(r7, r6);
          return r0;
        }
        r2 = r2.selected;
        r0.selected = r2;
        if (!(r4)) {
          r2 = {};
        } else {
          r3 = {custom: null};
          r3.custom = r4;
          r2 = r3;
        }
        r7 = r0;
        r6 = r2;
        r2 = H.spread(r7, r6);
        return r0;
      }
      r0 = {id: null, selected: null, custom: null};
      r1 = r1.id;
      r0.id = r1;
      r1 = [];
      r0.selected = r1;
      r1 = env.p;
      r1 = r1[9];
      r0.custom = r1;
      return r0;
    }, env);
  }

  return make2875(void 0);
};
