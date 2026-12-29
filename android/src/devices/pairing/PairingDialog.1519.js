// Metro 1519 · PairingDialog
module.exports = function(H) {
  // F1520
  function make1520(env) {
    return H.capture(function module1519(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make10957(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make10956(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {backdrop: null, card: null, title: null, message: null, error: null, note: null, pairing: null, actions: null, action: null};
      const value20 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 32};
      value19.backdrop = value20;
      const value21 = {width: "100%", maxWidth: 360, borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12};
      value19.card = value21;
      const value22 = {fontSize: 16, fontWeight: "700", textAlign: "center"};
      value19.title = value22;
      const value23 = {fontSize: 14, lineHeight: 21, textAlign: "left"};
      value19.message = value23;
      const value24 = {fontSize: 14, lineHeight: 21, marginTop: 12};
      value19.error = value24;
      const value25 = {fontSize: 13, lineHeight: 20, marginTop: 10};
      value19.note = value25;
      const value26 = {flexDirection: "row", alignItems: "center", gap: 12, marginTop: 16};
      value19.pairing = value26;
      const value27 = {flexDirection: "row", justifyContent: "center", gap: 8, marginTop: 20};
      value19.actions = value27;
      const value28 = {minWidth: 76, flexShrink: 1};
      value19.action = value28;
      const value29 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[10] = value29;
      return void 0;
    }, env);
  }

  // F10956 · PairingDialog
  function make10956(env) {
    return H.capture(function PairingDialog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = H.scope(env);
            r8 = arg1;
            r33 = r6[0];
            r9 = r6[1];
            r7 = r9[9];
            r1 = void 0;
            r7 = Reflect.apply(r33, r1, [r7]);
            r7 = r7.c;
            r0 = 70;
            r7 = Reflect.apply(r7, r1, [r0]);
            r14 = r8.visible;
            r17 = r8.error;
            r18 = r8.branch;
            r11 = r8.scene;
            r28 = r8.credentialStuck;
            r25 = r8.onRescan;
            r5[0] = r25;
            r24 = r8.onResetCredentials;
            r26 = r8.onClose;
            r5[1] = r26;
            r8 = r9[10];
            r8 = Reflect.apply(r33, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r30 = r8.colors;
            r8 = r9[11];
            r8 = Reflect.apply(r33, r1, [r8]);
            r8 = r8.useT;
            r13 = Reflect.apply(r8, r1, []);
            r8 = r6[2];
            r10 = r8.useState;
            r2 = false;
            r12 = Reflect.apply(r10, r1, [r2]);
            r16 = r12;
            r10 = H.begin(r16);
            r12 = r16;
            step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
            r12 = r10;
            r2 = r12 === r1;
            r12 = void 0;
            if (r2) { block = 180; continue; }
            r12 = r15;
          case 180:
            r15 = void 0;
            if (r2) { block = 210; continue; }
            step = H.next(r10); if (step) { r16 = step.value; } else { r10 = r16 = void 0; };
            r19 = r10;
            r3 = r19 === r1;
            r15 = void 0;
            r2 = r3;
            if (r3) { block = 210; continue; }
            r15 = r16;
            r2 = r3;
          case 210:
            r5[2] = r15;
            if (r2) { block = 220; continue; }
            H.close(r10, false);
          case 220:
            r8 = r8.useRef;
            r2 = null;
            r8 = Reflect.apply(r8, r1, [r2]);
            r5[3] = r8;
            r16 = r7[0];
            r8 = globalThis;
            r19 = H.globalValue("Symbol");
            r10 = r19.for;
            r15 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r10, r19, [r15]);
            if (r16 === r10) { block = 272; continue; }
            r20 = r7[0];
            block = 286; continue;
          case 272:
            r10 = make22848(r5);
            r0 = 0;
            r7[r0] = r10;
            r20 = r10;
          case 286:
            r16 = r7[1];
            r19 = H.globalValue("Symbol");
            r10 = r19.for;
            r10 = Reflect.apply(r10, r19, [r15]);
            if (r16 === r10) { block = 316; continue; }
            r16 = r7[1];
            block = 340; continue;
          case 316:
            r10 = {fromScale: 0.96, onHidden: null};
            r10.onHidden = r20;
            r0 = 1;
            r7[r0] = r10;
            r16 = r10;
          case 340:
            r10 = r9[12];
            r10 = Reflect.apply(r33, r1, [r10]);
            r10 = r10.useSpringPresence;
            r21 = Reflect.apply(r10, r1, [r14, r16]);
            r10 = r21.mounted;
            if (r10) { block = 372; continue; }
            return r2;
          case 372:
            r10 = H.globalValue("Boolean");
            r27 = Reflect.apply(r10, r1, [r17]);
            r32 = r26;
            if (r27) { block = 393; continue; }
            r32 = r6[9];
          case 393:
            r10 = r7[2];
            if (!(r10 === r26)) { block = 407; continue; }
            r29 = r7[3];
            block = 429; continue;
          case 407:
            r10 = make22849(r5);
            r0 = 2;
            r7[r0] = r26;
            r0 = 3;
            r7[r0] = r10;
            r29 = r10;
          case 429:
            r3 = r11 == r2;
            r16 = void 0;
            if (r3) { block = 459; continue; }
            r10 = r11.facts;
            r3 = r10 == r2;
            r16 = void 0;
            if (r3) { block = 459; continue; }
            r16 = r10.stage;
          case 459:
            r10 = "auth";
            r3 = r16 === r10;
            if (r3) { block = 510; continue; }
            r4 = r11 == r2;
            r16 = void 0;
            if (r4) { block = 502; continue; }
            r10 = r11.facts;
            r4 = r10 == r2;
            r16 = void 0;
            if (r4) { block = 502; continue; }
            r16 = r10.stage;
          case 502:
            r10 = "credential";
            r3 = r16 === r10;
          case 510:
            r10 = r7[4];
            if (!(r10 === r18)) { block = 548; continue; }
            r10 = r7[5];
            if (!(r10 === r3)) { block = 548; continue; }
            r10 = r7[6];
            if (!(r10 === r27)) { block = 548; continue; }
            r10 = r7[7];
            if (!(r10 === r13)) { block = 548; continue; }
            r10 = r7[8];
            block = 658; continue;
          case 548:
            r34 = "";
            r16 = r34;
            if (!r27) { block = 620; continue; }
            r16 = r34;
            if (!r3) { block = 620; continue; }
            r19 = r9[14];
            r19 = Reflect.apply(r33, r1, [r19]);
            r19 = r19.pairFailureHelpKey;
            r19 = Reflect.apply(r19, r1, [r18]);
            r31 = Reflect.apply(r13, r1, [r19]);
            r19 = "pair.fail.restartHint";
            r23 = Reflect.apply(r13, r1, [r19]);
            r19 = H.globalValue("HermesInternal");
            r22 = r19.concat;
            r19 = "\n";
            r16 = Reflect.apply(r22, r34, [r31, r19, r23]);
          case 620:
            r0 = 4;
            r7[r0] = r18;
            r0 = 5;
            r7[r0] = r3;
            r0 = 6;
            r7[r0] = r27;
            r0 = 7;
            r7[r0] = r13;
            r0 = 8;
            r7[r0] = r16;
            r10 = r16;
          case 658:
            r16 = r29;
            if (!r27) { block = 667; continue; }
            r16 = r26;
          case 667:
            r19 = r7[9];
            r18 = r21.backdropStyle;
            if (!(r19 === r18)) { block = 687; continue; }
            r31 = r7[10];
            block = 743; continue;
          case 687:
            r18 = r6[3];
            r18 = r18.StyleSheet;
            r19 = r18.absoluteFill;
            r18 = [];
            r18[0] = r19;
            r19 = r21.backdropStyle;
            r18[1] = r19;
            r19 = r21.backdropStyle;
            r0 = 9;
            r7[r0] = r19;
            r0 = 10;
            r7[r0] = r18;
            r31 = r18;
          case 743:
            r22 = "none";
            r23 = r22;
            if (!r14) { block = 757; continue; }
            r23 = "auto";
          case 757:
            r18 = r7[11];
            if (!(r18 === r13)) { block = 771; continue; }
            r18 = r7[12];
            block = 797; continue;
          case 771:
            r19 = "misc.dialog.close";
            r19 = Reflect.apply(r13, r1, [r19]);
            r0 = 11;
            r7[r0] = r13;
            r0 = 12;
            r7[r0] = r19;
            r18 = r19;
          case 797:
            r19 = r7[13];
            if (!(r19 === r32)) { block = 819; continue; }
            r19 = r7[14];
            if (!(r19 === r18)) { block = 819; continue; }
            r19 = r7[15];
            block = 887; continue;
          case 819:
            r34 = r6[8];
            r34 = r34.jsx;
            r9 = r9[15];
            r9 = Reflect.apply(r33, r1, [r9]);
            r33 = r9.ModalBackdrop;
            r9 = {onDismiss: null, accessibilityLabel: null};
            r9.onDismiss = r32;
            r9.accessibilityLabel = r18;
            r9 = Reflect.apply(r34, r1, [r33, r9]);
            r0 = 13;
            r7[r0] = r32;
            r0 = 14;
            r7[r0] = r18;
            r0 = 15;
            r7[r0] = r9;
            r19 = r9;
          case 887:
            r9 = r7[16];
            if (!(r9 === r31)) { block = 917; continue; }
            r9 = r7[17];
            if (!(r9 === r23)) { block = 917; continue; }
            r9 = r7[18];
            if (!(r9 === r19)) { block = 917; continue; }
            r18 = r7[19];
            block = 999; continue;
          case 917:
            r9 = r6[8];
            r33 = r9.jsx;
            r9 = r6[4];
            r9 = r9.default;
            r32 = r9.View;
            r9 = {style: null, pointerEvents: null, children: null};
            r9.style = r31;
            r9.pointerEvents = r23;
            r9.children = r19;
            r9 = Reflect.apply(r33, r1, [r32, r9]);
            r0 = 16;
            r7[r0] = r31;
            r0 = 17;
            r7[r0] = r23;
            r0 = 18;
            r7[r0] = r19;
            r0 = 19;
            r7[r0] = r9;
            r18 = r9;
          case 999:
            r19 = r7[20];
            r9 = r30.menuBg;
            if (!(r19 === r9)) { block = 1019; continue; }
            r19 = r7[21];
            block = 1058; continue;
          case 1019:
            r9 = {backgroundColor: null};
            r23 = r30.menuBg;
            r9.backgroundColor = r23;
            r23 = r30.menuBg;
            r0 = 20;
            r7[r0] = r23;
            r0 = 21;
            r7[r0] = r9;
            r19 = r9;
          case 1058:
            r23 = r7[22];
            r9 = r21.contentStyle;
            if (!(r23 === r9)) { block = 1086; continue; }
            r9 = r7[23];
            if (!(r9 === r19)) { block = 1086; continue; }
            r23 = r7[24];
            block = 1147; continue;
          case 1086:
            r9 = r6[10];
            r31 = r9.card;
            r9 = [];
            r9[0] = r31;
            r9[1] = r19;
            r31 = r21.contentStyle;
            r9[2] = r31;
            r21 = r21.contentStyle;
            r0 = 22;
            r7[r0] = r21;
            r0 = 23;
            r7[r0] = r19;
            r0 = 24;
            r7[r0] = r9;
            r23 = r9;
          case 1147:
            if (!r14) { block = 1154; continue; }
            r22 = "auto";
          case 1154:
            r19 = r7[25];
            r9 = r30.text;
            if (!(r19 === r9)) { block = 1173; continue; }
            r31 = r7[26];
            block = 1231; continue;
          case 1173:
            r9 = r6[10];
            r19 = r9.title;
            r9 = [];
            r9[0] = r19;
            r19 = {color: null};
            r21 = r30.text;
            r19.color = r21;
            r9[1] = r19;
            r19 = r30.text;
            r0 = 25;
            r7[r0] = r19;
            r0 = 26;
            r7[r0] = r9;
            r31 = r9;
          case 1231:
            r9 = r7[27];
            if (!(r9 === r27)) { block = 1253; continue; }
            r9 = r7[28];
            if (!(r9 === r13)) { block = 1253; continue; }
            r19 = r7[29];
            block = 1300; continue;
          case 1253:
            if (r27) { block = 1267; continue; }
            r9 = "devices.pair.dialog.title";
            r9 = Reflect.apply(r13, r1, [r9]);
            block = 1276; continue;
          case 1267:
            r21 = "devices.pair.dialog.failed";
            r9 = Reflect.apply(r13, r1, [r21]);
          case 1276:
            r0 = 27;
            r7[r0] = r27;
            r0 = 28;
            r7[r0] = r13;
            r0 = 29;
            r7[r0] = r9;
            r19 = r9;
          case 1300:
            r9 = r7[30];
            if (!(r9 === r31)) { block = 1322; continue; }
            r9 = r7[31];
            if (!(r9 === r19)) { block = 1322; continue; }
            r21 = r7[32];
            block = 1388; continue;
          case 1322:
            r9 = r6[8];
            r33 = r9.jsx;
            r9 = r6[7];
            r32 = r9.default;
            r9 = {style: null, accessibilityRole: "header", children: null};
            r9.style = r31;
            r9.children = r19;
            r9 = Reflect.apply(r33, r1, [r32, r9]);
            r0 = 30;
            r7[r0] = r31;
            r0 = 31;
            r7[r0] = r19;
            r0 = 32;
            r7[r0] = r9;
            r21 = r9;
          case 1388:
            r19 = r7[33];
            r9 = r30.error;
            if (!(r19 === r9)) { block = 1468; continue; }
            r19 = r7[34];
            r9 = r30.primary;
            if (!(r19 === r9)) { block = 1468; continue; }
            r19 = r7[35];
            r9 = r30.textSecondary;
            if (!(r19 === r9)) { block = 1468; continue; }
            r9 = r7[36];
            if (!(r9 === r17)) { block = 1468; continue; }
            r9 = r7[37];
            if (!(r9 === r27)) { block = 1468; continue; }
            r9 = r7[38];
            if (!(r9 === r10)) { block = 1468; continue; }
            r9 = r7[39];
            if (!(r9 === r13)) { block = 1468; continue; }
            r19 = r7[40];
            block = 1886; continue;
          case 1468:
            r36 = r6[8];
            r33 = r36.jsxs;
            if (r27) { block = 1646; continue; }
            r32 = r6[3];
            r31 = r32.View;
            r9 = {style: null, children: null};
            r38 = r6[10];
            r34 = r38.pairing;
            r9.style = r34;
            r35 = r36.jsx;
            r34 = r32.ActivityIndicator;
            r32 = {color: null};
            r37 = r30.primary;
            r32.color = r37;
            r34 = Reflect.apply(r35, r1, [r34, r32]);
            r32 = [];
            r32[0] = r34;
            r37 = r36.jsx;
            r34 = r6[7];
            r35 = r34.default;
            r34 = {style: null, children: null};
            r39 = r38.message;
            r38 = [];
            r38[0] = r39;
            r39 = {color: null};
            r40 = r30.textSecondary;
            r39.color = r40;
            r38[1] = r39;
            r34.style = r38;
            r38 = "devices.pair.dialog.hint";
            r38 = Reflect.apply(r13, r1, [r38]);
            r34.children = r38;
            r34 = Reflect.apply(r37, r1, [r35, r34]);
            r32[1] = r34;
            r9.children = r32;
            r9 = Reflect.apply(r33, r1, [r31, r9]);
            block = 1812; continue;
          case 1646:
            r32 = r36.Fragment;
            r31 = {children: null};
            r39 = r36.jsx;
            r35 = r6[7];
            r37 = r35.default;
            r34 = {style: null, children: null};
            r38 = r6[10];
            r41 = r38.error;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r42 = r30.error;
            r41.color = r42;
            r40[1] = r41;
            r34.style = r40;
            r34.children = r17;
            r37 = Reflect.apply(r39, r1, [r37, r34]);
            r34 = [];
            r34[0] = r37;
            r37 = r36.jsx;
            r36 = r35.default;
            r35 = {style: null, children: null};
            r39 = r38.note;
            r38 = [];
            r38[0] = r39;
            r39 = {color: null};
            r40 = r30.textSecondary;
            r39.color = r40;
            r38[1] = r39;
            r35.style = r38;
            r35.children = r10;
            r35 = Reflect.apply(r37, r1, [r36, r35]);
            r34[1] = r35;
            r31.children = r34;
            r9 = Reflect.apply(r33, r1, [r32, r31]);
          case 1812:
            r31 = r30.error;
            r0 = 33;
            r7[r0] = r31;
            r31 = r30.primary;
            r0 = 34;
            r7[r0] = r31;
            r30 = r30.textSecondary;
            r0 = 35;
            r7[r0] = r30;
            r0 = 36;
            r7[r0] = r17;
            r0 = 37;
            r7[r0] = r27;
            r0 = 38;
            r7[r0] = r10;
            r0 = 39;
            r7[r0] = r13;
            r0 = 40;
            r7[r0] = r9;
            r19 = r9;
          case 1886:
            r9 = r7[41];
            if (!(r9 === r29)) { block = 1951; continue; }
            r9 = r7[42];
            if (!(r9 === r28)) { block = 1951; continue; }
            r9 = r7[43];
            if (!(r9 === r27)) { block = 1951; continue; }
            r9 = r7[44];
            if (!(r9 === r26)) { block = 1951; continue; }
            r9 = r7[45];
            if (!(r9 === r25)) { block = 1951; continue; }
            r9 = r7[46];
            if (!(r9 === r24)) { block = 1951; continue; }
            r9 = r7[47];
            if (!(r9 === r13)) { block = 1951; continue; }
            r17 = r7[48];
            block = 2362; continue;
          case 1951:
            r36 = r6[8];
            if (r27) { block = 2063; continue; }
            r31 = r36.jsx;
            r9 = r6[3];
            r30 = r9.View;
            r9 = {style: null, children: null};
            r35 = r6[10];
            r32 = r35.actions;
            r9.style = r32;
            r34 = r36.jsx;
            r32 = r6[5];
            r33 = r32.default;
            r32 = {title: null, variant: "ghost", onPress: null, style: null};
            r37 = "devices.pair.cancel";
            r37 = Reflect.apply(r13, r1, [r37]);
            r32.title = r37;
            r32.onPress = r29;
            r35 = r35.action;
            r32.style = r35;
            r32 = Reflect.apply(r34, r1, [r33, r32]);
            r9.children = r32;
            r9 = Reflect.apply(r31, r1, [r30, r9]);
            block = 2303; continue;
          case 2063:
            r32 = r36.jsxs;
            r30 = r6[3];
            r31 = r30.View;
            r30 = {style: null, children: null};
            r38 = r6[10];
            r33 = r38.actions;
            r30.style = r33;
            r37 = r36.jsx;
            r35 = r6[5];
            r34 = r35.default;
            r33 = {title: null, variant: "ghost", onPress: null, style: null};
            r39 = "pair.help";
            r39 = Reflect.apply(r13, r1, [r39]);
            r33.title = r39;
            r39 = make22850(r5);
            r33.onPress = r39;
            r39 = r38.action;
            r33.style = r39;
            r34 = Reflect.apply(r37, r1, [r34, r33]);
            r33 = [];
            r33[0] = r34;
            r39 = r36.jsx;
            r37 = r35.default;
            r34 = {title: null, onPress: null, style: null};
            r40 = "pair.retry";
            r40 = Reflect.apply(r13, r1, [r40]);
            r34.title = r40;
            r40 = make22851(r5);
            r34.onPress = r40;
            r40 = r38.action;
            r34.style = r40;
            r34 = Reflect.apply(r39, r1, [r37, r34]);
            r33[1] = r34;
            r34 = null;
            if (!r28) { block = 2289; continue; }
            r34 = null;
            if (!r24) { block = 2289; continue; }
            r37 = r36.jsx;
            r36 = r35.default;
            r35 = {title: null, variant: "ghost", onPress: null, style: null};
            r39 = "pair.reset.action";
            r39 = Reflect.apply(r13, r1, [r39]);
            r35.title = r39;
            r35.onPress = r24;
            r38 = r38.action;
            r35.style = r38;
            r34 = Reflect.apply(r37, r1, [r36, r35]);
          case 2289:
            r33[2] = r34;
            r30.children = r33;
            r9 = Reflect.apply(r32, r1, [r31, r30]);
          case 2303:
            r0 = 41;
            r7[r0] = r29;
            r0 = 42;
            r7[r0] = r28;
            r0 = 43;
            r7[r0] = r27;
            r0 = 44;
            r7[r0] = r26;
            r0 = 45;
            r7[r0] = r25;
            r0 = 46;
            r7[r0] = r24;
            r0 = 47;
            r7[r0] = r13;
            r0 = 48;
            r7[r0] = r9;
            r17 = r9;
          case 2362:
            r9 = r7[49];
            if (!(r9 === r23)) { block = 2408; continue; }
            r9 = r7[50];
            if (!(r9 === r22)) { block = 2408; continue; }
            r9 = r7[51];
            if (!(r9 === r21)) { block = 2408; continue; }
            r9 = r7[52];
            if (!(r9 === r19)) { block = 2408; continue; }
            r9 = r7[53];
            if (!(r9 === r17)) { block = 2408; continue; }
            r13 = r7[54];
            block = 2520; continue;
          case 2408:
            r9 = r6[8];
            r25 = r9.jsxs;
            r9 = r6[4];
            r9 = r9.default;
            r24 = r9.View;
            r9 = {style: null, pointerEvents: null, accessibilityViewIsModal: true, importantForAccessibility: "yes", children: null};
            r9.style = r23;
            r9.pointerEvents = r22;
            r26 = [];
            r26[0] = r21;
            r26[1] = r19;
            r26[2] = r17;
            r9.children = r26;
            r9 = Reflect.apply(r25, r1, [r24, r9]);
            r0 = 49;
            r7[r0] = r23;
            r0 = 50;
            r7[r0] = r22;
            r0 = 51;
            r7[r0] = r21;
            r0 = 52;
            r7[r0] = r19;
            r0 = 53;
            r7[r0] = r17;
            r0 = 54;
            r7[r0] = r9;
            r13 = r9;
          case 2520:
            r9 = r7[55];
            if (!(r9 === r18)) { block = 2542; continue; }
            r9 = r7[56];
            if (!(r9 === r13)) { block = 2542; continue; }
            r17 = r7[57];
            block = 2626; continue;
          case 2542:
            r9 = r6[8];
            r21 = r9.jsxs;
            r9 = r6[3];
            r19 = r9.View;
            r9 = {style: null, children: null};
            r22 = r6[10];
            r22 = r22.backdrop;
            r9.style = r22;
            r22 = [];
            r22[0] = r18;
            r22[1] = r13;
            r9.children = r22;
            r9 = Reflect.apply(r21, r1, [r19, r9]);
            r0 = 55;
            r7[r0] = r18;
            r0 = 56;
            r7[r0] = r13;
            r0 = 57;
            r7[r0] = r9;
            r17 = r9;
          case 2626:
            r9 = r7[58];
            if (!(r9 === r17)) { block = 2656; continue; }
            r9 = r7[59];
            if (!(r9 === r16)) { block = 2656; continue; }
            r9 = r7[60];
            if (!(r9 === r14)) { block = 2656; continue; }
            r9 = r7[61];
            block = 2738; continue;
          case 2656:
            r13 = r6[8];
            r19 = r13.jsx;
            r13 = r6[3];
            r18 = r13.Modal;
            r13 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, onDismiss: null, children: null};
            r13.visible = r14;
            r13.onRequestClose = r16;
            r13.onDismiss = r20;
            r13.children = r17;
            r13 = Reflect.apply(r19, r1, [r18, r13]);
            r0 = 58;
            r7[r0] = r17;
            r0 = 59;
            r7[r0] = r16;
            r0 = 60;
            r7[r0] = r14;
            r0 = 61;
            r7[r0] = r13;
            r9 = r13;
          case 2738:
            r13 = r7[62];
            r14 = H.globalValue("Symbol");
            r8 = r14.for;
            r8 = Reflect.apply(r8, r14, [r15]);
            if (r13 === r8) { block = 2768; continue; }
            r15 = r7[62];
            block = 2783; continue;
          case 2768:
            r5 = make22852(r5);
            r0 = 62;
            r7[r0] = r5;
            r15 = r5;
          case 2783:
            if (r10) { block = 2788; continue; }
            r10 = void 0;
          case 2788:
            r5 = r7[63];
            if (!(r5 === r12)) { block = 2818; continue; }
            r5 = r7[64];
            if (!(r5 === r11)) { block = 2818; continue; }
            r5 = r7[65];
            if (!(r5 === r10)) { block = 2818; continue; }
            r8 = r7[66];
            block = 2899; continue;
          case 2818:
            r5 = r6[8];
            r14 = r5.jsx;
            r5 = r6[6];
            r13 = r5.default;
            r5 = {visible: null, onClose: null, scene: null, note: null};
            r5.visible = r12;
            r5.onClose = r15;
            r5.scene = r11;
            r5.note = r10;
            r5 = Reflect.apply(r14, r1, [r13, r5]);
            r0 = 63;
            r7[r0] = r12;
            r0 = 64;
            r7[r0] = r11;
            r0 = 65;
            r7[r0] = r10;
            r0 = 66;
            r7[r0] = r5;
            r8 = r5;
          case 2899:
            r5 = r7[67];
            if (!(r5 === r9)) { block = 2921; continue; }
            r5 = r7[68];
            if (!(r5 === r8)) { block = 2921; continue; }
            r5 = r7[69];
            block = 2987; continue;
          case 2921:
            r6 = r6[8];
            r11 = r6.jsxs;
            r10 = r6.Fragment;
            r6 = {children: null};
            r12 = [];
            r12[0] = r9;
            r12[1] = r8;
            r6.children = r12;
            r6 = Reflect.apply(r11, r1, [r10, r6]);
            r0 = 67;
            r7[r0] = r9;
            r0 = 68;
            r7[r0] = r8;
            r0 = 69;
            r7[r0] = r6;
            r5 = r6;
          case 2987:
            return r5;
        }
      }
    }, env);
  }

  // F10957 · _temp
  function make10957(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F22848 · t1
  function make22848(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[3];
      r1 = r2.current;
      r0 = null;
      r2.current = r0;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22849 · t3
  function make22849(env) {
    return H.capture(function t3() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_cancelPairing = value4.cancelPairing;
      get_cancelPairing();
      const value5 = env[1];
      value5();
      return void 0;
    }, env);
  }

  // F22850 · onPress
  function make22850(env) {
    return H.capture(function onPress() {
      const value = env[2];
      return value(true);
    }, env);
  }

  // F22851 · onPress
  function make22851(env) {
    return H.capture(function onPress() {
      const value = env[3];
      const value2 = env[0];
      value.current = value2;
      const value3 = env[1];
      value3();
      return void 0;
    }, env);
  }

  // F22852 · t22
  function make22852(env) {
    return H.capture(function t22() {
      const value = env[2];
      return value(false);
    }, env);
  }

  return make1520(void 0);
};
