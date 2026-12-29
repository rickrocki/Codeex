// Metro 1883 · AppExtensionCard
module.exports = function(H) {
  // F1884
  function make1884(env) {
    return H.capture(function module1883(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make13244(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13243(scope);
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
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {card: null, cardTop: null, icon: null, iconFallback: null, iconText: null, titleBlock: null, title: null, meta: null, desc: null, shotRow: null, shot: null, action: null, actionText: null, hint: null, previewBackdrop: null, previewImage: null};
      const value14 = {borderRadius: 14, borderCurve: "continuous", borderWidth: null, padding: 14, gap: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value14.borderWidth = get_hairlineWidth;
      value13.card = value14;
      const value15 = {flexDirection: "row", alignItems: "center", gap: 12};
      value13.cardTop = value15;
      const value16 = {width: 40, height: 40, borderRadius: 10, borderCurve: "continuous"};
      value13.icon = value16;
      const value17 = {alignItems: "center", justifyContent: "center"};
      value13.iconFallback = value17;
      const value18 = {fontSize: 16, fontWeight: "600"};
      value13.iconText = value18;
      const value19 = {flex: 1, minWidth: 0, gap: 2};
      value13.titleBlock = value19;
      const value20 = {fontSize: 15, fontWeight: "600"};
      value13.title = value20;
      const value21 = {fontSize: 11, lineHeight: 15};
      value13.meta = value21;
      const value22 = {fontSize: 12.5, lineHeight: 18};
      value13.desc = value22;
      const value23 = {flexDirection: "row", gap: 8};
      value13.shotRow = value23;
      const value24 = {width: 150, height: 96, borderRadius: 10, borderCurve: "continuous"};
      value13.shot = value24;
      const value25 = {flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 999, borderWidth: 1, maxWidth: 120};
      value13.action = value25;
      const value26 = {fontSize: 13, fontWeight: "500", flexShrink: 1};
      value13.actionText = value26;
      const value27 = {fontSize: 13};
      value13.hint = value27;
      const value28 = {flex: 1, alignItems: "center", justifyContent: "center"};
      value13.previewBackdrop = value28;
      const value29 = {width: "100%", height: "100%"};
      value13.previewImage = value29;
      const value30 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[8] = value30;
      return void 0;
    }, env);
  }

  // F13243 · AppExtensionCard
  function make13243(env) {
    return H.capture(function AppExtensionCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r18 = H.scope(env);
            r6 = arg1;
            r22 = r7[0];
            r20 = r7[1];
            r8 = r20[6];
            r2 = void 0;
            r8 = Reflect.apply(r22, r2, [r8]);
            r8 = r8.c;
            r0 = 92;
            r8 = Reflect.apply(r8, r2, [r0]);
            r12 = r6.item;
            r18[0] = r12;
            r28 = r6.actionLabel;
            r16 = r6.canInstall;
            r18[1] = r16;
            r27 = r6.onInstall;
            r11 = r6.progress;
            r10 = r6.error;
            r19 = r6.onAllowBuilds;
            r23 = r6.allowBuildsLabel;
            r6 = r20[7];
            r6 = Reflect.apply(r22, r2, [r6]);
            r6 = r6.useT;
            r14 = Reflect.apply(r6, r2, []);
            r6 = r20[8];
            r6 = Reflect.apply(r22, r2, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r2, []);
            r21 = r6.colors;
            r18[2] = r21;
            r6 = r7[2];
            r13 = r6.default;
            r9 = r13.useState;
            r4 = false;
            r13 = Reflect.apply(r9, r13, [r4]);
            r17 = r13;
            r9 = H.begin(r17);
            r13 = r17;
            step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
            r13 = r9;
            r3 = r13 === r2;
            r13 = void 0;
            if (r3) { block = 189; continue; }
            r13 = r15;
          case 189:
            r15 = void 0;
            if (r3) { block = 219; continue; }
            step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
            r24 = r9;
            r5 = r24 === r2;
            r15 = void 0;
            r3 = r5;
            if (r5) { block = 219; continue; }
            r15 = r17;
            r3 = r5;
          case 219:
            r18[3] = r15;
            if (r3) { block = 229; continue; }
            H.close(r9, false);
          case 229:
            r15 = r6.default;
            r9 = r15.useState;
            r15 = Reflect.apply(r9, r15, [r4]);
            r17 = r15;
            r9 = H.begin(r17);
            r15 = r17;
            step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
            r24 = r9;
            r4 = r24 === r2;
            r24 = void 0;
            if (r4) { block = 272; continue; }
            r24 = r15;
          case 272:
            r15 = void 0;
            if (r4) { block = 302; continue; }
            step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
            r25 = r9;
            r3 = r25 === r2;
            r15 = void 0;
            r4 = r3;
            if (r3) { block = 302; continue; }
            r15 = r17;
            r4 = r3;
          case 302:
            r18[4] = r15;
            if (r4) { block = 312; continue; }
            H.close(r9, false);
          case 312:
            r9 = r6.default;
            r6 = r9.useState;
            r4 = null;
            r6 = Reflect.apply(r6, r9, [r4]);
            r17 = r6;
            r9 = H.begin(r17);
            r6 = r17;
            step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
            r6 = r9;
            r3 = r6 === r2;
            r6 = void 0;
            if (r3) { block = 357; continue; }
            r6 = r15;
          case 357:
            r15 = void 0;
            if (r3) { block = 387; continue; }
            step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
            r25 = r9;
            r5 = r25 === r2;
            r15 = void 0;
            r3 = r5;
            if (r5) { block = 387; continue; }
            r15 = r17;
            r3 = r5;
          case 387:
            r18[5] = r15;
            if (r3) { block = 397; continue; }
            H.close(r9, false);
          case 397:
            r15 = r8[0];
            r9 = r21.border;
            if (!(r15 === r9)) { block = 429; continue; }
            r15 = r8[1];
            r9 = r21.cardBg;
            if (!(r15 === r9)) { block = 429; continue; }
            r17 = r8[2];
            block = 507; continue;
          case 429:
            r9 = r7[8];
            r15 = r9.card;
            r9 = [];
            r9[0] = r15;
            r15 = {backgroundColor: null, borderColor: null};
            r25 = r21.cardBg;
            r15.backgroundColor = r25;
            r25 = r21.border;
            r15.borderColor = r25;
            r9[1] = r15;
            r15 = r21.border;
            r0 = 0;
            r8[r0] = r15;
            r15 = r21.cardBg;
            r0 = 1;
            r8[r0] = r15;
            r0 = 2;
            r8[r0] = r9;
            r17 = r9;
          case 507:
            r15 = r8[3];
            r9 = r21.surface;
            if (!(r15 === r9)) { block = 576; continue; }
            r15 = r8[4];
            r9 = r21.textMuted;
            if (!(r15 === r9)) { block = 576; continue; }
            r9 = r8[5];
            if (!(r9 === r24)) { block = 576; continue; }
            r15 = r8[6];
            r9 = r12.icon;
            if (!(r15 === r9)) { block = 576; continue; }
            r15 = r8[7];
            r9 = r12.name;
            if (!(r15 === r9)) { block = 576; continue; }
            r15 = r8[8];
            block = 914; continue;
          case 576:
            r9 = r12.icon;
            if (!r9) { block = 667; continue; }
            if (r24) { block = 667; continue; }
            r9 = r7[6];
            r26 = r9.jsx;
            r9 = r7[4];
            r25 = r9.default;
            r9 = {source: null, style: null, resizeMode: "cover", onError: null};
            r29 = {uri: null};
            r30 = r12.icon;
            r29.uri = r30;
            r9.source = r29;
            r29 = r7[8];
            r29 = r29.icon;
            r9.style = r29;
            r29 = make24298(r18);
            r9.onError = r29;
            r9 = Reflect.apply(r26, r2, [r25, r9]);
            block = 849; continue;
          case 667:
            r30 = r7[6];
            r29 = r30.jsx;
            r25 = r7[3];
            r26 = r25.View;
            r25 = {style: null, children: null};
            r33 = r7[8];
            r32 = r33.icon;
            r31 = [];
            r31[0] = r32;
            r32 = r33.iconFallback;
            r31[1] = r32;
            r32 = {backgroundColor: null};
            r34 = r21.surface;
            r32.backgroundColor = r34;
            r31[2] = r32;
            r25.style = r31;
            r32 = r30.jsx;
            r30 = r7[5];
            r31 = r30.default;
            r30 = {style: null, children: null};
            r34 = r33.iconText;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r35 = r21.textMuted;
            r34.color = r35;
            r33[1] = r34;
            r30.style = r33;
            r34 = r12.name;
            r33 = r34.slice;
            r1 = 1;
            r0 = 0;
            r34 = Reflect.apply(r33, r34, [r0, r1]);
            r33 = r34.toUpperCase;
            r33 = Reflect.apply(r33, r34, []);
            r30.children = r33;
            r30 = Reflect.apply(r32, r2, [r31, r30]);
            r25.children = r30;
            r9 = Reflect.apply(r29, r2, [r26, r25]);
          case 849:
            r25 = r21.surface;
            r0 = 3;
            r8[r0] = r25;
            r25 = r21.textMuted;
            r0 = 4;
            r8[r0] = r25;
            r0 = 5;
            r8[r0] = r24;
            r24 = r12.icon;
            r0 = 6;
            r8[r0] = r24;
            r24 = r12.name;
            r0 = 7;
            r8[r0] = r24;
            r0 = 8;
            r8[r0] = r9;
            r15 = r9;
          case 914:
            r24 = r8[9];
            r9 = r21.text;
            if (!(r24 === r9)) { block = 933; continue; }
            r25 = r8[10];
            block = 991; continue;
          case 933:
            r9 = r7[8];
            r24 = r9.title;
            r9 = [];
            r9[0] = r24;
            r24 = {color: null};
            r26 = r21.text;
            r24.color = r26;
            r9[1] = r24;
            r24 = r21.text;
            r0 = 9;
            r8[r0] = r24;
            r0 = 10;
            r8[r0] = r9;
            r25 = r9;
          case 991:
            r24 = r8[11];
            r9 = r12.name;
            if (!(r24 === r9)) { block = 1018; continue; }
            r9 = r8[12];
            if (!(r9 === r25)) { block = 1018; continue; }
            r24 = r8[13];
            block = 1094; continue;
          case 1018:
            r9 = r7[6];
            r29 = r9.jsx;
            r9 = r7[5];
            r26 = r9.default;
            r9 = {style: null, numberOfLines: 1, children: null};
            r9.style = r25;
            r30 = r12.name;
            r9.children = r30;
            r9 = Reflect.apply(r29, r2, [r26, r9]);
            r26 = r12.name;
            r0 = 11;
            r8[r0] = r26;
            r0 = 12;
            r8[r0] = r25;
            r0 = 13;
            r8[r0] = r9;
            r24 = r9;
          case 1094:
            r25 = r8[14];
            r9 = r21.textMuted;
            if (!(r25 === r9)) { block = 1113; continue; }
            r29 = r8[15];
            block = 1172; continue;
          case 1113:
            r9 = r7[8];
            r25 = r9.meta;
            r9 = [];
            r9[0] = r25;
            r25 = {color: null};
            r26 = r21.textMuted;
            r25.color = r26;
            r9[1] = r25;
            r25 = r21.textMuted;
            r0 = 14;
            r8[r0] = r25;
            r0 = 15;
            r8[r0] = r9;
            r29 = r9;
          case 1172:
            r25 = r8[16];
            r9 = r12.author;
            if (!(r25 === r9)) { block = 1200; continue; }
            r9 = r8[17];
            if (!(r9 === r14)) { block = 1200; continue; }
            r30 = r8[18];
            block = 1269; continue;
          case 1200:
            r25 = r12.author;
            r9 = "";
            if (!r25) { block = 1239; continue; }
            r26 = {name: null};
            r25 = r12.author;
            r26.name = r25;
            r25 = "extensionMarket.author";
            r9 = Reflect.apply(r14, r2, [r25, r26]);
          case 1239:
            r25 = r12.author;
            r0 = 16;
            r8[r0] = r25;
            r0 = 17;
            r8[r0] = r14;
            r0 = 18;
            r8[r0] = r9;
            r30 = r9;
          case 1269:
            r25 = r8[19];
            r9 = r12.version;
            if (!(r25 === r9)) { block = 1296; continue; }
            r9 = r8[20];
            if (!(r9 === r14)) { block = 1296; continue; }
            r25 = r8[21];
            block = 1362; continue;
          case 1296:
            r26 = r12.version;
            r9 = "";
            if (!r26) { block = 1333; continue; }
            r31 = {version: null};
            r26 = r12.version;
            r31.version = r26;
            r26 = "extensionMarket.version";
            r9 = Reflect.apply(r14, r2, [r26, r31]);
          case 1333:
            r26 = r12.version;
            r0 = 19;
            r8[r0] = r26;
            r0 = 20;
            r8[r0] = r14;
            r0 = 21;
            r8[r0] = r9;
            r25 = r9;
          case 1362:
            r26 = r8[22];
            r9 = r12.downloads;
            if (!(r26 === r9)) { block = 1398; continue; }
            r9 = r8[23];
            if (!(r9 === r30)) { block = 1398; continue; }
            r9 = r8[24];
            if (!(r9 === r25)) { block = 1398; continue; }
            r26 = r8[25];
            block = 1475; continue;
          case 1398:
            r32 = [];
            r32[0] = r30;
            r32[1] = r25;
            r9 = r12.downloads;
            r32[2] = r9;
            r31 = r32.filter;
            r9 = globalThis;
            r9 = H.globalValue("Boolean");
            r9 = Reflect.apply(r31, r32, [r9]);
            r31 = r12.downloads;
            r0 = 22;
            r8[r0] = r31;
            r0 = 23;
            r8[r0] = r30;
            r0 = 24;
            r8[r0] = r25;
            r0 = 25;
            r8[r0] = r9;
            r26 = r9;
          case 1475:
            r25 = r26.join;
            r9 = " · ";
            r25 = Reflect.apply(r25, r26, [r9]);
            r9 = r8[26];
            if (!(r9 === r29)) { block = 1511; continue; }
            r9 = r8[27];
            if (!(r9 === r25)) { block = 1511; continue; }
            r26 = r8[28];
            block = 1577; continue;
          case 1511:
            r9 = r7[6];
            r31 = r9.jsx;
            r9 = r7[5];
            r30 = r9.default;
            r9 = {style: null, numberOfLines: 1, children: null};
            r9.style = r29;
            r9.children = r25;
            r9 = Reflect.apply(r31, r2, [r30, r9]);
            r0 = 26;
            r8[r0] = r29;
            r0 = 27;
            r8[r0] = r25;
            r0 = 28;
            r8[r0] = r9;
            r26 = r9;
          case 1577:
            r9 = r8[29];
            if (!(r9 === r26)) { block = 1599; continue; }
            r9 = r8[30];
            if (!(r9 === r24)) { block = 1599; continue; }
            r25 = r8[31];
            block = 1683; continue;
          case 1599:
            r9 = r7[6];
            r30 = r9.jsxs;
            r9 = r7[3];
            r29 = r9.View;
            r9 = {style: null, children: null};
            r31 = r7[8];
            r31 = r31.titleBlock;
            r9.style = r31;
            r31 = [];
            r31[0] = r24;
            r31[1] = r26;
            r9.children = r31;
            r9 = Reflect.apply(r30, r2, [r29, r9]);
            r0 = 29;
            r8[r0] = r26;
            r0 = 30;
            r8[r0] = r24;
            r0 = 31;
            r8[r0] = r9;
            r25 = r9;
          case 1683:
            r3 = !r16;
            r9 = r8[32];
            if (!(r9 === r16)) { block = 1726; continue; }
            r24 = r8[33];
            r9 = r21.border;
            if (!(r24 === r9)) { block = 1726; continue; }
            r24 = r8[34];
            r9 = r21.surface;
            if (!(r24 === r9)) { block = 1726; continue; }
            r26 = r8[35];
            block = 1772; continue;
          case 1726:
            r9 = make24299(r18);
            r0 = 32;
            r8[r0] = r16;
            r16 = r21.border;
            r0 = 33;
            r8[r0] = r16;
            r16 = r21.surface;
            r0 = 34;
            r8[r0] = r16;
            r0 = 35;
            r8[r0] = r9;
            r26 = r9;
          case 1772:
            r16 = r8[36];
            r9 = r21.accent;
            if (!(r16 === r9)) { block = 1791; continue; }
            r24 = r8[37];
            block = 1850; continue;
          case 1791:
            r9 = r7[8];
            r16 = r9.actionText;
            r9 = [];
            r9[0] = r16;
            r16 = {color: null};
            r29 = r21.accent;
            r16.color = r29;
            r9[1] = r16;
            r16 = r21.accent;
            r0 = 36;
            r8[r0] = r16;
            r0 = 37;
            r8[r0] = r9;
            r24 = r9;
          case 1850:
            r9 = r8[38];
            if (!(r9 === r28)) { block = 1872; continue; }
            r9 = r8[39];
            if (!(r9 === r24)) { block = 1872; continue; }
            r16 = r8[40];
            block = 1938; continue;
          case 1872:
            r9 = r7[6];
            r30 = r9.jsx;
            r9 = r7[5];
            r29 = r9.default;
            r9 = {style: null, numberOfLines: 1, children: null};
            r9.style = r24;
            r9.children = r28;
            r9 = Reflect.apply(r30, r2, [r29, r9]);
            r0 = 38;
            r8[r0] = r28;
            r0 = 39;
            r8[r0] = r24;
            r0 = 40;
            r8[r0] = r9;
            r16 = r9;
          case 1938:
            r9 = r8[41];
            if (!(r9 === r28)) { block = 1984; continue; }
            r9 = r8[42];
            if (!(r9 === r27)) { block = 1984; continue; }
            r9 = r8[43];
            if (!(r9 === r3)) { block = 1984; continue; }
            r9 = r8[44];
            if (!(r9 === r26)) { block = 1984; continue; }
            r9 = r8[45];
            if (!(r9 === r16)) { block = 1984; continue; }
            r24 = r8[46];
            block = 2083; continue;
          case 1984:
            r9 = r7[6];
            r30 = r9.jsx;
            r9 = r7[3];
            r29 = r9.Pressable;
            r9 = {disabled: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, style: null, children: null};
            r9.disabled = r3;
            r9.accessibilityLabel = r28;
            r9.onPress = r27;
            r9.style = r26;
            r9.children = r16;
            r9 = Reflect.apply(r30, r2, [r29, r9]);
            r0 = 41;
            r8[r0] = r28;
            r0 = 42;
            r8[r0] = r27;
            r0 = 43;
            r8[r0] = r3;
            r0 = 44;
            r8[r0] = r26;
            r0 = 45;
            r8[r0] = r16;
            r0 = 46;
            r8[r0] = r9;
            r24 = r9;
          case 2083:
            r9 = r8[47];
            if (!(r9 === r25)) { block = 2113; continue; }
            r9 = r8[48];
            if (!(r9 === r24)) { block = 2113; continue; }
            r9 = r8[49];
            if (!(r9 === r15)) { block = 2113; continue; }
            r16 = r8[50];
            block = 2208; continue;
          case 2113:
            r9 = r7[6];
            r27 = r9.jsxs;
            r9 = r7[3];
            r26 = r9.View;
            r9 = {style: null, children: null};
            r28 = r7[8];
            r28 = r28.cardTop;
            r9.style = r28;
            r28 = [];
            r28[0] = r15;
            r28[1] = r25;
            r28[2] = r24;
            r9.children = r28;
            r9 = Reflect.apply(r27, r2, [r26, r9]);
            r0 = 47;
            r8[r0] = r25;
            r0 = 48;
            r8[r0] = r24;
            r0 = 49;
            r8[r0] = r15;
            r0 = 50;
            r8[r0] = r9;
            r16 = r9;
          case 2208:
            r15 = r8[51];
            r9 = r21.accent;
            if (!(r15 === r9)) { block = 2252; continue; }
            r15 = r8[52];
            r9 = r12.publicUrl;
            if (!(r15 === r9)) { block = 2252; continue; }
            r9 = r8[53];
            if (!(r9 === r14)) { block = 2252; continue; }
            r15 = r8[54];
            block = 2434; continue;
          case 2252:
            r24 = r12.publicUrl;
            r9 = null;
            if (!r24) { block = 2392; continue; }
            r27 = r7[6];
            r26 = r27.jsx;
            r24 = r7[3];
            r25 = r24.Pressable;
            r24 = {accessibilityRole: "link", onPress: null, children: null};
            r28 = make24300(r18);
            r24.onPress = r28;
            r29 = r27.jsx;
            r27 = r7[5];
            r28 = r27.default;
            r27 = {style: null, children: null};
            r30 = r7[8];
            r31 = r30.hint;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r21.accent;
            r31.color = r32;
            r30[1] = r31;
            r27.style = r30;
            r30 = "extensionConsent.publicPage";
            r30 = Reflect.apply(r14, r2, [r30]);
            r27.children = r30;
            r27 = Reflect.apply(r29, r2, [r28, r27]);
            r24.children = r27;
            r9 = Reflect.apply(r26, r2, [r25, r24]);
          case 2392:
            r24 = r21.accent;
            r0 = 51;
            r8[r0] = r24;
            r24 = r12.publicUrl;
            r0 = 52;
            r8[r0] = r24;
            r0 = 53;
            r8[r0] = r14;
            r0 = 54;
            r8[r0] = r9;
            r15 = r9;
          case 2434:
            r14 = r8[55];
            r9 = r21.textSecondary;
            if (!(r14 === r9)) { block = 2477; continue; }
            r9 = r8[56];
            if (!(r9 === r13)) { block = 2477; continue; }
            r14 = r8[57];
            r9 = r12.description;
            if (!(r14 === r9)) { block = 2477; continue; }
            r14 = r8[58];
            block = 2670; continue;
          case 2477:
            r24 = r12.description;
            r9 = null;
            if (!r24) { block = 2629; continue; }
            r27 = r7[6];
            r26 = r27.jsx;
            r24 = r7[3];
            r25 = r24.Pressable;
            r24 = {accessibilityRole: "button", onPress: null, children: null};
            r28 = make24301(r18);
            r24.onPress = r28;
            r29 = r27.jsx;
            r27 = r7[5];
            r28 = r27.default;
            r27 = {style: null, numberOfLines: null, children: null};
            r30 = r7[8];
            r31 = r30.desc;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r21.textSecondary;
            r31.color = r32;
            r30[1] = r31;
            r27.style = r30;
            r3 = 3;
            if (!r13) { block = 2600; continue; }
            r3 = void 0;
          case 2600:
            r27.numberOfLines = r3;
            r30 = r12.description;
            r27.children = r30;
            r27 = Reflect.apply(r29, r2, [r28, r27]);
            r24.children = r27;
            r9 = Reflect.apply(r26, r2, [r25, r24]);
          case 2629:
            r24 = r21.textSecondary;
            r0 = 55;
            r8[r0] = r24;
            r0 = 56;
            r8[r0] = r13;
            r13 = r12.description;
            r0 = 57;
            r8[r0] = r13;
            r0 = 58;
            r8[r0] = r9;
            r14 = r9;
          case 2670:
            r13 = r8[59];
            r9 = r21.imageSkeleton;
            if (!(r13 === r9)) { block = 2707; continue; }
            r13 = r8[60];
            r9 = r12.screenshots;
            if (!(r13 === r9)) { block = 2707; continue; }
            r13 = r8[61];
            block = 2839; continue;
          case 2707:
            r9 = r12.screenshots;
            r9 = r9.length;
            r0 = 0;
            r3 = r9 > r0;
            r9 = null;
            if (!r3) { block = 2803; continue; }
            r24 = r7[6];
            r26 = r24.jsx;
            r24 = r7[3];
            r25 = r24.ScrollView;
            r24 = {horizontal: true, showsHorizontalScrollIndicator: false, contentContainerStyle: null, children: null};
            r27 = r7[8];
            r27 = r27.shotRow;
            r24.contentContainerStyle = r27;
            r29 = r12.screenshots;
            r28 = r29.map;
            r27 = make24302(r18);
            r27 = Reflect.apply(r28, r29, [r27]);
            r24.children = r27;
            r9 = Reflect.apply(r26, r2, [r25, r24]);
          case 2803:
            r24 = r21.imageSkeleton;
            r0 = 59;
            r8[r0] = r24;
            r12 = r12.screenshots;
            r0 = 60;
            r8[r0] = r12;
            r0 = 61;
            r8[r0] = r9;
            r13 = r9;
          case 2839:
            r12 = r8[62];
            r9 = r21.textMuted;
            if (!(r12 === r9)) { block = 2866; continue; }
            r9 = r8[63];
            if (!(r9 === r11)) { block = 2866; continue; }
            r12 = r8[64];
            block = 2974; continue;
          case 2866:
            r9 = null;
            if (!r11) { block = 2945; continue; }
            r24 = r7[6];
            r26 = r24.jsx;
            r24 = r7[5];
            r25 = r24.default;
            r24 = {style: null, children: null};
            r27 = r7[8];
            r28 = r27.hint;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r29 = r21.textMuted;
            r28.color = r29;
            r27[1] = r28;
            r24.style = r27;
            r24.children = r11;
            r9 = Reflect.apply(r26, r2, [r25, r24]);
          case 2945:
            r24 = r21.textMuted;
            r0 = 62;
            r8[r0] = r24;
            r0 = 63;
            r8[r0] = r11;
            r0 = 64;
            r8[r0] = r9;
            r12 = r9;
          case 2974:
            r11 = r8[65];
            r9 = r21.danger;
            if (!(r11 === r9)) { block = 3002; continue; }
            r9 = r8[66];
            if (!(r9 === r10)) { block = 3002; continue; }
            r11 = r8[67];
            block = 3112; continue;
          case 3002:
            r9 = null;
            if (!r10) { block = 3082; continue; }
            r24 = r7[6];
            r26 = r24.jsx;
            r24 = r7[5];
            r25 = r24.default;
            r24 = {style: null, children: null};
            r27 = r7[8];
            r28 = r27.hint;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r29 = r21.danger;
            r28.color = r29;
            r27[1] = r28;
            r24.style = r27;
            r24.children = r10;
            r9 = Reflect.apply(r26, r2, [r25, r24]);
          case 3082:
            r24 = r21.danger;
            r0 = 65;
            r8[r0] = r24;
            r0 = 66;
            r8[r0] = r10;
            r0 = 67;
            r8[r0] = r9;
            r11 = r9;
          case 3112:
            r9 = r8[68];
            if (!(r9 === r23)) { block = 3150; continue; }
            r10 = r8[69];
            r9 = r21.accent;
            if (!(r10 === r9)) { block = 3150; continue; }
            r9 = r8[70];
            if (!(r9 === r19)) { block = 3150; continue; }
            r10 = r8[71];
            block = 3324; continue;
          case 3150:
            r9 = null;
            if (!r19) { block = 3288; continue; }
            r9 = null;
            if (!r23) { block = 3288; continue; }
            r27 = r7[6];
            r26 = r27.jsx;
            r24 = r7[3];
            r25 = r24.Pressable;
            r24 = {accessibilityRole: "button", onPress: null, style: null, children: null};
            r24.onPress = r19;
            r28 = make24303(r18);
            r24.style = r28;
            r29 = r27.jsx;
            r27 = r7[5];
            r28 = r27.default;
            r27 = {style: null, children: null};
            r30 = r7[8];
            r31 = r30.actionText;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r21.accent;
            r31.color = r32;
            r30[1] = r31;
            r27.style = r30;
            r27.children = r23;
            r27 = Reflect.apply(r29, r2, [r28, r27]);
            r24.children = r27;
            r9 = Reflect.apply(r26, r2, [r25, r24]);
          case 3288:
            r0 = 68;
            r8[r0] = r23;
            r21 = r21.accent;
            r0 = 69;
            r8[r0] = r21;
            r0 = 70;
            r8[r0] = r19;
            r0 = 71;
            r8[r0] = r9;
            r10 = r9;
          case 3324:
            r21 = r8[72];
            r9 = globalThis;
            r23 = H.globalValue("Symbol");
            r19 = r23.for;
            r24 = "react.memo_cache_sentinel";
            r19 = Reflect.apply(r19, r23, [r24]);
            if (r21 === r19) { block = 3360; continue; }
            r21 = r8[72];
            block = 3375; continue;
          case 3360:
            r19 = make24304(r18);
            r0 = 72;
            r8[r0] = r19;
            r21 = r19;
          case 3375:
            r19 = r8[73];
            r23 = H.globalValue("Symbol");
            r9 = r23.for;
            r9 = Reflect.apply(r9, r23, [r24]);
            if (r19 === r9) { block = 3409; continue; }
            r24 = r8[73];
            r23 = r8[74];
            block = 3487; continue;
          case 3409:
            r9 = r7[8];
            r19 = r9.previewBackdrop;
            r9 = [];
            r9[0] = r19;
            r19 = {backgroundColor: null};
            r20 = r20[10];
            r20 = Reflect.apply(r22, r2, [r20]);
            r20 = r20.ink;
            r20 = r20.shadow;
            r19.backgroundColor = r20;
            r9[1] = r19;
            r18 = make24305(r18);
            r0 = 73;
            r8[r0] = r9;
            r0 = 74;
            r8[r0] = r18;
            r23 = r18;
            r24 = r9;
          case 3487:
            r9 = r8[75];
            if (!(r9 === r6)) { block = 3501; continue; }
            r19 = r8[76];
            block = 3585; continue;
          case 3501:
            r9 = null;
            if (!r6) { block = 3568; continue; }
            r18 = r7[6];
            r22 = r18.jsx;
            r18 = r7[4];
            r20 = r18.default;
            r18 = {source: null, style: null, resizeMode: "contain"};
            r25 = {uri: null};
            r25.uri = r6;
            r18.source = r25;
            r25 = r7[8];
            r25 = r25.previewImage;
            r18.style = r25;
            r9 = Reflect.apply(r22, r2, [r20, r18]);
          case 3568:
            r0 = 75;
            r8[r0] = r6;
            r0 = 76;
            r8[r0] = r9;
            r19 = r9;
          case 3585:
            r9 = r8[77];
            if (!(r9 === r19)) { block = 3599; continue; }
            r18 = r8[78];
            block = 3662; continue;
          case 3599:
            r9 = r7[6];
            r22 = r9.jsx;
            r9 = r7[3];
            r20 = r9.Pressable;
            r9 = {style: null, onPress: null, children: null};
            r9.style = r24;
            r9.onPress = r23;
            r9.children = r19;
            r9 = Reflect.apply(r22, r2, [r20, r9]);
            r0 = 77;
            r8[r0] = r19;
            r0 = 78;
            r8[r0] = r9;
            r18 = r9;
          case 3662:
            r4 = r6 !== r4;
            r6 = r8[79];
            if (!(r6 === r4)) { block = 3688; continue; }
            r6 = r8[80];
            if (!(r6 === r18)) { block = 3688; continue; }
            r9 = r8[81];
            block = 3759; continue;
          case 3688:
            r6 = r7[6];
            r20 = r6.jsx;
            r6 = r7[3];
            r19 = r6.Modal;
            r6 = {visible: null, transparent: true, animationType: "fade", onRequestClose: null, children: null};
            r6.visible = r4;
            r6.onRequestClose = r21;
            r6.children = r18;
            r6 = Reflect.apply(r20, r2, [r19, r6]);
            r0 = 79;
            r8[r0] = r4;
            r0 = 80;
            r8[r0] = r18;
            r0 = 81;
            r8[r0] = r6;
            r9 = r6;
          case 3759:
            r6 = r8[82];
            if (!(r6 === r17)) { block = 3840; continue; }
            r6 = r8[83];
            if (!(r6 === r16)) { block = 3840; continue; }
            r6 = r8[84];
            if (!(r6 === r15)) { block = 3840; continue; }
            r6 = r8[85];
            if (!(r6 === r14)) { block = 3840; continue; }
            r6 = r8[86];
            if (!(r6 === r13)) { block = 3840; continue; }
            r6 = r8[87];
            if (!(r6 === r12)) { block = 3840; continue; }
            r6 = r8[88];
            if (!(r6 === r11)) { block = 3840; continue; }
            r6 = r8[89];
            if (!(r6 === r10)) { block = 3840; continue; }
            r6 = r8[90];
            if (!(r6 === r9)) { block = 3840; continue; }
            r6 = r8[91];
            block = 3987; continue;
          case 3840:
            r18 = r7[6];
            r19 = r18.jsxs;
            r7 = r7[3];
            r18 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r17;
            r20 = [];
            r20[0] = r16;
            r20[1] = r15;
            r20[2] = r14;
            r20[3] = r13;
            r20[4] = r12;
            r20[5] = r11;
            r20[6] = r10;
            r20[7] = r9;
            r7.children = r20;
            r7 = Reflect.apply(r19, r2, [r18, r7]);
            r0 = 82;
            r8[r0] = r17;
            r0 = 83;
            r8[r0] = r16;
            r0 = 84;
            r8[r0] = r15;
            r0 = 85;
            r8[r0] = r14;
            r0 = 86;
            r8[r0] = r13;
            r0 = 87;
            r8[r0] = r12;
            r0 = 88;
            r8[r0] = r11;
            r0 = 89;
            r8[r0] = r10;
            r0 = 90;
            r8[r0] = r9;
            r0 = 91;
            r8[r0] = r7;
            r6 = r7;
          case 3987:
            return r6;
        }
      }
    }, env);
  }

  // F13244 · _temp
  function make13244(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F24298 · onError
  function make24298(env) {
    return H.capture(function onError() {
      const value = env[4];
      return value(true);
    }, env);
  }

  // F24299 · t13
  function make24299(env) {
    return H.capture(function t13(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r6 = env;
      r3 = arg1;
      r5 = r3.pressed;
      r3 = env.p;
      r3 = r3[8];
      r4 = r3.action;
      r3 = [];
      r3[0] = r4;
      r4 = {borderColor: null, backgroundColor: null, opacity: null};
      r7 = r6[2];
      r8 = r7.border;
      r4.borderColor = r8;
      r7 = r7.surface;
      r4.backgroundColor = r7;
      r6 = r6[1];
      r1 = 0.6;
      if (r6) {
        r0 = 1;
        if (r5) {
          r0 = 0.7;
        }
        r1 = r0;
      }
      r4.opacity = r1;
      r3[1] = r4;
      return r3;
    }, env);
  }

  // F24300 · onPress
  function make24300(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_openAddress = value4.openAddress;
      const value5 = env[0];
      const get_publicUrl = value5.publicUrl;
      get_openAddress(get_publicUrl);
      return void 0;
    }, env);
  }

  // F24301 · onPress
  function make24301(env) {
    return H.capture(function onPress() {
      const value = env[3];
      const get_p = env.p;
      const value2 = get_p[7];
      return value(value2);
    }, env);
  }

  // F24302
  function make24302(env) {
    return H.capture(function fn24302(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_Pressable = value2.Pressable;
      const value3 = {onPress: null, accessibilityRole: "imagebutton", children: null};
      value3.onPress = make32675(scope);
      const get_jsx2 = value.jsx;
      const value4 = get_p[4];
      const get_default = value4.default;
      const value5 = {source: null, style: null, resizeMode: "cover"};
      const value6 = {uri: null};
      value6.uri = arg1;
      value5.source = value6;
      const value7 = get_p[8];
      const get_shot = value7.shot;
      const value8 = [];
      value8[0] = get_shot;
      const value9 = {backgroundColor: null};
      const value10 = env[2];
      const get_imageSkeleton = value10.imageSkeleton;
      value9.backgroundColor = get_imageSkeleton;
      value8[1] = value9;
      value5.style = value8;
      const value11 = get_jsx2(get_default, value5);
      value3.children = value11;
      return get_jsx(get_Pressable, value3, arg1);
    }, env);
  }

  // F24303 · style
  function make24303(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = arg1;
      r4 = r2.pressed;
      r2 = env.p;
      r2 = r2[8];
      r3 = r2.action;
      r2 = [];
      r2[0] = r3;
      r3 = {borderColor: null, opacity: null};
      r5 = env;
      r5 = r5[2];
      r5 = r5.accent;
      r3.borderColor = r5;
      r0 = 1;
      if (r4) {
        r0 = 0.7;
      }
      r3.opacity = r0;
      r2[1] = r3;
      return r2;
    }, env);
  }

  // F24304 · t25
  function make24304(env) {
    return H.capture(function t25() {
      const value = env[5];
      return value(null);
    }, env);
  }

  // F24305 · t27
  function make24305(env) {
    return H.capture(function t27() {
      const value = env[5];
      return value(null);
    }, env);
  }

  // F32675 · onPress
  function make32675(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  return make1884(void 0);
};
