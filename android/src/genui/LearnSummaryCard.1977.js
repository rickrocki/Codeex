// Metro 1977 · LearnSummaryCard
module.exports = function(H) {
  // F1978
  function make1978(env) {
    return H.capture(function module1977(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13860(scope);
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
      scope[7] = 2400;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {card: null, header: null, leading: null, body: null, title: null, subtitle: null, section: null, sectionTitle: null, sectionBody: null, meta: null, actions: null, action: null, actionText: null, pressed: null};
      const value14 = {marginBottom: 16, borderRadius: 16, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 10, paddingVertical: 8, gap: 8};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value14.borderWidth = get_hairlineWidth;
      value13.card = value14;
      const value15 = {flexDirection: "row", alignItems: "center", gap: 10};
      value13.header = value15;
      const value16 = {width: 40, height: 40, borderRadius: 10, borderWidth: null, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value16.borderWidth = get_hairlineWidth2;
      value13.leading = value16;
      const value17 = {flex: 1, minWidth: 0};
      value13.body = value17;
      const value18 = {fontSize: 13, lineHeight: 20, fontWeight: "500"};
      value13.title = value18;
      const value19 = {fontSize: 10, lineHeight: 16};
      value13.subtitle = value19;
      const value20 = {gap: 2};
      value13.section = value20;
      const value21 = {fontSize: 12, lineHeight: 18, fontWeight: "600"};
      value13.sectionTitle = value21;
      const value22 = {fontSize: 13, lineHeight: 20};
      value13.sectionBody = value22;
      const value23 = {fontSize: 12, lineHeight: 18};
      value13.meta = value23;
      const value24 = {flexDirection: "row", alignItems: "center", gap: 6, marginTop: 2};
      value13.actions = value24;
      const value25 = {flexDirection: "row", alignItems: "center", gap: 4, borderWidth: null, borderRadius: 8, height: 28, paddingHorizontal: 8};
      const get_StyleSheet4 = imported5.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value25.borderWidth = get_hairlineWidth3;
      value13.action = value25;
      const value26 = {fontSize: 12, lineHeight: 18};
      value13.actionText = value26;
      const value27 = {opacity: 0.75};
      value13.pressed = value27;
      const value28 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[8] = value28;
      return void 0;
    }, env);
  }

  // F13860 · LearnSummaryCard
  function make13860(env) {
    return H.capture(function LearnSummaryCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r23 = H.scope(env);
            r22 = r6[0];
            r20 = r6[1];
            r5 = r20[7];
            r1 = void 0;
            r5 = Reflect.apply(r22, r1, [r5]);
            r5 = r5.c;
            r0 = 88;
            r7 = Reflect.apply(r5, r1, [r0]);
            r5 = arg1;
            r13 = r5.view;
            r5 = r20[8];
            r5 = Reflect.apply(r22, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r16 = r5.colors;
            r23[0] = r16;
            r5 = r20[9];
            r5 = Reflect.apply(r22, r1, [r5]);
            r5 = r5.useT;
            r9 = Reflect.apply(r5, r1, []);
            r23[1] = r9;
            r8 = r6[3];
            r5 = r8.useState;
            r3 = null;
            r10 = Reflect.apply(r5, r1, [r3]);
            r11 = r10;
            r5 = H.begin(r11);
            r10 = r11;
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r12 = r5;
            r2 = r12 === r1;
            r14 = void 0;
            if (r2) { block = 140; continue; }
            r14 = r10;
          case 140:
            r10 = void 0;
            if (r2) { block = 170; continue; }
            step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
            r12 = r5;
            r4 = r12 === r1;
            r10 = void 0;
            r2 = r4;
            if (r4) { block = 170; continue; }
            r10 = r11;
            r2 = r4;
          case 170:
            r23[2] = r10;
            if (r2) { block = 180; continue; }
            H.close(r5, false);
          case 180:
            r5 = r8.useRef;
            r5 = Reflect.apply(r5, r1, [r3]);
            r23[3] = r5;
            r11 = r7[0];
            r5 = globalThis;
            r12 = H.globalValue("Symbol");
            r10 = r12.for;
            r18 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r10, r12, [r18]);
            if (r11 === r10) { block = 234; continue; }
            r11 = r7[0];
            r10 = r7[1];
            block = 262; continue;
          case 234:
            r12 = make24655(r23);
            r15 = [];
            r0 = 0;
            r7[r0] = r12;
            r0 = 1;
            r7[r0] = r15;
            r10 = r15;
            r11 = r12;
          case 262:
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r1, [r11, r10]);
            r10 = r7[2];
            r11 = H.globalValue("Symbol");
            r8 = r11.for;
            r8 = Reflect.apply(r8, r11, [r18]);
            if (r10 === r8) { block = 303; continue; }
            r17 = r7[2];
            block = 332; continue;
          case 303:
            r8 = r20[10];
            r8 = Reflect.apply(r22, r1, [r8]);
            r8 = r8.canShareTextToOtherApp;
            r8 = Reflect.apply(r8, r1, []);
            r0 = 2;
            r7[r0] = r8;
            r17 = r8;
          case 332:
            r8 = r7[3];
            if (!(r8 === r9)) { block = 354; continue; }
            r8 = r7[4];
            if (!(r8 === r13)) { block = 354; continue; }
            r10 = r7[5];
            block = 399; continue;
          case 354:
            r8 = r20[11];
            r8 = Reflect.apply(r22, r1, [r8]);
            r8 = r8.learnSummaryPlainText;
            r8 = Reflect.apply(r8, r1, [r13, r9]);
            r0 = 3;
            r7[r0] = r9;
            r0 = 4;
            r7[r0] = r13;
            r0 = 5;
            r7[r0] = r8;
            r10 = r8;
          case 399:
            r23[4] = r10;
            r11 = r7[6];
            r12 = H.globalValue("Symbol");
            r8 = r12.for;
            r8 = Reflect.apply(r8, r12, [r18]);
            if (r11 === r8) { block = 433; continue; }
            r8 = r7[6];
            block = 448; continue;
          case 433:
            r11 = make24656(r23);
            r0 = 6;
            r7[r0] = r11;
            r8 = r11;
          case 448:
            r23[5] = r8;
            r8 = r7[7];
            if (!(r8 === r10)) { block = 474; continue; }
            r8 = r7[8];
            if (!(r8 === r9)) { block = 474; continue; }
            r24 = r7[9];
            block = 503; continue;
          case 474:
            r8 = make24657(r23);
            r0 = 7;
            r7[r0] = r10;
            r0 = 8;
            r7[r0] = r9;
            r0 = 9;
            r7[r0] = r8;
            r24 = r8;
          case 503:
            r8 = r7[10];
            if (!(r8 === r10)) { block = 525; continue; }
            r8 = r7[11];
            if (!(r8 === r9)) { block = 525; continue; }
            r15 = r7[12];
            block = 584; continue;
          case 525:
            r8 = H.scope(r23);
            r11 = r6[2];
            r12 = r11.default;
            r11 = make32852(r8);
            r11 = Reflect.apply(r12, r1, [r11]);
            r8[0] = r11;
            r8 = make32853(r8);
            r0 = 10;
            r7[r0] = r10;
            r0 = 11;
            r7[r0] = r9;
            r0 = 12;
            r7[r0] = r8;
            r15 = r8;
          case 584:
            r23[6] = r15;
            r10 = r7[13];
            r8 = r16.border;
            if (!(r10 === r8)) { block = 620; continue; }
            r10 = r7[14];
            r8 = r16.cardBg;
            if (!(r10 === r8)) { block = 620; continue; }
            r8 = r7[15];
            block = 699; continue;
          case 620:
            r10 = r6[8];
            r11 = r10.card;
            r10 = [];
            r10[0] = r11;
            r11 = {backgroundColor: null, borderColor: null};
            r12 = r16.cardBg;
            r11.backgroundColor = r12;
            r12 = r16.border;
            r11.borderColor = r12;
            r10[1] = r11;
            r11 = r16.border;
            r0 = 13;
            r7[r0] = r11;
            r11 = r16.cardBg;
            r0 = 14;
            r7[r0] = r11;
            r0 = 15;
            r7[r0] = r10;
            r8 = r10;
          case 699:
            r11 = r7[16];
            r10 = r16.border;
            if (!(r11 === r10)) { block = 718; continue; }
            r11 = r7[17];
            block = 777; continue;
          case 718:
            r10 = r6[8];
            r12 = r10.leading;
            r10 = [];
            r10[0] = r12;
            r12 = {borderColor: null};
            r19 = r16.border;
            r12.borderColor = r19;
            r10[1] = r12;
            r12 = r16.border;
            r0 = 16;
            r7[r0] = r12;
            r0 = 17;
            r7[r0] = r10;
            r11 = r10;
          case 777:
            r12 = r7[18];
            r10 = r16.textMuted;
            if (!(r12 === r10)) { block = 796; continue; }
            r12 = r7[19];
            block = 867; continue;
          case 796:
            r10 = r6[6];
            r21 = r10.jsx;
            r10 = r20[14];
            r10 = Reflect.apply(r22, r1, [r10]);
            r19 = r10.IconBookmarkOutline16;
            r10 = {size: 18, color: null};
            r25 = r16.textMuted;
            r10.color = r25;
            r10 = Reflect.apply(r21, r1, [r19, r10]);
            r19 = r16.textMuted;
            r0 = 18;
            r7[r0] = r19;
            r0 = 19;
            r7[r0] = r10;
            r12 = r10;
          case 867:
            r10 = r7[20];
            if (!(r10 === r12)) { block = 889; continue; }
            r10 = r7[21];
            if (!(r10 === r11)) { block = 889; continue; }
            r19 = r7[22];
            block = 951; continue;
          case 889:
            r10 = r6[6];
            r25 = r10.jsx;
            r10 = r6[4];
            r21 = r10.View;
            r10 = {style: null, children: null};
            r10.style = r11;
            r10.children = r12;
            r10 = Reflect.apply(r25, r1, [r21, r10]);
            r0 = 20;
            r7[r0] = r12;
            r0 = 21;
            r7[r0] = r11;
            r0 = 22;
            r7[r0] = r10;
            r19 = r10;
          case 951:
            r11 = r7[23];
            r10 = r16.text;
            if (!(r11 === r10)) { block = 970; continue; }
            r12 = r7[24];
            block = 1028; continue;
          case 970:
            r10 = r6[8];
            r11 = r10.title;
            r10 = [];
            r10[0] = r11;
            r11 = {color: null};
            r21 = r16.text;
            r11.color = r21;
            r10[1] = r11;
            r11 = r16.text;
            r0 = 23;
            r7[r0] = r11;
            r0 = 24;
            r7[r0] = r10;
            r12 = r10;
          case 1028:
            r10 = r7[25];
            if (!(r10 === r9)) { block = 1042; continue; }
            r11 = r7[26];
            block = 1079; continue;
          case 1042:
            r10 = r20[11];
            r10 = Reflect.apply(r22, r1, [r10]);
            r10 = r10.learnSummaryTitle;
            r10 = Reflect.apply(r10, r1, [r9]);
            r0 = 25;
            r7[r0] = r9;
            r0 = 26;
            r7[r0] = r10;
            r11 = r10;
          case 1079:
            r10 = r7[27];
            if (!(r10 === r12)) { block = 1101; continue; }
            r10 = r7[28];
            if (!(r10 === r11)) { block = 1101; continue; }
            r21 = r7[29];
            block = 1167; continue;
          case 1101:
            r10 = r6[6];
            r26 = r10.jsx;
            r10 = r6[5];
            r25 = r10.default;
            r10 = {style: null, numberOfLines: 1, children: null};
            r10.style = r12;
            r10.children = r11;
            r10 = Reflect.apply(r26, r1, [r25, r10]);
            r0 = 27;
            r7[r0] = r12;
            r0 = 28;
            r7[r0] = r11;
            r0 = 29;
            r7[r0] = r10;
            r21 = r10;
          case 1167:
            r11 = r7[30];
            r10 = r16.textMuted;
            if (!(r11 === r10)) { block = 1186; continue; }
            r25 = r7[31];
            block = 1245; continue;
          case 1186:
            r10 = r6[8];
            r11 = r10.subtitle;
            r10 = [];
            r10[0] = r11;
            r11 = {color: null};
            r12 = r16.textMuted;
            r11.color = r12;
            r10[1] = r11;
            r11 = r16.textMuted;
            r0 = 30;
            r7[r0] = r11;
            r0 = 31;
            r7[r0] = r10;
            r25 = r10;
          case 1245:
            r10 = r7[32];
            if (!(r10 === r9)) { block = 1259; continue; }
            r11 = r7[33];
            block = 1296; continue;
          case 1259:
            r10 = r20[11];
            r10 = Reflect.apply(r22, r1, [r10]);
            r10 = r10.learnSummarySubtitle;
            r10 = Reflect.apply(r10, r1, [r9]);
            r0 = 32;
            r7[r0] = r9;
            r0 = 33;
            r7[r0] = r10;
            r11 = r10;
          case 1296:
            r10 = r7[34];
            if (!(r10 === r25)) { block = 1318; continue; }
            r10 = r7[35];
            if (!(r10 === r11)) { block = 1318; continue; }
            r12 = r7[36];
            block = 1384; continue;
          case 1318:
            r10 = r6[6];
            r27 = r10.jsx;
            r10 = r6[5];
            r26 = r10.default;
            r10 = {style: null, numberOfLines: 1, children: null};
            r10.style = r25;
            r10.children = r11;
            r10 = Reflect.apply(r27, r1, [r26, r10]);
            r0 = 34;
            r7[r0] = r25;
            r0 = 35;
            r7[r0] = r11;
            r0 = 36;
            r7[r0] = r10;
            r12 = r10;
          case 1384:
            r10 = r7[37];
            if (!(r10 === r21)) { block = 1406; continue; }
            r10 = r7[38];
            if (!(r10 === r12)) { block = 1406; continue; }
            r11 = r7[39];
            block = 1489; continue;
          case 1406:
            r10 = r6[6];
            r26 = r10.jsxs;
            r10 = r6[4];
            r25 = r10.View;
            r10 = {style: null, children: null};
            r27 = r6[8];
            r27 = r27.body;
            r10.style = r27;
            r27 = [];
            r27[0] = r21;
            r27[1] = r12;
            r10.children = r27;
            r10 = Reflect.apply(r26, r1, [r25, r10]);
            r0 = 37;
            r7[r0] = r21;
            r0 = 38;
            r7[r0] = r12;
            r0 = 39;
            r7[r0] = r10;
            r11 = r10;
          case 1489:
            r10 = r7[40];
            if (!(r10 === r19)) { block = 1511; continue; }
            r10 = r7[41];
            if (!(r10 === r11)) { block = 1511; continue; }
            r12 = r7[42];
            block = 1595; continue;
          case 1511:
            r10 = r6[6];
            r25 = r10.jsxs;
            r10 = r6[4];
            r21 = r10.View;
            r10 = {style: null, children: null};
            r26 = r6[8];
            r26 = r26.header;
            r10.style = r26;
            r26 = [];
            r26[0] = r19;
            r26[1] = r11;
            r10.children = r26;
            r10 = Reflect.apply(r25, r1, [r21, r10]);
            r0 = 40;
            r7[r0] = r19;
            r0 = 41;
            r7[r0] = r11;
            r0 = 42;
            r7[r0] = r10;
            r12 = r10;
          case 1595:
            r11 = r7[43];
            r10 = r16.textMuted;
            if (!(r11 === r10)) { block = 1646; continue; }
            r11 = r7[44];
            r10 = r16.textSecondary;
            if (!(r11 === r10)) { block = 1646; continue; }
            r10 = r7[45];
            if (!(r10 === r9)) { block = 1646; continue; }
            r10 = r7[46];
            if (!(r10 === r13)) { block = 1646; continue; }
            r11 = r7[47];
            block = 1796; continue;
          case 1646:
            r19 = r7[48];
            r10 = r16.textMuted;
            if (!(r19 === r10)) { block = 1678; continue; }
            r19 = r7[49];
            r10 = r16.textSecondary;
            if (!(r19 === r10)) { block = 1678; continue; }
            r21 = r7[50];
            block = 1717; continue;
          case 1678:
            r10 = make24658(r23);
            r19 = r16.textMuted;
            r0 = 48;
            r7[r0] = r19;
            r19 = r16.textSecondary;
            r0 = 49;
            r7[r0] = r19;
            r0 = 50;
            r7[r0] = r10;
            r21 = r10;
          case 1717:
            r10 = r20[11];
            r10 = Reflect.apply(r22, r1, [r10]);
            r10 = r10.learnSummaryRows;
            r19 = Reflect.apply(r10, r1, [r13, r9]);
            r10 = r19.map;
            r10 = Reflect.apply(r10, r19, [r21]);
            r19 = r16.textMuted;
            r0 = 43;
            r7[r0] = r19;
            r19 = r16.textSecondary;
            r0 = 44;
            r7[r0] = r19;
            r0 = 45;
            r7[r0] = r9;
            r0 = 46;
            r7[r0] = r13;
            r0 = 47;
            r7[r0] = r10;
            r11 = r10;
          case 1796:
            r13 = r7[51];
            r10 = r16.error;
            if (!(r13 === r10)) { block = 1823; continue; }
            r10 = r7[52];
            if (!(r10 === r14)) { block = 1823; continue; }
            r10 = r7[53];
            block = 1937; continue;
          case 1823:
            r13 = null;
            if (r14 === r3) { block = 1908; continue; }
            r19 = r6[6];
            r25 = r19.jsx;
            r19 = r6[5];
            r21 = r19.default;
            r19 = {style: null, numberOfLines: 2, children: null};
            r26 = r6[8];
            r27 = r26.meta;
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r28 = r16.error;
            r27.color = r28;
            r26[1] = r27;
            r19.style = r26;
            r19.children = r14;
            r13 = Reflect.apply(r25, r1, [r21, r19]);
          case 1908:
            r19 = r16.error;
            r0 = 51;
            r7[r0] = r19;
            r0 = 52;
            r7[r0] = r14;
            r0 = 53;
            r7[r0] = r13;
            r10 = r13;
          case 1937:
            r13 = r7[54];
            r14 = H.globalValue("Symbol");
            r5 = r14.for;
            r5 = Reflect.apply(r5, r14, [r18]);
            if (r13 === r5) { block = 1967; continue; }
            r27 = r7[54];
            block = 1987; continue;
          case 1967:
            r5 = {top: 8, bottom: 8, left: 6, right: 6};
            r0 = 54;
            r7[r0] = r5;
            r27 = r5;
          case 1987:
            r13 = r7[55];
            r5 = r16.border;
            if (!(r13 === r5)) { block = 2006; continue; }
            r21 = r7[56];
            block = 2033; continue;
          case 2006:
            r5 = make24659(r23);
            r13 = r16.border;
            r0 = 55;
            r7[r0] = r13;
            r0 = 56;
            r7[r0] = r5;
            r21 = r5;
          case 2033:
            r5 = r7[57];
            if (!(r5 === r9)) { block = 2047; continue; }
            r19 = r7[58];
            block = 2073; continue;
          case 2047:
            r5 = "learncheck.summary.copy";
            r5 = Reflect.apply(r9, r1, [r5]);
            r0 = 57;
            r7[r0] = r9;
            r0 = 58;
            r7[r0] = r5;
            r19 = r5;
          case 2073:
            r13 = r7[59];
            r5 = r16.textSecondary;
            if (!(r13 === r5)) { block = 2092; continue; }
            r18 = r7[60];
            block = 2163; continue;
          case 2092:
            r5 = r6[6];
            r14 = r5.jsx;
            r5 = r20[14];
            r5 = Reflect.apply(r22, r1, [r5]);
            r13 = r5.IconCopyOutline16;
            r5 = {size: 16, color: null};
            r25 = r16.textSecondary;
            r5.color = r25;
            r5 = Reflect.apply(r14, r1, [r13, r5]);
            r13 = r16.textSecondary;
            r0 = 59;
            r7[r0] = r13;
            r0 = 60;
            r7[r0] = r5;
            r18 = r5;
          case 2163:
            r13 = r7[61];
            r5 = r16.textSecondary;
            if (!(r13 === r5)) { block = 2182; continue; }
            r25 = r7[62];
            block = 2241; continue;
          case 2182:
            r5 = r6[8];
            r13 = r5.actionText;
            r5 = [];
            r5[0] = r13;
            r13 = {color: null};
            r14 = r16.textSecondary;
            r13.color = r14;
            r5[1] = r13;
            r13 = r16.textSecondary;
            r0 = 61;
            r7[r0] = r13;
            r0 = 62;
            r7[r0] = r5;
            r25 = r5;
          case 2241:
            r5 = r7[63];
            if (!(r5 === r9)) { block = 2255; continue; }
            r14 = r7[64];
            block = 2281; continue;
          case 2255:
            r5 = "learncheck.summary.copy";
            r5 = Reflect.apply(r9, r1, [r5]);
            r0 = 63;
            r7[r0] = r9;
            r0 = 64;
            r7[r0] = r5;
            r14 = r5;
          case 2281:
            r5 = r7[65];
            if (!(r5 === r25)) { block = 2303; continue; }
            r5 = r7[66];
            if (!(r5 === r14)) { block = 2303; continue; }
            r13 = r7[67];
            block = 2365; continue;
          case 2303:
            r5 = r6[6];
            r28 = r5.jsx;
            r5 = r6[5];
            r26 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r25;
            r5.children = r14;
            r5 = Reflect.apply(r28, r1, [r26, r5]);
            r0 = 65;
            r7[r0] = r25;
            r0 = 66;
            r7[r0] = r14;
            r0 = 67;
            r7[r0] = r5;
            r13 = r5;
          case 2365:
            r5 = r7[68];
            if (!(r5 === r24)) { block = 2411; continue; }
            r5 = r7[69];
            if (!(r5 === r21)) { block = 2411; continue; }
            r5 = r7[70];
            if (!(r5 === r19)) { block = 2411; continue; }
            r5 = r7[71];
            if (!(r5 === r18)) { block = 2411; continue; }
            r5 = r7[72];
            if (!(r5 === r13)) { block = 2411; continue; }
            r14 = r7[73];
            block = 2522; continue;
          case 2411:
            r5 = r6[6];
            r26 = r5.jsxs;
            r5 = r6[4];
            r25 = r5.Pressable;
            r5 = {onPress: null, hitSlop: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r5.onPress = r24;
            r5.hitSlop = r27;
            r5.style = r21;
            r5.accessibilityLabel = r19;
            r27 = [];
            r27[0] = r18;
            r27[1] = r13;
            r5.children = r27;
            r5 = Reflect.apply(r26, r1, [r25, r5]);
            r0 = 68;
            r7[r0] = r24;
            r0 = 69;
            r7[r0] = r21;
            r0 = 70;
            r7[r0] = r19;
            r0 = 71;
            r7[r0] = r18;
            r0 = 72;
            r7[r0] = r13;
            r0 = 73;
            r7[r0] = r5;
            r14 = r5;
          case 2522:
            r13 = r7[74];
            r5 = r16.border;
            if (!(r13 === r5)) { block = 2573; continue; }
            r13 = r7[75];
            r5 = r16.textSecondary;
            if (!(r13 === r5)) { block = 2573; continue; }
            r5 = r7[76];
            if (!(r5 === r15)) { block = 2573; continue; }
            r5 = r7[77];
            if (!(r5 === r9)) { block = 2573; continue; }
            r13 = r7[78];
            block = 2845; continue;
          case 2573:
            r5 = null;
            if (!r17) { block = 2797; continue; }
            r21 = r6[6];
            r19 = r21.jsxs;
            r17 = r6[4];
            r18 = r17.Pressable;
            r17 = {onPress: null, hitSlop: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r24 = make24660(r23);
            r17.onPress = r24;
            r24 = {top: 8, bottom: 8, left: 6, right: 6};
            r17.hitSlop = r24;
            r23 = make24661(r23);
            r17.style = r23;
            r24 = "learncheck.summary.save";
            r23 = Reflect.apply(r9, r1, [r24]);
            r17.accessibilityLabel = r23;
            r23 = r21.jsx;
            r20 = r20[14];
            r20 = Reflect.apply(r22, r1, [r20]);
            r22 = r20.IconShareOutline16;
            r20 = {size: 16, color: null};
            r25 = r16.textSecondary;
            r20.color = r25;
            r22 = Reflect.apply(r23, r1, [r22, r20]);
            r20 = [];
            r20[0] = r22;
            r23 = r21.jsx;
            r21 = r6[5];
            r22 = r21.default;
            r21 = {style: null, children: null};
            r25 = r6[8];
            r26 = r25.actionText;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r16.textSecondary;
            r26.color = r27;
            r25[1] = r26;
            r21.style = r25;
            r24 = Reflect.apply(r9, r1, [r24]);
            r21.children = r24;
            r21 = Reflect.apply(r23, r1, [r22, r21]);
            r20[1] = r21;
            r17.children = r20;
            r5 = Reflect.apply(r19, r1, [r18, r17]);
          case 2797:
            r17 = r16.border;
            r0 = 74;
            r7[r0] = r17;
            r16 = r16.textSecondary;
            r0 = 75;
            r7[r0] = r16;
            r0 = 76;
            r7[r0] = r15;
            r0 = 77;
            r7[r0] = r9;
            r0 = 78;
            r7[r0] = r5;
            r13 = r5;
          case 2845:
            r5 = r7[79];
            if (!(r5 === r14)) { block = 2867; continue; }
            r5 = r7[80];
            if (!(r5 === r13)) { block = 2867; continue; }
            r9 = r7[81];
            block = 2951; continue;
          case 2867:
            r5 = r6[6];
            r16 = r5.jsxs;
            r5 = r6[4];
            r15 = r5.View;
            r5 = {style: null, children: null};
            r17 = r6[8];
            r17 = r17.actions;
            r5.style = r17;
            r17 = [];
            r17[0] = r14;
            r17[1] = r13;
            r5.children = r17;
            r5 = Reflect.apply(r16, r1, [r15, r5]);
            r0 = 79;
            r7[r0] = r14;
            r0 = 80;
            r7[r0] = r13;
            r0 = 81;
            r7[r0] = r5;
            r9 = r5;
          case 2951:
            r5 = r7[82];
            if (!(r5 === r12)) { block = 2997; continue; }
            r5 = r7[83];
            if (!(r5 === r11)) { block = 2997; continue; }
            r5 = r7[84];
            if (!(r5 === r10)) { block = 2997; continue; }
            r5 = r7[85];
            if (!(r5 === r9)) { block = 2997; continue; }
            r5 = r7[86];
            if (!(r5 === r8)) { block = 2997; continue; }
            r5 = r7[87];
            block = 3100; continue;
          case 2997:
            r13 = r6[6];
            r14 = r13.jsxs;
            r6 = r6[4];
            r13 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r8;
            r15 = [];
            r15[0] = r12;
            r15[1] = r11;
            r15[2] = r10;
            r15[3] = r9;
            r6.children = r15;
            r6 = Reflect.apply(r14, r1, [r13, r6]);
            r0 = 82;
            r7[r0] = r12;
            r0 = 83;
            r7[r0] = r11;
            r0 = 84;
            r7[r0] = r10;
            r0 = 85;
            r7[r0] = r9;
            r0 = 86;
            r7[r0] = r8;
            r0 = 87;
            r7[r0] = r6;
            r5 = r6;
          case 3100:
            return r5;
        }
      }
    }, env);
  }

  // F24655 · t1
  function make24655(env) {
    return H.capture(function t1() {
      return make32850(env);
    }, env);
  }

  // F24656 · t5
  function make24656(env) {
    return H.capture(function t5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[2];
      r0 = void 0;
      r3 = arg1;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r2[3];
      r4 = r3.current;
      r1 = null;
      if (!(r4 === r1)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r4 = Reflect.apply(r5, r0, [r4]);
      }
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r5 = env.p;
      r1 = r5[7];
      r2 = make32851(r2);
      r2 = Reflect.apply(r4, r0, [r2, r1]);
      r3.current = r2;
      return r0;
    }, env);
  }

  // F24657 · t6
  function make24657(env) {
    return H.capture(function t6() {
      const get_p = env.p;
      const value = get_p[4];
      const get_Clipboard = value.Clipboard;
      const get_setString = get_Clipboard.setString;
      const value2 = env[4];
      Reflect.apply(get_setString, get_Clipboard, [value2]);
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[12];
      const value6 = value3(value5);
      const get_showToast = value6.showToast;
      const value7 = {text: null};
      const value8 = env[1];
      const value9 = value8("learncheck.summary.copied");
      value7.text = value9;
      get_showToast(value7);
      return void 0;
    }, env);
  }

  // F24658 · _t
  function make24658(env) {
    return H.capture(function _t(arg1) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[8];
      const get_section = value4.section;
      value3.style = get_section;
      const get_jsx = value.jsx;
      const value5 = get_p[5];
      const get_default = value5.default;
      const value6 = {style: null, children: null};
      const get_sectionTitle = value4.sectionTitle;
      const value7 = [];
      value7[0] = get_sectionTitle;
      const value8 = {color: null};
      const value9 = env[0];
      const get_textMuted = value9.textMuted;
      value8.color = get_textMuted;
      value7[1] = value8;
      value6.style = value7;
      const get_label = arg1.label;
      value6.children = get_label;
      const value10 = get_jsx(get_default, value6);
      const value11 = [];
      value11[0] = value10;
      const get_jsx2 = value.jsx;
      const get_default2 = value5.default;
      const value12 = {style: null, numberOfLines: 3, children: null};
      const get_sectionBody = value4.sectionBody;
      const value13 = [];
      value13[0] = get_sectionBody;
      const value14 = {color: null};
      const get_textSecondary = value9.textSecondary;
      value14.color = get_textSecondary;
      value13[1] = value14;
      value12.style = value13;
      const get_body = arg1.body;
      value12.children = get_body;
      const value15 = get_jsx2(get_default2, value12);
      value11[1] = value15;
      value3.children = value11;
      const get_row = arg1.row;
      return get_jsxs(get_View, value3, get_row);
    }, env);
  }

  // F24659 · t23
  function make24659(env) {
    return H.capture(function t23(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[8];
      r3 = r2.action;
      r0 = [];
      r0[0] = r3;
      r3 = {borderColor: null};
      r4 = env;
      r4 = r4[0];
      r4 = r4.border;
      r3.borderColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F24660 · onPress
  function make24660(env) {
    return H.capture(function onPress() {
      const value = env[6];
      value();
      return void 0;
    }, env);
  }

  // F24661 · style
  function make24661(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[8];
      r3 = r2.action;
      r0 = [];
      r0[0] = r3;
      r3 = {borderColor: null};
      r4 = env;
      r4 = r4[0];
      r4 = r4.border;
      r3.borderColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F32850
  function make32850(env) {
    return H.capture(function fn32850() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[3];
      r2 = r1.current;
      r0 = null;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1.current;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32851
  function make32851(env) {
    return H.capture(function fn32851() {
      const value = env[2];
      value(null);
      return void 0;
    }, env);
  }

  // F32852
  function make32852(env) {
    return H.capture(function fn32852() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37046(scope));
    }, env);
  }

  // F32853 · t7
  function make32853(env) {
    return H.capture(function t7() {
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

  // F37046 · ?anon_0_
  function make37046(env) {
    return H.capture(function fn37046() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 407; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p.p;
              r8 = r11.p;
              if (r13 === r7) { block = 373; continue; }
            case 57:
              handler = 338;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 221; continue; }
              if (r5 === r13) { block = 125; continue; }
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 93; continue; }
              r1[3] = r12;
              block = 202; continue;
            case 93:
              handler = 338;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 116:
              handler = 338;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 125:
              handler = 338;
              r15 = r1[0];
              r16 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r15[0] = r13;
              r13 = r16.p;
              r14 = r13[5];
              r16 = r16.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[13];
              r16 = Reflect.apply(r17, r10, [r16]);
              r16 = r16.errMsg;
              r15 = r15[0];
              r13 = r13[1];
              r13 = Reflect.apply(r16, r10, [r15, r13]);
              r13 = Reflect.apply(r14, r10, [r13]);
            case 202:
              handler = 338;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 221:
              handler = 338;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 310; continue; }
              r1[1] = r11;
              r13 = H.scope(null);
              r1[0] = r13;
              r13[0] = r10;
              r1[3] = r5;
              r14 = r9[0];
              r13 = r9[1];
              r13 = r13[10];
              r13 = Reflect.apply(r14, r10, [r13]);
              r14 = r13.shareTextToOtherApp;
              r13 = r8[4];
              r14 = Reflect.apply(r14, r10, [r13]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 310:
              handler = 338;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 329:
              handler = 338;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 338:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 364; continue; }
              r1[4] = r5;
              block = 57; continue;
            case 364:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 373:
              handler = -1;
              if (r3 === r5) { block = 405; continue; }
              if (r3 === r4) { block = 393; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 393:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 405:
              handler = -1;
              throw r0;
            case 407:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1978(void 0);
};
