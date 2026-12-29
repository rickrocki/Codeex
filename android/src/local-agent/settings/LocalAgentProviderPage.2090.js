// Metro 2090 · LocalAgentProviderPage
module.exports = function(H) {
  // F2091
  function make2091(env) {
    return H.capture(function module2090(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make14663(scope);
      scope[13] = make14664(scope);
      scope[14] = make14665(void 0);
      scope[15] = make14666(scope);
      scope[16] = make14668(scope);
      scope[17] = make14669(void 0);
      scope[18] = make14670(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14667(scope);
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
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[3];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[3];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      const value19 = {infistar: null, modelgo: null, "modelgo-global": null};
      const value20 = dependencies[9];
      const imported13 = metroRequire(value20);
      value19.infistar = imported13;
      const value21 = dependencies[10];
      const imported14 = metroRequire(value21);
      value19.modelgo = imported14;
      const value22 = dependencies[10];
      const imported15 = metroRequire(value22);
      value19["modelgo-global"] = imported15;
      scope[9] = value19;
      scope[10] = "https://mozhenzhen.com/go/dsh-mobile-plugin";
      const value23 = {modelgo: "https://modelgo.ai/?utm_source=dsh-mobile-plugin&utm_medium=sponsorship&utm_content=app&campaign_id=dsh-mobile-plugin&ad_group_id=app", "modelgo-global": "https://modelgo.ai/?utm_source=dsh-mobile-plugin&utm_medium=sponsorship&utm_content=app&campaign_id=dsh-mobile-plugin&ad_group_id=app"};
      scope[11] = value23;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value24 = {flex: null, tabRow: null, container: null, card: null, promoCard: null, separator: null, row: null, rowText: null, logo: null, tags: null, sponsorTag: null, sponsorText: null, name: null, sub: null};
      const value25 = {flex: 1};
      value24.flex = value25;
      const value26 = {alignItems: "center", paddingTop: 4, paddingBottom: 12, paddingHorizontal: 16};
      value24.tabRow = value26;
      const value27 = {flexGrow: 1, paddingHorizontal: 16, paddingBottom: 32};
      value24.container = value27;
      const value28 = {width: "100%", borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 4, overflow: "hidden"};
      value24.card = value28;
      const value29 = {marginTop: 12};
      value24.promoCard = value29;
      const value30 = {height: null, marginLeft: 34};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value30.height = get_hairlineWidth;
      value24.separator = value30;
      const value31 = {minHeight: 56, flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 8};
      value24.row = value31;
      const value32 = {flex: 1, minWidth: 0};
      value24.rowText = value32;
      const value33 = {width: 24, height: 24, borderRadius: 6};
      value24.logo = value33;
      const value34 = {flexDirection: "row", alignItems: "center", gap: 6};
      value24.tags = value34;
      const value35 = {borderWidth: 1, borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2};
      value24.sponsorTag = value35;
      const value36 = {fontSize: 11, lineHeight: 16};
      value24.sponsorText = value36;
      const value37 = {fontSize: 15, lineHeight: 21};
      value24.name = value37;
      const value38 = {fontSize: 12, lineHeight: 17, marginTop: 1};
      value24.sub = value38;
      const value39 = Reflect.apply(get_create, get_StyleSheet, [value24]);
      scope[19] = value39;
      return void 0;
    }, env);
  }

  // F14663 · vendorOfProvider
  function make14663(env) {
    return H.capture(function vendorOfProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg1;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[11];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.identifyVendor;
      r1 = {providerName: null, provider: null};
      r4 = r3.name;
      r1.providerName = r4;
      r3 = r3.id;
      r1.provider = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      if (!(r1)) {
        r1 = void 0;
      }
      return r1;
    }, env);
  }

  // F14664 · ProviderRow
  function make14664(env) {
    return H.capture(function ProviderRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r23 = H.scope(env);
            r3 = arg1;
            r8 = r12[0];
            r2 = r12[1];
            r4 = r2[12];
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.c;
            r0 = 36;
            r4 = Reflect.apply(r4, r1, [r0]);
            r15 = r3.provider;
            r23[0] = r15;
            r7 = r3.onPick;
            r23[1] = r7;
            r5 = r3.vendorLogos;
            r10 = r3.sponsor;
            r11 = r3.signupUrl;
            r23[2] = r11;
            r3 = r2[13];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r13 = r3.colors;
            r23[3] = r13;
            r3 = r2[14];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.useT;
            r3 = Reflect.apply(r3, r1, []);
            r9 = r15.nameZh;
            if (r9) { block = 141; continue; }
            r9 = r15.name;
          case 141:
            r14 = r15.nameZh;
            r17 = "";
            r6 = r17;
            if (!r14) { block = 180; continue; }
            r16 = r15.nameZh;
            r14 = r15.name;
            r6 = r17;
            if (r16 === r14) { block = 180; continue; }
            r6 = r15.name;
          case 180:
            r14 = r4[0];
            if (!(r14 === r15)) { block = 194; continue; }
            r14 = r4[1];
            block = 259; continue;
          case 194:
            r2 = r2[11];
            r2 = Reflect.apply(r8, r1, [r2]);
            r8 = r2.identifyVendor;
            r2 = {providerName: null, provider: null};
            r16 = r15.name;
            r2.providerName = r16;
            r16 = r15.id;
            r2.provider = r16;
            r2 = Reflect.apply(r8, r1, [r2]);
            if (r2) { block = 243; continue; }
            r2 = void 0;
          case 243:
            r0 = 0;
            r4[r0] = r15;
            r0 = 1;
            r4[r0] = r2;
            r14 = r2;
          case 259:
            r2 = r15.endpoints;
            r16 = r2[0];
            r23[4] = r16;
            r8 = r4[2];
            r2 = r16.baseUrl;
            if (!(r8 === r2)) { block = 327; continue; }
            r8 = r4[3];
            r2 = r16.protocol;
            if (!(r8 === r2)) { block = 327; continue; }
            r2 = r4[4];
            if (!(r2 === r7)) { block = 327; continue; }
            r8 = r4[5];
            r2 = r15.id;
            if (!(r8 === r2)) { block = 327; continue; }
            r8 = r4[6];
            block = 386; continue;
          case 327:
            r2 = make25406(r23);
            r17 = r16.baseUrl;
            r0 = 2;
            r4[r0] = r17;
            r16 = r16.protocol;
            r0 = 3;
            r4[r0] = r16;
            r0 = 4;
            r4[r0] = r7;
            r7 = r15.id;
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r2;
            r8 = r2;
          case 386:
            r7 = r4[7];
            r2 = r15.id;
            if (!(r7 === r2)) { block = 437; continue; }
            r7 = r4[8];
            r2 = r15.name;
            if (!(r7 === r2)) { block = 437; continue; }
            r2 = r4[9];
            if (!(r2 === r14)) { block = 437; continue; }
            r2 = r4[10];
            if (!(r2 === r5)) { block = 437; continue; }
            r7 = r4[11];
            block = 616; continue;
          case 437:
            r20 = r12[9];
            r2 = r15.id;
            r2 = r20[r2];
            r16 = r12[8];
            r18 = r16.jsx;
            if (r2) { block = 515; continue; }
            r2 = r12[6];
            r16 = r2.default;
            r2 = {provider: null, modelName: null, vendor: null, vendors: null, plain: true};
            r17 = r15.id;
            r2.provider = r17;
            r17 = r15.name;
            r2.modelName = r17;
            r2.vendor = r14;
            r2.vendors = r5;
            r2 = Reflect.apply(r18, r1, [r16, r2]);
            block = 568; continue;
          case 515:
            r16 = r12[3];
            r17 = r16.Image;
            r16 = {source: null, style: null, resizeMode: "contain"};
            r19 = r15.id;
            r19 = r20[r19];
            r16.source = r19;
            r19 = r12[19];
            r19 = r19.logo;
            r16.style = r19;
            r2 = Reflect.apply(r18, r1, [r17, r16]);
          case 568:
            r16 = r15.id;
            r0 = 7;
            r4[r0] = r16;
            r15 = r15.name;
            r0 = 8;
            r4[r0] = r15;
            r0 = 9;
            r4[r0] = r14;
            r0 = 10;
            r4[r0] = r5;
            r0 = 11;
            r4[r0] = r2;
            r7 = r2;
          case 616:
            r5 = r4[12];
            r2 = r13.text;
            if (!(r5 === r2)) { block = 635; continue; }
            r5 = r4[13];
            block = 693; continue;
          case 635:
            r2 = r12[19];
            r14 = r2.name;
            r2 = [];
            r2[0] = r14;
            r14 = {color: null};
            r15 = r13.text;
            r14.color = r15;
            r2[1] = r14;
            r14 = r13.text;
            r0 = 12;
            r4[r0] = r14;
            r0 = 13;
            r4[r0] = r2;
            r5 = r2;
          case 693:
            r2 = r4[14];
            if (!(r2 === r9)) { block = 715; continue; }
            r2 = r4[15];
            if (!(r2 === r5)) { block = 715; continue; }
            r14 = r4[16];
            block = 781; continue;
          case 715:
            r2 = r12[8];
            r16 = r2.jsx;
            r2 = r12[7];
            r15 = r2.default;
            r2 = {style: null, numberOfLines: 1, children: null};
            r2.style = r5;
            r2.children = r9;
            r2 = Reflect.apply(r16, r1, [r15, r2]);
            r0 = 14;
            r4[r0] = r9;
            r0 = 15;
            r4[r0] = r5;
            r0 = 16;
            r4[r0] = r2;
            r14 = r2;
          case 781:
            r5 = r4[17];
            r2 = r13.textMuted;
            if (!(r5 === r2)) { block = 808; continue; }
            r2 = r4[18];
            if (!(r2 === r6)) { block = 808; continue; }
            r5 = r4[19];
            block = 921; continue;
          case 808:
            r2 = null;
            if (!r6) { block = 892; continue; }
            r15 = r12[8];
            r17 = r15.jsx;
            r15 = r12[7];
            r16 = r15.default;
            r15 = {style: null, numberOfLines: 1, children: null};
            r18 = r12[19];
            r19 = r18.sub;
            r18 = [];
            r18[0] = r19;
            r19 = {color: null};
            r20 = r13.textMuted;
            r19.color = r20;
            r18[1] = r19;
            r15.style = r18;
            r15.children = r6;
            r2 = Reflect.apply(r17, r1, [r16, r15]);
          case 892:
            r15 = r13.textMuted;
            r0 = 17;
            r4[r0] = r15;
            r0 = 18;
            r4[r0] = r6;
            r0 = 19;
            r4[r0] = r2;
            r5 = r2;
          case 921:
            r2 = r4[20];
            if (!(r2 === r14)) { block = 943; continue; }
            r2 = r4[21];
            if (!(r2 === r5)) { block = 943; continue; }
            r6 = r4[22];
            block = 1027; continue;
          case 943:
            r2 = r12[8];
            r16 = r2.jsxs;
            r2 = r12[3];
            r15 = r2.View;
            r2 = {style: null, children: null};
            r17 = r12[19];
            r17 = r17.rowText;
            r2.style = r17;
            r17 = [];
            r17[0] = r14;
            r17[1] = r5;
            r2.children = r17;
            r2 = Reflect.apply(r16, r1, [r15, r2]);
            r0 = 20;
            r4[r0] = r14;
            r0 = 21;
            r4[r0] = r5;
            r0 = 22;
            r4[r0] = r2;
            r6 = r2;
          case 1027:
            r5 = r4[23];
            r2 = r13.accent;
            if (!(r5 === r2)) { block = 1100; continue; }
            r5 = r4[24];
            r2 = r13.border;
            if (!(r5 === r2)) { block = 1100; continue; }
            r5 = r4[25];
            r2 = r13.innerBlockBg;
            if (!(r5 === r2)) { block = 1100; continue; }
            r2 = r4[26];
            if (!(r2 === r11)) { block = 1100; continue; }
            r2 = r4[27];
            if (!(r2 === r10)) { block = 1100; continue; }
            r2 = r4[28];
            if (!(r2 === r3)) { block = 1100; continue; }
            r5 = r4[29];
            block = 1537; continue;
          case 1100:
            if (r10) { block = 1111; continue; }
            r2 = null;
            if (!r11) { block = 1469; continue; }
          case 1111:
            r22 = r12[8];
            r16 = r22.jsxs;
            r19 = r12[3];
            r15 = r19.View;
            r14 = {style: null, children: null};
            r26 = r12[19];
            r17 = r26.tags;
            r14.style = r17;
            r20 = null;
            if (!r10) { block = 1306; continue; }
            r24 = r22.jsx;
            r21 = r19.View;
            r17 = {style: null, children: null};
            r27 = r26.sponsorTag;
            r25 = [];
            r25[0] = r27;
            r27 = {borderColor: null, backgroundColor: null};
            r28 = r13.border;
            r27.borderColor = r28;
            r28 = r13.innerBlockBg;
            r27.backgroundColor = r28;
            r25[1] = r27;
            r17.style = r25;
            r28 = r22.jsx;
            r25 = r12[7];
            r27 = r25.default;
            r25 = {style: null, children: null};
            r30 = r26.sponsorText;
            r29 = [];
            r29[0] = r30;
            r30 = {color: null};
            r31 = r13.accent;
            r30.color = r31;
            r29[1] = r30;
            r25.style = r29;
            r29 = "localAgentSetup.sponsorBadge";
            r29 = Reflect.apply(r3, r1, [r29]);
            r25.children = r29;
            r25 = Reflect.apply(r28, r1, [r27, r25]);
            r17.children = r25;
            r20 = Reflect.apply(r24, r1, [r21, r17]);
          case 1306:
            r17 = [];
            r17[0] = r20;
            r18 = null;
            if (!r11) { block = 1455; continue; }
            r21 = r22.jsx;
            r20 = r19.Pressable;
            r19 = {onPress: null, accessibilityRole: "link", accessibilityLabel: null, hitSlop: 8, style: null, children: null};
            r24 = make25407(r23);
            r19.onPress = r24;
            r25 = "localAgentSetup.signup";
            r24 = Reflect.apply(r3, r1, [r25]);
            r19.accessibilityLabel = r24;
            r23 = make25408(r23);
            r19.style = r23;
            r24 = r22.jsx;
            r22 = r12[7];
            r23 = r22.default;
            r22 = {style: null, children: null};
            r27 = r26.sponsorText;
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r28 = r13.accent;
            r27.color = r28;
            r26[1] = r27;
            r22.style = r26;
            r25 = Reflect.apply(r3, r1, [r25]);
            r22.children = r25;
            r22 = Reflect.apply(r24, r1, [r23, r22]);
            r19.children = r22;
            r18 = Reflect.apply(r21, r1, [r20, r19]);
          case 1455:
            r17[1] = r18;
            r14.children = r17;
            r2 = Reflect.apply(r16, r1, [r15, r14]);
          case 1469:
            r14 = r13.accent;
            r0 = 23;
            r4[r0] = r14;
            r14 = r13.border;
            r0 = 24;
            r4[r0] = r14;
            r13 = r13.innerBlockBg;
            r0 = 25;
            r4[r0] = r13;
            r0 = 26;
            r4[r0] = r11;
            r0 = 27;
            r4[r0] = r10;
            r0 = 28;
            r4[r0] = r3;
            r0 = 29;
            r4[r0] = r2;
            r5 = r2;
          case 1537:
            r2 = r4[30];
            if (!(r2 === r9)) { block = 1583; continue; }
            r2 = r4[31];
            if (!(r2 === r8)) { block = 1583; continue; }
            r2 = r4[32];
            if (!(r2 === r7)) { block = 1583; continue; }
            r2 = r4[33];
            if (!(r2 === r6)) { block = 1583; continue; }
            r2 = r4[34];
            if (!(r2 === r5)) { block = 1583; continue; }
            r2 = r4[35];
            block = 1698; continue;
          case 1583:
            r3 = r12[8];
            r11 = r3.jsxs;
            r3 = r12[3];
            r10 = r3.Pressable;
            r3 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r12 = r12[15];
            r3.style = r12;
            r3.onPress = r8;
            r3.accessibilityLabel = r9;
            r12 = [];
            r12[0] = r7;
            r12[1] = r6;
            r12[2] = r5;
            r3.children = r12;
            r3 = Reflect.apply(r11, r1, [r10, r3]);
            r0 = 30;
            r4[r0] = r9;
            r0 = 31;
            r4[r0] = r8;
            r0 = 32;
            r4[r0] = r7;
            r0 = 33;
            r4[r0] = r6;
            r0 = 34;
            r4[r0] = r5;
            r0 = 35;
            r4[r0] = r3;
            r2 = r3;
          case 1698:
            return r2;
        }
      }
    }, env);
  }

  // F14665 · _temp2
  function make14665(env) {
    return H.capture(function _temp2() {
      return void 0;
    }, env);
  }

  // F14666 · _temp
  function make14666(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[19];
      r4 = r1.row;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[15];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F14667 · LocalAgentProviderPage
  function make14667(env) {
    return H.capture(function LocalAgentProviderPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r21 = H.scope(env);
              r4 = arg1;
              r9 = void 0;
              r12 = void 0;
              r11 = void 0;
              r2 = r1[0];
              r23 = r2;
              r0 = r1[1];
              r22 = r0;
              r3 = r0[12];
              r3 = Reflect.apply(r2, r9, [r3]);
              r5 = r3.c;
              r3 = 69;
              r3 = Reflect.apply(r5, r9, [r3]);
              r32 = r4.onPick;
              r21[0] = r32;
              r25 = r4.onBack;
              r4 = r0[14];
              r4 = Reflect.apply(r2, r9, [r4]);
              r4 = r4.useT;
              r4 = Reflect.apply(r4, r9, []);
              r0 = r0[13];
              r0 = Reflect.apply(r2, r9, [r0]);
              r0 = r0.useTheme;
              r0 = Reflect.apply(r0, r9, []);
              r2 = r0.colors;
              r21[1] = r2;
              r0 = r1[2];
              r5 = r0.useState;
              r0 = "cn";
              r5 = Reflect.apply(r5, r9, [r0]);
              r7 = r5;
              r0 = H.begin(r7);
              r5 = r7;
              step = H.next(r0); if (step) { r6 = step.value; } else { r0 = r6 = void 0; };
              r5 = r0;
              r5 = r5 === r9;
              r31 = void 0;
              if (r5) { block = 160; continue; }
              r31 = r6;
            case 160:
              handler = -1;
              r21[2] = r31;
              r6 = void 0;
              if (r5) { block = 194; continue; }
              step = H.next(r0); if (step) { r8 = step.value; } else { r0 = r8 = void 0; };
              r7 = r0;
              r7 = r7 === r9;
              r6 = void 0;
              r5 = r7;
              if (r7) { block = 194; continue; }
              r6 = r8;
              r5 = r7;
            case 194:
              handler = -1;
              r21[3] = r6;
              if (r5) { block = 204; continue; }
              H.close(r0, false);
            case 204:
              handler = -1;
              r6 = r3[0];
              r0 = globalThis;
              r7 = H.globalValue("Symbol");
              r5 = r7.for;
              r26 = "react.memo_cache_sentinel";
              r5 = Reflect.apply(r5, r7, [r26]);
              if (r6 === r5) { block = 240; continue; }
              r16 = r3[0];
              block = 354; continue;
            case 240:
              handler = -1;
              r8 = r23;
              r7 = r22;
              r5 = r7[16];
              r5 = Reflect.apply(r8, r9, [r5]);
              r6 = r5.isFreeUser;
              r5 = {paidMode: null, channel: null, storefrontCountry: null};
              r10 = r7[17];
              r10 = Reflect.apply(r8, r9, [r10]);
              r10 = r10.isPaidMode;
              r10 = Reflect.apply(r10, r9, []);
              r5.paidMode = r10;
              r10 = r7[18];
              r10 = Reflect.apply(r8, r9, [r10]);
              r10 = r10.buildChannel;
              r10 = Reflect.apply(r10, r9, []);
              r5.channel = r10;
              r7 = r7[19];
              r7 = Reflect.apply(r8, r9, [r7]);
              r7 = r7.storefrontCountry;
              r7 = Reflect.apply(r7, r9, []);
              r5.storefrontCountry = r7;
              r5 = Reflect.apply(r6, r9, [r5]);
              r6 = 0;
              r3[r6] = r5;
              r16 = r5;
            case 354:
              handler = -1;
              r6 = r3[1];
              r7 = H.globalValue("Symbol");
              r5 = r7.for;
              r5 = Reflect.apply(r5, r7, [r26]);
              if (r6 === r5) { block = 387; continue; }
              r5 = r3[1];
              block = 528; continue;
            case 387:
              handler = -1;
              r6 = {};
              r8 = r23;
              r7 = r22;
              r7 = r7[20];
              r7 = Reflect.apply(r8, r9, [r7]);
              r7 = r7.LOCAL_AGENT_PROVIDERS;
              r10 = r7;
              r8 = H.begin(r10);
            case 416:
              handler = -1;
              r13 = r10;
              step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
              r13 = r8;
              if (r13 === r9) { block = 518; continue; }
              handler = 511;
              r13 = r1[12];
              r14 = Reflect.apply(r13, r9, [r14]);
              r12 = r14;
              r13 = null;
              if (!r14) { block = 484; continue; }
              r15 = r1[0];
              r23 = r15;
              r14 = r1[1];
              r22 = r14;
              r14 = r14[11];
              r14 = Reflect.apply(r15, r9, [r14]);
              r15 = r14.vendorLogoOf;
              r14 = r12;
              r13 = Reflect.apply(r15, r9, [r14]);
            case 484:
              handler = 511;
              r11 = r13;
              r13 = r12;
              if (!r13) { block = 509; continue; }
              r13 = r11;
              if (!r13) { block = 509; continue; }
              r14 = r12;
              r13 = r11;
              r6[r14] = r13;
            case 509:
              handler = 511;
              block = 416; continue;
            case 511:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 518:
              handler = -1;
              r7 = 1;
              r3[r7] = r6;
              r5 = r6;
            case 528:
              handler = -1;
              r21[4] = r5;
              r5 = r3[2];
              if (!(r5 === r4)) { block = 546; continue; }
              r7 = r3[3];
              block = 572; continue;
            case 546:
              handler = -1;
              r5 = "localAgentSetup.providerCn";
              r5 = Reflect.apply(r4, r9, [r5]);
              r6 = 2;
              r3[r6] = r4;
              r6 = 3;
              r3[r6] = r5;
              r7 = r5;
            case 572:
              handler = -1;
              r5 = r3[4];
              if (!(r5 === r7)) { block = 586; continue; }
              r8 = r3[5];
              block = 617; continue;
            case 586:
              handler = -1;
              r5 = {value: "cn", label: null};
              r5.label = r7;
              r6 = 4;
              r3[r6] = r7;
              r6 = 5;
              r3[r6] = r5;
              r8 = r5;
            case 617:
              handler = -1;
              r5 = r3[6];
              if (!(r5 === r4)) { block = 631; continue; }
              r10 = r3[7];
              block = 657; continue;
            case 631:
              handler = -1;
              r5 = "localAgentSetup.providerGlobal";
              r5 = Reflect.apply(r4, r9, [r5]);
              r6 = 6;
              r3[r6] = r4;
              r6 = 7;
              r3[r6] = r5;
              r10 = r5;
            case 657:
              handler = -1;
              r5 = r3[8];
              if (!(r5 === r10)) { block = 671; continue; }
              r7 = r3[9];
              block = 702; continue;
            case 671:
              handler = -1;
              r5 = {value: "global", label: null};
              r5.label = r10;
              r6 = 8;
              r3[r6] = r10;
              r6 = 9;
              r3[r6] = r5;
              r7 = r5;
            case 702:
              handler = -1;
              r5 = r3[10];
              if (!(r5 === r8)) { block = 724; continue; }
              r5 = r3[11];
              if (!(r5 === r7)) { block = 724; continue; }
              r30 = r3[12];
              block = 760; continue;
            case 724:
              handler = -1;
              r5 = [];
              r5[0] = r8;
              r5[1] = r7;
              r6 = 10;
              r3[r6] = r8;
              r6 = 11;
              r3[r6] = r7;
              r6 = 12;
              r3[r6] = r5;
              r30 = r5;
            case 760:
              handler = -1;
              r6 = r3[13];
              r5 = r2.border;
              if (!(r6 === r5)) { block = 875; continue; }
              r6 = r3[14];
              r5 = r2.cardBg;
              if (!(r6 === r5)) { block = 875; continue; }
              r5 = r3[15];
              if (!(r5 === r25)) { block = 875; continue; }
              r5 = r3[16];
              if (!(r5 === r32)) { block = 875; continue; }
              r5 = r3[17];
              if (!(r5 === r31)) { block = 875; continue; }
              r5 = r3[18];
              if (!(r5 === r4)) { block = 875; continue; }
              r5 = r3[19];
              if (!(r5 === r30)) { block = 875; continue; }
              r19 = r3[20];
              r15 = r3[21];
              r8 = r3[22];
              r14 = r3[23];
              r13 = r3[24];
              r7 = r3[25];
              r6 = r3[26];
              r5 = r3[27];
              r18 = r3[28];
              r17 = r3[29];
              r10 = r3[30];
              block = 1524; continue;
            case 875:
              handler = -1;
              r11 = r3[31];
              if (!(r11 === r31)) { block = 889; continue; }
              r20 = r3[32];
              block = 911; continue;
            case 889:
              handler = -1;
              r11 = make25409(r21);
              r12 = 31;
              r3[r12] = r31;
              r12 = 32;
              r3[r12] = r11;
              r20 = r11;
            case 911:
              handler = -1;
              r12 = r1[0];
              r23 = r12;
              r11 = r1[1];
              r22 = r11;
              r11 = r11[20];
              r11 = Reflect.apply(r12, r9, [r11]);
              r12 = r11.LOCAL_AGENT_PROVIDERS;
              r11 = r12.filter;
              r33 = Reflect.apply(r11, r12, [r20]);
              r11 = r1[4];
              r12 = r11.default;
              r11 = r3[33];
              if (!(r11 === r4)) { block = 973; continue; }
              r24 = r3[34];
              block = 999; continue;
            case 973:
              handler = -1;
              r11 = "localAgentSetup.pickProvider";
              r11 = Reflect.apply(r4, r9, [r11]);
              r20 = 33;
              r3[r20] = r4;
              r20 = 34;
              r3[r20] = r11;
              r24 = r11;
            case 999:
              handler = -1;
              r11 = r3[35];
              r20 = H.globalValue("Symbol");
              r0 = r20.for;
              r0 = Reflect.apply(r0, r20, [r26]);
              if (r11 === r0) { block = 1029; continue; }
              r34 = r3[35];
              block = 1044; continue;
            case 1029:
              handler = -1;
              r0 = make25410(r21);
              r11 = 35;
              r3[r11] = r0;
              r34 = r0;
            case 1044:
              handler = -1;
              r0 = r3[36];
              if (!(r0 === r31)) { block = 1066; continue; }
              r0 = r3[37];
              if (!(r0 === r30)) { block = 1066; continue; }
              r26 = r3[38];
              block = 1180; continue;
            case 1066:
              handler = -1;
              r27 = r1[8];
              r20 = r27.jsx;
              r0 = r1[3];
              r11 = r0.View;
              r0 = {style: null, children: null};
              r28 = r1[19];
              r28 = r28.tabRow;
              r0.style = r28;
              r29 = r27.jsx;
              r27 = r1[5];
              r28 = r27.default;
              r27 = {items: null, value: null, onChange: null};
              r27.items = r30;
              r27.value = r31;
              r27.onChange = r34;
              r27 = Reflect.apply(r29, r9, [r28, r27]);
              r0.children = r27;
              r0 = Reflect.apply(r20, r9, [r11, r0]);
              r11 = 36;
              r3[r11] = r31;
              r11 = 37;
              r3[r11] = r30;
              r11 = 38;
              r3[r11] = r0;
              r26 = r0;
            case 1180:
              handler = -1;
              r0 = r1[3];
              r11 = r0.ScrollView;
              r28 = r1[19];
              r29 = r28.flex;
              r20 = r28.container;
              r0 = r0.View;
              r34 = r3[39];
              r27 = r2.cardBg;
              if (!(r34 === r27)) { block = 1229; continue; }
              r27 = r3[40];
              block = 1283; continue;
            case 1229:
              handler = -1;
              r34 = r28.card;
              r28 = [];
              r28[0] = r34;
              r34 = {backgroundColor: null};
              r35 = r2.cardBg;
              r34.backgroundColor = r35;
              r28[1] = r34;
              r35 = r2.cardBg;
              r34 = 39;
              r3[r34] = r35;
              r34 = 40;
              r3[r34] = r28;
              r27 = r28;
            case 1283:
              handler = -1;
              r34 = r3[41];
              r28 = r2.border;
              if (!(r34 === r28)) { block = 1310; continue; }
              r28 = r3[42];
              if (!(r28 === r32)) { block = 1310; continue; }
              r28 = r3[43];
              block = 1344; continue;
            case 1310:
              handler = -1;
              r21 = make25411(r21);
              r35 = r2.border;
              r34 = 41;
              r3[r34] = r35;
              r34 = 42;
              r3[r34] = r32;
              r34 = 43;
              r3[r34] = r21;
              r28 = r21;
            case 1344:
              handler = -1;
              r21 = r33.map;
              r28 = Reflect.apply(r21, r33, [r28]);
              r33 = r2.border;
              r21 = 13;
              r3[r21] = r33;
              r33 = r2.cardBg;
              r21 = 14;
              r3[r21] = r33;
              r21 = 15;
              r3[r21] = r25;
              r21 = 16;
              r3[r21] = r32;
              r21 = 17;
              r3[r21] = r31;
              r21 = 18;
              r3[r21] = r4;
              r21 = 19;
              r3[r21] = r30;
              r21 = 20;
              r3[r21] = r0;
              r21 = 21;
              r3[r21] = r11;
              r21 = 22;
              r3[r21] = r12;
              r21 = 23;
              r3[r21] = r20;
              r30 = 24;
              r21 = false;
              r3[r30] = r21;
              r30 = 25;
              r3[r30] = r24;
              r30 = 26;
              r3[r30] = r25;
              r30 = 27;
              r3[r30] = r26;
              r30 = 28;
              r3[r30] = r27;
              r30 = 29;
              r3[r30] = r28;
              r30 = 30;
              r3[r30] = r29;
              r10 = r29;
              r17 = r28;
              r18 = r27;
              r5 = r26;
              r6 = r25;
              r7 = r24;
              r13 = false;
              r14 = r20;
              r8 = r12;
              r15 = r11;
              r19 = r0;
            case 1524:
              handler = -1;
              r0 = r3[44];
              if (!(r0 === r19)) { block = 1554; continue; }
              r0 = r3[45];
              if (!(r0 === r18)) { block = 1554; continue; }
              r0 = r3[46];
              if (!(r0 === r17)) { block = 1554; continue; }
              r12 = r3[47];
              block = 1614; continue;
            case 1554:
              handler = -1;
              r0 = r1[8];
              r11 = r0.jsx;
              r0 = {style: null, children: null};
              r0.style = r18;
              r0.children = r17;
              r0 = Reflect.apply(r11, r9, [r19, r0]);
              r11 = 44;
              r3[r11] = r19;
              r11 = 45;
              r3[r11] = r18;
              r11 = 46;
              r3[r11] = r17;
              r11 = 47;
              r3[r11] = r0;
              r12 = r0;
            case 1614:
              handler = -1;
              r11 = r3[48];
              r0 = r2.accent;
              if (!(r11 === r0)) { block = 1710; continue; }
              r11 = r3[49];
              r0 = r2.border;
              if (!(r11 === r0)) { block = 1710; continue; }
              r11 = r3[50];
              r0 = r2.cardBg;
              if (!(r11 === r0)) { block = 1710; continue; }
              r11 = r3[51];
              r0 = r2.innerBlockBg;
              if (!(r11 === r0)) { block = 1710; continue; }
              r11 = r3[52];
              r0 = r2.text;
              if (!(r11 === r0)) { block = 1710; continue; }
              r11 = r3[53];
              r0 = r2.textMuted;
              if (!(r11 === r0)) { block = 1710; continue; }
              r0 = r3[54];
              if (!(r0 === r4)) { block = 1710; continue; }
              r11 = r3[55];
              block = 2327; continue;
            case 1710:
              handler = -1;
              r0 = null;
              if (!r16) { block = 2237; continue; }
              r25 = r1[8];
              r18 = r25.jsx;
              r26 = r1[3];
              r17 = r26.View;
              r16 = {style: null, children: null};
              r32 = r1[19];
              r20 = r32.card;
              r19 = [];
              r19[0] = r20;
              r20 = r32.promoCard;
              r19[1] = r20;
              r20 = {backgroundColor: null};
              r21 = r2.cardBg;
              r20.backgroundColor = r21;
              r19[2] = r20;
              r16.style = r19;
              r21 = r25.jsxs;
              r20 = r26.Pressable;
              r19 = {style: null, onPress: null, accessibilityRole: "link", accessibilityLabel: null, children: null};
              r24 = r1[18];
              r19.style = r24;
              r24 = r1[16];
              r19.onPress = r24;
              r35 = "localAgentSetup.priceCheck";
              r24 = Reflect.apply(r4, r9, [r35]);
              r19.accessibilityLabel = r24;
              r28 = r25.jsx;
              r24 = r1[0];
              r23 = r24;
              r23 = r1[1];
              r22 = r23;
              r22 = r23[21];
              r22 = Reflect.apply(r24, r9, [r22]);
              r27 = r22.IconGlobeOutline18;
              r22 = {size: 18, color: null};
              r29 = r2.accent;
              r22.color = r29;
              r27 = Reflect.apply(r28, r9, [r27, r22]);
              r22 = [];
              r22[0] = r27;
              r30 = r25.jsx;
              r28 = r26.View;
              r27 = {style: null, children: null};
              r29 = r32.rowText;
              r27.style = r29;
              r34 = r25.jsx;
              r29 = r1[7];
              r33 = r29.default;
              r31 = {style: null, children: null};
              r37 = r32.name;
              r36 = [];
              r36[0] = r37;
              r37 = {color: null};
              r38 = r2.text;
              r37.color = r38;
              r36[1] = r37;
              r31.style = r36;
              r35 = Reflect.apply(r4, r9, [r35]);
              r31.children = r35;
              r31 = Reflect.apply(r34, r9, [r33, r31]);
              r27.children = r31;
              r27 = Reflect.apply(r30, r9, [r28, r27]);
              r22[1] = r27;
              r28 = r25.jsx;
              r27 = r26.View;
              r26 = {style: null, children: null};
              r31 = r32.sponsorTag;
              r30 = [];
              r30[0] = r31;
              r31 = {borderColor: null, backgroundColor: null};
              r33 = r2.border;
              r31.borderColor = r33;
              r33 = r2.innerBlockBg;
              r31.backgroundColor = r33;
              r30[1] = r31;
              r26.style = r30;
              r31 = r25.jsx;
              r30 = r29.default;
              r29 = {style: null, children: null};
              r33 = r32.sponsorText;
              r32 = [];
              r32[0] = r33;
              r33 = {color: null};
              r34 = r2.accent;
              r33.color = r34;
              r32[1] = r33;
              r29.style = r32;
              r32 = "localAgentSetup.partnerBadge";
              r32 = Reflect.apply(r4, r9, [r32]);
              r29.children = r32;
              r29 = Reflect.apply(r31, r9, [r30, r29]);
              r26.children = r29;
              r26 = Reflect.apply(r28, r9, [r27, r26]);
              r22[2] = r26;
              r25 = r25.jsx;
              r23 = r23[21];
              r23 = Reflect.apply(r24, r9, [r23]);
              r24 = r23.IconChevronRightOutline14;
              r23 = {size: 14, color: null};
              r26 = r2.textMuted;
              r23.color = r26;
              r23 = Reflect.apply(r25, r9, [r24, r23]);
              r22[3] = r23;
              r19.children = r22;
              r19 = Reflect.apply(r21, r9, [r20, r19]);
              r16.children = r19;
              r0 = Reflect.apply(r18, r9, [r17, r16]);
            case 2237:
              handler = -1;
              r17 = r2.accent;
              r16 = 48;
              r3[r16] = r17;
              r17 = r2.border;
              r16 = 49;
              r3[r16] = r17;
              r17 = r2.cardBg;
              r16 = 50;
              r3[r16] = r17;
              r17 = r2.innerBlockBg;
              r16 = 51;
              r3[r16] = r17;
              r17 = r2.text;
              r16 = 52;
              r3[r16] = r17;
              r16 = r2.textMuted;
              r2 = 53;
              r3[r2] = r16;
              r2 = 54;
              r3[r2] = r4;
              r2 = 55;
              r3[r2] = r0;
              r11 = r0;
            case 2327:
              handler = -1;
              r0 = r3[56];
              if (!(r0 === r15)) { block = 2381; continue; }
              r0 = r3[57];
              if (!(r0 === r14)) { block = 2381; continue; }
              r0 = r3[58];
              if (!(r0 === r13)) { block = 2381; continue; }
              r0 = r3[59];
              if (!(r0 === r12)) { block = 2381; continue; }
              r0 = r3[60];
              if (!(r0 === r11)) { block = 2381; continue; }
              r0 = r3[61];
              if (!(r0 === r10)) { block = 2381; continue; }
              r4 = r3[62];
              block = 2486; continue;
            case 2381:
              handler = -1;
              r0 = r1[8];
              r2 = r0.jsxs;
              r0 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: null, children: null};
              r0.style = r10;
              r0.contentContainerStyle = r14;
              r0.showsVerticalScrollIndicator = r13;
              r16 = [];
              r16[0] = r12;
              r16[1] = r11;
              r0.children = r16;
              r0 = Reflect.apply(r2, r9, [r15, r0]);
              r2 = 56;
              r3[r2] = r15;
              r2 = 57;
              r3[r2] = r14;
              r2 = 58;
              r3[r2] = r13;
              r2 = 59;
              r3[r2] = r12;
              r2 = 60;
              r3[r2] = r11;
              r2 = 61;
              r3[r2] = r10;
              r2 = 62;
              r3[r2] = r0;
              r4 = r0;
            case 2486:
              handler = -1;
              r0 = r3[63];
              if (!(r0 === r8)) { block = 2532; continue; }
              r0 = r3[64];
              if (!(r0 === r7)) { block = 2532; continue; }
              r0 = r3[65];
              if (!(r0 === r6)) { block = 2532; continue; }
              r0 = r3[66];
              if (!(r0 === r5)) { block = 2532; continue; }
              r0 = r3[67];
              if (!(r0 === r4)) { block = 2532; continue; }
              r0 = r3[68];
              block = 2626; continue;
            case 2532:
              handler = -1;
              r1 = r1[8];
              r2 = r1.jsxs;
              r1 = {title: null, onBack: null, children: null};
              r1.title = r7;
              r1.onBack = r6;
              r10 = [];
              r10[0] = r5;
              r10[1] = r4;
              r1.children = r10;
              r1 = Reflect.apply(r2, r9, [r8, r1]);
              r2 = 63;
              r3[r2] = r8;
              r2 = 64;
              r3[r2] = r7;
              r2 = 65;
              r3[r2] = r6;
              r2 = 66;
              r3[r2] = r5;
              r2 = 67;
              r3[r2] = r4;
              r2 = 68;
              r3[r2] = r1;
              r0 = r1;
            case 2626:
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

  // F14668 · _temp5
  function make14668(env) {
    return H.capture(function _temp5() {
      const value = env[3];
      const get_Linking = value.Linking;
      const get_openURL = get_Linking.openURL;
      const value2 = env[10];
      const value3 = Reflect.apply(get_openURL, get_Linking, [value2]);
      const get_catch = value3.catch;
      const value4 = env[17];
      Reflect.apply(get_catch, value3, [value4]);
      return void 0;
    }, env);
  }

  // F14669 · _temp4
  function make14669(env) {
    return H.capture(function _temp4() {
      return void 0;
    }, env);
  }

  // F14670 · _temp3
  function make14670(env) {
    return H.capture(function _temp3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[19];
      r4 = r1.row;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[15];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25406 · t2
  function make25406(env) {
    return H.capture(function t2() {
      const value = env[1];
      const value2 = env[0];
      const get_id = value2.id;
      const value3 = env[4];
      const get_baseUrl = value3.baseUrl;
      const get_protocol = value3.protocol;
      return value(get_id, get_baseUrl, get_protocol);
    }, env);
  }

  // F25407 · onPress
  function make25407(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[3];
      const get_Linking = value.Linking;
      const get_openURL = get_Linking.openURL;
      const value2 = env[2];
      const value3 = Reflect.apply(get_openURL, get_Linking, [value2]);
      const get_catch = value3.catch;
      const value4 = get_p[14];
      Reflect.apply(get_catch, value3, [value4]);
      return void 0;
    }, env);
  }

  // F25408 · style
  function make25408(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r2 = r1.pressed;
      r3 = env.p;
      r1 = r3[19];
      r4 = r1.sponsorTag;
      r1 = [];
      r1[0] = r4;
      r4 = {borderColor: null, backgroundColor: null};
      r5 = env;
      r5 = r5[3];
      r6 = r5.border;
      r4.borderColor = r6;
      r5 = r5.innerBlockBg;
      r4.backgroundColor = r5;
      r1[1] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[15];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F25409 · _t
  function make25409(env) {
    return H.capture(function _t(arg1) {
      const get_region = arg1.region;
      const value = env[2];
      return get_region === value;
    }, env);
  }

  // F25410 · _t2
  function make25410(env) {
    return H.capture(function _t2(arg1) {
      const value = env[3];
      return value(arg1);
    }, env);
  }

  // F25411 · _t3
  function make25411(env) {
    return H.capture(function _t3(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r12 = env;
      r11 = env.p;
      r8 = r11[8];
      r6 = r8.jsxs;
      r3 = r11[2];
      r3 = r3.default;
      r5 = r3.Fragment;
      r0 = 0;
      r3 = arg2;
      r1 = r3 > r0;
      r9 = null;
      if (r1) {
        r7 = r8.jsx;
        r3 = r11[3];
        r4 = r3.View;
        r3 = {style: null};
        r10 = r11[19];
        r13 = r10.separator;
        r10 = [];
        r10[0] = r13;
        r13 = {backgroundColor: null};
        r14 = r12[1];
        r14 = r14.border;
        r13.backgroundColor = r14;
        r10[1] = r13;
        r3.style = r10;
        r1 = void 0;
        r9 = Reflect.apply(r7, r1, [r4, r3]);
      }
      r3 = arg1;
      r4 = {children: null};
      r7 = [];
      r7[0] = r9;
      r10 = r8.jsx;
      r9 = r11[13];
      r8 = {provider: null, onPick: null, vendorLogos: null, sponsor: null, signupUrl: null};
      r8.provider = r3;
      r13 = r12[0];
      r8.onPick = r13;
      r12 = r12[4];
      r8.vendorLogos = r12;
      r13 = r11[9];
      r12 = r3.id;
      r12 = r13[r12];
      r1 = void 0;
      r2 = r12 !== r1;
      r8.sponsor = r2;
      r12 = r11[11];
      r11 = r3.id;
      r11 = r12[r11];
      r8.signupUrl = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[1] = r8;
      r4.children = r7;
      r3 = r3.id;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  return make2091(void 0);
};
