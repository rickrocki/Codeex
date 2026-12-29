// Metro 1925 · DeviceMultiPickerDialog
module.exports = function(H) {
  // F1926
  function make1926(env) {
    return H.capture(function module1925(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make13587(void 0);
      scope[9] = make13588(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13586(scope);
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
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {backdrop: null, card: null, title: null, list: null, listContent: null, hint: null, row: null, rowOffline: null, name: null, note: null, actions: null, button: null};
      const value17 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 32};
      value16.backdrop = value17;
      const value18 = {width: "100%", maxWidth: 380, borderRadius: 16, borderCurve: "continuous", paddingTop: 20, paddingBottom: 12};
      value16.card = value18;
      const value19 = {fontSize: 16, fontWeight: "700", textAlign: "center", paddingHorizontal: 20};
      value16.title = value19;
      const value20 = {marginTop: 14, maxHeight: 320};
      value16.list = value20;
      const value21 = {paddingHorizontal: 12, paddingBottom: 8, gap: 2};
      value16.listContent = value21;
      const value22 = {fontSize: 11.5, paddingHorizontal: 7, paddingBottom: 6};
      value16.hint = value22;
      const value23 = {flexDirection: "row", alignItems: "center", minHeight: 44, paddingHorizontal: 7, borderRadius: 10, gap: 8};
      value16.row = value23;
      const value24 = {opacity: 0.5};
      value16.rowOffline = value24;
      const value25 = {flex: 1, fontSize: 13.5};
      value16.name = value25;
      const value26 = {fontSize: 10.5};
      value16.note = value26;
      const value27 = {flexDirection: "row", gap: 8, marginTop: 12, paddingHorizontal: 12};
      value16.actions = value27;
      const value28 = {flex: 1};
      value16.button = value28;
      const value29 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[10] = value29;
      return void 0;
    }, env);
  }

  // F13586 · DeviceMultiPickerDialog
  function make13586(env) {
    return H.capture(function DeviceMultiPickerDialog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = H.scope(env);
            r4 = arg1;
            r23 = r5[0];
            r10 = r5[1];
            r6 = r10[8];
            r1 = void 0;
            r6 = Reflect.apply(r23, r1, [r6]);
            r6 = r6.c;
            r0 = 83;
            r6 = Reflect.apply(r6, r1, [r0]);
            r7 = r4.visible;
            r12 = r4.devices;
            r14 = r4.onConfirm;
            r8[0] = r14;
            r9 = r4.onCancel;
            r20 = r4.title;
            r16 = r4.hint;
            r4 = r10[9];
            r4 = Reflect.apply(r23, r1, [r4]);
            r4 = r4.useT;
            r18 = Reflect.apply(r4, r1, []);
            r8[1] = r18;
            r4 = r10[10];
            r4 = Reflect.apply(r23, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r19 = r4.colors;
            r8[2] = r19;
            r13 = r6[0];
            r11 = globalThis;
            r15 = H.globalValue("Symbol");
            r4 = r15.for;
            r22 = "react.memo_cache_sentinel";
            r4 = Reflect.apply(r4, r15, [r22]);
            if (r13 === r4) { block = 163; continue; }
            r13 = r6[0];
            block = 182; continue;
          case 163:
            r4 = {fromScale: 0.96};
            r0 = 0;
            r6[r0] = r4;
            r13 = r4;
          case 182:
            r4 = r10[11];
            r4 = Reflect.apply(r23, r1, [r4]);
            r4 = r4.useSpringPresence;
            r21 = Reflect.apply(r4, r1, [r7, r13]);
            r13 = r6[1];
            r15 = H.globalValue("Symbol");
            r4 = r15.for;
            r4 = Reflect.apply(r4, r15, [r22]);
            if (r13 === r4) { block = 233; continue; }
            r13 = r6[1];
            block = 264; continue;
          case 233:
            r4 = H.globalValue("Set");
            r15 = void 0;
            r27 = r15;
            r4 = Reflect.construct(r4, []);
            r4 = H.isObject(r4) ? r4 : r15;
            r0 = 1;
            r6[r0] = r4;
            r13 = r4;
          case 264:
            r4 = r5[2];
            r4 = r4.useState;
            r4 = Reflect.apply(r4, r1, [r13]);
            r17 = r4;
            r13 = H.begin(r17);
            r4 = r17;
            step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
            r4 = r13;
            r2 = r4 === r1;
            r4 = void 0;
            if (r2) { block = 306; continue; }
            r4 = r15;
          case 306:
            r8[3] = r4;
            r15 = void 0;
            if (r2) { block = 340; continue; }
            step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
            r24 = r13;
            r3 = r24 === r1;
            r15 = void 0;
            r2 = r3;
            if (r3) { block = 340; continue; }
            r15 = r17;
            r2 = r3;
          case 340:
            r8[4] = r15;
            if (r2) { block = 350; continue; }
            H.close(r13, false);
          case 350:
            r13 = r6[2];
            if (!(r13 === r12)) { block = 364; continue; }
            r13 = r6[3];
            block = 395; continue;
          case 364:
            r17 = r12.filter;
            r15 = r5[9];
            r15 = Reflect.apply(r17, r12, [r15]);
            r0 = 2;
            r6[r0] = r12;
            r0 = 3;
            r6[r0] = r15;
            r13 = r15;
          case 395:
            r8[5] = r13;
            r15 = r6[4];
            r17 = H.globalValue("Symbol");
            r11 = r17.for;
            r11 = Reflect.apply(r11, r17, [r22]);
            if (r15 === r11) { block = 429; continue; }
            r11 = r6[4];
            block = 444; continue;
          case 429:
            r15 = make24466(r8);
            r0 = 4;
            r6[r0] = r15;
            r11 = r15;
          case 444:
            r8[6] = r11;
            r11 = r6[5];
            if (!(r11 === r14)) { block = 478; continue; }
            r11 = r6[6];
            if (!(r11 === r13)) { block = 478; continue; }
            r11 = r6[7];
            if (!(r11 === r4)) { block = 478; continue; }
            r17 = r6[8];
            block = 514; continue;
          case 478:
            r11 = make24467(r8);
            r0 = 5;
            r6[r0] = r14;
            r0 = 6;
            r6[r0] = r13;
            r0 = 7;
            r6[r0] = r4;
            r0 = 8;
            r6[r0] = r11;
            r17 = r11;
          case 514:
            r11 = r21.mounted;
            if (r11) { block = 527; continue; }
            r2 = null;
            return r2;
          case 527:
            r13 = r6[9];
            r11 = r21.backdropStyle;
            if (!(r13 === r11)) { block = 547; continue; }
            r22 = r6[10];
            block = 603; continue;
          case 547:
            r11 = r5[3];
            r11 = r11.StyleSheet;
            r13 = r11.absoluteFill;
            r11 = [];
            r11[0] = r13;
            r13 = r21.backdropStyle;
            r11[1] = r13;
            r13 = r21.backdropStyle;
            r0 = 9;
            r6[r0] = r13;
            r0 = 10;
            r6[r0] = r11;
            r22 = r11;
          case 603:
            r14 = "none";
            r15 = r14;
            if (!r7) { block = 617; continue; }
            r15 = "auto";
          case 617:
            r11 = r6[11];
            if (!(r11 === r18)) { block = 631; continue; }
            r11 = r6[12];
            block = 657; continue;
          case 631:
            r13 = "common.cancel";
            r13 = Reflect.apply(r18, r1, [r13]);
            r0 = 11;
            r6[r0] = r18;
            r0 = 12;
            r6[r0] = r13;
            r11 = r13;
          case 657:
            r13 = r6[13];
            if (!(r13 === r9)) { block = 679; continue; }
            r13 = r6[14];
            if (!(r13 === r11)) { block = 679; continue; }
            r13 = r6[15];
            block = 747; continue;
          case 679:
            r24 = r5[7];
            r24 = r24.jsx;
            r10 = r10[12];
            r10 = Reflect.apply(r23, r1, [r10]);
            r23 = r10.ModalBackdrop;
            r10 = {onDismiss: null, accessibilityLabel: null};
            r10.onDismiss = r9;
            r10.accessibilityLabel = r11;
            r10 = Reflect.apply(r24, r1, [r23, r10]);
            r0 = 13;
            r6[r0] = r9;
            r0 = 14;
            r6[r0] = r11;
            r0 = 15;
            r6[r0] = r10;
            r13 = r10;
          case 747:
            r10 = r6[16];
            if (!(r10 === r22)) { block = 777; continue; }
            r10 = r6[17];
            if (!(r10 === r15)) { block = 777; continue; }
            r10 = r6[18];
            if (!(r10 === r13)) { block = 777; continue; }
            r11 = r6[19];
            block = 859; continue;
          case 777:
            r10 = r5[7];
            r24 = r10.jsx;
            r10 = r5[4];
            r10 = r10.default;
            r23 = r10.View;
            r10 = {style: null, pointerEvents: null, children: null};
            r10.style = r22;
            r10.pointerEvents = r15;
            r10.children = r13;
            r10 = Reflect.apply(r24, r1, [r23, r10]);
            r0 = 16;
            r6[r0] = r22;
            r0 = 17;
            r6[r0] = r15;
            r0 = 18;
            r6[r0] = r13;
            r0 = 19;
            r6[r0] = r10;
            r11 = r10;
          case 859:
            r13 = r6[20];
            r10 = r19.menuBg;
            if (!(r13 === r10)) { block = 879; continue; }
            r13 = r6[21];
            block = 918; continue;
          case 879:
            r10 = {backgroundColor: null};
            r15 = r19.menuBg;
            r10.backgroundColor = r15;
            r15 = r19.menuBg;
            r0 = 20;
            r6[r0] = r15;
            r0 = 21;
            r6[r0] = r10;
            r13 = r10;
          case 918:
            r15 = r6[22];
            r10 = r21.contentStyle;
            if (!(r15 === r10)) { block = 946; continue; }
            r10 = r6[23];
            if (!(r10 === r13)) { block = 946; continue; }
            r15 = r6[24];
            block = 1007; continue;
          case 946:
            r10 = r5[10];
            r22 = r10.card;
            r10 = [];
            r10[0] = r22;
            r10[1] = r13;
            r22 = r21.contentStyle;
            r10[2] = r22;
            r21 = r21.contentStyle;
            r0 = 22;
            r6[r0] = r21;
            r0 = 23;
            r6[r0] = r13;
            r0 = 24;
            r6[r0] = r10;
            r15 = r10;
          case 1007:
            if (!r7) { block = 1014; continue; }
            r14 = "auto";
          case 1014:
            r13 = r6[25];
            r10 = r19.text;
            if (!(r13 === r10)) { block = 1033; continue; }
            r21 = r6[26];
            block = 1091; continue;
          case 1033:
            r10 = r5[10];
            r13 = r10.title;
            r10 = [];
            r10[0] = r13;
            r13 = {color: null};
            r22 = r19.text;
            r13.color = r22;
            r10[1] = r13;
            r13 = r19.text;
            r0 = 25;
            r6[r0] = r13;
            r0 = 26;
            r6[r0] = r10;
            r21 = r10;
          case 1091:
            r10 = r6[27];
            if (!(r10 === r21)) { block = 1113; continue; }
            r10 = r6[28];
            if (!(r10 === r20)) { block = 1113; continue; }
            r13 = r6[29];
            block = 1179; continue;
          case 1113:
            r10 = r5[7];
            r23 = r10.jsx;
            r10 = r5[6];
            r22 = r10.default;
            r10 = {style: null, accessibilityRole: "header", children: null};
            r10.style = r21;
            r10.children = r20;
            r10 = Reflect.apply(r23, r1, [r22, r10]);
            r0 = 27;
            r6[r0] = r21;
            r0 = 28;
            r6[r0] = r20;
            r0 = 29;
            r6[r0] = r10;
            r13 = r10;
          case 1179:
            r20 = r6[30];
            r10 = r19.textMuted;
            if (!(r20 === r10)) { block = 1198; continue; }
            r21 = r6[31];
            block = 1256; continue;
          case 1198:
            r10 = r5[10];
            r20 = r10.hint;
            r10 = [];
            r10[0] = r20;
            r20 = {color: null};
            r22 = r19.textMuted;
            r20.color = r22;
            r10[1] = r20;
            r20 = r19.textMuted;
            r0 = 30;
            r6[r0] = r20;
            r0 = 31;
            r6[r0] = r10;
            r21 = r10;
          case 1256:
            r10 = r6[32];
            if (!(r10 === r16)) { block = 1278; continue; }
            r10 = r6[33];
            if (!(r10 === r18)) { block = 1278; continue; }
            r20 = r6[34];
            block = 1320; continue;
          case 1278:
            r2 = null;
            r10 = r16;
            if (!(r10 == r2)) { block = 1296; continue; }
            r22 = "extensionMarket.devicePickHint";
            r10 = Reflect.apply(r18, r1, [r22]);
          case 1296:
            r0 = 32;
            r6[r0] = r16;
            r0 = 33;
            r6[r0] = r18;
            r0 = 34;
            r6[r0] = r10;
            r20 = r10;
          case 1320:
            r10 = r6[35];
            if (!(r10 === r21)) { block = 1342; continue; }
            r10 = r6[36];
            if (!(r10 === r20)) { block = 1342; continue; }
            r16 = r6[37];
            block = 1404; continue;
          case 1342:
            r10 = r5[7];
            r23 = r10.jsx;
            r10 = r5[6];
            r22 = r10.default;
            r10 = {style: null, children: null};
            r10.style = r21;
            r10.children = r20;
            r10 = Reflect.apply(r23, r1, [r22, r10]);
            r0 = 35;
            r6[r0] = r21;
            r0 = 36;
            r6[r0] = r20;
            r0 = 37;
            r6[r0] = r10;
            r16 = r10;
          case 1404:
            r20 = r6[38];
            r10 = r19.border;
            if (!(r20 === r10)) { block = 1489; continue; }
            r20 = r6[39];
            r10 = r19.surface;
            if (!(r20 === r10)) { block = 1489; continue; }
            r20 = r6[40];
            r10 = r19.text;
            if (!(r20 === r10)) { block = 1489; continue; }
            r20 = r6[41];
            r10 = r19.textMuted;
            if (!(r20 === r10)) { block = 1489; continue; }
            r10 = r6[42];
            if (!(r10 === r12)) { block = 1489; continue; }
            r10 = r6[43];
            if (!(r10 === r4)) { block = 1489; continue; }
            r10 = r6[44];
            if (!(r10 === r18)) { block = 1489; continue; }
            r10 = r6[45];
            block = 1729; continue;
          case 1489:
            r21 = r6[46];
            r20 = r19.border;
            if (!(r21 === r20)) { block = 1563; continue; }
            r21 = r6[47];
            r20 = r19.surface;
            if (!(r21 === r20)) { block = 1563; continue; }
            r21 = r6[48];
            r20 = r19.text;
            if (!(r21 === r20)) { block = 1563; continue; }
            r21 = r6[49];
            r20 = r19.textMuted;
            if (!(r21 === r20)) { block = 1563; continue; }
            r20 = r6[50];
            if (!(r20 === r4)) { block = 1563; continue; }
            r20 = r6[51];
            if (!(r20 === r18)) { block = 1563; continue; }
            r20 = r6[52];
            block = 1640; continue;
          case 1563:
            r8 = make24468(r8);
            r21 = r19.border;
            r0 = 46;
            r6[r0] = r21;
            r21 = r19.surface;
            r0 = 47;
            r6[r0] = r21;
            r21 = r19.text;
            r0 = 48;
            r6[r0] = r21;
            r21 = r19.textMuted;
            r0 = 49;
            r6[r0] = r21;
            r0 = 50;
            r6[r0] = r4;
            r0 = 51;
            r6[r0] = r18;
            r0 = 52;
            r6[r0] = r8;
            r20 = r8;
          case 1640:
            r8 = r12.map;
            r8 = Reflect.apply(r8, r12, [r20]);
            r20 = r19.border;
            r0 = 38;
            r6[r0] = r20;
            r20 = r19.surface;
            r0 = 39;
            r6[r0] = r20;
            r20 = r19.text;
            r0 = 40;
            r6[r0] = r20;
            r19 = r19.textMuted;
            r0 = 41;
            r6[r0] = r19;
            r0 = 42;
            r6[r0] = r12;
            r0 = 43;
            r6[r0] = r4;
            r0 = 44;
            r6[r0] = r18;
            r0 = 45;
            r6[r0] = r8;
            r10 = r8;
          case 1729:
            r8 = r6[53];
            if (!(r8 === r16)) { block = 1751; continue; }
            r8 = r6[54];
            if (!(r8 === r10)) { block = 1751; continue; }
            r12 = r6[55];
            block = 1850; continue;
          case 1751:
            r8 = r5[7];
            r20 = r8.jsxs;
            r8 = r5[3];
            r19 = r8.ScrollView;
            r8 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
            r21 = r5[10];
            r22 = r21.list;
            r8.style = r22;
            r21 = r21.listContent;
            r8.contentContainerStyle = r21;
            r21 = [];
            r21[0] = r16;
            r21[1] = r10;
            r8.children = r21;
            r8 = Reflect.apply(r20, r1, [r19, r8]);
            r0 = 53;
            r6[r0] = r16;
            r0 = 54;
            r6[r0] = r10;
            r0 = 55;
            r6[r0] = r8;
            r12 = r8;
          case 1850:
            r8 = r6[56];
            if (!(r8 === r18)) { block = 1864; continue; }
            r10 = r6[57];
            block = 1890; continue;
          case 1864:
            r8 = "common.cancel";
            r8 = Reflect.apply(r18, r1, [r8]);
            r0 = 56;
            r6[r0] = r18;
            r0 = 57;
            r6[r0] = r8;
            r10 = r8;
          case 1890:
            r8 = r6[58];
            if (!(r8 === r9)) { block = 1912; continue; }
            r8 = r6[59];
            if (!(r8 === r10)) { block = 1912; continue; }
            r16 = r6[60];
            block = 1992; continue;
          case 1912:
            r8 = r5[7];
            r20 = r8.jsx;
            r8 = r5[5];
            r19 = r8.default;
            r8 = {title: null, variant: "ghost", onPress: null, style: null};
            r8.title = r10;
            r8.onPress = r9;
            r21 = r5[10];
            r21 = r21.button;
            r8.style = r21;
            r8 = Reflect.apply(r20, r1, [r19, r8]);
            r0 = 58;
            r6[r0] = r9;
            r0 = 59;
            r6[r0] = r10;
            r0 = 60;
            r6[r0] = r8;
            r16 = r8;
          case 1992:
            r8 = r6[61];
            if (!(r8 === r18)) { block = 2006; continue; }
            r8 = r6[62];
            block = 2032; continue;
          case 2006:
            r10 = "extensionMarket.deviceInstall";
            r10 = Reflect.apply(r18, r1, [r10]);
            r0 = 61;
            r6[r0] = r18;
            r0 = 62;
            r6[r0] = r10;
            r8 = r10;
          case 2032:
            r4 = r4.size;
            r0 = 0;
            r2 = r4 === r0;
            r4 = r6[63];
            if (!(r4 === r17)) { block = 2073; continue; }
            r4 = r6[64];
            if (!(r4 === r8)) { block = 2073; continue; }
            r4 = r6[65];
            if (!(r4 === r2)) { block = 2073; continue; }
            r10 = r6[66];
            block = 2164; continue;
          case 2073:
            r4 = r5[7];
            r19 = r4.jsx;
            r4 = r5[5];
            r18 = r4.default;
            r4 = {title: null, onPress: null, disabled: null, style: null};
            r4.title = r8;
            r4.onPress = r17;
            r4.disabled = r2;
            r20 = r5[10];
            r20 = r20.button;
            r4.style = r20;
            r4 = Reflect.apply(r19, r1, [r18, r4]);
            r0 = 63;
            r6[r0] = r17;
            r0 = 64;
            r6[r0] = r8;
            r0 = 65;
            r6[r0] = r2;
            r0 = 66;
            r6[r0] = r4;
            r10 = r4;
          case 2164:
            r4 = r6[67];
            if (!(r4 === r16)) { block = 2186; continue; }
            r4 = r6[68];
            if (!(r4 === r10)) { block = 2186; continue; }
            r8 = r6[69];
            block = 2270; continue;
          case 2186:
            r4 = r5[7];
            r18 = r4.jsxs;
            r4 = r5[3];
            r17 = r4.View;
            r4 = {style: null, children: null};
            r19 = r5[10];
            r19 = r19.actions;
            r4.style = r19;
            r19 = [];
            r19[0] = r16;
            r19[1] = r10;
            r4.children = r19;
            r4 = Reflect.apply(r18, r1, [r17, r4]);
            r0 = 67;
            r6[r0] = r16;
            r0 = 68;
            r6[r0] = r10;
            r0 = 69;
            r6[r0] = r4;
            r8 = r4;
          case 2270:
            r4 = r6[70];
            if (!(r4 === r15)) { block = 2316; continue; }
            r4 = r6[71];
            if (!(r4 === r14)) { block = 2316; continue; }
            r4 = r6[72];
            if (!(r4 === r13)) { block = 2316; continue; }
            r4 = r6[73];
            if (!(r4 === r12)) { block = 2316; continue; }
            r4 = r6[74];
            if (!(r4 === r8)) { block = 2316; continue; }
            r10 = r6[75];
            block = 2428; continue;
          case 2316:
            r4 = r5[7];
            r17 = r4.jsxs;
            r4 = r5[4];
            r4 = r4.default;
            r16 = r4.View;
            r4 = {style: null, pointerEvents: null, accessibilityViewIsModal: true, importantForAccessibility: "yes", children: null};
            r4.style = r15;
            r4.pointerEvents = r14;
            r18 = [];
            r18[0] = r13;
            r18[1] = r12;
            r18[2] = r8;
            r4.children = r18;
            r4 = Reflect.apply(r17, r1, [r16, r4]);
            r0 = 70;
            r6[r0] = r15;
            r0 = 71;
            r6[r0] = r14;
            r0 = 72;
            r6[r0] = r13;
            r0 = 73;
            r6[r0] = r12;
            r0 = 74;
            r6[r0] = r8;
            r0 = 75;
            r6[r0] = r4;
            r10 = r4;
          case 2428:
            r4 = r6[76];
            if (!(r4 === r11)) { block = 2450; continue; }
            r4 = r6[77];
            if (!(r4 === r10)) { block = 2450; continue; }
            r8 = r6[78];
            block = 2534; continue;
          case 2450:
            r4 = r5[7];
            r13 = r4.jsxs;
            r4 = r5[3];
            r12 = r4.View;
            r4 = {style: null, children: null};
            r14 = r5[10];
            r14 = r14.backdrop;
            r4.style = r14;
            r14 = [];
            r14[0] = r11;
            r14[1] = r10;
            r4.children = r14;
            r4 = Reflect.apply(r13, r1, [r12, r4]);
            r0 = 76;
            r6[r0] = r11;
            r0 = 77;
            r6[r0] = r10;
            r0 = 78;
            r6[r0] = r4;
            r8 = r4;
          case 2534:
            r4 = r6[79];
            if (!(r4 === r9)) { block = 2564; continue; }
            r4 = r6[80];
            if (!(r4 === r8)) { block = 2564; continue; }
            r4 = r6[81];
            if (!(r4 === r7)) { block = 2564; continue; }
            r4 = r6[82];
            block = 2642; continue;
          case 2564:
            r10 = r5[7];
            r11 = r10.jsx;
            r5 = r5[3];
            r10 = r5.Modal;
            r5 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, children: null};
            r5.visible = r7;
            r5.onRequestClose = r9;
            r5.children = r8;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 79;
            r6[r0] = r9;
            r0 = 80;
            r6[r0] = r8;
            r0 = 81;
            r6[r0] = r7;
            r0 = 82;
            r6[r0] = r5;
            r4 = r5;
          case 2642:
            return r4;
        }
      }
    }, env);
  }

  // F13587 · _temp2
  function make13587(env) {
    return H.capture(function _temp2(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F13588 · _temp
  function make13588(env) {
    return H.capture(function _temp(arg1) {
      const get_online = arg1.online;
      return get_online !== false;
    }, env);
  }

  // F24466 · t4
  function make24466(env) {
    return H.capture(function t4(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[4];
      const value2 = make32763(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F24467 · t5
  function make24467(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = r2[5];
      r4 = r5.filter;
      r3 = make32764(r2);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.map;
      r3 = env.p;
      r3 = r3[8];
      r3 = Reflect.apply(r4, r5, [r3]);
      r4 = r3.length;
      r0 = 0;
      if (!(!(r4 > r0))) {
        r2 = r2[0];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24468 · _t
  function make24468(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r11 = env;
      r6 = H.scope(env);
      r2 = arg1;
      r6[0] = r2;
      r5 = r11[3];
      r4 = r5.has;
      r3 = r2.deviceId;
      r10 = Reflect.apply(r4, r5, [r3]);
      r3 = r2.online;
      r0 = false;
      r1 = r3 === r0;
      r6[1] = r1;
      r12 = env.p;
      r9 = r12[7];
      r5 = r9.jsxs;
      r3 = r12[3];
      r4 = r3.Pressable;
      r3 = {disabled: null, accessibilityRole: "checkbox", accessibilityState: null, accessibilityLabel: null, onPress: null, style: null, children: null};
      r3.disabled = r1;
      r7 = {checked: null, disabled: null};
      r7.checked = r10;
      r7.disabled = r1;
      r3.accessibilityState = r7;
      r7 = r2.name;
      r3.accessibilityLabel = r7;
      r7 = make32765(r6);
      r3.onPress = r7;
      r6 = make32766(r6);
      r3.style = r6;
      r8 = r9.jsx;
      r7 = r12[0];
      r6 = r12[1];
      r6 = r6[13];
      r0 = void 0;
      r6 = Reflect.apply(r7, r0, [r6]);
      r7 = r6.DrawerSelectBox;
      r6 = {checked: null, palette: null};
      r6.checked = r10;
      r10 = {primary: null, tertiary: null};
      r14 = r11[2];
      r13 = r14.text;
      r10.primary = r13;
      r13 = r14.border;
      r10.tertiary = r13;
      r6.palette = r10;
      r7 = Reflect.apply(r8, r0, [r7, r6]);
      r6 = [];
      r6[0] = r7;
      r13 = r9.jsx;
      r8 = r12[6];
      r10 = r8.default;
      r7 = {style: null, numberOfLines: 1, children: null};
      r12 = r12[10];
      r16 = r12.name;
      r15 = [];
      r15[0] = r16;
      r16 = {color: null};
      r17 = r14.text;
      r16.color = r17;
      r15[1] = r16;
      r7.style = r15;
      r15 = r2.name;
      r7.children = r15;
      r7 = Reflect.apply(r13, r0, [r10, r7]);
      r6[1] = r7;
      r7 = null;
      if (r1) {
        r10 = r9.jsx;
        r9 = r8.default;
        r8 = {style: null, children: null};
        r13 = r12.note;
        r12 = [];
        r12[0] = r13;
        r13 = {color: null};
        r14 = r14.textMuted;
        r13.color = r14;
        r12[1] = r13;
        r8.style = r12;
        r12 = r11[1];
        r11 = "misc.files.offline";
        r11 = Reflect.apply(r12, r0, [r11]);
        r8.children = r11;
        r7 = Reflect.apply(r10, r0, [r9, r8]);
      }
      r6[2] = r7;
      r3.children = r6;
      r2 = r2.deviceId;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F32763
  function make32763(env) {
    return H.capture(function fn32763(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = globalThis;
      r2 = H.globalValue("Set");
      r1 = void 0;
      r3 = arg1;
      r4 = r1;
      r0 = Reflect.construct(r2, [r3]);
      r0 = H.isObject(r0) ? r0 : r1;
      r1 = r0.has;
      r2 = env;
      r2 = r2[0];
      r1 = Reflect.apply(r1, r0, [r2]);
      if (!(r1)) {
        r1 = r0.add;
        r1 = Reflect.apply(r1, r0, [r2]);
      } else {
        r1 = r0.delete;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F32764
  function make32764(env) {
    return H.capture(function fn32764(arg1) {
      const value = env[3];
      const get_has = value.has;
      const get_deviceId = arg1.deviceId;
      return Reflect.apply(get_has, value, [get_deviceId]);
    }, env);
  }

  // F32765 · onPress
  function make32765(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[6];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(get_deviceId);
    }, env);
  }

  // F32766 · style
  function make32766(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r3 = r0.pressed;
      r0 = env.p.p;
      r2 = r0[10];
      r1 = r2.row;
      r0 = [];
      r0[0] = r1;
      if (r3) {
        r1 = {backgroundColor: null};
        r4 = env.p;
        r4 = r4[2];
        r4 = r4.surface;
        r1.backgroundColor = r4;
        r3 = r1;
      }
      r1 = env;
      r0[1] = r3;
      r1 = r1[1];
      if (r1) {
        r1 = r2.rowOffline;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  return make1926(void 0);
};
