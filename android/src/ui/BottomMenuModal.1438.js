// Metro 1438 · BottomMenuModal
module.exports = function(H) {
  // F1439
  function make1439(env) {
    return H.capture(function module1438(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BottomMenuModal = make10031(scope);
      exports.menuStyles = make10032(scope);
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
      return void 0;
    }, env);
  }

  // F10031 · BottomMenuModal
  function make10031(env) {
    return H.capture(function BottomMenuModal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r27 = H.scope(env);
            r16 = arg1;
            r31 = r14[0];
            r8 = r14[1];
            r9 = r8[7];
            r4 = void 0;
            r9 = Reflect.apply(r31, r4, [r9]);
            r9 = r9.c;
            r3 = 67;
            r10 = Reflect.apply(r9, r4, [r3]);
            r11 = r16.visible;
            r27[0] = r11;
            r12 = r16.title;
            r26 = r16.children;
            r13 = r16.onCancel;
            r15 = r16.avoidKeyboard;
            r9 = r16.scrollable;
            r23 = r16.footer;
            r20 = false;
            if (r15 === r4) { block = 93; continue; }
            r20 = r15;
          case 93:
            r27[1] = r20;
            r24 = false;
            if (r9 === r4) { block = 106; continue; }
            r24 = r9;
          case 106:
            r9 = r8[8];
            r9 = Reflect.apply(r31, r4, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r4, []);
            r15 = r9.colors;
            r9 = r8[9];
            r9 = Reflect.apply(r31, r4, [r9]);
            r9 = r9.useSafeAreaInsets;
            r29 = Reflect.apply(r9, r4, []);
            r9 = r8[10];
            r9 = Reflect.apply(r31, r4, [r9]);
            r9 = r9.useWindowSize;
            r9 = Reflect.apply(r9, r4, []);
            r22 = r9.height;
            r17 = r14[2];
            r9 = r17.useState;
            r2 = 0;
            r16 = Reflect.apply(r9, r4, [r2]);
            r19 = r16;
            r9 = H.begin(r19);
            r16 = r19;
            step = H.next(r9); if (step) { r16 = step.value; } else { r9 = r16 = void 0; };
            r18 = r9;
            r6 = r18 === r4;
            r18 = void 0;
            if (r6) { block = 216; continue; }
            r18 = r16;
          case 216:
            r16 = void 0;
            if (r6) { block = 246; continue; }
            step = H.next(r9); if (step) { r19 = step.value; } else { r9 = r19 = void 0; };
            r21 = r9;
            r5 = r21 === r4;
            r16 = void 0;
            r6 = r5;
            if (r5) { block = 246; continue; }
            r16 = r19;
            r6 = r5;
          case 246:
            r27[2] = r16;
            if (r6) { block = 256; continue; }
            H.close(r9, false);
          case 256:
            r19 = r10[0];
            r9 = globalThis;
            r25 = H.globalValue("Symbol");
            r21 = r25.for;
            r16 = "react.memo_cache_sentinel";
            r16 = Reflect.apply(r21, r25, [r16]);
            if (r19 === r16) { block = 292; continue; }
            r19 = r10[0];
            block = 323; continue;
          case 292:
            r16 = r8[11];
            r16 = Reflect.apply(r31, r4, [r16]);
            r21 = r16.runtimePlatform;
            r16 = "android";
            r16 = Reflect.apply(r21, r4, [r16]);
            r10[r2] = r16;
            r19 = r16;
          case 323:
            r16 = "harmony";
            r6 = r19 === r16;
            r27[3] = r6;
            r16 = r17.useState;
            r16 = Reflect.apply(r16, r4, [r2]);
            r25 = r16;
            r19 = H.begin(r25);
            r16 = r25;
            step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
            r16 = r19;
            r5 = r16 === r4;
            r16 = void 0;
            if (r5) { block = 375; continue; }
            r16 = r21;
          case 375:
            r21 = void 0;
            if (r5) { block = 405; continue; }
            step = H.next(r19); if (step) { r25 = step.value; } else { r19 = r25 = void 0; };
            r28 = r19;
            r7 = r28 === r4;
            r21 = void 0;
            r5 = r7;
            if (r7) { block = 405; continue; }
            r21 = r25;
            r5 = r7;
          case 405:
            r27[4] = r21;
            if (r5) { block = 415; continue; }
            H.close(r19, false);
          case 415:
            r19 = r10[1];
            if (!(r19 === r20)) { block = 441; continue; }
            r19 = r10[2];
            if (!(r19 === r11)) { block = 441; continue; }
            r21 = r10[3];
            r19 = r10[4];
            block = 496; continue;
          case 441:
            r25 = make22481(r27);
            r28 = [];
            r28[0] = r20;
            r28[1] = r6;
            r28[2] = r11;
            r3 = 1;
            r10[r3] = r20;
            r3 = 2;
            r10[r3] = r11;
            r3 = 3;
            r10[r3] = r25;
            r3 = 4;
            r10[r3] = r28;
            r19 = r28;
            r21 = r25;
          case 496:
            r17 = r17.useEffect;
            r17 = Reflect.apply(r17, r4, [r21, r19]);
            r17 = 0;
            if (!r6) { block = 520; continue; }
            r17 = 0;
            if (!r11) { block = 520; continue; }
            r17 = r16;
          case 520:
            r19 = H.globalValue("Math");
            r16 = r19.max;
            r21 = r29.top;
            r22 = r22 - r21;
            r21 = r29.bottom;
            r21 = r22 - r21;
            r3 = 64;
            r0 = r21 - r3;
            r0 = r0 - r17;
            r22 = Reflect.apply(r16, r19, [r2, r0]);
            r16 = H.globalValue("Math");
            r9 = r16.max;
            r18 = r22 - r18;
            r0 = 16;
            r1 = r18 - r0;
            r25 = Reflect.apply(r9, r16, [r2, r1]);
            r9 = r8[13];
            r9 = Reflect.apply(r31, r4, [r9]);
            r9 = r9.useT;
            r32 = Reflect.apply(r9, r4, []);
            r9 = r10[5];
            if (!(r9 === r15)) { block = 629; continue; }
            r16 = r10[6];
            block = 778; continue;
          case 629:
            r9 = r14[3];
            r19 = r9.StyleSheet;
            r18 = r19.create;
            r9 = {backdrop: null, card: null, title: null, scroll: null, scrollContent: null, footer: null};
            r21 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 32};
            r9.backdrop = r21;
            r21 = {width: "100%", maxWidth: 360, backgroundColor: null, borderRadius: 16, borderCurve: "continuous", padding: 8};
            r28 = r15.menuBg;
            r21.backgroundColor = r28;
            r9.card = r21;
            r21 = {fontSize: 15, fontWeight: "700", color: null, padding: 12, paddingBottom: 8};
            r28 = r15.text;
            r21.color = r28;
            r9.title = r21;
            r21 = {flexGrow: 0, flexShrink: 1};
            r9.scroll = r21;
            r21 = {flexGrow: 0};
            r9.scrollContent = r21;
            r21 = {flexShrink: 0};
            r9.footer = r21;
            r9 = Reflect.apply(r18, r19, [r9]);
            r1 = 5;
            r10[r1] = r15;
            r1 = 6;
            r10[r1] = r9;
            r16 = r9;
          case 778:
            r9 = r8[14];
            r9 = Reflect.apply(r31, r4, [r9]);
            r9 = r9.useMenuPresence;
            r28 = Reflect.apply(r9, r4, [r11]);
            r9 = r28.mounted;
            if (r9) { block = 811; continue; }
            r6 = null;
            return r6;
          case 811:
            r18 = r14[3];
            if (r20) { block = 828; continue; }
            r19 = r18.View;
            r9 = r18;
            block = 837; continue;
          case 828:
            r19 = r18.KeyboardAvoidingView;
            r9 = r18;
          case 837:
            r18 = r10[7];
            r15 = r29.bottom;
            if (!(r18 === r15)) { block = 906; continue; }
            r18 = r10[8];
            r15 = r29.left;
            if (!(r18 === r15)) { block = 906; continue; }
            r18 = r10[9];
            r15 = r29.right;
            if (!(r18 === r15)) { block = 906; continue; }
            r18 = r10[10];
            r15 = r29.top;
            if (!(r18 === r15)) { block = 906; continue; }
            r15 = r10[11];
            if (!(r15 === r24)) { block = 906; continue; }
            r21 = r10[12];
            block = 1045; continue;
          case 906:
            r15 = r24;
            if (!r24) { block = 980; continue; }
            r18 = {paddingTop: null, paddingBottom: null, paddingLeft: null, paddingRight: null};
            r30 = r29.top;
            r1 = 32;
            r30 = r30 + r1;
            r18.paddingTop = r30;
            r30 = r29.bottom;
            r30 = r30 + r1;
            r18.paddingBottom = r30;
            r30 = r29.left;
            r30 = r30 + r1;
            r18.paddingLeft = r30;
            r30 = r29.right;
            r30 = r30 + r1;
            r18.paddingRight = r30;
            r15 = r18;
          case 980:
            r18 = r29.bottom;
            r1 = 7;
            r10[r1] = r18;
            r18 = r29.left;
            r1 = 8;
            r10[r1] = r18;
            r18 = r29.right;
            r1 = 9;
            r10[r1] = r18;
            r18 = r29.top;
            r1 = 10;
            r10[r1] = r18;
            r1 = 11;
            r10[r1] = r24;
            r1 = 12;
            r10[r1] = r15;
            r21 = r15;
          case 1045:
            r18 = r10[13];
            r15 = r29.bottom;
            if (!(r18 === r15)) { block = 1080; continue; }
            r15 = r10[14];
            if (!(r15 === r17)) { block = 1080; continue; }
            r15 = r10[15];
            if (!(r15 === r24)) { block = 1080; continue; }
            r18 = r10[16];
            block = 1157; continue;
          case 1080:
            r6 = r17 > r2;
            r15 = null;
            if (!r6) { block = 1124; continue; }
            r2 = 32;
            r33 = r2;
            if (!r24) { block = 1107; continue; }
            r30 = r29.bottom;
            r33 = r30 + r2;
          case 1107:
            r30 = {paddingBottom: null};
            r33 = r33 + r17;
            r30.paddingBottom = r33;
            r15 = r30;
          case 1124:
            r29 = r29.bottom;
            r2 = 13;
            r10[r2] = r29;
            r2 = 14;
            r10[r2] = r17;
            r2 = 15;
            r10[r2] = r24;
            r10[r0] = r15;
            r18 = r15;
          case 1157:
            r17 = r10[17];
            r15 = r16.backdrop;
            if (!(r17 === r15)) { block = 1193; continue; }
            r15 = r10[18];
            if (!(r15 === r21)) { block = 1193; continue; }
            r15 = r10[19];
            if (!(r15 === r18)) { block = 1193; continue; }
            r15 = r10[20];
            block = 1252; continue;
          case 1193:
            r29 = r16.backdrop;
            r17 = [];
            r17[0] = r29;
            r17[1] = r21;
            r17[2] = r18;
            r29 = r16.backdrop;
            r0 = 17;
            r10[r0] = r29;
            r0 = 18;
            r10[r0] = r21;
            r0 = 19;
            r10[r0] = r18;
            r0 = 20;
            r10[r0] = r17;
            r15 = r17;
          case 1252:
            r17 = r10[21];
            if (!(r17 === r20)) { block = 1266; continue; }
            r18 = r10[22];
            block = 1300; continue;
          case 1266:
            if (r20) { block = 1273; continue; }
            r17 = {};
            block = 1283; continue;
          case 1273:
            r17 = {behavior: "height"};
          case 1283:
            r0 = 21;
            r10[r0] = r20;
            r0 = 22;
            r10[r0] = r17;
            r18 = r17;
          case 1300:
            r20 = r10[23];
            r17 = r28.backdropStyle;
            if (!(r20 === r17)) { block = 1320; continue; }
            r30 = r10[24];
            block = 1372; continue;
          case 1320:
            r17 = r9.StyleSheet;
            r20 = r17.absoluteFill;
            r17 = [];
            r17[0] = r20;
            r20 = r28.backdropStyle;
            r17[1] = r20;
            r20 = r28.backdropStyle;
            r0 = 23;
            r10[r0] = r20;
            r0 = 24;
            r10[r0] = r17;
            r30 = r17;
          case 1372:
            r21 = "none";
            r29 = r21;
            if (!r11) { block = 1386; continue; }
            r29 = "auto";
          case 1386:
            r17 = r10[25];
            if (!(r17 === r32)) { block = 1400; continue; }
            r17 = r10[26];
            block = 1426; continue;
          case 1400:
            r20 = "misc.dialog.close";
            r20 = Reflect.apply(r32, r4, [r20]);
            r0 = 25;
            r10[r0] = r32;
            r0 = 26;
            r10[r0] = r20;
            r17 = r20;
          case 1426:
            r20 = r10[27];
            if (!(r20 === r13)) { block = 1448; continue; }
            r20 = r10[28];
            if (!(r20 === r17)) { block = 1448; continue; }
            r20 = r10[29];
            block = 1516; continue;
          case 1448:
            r32 = r14[6];
            r32 = r32.jsx;
            r8 = r8[15];
            r8 = Reflect.apply(r31, r4, [r8]);
            r31 = r8.ModalBackdrop;
            r8 = {onDismiss: null, accessibilityLabel: null};
            r8.onDismiss = r13;
            r8.accessibilityLabel = r17;
            r8 = Reflect.apply(r32, r4, [r31, r8]);
            r0 = 27;
            r10[r0] = r13;
            r0 = 28;
            r10[r0] = r17;
            r0 = 29;
            r10[r0] = r8;
            r20 = r8;
          case 1516:
            r8 = r10[30];
            if (!(r8 === r30)) { block = 1546; continue; }
            r8 = r10[31];
            if (!(r8 === r29)) { block = 1546; continue; }
            r8 = r10[32];
            if (!(r8 === r20)) { block = 1546; continue; }
            r17 = r10[33];
            block = 1628; continue;
          case 1546:
            r8 = r14[6];
            r32 = r8.jsx;
            r8 = r14[4];
            r8 = r8.default;
            r31 = r8.View;
            r8 = {style: null, pointerEvents: null, children: null};
            r8.style = r30;
            r8.pointerEvents = r29;
            r8.children = r20;
            r8 = Reflect.apply(r32, r4, [r31, r8]);
            r0 = 30;
            r10[r0] = r30;
            r0 = 31;
            r10[r0] = r29;
            r0 = 32;
            r10[r0] = r20;
            r0 = 33;
            r10[r0] = r8;
            r17 = r8;
          case 1628:
            r8 = r10[34];
            if (!(r8 === r22)) { block = 1650; continue; }
            r8 = r10[35];
            if (!(r8 === r24)) { block = 1650; continue; }
            r20 = r10[36];
            block = 1693; continue;
          case 1650:
            r8 = r24;
            if (!r8) { block = 1669; continue; }
            r29 = {maxHeight: null};
            r29.maxHeight = r22;
            r8 = r29;
          case 1669:
            r0 = 34;
            r10[r0] = r22;
            r0 = 35;
            r10[r0] = r24;
            r0 = 36;
            r10[r0] = r8;
            r20 = r8;
          case 1693:
            r22 = r10[37];
            r8 = r28.contentStyle;
            if (!(r22 === r8)) { block = 1734; continue; }
            r22 = r10[38];
            r8 = r16.card;
            if (!(r22 === r8)) { block = 1734; continue; }
            r8 = r10[39];
            if (!(r8 === r20)) { block = 1734; continue; }
            r22 = r10[40];
            block = 1803; continue;
          case 1734:
            r29 = r16.card;
            r8 = [];
            r8[0] = r29;
            r8[1] = r20;
            r29 = r28.contentStyle;
            r8[2] = r29;
            r28 = r28.contentStyle;
            r0 = 37;
            r10[r0] = r28;
            r28 = r16.card;
            r0 = 38;
            r10[r0] = r28;
            r0 = 39;
            r10[r0] = r20;
            r0 = 40;
            r10[r0] = r8;
            r22 = r8;
          case 1803:
            if (!r11) { block = 1810; continue; }
            r21 = "auto";
          case 1810:
            r8 = r10[41];
            if (!(r8 === r26)) { block = 1892; continue; }
            r8 = r10[42];
            if (!(r8 === r25)) { block = 1892; continue; }
            r8 = r10[43];
            if (!(r8 === r24)) { block = 1892; continue; }
            r20 = r10[44];
            r8 = r16.scroll;
            if (!(r20 === r8)) { block = 1892; continue; }
            r20 = r10[45];
            r8 = r16.scrollContent;
            if (!(r20 === r8)) { block = 1892; continue; }
            r20 = r10[46];
            r8 = r16.title;
            if (!(r20 === r8)) { block = 1892; continue; }
            r8 = r10[47];
            if (!(r8 === r12)) { block = 1892; continue; }
            r20 = r10[48];
            block = 2190; continue;
          case 1892:
            r31 = r14[6];
            r30 = r31.jsxs;
            if (r24) { block = 1986; continue; }
            r28 = r31.Fragment;
            r32 = null;
            if (!r12) { block = 1953; continue; }
            r33 = r31.jsx;
            r8 = r14[5];
            r29 = r8.default;
            r8 = {style: null, children: null};
            r34 = r16.title;
            r8.style = r34;
            r8.children = r12;
            r32 = Reflect.apply(r33, r4, [r29, r8]);
          case 1953:
            r8 = {children: null};
            r29 = [];
            r29[0] = r32;
            r29[1] = r26;
            r8.children = r29;
            r8 = Reflect.apply(r30, r4, [r28, r8]);
            block = 2114; continue;
          case 1986:
            r29 = r9.ScrollView;
            r28 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, nestedScrollEnabled: true, children: null};
            r33 = r16.scroll;
            r32 = [];
            r32[0] = r33;
            r33 = {maxHeight: null};
            r33.maxHeight = r25;
            r32[1] = r33;
            r28.style = r32;
            r32 = r16.scrollContent;
            r28.contentContainerStyle = r32;
            r32 = null;
            if (!r12) { block = 2092; continue; }
            r34 = r31.jsx;
            r31 = r14[5];
            r33 = r31.default;
            r31 = {style: null, accessibilityRole: "header", children: null};
            r35 = r16.title;
            r31.style = r35;
            r31.children = r12;
            r32 = Reflect.apply(r34, r4, [r33, r31]);
          case 2092:
            r31 = [];
            r31[0] = r32;
            r31[1] = r26;
            r28.children = r31;
            r8 = Reflect.apply(r30, r4, [r29, r28]);
          case 2114:
            r0 = 41;
            r10[r0] = r26;
            r0 = 42;
            r10[r0] = r25;
            r0 = 43;
            r10[r0] = r24;
            r24 = r16.scroll;
            r0 = 44;
            r10[r0] = r24;
            r24 = r16.scrollContent;
            r0 = 45;
            r10[r0] = r24;
            r24 = r16.title;
            r0 = 46;
            r10[r0] = r24;
            r0 = 47;
            r10[r0] = r12;
            r0 = 48;
            r10[r0] = r8;
            r20 = r8;
          case 2190:
            r8 = r10[49];
            if (!(r8 === r23)) { block = 2218; continue; }
            r12 = r10[50];
            r8 = r16.footer;
            if (!(r12 === r8)) { block = 2218; continue; }
            r12 = r10[51];
            block = 2306; continue;
          case 2218:
            r8 = null;
            if (!r23) { block = 2276; continue; }
            r24 = r14[6];
            r26 = r24.jsx;
            r25 = r9.View;
            r24 = {style: null, onLayout: null, children: null};
            r28 = r16.footer;
            r24.style = r28;
            r27 = make22482(r27);
            r24.onLayout = r27;
            r24.children = r23;
            r8 = Reflect.apply(r26, r4, [r25, r24]);
          case 2276:
            r0 = 49;
            r10[r0] = r23;
            r16 = r16.footer;
            r0 = 50;
            r10[r0] = r16;
            r0 = 51;
            r10[r0] = r8;
            r12 = r8;
          case 2306:
            r8 = r10[52];
            if (!(r8 === r22)) { block = 2344; continue; }
            r8 = r10[53];
            if (!(r8 === r21)) { block = 2344; continue; }
            r8 = r10[54];
            if (!(r8 === r20)) { block = 2344; continue; }
            r8 = r10[55];
            if (!(r8 === r12)) { block = 2344; continue; }
            r16 = r10[56];
            block = 2445; continue;
          case 2344:
            r8 = r14[6];
            r24 = r8.jsxs;
            r8 = r14[4];
            r8 = r8.default;
            r23 = r8.View;
            r8 = {style: null, pointerEvents: null, accessibilityViewIsModal: true, importantForAccessibility: "yes", children: null};
            r8.style = r22;
            r8.pointerEvents = r21;
            r25 = [];
            r25[0] = r20;
            r25[1] = r12;
            r8.children = r25;
            r8 = Reflect.apply(r24, r4, [r23, r8]);
            r0 = 52;
            r10[r0] = r22;
            r0 = 53;
            r10[r0] = r21;
            r0 = 54;
            r10[r0] = r20;
            r0 = 55;
            r10[r0] = r12;
            r0 = 56;
            r10[r0] = r8;
            r16 = r8;
          case 2445:
            r8 = r10[57];
            if (!(r8 === r19)) { block = 2491; continue; }
            r8 = r10[58];
            if (!(r8 === r18)) { block = 2491; continue; }
            r8 = r10[59];
            if (!(r8 === r17)) { block = 2491; continue; }
            r8 = r10[60];
            if (!(r8 === r16)) { block = 2491; continue; }
            r8 = r10[61];
            if (!(r8 === r15)) { block = 2491; continue; }
            r12 = r10[62];
            block = 2589; continue;
          case 2491:
            r8 = r14[6];
            r20 = r8.jsxs;
            r8 = {style: null};
            r8.style = r15;
            r37 = r8;
            r36 = r18;
            r21 = H.spread(r37, r36);
            r21 = [];
            r21[0] = r17;
            r21[1] = r16;
            H.own(r8, "children", r21);
            r8 = Reflect.apply(r20, r4, [r19, r8]);
            r0 = 57;
            r10[r0] = r19;
            r0 = 58;
            r10[r0] = r18;
            r0 = 59;
            r10[r0] = r17;
            r0 = 60;
            r10[r0] = r16;
            r0 = 61;
            r10[r0] = r15;
            r0 = 62;
            r10[r0] = r8;
            r12 = r8;
          case 2589:
            r8 = r10[63];
            if (!(r8 === r13)) { block = 2619; continue; }
            r8 = r10[64];
            if (!(r8 === r12)) { block = 2619; continue; }
            r8 = r10[65];
            if (!(r8 === r11)) { block = 2619; continue; }
            r8 = r10[66];
            block = 2690; continue;
          case 2619:
            r14 = r14[6];
            r15 = r14.jsx;
            r14 = r9.Modal;
            r9 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, children: null};
            r9.visible = r11;
            r9.onRequestClose = r13;
            r9.children = r12;
            r9 = Reflect.apply(r15, r4, [r14, r9]);
            r0 = 63;
            r10[r0] = r13;
            r10[r3] = r12;
            r3 = 65;
            r10[r3] = r11;
            r3 = 66;
            r10[r3] = r9;
            r8 = r9;
          case 2690:
            return r8;
        }
      }
    }, env);
  }

  // F10032 · menuStyles
  function make10032(env) {
    return H.capture(function menuStyles(arg1) {
      const value = env[3];
      const get_StyleSheet = value.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value2 = {item: null, itemText: null, cancel: null, cancelText: null};
      const value3 = {paddingVertical: 13, paddingHorizontal: 12, borderRadius: 10};
      value2.item = value3;
      const value4 = {fontSize: 15, color: null};
      const get_menuItemText = arg1.menuItemText;
      value4.color = get_menuItemText;
      value2.itemText = value4;
      const value5 = {borderTopWidth: null, borderTopColor: null, marginTop: 4};
      const get_StyleSheet2 = value.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value5.borderTopWidth = get_hairlineWidth;
      const get_menuHairline = arg1.menuHairline;
      value5.borderTopColor = get_menuHairline;
      value2.cancel = value5;
      const value6 = {fontSize: 15, color: null, textAlign: "center", fontWeight: "500"};
      const get_errorSoft = arg1.errorSoft;
      value6.color = get_errorSoft;
      value2.cancelText = value6;
      return Reflect.apply(get_create, get_StyleSheet, [value2]);
    }, env);
  }

  // F22481 · t4
  function make22481(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r0 = r1[3];
            if (!r0) { block = 24; continue; }
            r2 = r1[1];
            if (!r2) { block = 24; continue; }
            r2 = r1[0];
            if (r2) { block = 28; continue; }
          case 24:
            r0 = void 0;
            return r0;
          case 28:
            r2 = env.p;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[12];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = r2.subscribeKeyboardDockSettled;
            r1 = make31643(r1);
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F22482 · onLayout
  function make22482(env) {
    return H.capture(function onLayout(arg1) {
      const scope = H.scope(null);
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      scope[0] = get_height;
      const value = env[2];
      const value2 = make31644(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F31643
  function make31643(env) {
    return H.capture(function fn31643(arg1) {
      const value = env[4];
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_height = arg1.height;
      const value2 = Reflect.apply(get_max, global_Math, [0, get_height]);
      return value(value2);
    }, env);
  }

  // F31644
  function make31644(env) {
    return H.capture(function fn31644(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.abs;
      r2 = env;
      r2 = r2[0];
      r3 = r1 - r2;
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = 0.5;
      if (!(!(r3 > r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make1439(void 0);
};
