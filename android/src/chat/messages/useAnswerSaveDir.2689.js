// Metro 2689 · useAnswerSaveDir
module.exports = function(H) {
  // F2690
  function make2690(env) {
    return H.capture(function module2689(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AnswerSaveDirProvider = make17953(scope);
      exports.SaveAnswerSheet = make17955(scope);
      exports.useAnswerSaveDir = make17954(scope);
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
      const value13 = ["markdown", "text"];
      scope[7] = value13;
      const value14 = {markdown: "notes.write.markdown", text: "notes.write.text"};
      scope[8] = value14;
      const get_createContext = value4.createContext;
      const value15 = get_createContext("");
      scope[9] = value15;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {center: null, card: null, title: null, caption: null, label: null, input: null, formats: null, chip: null, chipText: null, error: null, actions: null, action: null, actionText: null};
      const value17 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 24};
      value16.center = value17;
      const value18 = {width: "100%", maxWidth: 420, borderRadius: 16, borderCurve: "continuous", borderWidth: null, padding: 16, gap: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value18.borderWidth = get_hairlineWidth;
      value16.card = value18;
      const value19 = {fontSize: 15, fontWeight: "700"};
      value16.title = value19;
      const value20 = {fontSize: 12, lineHeight: 18};
      value16.caption = value20;
      const value21 = {fontSize: 12, lineHeight: 18};
      value16.label = value21;
      const value22 = {borderWidth: null, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 8, fontSize: 14};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value22.borderWidth = get_hairlineWidth2;
      value16.input = value22;
      const value23 = {flexDirection: "row", gap: 6};
      value16.formats = value23;
      const value24 = {borderWidth: null, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 10, paddingVertical: 4};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value24.borderWidth = get_hairlineWidth3;
      value16.chip = value24;
      const value25 = {fontSize: 12};
      value16.chipText = value25;
      const value26 = {fontSize: 12, lineHeight: 18};
      value16.error = value26;
      const value27 = {flexDirection: "row", justifyContent: "flex-end", gap: 8, marginTop: 4};
      value16.actions = value27;
      const value28 = {paddingHorizontal: 12, paddingVertical: 8};
      value16.action = value28;
      const value29 = {fontSize: 14, fontWeight: "600"};
      value16.actionText = value29;
      const value30 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[10] = value30;
      return void 0;
    }, env);
  }

  // F17953 · AnswerSaveDirProvider
  function make17953(env) {
    return H.capture(function AnswerSaveDirProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[7];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.cwd;
            r6 = r2.children;
            r2 = r4[0];
            if (!(r2 === r6)) { block = 71; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 71; continue; }
            r2 = r4[2];
            block = 133; continue;
          case 71:
            r7 = r3[6];
            r8 = r7.jsx;
            r3 = r3[9];
            r7 = r3.Provider;
            r3 = {value: null, children: null};
            r3.value = r5;
            r3.children = r6;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 133:
            return r2;
        }
      }
    }, env);
  }

  // F17954 · useAnswerSaveDir
  function make17954(env) {
    return H.capture(function useAnswerSaveDir() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[9];
      return get_useContext(value2);
    }, env);
  }

  // F17955 · SaveAnswerSheet
  function make17955(env) {
    return H.capture(function SaveAnswerSheet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r13 = H.scope(env);
            r9 = arg1;
            r16 = r5[0];
            r11 = r5[1];
            r4 = r11[7];
            r1 = void 0;
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.c;
            r0 = 111;
            r6 = Reflect.apply(r4, r1, [r0]);
            r7 = r9.visible;
            r8 = r9.content;
            r18 = r9.defaultDir;
            r4 = r9.saving;
            r21 = r9.errorText;
            r10 = r9.onClose;
            r15 = r9.onConfirm;
            r13[0] = r15;
            r24 = false;
            if (r4 === r1) { block = 96; continue; }
            r24 = r4;
          case 96:
            r4 = r11[8];
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.useT;
            r12 = Reflect.apply(r4, r1, []);
            r13[1] = r12;
            r4 = r11[9];
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r4 = r4.colors;
            r13[2] = r4;
            r19 = r5[2];
            r9 = r19.useState;
            r17 = Reflect.apply(r9, r1, [r18]);
            r14 = r17;
            r9 = H.begin(r14);
            r17 = r14;
            step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
            r20 = r9;
            r2 = r20 === r1;
            r25 = void 0;
            if (r2) { block = 187; continue; }
            r25 = r17;
          case 187:
            r13[3] = r25;
            r28 = void 0;
            if (r2) { block = 221; continue; }
            step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
            r17 = r9;
            r3 = r17 === r1;
            r28 = void 0;
            r2 = r3;
            if (r3) { block = 221; continue; }
            r28 = r14;
            r2 = r3;
          case 221:
            if (r2) { block = 227; continue; }
            H.close(r9, false);
          case 227:
            r9 = r19.useState;
            r17 = "markdown";
            r9 = Reflect.apply(r9, r1, [r17]);
            r22 = r9;
            r20 = H.begin(r22);
            r9 = r22;
            step = H.next(r20); if (step) { r9 = step.value; } else { r20 = r9 = void 0; };
            r14 = r20;
            r2 = r14 === r1;
            r14 = void 0;
            if (r2) { block = 269; continue; }
            r14 = r9;
          case 269:
            r13[4] = r14;
            r9 = void 0;
            if (r2) { block = 303; continue; }
            step = H.next(r20); if (step) { r22 = step.value; } else { r20 = r22 = void 0; };
            r23 = r20;
            r3 = r23 === r1;
            r9 = void 0;
            r2 = r3;
            if (r3) { block = 303; continue; }
            r9 = r22;
            r2 = r3;
          case 303:
            r13[5] = r9;
            if (r2) { block = 313; continue; }
            H.close(r20, false);
          case 313:
            r19 = r19.useState;
            r19 = Reflect.apply(r19, r1, [r7]);
            r23 = r19;
            r22 = H.begin(r23);
            r19 = r23;
            step = H.next(r22); if (step) { r19 = step.value; } else { r22 = r19 = void 0; };
            r20 = r22;
            r2 = r20 === r1;
            r20 = void 0;
            if (r2) { block = 351; continue; }
            r20 = r19;
          case 351:
            r19 = void 0;
            if (r2) { block = 381; continue; }
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r26 = r22;
            r3 = r26 === r1;
            r19 = void 0;
            r2 = r3;
            if (r3) { block = 381; continue; }
            r19 = r23;
            r2 = r3;
          case 381:
            if (r2) { block = 387; continue; }
            H.close(r22, false);
          case 387:
            if (r7 === r20) { block = 409; continue; }
            r19 = Reflect.apply(r19, r1, [r7]);
            if (!r7) { block = 409; continue; }
            r18 = Reflect.apply(r28, r1, [r18]);
            r9 = Reflect.apply(r9, r1, [r17]);
          case 409:
            r9 = r6[0];
            if (!(r9 === r8)) { block = 439; continue; }
            r9 = r6[1];
            if (!(r9 === r14)) { block = 439; continue; }
            r9 = r6[2];
            if (!(r9 === r7)) { block = 439; continue; }
            r17 = r6[3];
            block = 497; continue;
          case 439:
            r9 = "";
            if (!r7) { block = 467; continue; }
            r18 = r11[10];
            r18 = Reflect.apply(r16, r1, [r18]);
            r18 = r18.suggestedFileName;
            r9 = Reflect.apply(r18, r1, [r8, r14]);
          case 467:
            r0 = 0;
            r6[r0] = r8;
            r0 = 1;
            r6[r0] = r14;
            r0 = 2;
            r6[r0] = r7;
            r0 = 3;
            r6[r0] = r9;
            r17 = r9;
          case 497:
            r13[6] = r17;
            r9 = r6[4];
            if (!(r9 === r8)) { block = 523; continue; }
            r9 = r6[5];
            if (!(r9 === r24)) { block = 523; continue; }
            r9 = r6[6];
            block = 570; continue;
          case 523:
            r18 = r8.trim;
            r19 = Reflect.apply(r18, r8, []);
            r18 = "";
            r2 = r19 !== r18;
            if (!r2) { block = 546; continue; }
            r2 = !r24;
          case 546:
            r0 = 4;
            r6[r0] = r8;
            r0 = 5;
            r6[r0] = r24;
            r0 = 6;
            r6[r0] = r2;
            r9 = r2;
          case 570:
            r13[7] = r9;
            r8 = r6[7];
            if (!(r8 === r9)) { block = 620; continue; }
            r8 = r6[8];
            if (!(r8 === r25)) { block = 620; continue; }
            r8 = r6[9];
            if (!(r8 === r17)) { block = 620; continue; }
            r8 = r6[10];
            if (!(r8 === r14)) { block = 620; continue; }
            r8 = r6[11];
            if (!(r8 === r15)) { block = 620; continue; }
            r22 = r6[12];
            block = 670; continue;
          case 620:
            r8 = make28438(r13);
            r0 = 7;
            r6[r0] = r9;
            r0 = 8;
            r6[r0] = r25;
            r0 = 9;
            r6[r0] = r17;
            r0 = 10;
            r6[r0] = r14;
            r0 = 11;
            r6[r0] = r15;
            r0 = 12;
            r6[r0] = r8;
            r22 = r8;
          case 670:
            r8 = r6[13];
            if (!(r8 === r12)) { block = 684; continue; }
            r15 = r6[14];
            block = 710; continue;
          case 684:
            r8 = "common.cancel";
            r8 = Reflect.apply(r12, r1, [r8]);
            r0 = 13;
            r6[r0] = r12;
            r0 = 14;
            r6[r0] = r8;
            r15 = r8;
          case 710:
            r8 = r6[15];
            if (!(r8 === r10)) { block = 732; continue; }
            r8 = r6[16];
            if (!(r8 === r15)) { block = 732; continue; }
            r8 = r6[17];
            block = 800; continue;
          case 732:
            r18 = r5[6];
            r18 = r18.jsx;
            r11 = r11[11];
            r11 = Reflect.apply(r16, r1, [r11]);
            r16 = r11.ModalBackdrop;
            r11 = {onDismiss: null, accessibilityLabel: null};
            r11.onDismiss = r10;
            r11.accessibilityLabel = r15;
            r11 = Reflect.apply(r18, r1, [r16, r11]);
            r0 = 15;
            r6[r0] = r10;
            r0 = 16;
            r6[r0] = r15;
            r0 = 17;
            r6[r0] = r11;
            r8 = r11;
          case 800:
            r15 = r6[18];
            r11 = r4.border;
            if (!(r15 === r11)) { block = 832; continue; }
            r15 = r6[19];
            r11 = r4.surface;
            if (!(r15 === r11)) { block = 832; continue; }
            r11 = r6[20];
            block = 911; continue;
          case 832:
            r15 = r5[10];
            r16 = r15.card;
            r15 = [];
            r15[0] = r16;
            r16 = {backgroundColor: null, borderColor: null};
            r18 = r4.surface;
            r16.backgroundColor = r18;
            r18 = r4.border;
            r16.borderColor = r18;
            r15[1] = r16;
            r16 = r4.border;
            r0 = 18;
            r6[r0] = r16;
            r16 = r4.surface;
            r0 = 19;
            r6[r0] = r16;
            r0 = 20;
            r6[r0] = r15;
            r11 = r15;
          case 911:
            r16 = r6[21];
            r15 = r4.text;
            if (!(r16 === r15)) { block = 930; continue; }
            r18 = r6[22];
            block = 988; continue;
          case 930:
            r15 = r5[10];
            r16 = r15.title;
            r15 = [];
            r15[0] = r16;
            r16 = {color: null};
            r19 = r4.text;
            r16.color = r19;
            r15[1] = r16;
            r16 = r4.text;
            r0 = 21;
            r6[r0] = r16;
            r0 = 22;
            r6[r0] = r15;
            r18 = r15;
          case 988:
            r15 = r6[23];
            if (!(r15 === r12)) { block = 1002; continue; }
            r16 = r6[24];
            block = 1028; continue;
          case 1002:
            r15 = "notes.write.action";
            r15 = Reflect.apply(r12, r1, [r15]);
            r0 = 23;
            r6[r0] = r12;
            r0 = 24;
            r6[r0] = r15;
            r16 = r15;
          case 1028:
            r15 = r6[25];
            if (!(r15 === r18)) { block = 1050; continue; }
            r15 = r6[26];
            if (!(r15 === r16)) { block = 1050; continue; }
            r19 = r6[27];
            block = 1116; continue;
          case 1050:
            r15 = r5[6];
            r23 = r15.jsx;
            r15 = r5[5];
            r20 = r15.default;
            r15 = {style: null, numberOfLines: 1, children: null};
            r15.style = r18;
            r15.children = r16;
            r15 = Reflect.apply(r23, r1, [r20, r15]);
            r0 = 25;
            r6[r0] = r18;
            r0 = 26;
            r6[r0] = r16;
            r0 = 27;
            r6[r0] = r15;
            r19 = r15;
          case 1116:
            r16 = r6[28];
            r15 = r4.textMuted;
            if (!(r16 === r15)) { block = 1135; continue; }
            r16 = r6[29];
            block = 1194; continue;
          case 1135:
            r15 = r5[10];
            r18 = r15.caption;
            r15 = [];
            r15[0] = r18;
            r18 = {color: null};
            r20 = r4.textMuted;
            r18.color = r20;
            r15[1] = r18;
            r18 = r4.textMuted;
            r0 = 28;
            r6[r0] = r18;
            r0 = 29;
            r6[r0] = r15;
            r16 = r15;
          case 1194:
            r15 = r6[30];
            if (!(r15 === r17)) { block = 1216; continue; }
            r15 = r6[31];
            if (!(r15 === r16)) { block = 1216; continue; }
            r18 = r6[32];
            block = 1282; continue;
          case 1216:
            r15 = r5[6];
            r23 = r15.jsx;
            r15 = r5[5];
            r20 = r15.default;
            r15 = {style: null, numberOfLines: 1, children: null};
            r15.style = r16;
            r15.children = r17;
            r15 = Reflect.apply(r23, r1, [r20, r15]);
            r0 = 30;
            r6[r0] = r17;
            r0 = 31;
            r6[r0] = r16;
            r0 = 32;
            r6[r0] = r15;
            r18 = r15;
          case 1282:
            r16 = r6[33];
            r15 = r4.textSecondary;
            if (!(r16 === r15)) { block = 1301; continue; }
            r20 = r6[34];
            block = 1359; continue;
          case 1301:
            r15 = r5[10];
            r16 = r15.label;
            r15 = [];
            r15[0] = r16;
            r16 = {color: null};
            r17 = r4.textSecondary;
            r16.color = r17;
            r15[1] = r16;
            r16 = r4.textSecondary;
            r0 = 33;
            r6[r0] = r16;
            r0 = 34;
            r6[r0] = r15;
            r20 = r15;
          case 1359:
            r15 = r6[35];
            if (!(r15 === r12)) { block = 1373; continue; }
            r16 = r6[36];
            block = 1399; continue;
          case 1373:
            r15 = "notes.write.path";
            r15 = Reflect.apply(r12, r1, [r15]);
            r0 = 35;
            r6[r0] = r12;
            r0 = 36;
            r6[r0] = r15;
            r16 = r15;
          case 1399:
            r15 = r6[37];
            if (!(r15 === r20)) { block = 1421; continue; }
            r15 = r6[38];
            if (!(r15 === r16)) { block = 1421; continue; }
            r17 = r6[39];
            block = 1483; continue;
          case 1421:
            r15 = r5[6];
            r26 = r15.jsx;
            r15 = r5[5];
            r23 = r15.default;
            r15 = {style: null, children: null};
            r15.style = r20;
            r15.children = r16;
            r15 = Reflect.apply(r26, r1, [r23, r15]);
            r0 = 37;
            r6[r0] = r20;
            r0 = 38;
            r6[r0] = r16;
            r0 = 39;
            r6[r0] = r15;
            r17 = r15;
          case 1483:
            r15 = r6[40];
            if (!(r15 === r12)) { block = 1497; continue; }
            r23 = r6[41];
            block = 1523; continue;
          case 1497:
            r15 = "notes.write.path";
            r15 = Reflect.apply(r12, r1, [r15]);
            r0 = 40;
            r6[r0] = r12;
            r0 = 41;
            r6[r0] = r15;
            r23 = r15;
          case 1523:
            r16 = r6[42];
            r15 = r4.border;
            if (!(r16 === r15)) { block = 1555; continue; }
            r16 = r6[43];
            r15 = r4.text;
            if (!(r16 === r15)) { block = 1555; continue; }
            r20 = r6[44];
            block = 1635; continue;
          case 1555:
            r15 = r5[10];
            r16 = r15.input;
            r15 = [];
            r15[0] = r16;
            r16 = {color: null, borderColor: null};
            r26 = r4.text;
            r16.color = r26;
            r26 = r4.border;
            r16.borderColor = r26;
            r15[1] = r16;
            r16 = r4.border;
            r0 = 42;
            r6[r0] = r16;
            r16 = r4.text;
            r0 = 43;
            r6[r0] = r16;
            r0 = 44;
            r6[r0] = r15;
            r20 = r15;
          case 1635:
            r16 = r6[45];
            r15 = r4.placeholder;
            if (!(r16 === r15)) { block = 1678; continue; }
            r15 = r6[46];
            if (!(r15 === r25)) { block = 1678; continue; }
            r15 = r6[47];
            if (!(r15 === r23)) { block = 1678; continue; }
            r15 = r6[48];
            if (!(r15 === r20)) { block = 1678; continue; }
            r16 = r6[49];
            block = 1780; continue;
          case 1678:
            r15 = r5[6];
            r27 = r15.jsx;
            r15 = r5[4];
            r26 = r15.default;
            r15 = {value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, style: null, autoCapitalize: "none", autoCorrect: false, returnKeyType: "done"};
            r15.value = r25;
            r15.onChangeText = r28;
            r15.placeholder = r23;
            r28 = r4.placeholder;
            r15.placeholderTextColor = r28;
            r15.style = r20;
            r15 = Reflect.apply(r27, r1, [r26, r15]);
            r26 = r4.placeholder;
            r0 = 45;
            r6[r0] = r26;
            r0 = 46;
            r6[r0] = r25;
            r0 = 47;
            r6[r0] = r23;
            r0 = 48;
            r6[r0] = r20;
            r0 = 49;
            r6[r0] = r15;
            r16 = r15;
          case 1780:
            r20 = r6[50];
            r15 = r4.textSecondary;
            if (!(r20 === r15)) { block = 1799; continue; }
            r25 = r6[51];
            block = 1857; continue;
          case 1799:
            r15 = r5[10];
            r20 = r15.label;
            r15 = [];
            r15[0] = r20;
            r20 = {color: null};
            r23 = r4.textSecondary;
            r20.color = r23;
            r15[1] = r20;
            r20 = r4.textSecondary;
            r0 = 50;
            r6[r0] = r20;
            r0 = 51;
            r6[r0] = r15;
            r25 = r15;
          case 1857:
            r15 = r6[52];
            if (!(r15 === r12)) { block = 1871; continue; }
            r23 = r6[53];
            block = 1897; continue;
          case 1871:
            r15 = "notes.write.format";
            r15 = Reflect.apply(r12, r1, [r15]);
            r0 = 52;
            r6[r0] = r12;
            r0 = 53;
            r6[r0] = r15;
            r23 = r15;
          case 1897:
            r15 = r6[54];
            if (!(r15 === r25)) { block = 1919; continue; }
            r15 = r6[55];
            if (!(r15 === r23)) { block = 1919; continue; }
            r15 = r6[56];
            block = 1981; continue;
          case 1919:
            r20 = r5[6];
            r27 = r20.jsx;
            r20 = r5[5];
            r26 = r20.default;
            r20 = {style: null, children: null};
            r20.style = r25;
            r20.children = r23;
            r20 = Reflect.apply(r27, r1, [r26, r20]);
            r0 = 54;
            r6[r0] = r25;
            r0 = 55;
            r6[r0] = r23;
            r0 = 56;
            r6[r0] = r20;
            r15 = r20;
          case 1981:
            r23 = r6[57];
            r20 = r4.accent;
            if (!(r23 === r20)) { block = 2042; continue; }
            r23 = r6[58];
            r20 = r4.border;
            if (!(r23 === r20)) { block = 2042; continue; }
            r23 = r6[59];
            r20 = r4.text;
            if (!(r23 === r20)) { block = 2042; continue; }
            r20 = r6[60];
            if (!(r20 === r14)) { block = 2042; continue; }
            r20 = r6[61];
            if (!(r20 === r12)) { block = 2042; continue; }
            r20 = r6[62];
            block = 2121; continue;
          case 2042:
            r25 = r5[7];
            r23 = r25.map;
            r13 = make28439(r13);
            r13 = Reflect.apply(r23, r25, [r13]);
            r23 = r4.accent;
            r0 = 57;
            r6[r0] = r23;
            r23 = r4.border;
            r0 = 58;
            r6[r0] = r23;
            r23 = r4.text;
            r0 = 59;
            r6[r0] = r23;
            r0 = 60;
            r6[r0] = r14;
            r0 = 61;
            r6[r0] = r12;
            r0 = 62;
            r6[r0] = r13;
            r20 = r13;
          case 2121:
            r13 = r6[63];
            if (!(r13 === r20)) { block = 2135; continue; }
            r14 = r6[64];
            block = 2200; continue;
          case 2135:
            r13 = r5[6];
            r25 = r13.jsx;
            r13 = r5[3];
            r23 = r13.View;
            r13 = {style: null, children: null};
            r26 = r5[10];
            r26 = r26.formats;
            r13.style = r26;
            r13.children = r20;
            r13 = Reflect.apply(r25, r1, [r23, r13]);
            r0 = 63;
            r6[r0] = r20;
            r0 = 64;
            r6[r0] = r13;
            r14 = r13;
          case 2200:
            r20 = r6[65];
            r13 = r4.error;
            if (!(r20 === r13)) { block = 2227; continue; }
            r13 = r6[66];
            if (!(r13 === r21)) { block = 2227; continue; }
            r13 = r6[67];
            block = 2335; continue;
          case 2227:
            r20 = null;
            if (!r21) { block = 2306; continue; }
            r23 = r5[6];
            r26 = r23.jsx;
            r23 = r5[5];
            r25 = r23.default;
            r23 = {style: null, children: null};
            r27 = r5[10];
            r28 = r27.error;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r29 = r4.error;
            r28.color = r29;
            r27[1] = r28;
            r23.style = r27;
            r23.children = r21;
            r20 = Reflect.apply(r26, r1, [r25, r23]);
          case 2306:
            r23 = r4.error;
            r0 = 65;
            r6[r0] = r23;
            r0 = 66;
            r6[r0] = r21;
            r0 = 67;
            r6[r0] = r20;
            r13 = r20;
          case 2335:
            r21 = r6[68];
            r20 = r4.textMuted;
            if (!(r21 === r20)) { block = 2354; continue; }
            r25 = r6[69];
            block = 2413; continue;
          case 2354:
            r20 = r5[10];
            r21 = r20.actionText;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r23 = r4.textMuted;
            r21.color = r23;
            r20[1] = r21;
            r21 = r4.textMuted;
            r0 = 68;
            r6[r0] = r21;
            r0 = 69;
            r6[r0] = r20;
            r25 = r20;
          case 2413:
            r20 = r6[70];
            if (!(r20 === r12)) { block = 2427; continue; }
            r21 = r6[71];
            block = 2453; continue;
          case 2427:
            r20 = "common.cancel";
            r20 = Reflect.apply(r12, r1, [r20]);
            r0 = 70;
            r6[r0] = r12;
            r0 = 71;
            r6[r0] = r20;
            r21 = r20;
          case 2453:
            r20 = r6[72];
            if (!(r20 === r25)) { block = 2475; continue; }
            r20 = r6[73];
            if (!(r20 === r21)) { block = 2475; continue; }
            r23 = r6[74];
            block = 2537; continue;
          case 2475:
            r20 = r5[6];
            r27 = r20.jsx;
            r20 = r5[5];
            r26 = r20.default;
            r20 = {style: null, children: null};
            r20.style = r25;
            r20.children = r21;
            r20 = Reflect.apply(r27, r1, [r26, r20]);
            r0 = 72;
            r6[r0] = r25;
            r0 = 73;
            r6[r0] = r21;
            r0 = 74;
            r6[r0] = r20;
            r23 = r20;
          case 2537:
            r20 = r6[75];
            if (!(r20 === r10)) { block = 2559; continue; }
            r20 = r6[76];
            if (!(r20 === r23)) { block = 2559; continue; }
            r20 = r6[77];
            block = 2639; continue;
          case 2559:
            r21 = r5[6];
            r26 = r21.jsx;
            r21 = r5[3];
            r25 = r21.TouchableOpacity;
            r21 = {onPress: null, style: null, accessibilityRole: "button", children: null};
            r21.onPress = r10;
            r27 = r5[10];
            r27 = r27.action;
            r21.style = r27;
            r21.children = r23;
            r21 = Reflect.apply(r26, r1, [r25, r21]);
            r0 = 75;
            r6[r0] = r10;
            r0 = 76;
            r6[r0] = r23;
            r0 = 77;
            r6[r0] = r21;
            r20 = r21;
          case 2639:
            r2 = !r9;
            r3 = !r9;
            r21 = r6[78];
            if (!(r21 === r3)) { block = 2659; continue; }
            r21 = r6[79];
            block = 2686; continue;
          case 2659:
            r23 = {disabled: null};
            r23.disabled = r3;
            r0 = 78;
            r6[r0] = r3;
            r0 = 79;
            r6[r0] = r23;
            r21 = r23;
          case 2686:
            if (r9) { block = 2696; continue; }
            r9 = r4.textMuted;
            block = 2701; continue;
          case 2696:
            r9 = r4.accent;
          case 2701:
            r4 = r6[80];
            if (!(r4 === r9)) { block = 2715; continue; }
            r23 = r6[81];
            block = 2764; continue;
          case 2715:
            r4 = r5[10];
            r25 = r4.actionText;
            r4 = [];
            r4[0] = r25;
            r25 = {color: null};
            r25.color = r9;
            r4[1] = r25;
            r0 = 80;
            r6[r0] = r9;
            r0 = 81;
            r6[r0] = r4;
            r23 = r4;
          case 2764:
            r4 = r6[82];
            if (!(r4 === r24)) { block = 2786; continue; }
            r4 = r6[83];
            if (!(r4 === r12)) { block = 2786; continue; }
            r9 = r6[84];
            block = 2833; continue;
          case 2786:
            if (r24) { block = 2800; continue; }
            r4 = "common.save";
            r4 = Reflect.apply(r12, r1, [r4]);
            block = 2809; continue;
          case 2800:
            r25 = "notes.write.saving";
            r4 = Reflect.apply(r12, r1, [r25]);
          case 2809:
            r0 = 82;
            r6[r0] = r24;
            r0 = 83;
            r6[r0] = r12;
            r0 = 84;
            r6[r0] = r4;
            r9 = r4;
          case 2833:
            r4 = r6[85];
            if (!(r4 === r23)) { block = 2855; continue; }
            r4 = r6[86];
            if (!(r4 === r9)) { block = 2855; continue; }
            r12 = r6[87];
            block = 2917; continue;
          case 2855:
            r4 = r5[6];
            r25 = r4.jsx;
            r4 = r5[5];
            r24 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r23;
            r4.children = r9;
            r4 = Reflect.apply(r25, r1, [r24, r4]);
            r0 = 85;
            r6[r0] = r23;
            r0 = 86;
            r6[r0] = r9;
            r0 = 87;
            r6[r0] = r4;
            r12 = r4;
          case 2917:
            r4 = r6[88];
            if (!(r4 === r22)) { block = 2955; continue; }
            r4 = r6[89];
            if (!(r4 === r2)) { block = 2955; continue; }
            r4 = r6[90];
            if (!(r4 === r21)) { block = 2955; continue; }
            r4 = r6[91];
            if (!(r4 === r12)) { block = 2955; continue; }
            r9 = r6[92];
            block = 3057; continue;
          case 2955:
            r4 = r5[6];
            r24 = r4.jsx;
            r4 = r5[3];
            r23 = r4.TouchableOpacity;
            r4 = {onPress: null, disabled: null, style: null, accessibilityRole: "button", accessibilityState: null, children: null};
            r4.onPress = r22;
            r4.disabled = r2;
            r25 = r5[10];
            r25 = r25.action;
            r4.style = r25;
            r4.accessibilityState = r21;
            r4.children = r12;
            r4 = Reflect.apply(r24, r1, [r23, r4]);
            r0 = 88;
            r6[r0] = r22;
            r0 = 89;
            r6[r0] = r2;
            r0 = 90;
            r6[r0] = r21;
            r0 = 91;
            r6[r0] = r12;
            r0 = 92;
            r6[r0] = r4;
            r9 = r4;
          case 3057:
            r4 = r6[93];
            if (!(r4 === r20)) { block = 3079; continue; }
            r4 = r6[94];
            if (!(r4 === r9)) { block = 3079; continue; }
            r12 = r6[95];
            block = 3163; continue;
          case 3079:
            r4 = r5[6];
            r22 = r4.jsxs;
            r4 = r5[3];
            r21 = r4.View;
            r4 = {style: null, children: null};
            r23 = r5[10];
            r23 = r23.actions;
            r4.style = r23;
            r23 = [];
            r23[0] = r20;
            r23[1] = r9;
            r4.children = r23;
            r4 = Reflect.apply(r22, r1, [r21, r4]);
            r0 = 93;
            r6[r0] = r20;
            r0 = 94;
            r6[r0] = r9;
            r0 = 95;
            r6[r0] = r4;
            r12 = r4;
          case 3163:
            r4 = r6[96];
            if (!(r4 === r19)) { block = 3244; continue; }
            r4 = r6[97];
            if (!(r4 === r18)) { block = 3244; continue; }
            r4 = r6[98];
            if (!(r4 === r17)) { block = 3244; continue; }
            r4 = r6[99];
            if (!(r4 === r16)) { block = 3244; continue; }
            r4 = r6[100];
            if (!(r4 === r15)) { block = 3244; continue; }
            r4 = r6[101];
            if (!(r4 === r14)) { block = 3244; continue; }
            r4 = r6[102];
            if (!(r4 === r13)) { block = 3244; continue; }
            r4 = r6[103];
            if (!(r4 === r12)) { block = 3244; continue; }
            r4 = r6[104];
            if (!(r4 === r11)) { block = 3244; continue; }
            r9 = r6[105];
            block = 3431; continue;
          case 3244:
            r23 = r5[6];
            r21 = r23.jsx;
            r22 = r5[3];
            r20 = r22.View;
            r4 = {style: null, pointerEvents: "box-none", children: null};
            r24 = r5[10];
            r24 = r24.center;
            r4.style = r24;
            r24 = r23.jsxs;
            r23 = r22.View;
            r22 = {style: null, children: null};
            r22.style = r11;
            r25 = [];
            r25[0] = r19;
            r25[1] = r18;
            r25[2] = r17;
            r25[3] = r16;
            r25[4] = r15;
            r25[5] = r14;
            r25[6] = r13;
            r25[7] = r12;
            r22.children = r25;
            r22 = Reflect.apply(r24, r1, [r23, r22]);
            r4.children = r22;
            r4 = Reflect.apply(r21, r1, [r20, r4]);
            r0 = 96;
            r6[r0] = r19;
            r0 = 97;
            r6[r0] = r18;
            r0 = 98;
            r6[r0] = r17;
            r0 = 99;
            r6[r0] = r16;
            r0 = 100;
            r6[r0] = r15;
            r0 = 101;
            r6[r0] = r14;
            r0 = 102;
            r6[r0] = r13;
            r0 = 103;
            r6[r0] = r12;
            r0 = 104;
            r6[r0] = r11;
            r0 = 105;
            r6[r0] = r4;
            r9 = r4;
          case 3431:
            r4 = r6[106];
            if (!(r4 === r10)) { block = 3469; continue; }
            r4 = r6[107];
            if (!(r4 === r9)) { block = 3469; continue; }
            r4 = r6[108];
            if (!(r4 === r8)) { block = 3469; continue; }
            r4 = r6[109];
            if (!(r4 === r7)) { block = 3469; continue; }
            r4 = r6[110];
            block = 3566; continue;
          case 3469:
            r11 = r5[6];
            r12 = r11.jsxs;
            r5 = r5[3];
            r11 = r5.Modal;
            r5 = {visible: null, transparent: true, animationType: "fade", onRequestClose: null, children: null};
            r5.visible = r7;
            r5.onRequestClose = r10;
            r13 = [];
            r13[0] = r8;
            r13[1] = r9;
            r5.children = r13;
            r5 = Reflect.apply(r12, r1, [r11, r5]);
            r0 = 106;
            r6[r0] = r10;
            r0 = 107;
            r6[r0] = r9;
            r0 = 108;
            r6[r0] = r8;
            r0 = 109;
            r6[r0] = r7;
            r0 = 110;
            r6[r0] = r5;
            r4 = r5;
          case 3566:
            return r4;
        }
      }
    }, env);
  }

  // F28438 · t4
  function make28438(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[7];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r3 = r1[0];
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[10];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r5 = r2.joinHostPath;
      r4 = r1[3];
      r2 = r4.trim;
      r4 = Reflect.apply(r2, r4, []);
      r2 = r1[6];
      r2 = Reflect.apply(r5, r0, [r4, r2]);
      r1 = r1[4];
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F28439
  function make28439(env) {
    return H.capture(function fn28439(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r9 = env;
      r5 = H.scope(env);
      r4 = arg1;
      r5[0] = r4;
      r8 = env.p;
      r6 = r8[6];
      r3 = r6.jsx;
      r1 = r8[3];
      r2 = r1.TouchableOpacity;
      r1 = {onPress: null, style: null, accessibilityRole: "button", accessibilityState: null, children: null};
      r5 = make34808(r5);
      r1.onPress = r5;
      r10 = r8[10];
      r5 = r10.chip;
      r7 = [];
      r7[0] = r5;
      r5 = r9[4];
      r0 = r5 === r4;
      r13 = r9[2];
      if (!(r0)) {
        r12 = r13.border;
        r5 = r13;
      } else {
        r12 = r13.accent;
        r5 = r13;
      }
      r11 = {borderColor: null};
      r11.borderColor = r12;
      r7[1] = r11;
      r1.style = r7;
      r7 = {selected: null};
      r7.selected = r0;
      r1.accessibilityState = r7;
      r7 = r6.jsx;
      r6 = r8[5];
      r6 = r6.default;
      r11 = r10.chipText;
      r10 = [];
      r10[0] = r11;
      if (!(r0)) {
        r12 = r5.text;
      } else {
        r12 = r5.accent;
      }
      r5 = {style: null, children: null};
      r11 = {color: null};
      r11.color = r12;
      r10[1] = r11;
      r5.style = r10;
      r9 = r9[1];
      r8 = r8[8];
      r8 = r8[r4];
      r0 = void 0;
      r8 = Reflect.apply(r9, r0, [r8]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r1.children = r5;
      r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
      return r1;
    }, env);
  }

  // F34808 · onPress
  function make34808(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  return make2690(void 0);
};
