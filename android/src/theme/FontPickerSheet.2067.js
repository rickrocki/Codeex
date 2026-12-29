// Metro 2067 · FontPickerSheet
module.exports = function(H) {
  // F2068
  function make2068(env) {
    return H.capture(function module2067(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make14489(void 0);
      scope[8] = make14490(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14488(scope);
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
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {backdrop: null, card: null, title: null, search: null, list: null, row: null, rowText: null, check: null, hint: null};
      const value14 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: null};
      const value15 = dependencies[11];
      const imported9 = metroRequire(value15);
      const get_overlay = imported9.overlay;
      const get_dim = get_overlay.dim;
      value14.backgroundColor = get_dim;
      value13.backdrop = value14;
      const value16 = {width: "100%", maxWidth: 420, height: "72%", borderRadius: 18, borderCurve: "continuous", padding: 18};
      value13.card = value16;
      const value17 = {fontSize: 17, fontWeight: "700", marginBottom: 12};
      value13.title = value17;
      const value18 = {height: 40, borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, marginBottom: 8, fontSize: 14};
      value13.search = value18;
      const value19 = {flex: 1};
      value13.list = value19;
      const value20 = {minHeight: 46, flexDirection: "row", alignItems: "center", gap: 8, borderBottomWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value20.borderBottomWidth = get_hairlineWidth;
      value13.row = value20;
      const value21 = {flex: 1, fontSize: 15};
      value13.rowText = value21;
      const value22 = {fontSize: 15, fontWeight: "700"};
      value13.check = value22;
      const value23 = {fontSize: 12, lineHeight: 18, paddingVertical: 16, textAlign: "center"};
      value13.hint = value23;
      const value24 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[9] = value24;
      return void 0;
    }, env);
  }

  // F14488 · FontPickerSheet
  function make14488(env) {
    return H.capture(function FontPickerSheet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = H.scope(env);
            r9 = arg1;
            r22 = r6[0];
            r16 = r6[1];
            r7 = r16[7];
            r1 = void 0;
            r7 = Reflect.apply(r22, r1, [r7]);
            r7 = r7.c;
            r0 = 75;
            r7 = Reflect.apply(r7, r1, [r0]);
            r8 = r9.visible;
            r5[0] = r8;
            r15 = r9.current;
            r5[1] = r15;
            r14 = r9.onPick;
            r5[2] = r14;
            r12 = r9.onClear;
            r5[3] = r12;
            r10 = r9.onClose;
            r5[4] = r10;
            r9 = r16[8];
            r9 = Reflect.apply(r22, r1, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r1, []);
            r21 = r9.colors;
            r5[5] = r21;
            r9 = r16[9];
            r9 = Reflect.apply(r22, r1, [r9]);
            r9 = r9.useT;
            r17 = Reflect.apply(r9, r1, []);
            r13 = r7[0];
            r9 = globalThis;
            r18 = H.globalValue("Symbol");
            r11 = r18.for;
            r24 = "react.memo_cache_sentinel";
            r11 = Reflect.apply(r11, r18, [r24]);
            if (r13 === r11) { block = 170; continue; }
            r18 = r7[0];
            block = 183; continue;
          case 170:
            r11 = [];
            r0 = 0;
            r7[r0] = r11;
            r18 = r11;
          case 183:
            r13 = r6[2];
            r11 = r13.useState;
            r18 = Reflect.apply(r11, r1, [r18]);
            r20 = r18;
            r11 = H.begin(r20);
            r18 = r20;
            step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
            r19 = r11;
            r2 = r19 === r1;
            r19 = void 0;
            if (r2) { block = 225; continue; }
            r19 = r18;
          case 225:
            r18 = void 0;
            if (r2) { block = 255; continue; }
            step = H.next(r11); if (step) { r20 = step.value; } else { r11 = r20 = void 0; };
            r23 = r11;
            r3 = r23 === r1;
            r18 = void 0;
            r2 = r3;
            if (r3) { block = 255; continue; }
            r18 = r20;
            r2 = r3;
          case 255:
            r5[6] = r18;
            if (r2) { block = 265; continue; }
            H.close(r11, false);
          case 265:
            r18 = r13.useState;
            r11 = "";
            r20 = Reflect.apply(r18, r1, [r11]);
            r18 = r20;
            r11 = H.begin(r18);
            r20 = r18;
            step = H.next(r11); if (step) { r20 = step.value; } else { r11 = r20 = void 0; };
            r23 = r11;
            r2 = r23 === r1;
            r23 = void 0;
            if (r2) { block = 307; continue; }
            r23 = r20;
          case 307:
            r26 = void 0;
            if (r2) { block = 337; continue; }
            step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
            r20 = r11;
            r3 = r20 === r1;
            r26 = void 0;
            r2 = r3;
            if (r3) { block = 337; continue; }
            r26 = r18;
            r2 = r3;
          case 337:
            r5[7] = r26;
            if (r2) { block = 347; continue; }
            H.close(r11, false);
          case 347:
            r11 = r13.useState;
            r2 = false;
            r18 = Reflect.apply(r11, r1, [r2]);
            r25 = r18;
            r11 = H.begin(r25);
            r18 = r25;
            step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
            r20 = r11;
            r3 = r20 === r1;
            r20 = void 0;
            if (r3) { block = 387; continue; }
            r20 = r18;
          case 387:
            r18 = void 0;
            if (r3) { block = 417; continue; }
            step = H.next(r11); if (step) { r25 = step.value; } else { r11 = r25 = void 0; };
            r27 = r11;
            r4 = r27 === r1;
            r18 = void 0;
            r3 = r4;
            if (r4) { block = 417; continue; }
            r18 = r25;
            r3 = r4;
          case 417:
            r5[8] = r18;
            if (r3) { block = 427; continue; }
            H.close(r11, false);
          case 427:
            r11 = r13.useState;
            r11 = Reflect.apply(r11, r1, [r2]);
            r27 = r11;
            r18 = H.begin(r27);
            r11 = r27;
            step = H.next(r18); if (step) { r25 = step.value; } else { r18 = r25 = void 0; };
            r11 = r18;
            r2 = r11 === r1;
            r11 = void 0;
            if (r2) { block = 465; continue; }
            r11 = r25;
          case 465:
            r25 = void 0;
            if (r2) { block = 495; continue; }
            step = H.next(r18); if (step) { r27 = step.value; } else { r18 = r27 = void 0; };
            r28 = r18;
            r3 = r28 === r1;
            r25 = void 0;
            r2 = r3;
            if (r3) { block = 495; continue; }
            r25 = r27;
            r2 = r3;
          case 495:
            r5[9] = r25;
            if (r2) { block = 505; continue; }
            H.close(r18, false);
          case 505:
            r18 = r7[1];
            if (!(r18 === r8)) { block = 523; continue; }
            r25 = r7[2];
            r18 = r7[3];
            block = 563; continue;
          case 523:
            r27 = make25238(r5);
            r28 = [];
            r28[0] = r8;
            r0 = 1;
            r7[r0] = r8;
            r0 = 2;
            r7[r0] = r27;
            r0 = 3;
            r7[r0] = r28;
            r18 = r28;
            r25 = r27;
          case 563:
            r13 = r13.useEffect;
            r13 = Reflect.apply(r13, r1, [r25, r18]);
            r13 = r7[4];
            if (!(r13 === r19)) { block = 596; continue; }
            r13 = r7[5];
            if (!(r13 === r23)) { block = 596; continue; }
            r18 = r7[6];
            block = 663; continue;
          case 596:
            r13 = r23.trim;
            r25 = Reflect.apply(r13, r23, []);
            r13 = r25.toLowerCase;
            r25 = Reflect.apply(r13, r25, []);
            r5[10] = r25;
            r13 = r19;
            if (!r25) { block = 639; continue; }
            r27 = r19.filter;
            r25 = make25239(r5);
            r13 = Reflect.apply(r27, r19, [r25]);
          case 639:
            r0 = 4;
            r7[r0] = r19;
            r0 = 5;
            r7[r0] = r23;
            r0 = 6;
            r7[r0] = r13;
            r18 = r13;
          case 663:
            r19 = r7[7];
            r13 = r21.border;
            if (!(r19 === r13)) { block = 732; continue; }
            r19 = r7[8];
            r13 = r21.primary;
            if (!(r19 === r13)) { block = 732; continue; }
            r19 = r7[9];
            r13 = r21.text;
            if (!(r19 === r13)) { block = 732; continue; }
            r13 = r7[10];
            if (!(r13 === r15)) { block = 732; continue; }
            r13 = r7[11];
            if (!(r13 === r10)) { block = 732; continue; }
            r13 = r7[12];
            if (!(r13 === r14)) { block = 732; continue; }
            r19 = r7[13];
            block = 804; continue;
          case 732:
            r13 = make25240(r5);
            r25 = r21.border;
            r0 = 7;
            r7[r0] = r25;
            r25 = r21.primary;
            r0 = 8;
            r7[r0] = r25;
            r25 = r21.text;
            r0 = 9;
            r7[r0] = r25;
            r0 = 10;
            r7[r0] = r15;
            r0 = 11;
            r7[r0] = r10;
            r0 = 12;
            r7[r0] = r14;
            r0 = 13;
            r7[r0] = r13;
            r19 = r13;
          case 804:
            r13 = r7[14];
            r14 = H.globalValue("Symbol");
            r9 = r14.for;
            r9 = Reflect.apply(r9, r14, [r24]);
            if (r13 === r9) { block = 834; continue; }
            r14 = r7[14];
            block = 897; continue;
          case 834:
            r9 = r6[9];
            r13 = r9.backdrop;
            r9 = [];
            r9[0] = r13;
            r13 = {backgroundColor: null};
            r16 = r16[11];
            r16 = Reflect.apply(r22, r1, [r16]);
            r16 = r16.overlay;
            r16 = r16.dim;
            r13.backgroundColor = r16;
            r9[1] = r13;
            r0 = 14;
            r7[r0] = r9;
            r14 = r9;
          case 897:
            r13 = r7[15];
            r9 = r21.cardBg;
            if (!(r13 === r9)) { block = 916; continue; }
            r9 = r7[16];
            block = 974; continue;
          case 916:
            r13 = r6[9];
            r16 = r13.card;
            r13 = [];
            r13[0] = r16;
            r16 = {backgroundColor: null};
            r22 = r21.cardBg;
            r16.backgroundColor = r22;
            r13[1] = r16;
            r16 = r21.cardBg;
            r0 = 15;
            r7[r0] = r16;
            r0 = 16;
            r7[r0] = r13;
            r9 = r13;
          case 974:
            r16 = r7[17];
            r13 = r21.text;
            if (!(r16 === r13)) { block = 993; continue; }
            r24 = r7[18];
            block = 1051; continue;
          case 993:
            r13 = r6[9];
            r16 = r13.title;
            r13 = [];
            r13[0] = r16;
            r16 = {color: null};
            r22 = r21.text;
            r16.color = r22;
            r13[1] = r16;
            r16 = r21.text;
            r0 = 17;
            r7[r0] = r16;
            r0 = 18;
            r7[r0] = r13;
            r24 = r13;
          case 1051:
            r13 = r7[19];
            if (!(r13 === r17)) { block = 1065; continue; }
            r22 = r7[20];
            block = 1091; continue;
          case 1065:
            r13 = "settings.brand.answer.font.pickerTitle";
            r13 = Reflect.apply(r17, r1, [r13]);
            r0 = 19;
            r7[r0] = r17;
            r0 = 20;
            r7[r0] = r13;
            r22 = r13;
          case 1091:
            r13 = r7[21];
            if (!(r13 === r24)) { block = 1113; continue; }
            r13 = r7[22];
            if (!(r13 === r22)) { block = 1113; continue; }
            r16 = r7[23];
            block = 1175; continue;
          case 1113:
            r13 = r6[6];
            r27 = r13.jsx;
            r13 = r6[4];
            r25 = r13.default;
            r13 = {style: null, children: null};
            r13.style = r24;
            r13.children = r22;
            r13 = Reflect.apply(r27, r1, [r25, r13]);
            r0 = 21;
            r7[r0] = r24;
            r0 = 22;
            r7[r0] = r22;
            r0 = 23;
            r7[r0] = r13;
            r16 = r13;
          case 1175:
            r22 = r7[24];
            r13 = r21.border;
            if (!(r22 === r13)) { block = 1194; continue; }
            r24 = r7[25];
            block = 1252; continue;
          case 1194:
            r13 = r6[9];
            r22 = r13.row;
            r13 = [];
            r13[0] = r22;
            r22 = {borderBottomColor: null};
            r25 = r21.border;
            r22.borderBottomColor = r25;
            r13[1] = r22;
            r22 = r21.border;
            r0 = 24;
            r7[r0] = r22;
            r0 = 25;
            r7[r0] = r13;
            r24 = r13;
          case 1252:
            r13 = r7[26];
            if (!(r13 === r12)) { block = 1274; continue; }
            r13 = r7[27];
            if (!(r13 === r10)) { block = 1274; continue; }
            r22 = r7[28];
            block = 1303; continue;
          case 1274:
            r5 = make25241(r5);
            r0 = 26;
            r7[r0] = r12;
            r0 = 27;
            r7[r0] = r10;
            r0 = 28;
            r7[r0] = r5;
            r22 = r5;
          case 1303:
            r5 = null;
            r2 = r15 === r5;
            if (r2) { block = 1319; continue; }
            r13 = r21.text;
            block = 1324; continue;
          case 1319:
            r13 = r21.primary;
          case 1324:
            r12 = r7[29];
            if (!(r12 === r13)) { block = 1338; continue; }
            r27 = r7[30];
            block = 1387; continue;
          case 1338:
            r12 = r6[9];
            r25 = r12.rowText;
            r12 = [];
            r12[0] = r25;
            r25 = {color: null};
            r25.color = r13;
            r12[1] = r25;
            r0 = 29;
            r7[r0] = r13;
            r0 = 30;
            r7[r0] = r12;
            r27 = r12;
          case 1387:
            r12 = r7[31];
            if (!(r12 === r17)) { block = 1401; continue; }
            r25 = r7[32];
            block = 1427; continue;
          case 1401:
            r12 = "settings.brand.answer.family.system";
            r12 = Reflect.apply(r17, r1, [r12]);
            r0 = 31;
            r7[r0] = r17;
            r0 = 32;
            r7[r0] = r12;
            r25 = r12;
          case 1427:
            r12 = r7[33];
            if (!(r12 === r27)) { block = 1449; continue; }
            r12 = r7[34];
            if (!(r12 === r25)) { block = 1449; continue; }
            r13 = r7[35];
            block = 1511; continue;
          case 1449:
            r12 = r6[6];
            r29 = r12.jsx;
            r12 = r6[4];
            r28 = r12.default;
            r12 = {style: null, children: null};
            r12.style = r27;
            r12.children = r25;
            r12 = Reflect.apply(r29, r1, [r28, r12]);
            r0 = 33;
            r7[r0] = r27;
            r0 = 34;
            r7[r0] = r25;
            r0 = 35;
            r7[r0] = r12;
            r13 = r12;
          case 1511:
            r25 = r7[36];
            r12 = r21.primary;
            if (!(r25 === r12)) { block = 1538; continue; }
            r12 = r7[37];
            if (!(r12 === r15)) { block = 1538; continue; }
            r12 = r7[38];
            block = 1647; continue;
          case 1538:
            r5 = null;
            if (!r2) { block = 1618; continue; }
            r25 = r6[6];
            r28 = r25.jsx;
            r25 = r6[4];
            r27 = r25.default;
            r25 = {style: null, children: "✓"};
            r29 = r6[9];
            r30 = r29.check;
            r29 = [];
            r29[0] = r30;
            r30 = {color: null};
            r31 = r21.primary;
            r30.color = r31;
            r29[1] = r30;
            r25.style = r29;
            r5 = Reflect.apply(r28, r1, [r27, r25]);
          case 1618:
            r25 = r21.primary;
            r0 = 36;
            r7[r0] = r25;
            r0 = 37;
            r7[r0] = r15;
            r0 = 38;
            r7[r0] = r5;
            r12 = r5;
          case 1647:
            r5 = r7[39];
            if (!(r5 === r24)) { block = 1685; continue; }
            r5 = r7[40];
            if (!(r5 === r22)) { block = 1685; continue; }
            r5 = r7[41];
            if (!(r5 === r13)) { block = 1685; continue; }
            r5 = r7[42];
            if (!(r5 === r12)) { block = 1685; continue; }
            r15 = r7[43];
            block = 1781; continue;
          case 1685:
            r5 = r6[6];
            r27 = r5.jsxs;
            r5 = r6[3];
            r25 = r5.Pressable;
            r5 = {style: null, onPress: null, children: null};
            r5.style = r24;
            r5.onPress = r22;
            r28 = [];
            r28[0] = r13;
            r28[1] = r12;
            r5.children = r28;
            r5 = Reflect.apply(r27, r1, [r25, r5]);
            r0 = 39;
            r7[r0] = r24;
            r0 = 40;
            r7[r0] = r22;
            r0 = 41;
            r7[r0] = r13;
            r0 = 42;
            r7[r0] = r12;
            r0 = 43;
            r7[r0] = r5;
            r15 = r5;
          case 1781:
            r12 = r7[44];
            r5 = r21.border;
            if (!(r12 === r5)) { block = 1827; continue; }
            r12 = r7[45];
            r5 = r21.sunkenBg;
            if (!(r12 === r5)) { block = 1827; continue; }
            r12 = r7[46];
            r5 = r21.text;
            if (!(r12 === r5)) { block = 1827; continue; }
            r22 = r7[47];
            block = 1934; continue;
          case 1827:
            r5 = r6[9];
            r12 = r5.search;
            r5 = [];
            r5[0] = r12;
            r12 = {color: null, backgroundColor: null, borderColor: null};
            r13 = r21.text;
            r12.color = r13;
            r13 = r21.sunkenBg;
            r12.backgroundColor = r13;
            r13 = r21.border;
            r12.borderColor = r13;
            r5[1] = r12;
            r12 = r21.border;
            r0 = 44;
            r7[r0] = r12;
            r12 = r21.sunkenBg;
            r0 = 45;
            r7[r0] = r12;
            r12 = r21.text;
            r0 = 46;
            r7[r0] = r12;
            r0 = 47;
            r7[r0] = r5;
            r22 = r5;
          case 1934:
            r5 = r7[48];
            if (!(r5 === r17)) { block = 1948; continue; }
            r12 = r7[49];
            block = 1974; continue;
          case 1948:
            r5 = "settings.brand.answer.font.search";
            r5 = Reflect.apply(r17, r1, [r5]);
            r0 = 48;
            r7[r0] = r17;
            r0 = 49;
            r7[r0] = r5;
            r12 = r5;
          case 1974:
            r13 = r7[50];
            r5 = r21.placeholder;
            if (!(r13 === r5)) { block = 2017; continue; }
            r5 = r7[51];
            if (!(r5 === r23)) { block = 2017; continue; }
            r5 = r7[52];
            if (!(r5 === r22)) { block = 2017; continue; }
            r5 = r7[53];
            if (!(r5 === r12)) { block = 2017; continue; }
            r13 = r7[54];
            block = 2119; continue;
          case 2017:
            r5 = r6[6];
            r25 = r5.jsx;
            r5 = r6[5];
            r24 = r5.default;
            r5 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoCapitalize: "none", autoCorrect: false};
            r5.style = r22;
            r5.value = r23;
            r5.onChangeText = r26;
            r5.placeholder = r12;
            r26 = r21.placeholder;
            r5.placeholderTextColor = r26;
            r5 = Reflect.apply(r25, r1, [r24, r5]);
            r24 = r21.placeholder;
            r0 = 50;
            r7[r0] = r24;
            r0 = 51;
            r7[r0] = r23;
            r0 = 52;
            r7[r0] = r22;
            r0 = 53;
            r7[r0] = r12;
            r0 = 54;
            r7[r0] = r5;
            r13 = r5;
          case 2119:
            r12 = r7[55];
            r5 = r21.textMuted;
            if (!(r12 === r5)) { block = 2181; continue; }
            r5 = r7[56];
            if (!(r5 === r20)) { block = 2181; continue; }
            r5 = r7[57];
            if (!(r5 === r19)) { block = 2181; continue; }
            r5 = r7[58];
            if (!(r5 === r18)) { block = 2181; continue; }
            r5 = r7[59];
            if (!(r5 === r17)) { block = 2181; continue; }
            r5 = r7[60];
            if (!(r5 === r11)) { block = 2181; continue; }
            r12 = r7[61];
            block = 2581; continue;
          case 2181:
            if (r20) { block = 2441; continue; }
            if (r11) { block = 2356; continue; }
            r5 = r18.length;
            r0 = 0;
            if (r5 === r0) { block = 2271; continue; }
            r5 = r6[6];
            r23 = r5.jsx;
            r5 = r6[3];
            r22 = r5.FlatList;
            r5 = {data: null, keyExtractor: null, renderItem: null, style: null, showsVerticalScrollIndicator: false};
            r5.data = r18;
            r24 = r6[7];
            r5.keyExtractor = r24;
            r5.renderItem = r19;
            r24 = r6[9];
            r24 = r24.list;
            r5.style = r24;
            r5 = Reflect.apply(r23, r1, [r22, r5]);
            block = 2354; continue;
          case 2271:
            r22 = r6[6];
            r24 = r22.jsx;
            r22 = r6[4];
            r23 = r22.default;
            r22 = {style: null, children: null};
            r25 = r6[9];
            r26 = r25.hint;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r21.textMuted;
            r26.color = r27;
            r25[1] = r26;
            r22.style = r25;
            r25 = "settings.brand.answer.font.empty";
            r25 = Reflect.apply(r17, r1, [r25]);
            r22.children = r25;
            r5 = Reflect.apply(r24, r1, [r23, r22]);
          case 2354:
            block = 2439; continue;
          case 2356:
            r22 = r6[6];
            r24 = r22.jsx;
            r22 = r6[4];
            r23 = r22.default;
            r22 = {style: null, children: null};
            r25 = r6[9];
            r26 = r25.hint;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r21.textMuted;
            r26.color = r27;
            r25[1] = r26;
            r22.style = r25;
            r25 = "settings.brand.answer.font.unavailable";
            r25 = Reflect.apply(r17, r1, [r25]);
            r22.children = r25;
            r5 = Reflect.apply(r24, r1, [r23, r22]);
          case 2439:
            block = 2524; continue;
          case 2441:
            r22 = r6[6];
            r24 = r22.jsx;
            r22 = r6[4];
            r23 = r22.default;
            r22 = {style: null, children: null};
            r25 = r6[9];
            r26 = r25.hint;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r21.textMuted;
            r26.color = r27;
            r25[1] = r26;
            r22.style = r25;
            r25 = "settings.brand.answer.font.loading";
            r25 = Reflect.apply(r17, r1, [r25]);
            r22.children = r25;
            r5 = Reflect.apply(r24, r1, [r23, r22]);
          case 2524:
            r21 = r21.textMuted;
            r0 = 55;
            r7[r0] = r21;
            r0 = 56;
            r7[r0] = r20;
            r0 = 57;
            r7[r0] = r19;
            r0 = 58;
            r7[r0] = r18;
            r0 = 59;
            r7[r0] = r17;
            r0 = 60;
            r7[r0] = r11;
            r0 = 61;
            r7[r0] = r5;
            r12 = r5;
          case 2581:
            r5 = r7[62];
            if (!(r5 === r16)) { block = 2627; continue; }
            r5 = r7[63];
            if (!(r5 === r15)) { block = 2627; continue; }
            r5 = r7[64];
            if (!(r5 === r13)) { block = 2627; continue; }
            r5 = r7[65];
            if (!(r5 === r12)) { block = 2627; continue; }
            r5 = r7[66];
            if (!(r5 === r9)) { block = 2627; continue; }
            r11 = r7[67];
            block = 2742; continue;
          case 2627:
            r5 = r6[6];
            r18 = r5.jsxs;
            r5 = r6[3];
            r17 = r5.Pressable;
            r5 = {style: null, onPress: null, children: null};
            r5.style = r9;
            r19 = r6[8];
            r5.onPress = r19;
            r19 = [];
            r19[0] = r16;
            r19[1] = r15;
            r19[2] = r13;
            r19[3] = r12;
            r5.children = r19;
            r5 = Reflect.apply(r18, r1, [r17, r5]);
            r0 = 62;
            r7[r0] = r16;
            r0 = 63;
            r7[r0] = r15;
            r0 = 64;
            r7[r0] = r13;
            r0 = 65;
            r7[r0] = r12;
            r0 = 66;
            r7[r0] = r9;
            r0 = 67;
            r7[r0] = r5;
            r11 = r5;
          case 2742:
            r5 = r7[68];
            if (!(r5 === r10)) { block = 2764; continue; }
            r5 = r7[69];
            if (!(r5 === r11)) { block = 2764; continue; }
            r9 = r7[70];
            block = 2834; continue;
          case 2764:
            r5 = r6[6];
            r13 = r5.jsx;
            r5 = r6[3];
            r12 = r5.Pressable;
            r5 = {style: null, onPress: null, children: null};
            r5.style = r14;
            r5.onPress = r10;
            r5.children = r11;
            r5 = Reflect.apply(r13, r1, [r12, r5]);
            r0 = 68;
            r7[r0] = r10;
            r0 = 69;
            r7[r0] = r11;
            r0 = 70;
            r7[r0] = r5;
            r9 = r5;
          case 2834:
            r5 = r7[71];
            if (!(r5 === r10)) { block = 2864; continue; }
            r5 = r7[72];
            if (!(r5 === r9)) { block = 2864; continue; }
            r5 = r7[73];
            if (!(r5 === r8)) { block = 2864; continue; }
            r5 = r7[74];
            block = 2942; continue;
          case 2864:
            r11 = r6[6];
            r12 = r11.jsx;
            r6 = r6[3];
            r11 = r6.Modal;
            r6 = {visible: null, transparent: true, animationType: "fade", onRequestClose: null, children: null};
            r6.visible = r8;
            r6.onRequestClose = r10;
            r6.children = r9;
            r6 = Reflect.apply(r12, r1, [r11, r6]);
            r0 = 71;
            r7[r0] = r10;
            r0 = 72;
            r7[r0] = r9;
            r0 = 73;
            r7[r0] = r8;
            r0 = 74;
            r7[r0] = r6;
            r5 = r6;
          case 2942:
            return r5;
        }
      }
    }, env);
  }

  // F14489 · _temp2
  function make14489(env) {
    return H.capture(function _temp2(arg1) {
      return arg1.name;
    }, env);
  }

  // F14490 · _temp
  function make14490(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F25238 · t2
  function make25238(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r4 = r2[7];
      r3 = "";
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r2[8];
      r1 = true;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[9];
      r1 = false;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[10];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.listDeviceFonts;
      r4 = Reflect.apply(r3, r0, []);
      r3 = r4.then;
      r2 = make33067(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r0;
    }, env);
  }

  // F25239
  function make25239(env) {
    return H.capture(function fn25239(arg1) {
      const get_name = arg1.name;
      const get_toLowerCase = get_name.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, get_name, []);
      const get_includes = value.includes;
      const value2 = env[10];
      return Reflect.apply(get_includes, value, [value2]);
    }, env);
  }

  // F25240 · t5
  function make25240(env) {
    return H.capture(function t5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r12 = env;
      r6 = H.scope(env);
      r2 = arg1;
      r11 = r2.item;
      r6[0] = r11;
      r3 = r12[1];
      r2 = r11.name;
      r1 = r3 === r2;
      r5 = env.p;
      r8 = r5[6];
      r4 = r8.jsxs;
      r2 = r5[3];
      r3 = r2.Pressable;
      r2 = {style: null, onPress: null, accessibilityRole: "button", accessibilityState: null, children: null};
      r10 = r5[9];
      r9 = r10.row;
      r7 = [];
      r7[0] = r9;
      r9 = {borderBottomColor: null};
      r12 = r12[5];
      r13 = r12.border;
      r9.borderBottomColor = r13;
      r7[1] = r9;
      r2.style = r7;
      r6 = make33068(r6);
      r2.onPress = r6;
      r6 = {selected: null};
      r6.selected = r1;
      r2.accessibilityState = r6;
      r9 = r8.jsx;
      r7 = r5[4];
      r6 = r7.default;
      r5 = r10.rowText;
      r13 = [];
      r13[0] = r5;
      if (!(r1)) {
        r15 = r12.text;
      } else {
        r15 = r12.primary;
      }
      r5 = {style: null, numberOfLines: 1, children: null};
      r14 = {color: null, fontFamily: null};
      r14.color = r15;
      r15 = r11.name;
      r14.fontFamily = r15;
      r13[1] = r14;
      r5.style = r13;
      r11 = r11.name;
      r5.children = r11;
      r0 = void 0;
      r6 = Reflect.apply(r9, r0, [r6, r5]);
      r5 = [];
      r5[0] = r6;
      r6 = null;
      if (r1) {
        r9 = r8.jsx;
        r8 = r7.default;
        r7 = {style: null, children: "✓"};
        r11 = r10.check;
        r10 = [];
        r10[0] = r11;
        r11 = {color: null};
        r12 = r12.primary;
        r11.color = r12;
        r10[1] = r11;
        r7.style = r10;
        r6 = Reflect.apply(r9, r0, [r8, r7]);
      }
      r5[1] = r6;
      r2.children = r5;
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F25241 · t12
  function make25241(env) {
    return H.capture(function t12() {
      const value = env[3];
      value();
      const value2 = env[4];
      value2();
      return void 0;
    }, env);
  }

  // F33067
  function make33067(env) {
    return H.capture(function fn33067(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r5 = r3.status;
      r4 = "ok";
      if (!(r5 === r4)) {
        r4 = r2[9];
        r1 = true;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
      } else {
        r4 = r2[6];
        r3 = r3.fonts;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2 = r2[8];
      r1 = false;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F33068 · onPress
  function make33068(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      const get_name = value2.name;
      value(get_name);
      const value3 = get_p[4];
      value3();
      return void 0;
    }, env);
  }

  return make2068(void 0);
};
