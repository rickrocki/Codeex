// Metro 2223 · PrivacyPage
module.exports = function(H) {
  // F2224
  function make2224(env) {
    return H.capture(function module2223(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make15705(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15706(scope);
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
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported8 = metroRequire(value11);
      scope[5] = imported8;
      scope[6] = "https://ai-hub.wnluo.com/privacy";
      scope[7] = "https://ai-hub.wnluo.com/terms";
      scope[8] = "admin@wnluo.com";
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {content: null, card: null, intro: null, section: null, sectionTitle: null, body: null, separator: null, flow: null, flowTitle: null, flowRow: null, flowChip: null, flowArrow: null, flowNote: null, footer: null, footerLinks: null, footerCell: null, footerDivider: null, footerLinkText: null, footerMeta: null};
      const value13 = {width: "100%"};
      value12.content = value13;
      const value14 = {width: "100%", borderRadius: 16, borderCurve: "continuous", padding: 16, marginBottom: 14, overflow: "hidden"};
      value12.card = value14;
      const value15 = {fontSize: 14, lineHeight: 21};
      value12.intro = value15;
      const value16 = {width: "100%"};
      value12.section = value16;
      const value17 = {fontSize: 15, fontWeight: "600", lineHeight: 22};
      value12.sectionTitle = value17;
      const value18 = {marginTop: 6, fontSize: 13, lineHeight: 20};
      value12.body = value18;
      const value19 = {height: null, marginVertical: 14};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value19.height = get_hairlineWidth;
      value12.separator = value19;
      const value20 = {marginTop: 12, borderRadius: 12, borderCurve: "continuous", padding: 12, gap: 8};
      value12.flow = value20;
      const value21 = {fontSize: 12, fontWeight: "600", lineHeight: 16};
      value12.flowTitle = value21;
      const value22 = {flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 6};
      value12.flowRow = value22;
      const value23 = {flexShrink: 1, minWidth: 0, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 8, borderCurve: "continuous", borderWidth: null, fontSize: 12, lineHeight: 16, textAlign: "center"};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value23.borderWidth = get_hairlineWidth2;
      value12.flowChip = value23;
      const value24 = {fontSize: 12, lineHeight: 16};
      value12.flowArrow = value24;
      const value25 = {fontSize: 12, lineHeight: 17, marginTop: 2};
      value12.flowNote = value25;
      const value26 = {width: "100%", marginBottom: 14};
      value12.footer = value26;
      const value27 = {flexDirection: "row", alignItems: "stretch", borderRadius: 16, borderCurve: "continuous", borderWidth: null, overflow: "hidden"};
      const get_StyleSheet4 = imported5.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value27.borderWidth = get_hairlineWidth3;
      value12.footerLinks = value27;
      const value28 = {flex: 1, minWidth: 0, paddingVertical: 12, paddingHorizontal: 10, alignItems: "center", justifyContent: "center"};
      value12.footerCell = value28;
      const value29 = {width: null};
      const get_StyleSheet5 = imported5.StyleSheet;
      const get_hairlineWidth4 = get_StyleSheet5.hairlineWidth;
      value29.width = get_hairlineWidth4;
      value12.footerDivider = value29;
      const value30 = {fontSize: 14, fontWeight: "600", lineHeight: 19, textAlign: "center"};
      value12.footerLinkText = value30;
      const value31 = {marginTop: 10, fontSize: 12, lineHeight: 17, textAlign: "center"};
      value12.footerMeta = value31;
      const value32 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[10] = value32;
      return void 0;
    }, env);
  }

  // F15705 · Section
  function make15705(env) {
    return H.capture(function Section(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r2 = arg1;
            r4 = r9[0];
            r3 = r9[1];
            r3 = r3[6];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.c;
            r0 = 13;
            r4 = Reflect.apply(r3, r1, [r0]);
            r3 = r2.title;
            r7 = r2.body;
            r5 = r2.colors;
            r6 = r4[0];
            r2 = r5.text;
            if (!(r6 === r2)) { block = 72; continue; }
            r8 = r4[1];
            block = 130; continue;
          case 72:
            r2 = r9[10];
            r6 = r2.sectionTitle;
            r2 = [];
            r2[0] = r6;
            r6 = {color: null};
            r10 = r5.text;
            r6.color = r10;
            r2[1] = r6;
            r6 = r5.text;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r2;
            r8 = r2;
          case 130:
            r2 = r4[2];
            if (!(r2 === r8)) { block = 152; continue; }
            r2 = r4[3];
            if (!(r2 === r3)) { block = 152; continue; }
            r6 = r4[4];
            block = 214; continue;
          case 152:
            r2 = r9[5];
            r11 = r2.jsx;
            r2 = r9[4];
            r10 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r8;
            r2.children = r3;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r0 = 2;
            r4[r0] = r8;
            r0 = 3;
            r4[r0] = r3;
            r0 = 4;
            r4[r0] = r2;
            r6 = r2;
          case 214:
            r3 = r4[5];
            r2 = r5.textSecondary;
            if (!(r3 === r2)) { block = 233; continue; }
            r3 = r4[6];
            block = 291; continue;
          case 233:
            r2 = r9[10];
            r8 = r2.body;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r10 = r5.textSecondary;
            r8.color = r10;
            r2[1] = r8;
            r5 = r5.textSecondary;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r2;
            r3 = r2;
          case 291:
            r2 = r4[7];
            if (!(r2 === r7)) { block = 313; continue; }
            r2 = r4[8];
            if (!(r2 === r3)) { block = 313; continue; }
            r5 = r4[9];
            block = 375; continue;
          case 313:
            r2 = r9[5];
            r10 = r2.jsx;
            r2 = r9[4];
            r8 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r3;
            r2.children = r7;
            r2 = Reflect.apply(r10, r1, [r8, r2]);
            r0 = 7;
            r4[r0] = r7;
            r0 = 8;
            r4[r0] = r3;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 375:
            r2 = r4[10];
            if (!(r2 === r6)) { block = 397; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 397; continue; }
            r2 = r4[12];
            block = 481; continue;
          case 397:
            r3 = r9[5];
            r8 = r3.jsxs;
            r3 = r9[3];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[10];
            r9 = r9.section;
            r3.style = r9;
            r9 = [];
            r9[0] = r6;
            r9[1] = r5;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 10;
            r4[r0] = r6;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r3;
            r2 = r3;
          case 481:
            return r2;
        }
      }
    }, env);
  }

  // F15706 · PrivacyPage
  function make15706(env) {
    return H.capture(function PrivacyPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r3 = H.scope(env);
            r11 = r13[0];
            r7 = r13[1];
            r4 = r7[6];
            r1 = void 0;
            r4 = Reflect.apply(r11, r1, [r4]);
            r4 = r4.c;
            r0 = 260;
            r5 = Reflect.apply(r4, r1, [r0]);
            r4 = arg1;
            r12 = r4.devices;
            r4 = r7[7];
            r4 = Reflect.apply(r11, r1, [r4]);
            r4 = r4.useT;
            r6 = Reflect.apply(r4, r1, []);
            r3[0] = r6;
            r4 = r7[8];
            r4 = Reflect.apply(r11, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r4 = r4.colors;
            r8 = r7[9];
            r8 = Reflect.apply(r11, r1, [r8]);
            r8 = r8.useDialog;
            r8 = Reflect.apply(r8, r1, []);
            r9 = r8.notice;
            r3[1] = r9;
            r8 = r5[0];
            if (!(r8 === r12)) { block = 138; continue; }
            r10 = r5[1];
            block = 167; continue;
          case 138:
            r2 = null;
            r8 = r12;
            if (!(r8 == r2)) { block = 151; continue; }
            r8 = [];
          case 151:
            r0 = 0;
            r5[r0] = r12;
            r0 = 1;
            r5[r0] = r8;
            r10 = r8;
          case 167:
            r8 = r5[2];
            if (!(r8 === r10)) { block = 181; continue; }
            r8 = r5[3];
            block = 218; continue;
          case 181:
            r7 = r7[10];
            r7 = Reflect.apply(r11, r1, [r7]);
            r7 = r7.enabledDevices;
            r7 = Reflect.apply(r7, r1, [r10]);
            r0 = 2;
            r5[r0] = r10;
            r0 = 3;
            r5[r0] = r7;
            r8 = r7;
          case 218:
            r7 = r5[4];
            if (!(r7 === r9)) { block = 240; continue; }
            r7 = r5[5];
            if (!(r7 === r6)) { block = 240; continue; }
            r14 = r5[6];
            block = 299; continue;
          case 240:
            r7 = H.scope(r3);
            r10 = r13[2];
            r11 = r10.default;
            r10 = make33589(r7);
            r10 = Reflect.apply(r11, r1, [r10]);
            r7[0] = r10;
            r7 = make33590(r7);
            r0 = 4;
            r5[r0] = r9;
            r0 = 5;
            r5[r0] = r6;
            r0 = 6;
            r5[r0] = r7;
            r14 = r7;
          case 299:
            r3[2] = r14;
            r9 = r5[7];
            r7 = r4.border;
            if (!(r9 === r7)) { block = 348; continue; }
            r9 = r5[8];
            r7 = r4.cardBg;
            if (!(r9 === r7)) { block = 348; continue; }
            r9 = r5[9];
            r7 = r4.text;
            if (!(r9 === r7)) { block = 348; continue; }
            r20 = r5[10];
            block = 453; continue;
          case 348:
            r7 = r13[10];
            r9 = r7.flowChip;
            r7 = [];
            r7[0] = r9;
            r9 = {color: null, backgroundColor: null, borderColor: null};
            r10 = r4.text;
            r9.color = r10;
            r10 = r4.cardBg;
            r9.backgroundColor = r10;
            r10 = r4.border;
            r9.borderColor = r10;
            r7[1] = r9;
            r9 = r4.border;
            r0 = 7;
            r5[r0] = r9;
            r9 = r4.cardBg;
            r0 = 8;
            r5[r0] = r9;
            r9 = r4.text;
            r0 = 9;
            r5[r0] = r9;
            r0 = 10;
            r5[r0] = r7;
            r20 = r7;
          case 453:
            r9 = r5[11];
            r7 = r4.textMuted;
            if (!(r9 === r7)) { block = 472; continue; }
            r10 = r5[12];
            block = 531; continue;
          case 472:
            r7 = r13[10];
            r9 = r7.flowArrow;
            r7 = [];
            r7[0] = r9;
            r9 = {color: null};
            r11 = r4.textMuted;
            r9.color = r11;
            r7[1] = r9;
            r9 = r4.textMuted;
            r0 = 11;
            r5[r0] = r9;
            r0 = 12;
            r5[r0] = r7;
            r10 = r7;
          case 531:
            r9 = r5[13];
            r7 = r4.cardBg;
            if (!(r9 === r7)) { block = 550; continue; }
            r11 = r5[14];
            block = 608; continue;
          case 550:
            r7 = r13[10];
            r9 = r7.card;
            r7 = [];
            r7[0] = r9;
            r9 = {backgroundColor: null};
            r12 = r4.cardBg;
            r9.backgroundColor = r12;
            r7[1] = r9;
            r9 = r4.cardBg;
            r0 = 13;
            r5[r0] = r9;
            r0 = 14;
            r5[r0] = r7;
            r11 = r7;
          case 608:
            r9 = r5[15];
            r7 = r4.text;
            if (!(r9 === r7)) { block = 627; continue; }
            r15 = r5[16];
            block = 686; continue;
          case 627:
            r7 = r13[10];
            r9 = r7.intro;
            r7 = [];
            r7[0] = r9;
            r9 = {color: null};
            r12 = r4.text;
            r9.color = r12;
            r7[1] = r9;
            r9 = r4.text;
            r0 = 15;
            r5[r0] = r9;
            r0 = 16;
            r5[r0] = r7;
            r15 = r7;
          case 686:
            r7 = r5[17];
            if (!(r7 === r6)) { block = 700; continue; }
            r12 = r5[18];
            block = 726; continue;
          case 700:
            r7 = "settings.privacy.intro";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 17;
            r5[r0] = r6;
            r0 = 18;
            r5[r0] = r7;
            r12 = r7;
          case 726:
            r7 = r5[19];
            if (!(r7 === r15)) { block = 748; continue; }
            r7 = r5[20];
            if (!(r7 === r12)) { block = 748; continue; }
            r9 = r5[21];
            block = 810; continue;
          case 748:
            r7 = r13[5];
            r17 = r7.jsx;
            r7 = r13[4];
            r16 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r15;
            r7.children = r12;
            r7 = Reflect.apply(r17, r1, [r16, r7]);
            r0 = 19;
            r5[r0] = r15;
            r0 = 20;
            r5[r0] = r12;
            r0 = 21;
            r5[r0] = r7;
            r9 = r7;
          case 810:
            r12 = r5[22];
            r7 = r4.surface;
            if (!(r12 === r7)) { block = 829; continue; }
            r18 = r5[23];
            block = 888; continue;
          case 829:
            r7 = r13[10];
            r12 = r7.flow;
            r7 = [];
            r7[0] = r12;
            r12 = {backgroundColor: null};
            r15 = r4.surface;
            r12.backgroundColor = r15;
            r7[1] = r12;
            r12 = r4.surface;
            r0 = 22;
            r5[r0] = r12;
            r0 = 23;
            r5[r0] = r7;
            r18 = r7;
          case 888:
            r12 = r5[24];
            r7 = r4.textMuted;
            if (!(r12 === r7)) { block = 907; continue; }
            r15 = r5[25];
            block = 966; continue;
          case 907:
            r7 = r13[10];
            r12 = r7.flowTitle;
            r7 = [];
            r7[0] = r12;
            r12 = {color: null};
            r16 = r4.textMuted;
            r12.color = r16;
            r7[1] = r12;
            r12 = r4.textMuted;
            r0 = 24;
            r5[r0] = r12;
            r0 = 25;
            r5[r0] = r7;
            r15 = r7;
          case 966:
            r7 = r5[26];
            if (!(r7 === r6)) { block = 980; continue; }
            r12 = r5[27];
            block = 1006; continue;
          case 980:
            r7 = "settings.privacy.flow.title";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 26;
            r5[r0] = r6;
            r0 = 27;
            r5[r0] = r7;
            r12 = r7;
          case 1006:
            r7 = r5[28];
            if (!(r7 === r15)) { block = 1028; continue; }
            r7 = r5[29];
            if (!(r7 === r12)) { block = 1028; continue; }
            r17 = r5[30];
            block = 1090; continue;
          case 1028:
            r7 = r13[5];
            r19 = r7.jsx;
            r7 = r13[4];
            r16 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r15;
            r7.children = r12;
            r7 = Reflect.apply(r19, r1, [r16, r7]);
            r0 = 28;
            r5[r0] = r15;
            r0 = 29;
            r5[r0] = r12;
            r0 = 30;
            r5[r0] = r7;
            r17 = r7;
          case 1090:
            r7 = r5[31];
            if (!(r7 === r6)) { block = 1104; continue; }
            r12 = r5[32];
            block = 1130; continue;
          case 1104:
            r7 = "settings.privacy.flow.phone";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 31;
            r5[r0] = r6;
            r0 = 32;
            r5[r0] = r7;
            r12 = r7;
          case 1130:
            r7 = r5[33];
            if (!(r7 === r20)) { block = 1152; continue; }
            r7 = r5[34];
            if (!(r7 === r12)) { block = 1152; continue; }
            r22 = r5[35];
            block = 1214; continue;
          case 1152:
            r7 = r13[5];
            r16 = r7.jsx;
            r7 = r13[4];
            r15 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r20;
            r7.children = r12;
            r7 = Reflect.apply(r16, r1, [r15, r7]);
            r0 = 33;
            r5[r0] = r20;
            r0 = 34;
            r5[r0] = r12;
            r0 = 35;
            r5[r0] = r7;
            r22 = r7;
          case 1214:
            r7 = r5[36];
            if (!(r7 === r10)) { block = 1228; continue; }
            r21 = r5[37];
            block = 1283; continue;
          case 1228:
            r7 = r13[5];
            r15 = r7.jsx;
            r7 = r13[4];
            r12 = r7.default;
            r7 = {style: null, children: "→"};
            r7.style = r10;
            r7 = Reflect.apply(r15, r1, [r12, r7]);
            r0 = 36;
            r5[r0] = r10;
            r0 = 37;
            r5[r0] = r7;
            r21 = r7;
          case 1283:
            r7 = r5[38];
            if (!(r7 === r6)) { block = 1297; continue; }
            r12 = r5[39];
            block = 1323; continue;
          case 1297:
            r7 = "settings.privacy.flow.computer";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 38;
            r5[r0] = r6;
            r0 = 39;
            r5[r0] = r7;
            r12 = r7;
          case 1323:
            r7 = r5[40];
            if (!(r7 === r20)) { block = 1345; continue; }
            r7 = r5[41];
            if (!(r7 === r12)) { block = 1345; continue; }
            r19 = r5[42];
            block = 1407; continue;
          case 1345:
            r7 = r13[5];
            r16 = r7.jsx;
            r7 = r13[4];
            r15 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r20;
            r7.children = r12;
            r7 = Reflect.apply(r16, r1, [r15, r7]);
            r0 = 40;
            r5[r0] = r20;
            r0 = 41;
            r5[r0] = r12;
            r0 = 42;
            r5[r0] = r7;
            r19 = r7;
          case 1407:
            r7 = r5[43];
            if (!(r7 === r10)) { block = 1421; continue; }
            r15 = r5[44];
            block = 1476; continue;
          case 1421:
            r7 = r13[5];
            r16 = r7.jsx;
            r7 = r13[4];
            r12 = r7.default;
            r7 = {style: null, children: "→"};
            r7.style = r10;
            r7 = Reflect.apply(r16, r1, [r12, r7]);
            r0 = 43;
            r5[r0] = r10;
            r0 = 44;
            r5[r0] = r7;
            r15 = r7;
          case 1476:
            r7 = r5[45];
            if (!(r7 === r6)) { block = 1490; continue; }
            r16 = r5[46];
            block = 1516; continue;
          case 1490:
            r7 = "settings.privacy.flow.models";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 45;
            r5[r0] = r6;
            r0 = 46;
            r5[r0] = r7;
            r16 = r7;
          case 1516:
            r7 = r5[47];
            if (!(r7 === r20)) { block = 1538; continue; }
            r7 = r5[48];
            if (!(r7 === r16)) { block = 1538; continue; }
            r12 = r5[49];
            block = 1600; continue;
          case 1538:
            r7 = r13[5];
            r24 = r7.jsx;
            r7 = r13[4];
            r23 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r20;
            r7.children = r16;
            r7 = Reflect.apply(r24, r1, [r23, r7]);
            r0 = 47;
            r5[r0] = r20;
            r0 = 48;
            r5[r0] = r16;
            r0 = 49;
            r5[r0] = r7;
            r12 = r7;
          case 1600:
            r7 = r5[50];
            if (!(r7 === r22)) { block = 1646; continue; }
            r7 = r5[51];
            if (!(r7 === r21)) { block = 1646; continue; }
            r7 = r5[52];
            if (!(r7 === r19)) { block = 1646; continue; }
            r7 = r5[53];
            if (!(r7 === r15)) { block = 1646; continue; }
            r7 = r5[54];
            if (!(r7 === r12)) { block = 1646; continue; }
            r16 = r5[55];
            block = 1763; continue;
          case 1646:
            r7 = r13[5];
            r24 = r7.jsxs;
            r7 = r13[3];
            r23 = r7.View;
            r7 = {style: null, children: null};
            r25 = r13[10];
            r25 = r25.flowRow;
            r7.style = r25;
            r25 = [];
            r25[0] = r22;
            r25[1] = r21;
            r25[2] = r19;
            r25[3] = r15;
            r25[4] = r12;
            r7.children = r25;
            r7 = Reflect.apply(r24, r1, [r23, r7]);
            r0 = 50;
            r5[r0] = r22;
            r0 = 51;
            r5[r0] = r21;
            r0 = 52;
            r5[r0] = r19;
            r0 = 53;
            r5[r0] = r15;
            r0 = 54;
            r5[r0] = r12;
            r0 = 55;
            r5[r0] = r7;
            r16 = r7;
          case 1763:
            r7 = r5[56];
            if (!(r7 === r6)) { block = 1777; continue; }
            r12 = r5[57];
            block = 1803; continue;
          case 1777:
            r7 = "settings.privacy.flow.localAgent";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 56;
            r5[r0] = r6;
            r0 = 57;
            r5[r0] = r7;
            r12 = r7;
          case 1803:
            r7 = r5[58];
            if (!(r7 === r20)) { block = 1825; continue; }
            r7 = r5[59];
            if (!(r7 === r12)) { block = 1825; continue; }
            r19 = r5[60];
            block = 1887; continue;
          case 1825:
            r7 = r13[5];
            r21 = r7.jsx;
            r7 = r13[4];
            r15 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r20;
            r7.children = r12;
            r7 = Reflect.apply(r21, r1, [r15, r7]);
            r0 = 58;
            r5[r0] = r20;
            r0 = 59;
            r5[r0] = r12;
            r0 = 60;
            r5[r0] = r7;
            r19 = r7;
          case 1887:
            r7 = r5[61];
            if (!(r7 === r10)) { block = 1901; continue; }
            r12 = r5[62];
            block = 1956; continue;
          case 1901:
            r7 = r13[5];
            r21 = r7.jsx;
            r7 = r13[4];
            r15 = r7.default;
            r7 = {style: null, children: "→"};
            r7.style = r10;
            r7 = Reflect.apply(r21, r1, [r15, r7]);
            r0 = 61;
            r5[r0] = r10;
            r0 = 62;
            r5[r0] = r7;
            r12 = r7;
          case 1956:
            r7 = r5[63];
            if (!(r7 === r6)) { block = 1970; continue; }
            r15 = r5[64];
            block = 1996; continue;
          case 1970:
            r7 = "settings.privacy.flow.localChannel";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 63;
            r5[r0] = r6;
            r0 = 64;
            r5[r0] = r7;
            r15 = r7;
          case 1996:
            r7 = r5[65];
            if (!(r7 === r20)) { block = 2018; continue; }
            r7 = r5[66];
            if (!(r7 === r15)) { block = 2018; continue; }
            r10 = r5[67];
            block = 2080; continue;
          case 2018:
            r7 = r13[5];
            r22 = r7.jsx;
            r7 = r13[4];
            r21 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r20;
            r7.children = r15;
            r7 = Reflect.apply(r22, r1, [r21, r7]);
            r0 = 65;
            r5[r0] = r20;
            r0 = 66;
            r5[r0] = r15;
            r0 = 67;
            r5[r0] = r7;
            r10 = r7;
          case 2080:
            r7 = r5[68];
            if (!(r7 === r19)) { block = 2110; continue; }
            r7 = r5[69];
            if (!(r7 === r12)) { block = 2110; continue; }
            r7 = r5[70];
            if (!(r7 === r10)) { block = 2110; continue; }
            r15 = r5[71];
            block = 2205; continue;
          case 2110:
            r7 = r13[5];
            r21 = r7.jsxs;
            r7 = r13[3];
            r20 = r7.View;
            r7 = {style: null, children: null};
            r22 = r13[10];
            r22 = r22.flowRow;
            r7.style = r22;
            r22 = [];
            r22[0] = r19;
            r22[1] = r12;
            r22[2] = r10;
            r7.children = r22;
            r7 = Reflect.apply(r21, r1, [r20, r7]);
            r0 = 68;
            r5[r0] = r19;
            r0 = 69;
            r5[r0] = r12;
            r0 = 70;
            r5[r0] = r10;
            r0 = 71;
            r5[r0] = r7;
            r15 = r7;
          case 2205:
            r10 = r5[72];
            r7 = r4.textSecondary;
            if (!(r10 === r7)) { block = 2224; continue; }
            r19 = r5[73];
            block = 2283; continue;
          case 2224:
            r7 = r13[10];
            r10 = r7.flowNote;
            r7 = [];
            r7[0] = r10;
            r10 = {color: null};
            r12 = r4.textSecondary;
            r10.color = r12;
            r7[1] = r10;
            r10 = r4.textSecondary;
            r0 = 72;
            r5[r0] = r10;
            r0 = 73;
            r5[r0] = r7;
            r19 = r7;
          case 2283:
            r7 = r5[74];
            if (!(r7 === r6)) { block = 2297; continue; }
            r12 = r5[75];
            block = 2323; continue;
          case 2297:
            r7 = "settings.privacy.flow.note";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 74;
            r5[r0] = r6;
            r0 = 75;
            r5[r0] = r7;
            r12 = r7;
          case 2323:
            r7 = r5[76];
            if (!(r7 === r19)) { block = 2345; continue; }
            r7 = r5[77];
            if (!(r7 === r12)) { block = 2345; continue; }
            r10 = r5[78];
            block = 2407; continue;
          case 2345:
            r7 = r13[5];
            r21 = r7.jsx;
            r7 = r13[4];
            r20 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r19;
            r7.children = r12;
            r7 = Reflect.apply(r21, r1, [r20, r7]);
            r0 = 76;
            r5[r0] = r19;
            r0 = 77;
            r5[r0] = r12;
            r0 = 78;
            r5[r0] = r7;
            r10 = r7;
          case 2407:
            r7 = r5[79];
            if (!(r7 === r18)) { block = 2453; continue; }
            r7 = r5[80];
            if (!(r7 === r17)) { block = 2453; continue; }
            r7 = r5[81];
            if (!(r7 === r16)) { block = 2453; continue; }
            r7 = r5[82];
            if (!(r7 === r15)) { block = 2453; continue; }
            r7 = r5[83];
            if (!(r7 === r10)) { block = 2453; continue; }
            r12 = r5[84];
            block = 2556; continue;
          case 2453:
            r7 = r13[5];
            r20 = r7.jsxs;
            r7 = r13[3];
            r19 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r18;
            r21 = [];
            r21[0] = r17;
            r21[1] = r16;
            r21[2] = r15;
            r21[3] = r10;
            r7.children = r21;
            r7 = Reflect.apply(r20, r1, [r19, r7]);
            r0 = 79;
            r5[r0] = r18;
            r0 = 80;
            r5[r0] = r17;
            r0 = 81;
            r5[r0] = r16;
            r0 = 82;
            r5[r0] = r15;
            r0 = 83;
            r5[r0] = r10;
            r0 = 84;
            r5[r0] = r7;
            r12 = r7;
          case 2556:
            r7 = r5[85];
            if (!(r7 === r12)) { block = 2586; continue; }
            r7 = r5[86];
            if (!(r7 === r11)) { block = 2586; continue; }
            r7 = r5[87];
            if (!(r7 === r9)) { block = 2586; continue; }
            r10 = r5[88];
            block = 2667; continue;
          case 2586:
            r7 = r13[5];
            r16 = r7.jsxs;
            r7 = r13[3];
            r15 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r11;
            r17 = [];
            r17[0] = r9;
            r17[1] = r12;
            r7.children = r17;
            r7 = Reflect.apply(r16, r1, [r15, r7]);
            r0 = 85;
            r5[r0] = r12;
            r0 = 86;
            r5[r0] = r11;
            r0 = 87;
            r5[r0] = r9;
            r0 = 88;
            r5[r0] = r7;
            r10 = r7;
          case 2667:
            r9 = r5[89];
            r7 = r4.cardBg;
            if (!(r9 === r7)) { block = 2686; continue; }
            r20 = r5[90];
            block = 2744; continue;
          case 2686:
            r7 = r13[10];
            r9 = r7.card;
            r7 = [];
            r7[0] = r9;
            r9 = {backgroundColor: null};
            r11 = r4.cardBg;
            r9.backgroundColor = r11;
            r7[1] = r9;
            r9 = r4.cardBg;
            r0 = 89;
            r5[r0] = r9;
            r0 = 90;
            r5[r0] = r7;
            r20 = r7;
          case 2744:
            r7 = r5[91];
            if (!(r7 === r6)) { block = 2758; continue; }
            r11 = r5[92];
            block = 2784; continue;
          case 2758:
            r7 = "settings.privacy.route.title";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 91;
            r5[r0] = r6;
            r0 = 92;
            r5[r0] = r7;
            r11 = r7;
          case 2784:
            r7 = r5[93];
            if (!(r7 === r6)) { block = 2798; continue; }
            r9 = r5[94];
            block = 2824; continue;
          case 2798:
            r7 = "settings.privacy.route.body";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 93;
            r5[r0] = r6;
            r0 = 94;
            r5[r0] = r7;
            r9 = r7;
          case 2824:
            r7 = r5[95];
            if (!(r7 === r4)) { block = 2854; continue; }
            r7 = r5[96];
            if (!(r7 === r11)) { block = 2854; continue; }
            r7 = r5[97];
            if (!(r7 === r9)) { block = 2854; continue; }
            r19 = r5[98];
            block = 2926; continue;
          case 2854:
            r7 = r13[5];
            r15 = r7.jsx;
            r12 = r13[9];
            r7 = {title: null, body: null, colors: null};
            r7.title = r11;
            r7.body = r9;
            r7.colors = r4;
            r7 = Reflect.apply(r15, r1, [r12, r7]);
            r0 = 95;
            r5[r0] = r4;
            r0 = 96;
            r5[r0] = r11;
            r0 = 97;
            r5[r0] = r9;
            r0 = 98;
            r5[r0] = r7;
            r19 = r7;
          case 2926:
            r9 = r5[99];
            r7 = r4.border;
            if (!(r9 === r7)) { block = 2945; continue; }
            r18 = r5[100];
            block = 3038; continue;
          case 2945:
            r7 = r13[5];
            r11 = r7.jsx;
            r7 = r13[3];
            r9 = r7.View;
            r7 = {style: null};
            r12 = r13[10];
            r15 = r12.separator;
            r12 = [];
            r12[0] = r15;
            r15 = {backgroundColor: null};
            r16 = r4.border;
            r15.backgroundColor = r16;
            r12[1] = r15;
            r7.style = r12;
            r7 = Reflect.apply(r11, r1, [r9, r7]);
            r9 = r4.border;
            r0 = 99;
            r5[r0] = r9;
            r0 = 100;
            r5[r0] = r7;
            r18 = r7;
          case 3038:
            r7 = r5[101];
            if (!(r7 === r6)) { block = 3052; continue; }
            r11 = r5[102];
            block = 3078; continue;
          case 3052:
            r7 = "settings.privacy.local.title";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 101;
            r5[r0] = r6;
            r0 = 102;
            r5[r0] = r7;
            r11 = r7;
          case 3078:
            r7 = r5[103];
            if (!(r7 === r6)) { block = 3092; continue; }
            r9 = r5[104];
            block = 3118; continue;
          case 3092:
            r7 = "settings.privacy.local.body";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 103;
            r5[r0] = r6;
            r0 = 104;
            r5[r0] = r7;
            r9 = r7;
          case 3118:
            r7 = r5[105];
            if (!(r7 === r4)) { block = 3148; continue; }
            r7 = r5[106];
            if (!(r7 === r11)) { block = 3148; continue; }
            r7 = r5[107];
            if (!(r7 === r9)) { block = 3148; continue; }
            r17 = r5[108];
            block = 3220; continue;
          case 3148:
            r7 = r13[5];
            r15 = r7.jsx;
            r12 = r13[9];
            r7 = {title: null, body: null, colors: null};
            r7.title = r11;
            r7.body = r9;
            r7.colors = r4;
            r7 = Reflect.apply(r15, r1, [r12, r7]);
            r0 = 105;
            r5[r0] = r4;
            r0 = 106;
            r5[r0] = r11;
            r0 = 107;
            r5[r0] = r9;
            r0 = 108;
            r5[r0] = r7;
            r17 = r7;
          case 3220:
            r9 = r5[109];
            r7 = r4.border;
            if (!(r9 === r7)) { block = 3239; continue; }
            r16 = r5[110];
            block = 3332; continue;
          case 3239:
            r7 = r13[5];
            r11 = r7.jsx;
            r7 = r13[3];
            r9 = r7.View;
            r7 = {style: null};
            r12 = r13[10];
            r15 = r12.separator;
            r12 = [];
            r12[0] = r15;
            r15 = {backgroundColor: null};
            r21 = r4.border;
            r15.backgroundColor = r21;
            r12[1] = r15;
            r7.style = r12;
            r7 = Reflect.apply(r11, r1, [r9, r7]);
            r9 = r4.border;
            r0 = 109;
            r5[r0] = r9;
            r0 = 110;
            r5[r0] = r7;
            r16 = r7;
          case 3332:
            r7 = r5[111];
            if (!(r7 === r6)) { block = 3346; continue; }
            r11 = r5[112];
            block = 3372; continue;
          case 3346:
            r7 = "settings.privacy.recipients.title";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 111;
            r5[r0] = r6;
            r0 = 112;
            r5[r0] = r7;
            r11 = r7;
          case 3372:
            r7 = r5[113];
            if (!(r7 === r6)) { block = 3386; continue; }
            r9 = r5[114];
            block = 3412; continue;
          case 3386:
            r7 = "settings.privacy.recipients.body";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 113;
            r5[r0] = r6;
            r0 = 114;
            r5[r0] = r7;
            r9 = r7;
          case 3412:
            r7 = r5[115];
            if (!(r7 === r4)) { block = 3442; continue; }
            r7 = r5[116];
            if (!(r7 === r11)) { block = 3442; continue; }
            r7 = r5[117];
            if (!(r7 === r9)) { block = 3442; continue; }
            r15 = r5[118];
            block = 3514; continue;
          case 3442:
            r7 = r13[5];
            r21 = r7.jsx;
            r12 = r13[9];
            r7 = {title: null, body: null, colors: null};
            r7.title = r11;
            r7.body = r9;
            r7.colors = r4;
            r7 = Reflect.apply(r21, r1, [r12, r7]);
            r0 = 115;
            r5[r0] = r4;
            r0 = 116;
            r5[r0] = r11;
            r0 = 117;
            r5[r0] = r9;
            r0 = 118;
            r5[r0] = r7;
            r15 = r7;
          case 3514:
            r9 = r5[119];
            r7 = r4.border;
            if (!(r9 === r7)) { block = 3533; continue; }
            r12 = r5[120];
            block = 3626; continue;
          case 3533:
            r7 = r13[5];
            r11 = r7.jsx;
            r7 = r13[3];
            r9 = r7.View;
            r7 = {style: null};
            r21 = r13[10];
            r22 = r21.separator;
            r21 = [];
            r21[0] = r22;
            r22 = {backgroundColor: null};
            r23 = r4.border;
            r22.backgroundColor = r23;
            r21[1] = r22;
            r7.style = r21;
            r7 = Reflect.apply(r11, r1, [r9, r7]);
            r9 = r4.border;
            r0 = 119;
            r5[r0] = r9;
            r0 = 120;
            r5[r0] = r7;
            r12 = r7;
          case 3626:
            r7 = r5[121];
            if (!(r7 === r6)) { block = 3640; continue; }
            r21 = r5[122];
            block = 3666; continue;
          case 3640:
            r7 = "settings.privacy.delete.title";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 121;
            r5[r0] = r6;
            r0 = 122;
            r5[r0] = r7;
            r21 = r7;
          case 3666:
            r7 = r5[123];
            if (!(r7 === r6)) { block = 3680; continue; }
            r9 = r5[124];
            block = 3706; continue;
          case 3680:
            r7 = "settings.privacy.delete.body";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 123;
            r5[r0] = r6;
            r0 = 124;
            r5[r0] = r7;
            r9 = r7;
          case 3706:
            r7 = r5[125];
            if (!(r7 === r4)) { block = 3736; continue; }
            r7 = r5[126];
            if (!(r7 === r21)) { block = 3736; continue; }
            r7 = r5[127];
            if (!(r7 === r9)) { block = 3736; continue; }
            r11 = r5[128];
            block = 3808; continue;
          case 3736:
            r7 = r13[5];
            r23 = r7.jsx;
            r22 = r13[9];
            r7 = {title: null, body: null, colors: null};
            r7.title = r21;
            r7.body = r9;
            r7.colors = r4;
            r7 = Reflect.apply(r23, r1, [r22, r7]);
            r0 = 125;
            r5[r0] = r4;
            r0 = 126;
            r5[r0] = r21;
            r0 = 127;
            r5[r0] = r9;
            r0 = 128;
            r5[r0] = r7;
            r11 = r7;
          case 3808:
            r7 = r5[129];
            if (!(r7 === r20)) { block = 3881; continue; }
            r7 = r5[130];
            if (!(r7 === r19)) { block = 3881; continue; }
            r7 = r5[131];
            if (!(r7 === r18)) { block = 3881; continue; }
            r7 = r5[132];
            if (!(r7 === r17)) { block = 3881; continue; }
            r7 = r5[133];
            if (!(r7 === r16)) { block = 3881; continue; }
            r7 = r5[134];
            if (!(r7 === r15)) { block = 3881; continue; }
            r7 = r5[135];
            if (!(r7 === r12)) { block = 3881; continue; }
            r7 = r5[136];
            if (!(r7 === r11)) { block = 3881; continue; }
            r9 = r5[137];
            block = 4017; continue;
          case 3881:
            r7 = r13[5];
            r22 = r7.jsxs;
            r7 = r13[3];
            r21 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r20;
            r23 = [];
            r23[0] = r19;
            r23[1] = r18;
            r23[2] = r17;
            r23[3] = r16;
            r23[4] = r15;
            r23[5] = r12;
            r23[6] = r11;
            r7.children = r23;
            r7 = Reflect.apply(r22, r1, [r21, r7]);
            r0 = 129;
            r5[r0] = r20;
            r0 = 130;
            r5[r0] = r19;
            r0 = 131;
            r5[r0] = r18;
            r0 = 132;
            r5[r0] = r17;
            r0 = 133;
            r5[r0] = r16;
            r0 = 134;
            r5[r0] = r15;
            r0 = 135;
            r5[r0] = r12;
            r0 = 136;
            r5[r0] = r11;
            r0 = 137;
            r5[r0] = r7;
            r9 = r7;
          case 4017:
            r11 = r5[138];
            r7 = r4.cardBg;
            if (!(r11 === r7)) { block = 4036; continue; }
            r15 = r5[139];
            block = 4094; continue;
          case 4036:
            r7 = r13[10];
            r11 = r7.card;
            r7 = [];
            r7[0] = r11;
            r11 = {backgroundColor: null};
            r12 = r4.cardBg;
            r11.backgroundColor = r12;
            r7[1] = r11;
            r11 = r4.cardBg;
            r0 = 138;
            r5[r0] = r11;
            r0 = 139;
            r5[r0] = r7;
            r15 = r7;
          case 4094:
            r7 = r5[140];
            if (!(r7 === r6)) { block = 4108; continue; }
            r16 = r5[141];
            block = 4134; continue;
          case 4108:
            r7 = "settings.privacy.link.title";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 140;
            r5[r0] = r6;
            r0 = 141;
            r5[r0] = r7;
            r16 = r7;
          case 4134:
            r7 = r5[142];
            if (!(r7 === r6)) { block = 4148; continue; }
            r11 = r5[143];
            block = 4174; continue;
          case 4148:
            r7 = "settings.privacy.link.body";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 142;
            r5[r0] = r6;
            r0 = 143;
            r5[r0] = r7;
            r11 = r7;
          case 4174:
            r7 = r5[144];
            if (!(r7 === r4)) { block = 4204; continue; }
            r7 = r5[145];
            if (!(r7 === r16)) { block = 4204; continue; }
            r7 = r5[146];
            if (!(r7 === r11)) { block = 4204; continue; }
            r12 = r5[147];
            block = 4276; continue;
          case 4204:
            r7 = r13[5];
            r18 = r7.jsx;
            r17 = r13[9];
            r7 = {title: null, body: null, colors: null};
            r7.title = r16;
            r7.body = r11;
            r7.colors = r4;
            r7 = Reflect.apply(r18, r1, [r17, r7]);
            r0 = 144;
            r5[r0] = r4;
            r0 = 145;
            r5[r0] = r16;
            r0 = 146;
            r5[r0] = r11;
            r0 = 147;
            r5[r0] = r7;
            r12 = r7;
          case 4276:
            r7 = r5[148];
            if (!(r7 === r4)) { block = 4314; continue; }
            r11 = r5[149];
            r7 = r8.length;
            if (!(r11 === r7)) { block = 4314; continue; }
            r7 = r5[150];
            if (!(r7 === r6)) { block = 4314; continue; }
            r11 = r5[151];
            block = 4530; continue;
          case 4314:
            r16 = r8.length;
            r0 = 0;
            r7 = null;
            if (r16 === r0) { block = 4494; continue; }
            r20 = r13[5];
            r18 = r20.jsxs;
            r17 = r20.Fragment;
            r16 = {children: null};
            r22 = r20.jsx;
            r19 = r13[3];
            r21 = r19.View;
            r19 = {style: null};
            r23 = r13[10];
            r24 = r23.separator;
            r23 = [];
            r23[0] = r24;
            r24 = {backgroundColor: null};
            r25 = r4.border;
            r24.backgroundColor = r25;
            r23[1] = r24;
            r19.style = r23;
            r21 = Reflect.apply(r22, r1, [r21, r19]);
            r19 = [];
            r19[0] = r21;
            r22 = r20.jsx;
            r21 = r13[9];
            r20 = {title: null, body: null, colors: null};
            r23 = "settings.privacy.secure.title";
            r23 = Reflect.apply(r6, r1, [r23]);
            r20.title = r23;
            r23 = "settings.privacy.secure.body";
            r23 = Reflect.apply(r6, r1, [r23]);
            r20.body = r23;
            r20.colors = r4;
            r20 = Reflect.apply(r22, r1, [r21, r20]);
            r19[1] = r20;
            r16.children = r19;
            r7 = Reflect.apply(r18, r1, [r17, r16]);
          case 4494:
            r0 = 148;
            r5[r0] = r4;
            r8 = r8.length;
            r0 = 149;
            r5[r0] = r8;
            r0 = 150;
            r5[r0] = r6;
            r0 = 151;
            r5[r0] = r7;
            r11 = r7;
          case 4530:
            r7 = r5[152];
            if (!(r7 === r15)) { block = 4560; continue; }
            r7 = r5[153];
            if (!(r7 === r12)) { block = 4560; continue; }
            r7 = r5[154];
            if (!(r7 === r11)) { block = 4560; continue; }
            r8 = r5[155];
            block = 4641; continue;
          case 4560:
            r7 = r13[5];
            r17 = r7.jsxs;
            r7 = r13[3];
            r16 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r15;
            r18 = [];
            r18[0] = r12;
            r18[1] = r11;
            r7.children = r18;
            r7 = Reflect.apply(r17, r1, [r16, r7]);
            r0 = 152;
            r5[r0] = r15;
            r0 = 153;
            r5[r0] = r12;
            r0 = 154;
            r5[r0] = r11;
            r0 = 155;
            r5[r0] = r7;
            r8 = r7;
          case 4641:
            r11 = r5[156];
            r7 = r4.cardBg;
            if (!(r11 === r7)) { block = 4660; continue; }
            r21 = r5[157];
            block = 4718; continue;
          case 4660:
            r7 = r13[10];
            r11 = r7.card;
            r7 = [];
            r7[0] = r11;
            r11 = {backgroundColor: null};
            r12 = r4.cardBg;
            r11.backgroundColor = r12;
            r7[1] = r11;
            r11 = r4.cardBg;
            r0 = 156;
            r5[r0] = r11;
            r0 = 157;
            r5[r0] = r7;
            r21 = r7;
          case 4718:
            r7 = r5[158];
            if (!(r7 === r6)) { block = 4732; continue; }
            r12 = r5[159];
            block = 4758; continue;
          case 4732:
            r7 = "settings.privacy.stats.title";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 158;
            r5[r0] = r6;
            r0 = 159;
            r5[r0] = r7;
            r12 = r7;
          case 4758:
            r7 = r5[160];
            if (!(r7 === r6)) { block = 4772; continue; }
            r11 = r5[161];
            block = 4798; continue;
          case 4772:
            r7 = "settings.privacy.stats.body";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 160;
            r5[r0] = r6;
            r0 = 161;
            r5[r0] = r7;
            r11 = r7;
          case 4798:
            r7 = r5[162];
            if (!(r7 === r4)) { block = 4828; continue; }
            r7 = r5[163];
            if (!(r7 === r12)) { block = 4828; continue; }
            r7 = r5[164];
            if (!(r7 === r11)) { block = 4828; continue; }
            r20 = r5[165];
            block = 4900; continue;
          case 4828:
            r7 = r13[5];
            r16 = r7.jsx;
            r15 = r13[9];
            r7 = {title: null, body: null, colors: null};
            r7.title = r12;
            r7.body = r11;
            r7.colors = r4;
            r7 = Reflect.apply(r16, r1, [r15, r7]);
            r0 = 162;
            r5[r0] = r4;
            r0 = 163;
            r5[r0] = r12;
            r0 = 164;
            r5[r0] = r11;
            r0 = 165;
            r5[r0] = r7;
            r20 = r7;
          case 4900:
            r11 = r5[166];
            r7 = r4.border;
            if (!(r11 === r7)) { block = 4919; continue; }
            r19 = r5[167];
            block = 5012; continue;
          case 4919:
            r7 = r13[5];
            r12 = r7.jsx;
            r7 = r13[3];
            r11 = r7.View;
            r7 = {style: null};
            r15 = r13[10];
            r16 = r15.separator;
            r15 = [];
            r15[0] = r16;
            r16 = {backgroundColor: null};
            r17 = r4.border;
            r16.backgroundColor = r17;
            r15[1] = r16;
            r7.style = r15;
            r7 = Reflect.apply(r12, r1, [r11, r7]);
            r11 = r4.border;
            r0 = 166;
            r5[r0] = r11;
            r0 = 167;
            r5[r0] = r7;
            r19 = r7;
          case 5012:
            r7 = r5[168];
            if (!(r7 === r6)) { block = 5026; continue; }
            r12 = r5[169];
            block = 5052; continue;
          case 5026:
            r7 = "settings.privacy.feedback.title";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 168;
            r5[r0] = r6;
            r0 = 169;
            r5[r0] = r7;
            r12 = r7;
          case 5052:
            r7 = r5[170];
            if (!(r7 === r6)) { block = 5066; continue; }
            r11 = r5[171];
            block = 5092; continue;
          case 5066:
            r7 = "settings.privacy.feedback.body";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 170;
            r5[r0] = r6;
            r0 = 171;
            r5[r0] = r7;
            r11 = r7;
          case 5092:
            r7 = r5[172];
            if (!(r7 === r4)) { block = 5122; continue; }
            r7 = r5[173];
            if (!(r7 === r12)) { block = 5122; continue; }
            r7 = r5[174];
            if (!(r7 === r11)) { block = 5122; continue; }
            r18 = r5[175];
            block = 5194; continue;
          case 5122:
            r7 = r13[5];
            r16 = r7.jsx;
            r15 = r13[9];
            r7 = {title: null, body: null, colors: null};
            r7.title = r12;
            r7.body = r11;
            r7.colors = r4;
            r7 = Reflect.apply(r16, r1, [r15, r7]);
            r0 = 172;
            r5[r0] = r4;
            r0 = 173;
            r5[r0] = r12;
            r0 = 174;
            r5[r0] = r11;
            r0 = 175;
            r5[r0] = r7;
            r18 = r7;
          case 5194:
            r11 = r5[176];
            r7 = r4.border;
            if (!(r11 === r7)) { block = 5213; continue; }
            r17 = r5[177];
            block = 5306; continue;
          case 5213:
            r7 = r13[5];
            r12 = r7.jsx;
            r7 = r13[3];
            r11 = r7.View;
            r7 = {style: null};
            r15 = r13[10];
            r16 = r15.separator;
            r15 = [];
            r15[0] = r16;
            r16 = {backgroundColor: null};
            r22 = r4.border;
            r16.backgroundColor = r22;
            r15[1] = r16;
            r7.style = r15;
            r7 = Reflect.apply(r12, r1, [r11, r7]);
            r11 = r4.border;
            r0 = 176;
            r5[r0] = r11;
            r0 = 177;
            r5[r0] = r7;
            r17 = r7;
          case 5306:
            r7 = r5[178];
            if (!(r7 === r6)) { block = 5320; continue; }
            r12 = r5[179];
            block = 5346; continue;
          case 5320:
            r7 = "settings.privacy.perms.title";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 178;
            r5[r0] = r6;
            r0 = 179;
            r5[r0] = r7;
            r12 = r7;
          case 5346:
            r7 = r5[180];
            if (!(r7 === r6)) { block = 5360; continue; }
            r11 = r5[181];
            block = 5386; continue;
          case 5360:
            r7 = "settings.privacy.perms.body";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 180;
            r5[r0] = r6;
            r0 = 181;
            r5[r0] = r7;
            r11 = r7;
          case 5386:
            r7 = r5[182];
            if (!(r7 === r4)) { block = 5416; continue; }
            r7 = r5[183];
            if (!(r7 === r12)) { block = 5416; continue; }
            r7 = r5[184];
            if (!(r7 === r11)) { block = 5416; continue; }
            r16 = r5[185];
            block = 5488; continue;
          case 5416:
            r7 = r13[5];
            r22 = r7.jsx;
            r15 = r13[9];
            r7 = {title: null, body: null, colors: null};
            r7.title = r12;
            r7.body = r11;
            r7.colors = r4;
            r7 = Reflect.apply(r22, r1, [r15, r7]);
            r0 = 182;
            r5[r0] = r4;
            r0 = 183;
            r5[r0] = r12;
            r0 = 184;
            r5[r0] = r11;
            r0 = 185;
            r5[r0] = r7;
            r16 = r7;
          case 5488:
            r11 = r5[186];
            r7 = r4.border;
            if (!(r11 === r7)) { block = 5507; continue; }
            r15 = r5[187];
            block = 5600; continue;
          case 5507:
            r7 = r13[5];
            r12 = r7.jsx;
            r7 = r13[3];
            r11 = r7.View;
            r7 = {style: null};
            r22 = r13[10];
            r23 = r22.separator;
            r22 = [];
            r22[0] = r23;
            r23 = {backgroundColor: null};
            r24 = r4.border;
            r23.backgroundColor = r24;
            r22[1] = r23;
            r7.style = r22;
            r7 = Reflect.apply(r12, r1, [r11, r7]);
            r11 = r4.border;
            r0 = 186;
            r5[r0] = r11;
            r0 = 187;
            r5[r0] = r7;
            r15 = r7;
          case 5600:
            r7 = r5[188];
            if (!(r7 === r6)) { block = 5614; continue; }
            r22 = r5[189];
            block = 5640; continue;
          case 5614:
            r7 = "settings.privacy.noTrack.title";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 188;
            r5[r0] = r6;
            r0 = 189;
            r5[r0] = r7;
            r22 = r7;
          case 5640:
            r7 = r5[190];
            if (!(r7 === r6)) { block = 5654; continue; }
            r11 = r5[191];
            block = 5680; continue;
          case 5654:
            r7 = "settings.privacy.noTrack.body";
            r7 = Reflect.apply(r6, r1, [r7]);
            r0 = 190;
            r5[r0] = r6;
            r0 = 191;
            r5[r0] = r7;
            r11 = r7;
          case 5680:
            r7 = r5[192];
            if (!(r7 === r4)) { block = 5710; continue; }
            r7 = r5[193];
            if (!(r7 === r22)) { block = 5710; continue; }
            r7 = r5[194];
            if (!(r7 === r11)) { block = 5710; continue; }
            r12 = r5[195];
            block = 5782; continue;
          case 5710:
            r7 = r13[5];
            r24 = r7.jsx;
            r23 = r13[9];
            r7 = {title: null, body: null, colors: null};
            r7.title = r22;
            r7.body = r11;
            r7.colors = r4;
            r7 = Reflect.apply(r24, r1, [r23, r7]);
            r0 = 192;
            r5[r0] = r4;
            r0 = 193;
            r5[r0] = r22;
            r0 = 194;
            r5[r0] = r11;
            r0 = 195;
            r5[r0] = r7;
            r12 = r7;
          case 5782:
            r7 = r5[196];
            if (!(r7 === r21)) { block = 5855; continue; }
            r7 = r5[197];
            if (!(r7 === r20)) { block = 5855; continue; }
            r7 = r5[198];
            if (!(r7 === r19)) { block = 5855; continue; }
            r7 = r5[199];
            if (!(r7 === r18)) { block = 5855; continue; }
            r7 = r5[200];
            if (!(r7 === r17)) { block = 5855; continue; }
            r7 = r5[201];
            if (!(r7 === r16)) { block = 5855; continue; }
            r7 = r5[202];
            if (!(r7 === r15)) { block = 5855; continue; }
            r7 = r5[203];
            if (!(r7 === r12)) { block = 5855; continue; }
            r7 = r5[204];
            block = 5991; continue;
          case 5855:
            r11 = r13[5];
            r23 = r11.jsxs;
            r11 = r13[3];
            r22 = r11.View;
            r11 = {style: null, children: null};
            r11.style = r21;
            r24 = [];
            r24[0] = r20;
            r24[1] = r19;
            r24[2] = r18;
            r24[3] = r17;
            r24[4] = r16;
            r24[5] = r15;
            r24[6] = r12;
            r11.children = r24;
            r11 = Reflect.apply(r23, r1, [r22, r11]);
            r0 = 196;
            r5[r0] = r21;
            r0 = 197;
            r5[r0] = r20;
            r0 = 198;
            r5[r0] = r19;
            r0 = 199;
            r5[r0] = r18;
            r0 = 200;
            r5[r0] = r17;
            r0 = 201;
            r5[r0] = r16;
            r0 = 202;
            r5[r0] = r15;
            r0 = 203;
            r5[r0] = r12;
            r0 = 204;
            r5[r0] = r11;
            r7 = r11;
          case 5991:
            r12 = r5[205];
            r11 = r4.border;
            if (!(r12 === r11)) { block = 6023; continue; }
            r12 = r5[206];
            r11 = r4.surface;
            if (!(r12 === r11)) { block = 6023; continue; }
            r18 = r5[207];
            block = 6103; continue;
          case 6023:
            r11 = r13[10];
            r12 = r11.footerLinks;
            r11 = [];
            r11[0] = r12;
            r12 = {backgroundColor: null, borderColor: null};
            r15 = r4.surface;
            r12.backgroundColor = r15;
            r15 = r4.border;
            r12.borderColor = r15;
            r11[1] = r12;
            r12 = r4.border;
            r0 = 205;
            r5[r0] = r12;
            r12 = r4.surface;
            r0 = 206;
            r5[r0] = r12;
            r0 = 207;
            r5[r0] = r11;
            r18 = r11;
          case 6103:
            r11 = r5[208];
            if (!(r11 === r14)) { block = 6117; continue; }
            r15 = r5[209];
            block = 6139; continue;
          case 6117:
            r11 = make26122(r3);
            r0 = 208;
            r5[r0] = r14;
            r0 = 209;
            r5[r0] = r11;
            r15 = r11;
          case 6139:
            r12 = r5[210];
            r11 = r4.primary;
            if (!(r12 === r11)) { block = 6158; continue; }
            r17 = r5[211];
            block = 6217; continue;
          case 6158:
            r11 = r13[10];
            r12 = r11.footerLinkText;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r16 = r4.primary;
            r12.color = r16;
            r11[1] = r12;
            r12 = r4.primary;
            r0 = 210;
            r5[r0] = r12;
            r0 = 211;
            r5[r0] = r11;
            r17 = r11;
          case 6217:
            r11 = r5[212];
            if (!(r11 === r6)) { block = 6231; continue; }
            r16 = r5[213];
            block = 6257; continue;
          case 6231:
            r11 = "settings.privacy.policy";
            r11 = Reflect.apply(r6, r1, [r11]);
            r0 = 212;
            r5[r0] = r6;
            r0 = 213;
            r5[r0] = r11;
            r16 = r11;
          case 6257:
            r11 = r5[214];
            if (!(r11 === r17)) { block = 6279; continue; }
            r11 = r5[215];
            if (!(r11 === r16)) { block = 6279; continue; }
            r12 = r5[216];
            block = 6345; continue;
          case 6279:
            r11 = r13[5];
            r20 = r11.jsx;
            r11 = r13[4];
            r19 = r11.default;
            r11 = {style: null, numberOfLines: 2, children: null};
            r11.style = r17;
            r11.children = r16;
            r11 = Reflect.apply(r20, r1, [r19, r11]);
            r0 = 214;
            r5[r0] = r17;
            r0 = 215;
            r5[r0] = r16;
            r0 = 216;
            r5[r0] = r11;
            r12 = r11;
          case 6345:
            r11 = r5[217];
            if (!(r11 === r15)) { block = 6367; continue; }
            r11 = r5[218];
            if (!(r11 === r12)) { block = 6367; continue; }
            r17 = r5[219];
            block = 6447; continue;
          case 6367:
            r11 = r13[5];
            r19 = r11.jsx;
            r11 = r13[3];
            r16 = r11.Pressable;
            r11 = {style: null, accessibilityRole: "link", onPress: null, children: null};
            r20 = r13[10];
            r20 = r20.footerCell;
            r11.style = r20;
            r11.onPress = r15;
            r11.children = r12;
            r11 = Reflect.apply(r19, r1, [r16, r11]);
            r0 = 217;
            r5[r0] = r15;
            r0 = 218;
            r5[r0] = r12;
            r0 = 219;
            r5[r0] = r11;
            r17 = r11;
          case 6447:
            r12 = r5[220];
            r11 = r4.border;
            if (!(r12 === r11)) { block = 6466; continue; }
            r16 = r5[221];
            block = 6559; continue;
          case 6466:
            r11 = r13[5];
            r15 = r11.jsx;
            r11 = r13[3];
            r12 = r11.View;
            r11 = {style: null};
            r19 = r13[10];
            r20 = r19.footerDivider;
            r19 = [];
            r19[0] = r20;
            r20 = {backgroundColor: null};
            r21 = r4.border;
            r20.backgroundColor = r21;
            r19[1] = r20;
            r11.style = r19;
            r11 = Reflect.apply(r15, r1, [r12, r11]);
            r12 = r4.border;
            r0 = 220;
            r5[r0] = r12;
            r0 = 221;
            r5[r0] = r11;
            r16 = r11;
          case 6559:
            r11 = r5[222];
            if (!(r11 === r14)) { block = 6573; continue; }
            r19 = r5[223];
            block = 6595; continue;
          case 6573:
            r11 = make26123(r3);
            r0 = 222;
            r5[r0] = r14;
            r0 = 223;
            r5[r0] = r11;
            r19 = r11;
          case 6595:
            r12 = r5[224];
            r11 = r4.primary;
            if (!(r12 === r11)) { block = 6614; continue; }
            r20 = r5[225];
            block = 6673; continue;
          case 6614:
            r11 = r13[10];
            r12 = r11.footerLinkText;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r15 = r4.primary;
            r12.color = r15;
            r11[1] = r12;
            r12 = r4.primary;
            r0 = 224;
            r5[r0] = r12;
            r0 = 225;
            r5[r0] = r11;
            r20 = r11;
          case 6673:
            r11 = r5[226];
            if (!(r11 === r6)) { block = 6687; continue; }
            r15 = r5[227];
            block = 6713; continue;
          case 6687:
            r11 = "settings.privacy.terms";
            r11 = Reflect.apply(r6, r1, [r11]);
            r0 = 226;
            r5[r0] = r6;
            r0 = 227;
            r5[r0] = r11;
            r15 = r11;
          case 6713:
            r11 = r5[228];
            if (!(r11 === r20)) { block = 6735; continue; }
            r11 = r5[229];
            if (!(r11 === r15)) { block = 6735; continue; }
            r12 = r5[230];
            block = 6801; continue;
          case 6735:
            r11 = r13[5];
            r22 = r11.jsx;
            r11 = r13[4];
            r21 = r11.default;
            r11 = {style: null, numberOfLines: 2, children: null};
            r11.style = r20;
            r11.children = r15;
            r11 = Reflect.apply(r22, r1, [r21, r11]);
            r0 = 228;
            r5[r0] = r20;
            r0 = 229;
            r5[r0] = r15;
            r0 = 230;
            r5[r0] = r11;
            r12 = r11;
          case 6801:
            r11 = r5[231];
            if (!(r11 === r19)) { block = 6823; continue; }
            r11 = r5[232];
            if (!(r11 === r12)) { block = 6823; continue; }
            r15 = r5[233];
            block = 6903; continue;
          case 6823:
            r11 = r13[5];
            r21 = r11.jsx;
            r11 = r13[3];
            r20 = r11.Pressable;
            r11 = {style: null, accessibilityRole: "link", onPress: null, children: null};
            r22 = r13[10];
            r22 = r22.footerCell;
            r11.style = r22;
            r11.onPress = r19;
            r11.children = r12;
            r11 = Reflect.apply(r21, r1, [r20, r11]);
            r0 = 231;
            r5[r0] = r19;
            r0 = 232;
            r5[r0] = r12;
            r0 = 233;
            r5[r0] = r11;
            r15 = r11;
          case 6903:
            r11 = r5[234];
            if (!(r11 === r18)) { block = 6941; continue; }
            r11 = r5[235];
            if (!(r11 === r17)) { block = 6941; continue; }
            r11 = r5[236];
            if (!(r11 === r16)) { block = 6941; continue; }
            r11 = r5[237];
            if (!(r11 === r15)) { block = 6941; continue; }
            r11 = r5[238];
            block = 7033; continue;
          case 6941:
            r12 = r13[5];
            r20 = r12.jsxs;
            r12 = r13[3];
            r19 = r12.View;
            r12 = {style: null, children: null};
            r12.style = r18;
            r21 = [];
            r21[0] = r17;
            r21[1] = r16;
            r21[2] = r15;
            r12.children = r21;
            r12 = Reflect.apply(r20, r1, [r19, r12]);
            r0 = 234;
            r5[r0] = r18;
            r0 = 235;
            r5[r0] = r17;
            r0 = 236;
            r5[r0] = r16;
            r0 = 237;
            r5[r0] = r15;
            r0 = 238;
            r5[r0] = r12;
            r11 = r12;
          case 7033:
            r12 = r5[239];
            if (!(r12 === r14)) { block = 7047; continue; }
            r12 = r5[240];
            block = 7069; continue;
          case 7047:
            r3 = make26124(r3);
            r0 = 239;
            r5[r0] = r14;
            r0 = 240;
            r5[r0] = r3;
            r12 = r3;
          case 7069:
            r14 = r5[241];
            r3 = r4.textSecondary;
            if (!(r14 === r3)) { block = 7088; continue; }
            r14 = r5[242];
            block = 7147; continue;
          case 7088:
            r3 = r13[10];
            r15 = r3.footerMeta;
            r3 = [];
            r3[0] = r15;
            r15 = {color: null};
            r16 = r4.textSecondary;
            r15.color = r16;
            r3[1] = r15;
            r4 = r4.textSecondary;
            r0 = 241;
            r5[r0] = r4;
            r0 = 242;
            r5[r0] = r3;
            r14 = r3;
          case 7147:
            r3 = r5[243];
            if (!(r3 === r6)) { block = 7161; continue; }
            r4 = r5[244];
            block = 7187; continue;
          case 7161:
            r3 = "settings.privacy.effective";
            r3 = Reflect.apply(r6, r1, [r3]);
            r0 = 243;
            r5[r0] = r6;
            r0 = 244;
            r5[r0] = r3;
            r4 = r3;
          case 7187:
            r3 = r5[245];
            if (!(r3 === r14)) { block = 7209; continue; }
            r3 = r5[246];
            if (!(r3 === r4)) { block = 7209; continue; }
            r6 = r5[247];
            block = 7295; continue;
          case 7209:
            r3 = r13[5];
            r16 = r3.jsxs;
            r3 = r13[4];
            r15 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r14;
            r18 = r13[8];
            r17 = [];
            r17[0] = r18;
            r18 = " · ";
            r17[1] = r18;
            r17[2] = r4;
            r3.children = r17;
            r3 = Reflect.apply(r16, r1, [r15, r3]);
            r0 = 245;
            r5[r0] = r14;
            r0 = 246;
            r5[r0] = r4;
            r0 = 247;
            r5[r0] = r3;
            r6 = r3;
          case 7295:
            r3 = r5[248];
            if (!(r3 === r12)) { block = 7317; continue; }
            r3 = r5[249];
            if (!(r3 === r6)) { block = 7317; continue; }
            r4 = r5[250];
            block = 7383; continue;
          case 7317:
            r3 = r13[5];
            r15 = r3.jsx;
            r3 = r13[3];
            r14 = r3.Pressable;
            r3 = {accessibilityRole: "link", onPress: null, children: null};
            r3.onPress = r12;
            r3.children = r6;
            r3 = Reflect.apply(r15, r1, [r14, r3]);
            r0 = 248;
            r5[r0] = r12;
            r0 = 249;
            r5[r0] = r6;
            r0 = 250;
            r5[r0] = r3;
            r4 = r3;
          case 7383:
            r3 = r5[251];
            if (!(r3 === r11)) { block = 7405; continue; }
            r3 = r5[252];
            if (!(r3 === r4)) { block = 7405; continue; }
            r6 = r5[253];
            block = 7489; continue;
          case 7405:
            r3 = r13[5];
            r14 = r3.jsxs;
            r3 = r13[3];
            r12 = r3.View;
            r3 = {style: null, children: null};
            r15 = r13[10];
            r15 = r15.footer;
            r3.style = r15;
            r15 = [];
            r15[0] = r11;
            r15[1] = r4;
            r3.children = r15;
            r3 = Reflect.apply(r14, r1, [r12, r3]);
            r0 = 251;
            r5[r0] = r11;
            r0 = 252;
            r5[r0] = r4;
            r0 = 253;
            r5[r0] = r3;
            r6 = r3;
          case 7489:
            r3 = r5[254];
            if (!(r3 === r10)) { block = 7562; continue; }
            r3 = r5[255];
            if (!(r3 === r9)) { block = 7562; continue; }
            r0 = 256;
            r3 = r5[r0];
            if (!(r3 === r8)) { block = 7562; continue; }
            r0 = 257;
            r3 = r5[r0];
            if (!(r3 === r7)) { block = 7562; continue; }
            r0 = 258;
            r3 = r5[r0];
            if (!(r3 === r6)) { block = 7562; continue; }
            r0 = 259;
            r3 = r5[r0];
            block = 7690; continue;
          case 7562:
            r4 = r13[5];
            r12 = r4.jsxs;
            r4 = r13[3];
            r11 = r4.View;
            r4 = {style: null, children: null};
            r13 = r13[10];
            r13 = r13.content;
            r4.style = r13;
            r13 = [];
            r13[0] = r10;
            r13[1] = r9;
            r13[2] = r8;
            r13[3] = r7;
            r13[4] = r6;
            r4.children = r13;
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r0 = 254;
            r5[r0] = r10;
            r0 = 255;
            r5[r0] = r9;
            r0 = 256;
            r5[r0] = r8;
            r0 = 257;
            r5[r0] = r7;
            r0 = 258;
            r5[r0] = r6;
            r0 = 259;
            r5[r0] = r4;
            r3 = r4;
          case 7690:
            return r3;
        }
      }
    }, env);
  }

  // F26122 · t75
  function make26122(env) {
    return H.capture(function t75() {
      const value = env[2];
      const get_p = env.p;
      const value2 = get_p[6];
      value(value2);
      return void 0;
    }, env);
  }

  // F26123 · t81
  function make26123(env) {
    return H.capture(function t81() {
      const value = env[2];
      const get_p = env.p;
      const value2 = get_p[7];
      value(value2);
      return void 0;
    }, env);
  }

  // F26124 · t87
  function make26124(env) {
    return H.capture(function t87() {
      const value = env[2];
      const get_p = env.p;
      const value2 = get_p[8];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "mailto:", [value2]);
      value(value3);
      return void 0;
    }, env);
  }

  // F33589
  function make33589(env) {
    return H.capture(function fn33589(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37283(scope));
    }, env);
  }

  // F33590 · t3
  function make33590(env) {
    return H.capture(function t3(arg1) {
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

  // F37283 · ?anon_0_
  function make37283(env) {
    return H.capture(function fn37283(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 422; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = r12.p.p;
              r10 = "settings.privacy.title";
              r9 = void 0;
              r8 = "settings.privacy.legalFailed";
              if (r6 === r7) { block = 388; continue; }
            case 61:
              handler = 360;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r13 === r6) { block = 264; continue; }
              if (r5 === r6) { block = 188; continue; }
              if (r4 === r6) { block = 133; continue; }
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 101; continue; }
              r1[3] = r13;
              block = 141; continue;
            case 101:
              handler = 360;
              r1[3] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 124:
              handler = 360;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 133:
              handler = 360;
              if (r3 === r5) { block = 179; continue; }
              if (r3 === r4) { block = 160; continue; }
            case 141:
              handler = 360;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 160:
              handler = 360;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 179:
              handler = 360;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 188:
              handler = 360;
              r6 = r1[1];
              r1[3] = r13;
              r15 = r6.p;
              r14 = r15[1];
              r6 = {title: null, message: null};
              r15 = r15[0];
              r16 = Reflect.apply(r15, r9, [r10]);
              r6.title = r16;
              r15 = Reflect.apply(r15, r9, [r8]);
              r6.message = r15;
              r14 = Reflect.apply(r14, r9, [r6]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 264:
              handler = 360;
              if (r3 === r5) { block = 351; continue; }
              if (r3 === r4) { block = 332; continue; }
              r1[1] = r12;
              r15 = r1[0];
              r1[3] = r5;
              r6 = r11[3];
              r14 = r6.Linking;
              r6 = r14.openURL;
              r14 = Reflect.apply(r6, r14, [r15]);
              r1[2] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 332:
              handler = 360;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 351:
              handler = 360;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 360:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 379; continue; }
              r1[2] = r5;
              block = 61; continue;
            case 379:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 388:
              handler = -1;
              if (r3 === r5) { block = 420; continue; }
              if (r3 === r4) { block = 408; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 408:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 420:
              handler = -1;
              throw r0;
            case 422:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make2224(void 0);
};
