// Metro 1284 · PairHelpDialog
module.exports = function(H) {
  // F1285
  function make1285(env) {
    return H.capture(function module1284(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make9816(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[0];
      const imported8 = metroRequire(value11);
      const get_default4 = imported8.default;
      const value12 = dependencies[5];
      const imported9 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[5] = value13;
      const value14 = dependencies[6];
      const imported10 = metroRequire(value14);
      scope[6] = imported10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {backdrop: null, card: null, title: null, body: null, note: null, close: null};
      const value16 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 32};
      value15.backdrop = value16;
      const value17 = {width: "100%", maxWidth: 360, borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12, alignItems: "center"};
      value15.card = value17;
      const value18 = {fontSize: 16, fontWeight: "700", textAlign: "center"};
      value15.title = value18;
      const value19 = {fontSize: 13, lineHeight: 20, marginTop: 8};
      value15.body = value19;
      const value20 = {fontSize: 13, lineHeight: 20, marginTop: 8};
      value15.note = value20;
      const value21 = {marginTop: 16};
      value15.close = value21;
      const value22 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[7] = value22;
      return void 0;
    }, env);
  }

  // F9816 · PairHelpDialog
  function make9816(env) {
    return H.capture(function PairHelpDialog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r6 = arg1;
            r19 = r3[0];
            r8 = r3[1];
            r4 = r8[7];
            r1 = void 0;
            r4 = Reflect.apply(r19, r1, [r4]);
            r4 = r4.c;
            r0 = 66;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r6.visible;
            r7 = r6.onClose;
            r2[0] = r7;
            r16 = r6.note;
            r12 = r6.scene;
            r2[1] = r12;
            r6 = r8[8];
            r6 = Reflect.apply(r19, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r13 = r6.colors;
            r6 = r8[9];
            r6 = Reflect.apply(r19, r1, [r6]);
            r6 = r6.useT;
            r11 = Reflect.apply(r6, r1, []);
            r6 = r8[10];
            r6 = Reflect.apply(r19, r1, [r6]);
            r6 = r6.useFeedbackScreenVisible;
            r6 = Reflect.apply(r6, r1, []);
            r10 = r4[0];
            r18 = globalThis;
            r15 = H.globalValue("Symbol");
            r14 = r15.for;
            r9 = "react.memo_cache_sentinel";
            r9 = Reflect.apply(r14, r15, [r9]);
            if (r10 === r9) { block = 168; continue; }
            r10 = r4[0];
            block = 187; continue;
          case 168:
            r9 = {fromScale: 0.96};
            r0 = 0;
            r4[r0] = r9;
            r10 = r9;
          case 187:
            r9 = r8[11];
            r9 = Reflect.apply(r19, r1, [r9]);
            r9 = r9.useSpringPresence;
            r15 = Reflect.apply(r9, r1, [r5, r10]);
            if (r6) { block = 2122; continue; }
            r6 = r15.mounted;
            if (!r6) { block = 2122; continue; }
            r9 = r4[1];
            r6 = r15.backdropStyle;
            if (!(r9 === r6)) { block = 246; continue; }
            r17 = r4[2];
            block = 302; continue;
          case 246:
            r6 = r3[2];
            r6 = r6.StyleSheet;
            r9 = r6.absoluteFill;
            r6 = [];
            r6[0] = r9;
            r9 = r15.backdropStyle;
            r6[1] = r9;
            r9 = r15.backdropStyle;
            r0 = 1;
            r4[r0] = r9;
            r0 = 2;
            r4[r0] = r6;
            r17 = r6;
          case 302:
            r6 = "none";
            r14 = r6;
            if (!r5) { block = 316; continue; }
            r14 = "auto";
          case 316:
            r9 = r4[3];
            if (!(r9 === r11)) { block = 330; continue; }
            r9 = r4[4];
            block = 356; continue;
          case 330:
            r10 = "misc.dialog.close";
            r10 = Reflect.apply(r11, r1, [r10]);
            r0 = 3;
            r4[r0] = r11;
            r0 = 4;
            r4[r0] = r10;
            r9 = r10;
          case 356:
            r10 = r4[5];
            if (!(r10 === r7)) { block = 378; continue; }
            r10 = r4[6];
            if (!(r10 === r9)) { block = 378; continue; }
            r10 = r4[7];
            block = 446; continue;
          case 378:
            r20 = r3[6];
            r20 = r20.jsx;
            r8 = r8[12];
            r8 = Reflect.apply(r19, r1, [r8]);
            r19 = r8.ModalBackdrop;
            r8 = {onDismiss: null, accessibilityLabel: null};
            r8.onDismiss = r7;
            r8.accessibilityLabel = r9;
            r8 = Reflect.apply(r20, r1, [r19, r8]);
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r9;
            r0 = 7;
            r4[r0] = r8;
            r10 = r8;
          case 446:
            r8 = r4[8];
            if (!(r8 === r17)) { block = 476; continue; }
            r8 = r4[9];
            if (!(r8 === r14)) { block = 476; continue; }
            r8 = r4[10];
            if (!(r8 === r10)) { block = 476; continue; }
            r8 = r4[11];
            block = 558; continue;
          case 476:
            r9 = r3[6];
            r20 = r9.jsx;
            r9 = r3[3];
            r9 = r9.default;
            r19 = r9.View;
            r9 = {style: null, pointerEvents: null, children: null};
            r9.style = r17;
            r9.pointerEvents = r14;
            r9.children = r10;
            r9 = Reflect.apply(r20, r1, [r19, r9]);
            r0 = 8;
            r4[r0] = r17;
            r0 = 9;
            r4[r0] = r14;
            r0 = 10;
            r4[r0] = r10;
            r0 = 11;
            r4[r0] = r9;
            r8 = r9;
          case 558:
            r10 = r4[12];
            r9 = r13.menuBg;
            if (!(r10 === r9)) { block = 578; continue; }
            r14 = r4[13];
            block = 617; continue;
          case 578:
            r9 = {backgroundColor: null};
            r10 = r13.menuBg;
            r9.backgroundColor = r10;
            r10 = r13.menuBg;
            r0 = 12;
            r4[r0] = r10;
            r0 = 13;
            r4[r0] = r9;
            r14 = r9;
          case 617:
            r10 = r4[14];
            r9 = r15.contentStyle;
            if (!(r10 === r9)) { block = 645; continue; }
            r9 = r4[15];
            if (!(r9 === r14)) { block = 645; continue; }
            r10 = r4[16];
            block = 706; continue;
          case 645:
            r9 = r3[7];
            r17 = r9.card;
            r9 = [];
            r9[0] = r17;
            r9[1] = r14;
            r17 = r15.contentStyle;
            r9[2] = r17;
            r15 = r15.contentStyle;
            r0 = 14;
            r4[r0] = r15;
            r0 = 15;
            r4[r0] = r14;
            r0 = 16;
            r4[r0] = r9;
            r10 = r9;
          case 706:
            if (!r5) { block = 713; continue; }
            r6 = "auto";
          case 713:
            r14 = r4[17];
            r9 = r13.text;
            if (!(r14 === r9)) { block = 732; continue; }
            r17 = r4[18];
            block = 790; continue;
          case 732:
            r9 = r3[7];
            r14 = r9.title;
            r9 = [];
            r9[0] = r14;
            r14 = {color: null};
            r15 = r13.text;
            r14.color = r15;
            r9[1] = r14;
            r14 = r13.text;
            r0 = 17;
            r4[r0] = r14;
            r0 = 18;
            r4[r0] = r9;
            r17 = r9;
          case 790:
            r9 = r4[19];
            if (!(r9 === r11)) { block = 804; continue; }
            r14 = r4[20];
            block = 830; continue;
          case 804:
            r9 = "pair.help.title";
            r9 = Reflect.apply(r11, r1, [r9]);
            r0 = 19;
            r4[r0] = r11;
            r0 = 20;
            r4[r0] = r9;
            r14 = r9;
          case 830:
            r9 = r4[21];
            if (!(r9 === r17)) { block = 852; continue; }
            r9 = r4[22];
            if (!(r9 === r14)) { block = 852; continue; }
            r15 = r4[23];
            block = 918; continue;
          case 852:
            r9 = r3[6];
            r20 = r9.jsx;
            r9 = r3[5];
            r19 = r9.default;
            r9 = {style: null, accessibilityRole: "header", children: null};
            r9.style = r17;
            r9.children = r14;
            r9 = Reflect.apply(r20, r1, [r19, r9]);
            r0 = 21;
            r4[r0] = r17;
            r0 = 22;
            r4[r0] = r14;
            r0 = 23;
            r4[r0] = r9;
            r15 = r9;
          case 918:
            r14 = r4[24];
            r9 = r13.textSecondary;
            if (!(r14 === r9)) { block = 945; continue; }
            r9 = r4[25];
            if (!(r9 === r16)) { block = 945; continue; }
            r14 = r4[26];
            block = 1054; continue;
          case 945:
            r9 = null;
            if (!r16) { block = 1025; continue; }
            r17 = r3[6];
            r20 = r17.jsx;
            r17 = r3[5];
            r19 = r17.default;
            r17 = {style: null, children: null};
            r21 = r3[7];
            r22 = r21.note;
            r21 = [];
            r21[0] = r22;
            r22 = {color: null};
            r23 = r13.textSecondary;
            r22.color = r23;
            r21[1] = r22;
            r17.style = r21;
            r17.children = r16;
            r9 = Reflect.apply(r20, r1, [r19, r17]);
          case 1025:
            r17 = r13.textSecondary;
            r0 = 24;
            r4[r0] = r17;
            r0 = 25;
            r4[r0] = r16;
            r0 = 26;
            r4[r0] = r9;
            r14 = r9;
          case 1054:
            r16 = r4[27];
            r9 = r13.textSecondary;
            if (!(r16 === r9)) { block = 1073; continue; }
            r17 = r4[28];
            block = 1131; continue;
          case 1073:
            r9 = r3[7];
            r16 = r9.body;
            r9 = [];
            r9[0] = r16;
            r16 = {color: null};
            r19 = r13.textSecondary;
            r16.color = r19;
            r9[1] = r16;
            r13 = r13.textSecondary;
            r0 = 27;
            r4[r0] = r13;
            r0 = 28;
            r4[r0] = r9;
            r17 = r9;
          case 1131:
            r9 = r4[29];
            if (!(r9 === r11)) { block = 1145; continue; }
            r16 = r4[30];
            block = 1171; continue;
          case 1145:
            r9 = "pair.help.body";
            r9 = Reflect.apply(r11, r1, [r9]);
            r0 = 29;
            r4[r0] = r11;
            r0 = 30;
            r4[r0] = r9;
            r16 = r9;
          case 1171:
            r9 = r4[31];
            if (!(r9 === r17)) { block = 1193; continue; }
            r9 = r4[32];
            if (!(r9 === r16)) { block = 1193; continue; }
            r13 = r4[33];
            block = 1255; continue;
          case 1193:
            r9 = r3[6];
            r20 = r9.jsx;
            r9 = r3[5];
            r19 = r9.default;
            r9 = {style: null, children: null};
            r9.style = r17;
            r9.children = r16;
            r9 = Reflect.apply(r20, r1, [r19, r9]);
            r0 = 31;
            r4[r0] = r17;
            r0 = 32;
            r4[r0] = r16;
            r0 = 33;
            r4[r0] = r9;
            r13 = r9;
          case 1255:
            r9 = r4[34];
            if (!(r9 === r11)) { block = 1269; continue; }
            r17 = r4[35];
            block = 1295; continue;
          case 1269:
            r9 = "feedback.sendThisIssue";
            r9 = Reflect.apply(r11, r1, [r9]);
            r0 = 34;
            r4[r0] = r11;
            r0 = 35;
            r4[r0] = r9;
            r17 = r9;
          case 1295:
            r9 = r4[36];
            if (!(r9 === r12)) { block = 1317; continue; }
            r9 = r4[37];
            if (!(r9 === r11)) { block = 1317; continue; }
            r16 = r4[38];
            block = 1393; continue;
          case 1317:
            r9 = "feedback.sendThisIssue";
            r22 = Reflect.apply(r11, r1, [r9]);
            if (r12) { block = 1334; continue; }
            r9 = r22;
            block = 1369; continue;
          case 1334:
            r19 = "feedback.sceneRecorded";
            r21 = Reflect.apply(r11, r1, [r19]);
            r18 = H.globalValue("HermesInternal");
            r20 = r18.concat;
            r19 = " · ";
            r18 = "";
            r9 = Reflect.apply(r20, r18, [r22, r19, r21]);
          case 1369:
            r0 = 36;
            r4[r0] = r12;
            r0 = 37;
            r4[r0] = r11;
            r0 = 38;
            r4[r0] = r9;
            r16 = r9;
          case 1393:
            r9 = r4[39];
            if (!(r9 === r7)) { block = 1415; continue; }
            r9 = r4[40];
            if (!(r9 === r12)) { block = 1415; continue; }
            r9 = r4[41];
            block = 1444; continue;
          case 1415:
            r2 = make22254(r2);
            r0 = 39;
            r4[r0] = r7;
            r0 = 40;
            r4[r0] = r12;
            r0 = 41;
            r4[r0] = r2;
            r9 = r2;
          case 1444:
            r2 = r4[42];
            if (!(r2 === r17)) { block = 1474; continue; }
            r2 = r4[43];
            if (!(r2 === r16)) { block = 1474; continue; }
            r2 = r4[44];
            if (!(r2 === r9)) { block = 1474; continue; }
            r12 = r4[45];
            block = 1565; continue;
          case 1474:
            r2 = r3[6];
            r19 = r2.jsx;
            r2 = r3[4];
            r18 = r2.default;
            r2 = {variant: "ghost", title: null, accessibilityLabel: null, onPress: null, style: null};
            r2.title = r17;
            r2.accessibilityLabel = r16;
            r2.onPress = r9;
            r20 = r3[7];
            r20 = r20.close;
            r2.style = r20;
            r2 = Reflect.apply(r19, r1, [r18, r2]);
            r0 = 42;
            r4[r0] = r17;
            r0 = 43;
            r4[r0] = r16;
            r0 = 44;
            r4[r0] = r9;
            r0 = 45;
            r4[r0] = r2;
            r12 = r2;
          case 1565:
            r2 = r4[46];
            if (!(r2 === r11)) { block = 1579; continue; }
            r9 = r4[47];
            block = 1605; continue;
          case 1579:
            r2 = "pair.help.close";
            r2 = Reflect.apply(r11, r1, [r2]);
            r0 = 46;
            r4[r0] = r11;
            r0 = 47;
            r4[r0] = r2;
            r9 = r2;
          case 1605:
            r2 = r4[48];
            if (!(r2 === r7)) { block = 1627; continue; }
            r2 = r4[49];
            if (!(r2 === r9)) { block = 1627; continue; }
            r11 = r4[50];
            block = 1707; continue;
          case 1627:
            r2 = r3[6];
            r17 = r2.jsx;
            r2 = r3[4];
            r16 = r2.default;
            r2 = {variant: "ghost", title: null, onPress: null, style: null};
            r2.title = r9;
            r2.onPress = r7;
            r18 = r3[7];
            r18 = r18.close;
            r2.style = r18;
            r2 = Reflect.apply(r17, r1, [r16, r2]);
            r0 = 48;
            r4[r0] = r7;
            r0 = 49;
            r4[r0] = r9;
            r0 = 50;
            r4[r0] = r2;
            r11 = r2;
          case 1707:
            r2 = r4[51];
            if (!(r2 === r15)) { block = 1772; continue; }
            r2 = r4[52];
            if (!(r2 === r14)) { block = 1772; continue; }
            r2 = r4[53];
            if (!(r2 === r13)) { block = 1772; continue; }
            r2 = r4[54];
            if (!(r2 === r12)) { block = 1772; continue; }
            r2 = r4[55];
            if (!(r2 === r11)) { block = 1772; continue; }
            r2 = r4[56];
            if (!(r2 === r10)) { block = 1772; continue; }
            r2 = r4[57];
            if (!(r2 === r6)) { block = 1772; continue; }
            r9 = r4[58];
            block = 1906; continue;
          case 1772:
            r2 = r3[6];
            r17 = r2.jsxs;
            r2 = r3[3];
            r2 = r2.default;
            r16 = r2.View;
            r2 = {style: null, pointerEvents: null, accessibilityViewIsModal: true, importantForAccessibility: "yes", children: null};
            r2.style = r10;
            r2.pointerEvents = r6;
            r18 = [];
            r18[0] = r15;
            r18[1] = r14;
            r18[2] = r13;
            r18[3] = r12;
            r18[4] = r11;
            r2.children = r18;
            r2 = Reflect.apply(r17, r1, [r16, r2]);
            r0 = 51;
            r4[r0] = r15;
            r0 = 52;
            r4[r0] = r14;
            r0 = 53;
            r4[r0] = r13;
            r0 = 54;
            r4[r0] = r12;
            r0 = 55;
            r4[r0] = r11;
            r0 = 56;
            r4[r0] = r10;
            r0 = 57;
            r4[r0] = r6;
            r0 = 58;
            r4[r0] = r2;
            r9 = r2;
          case 1906:
            r2 = r4[59];
            if (!(r2 === r9)) { block = 1928; continue; }
            r2 = r4[60];
            if (!(r2 === r8)) { block = 1928; continue; }
            r6 = r4[61];
            block = 2012; continue;
          case 1928:
            r2 = r3[6];
            r11 = r2.jsxs;
            r2 = r3[2];
            r10 = r2.View;
            r2 = {style: null, children: null};
            r12 = r3[7];
            r12 = r12.backdrop;
            r2.style = r12;
            r12 = [];
            r12[0] = r8;
            r12[1] = r9;
            r2.children = r12;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r0 = 59;
            r4[r0] = r9;
            r0 = 60;
            r4[r0] = r8;
            r0 = 61;
            r4[r0] = r2;
            r6 = r2;
          case 2012:
            r2 = r4[62];
            if (!(r2 === r7)) { block = 2042; continue; }
            r2 = r4[63];
            if (!(r2 === r6)) { block = 2042; continue; }
            r2 = r4[64];
            if (!(r2 === r5)) { block = 2042; continue; }
            r2 = r4[65];
            block = 2120; continue;
          case 2042:
            r8 = r3[6];
            r9 = r8.jsx;
            r3 = r3[2];
            r8 = r3.Modal;
            r3 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, children: null};
            r3.visible = r5;
            r3.onRequestClose = r7;
            r3.children = r6;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 62;
            r4[r0] = r7;
            r0 = 63;
            r4[r0] = r6;
            r0 = 64;
            r4[r0] = r5;
            r0 = 65;
            r4[r0] = r3;
            r2 = r3;
          case 2120:
            return r2;
          case 2122:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F22254 · t19
  function make22254(env) {
    return H.capture(function t19() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[10];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.openFeedbackPage;
      r2 = r2[1];
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = void 0;
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  return make1285(void 0);
};
