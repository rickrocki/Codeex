// Metro 3010 · SessionTagSheet
module.exports = function(H) {
  // F3011
  function make3011(env) {
    return H.capture(function module3010(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_SessionTagSheet = make19175(scope);
      scope[7] = make19176(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SessionTagSheet = fn_SessionTagSheet;
      exports.default = void 0;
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
      const value13 = {center: null, card: null, title: null, caption: null, input: null, chips: null, chip: null, chipText: null, hint: null, actions: null, action: null, actionText: null};
      const value14 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 24};
      value13.center = value14;
      const value15 = {width: "100%", maxWidth: 420, borderRadius: 16, borderCurve: "continuous", borderWidth: null, padding: 16, gap: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value15.borderWidth = get_hairlineWidth;
      value13.card = value15;
      const value16 = {fontSize: 15, fontWeight: "700"};
      value13.title = value16;
      const value17 = {fontSize: 12, lineHeight: 18};
      value13.caption = value17;
      const value18 = {borderWidth: null, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 8, fontSize: 14};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value18.borderWidth = get_hairlineWidth2;
      value13.input = value18;
      const value19 = {flexDirection: "row", flexWrap: "wrap", gap: 6};
      value13.chips = value19;
      const value20 = {borderWidth: null, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 10, paddingVertical: 4};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value20.borderWidth = get_hairlineWidth3;
      value13.chip = value20;
      const value21 = {fontSize: 12};
      value13.chipText = value21;
      const value22 = {fontSize: 11, lineHeight: 16};
      value13.hint = value22;
      const value23 = {flexDirection: "row", justifyContent: "flex-end", gap: 8, marginTop: 4};
      value13.actions = value23;
      const value24 = {paddingHorizontal: 12, paddingVertical: 8};
      value13.action = value24;
      const value25 = {fontSize: 14, fontWeight: "600"};
      value13.actionText = value25;
      const value26 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[8] = value26;
      exports.default = fn_SessionTagSheet;
      return void 0;
    }, env);
  }

  // F19175 · SessionTagSheet
  function make19175(env) {
    return H.capture(function SessionTagSheet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r26 = H.scope(env);
            r6 = arg1;
            r23 = r7[0];
            r15 = r7[1];
            r8 = r15[7];
            r2 = void 0;
            r8 = Reflect.apply(r23, r2, [r8]);
            r8 = r8.c;
            r0 = 103;
            r8 = Reflect.apply(r8, r2, [r0]);
            r9 = r6.visible;
            r24 = r6.tagKeys;
            r26[0] = r24;
            r19 = r6.title;
            r12 = r6.onClose;
            r26[1] = r12;
            r6 = r15[8];
            r6 = Reflect.apply(r23, r2, [r6]);
            r6 = r6.useT;
            r14 = Reflect.apply(r6, r2, []);
            r6 = r15[9];
            r6 = Reflect.apply(r23, r2, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r2, []);
            r6 = r6.colors;
            r26[2] = r6;
            r10 = r15[10];
            r10 = Reflect.apply(r23, r2, [r10]);
            r10 = r10.useSessionTags;
            r13 = Reflect.apply(r10, r2, []);
            r10 = r24.length;
            r0 = 1;
            r5 = r10 > r0;
            r26[3] = r5;
            r10 = r8[0];
            if (!(r10 === r13)) { block = 190; continue; }
            r11 = r8[1];
            r10 = r24[0];
            if (!(r11 === r10)) { block = 190; continue; }
            r11 = r8[2];
            r10 = r24.length;
            if (!(r11 === r10)) { block = 190; continue; }
            r16 = r8[3];
            block = 262; continue;
          case 190:
            r10 = r24.length;
            if (r10 === r0) { block = 205; continue; }
            r10 = [];
            block = 226; continue;
          case 205:
            r11 = r24[0];
            r11 = r13[r11];
            r3 = null;
            if (!(r11 == r3)) { block = 223; continue; }
            r11 = [];
          case 223:
            r10 = r11;
          case 226:
            r1 = 0;
            r8[r1] = r13;
            r11 = r24[0];
            r8[r0] = r11;
            r11 = r24.length;
            r0 = 2;
            r8[r0] = r11;
            r0 = 3;
            r8[r0] = r10;
            r16 = r10;
          case 262:
            r10 = r8[4];
            if (!(r10 === r16)) { block = 276; continue; }
            r17 = r8[5];
            block = 307; continue;
          case 276:
            r11 = r16.join;
            r10 = ", ";
            r10 = Reflect.apply(r11, r16, [r10]);
            r0 = 4;
            r8[r0] = r16;
            r0 = 5;
            r8[r0] = r10;
            r17 = r10;
          case 307:
            r10 = r7[2];
            r11 = r10.useState;
            r18 = Reflect.apply(r11, r2, [r17]);
            r17 = r18;
            r11 = H.begin(r17);
            r18 = r17;
            step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
            r20 = r11;
            r3 = r20 === r2;
            r20 = void 0;
            if (r3) { block = 349; continue; }
            r20 = r18;
          case 349:
            r26[4] = r20;
            r27 = void 0;
            if (r3) { block = 383; continue; }
            step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
            r18 = r11;
            r4 = r18 === r2;
            r27 = void 0;
            r3 = r4;
            if (r4) { block = 383; continue; }
            r27 = r17;
            r3 = r4;
          case 383:
            r26[5] = r27;
            if (r3) { block = 393; continue; }
            H.close(r11, false);
          case 393:
            r11 = r8[6];
            if (!(r11 === r13)) { block = 407; continue; }
            r22 = r8[7];
            block = 460; continue;
          case 407:
            r11 = r15[11];
            r11 = Reflect.apply(r23, r2, [r11]);
            r11 = r11.allTags;
            r17 = Reflect.apply(r11, r2, [r13]);
            r11 = r17.slice;
            r1 = 8;
            r0 = 0;
            r11 = Reflect.apply(r11, r17, [r0, r1]);
            r0 = 6;
            r8[r0] = r13;
            r0 = 7;
            r8[r0] = r11;
            r22 = r11;
          case 460:
            r11 = r8[8];
            if (!(r11 === r5)) { block = 482; continue; }
            r11 = r8[9];
            if (!(r11 === r20)) { block = 482; continue; }
            r11 = r8[10];
            block = 543; continue;
          case 482:
            r3 = !r5;
            if (!r5) { block = 519; continue; }
            r13 = r15[12];
            r13 = Reflect.apply(r23, r2, [r13]);
            r13 = r13.parseTags;
            r13 = Reflect.apply(r13, r2, [r20]);
            r13 = r13.length;
            r0 = 0;
            r3 = r13 > r0;
          case 519:
            r0 = 8;
            r8[r0] = r5;
            r0 = 9;
            r8[r0] = r20;
            r0 = 10;
            r8[r0] = r3;
            r11 = r3;
          case 543:
            r26[6] = r11;
            r17 = r24.join;
            r13 = "\n";
            r17 = Reflect.apply(r17, r24, [r13]);
            r18 = r8[11];
            r13 = globalThis;
            r25 = H.globalValue("Symbol");
            r21 = r25.for;
            r13 = "react.memo_cache_sentinel";
            r13 = Reflect.apply(r21, r25, [r13]);
            if (r18 === r13) { block = 597; continue; }
            r13 = r8[11];
            block = 617; continue;
          case 597:
            r18 = {key: "", visible: false};
            r0 = 11;
            r8[r0] = r18;
            r13 = r18;
          case 617:
            r10 = r10.useState;
            r10 = Reflect.apply(r10, r2, [r13]);
            r21 = r10;
            r18 = H.begin(r21);
            r10 = r21;
            step = H.next(r18); if (step) { r13 = step.value; } else { r18 = r13 = void 0; };
            r10 = r18;
            r3 = r10 === r2;
            r10 = void 0;
            if (r3) { block = 655; continue; }
            r10 = r13;
          case 655:
            r13 = void 0;
            if (r3) { block = 685; continue; }
            step = H.next(r18); if (step) { r21 = step.value; } else { r18 = r21 = void 0; };
            r25 = r18;
            r4 = r25 === r2;
            r13 = void 0;
            r3 = r4;
            if (r4) { block = 685; continue; }
            r13 = r21;
            r3 = r4;
          case 685:
            if (r3) { block = 691; continue; }
            H.close(r18, false);
          case 691:
            r18 = r10.visible;
            if (!(r9 === r18)) { block = 712; continue; }
            if (!r9) { block = 753; continue; }
            r10 = r10.key;
            if (r10 === r17) { block = 753; continue; }
          case 712:
            r10 = {key: null, visible: null};
            r10.key = r17;
            r10.visible = r9;
            r10 = Reflect.apply(r13, r2, [r10]);
            if (!r9) { block = 753; continue; }
            r13 = r16.join;
            r10 = ", ";
            r10 = Reflect.apply(r13, r16, [r10]);
            r10 = Reflect.apply(r27, r2, [r10]);
          case 753:
            r10 = r8[12];
            if (!(r10 === r11)) { block = 799; continue; }
            r10 = r8[13];
            if (!(r10 === r5)) { block = 799; continue; }
            r10 = r8[14];
            if (!(r10 === r12)) { block = 799; continue; }
            r10 = r8[15];
            if (!(r10 === r24)) { block = 799; continue; }
            r10 = r8[16];
            if (!(r10 === r20)) { block = 799; continue; }
            r21 = r8[17];
            block = 849; continue;
          case 799:
            r10 = make30313(r26);
            r0 = 12;
            r8[r0] = r11;
            r0 = 13;
            r8[r0] = r5;
            r0 = 14;
            r8[r0] = r12;
            r0 = 15;
            r8[r0] = r24;
            r0 = 16;
            r8[r0] = r20;
            r0 = 17;
            r8[r0] = r10;
            r21 = r10;
          case 849:
            r10 = r8[18];
            if (!(r10 === r14)) { block = 863; continue; }
            r16 = r8[19];
            block = 889; continue;
          case 863:
            r10 = "drawer.tags.closeA11y";
            r10 = Reflect.apply(r14, r2, [r10]);
            r0 = 18;
            r8[r0] = r14;
            r0 = 19;
            r8[r0] = r10;
            r16 = r10;
          case 889:
            r10 = r8[20];
            if (!(r10 === r12)) { block = 911; continue; }
            r10 = r8[21];
            if (!(r10 === r16)) { block = 911; continue; }
            r10 = r8[22];
            block = 979; continue;
          case 911:
            r13 = r7[6];
            r18 = r13.jsx;
            r13 = r15[13];
            r13 = Reflect.apply(r23, r2, [r13]);
            r17 = r13.ModalBackdrop;
            r13 = {onDismiss: null, accessibilityLabel: null};
            r13.onDismiss = r12;
            r13.accessibilityLabel = r16;
            r13 = Reflect.apply(r18, r2, [r17, r13]);
            r0 = 20;
            r8[r0] = r12;
            r0 = 21;
            r8[r0] = r16;
            r0 = 22;
            r8[r0] = r13;
            r10 = r13;
          case 979:
            r16 = r8[23];
            r13 = r6.border;
            if (!(r16 === r13)) { block = 1011; continue; }
            r16 = r8[24];
            r13 = r6.surface;
            if (!(r16 === r13)) { block = 1011; continue; }
            r13 = r8[25];
            block = 1090; continue;
          case 1011:
            r16 = r7[8];
            r17 = r16.card;
            r16 = [];
            r16[0] = r17;
            r17 = {backgroundColor: null, borderColor: null};
            r18 = r6.surface;
            r17.backgroundColor = r18;
            r18 = r6.border;
            r17.borderColor = r18;
            r16[1] = r17;
            r17 = r6.border;
            r0 = 23;
            r8[r0] = r17;
            r17 = r6.surface;
            r0 = 24;
            r8[r0] = r17;
            r0 = 25;
            r8[r0] = r16;
            r13 = r16;
          case 1090:
            r17 = r8[26];
            r16 = r6.text;
            if (!(r17 === r16)) { block = 1109; continue; }
            r18 = r8[27];
            block = 1167; continue;
          case 1109:
            r16 = r7[8];
            r17 = r16.title;
            r16 = [];
            r16[0] = r17;
            r17 = {color: null};
            r25 = r6.text;
            r17.color = r25;
            r16[1] = r17;
            r17 = r6.text;
            r0 = 26;
            r8[r0] = r17;
            r0 = 27;
            r8[r0] = r16;
            r18 = r16;
          case 1167:
            r16 = r8[28];
            if (!(r16 === r5)) { block = 1210; continue; }
            r16 = r8[29];
            if (!(r16 === r14)) { block = 1210; continue; }
            r17 = r8[30];
            r16 = r24.length;
            if (!(r17 === r16)) { block = 1210; continue; }
            r16 = r8[31];
            if (!(r16 === r19)) { block = 1210; continue; }
            r17 = r8[32];
            block = 1296; continue;
          case 1210:
            if (r5) { block = 1228; continue; }
            r3 = null;
            r16 = r19;
            if (!(r16 == r3)) { block = 1226; continue; }
            r16 = "";
          case 1226:
            block = 1253; continue;
          case 1228:
            r28 = {count: null};
            r25 = r24.length;
            r28.count = r25;
            r25 = "drawer.select.countSessions";
            r16 = Reflect.apply(r14, r2, [r25, r28]);
          case 1253:
            r0 = 28;
            r8[r0] = r5;
            r0 = 29;
            r8[r0] = r14;
            r24 = r24.length;
            r0 = 30;
            r8[r0] = r24;
            r0 = 31;
            r8[r0] = r19;
            r0 = 32;
            r8[r0] = r16;
            r17 = r16;
          case 1296:
            r16 = r8[33];
            if (!(r16 === r18)) { block = 1318; continue; }
            r16 = r8[34];
            if (!(r16 === r17)) { block = 1318; continue; }
            r19 = r8[35];
            block = 1384; continue;
          case 1318:
            r16 = r7[6];
            r25 = r16.jsx;
            r16 = r7[5];
            r24 = r16.default;
            r16 = {style: null, numberOfLines: 1, children: null};
            r16.style = r18;
            r16.children = r17;
            r16 = Reflect.apply(r25, r2, [r24, r16]);
            r0 = 33;
            r8[r0] = r18;
            r0 = 34;
            r8[r0] = r17;
            r0 = 35;
            r8[r0] = r16;
            r19 = r16;
          case 1384:
            r17 = r8[36];
            r16 = r6.textMuted;
            if (!(r17 === r16)) { block = 1403; continue; }
            r17 = r8[37];
            block = 1462; continue;
          case 1403:
            r16 = r7[8];
            r18 = r16.caption;
            r16 = [];
            r16[0] = r18;
            r18 = {color: null};
            r24 = r6.textMuted;
            r18.color = r24;
            r16[1] = r18;
            r18 = r6.textMuted;
            r0 = 36;
            r8[r0] = r18;
            r0 = 37;
            r8[r0] = r16;
            r17 = r16;
          case 1462:
            r16 = r8[38];
            if (!(r16 === r14)) { block = 1476; continue; }
            r16 = r8[39];
            block = 1528; continue;
          case 1476:
            r18 = {count: null};
            r15 = r15[12];
            r15 = Reflect.apply(r23, r2, [r15]);
            r15 = r15.MAX_TAGS_PER_SESSION;
            r18.count = r15;
            r15 = "drawer.tags.caption";
            r15 = Reflect.apply(r14, r2, [r15, r18]);
            r0 = 38;
            r8[r0] = r14;
            r0 = 39;
            r8[r0] = r15;
            r16 = r15;
          case 1528:
            r15 = r8[40];
            if (!(r15 === r17)) { block = 1550; continue; }
            r15 = r8[41];
            if (!(r15 === r16)) { block = 1550; continue; }
            r18 = r8[42];
            block = 1612; continue;
          case 1550:
            r15 = r7[6];
            r24 = r15.jsx;
            r15 = r7[5];
            r23 = r15.default;
            r15 = {style: null, children: null};
            r15.style = r17;
            r15.children = r16;
            r15 = Reflect.apply(r24, r2, [r23, r15]);
            r0 = 40;
            r8[r0] = r17;
            r0 = 41;
            r8[r0] = r16;
            r0 = 42;
            r8[r0] = r15;
            r18 = r15;
          case 1612:
            r15 = r8[43];
            if (!(r15 === r14)) { block = 1626; continue; }
            r23 = r8[44];
            block = 1652; continue;
          case 1626:
            r15 = "drawer.tags.placeholder";
            r15 = Reflect.apply(r14, r2, [r15]);
            r0 = 43;
            r8[r0] = r14;
            r0 = 44;
            r8[r0] = r15;
            r23 = r15;
          case 1652:
            r16 = r8[45];
            r15 = r6.border;
            if (!(r16 === r15)) { block = 1684; continue; }
            r16 = r8[46];
            r15 = r6.text;
            if (!(r16 === r15)) { block = 1684; continue; }
            r16 = r8[47];
            block = 1764; continue;
          case 1684:
            r15 = r7[8];
            r17 = r15.input;
            r15 = [];
            r15[0] = r17;
            r17 = {color: null, borderColor: null};
            r24 = r6.text;
            r17.color = r24;
            r24 = r6.border;
            r17.borderColor = r24;
            r15[1] = r17;
            r17 = r6.border;
            r0 = 45;
            r8[r0] = r17;
            r17 = r6.text;
            r0 = 46;
            r8[r0] = r17;
            r0 = 47;
            r8[r0] = r15;
            r16 = r15;
          case 1764:
            r17 = r8[48];
            r15 = r6.placeholder;
            if (!(r17 === r15)) { block = 1815; continue; }
            r15 = r8[49];
            if (!(r15 === r21)) { block = 1815; continue; }
            r15 = r8[50];
            if (!(r15 === r23)) { block = 1815; continue; }
            r15 = r8[51];
            if (!(r15 === r16)) { block = 1815; continue; }
            r15 = r8[52];
            if (!(r15 === r20)) { block = 1815; continue; }
            r17 = r8[53];
            block = 1928; continue;
          case 1815:
            r15 = r7[6];
            r25 = r15.jsx;
            r15 = r7[4];
            r24 = r15.default;
            r15 = {value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, style: null, autoFocus: true, autoCorrect: false, returnKeyType: "done", onSubmitEditing: null};
            r15.value = r20;
            r15.onChangeText = r27;
            r15.placeholder = r23;
            r27 = r6.placeholder;
            r15.placeholderTextColor = r27;
            r15.style = r16;
            r15.onSubmitEditing = r21;
            r15 = Reflect.apply(r25, r2, [r24, r15]);
            r24 = r6.placeholder;
            r0 = 48;
            r8[r0] = r24;
            r0 = 49;
            r8[r0] = r21;
            r0 = 50;
            r8[r0] = r23;
            r0 = 51;
            r8[r0] = r16;
            r0 = 52;
            r8[r0] = r20;
            r0 = 53;
            r8[r0] = r15;
            r17 = r15;
          case 1928:
            r16 = r8[54];
            r15 = r6.border;
            if (!(r16 === r15)) { block = 1979; continue; }
            r16 = r8[55];
            r15 = r6.text;
            if (!(r16 === r15)) { block = 1979; continue; }
            r15 = r8[56];
            if (!(r15 === r22)) { block = 1979; continue; }
            r15 = r8[57];
            if (!(r15 === r20)) { block = 1979; continue; }
            r16 = r8[58];
            block = 2106; continue;
          case 1979:
            r15 = r22.length;
            r0 = 0;
            r5 = r15 > r0;
            r15 = null;
            if (!r5) { block = 2058; continue; }
            r23 = r7[6];
            r25 = r23.jsx;
            r23 = r7[3];
            r24 = r23.View;
            r23 = {style: null, children: null};
            r27 = r7[8];
            r27 = r27.chips;
            r23.style = r27;
            r27 = r22.map;
            r26 = make30314(r26);
            r26 = Reflect.apply(r27, r22, [r26]);
            r23.children = r26;
            r15 = Reflect.apply(r25, r2, [r24, r23]);
          case 2058:
            r23 = r6.border;
            r0 = 54;
            r8[r0] = r23;
            r23 = r6.text;
            r0 = 55;
            r8[r0] = r23;
            r0 = 56;
            r8[r0] = r22;
            r0 = 57;
            r8[r0] = r20;
            r0 = 58;
            r8[r0] = r15;
            r16 = r15;
          case 2106:
            r20 = r8[59];
            r15 = r6.textMuted;
            if (!(r20 === r15)) { block = 2125; continue; }
            r23 = r8[60];
            block = 2183; continue;
          case 2125:
            r15 = r7[8];
            r20 = r15.hint;
            r15 = [];
            r15[0] = r20;
            r20 = {color: null};
            r22 = r6.textMuted;
            r20.color = r22;
            r15[1] = r20;
            r20 = r6.textMuted;
            r0 = 59;
            r8[r0] = r20;
            r0 = 60;
            r8[r0] = r15;
            r23 = r15;
          case 2183:
            r15 = r8[61];
            if (!(r15 === r14)) { block = 2197; continue; }
            r22 = r8[62];
            block = 2223; continue;
          case 2197:
            r15 = "drawer.tags.searchHint";
            r15 = Reflect.apply(r14, r2, [r15]);
            r0 = 61;
            r8[r0] = r14;
            r0 = 62;
            r8[r0] = r15;
            r22 = r15;
          case 2223:
            r15 = r8[63];
            if (!(r15 === r23)) { block = 2245; continue; }
            r15 = r8[64];
            if (!(r15 === r22)) { block = 2245; continue; }
            r15 = r8[65];
            block = 2307; continue;
          case 2245:
            r20 = r7[6];
            r25 = r20.jsx;
            r20 = r7[5];
            r24 = r20.default;
            r20 = {style: null, children: null};
            r20.style = r23;
            r20.children = r22;
            r20 = Reflect.apply(r25, r2, [r24, r20]);
            r0 = 63;
            r8[r0] = r23;
            r0 = 64;
            r8[r0] = r22;
            r0 = 65;
            r8[r0] = r20;
            r15 = r20;
          case 2307:
            r22 = r8[66];
            r20 = r6.textMuted;
            if (!(r22 === r20)) { block = 2326; continue; }
            r24 = r8[67];
            block = 2385; continue;
          case 2326:
            r20 = r7[8];
            r22 = r20.actionText;
            r20 = [];
            r20[0] = r22;
            r22 = {color: null};
            r23 = r6.textMuted;
            r22.color = r23;
            r20[1] = r22;
            r22 = r6.textMuted;
            r0 = 66;
            r8[r0] = r22;
            r0 = 67;
            r8[r0] = r20;
            r24 = r20;
          case 2385:
            r20 = r8[68];
            if (!(r20 === r14)) { block = 2399; continue; }
            r22 = r8[69];
            block = 2425; continue;
          case 2399:
            r20 = "common.cancel";
            r20 = Reflect.apply(r14, r2, [r20]);
            r0 = 68;
            r8[r0] = r14;
            r0 = 69;
            r8[r0] = r20;
            r22 = r20;
          case 2425:
            r20 = r8[70];
            if (!(r20 === r24)) { block = 2447; continue; }
            r20 = r8[71];
            if (!(r20 === r22)) { block = 2447; continue; }
            r23 = r8[72];
            block = 2509; continue;
          case 2447:
            r20 = r7[6];
            r26 = r20.jsx;
            r20 = r7[5];
            r25 = r20.default;
            r20 = {style: null, children: null};
            r20.style = r24;
            r20.children = r22;
            r20 = Reflect.apply(r26, r2, [r25, r20]);
            r0 = 70;
            r8[r0] = r24;
            r0 = 71;
            r8[r0] = r22;
            r0 = 72;
            r8[r0] = r20;
            r23 = r20;
          case 2509:
            r20 = r8[73];
            if (!(r20 === r12)) { block = 2531; continue; }
            r20 = r8[74];
            if (!(r20 === r23)) { block = 2531; continue; }
            r20 = r8[75];
            block = 2611; continue;
          case 2531:
            r22 = r7[6];
            r25 = r22.jsx;
            r22 = r7[3];
            r24 = r22.TouchableOpacity;
            r22 = {onPress: null, style: null, children: null};
            r22.onPress = r12;
            r26 = r7[8];
            r26 = r26.action;
            r22.style = r26;
            r22.children = r23;
            r22 = Reflect.apply(r25, r2, [r24, r22]);
            r0 = 73;
            r8[r0] = r12;
            r0 = 74;
            r8[r0] = r23;
            r0 = 75;
            r8[r0] = r22;
            r20 = r22;
          case 2611:
            r5 = !r11;
            if (r11) { block = 2624; continue; }
            r11 = r6.textMuted;
            block = 2629; continue;
          case 2624:
            r11 = r6.accent;
          case 2629:
            r6 = r8[76];
            if (!(r6 === r11)) { block = 2643; continue; }
            r22 = r8[77];
            block = 2692; continue;
          case 2643:
            r6 = r7[8];
            r23 = r6.actionText;
            r6 = [];
            r6[0] = r23;
            r23 = {color: null};
            r23.color = r11;
            r6[1] = r23;
            r0 = 76;
            r8[r0] = r11;
            r0 = 77;
            r8[r0] = r6;
            r22 = r6;
          case 2692:
            r6 = r8[78];
            if (!(r6 === r14)) { block = 2706; continue; }
            r11 = r8[79];
            block = 2732; continue;
          case 2706:
            r6 = "common.save";
            r6 = Reflect.apply(r14, r2, [r6]);
            r0 = 78;
            r8[r0] = r14;
            r0 = 79;
            r8[r0] = r6;
            r11 = r6;
          case 2732:
            r6 = r8[80];
            if (!(r6 === r22)) { block = 2754; continue; }
            r6 = r8[81];
            if (!(r6 === r11)) { block = 2754; continue; }
            r14 = r8[82];
            block = 2816; continue;
          case 2754:
            r6 = r7[6];
            r24 = r6.jsx;
            r6 = r7[5];
            r23 = r6.default;
            r6 = {style: null, children: null};
            r6.style = r22;
            r6.children = r11;
            r6 = Reflect.apply(r24, r2, [r23, r6]);
            r0 = 80;
            r8[r0] = r22;
            r0 = 81;
            r8[r0] = r11;
            r0 = 82;
            r8[r0] = r6;
            r14 = r6;
          case 2816:
            r6 = r8[83];
            if (!(r6 === r21)) { block = 2846; continue; }
            r6 = r8[84];
            if (!(r6 === r5)) { block = 2846; continue; }
            r6 = r8[85];
            if (!(r6 === r14)) { block = 2846; continue; }
            r11 = r8[86];
            block = 2937; continue;
          case 2846:
            r6 = r7[6];
            r23 = r6.jsx;
            r6 = r7[3];
            r22 = r6.TouchableOpacity;
            r6 = {onPress: null, disabled: null, style: null, children: null};
            r6.onPress = r21;
            r6.disabled = r5;
            r24 = r7[8];
            r24 = r24.action;
            r6.style = r24;
            r6.children = r14;
            r6 = Reflect.apply(r23, r2, [r22, r6]);
            r0 = 83;
            r8[r0] = r21;
            r0 = 84;
            r8[r0] = r5;
            r0 = 85;
            r8[r0] = r14;
            r0 = 86;
            r8[r0] = r6;
            r11 = r6;
          case 2937:
            r6 = r8[87];
            if (!(r6 === r20)) { block = 2959; continue; }
            r6 = r8[88];
            if (!(r6 === r11)) { block = 2959; continue; }
            r14 = r8[89];
            block = 3043; continue;
          case 2959:
            r6 = r7[6];
            r22 = r6.jsxs;
            r6 = r7[3];
            r21 = r6.View;
            r6 = {style: null, children: null};
            r23 = r7[8];
            r23 = r23.actions;
            r6.style = r23;
            r23 = [];
            r23[0] = r20;
            r23[1] = r11;
            r6.children = r23;
            r6 = Reflect.apply(r22, r2, [r21, r6]);
            r0 = 87;
            r8[r0] = r20;
            r0 = 88;
            r8[r0] = r11;
            r0 = 89;
            r8[r0] = r6;
            r14 = r6;
          case 3043:
            r6 = r8[90];
            if (!(r6 === r19)) { block = 3108; continue; }
            r6 = r8[91];
            if (!(r6 === r18)) { block = 3108; continue; }
            r6 = r8[92];
            if (!(r6 === r17)) { block = 3108; continue; }
            r6 = r8[93];
            if (!(r6 === r16)) { block = 3108; continue; }
            r6 = r8[94];
            if (!(r6 === r15)) { block = 3108; continue; }
            r6 = r8[95];
            if (!(r6 === r14)) { block = 3108; continue; }
            r6 = r8[96];
            if (!(r6 === r13)) { block = 3108; continue; }
            r11 = r8[97];
            block = 3273; continue;
          case 3108:
            r23 = r7[6];
            r21 = r23.jsx;
            r22 = r7[3];
            r20 = r22.View;
            r6 = {style: null, pointerEvents: "box-none", children: null};
            r24 = r7[8];
            r24 = r24.center;
            r6.style = r24;
            r24 = r23.jsxs;
            r23 = r22.View;
            r22 = {style: null, children: null};
            r22.style = r13;
            r25 = [];
            r25[0] = r19;
            r25[1] = r18;
            r25[2] = r17;
            r25[3] = r16;
            r25[4] = r15;
            r25[5] = r14;
            r22.children = r25;
            r22 = Reflect.apply(r24, r2, [r23, r22]);
            r6.children = r22;
            r6 = Reflect.apply(r21, r2, [r20, r6]);
            r0 = 90;
            r8[r0] = r19;
            r0 = 91;
            r8[r0] = r18;
            r0 = 92;
            r8[r0] = r17;
            r0 = 93;
            r8[r0] = r16;
            r0 = 94;
            r8[r0] = r15;
            r0 = 95;
            r8[r0] = r14;
            r0 = 96;
            r8[r0] = r13;
            r0 = 97;
            r8[r0] = r6;
            r11 = r6;
          case 3273:
            r6 = r8[98];
            if (!(r6 === r12)) { block = 3311; continue; }
            r6 = r8[99];
            if (!(r6 === r11)) { block = 3311; continue; }
            r6 = r8[100];
            if (!(r6 === r10)) { block = 3311; continue; }
            r6 = r8[101];
            if (!(r6 === r9)) { block = 3311; continue; }
            r6 = r8[102];
            block = 3408; continue;
          case 3311:
            r13 = r7[6];
            r14 = r13.jsxs;
            r7 = r7[3];
            r13 = r7.Modal;
            r7 = {visible: null, transparent: true, animationType: "fade", onRequestClose: null, children: null};
            r7.visible = r9;
            r7.onRequestClose = r12;
            r15 = [];
            r15[0] = r10;
            r15[1] = r11;
            r7.children = r15;
            r7 = Reflect.apply(r14, r2, [r13, r7]);
            r0 = 98;
            r8[r0] = r12;
            r0 = 99;
            r8[r0] = r11;
            r0 = 100;
            r8[r0] = r10;
            r0 = 101;
            r8[r0] = r9;
            r0 = 102;
            r8[r0] = r7;
            r6 = r7;
          case 3408:
            return r6;
        }
      }
    }, env);
  }

  // F19176 · _temp
  function make19176(env) {
    return H.capture(function _temp(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F30313 · t6
  function make30313(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[6];
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r1 = r2[3];
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[11];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      if (!(r1)) {
        r6 = r3.setSessionTags;
        r4 = r2[0];
        r5 = r4[0];
        r4 = r2[4];
        r4 = Reflect.apply(r6, r0, [r5, r4]);
      } else {
        r5 = r3.addSessionTags;
        r4 = r2[0];
        r3 = r2[4];
        r3 = Reflect.apply(r5, r0, [r4, r3]);
      }
      r2 = r2[1];
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F30314
  function make30314(env) {
    return H.capture(function fn30314(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_TouchableOpacity = value2.TouchableOpacity;
      const value3 = {style: null, onPress: null, children: null};
      const value4 = get_p[8];
      const get_chip = value4.chip;
      const value5 = [];
      value5[0] = get_chip;
      const value6 = {borderColor: null};
      const value7 = env[2];
      const get_border = value7.border;
      value6.borderColor = get_border;
      value5[1] = value6;
      value3.style = value5;
      value3.onPress = make35814(scope);
      const get_jsx2 = value.jsx;
      const value8 = get_p[5];
      const get_default = value8.default;
      const value9 = {style: null, children: null};
      const get_chipText = value4.chipText;
      const value10 = [];
      value10[0] = get_chipText;
      const value11 = {color: null};
      const get_text = value7.text;
      value11.color = get_text;
      value10[1] = value11;
      value9.style = value10;
      value9.children = arg1;
      const value12 = get_jsx2(get_default, value9);
      value3.children = value12;
      return get_jsx(get_TouchableOpacity, value3, arg1);
    }, env);
  }

  // F35814 · onPress
  function make35814(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env.p;
      r5 = r3[4];
      r4 = r5.split;
      r2 = new RegExp("[,，、\\s]+", "");
      r5 = Reflect.apply(r4, r5, [r2]);
      r4 = r5.map;
      r2 = env.p.p;
      r2 = r2[7];
      r5 = Reflect.apply(r4, r5, [r2]);
      r4 = r5.filter;
      r2 = globalThis;
      r2 = H.globalValue("Boolean");
      r4 = Reflect.apply(r4, r5, [r2]);
      r5 = r4.includes;
      r2 = env;
      r2 = r2[0];
      r5 = Reflect.apply(r5, r4, [r2]);
      if (!(r5)) {
        r3 = r3[5];
        r5 = [];
        r6 = 0;
        r8 = r5;
        r7 = r4;
        r0 = H.append(r8, r7, r6);
        H.own(r5, r0, r2, true);
        r4 = r5.join;
        r2 = ", ";
        r2 = Reflect.apply(r4, r5, [r2]);
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make3011(void 0);
};
