// Metro 2186 · PaywallScreen
module.exports = function(H) {
  // F2187
  function make2187(env) {
    return H.capture(function module2186(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15384(scope);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make15385(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "shouldShowPaywall", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make15386(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "shouldShowSubscriptionEntry", value3]);
      const value4 = dependencies[1];
      const imported = metroRequire(value4);
      const get_default = imported.default;
      const value5 = dependencies[2];
      const imported2 = metroRequire(value5);
      const value6 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value6;
      const value7 = dependencies[3];
      const imported3 = metroRequire(value7);
      const get_default2 = imported3.default;
      const value8 = dependencies[4];
      const imported4 = metroRequire(value8);
      const value9 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value9;
      const value10 = dependencies[5];
      const imported5 = metroRequire(value10);
      scope[4] = imported5;
      const value11 = dependencies[1];
      const imported6 = metroRequire(value11);
      const get_default3 = imported6.default;
      const value12 = dependencies[6];
      const imported7 = metroRequire(value12);
      const value13 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value13;
      const value14 = dependencies[1];
      const imported8 = metroRequire(value14);
      const get_default4 = imported8.default;
      const value15 = dependencies[7];
      const imported9 = metroRequire(value15);
      const value16 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value16;
      const value17 = dependencies[1];
      const imported10 = metroRequire(value17);
      const get_default5 = imported10.default;
      const value18 = dependencies[8];
      const imported11 = metroRequire(value18);
      const value19 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value19;
      const value20 = dependencies[1];
      const imported12 = metroRequire(value20);
      const get_default6 = imported12.default;
      const value21 = dependencies[9];
      const imported13 = metroRequire(value21);
      const value22 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value22;
      const value23 = dependencies[1];
      const imported14 = metroRequire(value23);
      const get_default7 = imported14.default;
      const value24 = dependencies[10];
      const imported15 = metroRequire(value24);
      const value25 = Reflect.apply(get_default7, imported14, [imported15]);
      scope[9] = value25;
      const value26 = dependencies[11];
      const imported16 = metroRequire(value26);
      scope[10] = imported16;
      scope[11] = "https://ai-hub.wnluo.com/terms";
      scope[12] = "https://ai-hub.wnluo.com/privacy";
      scope[13] = 8000;
      const value27 = ["paywall.benefit.devices", "paywall.benefit.data", "paywall.benefit.forever"];
      scope[14] = value27;
      scope[15] = "aihub.quarter";
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value28 = {root: null, pageRoot: null, flex: null, scroll: null, column: null, hero: null, brand: null, title: null, body: null, bodyLeft: null, trialLine: null, accountCard: null, accountLabel: null, accountError: null, signedRow: null, avatar: null, avatarText: null, signedMain: null, signedValue: null, signedMeta: null, loginRow: null, loginBtn: null, loginLabel: null, benefits: null, benefitRow: null, benefitIcon: null, benefitText: null, sectionLabel: null, planHint: null, card: null, cardRow: null, radio: null, radioDot: null, cardMain: null, cardTitleRow: null, cardTitle: null, cardSub: null, badge: null, badgeText: null, cardPrice: null, renewNote: null, note: null, error: null, ownedCard: null, owned: null, ownedHint: null, actions: null, secondaryRow: null, flex1: null, legal: null, legalText: null};
      const value29 = {flex: 1};
      value28.root = value29;
      const value30 = {flex: 1};
      value28.pageRoot = value30;
      const value31 = {flex: 1};
      value28.flex = value31;
      const value32 = {paddingHorizontal: 24, paddingTop: 28};
      value28.scroll = value32;
      const value33 = {width: "100%", maxWidth: 520, alignSelf: "center"};
      value28.column = value33;
      const value34 = {alignItems: "center", marginBottom: 24};
      value28.hero = value34;
      const value35 = {marginBottom: 16};
      value28.brand = value35;
      const value36 = {fontSize: 26, lineHeight: 34, fontWeight: "700", textAlign: "center"};
      value28.title = value36;
      const value37 = {fontSize: 15, lineHeight: 24, textAlign: "center", marginTop: 10};
      value28.body = value37;
      const value38 = {textAlign: "left", alignSelf: "stretch"};
      value28.bodyLeft = value38;
      const value39 = {};
      const value40 = dependencies[33];
      const imported17 = metroRequire(value40);
      const get_TYPE_SCALE = imported17.TYPE_SCALE;
      const get_body = get_TYPE_SCALE.body;
      H.spread(value39, get_body);
      H.own(value39, "fontWeight", "600");
      H.own(value39, "textAlign", "center");
      H.own(value39, "marginTop", 8);
      value28.trialLine = value39;
      const value41 = {borderRadius: 16, borderCurve: "continuous", borderWidth: 1, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 20, gap: 8};
      value28.accountCard = value41;
      const value42 = {fontSize: 12, lineHeight: 17};
      value28.accountLabel = value42;
      const value43 = {fontSize: 12, lineHeight: 17, marginTop: 2};
      value28.accountError = value43;
      const value44 = {flexDirection: "row", alignItems: "center", gap: 12, marginTop: 10};
      value28.signedRow = value44;
      const value45 = {width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center"};
      value28.avatar = value45;
      const value46 = {fontSize: 16, fontWeight: "600"};
      value28.avatarText = value46;
      const value47 = {flex: 1, gap: 2};
      value28.signedMain = value47;
      const value48 = {fontSize: 15, lineHeight: 20};
      value28.signedValue = value48;
      const value49 = {fontSize: 12, lineHeight: 16};
      value28.signedMeta = value49;
      const value50 = {flexDirection: "row", gap: 10, marginTop: 8, marginBottom: 4};
      value28.loginRow = value50;
      const value51 = {flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderWidth: 1, borderRadius: 10, paddingVertical: 10};
      value28.loginBtn = value51;
      const value52 = {fontSize: 14, fontWeight: "600"};
      value28.loginLabel = value52;
      const value53 = {marginBottom: 22, gap: 14, paddingHorizontal: 2};
      value28.benefits = value53;
      const value54 = {flexDirection: "row", alignItems: "flex-start", gap: 10};
      value28.benefitRow = value54;
      const value55 = {width: 22, height: null, borderRadius: 11, alignItems: "center", justifyContent: "center"};
      const value56 = dependencies[33];
      const imported18 = metroRequire(value56);
      const get_TYPE_SCALE2 = imported18.TYPE_SCALE;
      const get_body2 = get_TYPE_SCALE2.body;
      const get_lineHeight = get_body2.lineHeight;
      value55.height = get_lineHeight;
      value28.benefitIcon = value55;
      const value57 = {};
      const value58 = dependencies[33];
      const imported19 = metroRequire(value58);
      const get_TYPE_SCALE3 = imported19.TYPE_SCALE;
      const get_body3 = get_TYPE_SCALE3.body;
      H.spread(value57, get_body3);
      H.own(value57, "flex", 1);
      value28.benefitText = value57;
      const value59 = {fontSize: 12, lineHeight: 18, fontWeight: "600", letterSpacing: 0.3, marginBottom: 10, paddingHorizontal: 2};
      value28.sectionLabel = value59;
      const value60 = {fontSize: 12, lineHeight: 18, marginTop: -4, marginBottom: 10, paddingHorizontal: 2};
      value28.planHint = value60;
      const value61 = {borderRadius: 16, borderCurve: "continuous", borderWidth: 1, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 10, flexWrap: "wrap"};
      value28.card = value61;
      const value62 = {flexDirection: "row", alignItems: "center", gap: 12};
      value28.cardRow = value62;
      const value63 = {width: 18, height: 18, borderRadius: 9, borderWidth: 1.5, alignItems: "center", justifyContent: "center"};
      value28.radio = value63;
      const value64 = {width: 8, height: 8, borderRadius: 4};
      value28.radioDot = value64;
      const value65 = {flex: 1, gap: 3};
      value28.cardMain = value65;
      const value66 = {flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap"};
      value28.cardTitleRow = value66;
      const value67 = {};
      const value68 = dependencies[33];
      const imported20 = metroRequire(value68);
      const get_TYPE_SCALE4 = imported20.TYPE_SCALE;
      const get_title = get_TYPE_SCALE4.title;
      H.spread(value67, get_title);
      H.own(value67, "fontWeight", "600");
      value28.cardTitle = value67;
      const value69 = {fontSize: 12, lineHeight: 18};
      value28.cardSub = value69;
      const value70 = {borderWidth: 1, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 1};
      value28.badge = value70;
      const value71 = {fontSize: 10, lineHeight: 14, fontWeight: "600"};
      value28.badgeText = value71;
      const value72 = {marginLeft: "auto", fontSize: 20, lineHeight: 26, fontWeight: "600"};
      value28.cardPrice = value72;
      const value73 = {fontSize: 12, lineHeight: 18, marginTop: -2, marginBottom: 14, paddingHorizontal: 4};
      value28.renewNote = value73;
      const value74 = {fontSize: 13, lineHeight: 19, marginBottom: 12};
      value28.note = value74;
      const value75 = {fontSize: 13, lineHeight: 19, textAlign: "center", marginBottom: 12};
      value28.error = value75;
      const value76 = {borderRadius: 16, borderCurve: "continuous", borderWidth: 1, paddingHorizontal: 18, paddingVertical: 22, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10};
      value28.ownedCard = value76;
      const value77 = {fontSize: 16, lineHeight: 24, flexShrink: 1};
      value28.owned = value77;
      const value78 = {};
      const value79 = dependencies[33];
      const imported21 = metroRequire(value79);
      const get_TYPE_SCALE5 = imported21.TYPE_SCALE;
      const get_body4 = get_TYPE_SCALE5.body;
      H.spread(value78, get_body4);
      H.own(value78, "textAlign", "center");
      H.own(value78, "marginTop", 14);
      H.own(value78, "paddingHorizontal", 6);
      value28.ownedHint = value78;
      const value80 = {marginTop: 16, gap: 10};
      value28.actions = value80;
      const value81 = {flexDirection: "row", gap: 10};
      value28.secondaryRow = value81;
      const value82 = {flexGrow: 1, flexShrink: 1, minWidth: 0};
      value28.flex1 = value82;
      const value83 = {flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 24};
      value28.legal = value83;
      const value84 = {fontSize: 12};
      value28.legalText = value84;
      const value85 = Reflect.apply(get_create, get_StyleSheet, [value28]);
      scope[16] = value85;
      return void 0;
    }, env);
  }

  // F15384 · PaywallScreen
  function make15384(env) {
    return H.capture(function PaywallScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r33 = r9.mode;
            r3 = void 0;
            if (!(r33 === r3)) { block = 18; continue; }
            r33 = "lock";
          case 18:
            r13 = env;
            r21 = H.scope(env);
            r18 = r9.onBack;
            r21[0] = r18;
            r34 = r9.onCheckUpdate;
            r21[1] = r3;
            r21[2] = r3;
            r21[3] = r3;
            r21[4] = r3;
            r21[5] = r3;
            r21[6] = r3;
            r21[7] = r3;
            r21[8] = r3;
            r21[9] = r3;
            r21[10] = r3;
            r21[11] = r3;
            r21[12] = r3;
            r21[13] = r3;
            r21[14] = r3;
            r21[15] = r3;
            r21[16] = r3;
            r21[17] = r3;
            r21[18] = r3;
            r21[19] = r3;
            r21[20] = r3;
            r21[21] = r3;
            r21[22] = r3;
            r21[23] = r3;
            r21[24] = r3;
            r21[25] = r3;
            r21[26] = r3;
            r21[27] = r3;
            r21[28] = r3;
            r21[29] = r3;
            r21[30] = r3;
            r21[31] = r3;
            r21[32] = r3;
            r21[33] = r3;
            r21[42] = r3;
            r21[43] = r3;
            r21[44] = r3;
            r21[49] = r3;
            r9 = make25956(r21);
            r21[34] = r9;
            r9 = make25957(r21);
            r21[35] = r9;
            r9 = make25958(r21);
            r21[36] = r9;
            r9 = make25959(r21);
            r21[37] = r9;
            r9 = make25960(r21);
            r21[38] = r9;
            r9 = make25961(r21);
            r21[39] = r9;
            r9 = make25962(r21);
            r21[40] = r9;
            r9 = make25963(r21);
            r21[41] = r9;
            r9 = make25964(r21);
            r21[45] = r9;
            r9 = make25965(r21);
            r21[46] = r9;
            r9 = make25966(r21);
            r21[47] = r9;
            r9 = make25967(r21);
            r21[48] = r9;
            r35 = r13[0];
            r29 = r13[1];
            r9 = r29[12];
            r9 = Reflect.apply(r35, r3, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r3, []);
            r15 = r9.colors;
            r21[1] = r15;
            r9 = r29[13];
            r9 = Reflect.apply(r35, r3, [r9]);
            r9 = r9.useSafeAreaInsets;
            r22 = Reflect.apply(r9, r3, []);
            r9 = r29[14];
            r9 = Reflect.apply(r35, r3, [r9]);
            r9 = r9.useT;
            r23 = Reflect.apply(r9, r3, []);
            r21[2] = r23;
            r9 = r29[15];
            r9 = Reflect.apply(r35, r3, [r9]);
            r9 = r9.useFeedbackScreenVisible;
            r9 = Reflect.apply(r9, r3, []);
            r10 = r29[16];
            r10 = Reflect.apply(r35, r3, [r10]);
            r10 = r10.useEntitlement;
            r30 = Reflect.apply(r10, r3, []);
            r10 = r29[17];
            r10 = Reflect.apply(r35, r3, [r10]);
            r10 = r10.useTrialRemaining;
            r11 = Reflect.apply(r10, r3, []);
            r10 = r29[18];
            r10 = Reflect.apply(r35, r3, [r10]);
            r10 = r10.usesCreem;
            r31 = Reflect.apply(r10, r3, []);
            r21[3] = r31;
            r14 = r13[3];
            r10 = r14.useState;
            r5 = null;
            r12 = Reflect.apply(r10, r3, [r5]);
            r16 = r12;
            r10 = H.begin(r16);
            r12 = r16;
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r17 = r10;
            r6 = r17 === r3;
            r37 = void 0;
            if (r6) { block = 496; continue; }
            r37 = r12;
          case 496:
            r21[4] = r37;
            r12 = void 0;
            if (r6) { block = 530; continue; }
            step = H.next(r10); if (step) { r16 = step.value; } else { r10 = r16 = void 0; };
            r17 = r10;
            r7 = r17 === r3;
            r12 = void 0;
            r6 = r7;
            if (r7) { block = 530; continue; }
            r12 = r16;
            r6 = r7;
          case 530:
            r21[5] = r12;
            if (r6) { block = 540; continue; }
            H.close(r10, false);
          case 540:
            r10 = r14.useState;
            r65 = "";
            r12 = Reflect.apply(r10, r3, [r65]);
            r16 = r12;
            r10 = H.begin(r16);
            r12 = r16;
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r17 = r10;
            r6 = r17 === r3;
            r54 = void 0;
            if (r6) { block = 582; continue; }
            r54 = r12;
          case 582:
            r12 = void 0;
            if (r6) { block = 612; continue; }
            step = H.next(r10); if (step) { r16 = step.value; } else { r10 = r16 = void 0; };
            r17 = r10;
            r7 = r17 === r3;
            r12 = void 0;
            r6 = r7;
            if (r7) { block = 612; continue; }
            r12 = r16;
            r6 = r7;
          case 612:
            r21[6] = r12;
            if (r6) { block = 622; continue; }
            H.close(r10, false);
          case 622:
            r12 = r14.useState;
            r10 = [];
            r10 = Reflect.apply(r12, r3, [r10]);
            r17 = r10;
            r12 = H.begin(r17);
            r10 = r17;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r10 = r12;
            r6 = r10 === r3;
            r10 = void 0;
            if (r6) { block = 664; continue; }
            r10 = r16;
          case 664:
            r21[7] = r10;
            r16 = void 0;
            if (r6) { block = 698; continue; }
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r19 = r12;
            r7 = r19 === r3;
            r16 = void 0;
            r6 = r7;
            if (r7) { block = 698; continue; }
            r16 = r17;
            r6 = r7;
          case 698:
            r21[8] = r16;
            if (r6) { block = 708; continue; }
            H.close(r12, false);
          case 708:
            r12 = r14.useState;
            r6 = true;
            r16 = Reflect.apply(r12, r3, [r6]);
            r17 = r16;
            r12 = H.begin(r17);
            r16 = r17;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r19 = r12;
            r7 = r19 === r3;
            r46 = void 0;
            if (r7) { block = 748; continue; }
            r46 = r16;
          case 748:
            r16 = void 0;
            if (r7) { block = 778; continue; }
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r19 = r12;
            r4 = r19 === r3;
            r16 = void 0;
            r7 = r4;
            if (r4) { block = 778; continue; }
            r16 = r17;
            r7 = r4;
          case 778:
            r21[9] = r16;
            if (r7) { block = 788; continue; }
            H.close(r12, false);
          case 788:
            r12 = r14.useState;
            r7 = false;
            r16 = Reflect.apply(r12, r3, [r7]);
            r17 = r16;
            r12 = H.begin(r17);
            r16 = r17;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r19 = r12;
            r4 = r19 === r3;
            r28 = void 0;
            if (r4) { block = 828; continue; }
            r28 = r16;
          case 828:
            r21[10] = r28;
            r16 = void 0;
            if (r4) { block = 862; continue; }
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r19 = r12;
            r8 = r19 === r3;
            r16 = void 0;
            r4 = r8;
            if (r8) { block = 862; continue; }
            r16 = r17;
            r4 = r8;
          case 862:
            r21[11] = r16;
            if (r4) { block = 872; continue; }
            H.close(r12, false);
          case 872:
            r12 = r14.useState;
            r16 = Reflect.apply(r12, r3, [r5]);
            r17 = r16;
            r12 = H.begin(r17);
            r16 = r17;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r19 = r12;
            r4 = r19 === r3;
            r36 = void 0;
            if (r4) { block = 910; continue; }
            r36 = r16;
          case 910:
            r21[12] = r36;
            r16 = void 0;
            if (r4) { block = 944; continue; }
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r19 = r12;
            r8 = r19 === r3;
            r16 = void 0;
            r4 = r8;
            if (r8) { block = 944; continue; }
            r16 = r17;
            r4 = r8;
          case 944:
            r21[13] = r16;
            if (r4) { block = 954; continue; }
            H.close(r12, false);
          case 954:
            r12 = r14.useState;
            r16 = Reflect.apply(r12, r3, [r65]);
            r17 = r16;
            r12 = H.begin(r17);
            r16 = r17;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r19 = r12;
            r4 = r19 === r3;
            r52 = void 0;
            if (r4) { block = 992; continue; }
            r52 = r16;
          case 992:
            r16 = void 0;
            if (r4) { block = 1022; continue; }
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r19 = r12;
            r8 = r19 === r3;
            r16 = void 0;
            r4 = r8;
            if (r8) { block = 1022; continue; }
            r16 = r17;
            r4 = r8;
          case 1022:
            r21[14] = r16;
            if (r4) { block = 1032; continue; }
            H.close(r12, false);
          case 1032:
            r12 = r14.useState;
            r16 = Reflect.apply(r12, r3, [r65]);
            r17 = r16;
            r12 = H.begin(r17);
            r16 = r17;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r19 = r12;
            r4 = r19 === r3;
            r57 = void 0;
            if (r4) { block = 1070; continue; }
            r57 = r16;
          case 1070:
            r16 = void 0;
            if (r4) { block = 1100; continue; }
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r19 = r12;
            r8 = r19 === r3;
            r16 = void 0;
            r4 = r8;
            if (r8) { block = 1100; continue; }
            r16 = r17;
            r4 = r8;
          case 1100:
            r21[15] = r16;
            if (r4) { block = 1110; continue; }
            H.close(r12, false);
          case 1110:
            r16 = r14.useState;
            r12 = r29[19];
            r12 = Reflect.apply(r35, r3, [r12]);
            r12 = r12.PRODUCT_LIFETIME;
            r16 = Reflect.apply(r16, r3, [r12]);
            r17 = r16;
            r12 = H.begin(r17);
            r16 = r17;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r19 = r12;
            r4 = r19 === r3;
            r44 = void 0;
            if (r4) { block = 1163; continue; }
            r44 = r16;
          case 1163:
            r21[16] = r44;
            r16 = void 0;
            if (r4) { block = 1197; continue; }
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r19 = r12;
            r8 = r19 === r3;
            r16 = void 0;
            r4 = r8;
            if (r8) { block = 1197; continue; }
            r16 = r17;
            r4 = r8;
          case 1197:
            r21[17] = r16;
            if (r4) { block = 1207; continue; }
            H.close(r12, false);
          case 1207:
            r12 = r14.useState;
            r16 = Reflect.apply(r12, r3, [r7]);
            r17 = r16;
            r12 = H.begin(r17);
            r16 = r17;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r19 = r12;
            r4 = r19 === r3;
            r24 = void 0;
            if (r4) { block = 1245; continue; }
            r24 = r16;
          case 1245:
            r16 = void 0;
            if (r4) { block = 1275; continue; }
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r19 = r12;
            r8 = r19 === r3;
            r16 = void 0;
            r4 = r8;
            if (r8) { block = 1275; continue; }
            r16 = r17;
            r4 = r8;
          case 1275:
            r21[18] = r16;
            if (r4) { block = 1285; continue; }
            H.close(r12, false);
          case 1285:
            r12 = r14.useState;
            r16 = Reflect.apply(r12, r3, [r5]);
            r17 = r16;
            r12 = H.begin(r17);
            r16 = r17;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r19 = r12;
            r4 = r19 === r3;
            r67 = void 0;
            if (r4) { block = 1323; continue; }
            r67 = r16;
          case 1323:
            r16 = void 0;
            if (r4) { block = 1353; continue; }
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r19 = r12;
            r8 = r19 === r3;
            r16 = void 0;
            r4 = r8;
            if (r8) { block = 1353; continue; }
            r16 = r17;
            r4 = r8;
          case 1353:
            r21[19] = r16;
            if (r4) { block = 1363; continue; }
            H.close(r12, false);
          case 1363:
            r12 = r14.useState;
            r16 = Reflect.apply(r12, r3, [r7]);
            r17 = r16;
            r12 = H.begin(r17);
            r16 = r17;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r19 = r12;
            r4 = r19 === r3;
            r40 = void 0;
            if (r4) { block = 1401; continue; }
            r40 = r16;
          case 1401:
            r21[20] = r40;
            r16 = void 0;
            if (r4) { block = 1435; continue; }
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r19 = r12;
            r8 = r19 === r3;
            r16 = void 0;
            r4 = r8;
            if (r8) { block = 1435; continue; }
            r16 = r17;
            r4 = r8;
          case 1435:
            r21[21] = r16;
            if (r4) { block = 1445; continue; }
            H.close(r12, false);
          case 1445:
            r16 = r14.useState;
            r12 = "none";
            r17 = Reflect.apply(r16, r3, [r12]);
            r19 = r17;
            r16 = H.begin(r19);
            r17 = r19;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r4 = r20 === r3;
            r38 = void 0;
            if (r4) { block = 1487; continue; }
            r38 = r17;
          case 1487:
            r17 = void 0;
            if (r4) { block = 1517; continue; }
            step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
            r20 = r16;
            r8 = r20 === r3;
            r17 = void 0;
            r4 = r8;
            if (r8) { block = 1517; continue; }
            r17 = r19;
            r4 = r8;
          case 1517:
            r21[22] = r17;
            if (r4) { block = 1527; continue; }
            H.close(r16, false);
          case 1527:
            r16 = r14.useState;
            r17 = Reflect.apply(r16, r3, [r7]);
            r19 = r17;
            r16 = H.begin(r19);
            r17 = r19;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r4 = r20 === r3;
            r41 = void 0;
            if (r4) { block = 1565; continue; }
            r41 = r17;
          case 1565:
            r21[23] = r41;
            r17 = void 0;
            if (r4) { block = 1599; continue; }
            step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
            r20 = r16;
            r8 = r20 === r3;
            r17 = void 0;
            r4 = r8;
            if (r8) { block = 1599; continue; }
            r17 = r19;
            r4 = r8;
          case 1599:
            r21[24] = r17;
            if (r4) { block = 1609; continue; }
            H.close(r16, false);
          case 1609:
            r16 = r14.useState;
            r17 = Reflect.apply(r16, r3, [r5]);
            r19 = r17;
            r16 = H.begin(r19);
            r17 = r19;
            step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
            r17 = r16;
            r4 = r17 === r3;
            r17 = void 0;
            if (r4) { block = 1647; continue; }
            r17 = r20;
          case 1647:
            r21[25] = r17;
            r17 = void 0;
            if (r4) { block = 1681; continue; }
            step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
            r20 = r16;
            r8 = r20 === r3;
            r17 = void 0;
            r4 = r8;
            if (r8) { block = 1681; continue; }
            r17 = r19;
            r4 = r8;
          case 1681:
            r21[26] = r17;
            if (r4) { block = 1691; continue; }
            H.close(r16, false);
          case 1691:
            r16 = r14.useState;
            r17 = Reflect.apply(r16, r3, [r7]);
            r19 = r17;
            r16 = H.begin(r19);
            r17 = r19;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r7 = r20 === r3;
            r48 = void 0;
            if (r7) { block = 1729; continue; }
            r48 = r17;
          case 1729:
            r17 = void 0;
            if (r7) { block = 1759; continue; }
            step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
            r20 = r16;
            r4 = r20 === r3;
            r17 = void 0;
            r7 = r4;
            if (r4) { block = 1759; continue; }
            r17 = r19;
            r7 = r4;
          case 1759:
            r21[27] = r17;
            if (r7) { block = 1769; continue; }
            H.close(r16, false);
          case 1769:
            r16 = r14.useRef;
            r16 = Reflect.apply(r16, r3, [r6]);
            r21[28] = r16;
            r16 = r14.useRef;
            r1 = 0;
            r16 = Reflect.apply(r16, r3, [r1]);
            r21[29] = r16;
            r16 = r14.useRef;
            r16 = Reflect.apply(r16, r3, [r5]);
            r21[30] = r16;
            r16 = r29[20];
            r16 = Reflect.apply(r35, r3, [r16]);
            r16 = r16.useRetryFeedback;
            r16 = Reflect.apply(r16, r3, []);
            r47 = r16.pending;
            r16 = r16.run;
            r21[31] = r16;
            r19 = r14.useCallback;
            r16 = r13[2];
            r17 = r16.default;
            r16 = make25968(r21);
            r17 = Reflect.apply(r17, r3, [r16]);
            r16 = [];
            r16[0] = r31;
            r16 = Reflect.apply(r19, r3, [r17, r16]);
            r21[32] = r16;
            r20 = r14.useEffect;
            r19 = [];
            r19[0] = r31;
            r19[1] = r37;
            r19[2] = r44;
            r17 = make25969(r21);
            r17 = Reflect.apply(r20, r3, [r17, r19]);
            r19 = r14.useEffect;
            r17 = [];
            r17[0] = r16;
            r16 = make25970(r21);
            r16 = Reflect.apply(r19, r3, [r16, r17]);
            r19 = r14.useCallback;
            r17 = [];
            r17[0] = r18;
            r16 = make25971(r21);
            r16 = Reflect.apply(r19, r3, [r16, r17]);
            r17 = r29[26];
            r17 = Reflect.apply(r35, r3, [r17]);
            r17 = r17.useHardwareBack;
            r19 = "page";
            r6 = r33 === r19;
            if (r6) { block = 2000; continue; }
            r16 = make25972(r3);
          case 2000:
            r16 = Reflect.apply(r17, r3, [r16]);
            r17 = r14.useCallback;
            r16 = [];
            r16[0] = r10;
            r10 = make25973(r21);
            r10 = Reflect.apply(r17, r3, [r10, r16]);
            r21[33] = r10;
            r17 = r14.useCallback;
            r16 = [];
            r10 = make25974(r21);
            r10 = Reflect.apply(r17, r3, [r10, r16]);
            r21[42] = r10;
            r19 = r14.useCallback;
            r17 = [];
            r17[0] = r23;
            r16 = make25975(r21);
            r17 = Reflect.apply(r19, r3, [r16, r17]);
            r21[43] = r17;
            r16 = r14.useCallback;
            r14 = [];
            r14[0] = r17;
            r14[1] = r10;
            r10 = make25976(r21);
            r10 = Reflect.apply(r16, r3, [r10, r14]);
            r21[44] = r10;
            r26 = r30.known;
            if (!r26) { block = 2141; continue; }
            r10 = r30.entitlement;
            r10 = r10.kind;
            r26 = r10 !== r12;
          case 2141:
            r32 = r31;
            if (!r32) { block = 2150; continue; }
            r32 = !r37;
          case 2150:
            r21[49] = r32;
            r12 = make25977(r21);
            r49 = Reflect.apply(r12, r3, [r44]);
            r10 = r29[19];
            r10 = Reflect.apply(r35, r3, [r10]);
            r10 = r10.PRODUCT_MONTHLY;
            if (r44 === r10) { block = 2299; continue; }
            r10 = r13[15];
            if (r44 === r10) { block = 2245; continue; }
            r10 = "paywall.locked.buy";
            r17 = Reflect.apply(r23, r3, [r10]);
            r16 = r49;
            if (!(r49 == r5)) { block = 2210; continue; }
            r16 = r65;
          case 2210:
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r10 = " · ";
            r14 = Reflect.apply(r14, r65, [r17, r10, r16]);
            r10 = r14.trim;
            r45 = Reflect.apply(r10, r14, []);
            block = 2297; continue;
          case 2245:
            r10 = "account.buyQuarter";
            r17 = Reflect.apply(r23, r3, [r10]);
            r16 = r49;
            if (!(r49 == r5)) { block = 2264; continue; }
            r16 = r65;
          case 2264:
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r10 = " · ";
            r14 = Reflect.apply(r14, r65, [r17, r10, r16]);
            r10 = r14.trim;
            r45 = Reflect.apply(r10, r14, []);
          case 2297:
            block = 2351; continue;
          case 2299:
            r10 = "paywall.locked.subscribe";
            r17 = Reflect.apply(r23, r3, [r10]);
            r16 = r49;
            if (!(r16 == r5)) { block = 2318; continue; }
            r16 = r65;
          case 2318:
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r10 = " · ";
            r14 = Reflect.apply(r14, r65, [r17, r10, r16]);
            r10 = r14.trim;
            r45 = Reflect.apply(r10, r14, []);
          case 2351:
            r43 = null;
            if (r26) { block = 2532; continue; }
            r14 = r11.kind;
            r10 = "forever";
            r43 = null;
            if (r14 === r10) { block = 2532; continue; }
            r14 = r11.kind;
            r10 = "expired";
            r43 = null;
            if (r14 === r10) { block = 2532; continue; }
            r14 = r11.kind;
            r10 = "days";
            if (r14 === r10) { block = 2491; continue; }
            r14 = r11.kind;
            r10 = "hours";
            if (r14 === r10) { block = 2451; continue; }
            r16 = r11.kind;
            r14 = "lastDay";
            r10 = null;
            if (!(r16 === r14)) { block = 2449; continue; }
            r14 = "paywall.trial.lastDay";
            r10 = Reflect.apply(r23, r3, [r14]);
          case 2449:
            block = 2489; continue;
          case 2451:
            r16 = {hours: null};
            r14 = globalThis;
            r17 = H.globalValue("String");
            r14 = r11.value;
            r14 = Reflect.apply(r17, r3, [r14]);
            r16.hours = r14;
            r14 = "paywall.trial.remainingHours";
            r10 = Reflect.apply(r23, r3, [r14, r16]);
          case 2489:
            block = 2529; continue;
          case 2491:
            r14 = {days: null};
            r16 = globalThis;
            r16 = H.globalValue("String");
            r11 = r11.value;
            r11 = Reflect.apply(r16, r3, [r11]);
            r14.days = r11;
            r11 = "paywall.trial.remainingDays";
            r10 = Reflect.apply(r23, r3, [r11, r14]);
          case 2529:
            r43 = r10;
          case 2532:
            r10 = {id: null, title: null, sub: null, price: null};
            r11 = r29[19];
            r11 = Reflect.apply(r35, r3, [r11]);
            r11 = r11.PRODUCT_MONTHLY;
            r10.id = r11;
            r11 = "paywall.locked.monthly";
            r11 = Reflect.apply(r23, r3, [r11]);
            r10.title = r11;
            r11 = "paywall.locked.monthlySub";
            r11 = Reflect.apply(r23, r3, [r11]);
            r10.sub = r11;
            r11 = r29[19];
            r11 = Reflect.apply(r35, r3, [r11]);
            r11 = r11.PRODUCT_MONTHLY;
            r11 = Reflect.apply(r12, r3, [r11]);
            r10.price = r11;
            r51 = [];
            r51[0] = r10;
            if (r32) { block = 2628; continue; }
            r10 = [];
            block = 2692; continue;
          case 2628:
            r14 = {id: null, title: null, sub: null, price: null};
            r11 = r13[15];
            r14.id = r11;
            r16 = "account.buyQuarter";
            r16 = Reflect.apply(r23, r3, [r16]);
            r14.title = r16;
            r16 = "paywall.locked.quarterSub";
            r16 = Reflect.apply(r23, r3, [r16]);
            r14.sub = r16;
            r11 = Reflect.apply(r12, r3, [r11]);
            r14.price = r11;
            r11 = [];
            r11[0] = r14;
            r10 = r11;
          case 2692:
            r0 = 1;
            r75 = r51;
            r74 = r10;
            r73 = r0;
            r2 = H.append(r75, r74, r73);
            r10 = {id: null, title: null, sub: null, price: null, badge: null};
            r11 = r29[19];
            r11 = Reflect.apply(r35, r3, [r11]);
            r11 = r11.PRODUCT_LIFETIME;
            r10.id = r11;
            r11 = "paywall.locked.lifetime";
            r11 = Reflect.apply(r23, r3, [r11]);
            r10.title = r11;
            r11 = "paywall.locked.lifetimeSub";
            r11 = Reflect.apply(r23, r3, [r11]);
            r10.sub = r11;
            r11 = r29[19];
            r11 = Reflect.apply(r35, r3, [r11]);
            r11 = r11.PRODUCT_LIFETIME;
            r11 = Reflect.apply(r12, r3, [r11]);
            r10.price = r11;
            r11 = "paywall.locked.bestValue";
            r11 = Reflect.apply(r23, r3, [r11]);
            r10.badge = r11;
            H.own(r51, r2, r10, true);
            if (r9) { block = 8114; continue; }
            r17 = r13[10];
            r11 = r17.jsxs;
            r16 = r13[4];
            r10 = r16.View;
            r9 = {style: null, children: null};
            r20 = r13[16];
            r12 = r20.column;
            r9.style = r12;
            r19 = r17.jsxs;
            r14 = r16.View;
            r12 = {style: null, children: null};
            r25 = r20.hero;
            r12.style = r25;
            r39 = r17.jsx;
            r27 = r16.View;
            r25 = {style: null, children: null};
            r42 = r20.brand;
            r25.style = r42;
            r53 = r17.jsx;
            r42 = r29[29];
            r42 = Reflect.apply(r35, r3, [r42]);
            r50 = r42.BrandLogo;
            r42 = {size: 56};
            r42 = Reflect.apply(r53, r3, [r50, r42]);
            r25.children = r42;
            r27 = Reflect.apply(r39, r3, [r27, r25]);
            r25 = [];
            r25[0] = r27;
            r27 = "lock";
            r7 = r33 === r27;
            r27 = null;
            if (!r7) { block = 3043; continue; }
            r42 = r17.jsx;
            r33 = r13[9];
            r39 = r33.default;
            r33 = {style: null, children: null};
            r53 = r20.title;
            r50 = [];
            r50[0] = r53;
            r53 = {color: null};
            r55 = r15.text;
            r53.color = r55;
            r50[1] = r53;
            r33.style = r50;
            r50 = "paywall.locked.title";
            r50 = Reflect.apply(r23, r3, [r50]);
            r33.children = r50;
            r27 = Reflect.apply(r42, r3, [r39, r33]);
          case 3043:
            r25[1] = r27;
            r27 = null;
            if (r26) { block = 3157; continue; }
            r42 = r17.jsx;
            r33 = r13[9];
            r39 = r33.default;
            r33 = r20.body;
            r50 = [];
            r50[0] = r33;
            r53 = r6;
            if (!r6) { block = 3091; continue; }
            r53 = r20.bodyLeft;
          case 3091:
            r33 = {style: null, children: null};
            r50[1] = r53;
            r53 = {color: null};
            r55 = r15.textSecondary;
            r53.color = r55;
            r50[2] = r53;
            r33.style = r50;
            if (r7) { block = 3138; continue; }
            r50 = "paywall.page.body";
            r50 = Reflect.apply(r23, r3, [r50]);
            block = 3147; continue;
          case 3138:
            r53 = "paywall.locked.body";
            r50 = Reflect.apply(r23, r3, [r53]);
          case 3147:
            r33.children = r50;
            r27 = Reflect.apply(r42, r3, [r39, r33]);
          case 3157:
            r25[2] = r27;
            r27 = null;
            if (!r43) { block = 3249; continue; }
            r42 = r17.jsx;
            r33 = r13[9];
            r39 = r33.default;
            r33 = r20.trialLine;
            r50 = [];
            r50[0] = r33;
            r53 = r6;
            if (!r53) { block = 3206; continue; }
            r53 = r20.bodyLeft;
          case 3206:
            r33 = {style: null, children: null};
            r50[1] = r53;
            r53 = {color: null};
            r55 = r15.primary;
            r53.color = r55;
            r50[2] = r53;
            r33.style = r50;
            r33.children = r43;
            r27 = Reflect.apply(r42, r3, [r39, r33]);
          case 3249:
            r25[3] = r27;
            r12.children = r25;
            r14 = Reflect.apply(r19, r3, [r14, r12]);
            r12 = [];
            r12[0] = r14;
            r14 = null;
            if (!r31) { block = 5411; continue; }
            r27 = r17.jsxs;
            r25 = r16.View;
            r19 = {style: null, children: null};
            r39 = r20.accountCard;
            r33 = [];
            r33[0] = r39;
            r39 = {backgroundColor: null, borderColor: null};
            r42 = r15.cardBg;
            r39.backgroundColor = r42;
            r42 = r15.border;
            r39.borderColor = r42;
            r33[1] = r39;
            r19.style = r33;
            r39 = null;
            if (r37) { block = 4208; continue; }
            r39 = null;
            if (r41) { block = 4208; continue; }
            r43 = r17.jsxs;
            r42 = r17.Fragment;
            r55 = r17.jsx;
            r33 = r13[9];
            r53 = r33.default;
            r50 = {style: null, children: null};
            r58 = r20.accountLabel;
            r56 = [];
            r56[0] = r58;
            r58 = {color: null};
            r59 = r15.textMuted;
            r58.color = r59;
            r56[1] = r58;
            r50.style = r56;
            r56 = "account.chooseSignIn";
            r56 = Reflect.apply(r23, r3, [r56]);
            r50.children = r56;
            r53 = Reflect.apply(r55, r3, [r53, r50]);
            r50 = [];
            r50[0] = r53;
            r56 = r17.jsxs;
            r55 = r16.View;
            r53 = {style: null, children: null};
            r58 = r20.loginRow;
            r53.style = r58;
            r66 = "telegram";
            r59 = null;
            if (r67 === r66) { block = 3812; continue; }
            r61 = r17.jsxs;
            r60 = r16.TouchableOpacity;
            r58 = r20.loginBtn;
            r62 = [];
            r62[0] = r58;
            if (r37) { block = 3527; continue; }
            r64 = r15.border;
            block = 3532; continue;
          case 3527:
            r64 = r15.primary;
          case 3532:
            r58 = {style: null, activeOpacity: 0.8, disabled: null, onPress: null, accessibilityRole: "button", accessibilityState: null, children: null};
            r63 = {borderColor: null};
            r63.borderColor = r64;
            r62[1] = r63;
            r58.style = r62;
            r4 = r36 !== r5;
            if (r4) { block = 3589; continue; }
            r62 = r29[22];
            r62 = Reflect.apply(r35, r3, [r62]);
            r62 = r62.googleAuthAvailable;
            r62 = Reflect.apply(r62, r3, []);
            r4 = !r62;
          case 3589:
            if (r4) { block = 3614; continue; }
            r62 = r29[27];
            r62 = Reflect.apply(r35, r3, [r62]);
            r62 = r62.creemConfiguredNow;
            r62 = Reflect.apply(r62, r3, []);
            r4 = !r62;
          case 3614:
            r58.disabled = r4;
            r62 = make25978(r21);
            r58.onPress = r62;
            r62 = {selected: null};
            r4 = r37 !== r5;
            r62.selected = r4;
            r58.accessibilityState = r62;
            r64 = r17.jsx;
            r62 = r29[30];
            r62 = Reflect.apply(r35, r3, [r62]);
            r63 = r62.GoogleIcon;
            r62 = {size: 18};
            r63 = Reflect.apply(r64, r3, [r63, r62]);
            r62 = [];
            r62[0] = r63;
            r68 = r17.jsx;
            r64 = r33.default;
            r63 = {style: null, children: "Google"};
            r70 = r20.loginLabel;
            r69 = [];
            r69[0] = r70;
            r70 = {color: null};
            r71 = r15.text;
            r70.color = r71;
            r69[1] = r70;
            r63.style = r69;
            r63 = Reflect.apply(r68, r3, [r64, r63]);
            r62[1] = r63;
            r64 = "google";
            r63 = null;
            if (!(r67 === r64)) { block = 3798; continue; }
            r69 = r17.jsx;
            r68 = r16.ActivityIndicator;
            r64 = {size: "small", color: null};
            r70 = r15.textMuted;
            r64.color = r70;
            r63 = Reflect.apply(r69, r3, [r68, r64]);
          case 3798:
            r62[2] = r63;
            r58.children = r62;
            r59 = Reflect.apply(r61, r3, [r60, r58]);
          case 3812:
            r58 = [];
            r58[0] = r59;
            r60 = "google";
            r59 = null;
            if (r67 === r60) { block = 4102; continue; }
            r62 = r17.jsxs;
            r61 = r16.TouchableOpacity;
            r60 = r20.loginBtn;
            r63 = [];
            r63[0] = r60;
            if (r41) { block = 3868; continue; }
            r68 = r15.border;
            block = 3873; continue;
          case 3868:
            r68 = r15.primary;
          case 3873:
            r60 = {style: null, activeOpacity: 0.8, disabled: null, onPress: null, accessibilityRole: "button", accessibilityState: null, children: null};
            r64 = {borderColor: null};
            r64.borderColor = r68;
            r63[1] = r64;
            r60.style = r63;
            r4 = r36 !== r5;
            if (r4) { block = 3912; continue; }
            r4 = r67 !== r5;
          case 3912:
            r60.disabled = r4;
            r63 = make25979(r21);
            r60.onPress = r63;
            r63 = {selected: null};
            r63.selected = r41;
            r60.accessibilityState = r63;
            r68 = r17.jsx;
            r63 = r29[30];
            r63 = Reflect.apply(r35, r3, [r63]);
            r64 = r63.TelegramIcon;
            r63 = {size: 18};
            r64 = Reflect.apply(r68, r3, [r64, r63]);
            r63 = [];
            r63[0] = r64;
            r69 = r17.jsx;
            r68 = r33.default;
            r64 = {style: null, children: "Telegram"};
            r71 = r20.loginLabel;
            r70 = [];
            r70[0] = r71;
            r71 = {color: null};
            r72 = r15.text;
            r71.color = r72;
            r70[1] = r71;
            r64.style = r70;
            r64 = Reflect.apply(r69, r3, [r68, r64]);
            r63[1] = r64;
            r64 = null;
            if (!(r67 === r66)) { block = 4088; continue; }
            r68 = r17.jsx;
            r67 = r16.ActivityIndicator;
            r66 = {size: "small", color: null};
            r69 = r15.textMuted;
            r66.color = r69;
            r64 = Reflect.apply(r68, r3, [r67, r66]);
          case 4088:
            r63[2] = r64;
            r60.children = r63;
            r59 = Reflect.apply(r62, r3, [r61, r60]);
          case 4102:
            r58[1] = r59;
            r53.children = r58;
            r53 = Reflect.apply(r56, r3, [r55, r53]);
            r50[1] = r53;
            r53 = null;
            if (!r57) { block = 4188; continue; }
            r56 = r17.jsx;
            r55 = r33.default;
            r33 = {style: null, children: null};
            r59 = r20.accountError;
            r58 = [];
            r58[0] = r59;
            r59 = {color: null};
            r60 = r15.error;
            r59.color = r60;
            r58[1] = r59;
            r33.style = r58;
            r33.children = r57;
            r53 = Reflect.apply(r56, r3, [r55, r33]);
          case 4188:
            r33 = {children: null};
            r50[2] = r53;
            r33.children = r50;
            r39 = Reflect.apply(r43, r3, [r42, r33]);
          case 4208:
            r33 = [];
            r33[0] = r39;
            if (r37) { block = 4699; continue; }
            if (r41) { block = 4330; continue; }
            r39 = r29[27];
            r39 = Reflect.apply(r35, r3, [r39]);
            r39 = r39.creemConfiguredNow;
            r42 = Reflect.apply(r39, r3, []);
            r39 = null;
            if (r42) { block = 4325; continue; }
            r50 = r17.jsx;
            r42 = r13[9];
            r43 = r42.default;
            r42 = {style: null, children: null};
            r55 = r20.signedMeta;
            r53 = [];
            r53[0] = r55;
            r55 = {color: null};
            r56 = r15.textMuted;
            r55.color = r56;
            r53[1] = r55;
            r42.style = r53;
            r53 = "account.unconfigured";
            r53 = Reflect.apply(r23, r3, [r53]);
            r42.children = r53;
            r39 = Reflect.apply(r50, r3, [r43, r42]);
          case 4325:
            block = 4694; continue;
          case 4330:
            r50 = r17.jsxs;
            r43 = r16.View;
            r42 = {style: null, children: null};
            r53 = r20.signedRow;
            r42.style = r53;
            r56 = r17.jsx;
            r55 = r16.View;
            r53 = {style: null, children: null};
            r58 = r20.avatar;
            r57 = [];
            r57[0] = r58;
            r58 = {backgroundColor: null};
            r59 = r15.surface;
            r58.backgroundColor = r59;
            r57[1] = r58;
            r53.style = r57;
            r59 = r17.jsx;
            r57 = r29[30];
            r57 = Reflect.apply(r35, r3, [r57]);
            r58 = r57.TelegramIcon;
            r57 = {size: 22};
            r57 = Reflect.apply(r59, r3, [r58, r57]);
            r53.children = r57;
            r55 = Reflect.apply(r56, r3, [r55, r53]);
            r53 = [];
            r53[0] = r55;
            r57 = r17.jsxs;
            r56 = r16.View;
            r55 = {style: null, children: null};
            r58 = r20.signedMain;
            r55.style = r58;
            r61 = r17.jsx;
            r59 = r13[9];
            r60 = r59.default;
            r58 = {style: null, children: null};
            r63 = r20.signedValue;
            r62 = [];
            r62[0] = r63;
            r63 = {color: null};
            r64 = r15.text;
            r63.color = r64;
            r62[1] = r63;
            r58.style = r62;
            r62 = "account.telegramConnected";
            r62 = Reflect.apply(r23, r3, [r62]);
            r58.children = r62;
            r60 = Reflect.apply(r61, r3, [r60, r58]);
            r58 = [];
            r58[0] = r60;
            r61 = r17.jsx;
            r60 = r59.default;
            r59 = {style: null, children: null};
            r63 = r20.signedMeta;
            r62 = [];
            r62[0] = r63;
            r63 = {color: null};
            r64 = r15.textMuted;
            r63.color = r64;
            r62[1] = r63;
            r59.style = r62;
            r62 = "account.signInMethod";
            r64 = Reflect.apply(r23, r3, [r62]);
            r62 = globalThis;
            r62 = H.globalValue("HermesInternal");
            r63 = r62.concat;
            r62 = " · Telegram";
            r62 = Reflect.apply(r63, r65, [r64, r62]);
            r59.children = r62;
            r59 = Reflect.apply(r61, r3, [r60, r59]);
            r58[1] = r59;
            r55.children = r58;
            r55 = Reflect.apply(r57, r3, [r56, r55]);
            r53[1] = r55;
            r42.children = r53;
            r39 = Reflect.apply(r50, r3, [r43, r42]);
          case 4694:
            block = 5122; continue;
          case 4699:
            r50 = r17.jsxs;
            r43 = r16.View;
            r42 = {style: null, children: null};
            r53 = r20.signedRow;
            r42.style = r53;
            r56 = r17.jsx;
            r55 = r16.View;
            r53 = {style: null, children: null};
            r58 = r20.avatar;
            r57 = [];
            r57[0] = r58;
            r58 = {backgroundColor: null};
            r59 = r15.surface;
            r58.backgroundColor = r59;
            r57[1] = r58;
            r53.style = r57;
            r60 = r17.jsx;
            r59 = r13[9];
            r58 = r59.default;
            r57 = {style: null, children: null};
            r62 = r20.avatarText;
            r61 = [];
            r61[0] = r62;
            r62 = {color: null};
            r63 = r15.text;
            r62.color = r63;
            r61[1] = r62;
            r57.style = r61;
            r62 = r37.email;
            r61 = r62.slice;
            r62 = Reflect.apply(r61, r62, [r1, r0]);
            r61 = r62.toUpperCase;
            r61 = Reflect.apply(r61, r62, []);
            r57.children = r61;
            r57 = Reflect.apply(r60, r3, [r58, r57]);
            r53.children = r57;
            r55 = Reflect.apply(r56, r3, [r55, r53]);
            r53 = [];
            r53[0] = r55;
            r57 = r17.jsxs;
            r56 = r16.View;
            r55 = {style: null, children: null};
            r58 = r20.signedMain;
            r55.style = r58;
            r61 = r17.jsx;
            r60 = r59.default;
            r58 = {style: null, numberOfLines: 1, selectable: true, children: null};
            r63 = r20.signedValue;
            r62 = [];
            r62[0] = r63;
            r63 = {color: null};
            r64 = r15.text;
            r63.color = r64;
            r62[1] = r63;
            r58.style = r62;
            r62 = r37.email;
            r58.children = r62;
            r60 = Reflect.apply(r61, r3, [r60, r58]);
            r58 = [];
            r58[0] = r60;
            r61 = r17.jsx;
            r60 = r59.default;
            r59 = {style: null, children: null};
            r63 = r20.signedMeta;
            r62 = [];
            r62[0] = r63;
            r63 = {color: null};
            r64 = r15.textMuted;
            r63.color = r64;
            r62[1] = r63;
            r59.style = r62;
            r62 = "account.signInMethod";
            r64 = Reflect.apply(r23, r3, [r62]);
            r62 = globalThis;
            r62 = H.globalValue("HermesInternal");
            r63 = r62.concat;
            r62 = " · Google";
            r62 = Reflect.apply(r63, r65, [r64, r62]);
            r59.children = r62;
            r59 = Reflect.apply(r61, r3, [r60, r59]);
            r58[1] = r59;
            r55.children = r58;
            r55 = Reflect.apply(r57, r3, [r56, r55]);
            r53[1] = r55;
            r42.children = r53;
            r39 = Reflect.apply(r50, r3, [r43, r42]);
          case 5122:
            r33[1] = r39;
            r39 = r29[21];
            r39 = Reflect.apply(r35, r3, [r39]);
            r39 = r39.devMockAvailable;
            r42 = Reflect.apply(r39, r3, []);
            r39 = null;
            if (!r42) { block = 5235; continue; }
            r50 = r17.jsx;
            r42 = r13[5];
            r43 = r42.default;
            r57 = "off";
            if (!r40) { block = 5175; continue; }
            r57 = "on";
          case 5175:
            r42 = {variant: "text", title: null, onPress: null};
            r53 = globalThis;
            r53 = H.globalValue("HermesInternal");
            r56 = r53.concat;
            r55 = ")";
            r53 = "Dev only · mock sign-in (";
            r53 = Reflect.apply(r56, r53, [r57, r55]);
            r42.title = r53;
            r53 = make25980(r21);
            r42.onPress = r53;
            r39 = Reflect.apply(r50, r3, [r43, r42]);
          case 5235:
            r33[2] = r39;
            if (r37) { block = 5323; continue; }
            r39 = null;
            if (!r41) { block = 5321; continue; }
            r50 = r17.jsx;
            r42 = r13[5];
            r43 = r42.default;
            r42 = {variant: "text", title: null, loading: null, disabled: null, onPress: null};
            r53 = "account.signOut";
            r53 = Reflect.apply(r23, r3, [r53]);
            r42.title = r53;
            r53 = "signout";
            r4 = r36 === r53;
            r42.loading = r4;
            r4 = r36 !== r5;
            r42.disabled = r4;
            r53 = make25982(r21);
            r42.onPress = r53;
            r39 = Reflect.apply(r50, r3, [r43, r42]);
          case 5321:
            block = 5397; continue;
          case 5323:
            r50 = r17.jsx;
            r42 = r13[5];
            r43 = r42.default;
            r42 = {variant: "text", title: null, loading: null, disabled: null, onPress: null};
            r53 = "account.signOut";
            r53 = Reflect.apply(r23, r3, [r53]);
            r42.title = r53;
            r53 = "signout";
            r4 = r36 === r53;
            r42.loading = r4;
            r4 = r36 !== r5;
            r42.disabled = r4;
            r53 = make25981(r21);
            r42.onPress = r53;
            r39 = Reflect.apply(r50, r3, [r43, r42]);
          case 5397:
            r33[3] = r39;
            r19.children = r33;
            r14 = Reflect.apply(r27, r3, [r25, r19]);
          case 5411:
            r12[1] = r14;
            r27 = r17.jsxs;
            r25 = r17.Fragment;
            r19 = {children: null};
            if (r26) { block = 6383; continue; }
            r39 = r17.jsx;
            r33 = r16.View;
            r14 = {style: null, children: null};
            r42 = r20.benefits;
            r14.style = r42;
            r50 = r13[14];
            r43 = r50.map;
            r42 = make25983(r21);
            r42 = Reflect.apply(r43, r50, [r42]);
            r14.children = r42;
            r33 = Reflect.apply(r39, r3, [r33, r14]);
            r14 = [];
            r14[0] = r33;
            if (r32) { block = 6280; continue; }
            r33 = r17.jsxs;
            r32 = r17.Fragment;
            r50 = r17.jsx;
            r43 = r13[9];
            r42 = r43.default;
            r39 = {style: null, children: null};
            r55 = r20.sectionLabel;
            r53 = [];
            r53[0] = r55;
            r55 = {color: null};
            r56 = r15.textMuted;
            r55.color = r56;
            r53[1] = r55;
            r39.style = r53;
            r53 = "paywall.plan.title";
            r53 = Reflect.apply(r23, r3, [r53]);
            r39.children = r53;
            r42 = Reflect.apply(r50, r3, [r42, r39]);
            r39 = [];
            r39[0] = r42;
            r53 = r17.jsx;
            r50 = r43.default;
            r42 = {style: null, children: null};
            r56 = r20.planHint;
            r55 = [];
            r55[0] = r56;
            r56 = {color: null};
            r57 = r15.textMuted;
            r56.color = r57;
            r55[1] = r56;
            r42.style = r55;
            r55 = "paywall.plan.hint";
            r55 = Reflect.apply(r23, r3, [r55]);
            r42.children = r55;
            r42 = Reflect.apply(r53, r3, [r50, r42]);
            r39[1] = r42;
            r50 = r51.map;
            r42 = make25984(r21);
            r42 = Reflect.apply(r50, r51, [r42]);
            r39[2] = r42;
            r42 = r29[19];
            r42 = Reflect.apply(r35, r3, [r42]);
            r50 = r42.PRODUCT_MONTHLY;
            r42 = null;
            if (!(r44 === r50)) { block = 5827; continue; }
            r53 = r17.jsx;
            r51 = r43.default;
            r50 = {style: null, children: null};
            r56 = r20.renewNote;
            r55 = [];
            r55[0] = r56;
            r56 = {color: null};
            r57 = r15.textMuted;
            r56.color = r57;
            r55[1] = r56;
            r50.style = r55;
            r55 = "Creem";
            if (r31) { block = 5797; continue; }
            r56 = r29[19];
            r56 = Reflect.apply(r35, r3, [r56]);
            r56 = r56.storeName;
            r55 = Reflect.apply(r56, r3, []);
          case 5797:
            r56 = {store: null};
            r56.store = r55;
            r55 = "paywall.locked.renewNote";
            r55 = Reflect.apply(r23, r3, [r55, r56]);
            r50.children = r55;
            r42 = Reflect.apply(r53, r3, [r51, r50]);
          case 5827:
            r39[3] = r42;
            r42 = null;
            if (!r28) { block = 5908; continue; }
            r53 = r17.jsx;
            r51 = r43.default;
            r50 = {style: null, children: null};
            r56 = r20.note;
            r55 = [];
            r55[0] = r56;
            r56 = {color: null};
            r57 = r15.textSecondary;
            r56.color = r57;
            r55[1] = r56;
            r50.style = r55;
            r55 = "paywall.locked.offline";
            r55 = Reflect.apply(r23, r3, [r55]);
            r50.children = r55;
            r42 = Reflect.apply(r53, r3, [r51, r50]);
          case 5908:
            r39[4] = r42;
            r42 = null;
            if (!r54) { block = 5980; continue; }
            r53 = r17.jsx;
            r51 = r43.default;
            r50 = {style: null, children: null};
            r56 = r20.note;
            r55 = [];
            r55[0] = r56;
            r56 = {color: null};
            r57 = r15.textSecondary;
            r56.color = r57;
            r55[1] = r56;
            r50.style = r55;
            r50.children = r54;
            r42 = Reflect.apply(r53, r3, [r51, r50]);
          case 5980:
            r39[5] = r42;
            r42 = null;
            if (!r52) { block = 6051; continue; }
            r51 = r17.jsx;
            r50 = r43.default;
            r43 = {style: null, children: null};
            r54 = r20.error;
            r53 = [];
            r53[0] = r54;
            r54 = {color: null};
            r55 = r15.error;
            r54.color = r55;
            r53[1] = r54;
            r43.style = r53;
            r43.children = r52;
            r42 = Reflect.apply(r51, r3, [r50, r43]);
          case 6051:
            r39[6] = r42;
            if (r28) { block = 6164; continue; }
            if (r47) { block = 6164; continue; }
            r43 = r17.jsx;
            r28 = r13[5];
            r42 = r28.default;
            r28 = "plan";
            r4 = r36 === r28;
            if (r4) { block = 6100; continue; }
            if (!r48) { block = 6098; continue; }
            r28 = "account.confirming";
            r45 = Reflect.apply(r23, r3, [r28]);
          case 6098:
            block = 6109; continue;
          case 6100:
            r28 = "paywall.locked.pending";
            r45 = Reflect.apply(r23, r3, [r28]);
          case 6109:
            r28 = {title: null, onPress: null, disabled: null, loading: null};
            r28.title = r45;
            r45 = make25986(r21);
            r28.onPress = r45;
            r45 = r36 !== r5;
            if (r45) { block = 6142; continue; }
            r45 = !r49;
          case 6142:
            if (r45) { block = 6148; continue; }
            r45 = r48;
          case 6148:
            r28.disabled = r45;
            r28.loading = r4;
            r42 = Reflect.apply(r43, r3, [r42, r28]);
            block = 6258; continue;
          case 6164:
            r45 = r17.jsx;
            r28 = r13[5];
            r43 = r28.default;
            if (r46) { block = 6192; continue; }
            r28 = "paywall.locked.retry";
            r48 = Reflect.apply(r23, r3, [r28]);
            block = 6201; continue;
          case 6192:
            r28 = "common.retrying";
            r48 = Reflect.apply(r23, r3, [r28]);
          case 6201:
            r28 = {variant: "ghost", title: null, loading: null, loadingTitle: null, onPress: null, disabled: null};
            r28.title = r48;
            r28.loading = r47;
            r47 = "common.retrying";
            r47 = Reflect.apply(r23, r3, [r47]);
            r28.loadingTitle = r47;
            r47 = make25985(r21);
            r28.onPress = r47;
            if (r46) { block = 6248; continue; }
            r46 = r36 !== r5;
          case 6248:
            r28.disabled = r46;
            r42 = Reflect.apply(r45, r3, [r43, r28]);
          case 6258:
            r28 = {children: null};
            r39[7] = r42;
            r28.children = r39;
            r28 = Reflect.apply(r33, r3, [r32, r28]);
            block = 6364; continue;
          case 6280:
            r39 = r17.jsx;
            r32 = r13[7];
            r33 = r32.default;
            r32 = {signedIn: null, initialPlan: null, mock: null};
            r32.signedIn = r41;
            r41 = r29[19];
            r41 = Reflect.apply(r35, r3, [r41]);
            r42 = r41.PRODUCT_MONTHLY;
            r41 = "monthly";
            if (r44 === r42) { block = 6350; continue; }
            r43 = r13[15];
            r42 = "lifetime";
            if (!(r44 === r43)) { block = 6347; continue; }
            r42 = "quarter";
          case 6347:
            r41 = r42;
          case 6350:
            r32.initialPlan = r41;
            r32.mock = r40;
            r28 = Reflect.apply(r39, r3, [r33, r32]);
          case 6364:
            r14[1] = r28;
            r19.children = r14;
            r14 = Reflect.apply(r27, r3, [r25, r19]);
            block = 6764; continue;
          case 6383:
            r33 = r17.jsxs;
            r32 = r16.View;
            r28 = {style: null, children: null};
            r40 = r20.ownedCard;
            r39 = [];
            r39[0] = r40;
            r40 = {backgroundColor: null, borderColor: null};
            r41 = r15.cardBg;
            r40.backgroundColor = r41;
            r41 = r15.border;
            r40.borderColor = r41;
            r39[1] = r40;
            r28.style = r39;
            r39 = r17.jsx;
            r29 = r29[32];
            r29 = Reflect.apply(r35, r3, [r29]);
            r35 = r29.IconCheckOutline16;
            r29 = {size: 22, color: null};
            r40 = r15.success;
            r29.color = r40;
            r29 = Reflect.apply(r39, r3, [r35, r29]);
            r35 = [];
            r35[0] = r29;
            r41 = r17.jsx;
            r29 = r13[9];
            r40 = r29.default;
            r39 = {style: null, children: null};
            r43 = r20.owned;
            r42 = [];
            r42[0] = r43;
            r43 = {color: null};
            r44 = r15.success;
            r43.color = r44;
            r42[1] = r43;
            r39.style = r42;
            r42 = r30.entitlement;
            r43 = r42.kind;
            r42 = "lifetime";
            if (r43 === r42) { block = 6587; continue; }
            r42 = "paywall.locked.ownedSubscribed";
            r42 = Reflect.apply(r23, r3, [r42]);
            block = 6596; continue;
          case 6587:
            r43 = "paywall.locked.ownedLifetime";
            r42 = Reflect.apply(r23, r3, [r43]);
          case 6596:
            r39.children = r42;
            r39 = Reflect.apply(r41, r3, [r40, r39]);
            r35[1] = r39;
            r28.children = r35;
            r32 = Reflect.apply(r33, r3, [r32, r28]);
            r28 = [];
            r28[0] = r32;
            r33 = r17.jsx;
            r32 = r29.default;
            r29 = {style: null, children: null};
            r39 = r20.ownedHint;
            r35 = [];
            r35[0] = r39;
            r39 = {color: null};
            r40 = r15.textSecondary;
            r39.color = r40;
            r35[1] = r39;
            r29.style = r35;
            if (r31) { block = 6695; continue; }
            r35 = "paywall.locked.ownedHint";
            r35 = Reflect.apply(r23, r3, [r35]);
            block = 6740; continue;
          case 6695:
            if (r37) { block = 6728; continue; }
            r37 = "code";
            if (r38 === r37) { block = 6717; continue; }
            r37 = "account.ownedHintTg";
            r37 = Reflect.apply(r23, r3, [r37]);
            block = 6726; continue;
          case 6717:
            r38 = "account.ownedHintUsdt";
            r37 = Reflect.apply(r23, r3, [r38]);
          case 6726:
            block = 6737; continue;
          case 6728:
            r38 = "account.ownedHint";
            r37 = Reflect.apply(r23, r3, [r38]);
          case 6737:
            r35 = r37;
          case 6740:
            r29.children = r35;
            r29 = Reflect.apply(r33, r3, [r32, r29]);
            r28[1] = r29;
            r19.children = r28;
            r14 = Reflect.apply(r27, r3, [r25, r19]);
          case 6764:
            r12[2] = r14;
            r25 = r17.jsx;
            r19 = r16.View;
            r14 = {style: null, children: null};
            r27 = r20.actions;
            r14.style = r27;
            r29 = r17.jsxs;
            if (r26) { block = 7038; continue; }
            r27 = r16.View;
            r26 = {style: null, children: null};
            r28 = r20.secondaryRow;
            r26.style = r28;
            r35 = r17.jsx;
            r33 = r13[5];
            r32 = r33.default;
            r28 = {variant: "ghost", style: null, title: null, accessibilityLabel: null, loading: null, onPress: null, disabled: null};
            r37 = r20.flex1;
            r28.style = r37;
            r37 = "paywall.locked.restoreShort";
            r37 = Reflect.apply(r23, r3, [r37]);
            r28.title = r37;
            r37 = "restore";
            r4 = r36 === r37;
            if (r4) { block = 6895; continue; }
            r37 = "paywall.locked.restore";
            r37 = Reflect.apply(r23, r3, [r37]);
            block = 6904; continue;
          case 6895:
            r38 = "paywall.locked.restoring";
            r37 = Reflect.apply(r23, r3, [r38]);
          case 6904:
            r28.accessibilityLabel = r37;
            r28.loading = r4;
            r37 = make25987(r21);
            r28.onPress = r37;
            r4 = r36 !== r5;
            r28.disabled = r4;
            r32 = Reflect.apply(r35, r3, [r32, r28]);
            r28 = [];
            r28[0] = r32;
            r32 = null;
            if (!r7) { block = 7019; continue; }
            r32 = null;
            if (!r34) { block = 7019; continue; }
            r36 = r17.jsx;
            r35 = r33.default;
            r33 = {variant: "ghost", style: null, title: null, accessibilityLabel: null, onPress: null};
            r37 = r20.flex1;
            r33.style = r37;
            r37 = "paywall.locked.checkUpdateShort";
            r37 = Reflect.apply(r23, r3, [r37]);
            r33.title = r37;
            r37 = "paywall.locked.checkUpdate";
            r37 = Reflect.apply(r23, r3, [r37]);
            r33.accessibilityLabel = r37;
            r33.onPress = r34;
            r32 = Reflect.apply(r36, r3, [r35, r33]);
          case 7019:
            r28[1] = r32;
            r26.children = r28;
            r26 = Reflect.apply(r29, r3, [r27, r26]);
            block = 7269; continue;
          case 7038:
            r28 = r17.Fragment;
            r27 = null;
            if (r31) { block = 7123; continue; }
            r30 = r30.entitlement;
            r31 = r30.kind;
            r30 = "subscription";
            r27 = null;
            if (!(r31 === r30)) { block = 7123; continue; }
            r32 = r17.jsx;
            r30 = r13[5];
            r31 = r30.default;
            r30 = {variant: "ghost", title: null, onPress: null};
            r33 = "paywall.locked.manage";
            r33 = Reflect.apply(r23, r3, [r33]);
            r30.title = r33;
            r33 = make25988(r13);
            r30.onPress = r33;
            r27 = Reflect.apply(r32, r3, [r31, r30]);
          case 7123:
            r30 = [];
            r30[0] = r27;
            r27 = null;
            if (!r6) { block = 7188; continue; }
            r27 = null;
            if (!r18) { block = 7188; continue; }
            r33 = r17.jsx;
            r31 = r13[5];
            r32 = r31.default;
            r31 = {variant: "primary", title: null, onPress: null};
            r35 = "paywall.page.continue";
            r35 = Reflect.apply(r23, r3, [r35]);
            r31.title = r35;
            r31.onPress = r18;
            r27 = Reflect.apply(r33, r3, [r32, r31]);
          case 7188:
            r30[1] = r27;
            r31 = null;
            if (!r7) { block = 7249; continue; }
            r31 = null;
            if (!r34) { block = 7249; continue; }
            r33 = r17.jsx;
            r27 = r13[5];
            r32 = r27.default;
            r27 = {variant: "ghost", title: null, onPress: null};
            r35 = "paywall.locked.checkUpdate";
            r35 = Reflect.apply(r23, r3, [r35]);
            r27.title = r35;
            r27.onPress = r34;
            r31 = Reflect.apply(r33, r3, [r32, r27]);
          case 7249:
            r27 = {children: null};
            r30[2] = r31;
            r27.children = r30;
            r26 = Reflect.apply(r29, r3, [r28, r27]);
          case 7269:
            r14.children = r26;
            r14 = Reflect.apply(r25, r3, [r19, r14]);
            r12[3] = r14;
            r25 = r17.jsxs;
            r19 = r16.View;
            r14 = {style: null, children: null};
            r26 = r20.legal;
            r14.style = r26;
            r28 = r17.jsx;
            r27 = r16.TouchableOpacity;
            r26 = {onPress: null, children: null};
            r29 = make25989(r13);
            r26.onPress = r29;
            r32 = r17.jsx;
            r30 = r13[9];
            r31 = r30.default;
            r29 = {style: null, children: null};
            r34 = r20.legalText;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r35 = r15.textMuted;
            r34.color = r35;
            r33[1] = r34;
            r29.style = r33;
            r33 = "paywall.locked.terms";
            r33 = Reflect.apply(r23, r3, [r33]);
            r29.children = r33;
            r29 = Reflect.apply(r32, r3, [r31, r29]);
            r26.children = r29;
            r27 = Reflect.apply(r28, r3, [r27, r26]);
            r26 = [];
            r26[0] = r27;
            r29 = r17.jsx;
            r28 = r30.default;
            r27 = {style: null, children: "·"};
            r32 = r20.legalText;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r33 = r15.textMuted;
            r32.color = r33;
            r31[1] = r32;
            r27.style = r31;
            r27 = Reflect.apply(r29, r3, [r28, r27]);
            r26[1] = r27;
            r29 = r17.jsx;
            r28 = r16.TouchableOpacity;
            r27 = {onPress: null, children: null};
            r31 = make25990(r13);
            r27.onPress = r31;
            r32 = r17.jsx;
            r31 = r30.default;
            r30 = {style: null, children: null};
            r34 = r20.legalText;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r35 = r15.textMuted;
            r34.color = r35;
            r33[1] = r34;
            r30.style = r33;
            r33 = "paywall.locked.privacy";
            r33 = Reflect.apply(r23, r3, [r33]);
            r30.children = r33;
            r30 = Reflect.apply(r32, r3, [r31, r30]);
            r27.children = r30;
            r27 = Reflect.apply(r29, r3, [r28, r27]);
            r26[2] = r27;
            r14.children = r26;
            r14 = Reflect.apply(r25, r3, [r19, r14]);
            r12[4] = r14;
            r9.children = r12;
            r19 = Reflect.apply(r11, r3, [r10, r9]);
            r11 = r17.jsxs;
            r10 = r16.View;
            r9 = {style: null, children: null};
            if (r6) { block = 7893; continue; }
            r12 = r16.StyleSheet;
            r14 = r12.absoluteFill;
            r12 = [];
            r12[0] = r14;
            r14 = r20.root;
            r12[1] = r14;
            r14 = {backgroundColor: null, paddingTop: null};
            r15 = r15.background;
            r14.backgroundColor = r15;
            r15 = r22.top;
            r0 = 20;
            r15 = r15 + r0;
            r14.paddingTop = r15;
            r12[2] = r14;
            r9.style = r12;
            r15 = r17.jsx;
            r12 = r13[8];
            r14 = r12.default;
            r12 = {visible: null, onClose: null, onSignedIn: null};
            r12.visible = r24;
            r25 = make25993(r21);
            r12.onClose = r25;
            r25 = make25994(r21);
            r12.onSignedIn = r25;
            r14 = Reflect.apply(r15, r3, [r14, r12]);
            r12 = [];
            r12[0] = r14;
            r25 = r17.jsx;
            r15 = r16.ScrollView;
            r14 = {contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
            r27 = r20.scroll;
            r26 = [];
            r26[0] = r27;
            r27 = {paddingBottom: null};
            r28 = globalThis;
            r30 = H.globalValue("Math");
            r29 = r30.max;
            r28 = r22.bottom;
            r0 = 16;
            r28 = Reflect.apply(r29, r30, [r28, r0]);
            r28 = r28 + r0;
            r27.paddingBottom = r28;
            r26[1] = r27;
            r14.contentContainerStyle = r26;
            r14.children = r19;
            r14 = Reflect.apply(r25, r3, [r15, r14]);
            r12[1] = r14;
            r9.children = r12;
            r12 = Reflect.apply(r11, r3, [r10, r9]);
            return r12;
          case 7893:
            r12 = r20.pageRoot;
            r9.style = r12;
            r15 = r17.jsx;
            r12 = r13[8];
            r14 = r12.default;
            r12 = {visible: null, onClose: null, onSignedIn: null};
            r12.visible = r24;
            r24 = make25991(r21);
            r12.onClose = r24;
            r21 = make25992(r21);
            r12.onSignedIn = r21;
            r14 = Reflect.apply(r15, r3, [r14, r12]);
            r12 = [];
            r12[0] = r14;
            r15 = r17.jsx;
            r13 = r13[6];
            r14 = r13.default;
            r13 = {title: null, onBack: null, children: null};
            r21 = "paywall.page.title";
            r21 = Reflect.apply(r23, r3, [r21]);
            r13.title = r21;
            r13.onBack = r18;
            r18 = r17.jsx;
            r17 = r16.ScrollView;
            r16 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
            r21 = r20.flex;
            r16.style = r21;
            r21 = r20.scroll;
            r20 = [];
            r20[0] = r21;
            r21 = {paddingBottom: null};
            r22 = r22.bottom;
            r0 = 32;
            r22 = r22 + r0;
            r21.paddingBottom = r22;
            r20[1] = r21;
            r16.contentContainerStyle = r20;
            r16.children = r19;
            r16 = Reflect.apply(r18, r3, [r17, r16]);
            r13.children = r16;
            r13 = Reflect.apply(r15, r3, [r14, r13]);
            r12[1] = r13;
            r9.children = r12;
            r9 = Reflect.apply(r11, r3, [r10, r9]);
            return r9;
          case 8114:
            return r5;
        }
      }
    }, env);
  }

  // F15385 · get
  function make15385(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.shouldShowPaywall;
    }, env);
  }

  // F15386 · get
  function make15386(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.shouldShowSubscriptionEntry;
    }, env);
  }

  // F25956 · ensureSignedIn
  function make25956(env) {
    return H.capture(function ensureSignedIn() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[35];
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

  // F25957 · _ensureSignedIn
  function make25957(env) {
    return H.capture(function _ensureSignedIn() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make33471(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[35] = r2;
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

  // F25958 · doSignIn
  function make25958(env) {
    return H.capture(function doSignIn() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[37];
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

  // F25959 · _doSignIn
  function make25959(env) {
    return H.capture(function _doSignIn() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make33472(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[37] = r2;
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

  // F25960 · doSignOut
  function make25960(env) {
    return H.capture(function doSignOut() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[39];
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

  // F25961 · _doSignOut
  function make25961(env) {
    return H.capture(function _doSignOut() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make33473(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[39] = r2;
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

  // F25962 · doSignOutTelegram
  function make25962(env) {
    return H.capture(function doSignOutTelegram() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[41];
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

  // F25963 · _doSignOutTelegram
  function make25963(env) {
    return H.capture(function _doSignOutTelegram() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make33474(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[41] = r2;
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

  // F25964 · buy
  function make25964(env) {
    return H.capture(function buy(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[46];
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

  // F25965 · _buy
  function make25965(env) {
    return H.capture(function _buy() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make33475(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[46] = r2;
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

  // F25966 · doRestore
  function make25966(env) {
    return H.capture(function doRestore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[48];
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

  // F25967 · _doRestore
  function make25967(env) {
    return H.capture(function _doRestore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make33476(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[48] = r2;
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

  // F25968
  function make25968(env) {
    return H.capture(function fn25968() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make33477(scope));
    }, env);
  }

  // F25969
  function make25969(env) {
    return H.capture(function fn25969() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[3];
      if (r1) {
        r1 = r2[4];
        if (r1) {
          r4 = r2[16];
          r1 = env.p;
          r3 = r1[15];
          if (!(!(r4 === r3))) {
            r2 = r2[17];
            r3 = r1[0];
            r1 = r1[1];
            r1 = r1[19];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r1 = r1.PRODUCT_LIFETIME;
            r1 = Reflect.apply(r2, r0, [r1]);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25970
  function make25970(env) {
    return H.capture(function fn25970() {
      const value = env[28];
      value.current = true;
      const value2 = env[32];
      value2();
      return make33478(env);
    }, env);
  }

  // F25971
  function make25971(env) {
    return H.capture(function fn25971() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r1 = env;
      r1 = r1[0];
      r0 = null;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25972
  function make25972(env) {
    return H.capture(function fn25972() {
      return void 0;
    }, env);
  }

  // F25973
  function make25973(env) {
    return H.capture(function fn25973(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(null);
      r3 = arg1;
      r2[0] = r3;
      r3 = env;
      r4 = r3[7];
      r3 = r4.find;
      r2 = make33479(r2);
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.displayPrice;
      }
      if (!(!(r2 == r0))) {
        r2 = null;
      }
      return r2;
    }, env);
  }

  // F25974
  function make25974(env) {
    return H.capture(function fn25974() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[30];
      r4 = r3.current;
      r1 = null;
      if (!(r4 === r1)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.current = r1;
      }
      r2 = r2[27];
      r0 = false;
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r0]);
      return r1;
    }, env);
  }

  // F25975
  function make25975(env) {
    return H.capture(function fn25975(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[28];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.confirmStep;
      r1 = false;
      r2 = arg1;
      r4 = Reflect.apply(r3, r0, [r2, r1]);
      r2 = r4.ask;
      if (!(r2)) {
        return r0;
      }
      r2 = env;
      r5 = r2[27];
      r3 = r4.blockBuy;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r2[30];
      r5 = globalThis;
      r5 = H.globalValue("setTimeout");
      r4 = r4.delayMs;
      r2 = make33480(r2);
      r2 = Reflect.apply(r5, r0, [r2, r4]);
      r3.current = r2;
      return r0;
    }, env);
  }

  // F25976
  function make25976(env) {
    return H.capture(function fn25976() {
      const value = env[42];
      value();
      const value2 = env[29];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value3 = Reflect.apply(get_now, global_Date, []);
      value2.current = value3;
      const value4 = env[43];
      value4(0);
      return void 0;
    }, env);
  }

  // F25977 · priceFor
  function make25977(env) {
    return H.capture(function priceFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r5 = arg1;
      r2 = r1[3];
      if (!(r2)) {
        r2 = r1[33];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r5]);
        return r2;
      }
      r3 = r1[49];
      r2 = env.p;
      r6 = r2[0];
      r4 = r2[1];
      r4 = r4[19];
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.PRODUCT_MONTHLY;
      if (!(r3)) {
        if (!(r5 === r4)) {
          r6 = r2[0];
          r3 = r2[1];
          r3 = r3[19];
          r3 = Reflect.apply(r6, r0, [r3]);
          r6 = r3.PRODUCT_LIFETIME;
          r3 = null;
          if (!(!(r5 === r6))) {
            r7 = r2[0];
            r6 = r2[1];
            r6 = r6[27];
            r6 = Reflect.apply(r7, r0, [r6]);
            r3 = r6.CREEM_PRICE_LIFETIME;
          }
        } else {
          r7 = r2[0];
          r6 = r2[1];
          r6 = r6[27];
          r6 = Reflect.apply(r7, r0, [r6]);
          r3 = r6.CREEM_PRICE_MONTHLY;
        }
        return r3;
      }
      r3 = "monthly";
      if (!(r5 === r4)) {
        r4 = r2[15];
        r2 = "lifetime";
        if (!(!(r5 === r4))) {
          r2 = "quarter";
        }
        r3 = r2;
      }
      r2 = r1[25];
      r1 = null;
      if (r2) {
        r4 = r2[r3];
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "$";
        r1 = Reflect.apply(r3, r2, [r4]);
      }
      return r1;
    }, env);
  }

  // F25978 · onPress
  function make25978(env) {
    return H.capture(function onPress() {
      const value = env[19];
      value("google");
      const value2 = env[36];
      const value3 = value2();
      const get_finally = value3.finally;
      const value4 = make33481(env);
      Reflect.apply(get_finally, value3, [value4]);
      return void 0;
    }, env);
  }

  // F25979 · onPress
  function make25979(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r5 = r3[19];
      r4 = "telegram";
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r6 = r3[15];
      r4 = "";
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r3[20];
      if (!(r4)) {
        r4 = env.p;
        r7 = r4[0];
        r6 = r4[1];
        r6 = r6[31];
        r6 = Reflect.apply(r7, r1, [r6]);
        r6 = r6.telegramLoginAvailable;
        r6 = Reflect.apply(r6, r1, []);
        if (!(r6)) {
          r6 = r3[18];
          r2 = true;
          r6 = Reflect.apply(r6, r1, [r2]);
          r2 = null;
          r5 = Reflect.apply(r5, r1, [r2]);
          return r1;
        }
        r4 = r4[2];
        r5 = r4.default;
        r4 = make33483(r3);
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = Reflect.apply(r4, r1, []);
        return r1;
      }
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r0 = 1200;
      r3 = make33482(r3);
      r3 = Reflect.apply(r4, r1, [r3, r0]);
      return r1;
    }, env);
  }

  // F25980 · onPress
  function make25980(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make33484(env);
      const value3 = get_default(value2);
      value3();
      return void 0;
    }, env);
  }

  // F25981 · onPress
  function make25981(env) {
    return H.capture(function onPress() {
      const value = env[38];
      value();
      return void 0;
    }, env);
  }

  // F25982 · onPress
  function make25982(env) {
    return H.capture(function onPress() {
      const value = env[40];
      value();
      return void 0;
    }, env);
  }

  // F25983
  function make25983(env) {
    return H.capture(function fn25983(arg1) {
      const get_p = env.p;
      const value = get_p[10];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[16];
      const get_benefitRow = value4.benefitRow;
      value3.style = get_benefitRow;
      const get_jsx = value.jsx;
      const get_View2 = value2.View;
      const value5 = {style: null, children: null};
      const get_benefitIcon = value4.benefitIcon;
      const value6 = [];
      value6[0] = get_benefitIcon;
      const value7 = {backgroundColor: null};
      const value8 = env[1];
      const get_surface = value8.surface;
      value7.backgroundColor = get_surface;
      value6[1] = value7;
      value5.style = value6;
      const get_jsx2 = value.jsx;
      const value9 = get_p[0];
      const value10 = get_p[1];
      const value11 = value10[32];
      const value12 = value9(value11);
      const get_IconCheckOutline16 = value12.IconCheckOutline16;
      const value13 = {size: 13, color: null};
      const get_success = value8.success;
      value13.color = get_success;
      const value14 = get_jsx2(get_IconCheckOutline16, value13);
      value5.children = value14;
      const value15 = get_jsx(get_View2, value5);
      const value16 = [];
      value16[0] = value15;
      const get_jsx3 = value.jsx;
      const value17 = get_p[9];
      const get_default = value17.default;
      const value18 = {style: null, children: null};
      const get_benefitText = value4.benefitText;
      const value19 = [];
      value19[0] = get_benefitText;
      const value20 = {color: null};
      const get_textSecondary = value8.textSecondary;
      value20.color = get_textSecondary;
      value19[1] = value20;
      value18.style = value19;
      const value21 = env[2];
      const value22 = value21(arg1);
      value18.children = value22;
      const value23 = get_jsx3(get_default, value18);
      value16[1] = value23;
      value3.children = value16;
      return get_jsxs(get_View, value3, arg1);
    }, env);
  }

  // F25984
  function make25984(env) {
    return H.capture(function fn25984(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      r17 = env;
      r8 = H.scope(env);
      r4 = arg1;
      r8[0] = r4;
      r6 = r17[16];
      r5 = r4.id;
      r0 = r6 === r5;
      r12 = env.p;
      r13 = r12[10];
      r7 = r13.jsx;
      r25 = r12[4];
      r6 = r25.TouchableOpacity;
      r15 = r12[16];
      r5 = r15.card;
      r9 = [];
      r9[0] = r5;
      r11 = r17[1];
      if (!(r0)) {
        r5 = r11.cardBg;
        r18 = r11;
      } else {
        r5 = r11.surface;
        r18 = r11;
      }
      r10 = {backgroundColor: null, borderColor: null};
      r10.backgroundColor = r5;
      if (!(r0)) {
        r11 = r18.border;
      } else {
        r11 = r18.primary;
      }
      r5 = {style: null, disabled: null, onPress: null, activeOpacity: 0.8, accessibilityRole: "radio", accessibilityState: null, children: null};
      r10.borderColor = r11;
      r9[1] = r10;
      r5.style = r9;
      r9 = r17[12];
      r2 = null;
      r1 = r9 !== r2;
      if (!(r1)) {
        r9 = r4.price;
        r1 = !r9;
      }
      r5.disabled = r1;
      r8 = make33485(r8);
      r5.onPress = r8;
      r8 = {selected: null};
      r8.selected = r0;
      r5.accessibilityState = r8;
      r10 = r13.jsxs;
      r9 = r25.View;
      r8 = {style: null, children: null};
      r11 = r15.cardRow;
      r8.style = r11;
      r16 = r13.jsx;
      r14 = r25.View;
      r11 = r15.radio;
      r19 = [];
      r19[0] = r11;
      if (!(r0)) {
        r21 = r18.border;
      } else {
        r21 = r18.primary;
      }
      r11 = {style: null, children: null};
      r20 = {borderColor: null};
      r20.borderColor = r21;
      r19[1] = r20;
      r11.style = r19;
      r19 = null;
      if (r0) {
        r22 = r13.jsx;
        r21 = r25.View;
        r20 = {style: null};
        r24 = r15.radioDot;
        r23 = [];
        r23[0] = r24;
        r24 = {backgroundColor: null};
        r26 = r18.primary;
        r24.backgroundColor = r26;
        r23[1] = r24;
        r20.style = r23;
        r0 = void 0;
        r19 = Reflect.apply(r22, r0, [r21, r20]);
      }
      r11.children = r19;
      r0 = void 0;
      r14 = Reflect.apply(r16, r0, [r14, r11]);
      r11 = [];
      r11[0] = r14;
      r19 = r13.jsxs;
      r16 = r25.View;
      r14 = {style: null, children: null};
      r20 = r15.cardMain;
      r14.style = r20;
      r22 = r13.jsxs;
      r21 = r25.View;
      r20 = {style: null, children: null};
      r23 = r15.cardTitleRow;
      r20.style = r23;
      r26 = r13.jsx;
      r12 = r12[9];
      r24 = r12.default;
      r23 = {style: null, children: null};
      r28 = r15.cardTitle;
      r27 = [];
      r27[0] = r28;
      r28 = {color: null};
      r29 = r18.text;
      r28.color = r29;
      r27[1] = r28;
      r23.style = r27;
      r27 = r4.title;
      r23.children = r27;
      r24 = Reflect.apply(r26, r0, [r24, r23]);
      r23 = [];
      r23[0] = r24;
      r26 = r4.badge;
      r24 = null;
      if (r26) {
        r27 = r13.jsx;
        r26 = r25.View;
        r25 = {style: null, children: null};
        r29 = r15.badge;
        r28 = [];
        r28[0] = r29;
        r29 = {borderColor: null};
        r30 = r18.primary;
        r29.borderColor = r30;
        r28[1] = r29;
        r25.style = r28;
        r30 = r13.jsx;
        r29 = r12.default;
        r28 = {style: null, children: null};
        r32 = r15.badgeText;
        r31 = [];
        r31[0] = r32;
        r32 = {color: null};
        r33 = r18.primary;
        r32.color = r33;
        r31[1] = r32;
        r28.style = r31;
        r31 = r4.badge;
        r28.children = r31;
        r28 = Reflect.apply(r30, r0, [r29, r28]);
        r25.children = r28;
        r24 = Reflect.apply(r27, r0, [r26, r25]);
      }
      r23[1] = r24;
      r20.children = r23;
      r21 = Reflect.apply(r22, r0, [r21, r20]);
      r20 = [];
      r20[0] = r21;
      r23 = r13.jsx;
      r22 = r12.default;
      r21 = {style: null, children: null};
      r25 = r15.cardSub;
      r24 = [];
      r24[0] = r25;
      r25 = {color: null};
      r26 = r18.textMuted;
      r25.color = r26;
      r24[1] = r25;
      r21.style = r24;
      r24 = r4.sub;
      r21.children = r24;
      r21 = Reflect.apply(r23, r0, [r22, r21]);
      r20[1] = r21;
      r14.children = r20;
      r14 = Reflect.apply(r19, r0, [r16, r14]);
      r11[1] = r14;
      r14 = r13.jsx;
      r13 = r12.default;
      r12 = {style: null, numberOfLines: 1, children: null};
      r16 = r15.cardPrice;
      r15 = [];
      r15[0] = r16;
      r16 = {color: null};
      r18 = r18.text;
      r16.color = r18;
      r15[1] = r16;
      r12.style = r15;
      r15 = r4.price;
      if (!(!(r15 == r2))) {
        r16 = r17[10];
        r18 = r17[2];
        if (!(r16)) {
          r16 = "common.loading";
          r16 = Reflect.apply(r18, r0, [r16]);
        } else {
          r17 = "paywall.locked.priceUnavailable";
          r16 = Reflect.apply(r18, r0, [r17]);
        }
        r15 = r16;
      }
      r12.children = r15;
      r12 = Reflect.apply(r14, r0, [r13, r12]);
      r11[2] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r0, [r9, r8]);
      r5.children = r8;
      r4 = r4.id;
      r4 = Reflect.apply(r7, r0, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F25985 · onPress
  function make25985(env) {
    return H.capture(function onPress() {
      const value = env[31];
      const value2 = env[32];
      value(value2);
      return void 0;
    }, env);
  }

  // F25986 · onPress
  function make25986(env) {
    return H.capture(function onPress() {
      const value = env[45];
      const value2 = env[16];
      value(value2);
      return void 0;
    }, env);
  }

  // F25987 · onPress
  function make25987(env) {
    return H.capture(function onPress() {
      const value = env[47];
      value();
      return void 0;
    }, env);
  }

  // F25988 · onPress
  function make25988(env) {
    return H.capture(function onPress() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_manageSubscriptions = value4.manageSubscriptions;
      get_manageSubscriptions();
      return void 0;
    }, env);
  }

  // F25989 · onPress
  function make25989(env) {
    return H.capture(function onPress() {
      const value = env[4];
      const get_Linking = value.Linking;
      const get_openURL = get_Linking.openURL;
      const value2 = env[11];
      Reflect.apply(get_openURL, get_Linking, [value2]);
      return void 0;
    }, env);
  }

  // F25990 · onPress
  function make25990(env) {
    return H.capture(function onPress() {
      const value = env[4];
      const get_Linking = value.Linking;
      const get_openURL = get_Linking.openURL;
      const value2 = env[12];
      Reflect.apply(get_openURL, get_Linking, [value2]);
      return void 0;
    }, env);
  }

  // F25991 · onClose
  function make25991(env) {
    return H.capture(function onClose() {
      const value = env[18];
      return value(false);
    }, env);
  }

  // F25992 · onSignedIn
  function make25992(env) {
    return H.capture(function onSignedIn(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r2 = r2[24];
      r1 = true;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      r2 = arg1;
      if (r2) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[25];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.refreshEntitlement;
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F25993 · onClose
  function make25993(env) {
    return H.capture(function onClose() {
      const value = env[18];
      return value(false);
    }, env);
  }

  // F25994 · onSignedIn
  function make25994(env) {
    return H.capture(function onSignedIn(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r2 = r2[24];
      r1 = true;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      r2 = arg1;
      if (r2) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[25];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.refreshEntitlement;
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F33471
  function make33471(env) {
    return H.capture(function fn33471() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make37261(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F33472
  function make33472(env) {
    return H.capture(function fn33472() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37262(scope));
    }, env);
  }

  // F33473
  function make33473(env) {
    return H.capture(function fn33473() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make37263(scope));
    }, env);
  }

  // F33474
  function make33474(env) {
    return H.capture(function fn33474() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37264(scope));
    }, env);
  }

  // F33475
  function make33475(env) {
    return H.capture(function fn33475(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make37265(scope));
    }, env);
  }

  // F33476
  function make33476(env) {
    return H.capture(function fn33476() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37266(scope));
    }, env);
  }

  // F33477 · ?anon_0_
  function make33477(env) {
    return H.capture(function fn33477() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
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
              if (r0 === r4) { block = 1376; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1339; continue; }
              handler = 1328;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r11 = 0;
              if (r11 === r7) { block = 885; continue; }
              r5 = 1;
              if (r5 === r7) { block = 352; continue; }
              if (r3 === r5) { block = 343; continue; }
              if (r3 === r4) { block = 324; continue; }
              r8 = r1[3];
              r7 = r1[4];
              r8[5] = r0;
              r7 = r7[28];
              r7 = r7.current;
              if (r7) { block = 126; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: false, done: true};
              return r7;
            case 126:
              handler = 1328;
              r7 = r1[3];
              r8 = r1[4];
              r12 = r8[8];
              r8 = r7[5];
              r1[2] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 160; continue; }
              r7 = [];
              r1[2] = r7;
            case 160:
              handler = 1328;
              r7 = r1[3];
              r8 = r1[4];
              r10 = r1[2];
              r9 = void 0;
              r10 = Reflect.apply(r12, r9, [r10]);
              r10 = r8[9];
              r8 = false;
              r8 = Reflect.apply(r10, r9, [r8]);
              r7 = r7[5];
              if (!r7) { block = 214; continue; }
              r7 = r1[3];
              r7 = r7[5];
              r7 = r7.length;
              if (!(r7 === r11)) { block = 229; continue; }
            case 214:
              handler = 1328;
              r7 = r1[4];
              r8 = r7[11];
              r7 = true;
              r7 = Reflect.apply(r8, r9, [r7]);
            case 229:
              handler = 1328;
              r7 = r1[3];
              r8 = r1[4];
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[25];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.refreshEntitlement;
              r8 = Reflect.apply(r8, r9, []);
              r8 = globalThis;
              r8 = H.globalValue("Boolean");
              r7 = r7[5];
              if (!r7) { block = 300; continue; }
              r10 = r1[3];
              r10 = r10[5];
              r10 = r10.length;
              r7 = r10 > r11;
            case 300:
              handler = 1328;
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 324:
              handler = 1328;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 343:
              handler = 1328;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 352:
              handler = 1328;
              if (r3 === r5) { block = 876; continue; }
              if (r3 === r4) { block = 857; continue; }
              r1[0] = r0;
              r5 = r0;
              r9 = H.begin(r5);
              r1[0] = r5;
              r7 = void 0;
              r1[1] = r7;
              r8 = r9;
              step = H.next(r8); if (step) { r5 = step.value; } else { r8 = r5 = void 0; };
              r10 = r8;
              r8 = r10 === r7;
              if (r8) { block = 407; continue; }
              r1[1] = r5;
            case 407:
              handler = 1328;
              r9 = r1[3];
              r5 = r1[1];
              r9[0] = r5;
              r1[1] = r7;
              r11 = r10;
              if (r8) { block = 463; continue; }
              r9 = r1[0];
              r5 = r10;
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r9 = r5 === r7;
              r8 = r9;
              r11 = r5;
              if (r9) { block = 463; continue; }
              r1[1] = r10;
              r8 = r9;
              r11 = r5;
            case 463:
              handler = 1328;
              r9 = r1[3];
              r5 = r1[1];
              r9[1] = r5;
              r1[1] = r7;
              r10 = r11;
              if (r8) { block = 519; continue; }
              r9 = r1[0];
              r5 = r11;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r9 = r5 === r7;
              r8 = r9;
              r10 = r5;
              if (r9) { block = 519; continue; }
              r1[1] = r11;
              r8 = r9;
              r10 = r5;
            case 519:
              handler = 1328;
              r9 = r1[3];
              r5 = r1[1];
              r9[2] = r5;
              r1[1] = r7;
              r11 = r10;
              if (r8) { block = 575; continue; }
              r9 = r1[0];
              r5 = r10;
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r9 = r5 === r7;
              r8 = r9;
              r11 = r5;
              if (r9) { block = 575; continue; }
              r1[1] = r10;
              r8 = r9;
              r11 = r5;
            case 575:
              handler = 1328;
              r9 = r1[3];
              r5 = r1[1];
              r9[3] = r5;
              r1[1] = r7;
              r5 = r11;
              if (r8) { block = 631; continue; }
              r10 = r1[0];
              r9 = r11;
              step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
              r10 = r9 === r7;
              r8 = r10;
              r5 = r9;
              if (r10) { block = 631; continue; }
              r1[1] = r11;
              r8 = r10;
              r5 = r9;
            case 631:
              handler = 1328;
              r10 = r1[3];
              r9 = r1[1];
              r10[4] = r9;
              if (r8) { block = 649; continue; }
              H.close(r5, false);
            case 649:
              handler = 1328;
              r5 = r1[4];
              r5 = r5[28];
              r5 = r5.current;
              if (!r5) { block = 744; continue; }
              r5 = r1[3];
              r8 = r1[4];
              r10 = r8[21];
              r9 = r5[0];
              r9 = Reflect.apply(r10, r7, [r9]);
              r10 = r8[22];
              r9 = r5[2];
              r9 = Reflect.apply(r10, r7, [r9]);
              r10 = r8[26];
              r9 = r5[3];
              r9 = Reflect.apply(r10, r7, [r9]);
              r8 = r8[24];
              r9 = r5[4];
              r5 = "";
              r5 = r9 !== r5;
              if (r5) { block = 739; continue; }
              r9 = r1[3];
              r5 = r9[0];
            case 739:
              handler = 1328;
              r5 = Reflect.apply(r8, r7, [r5]);
            case 744:
              handler = 1328;
              r5 = r1[4];
              r5 = r5[28];
              r5 = r5.current;
              if (r5) { block = 779; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 779:
              handler = 1328;
              r8 = r1[3];
              r5 = r1[4];
              r9 = r5[5];
              r8 = r8[1];
              r8 = Reflect.apply(r9, r7, [r8]);
              r9 = r5[9];
              r8 = false;
              r8 = Reflect.apply(r9, r7, [r8]);
              r5 = r5.p;
              r8 = r5[0];
              r5 = r5[1];
              r5 = r5[25];
              r5 = Reflect.apply(r8, r7, [r5]);
              r5 = r5.refreshEntitlement;
              r5 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: true, done: true};
              return r5;
            case 857:
              handler = 1328;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 876:
              handler = 1328;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 885:
              handler = 1328;
              r5 = 1;
              if (r3 === r5) { block = 1319; continue; }
              if (r3 === r4) { block = 1300; continue; }
              r7 = env.p;
              r1[4] = r7;
              r10 = r7.p;
              r8 = H.scope(r10);
              r1[3] = r8;
              r11 = void 0;
              r8[0] = r11;
              r8[1] = r11;
              r8[2] = r11;
              r8[3] = r11;
              r8[4] = r11;
              r8[5] = r11;
              r9 = r7[9];
              r8 = true;
              r8 = Reflect.apply(r9, r11, [r8]);
              r9 = r7[11];
              r8 = false;
              r8 = Reflect.apply(r9, r11, [r8]);
              r9 = r7[6];
              r8 = "";
              r8 = Reflect.apply(r9, r11, [r8]);
              r8 = r7[3];
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              if (r8) { block = 1103; continue; }
              r14 = void 0;
              r16 = make37267(r10);
              r17 = r14;
              r13 = Reflect.construct(r9, [r16]);
              r12 = H.globalValue("Promise");
              r8 = r12.race;
              r15 = r10[0];
              r7 = r10[1];
              r7 = r7[19];
              r7 = Reflect.apply(r15, r11, [r7]);
              r7 = r7.loadProducts;
              r15 = Reflect.apply(r7, r11, []);
              r7 = [];
              r7[0] = r15;
              r13 = H.isObject(r13) ? r13 : r14;
              r7[1] = r13;
              r8 = Reflect.apply(r8, r12, [r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1103:
              handler = 1328;
              r8 = r9.all;
              r12 = r10[0];
              r7 = r10[1];
              r7 = r7[21];
              r7 = Reflect.apply(r12, r11, [r7]);
              r7 = r7.mockEnabled;
              r12 = Reflect.apply(r7, r11, []);
              r7 = [];
              r7[0] = r12;
              r13 = r10[0];
              r12 = r10[1];
              r12 = r12[22];
              r12 = Reflect.apply(r13, r11, [r12]);
              r12 = r12.loadGoogleUser;
              r12 = Reflect.apply(r12, r11, []);
              r7[1] = r12;
              r13 = r10[0];
              r12 = r10[1];
              r12 = r12[23];
              r12 = Reflect.apply(r13, r11, [r12]);
              r12 = r12.cachedUsdtBinding;
              r12 = Reflect.apply(r12, r11, []);
              r7[2] = r12;
              r13 = r10[0];
              r12 = r10[1];
              r12 = r12[24];
              r12 = Reflect.apply(r13, r11, [r12]);
              r12 = r12.fetchUsdtPrices;
              r12 = Reflect.apply(r12, r11, []);
              r7[3] = r12;
              r12 = r10[0];
              r10 = r10[1];
              r10 = r10[23];
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.readTelegramDevice;
              r10 = Reflect.apply(r10, r11, []);
              r7[4] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1300:
              handler = 1328;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1319:
              handler = 1328;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1328:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 1339:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1374; continue; }
              if (r3 === r4) { block = 1362; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1362:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1374:
              handler = -1;
              throw r0;
            case 1376:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33478
  function make33478(env) {
    return H.capture(function fn33478() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[28];
      r0 = false;
      r3.current = r0;
      r2 = r2[30];
      r3 = r2.current;
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
        r2.current = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33479
  function make33479(env) {
    return H.capture(function fn33479(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F33480
  function make33480(env) {
    return H.capture(function fn33480() {
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make37268(env);
      const value3 = get_default(value2);
      value3();
      return void 0;
    }, env);
  }

  // F33481
  function make33481(env) {
    return H.capture(function fn33481() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[28];
      r3 = r3.current;
      if (r3) {
        r2 = r2[19];
        r1 = null;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33482
  function make33482(env) {
    return H.capture(function fn33482() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[28];
      r3 = r3.current;
      r1 = void 0;
      if (!(r3)) {
        return r1;
      }
      r3 = r2[24];
      r0 = true;
      r3 = Reflect.apply(r3, r1, [r0]);
      r2 = r2[19];
      r0 = null;
      r2 = Reflect.apply(r2, r1, [r0]);
      return r1;
    }, env);
  }

  // F33483
  function make33483(env) {
    return H.capture(function fn33483() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make37269(scope));
    }, env);
  }

  // F33484
  function make33484(env) {
    return H.capture(function fn33484() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make37270(scope));
    }, env);
  }

  // F33485 · onPress
  function make33485(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[17];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id);
    }, env);
  }

  // F37261 · ?anon_0_
  function make37261(env) {
    return H.capture(function fn37261() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 721; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 684; continue; }
              handler = 673;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 564; continue; }
              r5 = 1;
              if (r5 === r7) { block = 464; continue; }
              if (r4 === r7) { block = 297; continue; }
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 269; continue; }
              r8 = r1[1];
              r7 = r1[2];
              r8[2] = r0;
              r7 = r7[28];
              r7 = r7.current;
              if (r7) { block = 129; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              return r7;
            case 129:
              handler = 673;
              r7 = r1[1];
              r7 = r7[2];
              r7 = r7.ok;
              if (!r7) { block = 162; continue; }
              r7 = r1[1];
              r7 = r7[2];
              r7 = r7.user;
              if (r7) { block = 249; continue; }
            case 162:
              handler = 673;
              r7 = r1[1];
              r9 = r7[0];
              r7 = r7[2];
              r8 = r7.error;
              r7 = "unavailable";
              if (r8 === r7) { block = 208; continue; }
              r7 = r1[2];
              r10 = r7[2];
              r8 = "account.loginFailed";
              r7 = void 0;
              r8 = Reflect.apply(r10, r7, [r8]);
              block = 227; continue;
            case 208:
              handler = 673;
              r7 = r1[2];
              r11 = r7[2];
              r10 = "account.unavailable";
              r7 = void 0;
              r8 = Reflect.apply(r11, r7, [r10]);
            case 227:
              handler = 673;
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              return r7;
            case 249:
              handler = 673;
              r8 = r1[1];
              r7 = r8[2];
              r7 = r7.user;
              r8[1] = r7;
              block = 390; continue;
            case 269:
              handler = 673;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 288:
              handler = 673;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 297:
              handler = 673;
              if (r3 === r5) { block = 455; continue; }
              if (r3 === r4) { block = 436; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r7 = r7[1];
              if (r7) { block = 390; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[22];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.signInGoogle;
              r8 = Reflect.apply(r7, r8, []);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 390:
              handler = 673;
              r7 = r1[1];
              r8 = r1[2];
              r10 = r8[5];
              r9 = r7[1];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r8 = r7[1];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 436:
              handler = 673;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 455:
              handler = 673;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 464:
              handler = 673;
              if (r3 === r5) { block = 555; continue; }
              if (r3 === r4) { block = 536; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[22];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.loadGoogleUser;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 536:
              handler = 673;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 555:
              handler = 673;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 564:
              handler = 673;
              r5 = 1;
              if (r3 === r5) { block = 664; continue; }
              if (r3 === r4) { block = 645; continue; }
              r10 = env.p;
              r1[2] = r10;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 610; continue; }
              r9 = r10[14];
            case 610:
              handler = 673;
              r8[0] = r9;
              r8[1] = r7;
              r8[2] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 645:
              handler = 673;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 664:
              handler = 673;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 673:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 684:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 719; continue; }
              if (r3 === r4) { block = 707; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 707:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 719:
              handler = -1;
              throw r0;
            case 721:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37262 · ?anon_0_
  function make37262(env) {
    return H.capture(function fn37262() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 508; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 471; continue; }
              handler = 460;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 309; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 187; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 460;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 102:
              handler = 460;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 281; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[0] = r0;
              r7 = r7[28];
              r7 = r7.current;
              if (r7) { block = 159; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 159:
              handler = 460;
              r7 = r1[0];
              r8 = r1[1];
              r10 = r8[13];
              r9 = null;
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[0];
              if (r7) { block = 206; continue; }
            case 187:
              handler = 460;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 206:
              handler = 460;
              r7 = r1[1];
              r10 = r7[15];
              r9 = "";
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[25];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.refreshEntitlement;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 281:
              handler = 460;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 300:
              handler = 460;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 309:
              handler = 460;
              r5 = 1;
              if (r3 === r5) { block = 451; continue; }
              if (r3 === r4) { block = 432; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r9 = void 0;
              r8[0] = r9;
              r8 = r7[14];
              r10 = "";
              r8 = Reflect.apply(r8, r9, [r10]);
              r8 = r7[6];
              r8 = Reflect.apply(r8, r9, [r10]);
              r8 = r7[15];
              r8 = Reflect.apply(r8, r9, [r10]);
              r10 = r7[13];
              r8 = "signin";
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r7[34];
              r7 = r7[15];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 432:
              handler = 460;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 451:
              handler = 460;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 460:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 471:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 506; continue; }
              if (r3 === r4) { block = 494; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 494:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 506:
              handler = -1;
              throw r0;
            case 508:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37263 · ?anon_0_
  function make37263(env) {
    return H.capture(function fn37263() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 535; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 498; continue; }
              handler = 487;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 333; continue; }
              r5 = 1;
              if (r5 === r7) { block = 233; continue; }
              if (r3 === r5) { block = 224; continue; }
              if (r3 === r4) { block = 205; continue; }
              r7 = r1[0];
              r8 = r7.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[25];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r10 = r8.applyEntitlement;
              r8 = {kind: "none"};
              r8 = Reflect.apply(r10, r9, [r8]);
              r7 = r7[28];
              r7 = r7.current;
              if (r7) { block = 162; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 162:
              handler = 487;
              r7 = r1[0];
              r10 = r7[5];
              r8 = null;
              r10 = Reflect.apply(r10, r9, [r8]);
              r7 = r7[13];
              r7 = Reflect.apply(r7, r9, [r8]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 205:
              handler = 487;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 224:
              handler = 487;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 233:
              handler = 487;
              if (r3 === r5) { block = 324; continue; }
              if (r3 === r4) { block = 305; continue; }
              r7 = r1[0];
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[27];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.clearCreemEntitlement;
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 305:
              handler = 487;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 324:
              handler = 487;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 333:
              handler = 487;
              r5 = 1;
              if (r3 === r5) { block = 478; continue; }
              if (r3 === r4) { block = 459; continue; }
              r7 = env.p;
              r1[0] = r7;
              r9 = r7[14];
              r10 = "";
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, [r10]);
              r9 = r7[6];
              r9 = Reflect.apply(r9, r8, [r10]);
              r9 = r7[42];
              r9 = Reflect.apply(r9, r8, []);
              r10 = r7[13];
              r9 = "signout";
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[22];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.signOutGoogle;
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 459:
              handler = 487;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 478:
              handler = 487;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 487:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 498:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 533; continue; }
              if (r3 === r4) { block = 521; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 521:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 533:
              handler = -1;
              throw r0;
            case 535:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37264 · ?anon_0_
  function make37264(env) {
    return H.capture(function fn37264() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 870; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 833; continue; }
              handler = 822;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 662; continue; }
              r5 = 1;
              if (r5 === r7) { block = 554; continue; }
              if (r4 === r7) { block = 360; continue; }
              if (r6 === r7) { block = 324; continue; }
              if (r3 === r5) { block = 315; continue; }
              if (r3 === r4) { block = 296; continue; }
              r7 = r1[1];
              r7 = r7[28];
              r7 = r7.current;
              if (r7) { block = 132; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 132:
              handler = 822;
              r7 = r1[0];
              r9 = r1[1];
              r11 = r9[21];
              r10 = false;
              r8 = void 0;
              r11 = Reflect.apply(r11, r8, [r10]);
              r9 = r9[24];
              r9 = Reflect.apply(r9, r8, [r10]);
              r9 = r7[0];
              r7 = "telegram";
              if (!(r9 === r7)) { block = 193; continue; }
              r7 = r1[1];
              r9 = r7[22];
              r7 = "none";
              r7 = Reflect.apply(r9, r8, [r7]);
            case 193:
              handler = 822;
              r9 = r1[1];
              r7 = r9.p;
              r11 = r7[0];
              r10 = r7[1];
              r10 = r10[25];
              r10 = Reflect.apply(r11, r8, [r10]);
              r11 = r10.applyEntitlement;
              r10 = {kind: "none"};
              r10 = Reflect.apply(r11, r8, [r10]);
              r10 = r9[13];
              r9 = null;
              r9 = Reflect.apply(r10, r8, [r9]);
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[25];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.refreshEntitlement;
              r7 = Reflect.apply(r7, r8, []);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 296:
              handler = 822;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 315:
              handler = 822;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 324:
              handler = 822;
              if (r3 === r5) { block = 351; continue; }
              if (!(r3 === r4)) { block = 392; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 351:
              handler = 822;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 360:
              handler = 822;
              if (r3 === r5) { block = 545; continue; }
              if (r3 === r4) { block = 526; continue; }
              r7 = r1[0];
              r8 = r7[0];
              r7 = "telegram";
              if (r8 === r7) { block = 462; continue; }
            case 392:
              handler = 822;
              r7 = r1[1];
              r7 = r7.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[21];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.setMockEnabled;
              r7 = false;
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 4;
              r1[2] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 462:
              handler = 822;
              r7 = r1[1];
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[23];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.clearUsdtEntitlement;
              r8 = Reflect.apply(r7, r8, []);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 526:
              handler = 822;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 545:
              handler = 822;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 554:
              handler = 822;
              if (r3 === r5) { block = 653; continue; }
              if (r3 === r4) { block = 634; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[0] = r0;
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[23];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.clearTelegramDevice;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 634:
              handler = 822;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 653:
              handler = 822;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 662:
              handler = 822;
              r5 = 1;
              if (r3 === r5) { block = 813; continue; }
              if (r3 === r4) { block = 794; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9 = r7[14];
              r10 = "";
              r9 = Reflect.apply(r9, r8, [r10]);
              r9 = r7[6];
              r9 = Reflect.apply(r9, r8, [r10]);
              r10 = r7[13];
              r9 = "signout";
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[23];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.cachedUsdtBinding;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 794:
              handler = 822;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 813:
              handler = 822;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 822:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 833:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 868; continue; }
              if (r3 === r4) { block = 856; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 856:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 868:
              handler = -1;
              throw r0;
            case 870:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37265 · ?anon_0_
  function make37265(env) {
    return H.capture(function fn37265(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 1368; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1331; continue; }
              handler = 1320;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 1023; continue; }
              r5 = 1;
              if (r5 === r7) { block = 693; continue; }
              if (r4 === r7) { block = 436; continue; }
              if (r6 === r7) { block = 146; continue; }
              if (r3 === r5) { block = 137; continue; }
              if (r3 === r4) { block = 118; continue; }
              r8 = r1[1];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r0]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 118:
              handler = 1320;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 137:
              handler = 1320;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 146:
              handler = 1320;
              if (r3 === r5) { block = 427; continue; }
              if (r3 === r4) { block = 408; continue; }
              r8 = r1[2];
              r7 = r1[3];
              r8[3] = r0;
              r7 = r7[28];
              r7 = r7.current;
              if (r7) { block = 203; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 203:
              handler = 1320;
              r7 = r1[2];
              r8 = r1[3];
              r10 = r8[13];
              r9 = null;
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[3];
              r7 = r7.cancelled;
              if (r7) { block = 389; continue; }
              r7 = r1[2];
              r7 = r7[3];
              r9 = r7.ok;
              r7 = r1[3];
              if (r9) { block = 301; continue; }
              r10 = r7[14];
              r11 = r7[2];
              r9 = "paywall.locked.failed";
              r9 = Reflect.apply(r11, r8, [r9]);
              r9 = Reflect.apply(r10, r8, [r9]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 301:
              handler = 1320;
              r7 = r7.p;
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[25];
              r9 = Reflect.apply(r10, r8, [r9]);
              r9 = r9.applyEntitlement;
              r1[1] = r9;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[19];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.currentEntitlement;
              r8 = Reflect.apply(r7, r8, []);
              r7 = 4;
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 389:
              handler = 1320;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 408:
              handler = 1320;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 427:
              handler = 1320;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 436:
              handler = 1320;
              if (r3 === r5) { block = 684; continue; }
              if (r3 === r4) { block = 665; continue; }
              r8 = r1[2];
              r7 = r1[3];
              r8[2] = r0;
              r7 = r7[28];
              r7 = r7.current;
              if (r7) { block = 493; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 493:
              handler = 1320;
              r7 = r1[2];
              r8 = r1[3];
              r10 = r8[13];
              r9 = null;
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[2];
              r7 = r7.ok;
              if (r7) { block = 612; continue; }
              r7 = r1[2];
              r11 = r1[3];
              r9 = r11[14];
              r10 = r11[2];
              r11 = r11.p;
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[27];
              r11 = Reflect.apply(r12, r8, [r11]);
              r11 = r11.checkoutFailureKey;
              r7 = r7[2];
              r7 = r7.reason;
              r7 = Reflect.apply(r11, r8, [r7]);
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = Reflect.apply(r9, r8, [r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 612:
              handler = 1320;
              r7 = r1[3];
              r10 = r7[6];
              r11 = r7[2];
              r9 = "account.payHint";
              r9 = Reflect.apply(r11, r8, [r9]);
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[44];
              r7 = Reflect.apply(r7, r8, []);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 665:
              handler = 1320;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 684:
              handler = 1320;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 693:
              handler = 1320;
              if (r3 === r5) { block = 1014; continue; }
              if (r3 === r4) { block = 995; continue; }
              r8 = r1[2];
              r7 = r1[3];
              r8[1] = r0;
              r7 = r7[28];
              r7 = r7.current;
              if (r7) { block = 750; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 750:
              handler = 1320;
              r7 = r1[2];
              r8 = r7[1];
              r7 = r1[3];
              if (r8) { block = 797; continue; }
              r10 = r7[13];
              r9 = null;
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 797:
              handler = 1320;
              r7 = r7.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[27];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r7 = r7.creemConfiguredNow;
              r7 = Reflect.apply(r7, r9, []);
              if (r7) { block = 889; continue; }
              r7 = r1[3];
              r10 = r7[13];
              r8 = null;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r7[14];
              r10 = r7[2];
              r7 = "account.unconfigured";
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 889:
              handler = 1320;
              r10 = r1[2];
              r7 = r1[3];
              r7 = r7.p;
              r11 = r7[0];
              r8 = r7[1];
              r8 = r8[27];
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.openCreemCheckout;
              r11 = r10[0];
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[19];
              r7 = Reflect.apply(r10, r9, [r7]);
              r10 = r7.PRODUCT_MONTHLY;
              r7 = "lifetime";
              if (!(r11 === r10)) { block = 963; continue; }
              r7 = "monthly";
            case 963:
              handler = 1320;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 995:
              handler = 1320;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1014:
              handler = 1320;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 1023:
              handler = 1320;
              r5 = 1;
              if (r3 === r5) { block = 1311; continue; }
              if (r3 === r4) { block = 1292; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r10 = r1[0];
              r9[0] = r10;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r9 = r7[14];
              r11 = "";
              r9 = Reflect.apply(r9, r8, [r11]);
              r9 = r7[6];
              r9 = Reflect.apply(r9, r8, [r11]);
              r9 = r7[3];
              if (r9) { block = 1207; continue; }
              r9 = r7.p;
              r11 = r9[15];
              if (r10 === r11) { block = 1188; continue; }
              r12 = r7[13];
              r11 = "plan";
              r11 = Reflect.apply(r12, r8, [r11]);
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[19];
              r9 = Reflect.apply(r11, r8, [r9]);
              r9 = r9.purchase;
              r10 = Reflect.apply(r9, r8, [r10]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r10;
              return r9;
            case 1188:
              handler = 1320;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 1207:
              handler = 1320;
              r10 = r7[13];
              r9 = "plan";
              r9 = Reflect.apply(r10, r8, [r9]);
              r9 = r7[4];
              if (r9) { block = 1257; continue; }
              r10 = r7[13];
              r9 = null;
              r9 = Reflect.apply(r10, r8, [r9]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 1257:
              handler = 1320;
              r7 = r7[34];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1292:
              handler = 1320;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1311:
              handler = 1320;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 1320:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 1331:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1366; continue; }
              if (r3 === r4) { block = 1354; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1354:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1366:
              handler = -1;
              throw r0;
            case 1368:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37266 · ?anon_0_
  function make37266(env) {
    return H.capture(function fn37266() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1460; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1423; continue; }
              handler = 1412;
              r2 = r4;
              r1[3] = r4;
              r8 = r1[2];
              r5 = 0;
              if (r5 === r8) { block = 1174; continue; }
              r7 = 1;
              if (r7 === r8) { block = 926; continue; }
              if (r4 === r8) { block = 702; continue; }
              if (r6 === r8) { block = 463; continue; }
              r5 = 4;
              if (r5 === r8) { block = 244; continue; }
              if (r3 === r7) { block = 235; continue; }
              if (r3 === r4) { block = 216; continue; }
              r5 = r1[0];
              r8 = r1[1];
              r5[4] = r0;
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[25];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r10 = r8.applyEntitlement;
              r8 = r5[4];
              r8 = Reflect.apply(r10, r9, [r8]);
              r5 = r5[4];
              r8 = r5.kind;
              r5 = "none";
              if (!(r8 === r5)) { block = 197; continue; }
              r5 = r1[1];
              r8 = r5[14];
              r10 = r5[2];
              r5 = "paywall.locked.restoreNone";
              r5 = Reflect.apply(r10, r9, [r5]);
              r5 = Reflect.apply(r8, r9, [r5]);
            case 197:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 216:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 235:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 244:
              handler = 1412;
              if (r3 === r7) { block = 454; continue; }
              if (r3 === r4) { block = 435; continue; }
              r8 = r1[0];
              r5 = r1[1];
              r8[2] = r0;
              r5 = r5[28];
              r5 = r5.current;
              if (r5) { block = 301; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 301:
              handler = 1412;
              r5 = r1[0];
              r8 = r1[1];
              r10 = r8[13];
              r8 = null;
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r5 = r5[2];
              r5 = r5.known;
              if (!r5) { block = 362; continue; }
              r5 = r1[0];
              r5 = r5[2];
              r5 = r5.entitlement;
              r8 = r5.kind;
              r5 = "none";
              if (!(r8 === r5)) { block = 390; continue; }
            case 362:
              handler = 1412;
              r5 = r1[1];
              r8 = r5[14];
              r10 = r5[2];
              r5 = "account.restoreNone";
              r5 = Reflect.apply(r10, r9, [r5]);
              r5 = Reflect.apply(r8, r9, [r5]);
              block = 416; continue;
            case 390:
              handler = 1412;
              r5 = r1[1];
              r8 = r5[6];
              r10 = r5[2];
              r5 = "account.restored";
              r5 = Reflect.apply(r10, r9, [r5]);
              r5 = Reflect.apply(r8, r9, [r5]);
            case 416:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 435:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 454:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 463:
              handler = 1412;
              if (r3 === r7) { block = 693; continue; }
              if (r3 === r4) { block = 674; continue; }
              r8 = r1[0];
              r5 = r1[1];
              r8[1] = r0;
              r5 = r5[28];
              r5 = r5.current;
              if (r5) { block = 520; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 520:
              handler = 1412;
              r5 = r1[0];
              r8 = r5[1];
              r5 = r1[1];
              if (r8) { block = 611; continue; }
              r9 = r5[13];
              r8 = null;
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r5[14];
              r8 = r5[23];
              r11 = r1[1];
              r12 = r11[2];
              if (r8) { block = 578; continue; }
              r8 = "account.tgNeedSignIn";
              r8 = Reflect.apply(r12, r10, [r8]);
              block = 587; continue;
            case 578:
              handler = 1412;
              r11 = "account.tgNoPurchase";
              r8 = Reflect.apply(r12, r10, [r11]);
            case 587:
              handler = 1412;
              r8 = Reflect.apply(r9, r10, [r8]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 611:
              handler = 1412;
              r5 = r5.p;
              r9 = r5[0];
              r5 = r5[1];
              r5 = r5[25];
              r8 = void 0;
              r5 = Reflect.apply(r9, r8, [r5]);
              r5 = r5.refreshEntitlement;
              r8 = Reflect.apply(r5, r8, []);
              r5 = 4;
              r1[2] = r5;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r8;
              return r5;
            case 674:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 693:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 702:
              handler = 1412;
              if (r3 === r7) { block = 917; continue; }
              if (r3 === r4) { block = 898; continue; }
              r8 = r1[0];
              r5 = r1[1];
              r8[3] = r0;
              r5 = r5[28];
              r5 = r5.current;
              if (r5) { block = 759; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 759:
              handler = 1412;
              r5 = r1[0];
              r8 = r1[1];
              r10 = r8[13];
              r9 = null;
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r5 = r5[3];
              r9 = r5.ok;
              r5 = r1[1];
              if (r9) { block = 837; continue; }
              r10 = r5[14];
              r11 = r5[2];
              r9 = "paywall.locked.restoreFailed";
              r9 = Reflect.apply(r11, r8, [r9]);
              r9 = Reflect.apply(r10, r8, [r9]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 837:
              handler = 1412;
              r5 = r5.p;
              r9 = r5[0];
              r5 = r5[1];
              r5 = r5[19];
              r5 = Reflect.apply(r9, r8, [r5]);
              r5 = r5.currentEntitlement;
              r8 = Reflect.apply(r5, r8, []);
              r5 = 5;
              r1[2] = r5;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r8;
              return r5;
            case 898:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 917:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 926:
              handler = 1412;
              if (r3 === r7) { block = 1165; continue; }
              if (r3 === r4) { block = 1146; continue; }
              r8 = r1[0];
              r5 = r1[1];
              r8[0] = r0;
              r5 = r5[28];
              r5 = r5.current;
              if (r5) { block = 983; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 983:
              handler = 1412;
              r5 = r1[0];
              r8 = r1[1];
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r9 = r8[25];
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r9 = r9.hasEntitlement;
              r5 = r5[0];
              r9 = Reflect.apply(r9, r8, [r5]);
              r5 = r1[1];
              if (r9) { block = 1094; continue; }
              r9 = r5.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[22];
              r9 = Reflect.apply(r10, r8, [r9]);
              r9 = r9.loadGoogleUser;
              r9 = Reflect.apply(r9, r8, []);
              r1[2] = r6;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 1094:
              handler = 1412;
              r9 = r5[13];
              r7 = null;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r5[6];
              r9 = r5[2];
              r5 = "account.restored";
              r5 = Reflect.apply(r9, r8, [r5]);
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 1146:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1165:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1174:
              handler = 1412;
              r5 = 1;
              if (r3 === r5) { block = 1403; continue; }
              if (r3 === r4) { block = 1384; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r9[4] = r8;
              r9 = r7[14];
              r10 = "";
              r9 = Reflect.apply(r9, r8, [r10]);
              r9 = r7[6];
              r9 = Reflect.apply(r9, r8, [r10]);
              r9 = r7[42];
              r9 = Reflect.apply(r9, r8, []);
              r10 = r7[13];
              r9 = "restore";
              r9 = Reflect.apply(r10, r8, [r9]);
              r10 = r7[3];
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              if (r10) { block = 1338; continue; }
              r10 = r7[19];
              r10 = Reflect.apply(r9, r8, [r10]);
              r10 = r10.restore;
              r11 = Reflect.apply(r10, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 1338:
              handler = 1412;
              r7 = r7[25];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.refreshEntitlement;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1384:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1403:
              handler = 1412;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1412:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 1423:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1458; continue; }
              if (r3 === r4) { block = 1446; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1446:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1458:
              handler = -1;
              throw r0;
            case 1460:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37267
  function make37267(env) {
    return H.capture(function fn37267(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[13];
      const value2 = make38519(scope);
      return global_setTimeout(value2, value);
    }, env);
  }

  // F37268
  function make37268(env) {
    return H.capture(function fn37268() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make38520(scope));
    }, env);
  }

  // F37269 · ?anon_0_
  function make37269(env) {
    return H.capture(function fn37269() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 763; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 726; continue; }
              handler = 715;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 595; continue; }
              r5 = 1;
              if (r5 === r7) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 90; continue; }
              r8 = r1[1];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r0]);
              block = 444; continue;
            case 90:
              handler = 715;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 109:
              handler = 715;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 118:
              handler = 715;
              if (r3 === r5) { block = 586; continue; }
              if (r3 === r4) { block = 567; continue; }
              r8 = r1[2];
              r7 = r1[3];
              r8[0] = r0;
              r7 = r7[28];
              r7 = r7.current;
              if (r7) { block = 175; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 175:
              handler = 715;
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8[19];
              r12 = null;
              r9 = void 0;
              r8 = Reflect.apply(r8, r9, [r12]);
              r7 = r7[0];
              r8 = r7.ok;
              r7 = r1[2];
              if (r8) { block = 381; continue; }
              r8 = r7[0];
              r10 = r8.reason;
              r8 = "unavailable";
              if (r10 === r8) { block = 347; continue; }
              r8 = r1[2];
              r8 = r8[0];
              r10 = r8.reason;
              r8 = "cancelled";
              if (r10 === r8) { block = 328; continue; }
              r8 = r1[2];
              r11 = r1[3];
              r10 = r11[15];
              r11 = r11[2];
              r8 = r8[0];
              r8 = r8.messageKey;
              r1[0] = r8;
              if (!(r8 == r12)) { block = 295; continue; }
              r8 = "account.loginFailed";
              r1[0] = r8;
            case 295:
              handler = 715;
              r8 = r1[0];
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = Reflect.apply(r10, r9, [r8]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 328:
              handler = 715;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 347:
              handler = 715;
              r8 = r1[3];
              r10 = r8[18];
              r8 = true;
              r8 = Reflect.apply(r10, r9, [r8]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 381:
              handler = 715;
              r8 = r1[3];
              r10 = r8[24];
              r8 = true;
              r8 = Reflect.apply(r10, r9, [r8]);
              r7 = r7[0];
              r7 = r7.payment;
              if (r7) { block = 463; continue; }
              r7 = r1[3];
              r7 = r7.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[25];
              r7 = Reflect.apply(r8, r9, [r7]);
              r7 = r7.refreshEntitlement;
              r7 = Reflect.apply(r7, r9, []);
            case 444:
              handler = 715;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 463:
              handler = 715;
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8.p;
              r11 = r8[0];
              r10 = r8[1];
              r10 = r10[25];
              r10 = Reflect.apply(r11, r9, [r10]);
              r10 = r10.applyEntitlement;
              r1[1] = r10;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[23];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.acceptUsdtPayment;
              r7 = r7[0];
              r7 = r7.payment;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 567:
              handler = 715;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 586:
              handler = 715;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 595:
              handler = 715;
              r5 = 1;
              if (r3 === r5) { block = 706; continue; }
              if (r3 === r4) { block = 687; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[31];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.signInWithTelegram;
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 687:
              handler = 715;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 706:
              handler = 715;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 715:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 726:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 761; continue; }
              if (r3 === r4) { block = 749; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 749:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 761:
              handler = -1;
              throw r0;
            case 763:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37270 · ?anon_0_
  function make37270(env) {
    return H.capture(function fn37270() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 550; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 513; continue; }
              handler = 502;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 370; continue; }
              r5 = 1;
              if (r5 === r7) { block = 115; continue; }
              if (r3 === r5) { block = 106; continue; }
              if (r3 === r4) { block = 87; continue; }
              r7 = "";
              r9 = r0 !== r7;
              block = 266; continue;
            case 87:
              handler = 502;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 106:
              handler = 502;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 115:
              handler = 502;
              if (r3 === r5) { block = 361; continue; }
              if (r3 === r4) { block = 342; continue; }
              r7 = r1[2];
              r7 = r7[28];
              r7 = r7.current;
              if (r7) { block = 164; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 164:
              handler = 502;
              r7 = r1[1];
              r10 = r1[2];
              r12 = r10[21];
              r11 = r7[0];
              r8 = void 0;
              r11 = Reflect.apply(r12, r8, [r11]);
              r10 = r10[24];
              r1[0] = r10;
              r7 = r7[0];
              r9 = true;
              if (r7) { block = 266; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[23];
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.readTelegramDevice;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 266:
              handler = 502;
              r8 = r1[0];
              r5 = r1[1];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, [r9]);
              r5 = r5[0];
              if (r5) { block = 323; continue; }
              r5 = r1[2];
              r5 = r5.p;
              r8 = r5[0];
              r5 = r5[1];
              r5 = r5[25];
              r5 = Reflect.apply(r8, r7, [r5]);
              r5 = r5.refreshEntitlement;
              r5 = Reflect.apply(r5, r7, []);
            case 323:
              handler = 502;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 342:
              handler = 502;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 361:
              handler = 502;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 370:
              handler = 502;
              r5 = 1;
              if (r3 === r5) { block = 493; continue; }
              if (r3 === r4) { block = 474; continue; }
              r7 = env.p;
              r1[2] = r7;
              r10 = H.scope(null);
              r1[1] = r10;
              r9 = void 0;
              r10[0] = r9;
              r8 = r7[20];
              r8 = !r8;
              r10[0] = r8;
              r7 = r7.p;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[21];
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = r7.setMockEnabled;
              r7 = Reflect.apply(r7, r9, [r8]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 474:
              handler = 502;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 493:
              handler = 502;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 502:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 513:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 548; continue; }
              if (r3 === r4) { block = 536; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 536:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 548:
              handler = -1;
              throw r0;
            case 550:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38519
  function make38519(env) {
    return H.capture(function fn38519() {
      const value = env[0];
      return value(null);
    }, env);
  }

  // F38520 · ?anon_0_
  function make38520(env) {
    return H.capture(function fn38520() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 666; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = false;
              r10 = r13.p;
              r9 = globalThis;
              r8 = "account.confirmSlow";
              if (r6 === r7) { block = 632; continue; }
            case 61:
              handler = 604;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r14 === r6) { block = 484; continue; }
              if (r5 === r6) { block = 230; continue; }
              if (r3 === r5) { block = 221; continue; }
              if (r3 === r4) { block = 198; continue; }
              r15 = r1[0];
              r6 = r1[1];
              r15[1] = r0;
              r6 = r6[28];
              r6 = r6.current;
              if (r6) { block = 144; continue; }
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 144:
              handler = 604;
              r15 = r1[0];
              r6 = r1[1];
              r6 = r6.p;
              r16 = r6[0];
              r6 = r6[1];
              r6 = r6[25];
              r6 = Reflect.apply(r16, r12, [r6]);
              r16 = r6.hasEntitlement;
              r6 = r15[1];
              r6 = Reflect.apply(r16, r12, [r6]);
              r15[0] = r6;
              r1[2] = r14;
              block = 269; continue;
            case 198:
              handler = 604;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 221:
              handler = 604;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 230:
              handler = 604;
              r6 = r1[1];
              r1[2] = r14;
              r6 = r6[28];
              r6 = r6.current;
              if (r6) { block = 269; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 269:
              handler = 604;
              r6 = r1[0];
              r15 = r1[1];
              r16 = r15.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[28];
              r16 = Reflect.apply(r17, r12, [r16]);
              r17 = r16.confirmStep;
              r18 = H.globalValue("Date");
              r16 = r18.now;
              r16 = Reflect.apply(r16, r18, []);
              r15 = r15[29];
              r15 = r15.current;
              r16 = r16 - r15;
              r15 = r6[0];
              r15 = Reflect.apply(r17, r12, [r16, r15]);
              r6[2] = r15;
              r6 = r6[2];
              r6 = r6.ask;
              if (r6) { block = 424; continue; }
              r6 = r1[0];
              r15 = r1[1];
              r15 = r15[27];
              r15 = Reflect.apply(r15, r12, [r11]);
              r6 = r6[0];
              if (r6) { block = 405; continue; }
              r6 = r1[1];
              r15 = r6[6];
              r6 = r6[2];
              r6 = Reflect.apply(r6, r12, [r8]);
              r6 = Reflect.apply(r15, r12, [r6]);
            case 405:
              handler = 604;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 424:
              handler = 604;
              r6 = r1[1];
              r15 = r6[43];
              r17 = H.globalValue("Date");
              r16 = r17.now;
              r16 = Reflect.apply(r16, r17, []);
              r6 = r6[29];
              r6 = r6.current;
              r6 = r16 - r6;
              r6 = Reflect.apply(r15, r12, [r6]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 484:
              handler = 604;
              if (r3 === r5) { block = 595; continue; }
              if (r3 === r4) { block = 576; continue; }
              r1[1] = r13;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[1] = r12;
              r6[2] = r12;
              r6[0] = r11;
              r1[2] = r5;
              r15 = r10[0];
              r6 = r10[1];
              r6 = r6[25];
              r6 = Reflect.apply(r15, r12, [r6]);
              r6 = r6.refreshEntitlement;
              r15 = Reflect.apply(r6, r12, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 576:
              handler = 604;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 595:
              handler = 604;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 604:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 623; continue; }
              r1[3] = r5;
              block = 61; continue;
            case 623:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 632:
              handler = -1;
              if (r3 === r5) { block = 664; continue; }
              if (r3 === r4) { block = 652; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 652:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 664:
              handler = -1;
              throw r0;
            case 666:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2187(void 0);
};
