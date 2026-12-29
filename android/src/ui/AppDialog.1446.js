// Metro 1446 · AppDialog
module.exports = function(H) {
  // F1447
  function make1447(env) {
    return H.capture(function module1446(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make10058(scope);
      scope[8] = make10059(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AppDialog = make10057(scope);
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
      const value15 = {backdrop: null, card: null, title: null, illustration: null, messageScroll: null, messageContent: null, message: null, actions: null, action: null};
      const value16 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 32};
      value15.backdrop = value16;
      const value17 = {width: "100%", maxWidth: 360, borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12};
      value15.card = value17;
      const value18 = {fontSize: 16, fontWeight: "700", textAlign: "center"};
      value15.title = value18;
      const value19 = {alignSelf: "center", width: 168, height: 168, marginTop: 12};
      value15.illustration = value19;
      const value20 = {flexShrink: 1, marginTop: 8};
      value15.messageScroll = value20;
      const value21 = {paddingBottom: 4};
      value15.messageContent = value21;
      const value22 = {fontSize: 14, lineHeight: 21, textAlign: "left"};
      value15.message = value22;
      const value23 = {flexDirection: "row", justifyContent: "center", gap: 8, marginTop: 20};
      value15.actions = value23;
      const value24 = {minWidth: 76, flexShrink: 1};
      value15.action = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[9] = value25;
      return void 0;
    }, env);
  }

  // F10057 · AppDialog
  function make10057(env) {
    return H.capture(function AppDialog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = arg1;
            r22 = r5[0];
            r4 = r5[1];
            r6 = r4[7];
            r2 = void 0;
            r6 = Reflect.apply(r22, r2, [r6]);
            r6 = r6.c;
            r0 = 47;
            r6 = Reflect.apply(r6, r2, [r0]);
            r7 = r8.visible;
            r13 = r8.title;
            r12 = r8.image;
            r11 = r8.message;
            r9 = r8.actions;
            r20 = r8.onCancel;
            r8 = r8.dismissible;
            r21 = true;
            if (r8 === r2) { block = 86; continue; }
            r21 = r8;
          case 86:
            r8 = r4[8];
            r8 = Reflect.apply(r22, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r17 = r8.colors;
            r8 = r4[9];
            r8 = Reflect.apply(r22, r2, [r8]);
            r8 = r8.useT;
            r23 = Reflect.apply(r8, r2, []);
            r8 = r4[10];
            r8 = Reflect.apply(r22, r2, [r8]);
            r8 = r8.useSafeAreaInsets;
            r8 = Reflect.apply(r8, r2, []);
            r10 = r4[11];
            r10 = Reflect.apply(r22, r2, [r10]);
            r10 = r10.useWindowSize;
            r10 = Reflect.apply(r10, r2, []);
            r14 = r10.height;
            r10 = r8.top;
            r10 = r14 - r10;
            r8 = r8.bottom;
            r8 = r10 - r8;
            r0 = 64;
            r1 = r8 - r0;
            r10 = r6[0];
            r8 = globalThis;
            r15 = H.globalValue("Symbol");
            r14 = r15.for;
            r8 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r14, r15, [r8]);
            if (r10 === r8) { block = 231; continue; }
            r10 = r6[0];
            block = 250; continue;
          case 231:
            r8 = {fromScale: 0.96};
            r0 = 0;
            r6[r0] = r8;
            r10 = r8;
          case 250:
            r8 = r4[12];
            r8 = Reflect.apply(r22, r2, [r8]);
            r8 = r8.useSpringPresence;
            r18 = Reflect.apply(r8, r2, [r7, r10]);
            r8 = r18.mounted;
            if (r8) { block = 284; continue; }
            r3 = null;
            return r3;
          case 284:
            r8 = r20;
            if (r21) { block = 294; continue; }
            r8 = r5[8];
          case 294:
            r14 = r6[1];
            r10 = r18.backdropStyle;
            if (!(r14 === r10)) { block = 314; continue; }
            r19 = r6[2];
            block = 370; continue;
          case 314:
            r10 = r5[2];
            r10 = r10.StyleSheet;
            r14 = r10.absoluteFill;
            r10 = [];
            r10[0] = r14;
            r14 = r18.backdropStyle;
            r10[1] = r14;
            r14 = r18.backdropStyle;
            r0 = 1;
            r6[r0] = r14;
            r0 = 2;
            r6[r0] = r10;
            r19 = r10;
          case 370:
            r15 = "none";
            r16 = r15;
            if (!r7) { block = 384; continue; }
            r16 = "auto";
          case 384:
            r10 = r6[3];
            if (!(r10 === r23)) { block = 398; continue; }
            r10 = r6[4];
            block = 424; continue;
          case 398:
            r14 = "misc.dialog.close";
            r14 = Reflect.apply(r23, r2, [r14]);
            r0 = 3;
            r6[r0] = r23;
            r0 = 4;
            r6[r0] = r14;
            r10 = r14;
          case 424:
            r14 = r6[5];
            if (!(r14 === r21)) { block = 454; continue; }
            r14 = r6[6];
            if (!(r14 === r20)) { block = 454; continue; }
            r14 = r6[7];
            if (!(r14 === r10)) { block = 454; continue; }
            r14 = r6[8];
            block = 537; continue;
          case 454:
            r23 = r5[6];
            r23 = r23.jsx;
            r4 = r4[13];
            r4 = Reflect.apply(r22, r2, [r4]);
            r22 = r4.ModalBackdrop;
            r4 = {onDismiss: null, dismissible: null, accessibilityLabel: null};
            r4.onDismiss = r20;
            r4.dismissible = r21;
            r4.accessibilityLabel = r10;
            r4 = Reflect.apply(r23, r2, [r22, r4]);
            r0 = 5;
            r6[r0] = r21;
            r0 = 6;
            r6[r0] = r20;
            r0 = 7;
            r6[r0] = r10;
            r0 = 8;
            r6[r0] = r4;
            r14 = r4;
          case 537:
            r4 = r6[9];
            if (!(r4 === r19)) { block = 567; continue; }
            r4 = r6[10];
            if (!(r4 === r16)) { block = 567; continue; }
            r4 = r6[11];
            if (!(r4 === r14)) { block = 567; continue; }
            r10 = r6[12];
            block = 649; continue;
          case 567:
            r4 = r5[6];
            r21 = r4.jsx;
            r4 = r5[3];
            r4 = r4.default;
            r20 = r4.View;
            r4 = {style: null, pointerEvents: null, children: null};
            r4.style = r19;
            r4.pointerEvents = r16;
            r4.children = r14;
            r4 = Reflect.apply(r21, r2, [r20, r4]);
            r0 = 9;
            r6[r0] = r19;
            r0 = 10;
            r6[r0] = r16;
            r0 = 11;
            r6[r0] = r14;
            r0 = 12;
            r6[r0] = r4;
            r10 = r4;
          case 649:
            r4 = r6[13];
            if (!(r4 === r1)) { block = 677; continue; }
            r14 = r6[14];
            r4 = r17.menuBg;
            if (!(r14 === r4)) { block = 677; continue; }
            r14 = r6[15];
            block = 727; continue;
          case 677:
            r4 = {backgroundColor: null, maxHeight: null};
            r16 = r17.menuBg;
            r4.backgroundColor = r16;
            r4.maxHeight = r1;
            r0 = 13;
            r6[r0] = r1;
            r16 = r17.menuBg;
            r0 = 14;
            r6[r0] = r16;
            r0 = 15;
            r6[r0] = r4;
            r14 = r4;
          case 727:
            r16 = r6[16];
            r4 = r18.contentStyle;
            if (!(r16 === r4)) { block = 755; continue; }
            r4 = r6[17];
            if (!(r4 === r14)) { block = 755; continue; }
            r16 = r6[18];
            block = 816; continue;
          case 755:
            r4 = r5[9];
            r19 = r4.card;
            r4 = [];
            r4[0] = r19;
            r4[1] = r14;
            r19 = r18.contentStyle;
            r4[2] = r19;
            r18 = r18.contentStyle;
            r0 = 16;
            r6[r0] = r18;
            r0 = 17;
            r6[r0] = r14;
            r0 = 18;
            r6[r0] = r4;
            r16 = r4;
          case 816:
            if (!r7) { block = 823; continue; }
            r15 = "auto";
          case 823:
            r14 = r6[19];
            r4 = r17.text;
            if (!(r14 === r4)) { block = 842; continue; }
            r18 = r6[20];
            block = 900; continue;
          case 842:
            r4 = r5[9];
            r14 = r4.title;
            r4 = [];
            r4[0] = r14;
            r14 = {color: null};
            r19 = r17.text;
            r14.color = r19;
            r4[1] = r14;
            r14 = r17.text;
            r0 = 19;
            r6[r0] = r14;
            r0 = 20;
            r6[r0] = r4;
            r18 = r4;
          case 900:
            r4 = r6[21];
            if (!(r4 === r18)) { block = 922; continue; }
            r4 = r6[22];
            if (!(r4 === r13)) { block = 922; continue; }
            r14 = r6[23];
            block = 988; continue;
          case 922:
            r4 = r5[6];
            r20 = r4.jsx;
            r4 = r5[5];
            r19 = r4.default;
            r4 = {style: null, accessibilityRole: "header", children: null};
            r4.style = r18;
            r4.children = r13;
            r4 = Reflect.apply(r20, r2, [r19, r4]);
            r0 = 21;
            r6[r0] = r18;
            r0 = 22;
            r6[r0] = r13;
            r0 = 23;
            r6[r0] = r4;
            r14 = r4;
          case 988:
            r4 = r6[24];
            if (!(r4 === r12)) { block = 1002; continue; }
            r13 = r6[25];
            block = 1077; continue;
          case 1002:
            r4 = null;
            if (!r12) { block = 1060; continue; }
            r18 = r5[6];
            r20 = r18.jsx;
            r18 = r5[2];
            r19 = r18.Image;
            r18 = {source: null, style: null, resizeMode: "contain", accessibilityIgnoresInvertColors: true};
            r18.source = r12;
            r21 = r5[9];
            r21 = r21.illustration;
            r18.style = r21;
            r4 = Reflect.apply(r20, r2, [r19, r18]);
          case 1060:
            r0 = 24;
            r6[r0] = r12;
            r0 = 25;
            r6[r0] = r4;
            r13 = r4;
          case 1077:
            r12 = r6[26];
            r4 = r17.textSecondary;
            if (!(r12 === r4)) { block = 1107; continue; }
            r4 = r6[27];
            if (!(r4 === r11)) { block = 1107; continue; }
            r12 = r6[28];
            block = 1273; continue;
          case 1107:
            r4 = null;
            if (!r11) { block = 1244; continue; }
            r21 = r5[6];
            r20 = r21.jsx;
            r18 = r5[2];
            r19 = r18.ScrollView;
            r18 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
            r24 = r5[9];
            r22 = r24.messageScroll;
            r18.style = r22;
            r22 = r24.messageContent;
            r18.contentContainerStyle = r22;
            r23 = r21.jsx;
            r21 = r5[5];
            r22 = r21.default;
            r21 = {style: null, children: null};
            r25 = r24.message;
            r24 = [];
            r24[0] = r25;
            r25 = {color: null};
            r26 = r17.textSecondary;
            r25.color = r26;
            r24[1] = r25;
            r21.style = r24;
            r21.children = r11;
            r21 = Reflect.apply(r23, r2, [r22, r21]);
            r18.children = r21;
            r4 = Reflect.apply(r20, r2, [r19, r18]);
          case 1244:
            r17 = r17.textSecondary;
            r0 = 26;
            r6[r0] = r17;
            r0 = 27;
            r6[r0] = r11;
            r0 = 28;
            r6[r0] = r4;
            r12 = r4;
          case 1273:
            r4 = r6[29];
            if (!(r4 === r9)) { block = 1287; continue; }
            r11 = r6[30];
            block = 1318; continue;
          case 1287:
            r17 = r9.map;
            r4 = r5[7];
            r4 = Reflect.apply(r17, r9, [r4]);
            r0 = 29;
            r6[r0] = r9;
            r0 = 30;
            r6[r0] = r4;
            r11 = r4;
          case 1318:
            r4 = r6[31];
            if (!(r4 === r11)) { block = 1332; continue; }
            r9 = r6[32];
            block = 1397; continue;
          case 1332:
            r4 = r5[6];
            r18 = r4.jsx;
            r4 = r5[2];
            r17 = r4.View;
            r4 = {style: null, children: null};
            r19 = r5[9];
            r19 = r19.actions;
            r4.style = r19;
            r4.children = r11;
            r4 = Reflect.apply(r18, r2, [r17, r4]);
            r0 = 31;
            r6[r0] = r11;
            r0 = 32;
            r6[r0] = r4;
            r9 = r4;
          case 1397:
            r4 = r6[33];
            if (!(r4 === r16)) { block = 1454; continue; }
            r4 = r6[34];
            if (!(r4 === r15)) { block = 1454; continue; }
            r4 = r6[35];
            if (!(r4 === r14)) { block = 1454; continue; }
            r4 = r6[36];
            if (!(r4 === r13)) { block = 1454; continue; }
            r4 = r6[37];
            if (!(r4 === r12)) { block = 1454; continue; }
            r4 = r6[38];
            if (!(r4 === r9)) { block = 1454; continue; }
            r11 = r6[39];
            block = 1577; continue;
          case 1454:
            r4 = r5[6];
            r18 = r4.jsxs;
            r4 = r5[3];
            r4 = r4.default;
            r17 = r4.View;
            r4 = {style: null, pointerEvents: null, accessibilityViewIsModal: true, importantForAccessibility: "yes", children: null};
            r4.style = r16;
            r4.pointerEvents = r15;
            r19 = [];
            r19[0] = r14;
            r19[1] = r13;
            r19[2] = r12;
            r19[3] = r9;
            r4.children = r19;
            r4 = Reflect.apply(r18, r2, [r17, r4]);
            r0 = 33;
            r6[r0] = r16;
            r0 = 34;
            r6[r0] = r15;
            r0 = 35;
            r6[r0] = r14;
            r0 = 36;
            r6[r0] = r13;
            r0 = 37;
            r6[r0] = r12;
            r0 = 38;
            r6[r0] = r9;
            r0 = 39;
            r6[r0] = r4;
            r11 = r4;
          case 1577:
            r4 = r6[40];
            if (!(r4 === r11)) { block = 1599; continue; }
            r4 = r6[41];
            if (!(r4 === r10)) { block = 1599; continue; }
            r9 = r6[42];
            block = 1683; continue;
          case 1599:
            r4 = r5[6];
            r13 = r4.jsxs;
            r4 = r5[2];
            r12 = r4.View;
            r4 = {style: null, children: null};
            r14 = r5[9];
            r14 = r14.backdrop;
            r4.style = r14;
            r14 = [];
            r14[0] = r10;
            r14[1] = r11;
            r4.children = r14;
            r4 = Reflect.apply(r13, r2, [r12, r4]);
            r0 = 40;
            r6[r0] = r11;
            r0 = 41;
            r6[r0] = r10;
            r0 = 42;
            r6[r0] = r4;
            r9 = r4;
          case 1683:
            r4 = r6[43];
            if (!(r4 === r9)) { block = 1713; continue; }
            r4 = r6[44];
            if (!(r4 === r8)) { block = 1713; continue; }
            r4 = r6[45];
            if (!(r4 === r7)) { block = 1713; continue; }
            r4 = r6[46];
            block = 1791; continue;
          case 1713:
            r10 = r5[6];
            r11 = r10.jsx;
            r5 = r5[2];
            r10 = r5.Modal;
            r5 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, children: null};
            r5.visible = r7;
            r5.onRequestClose = r8;
            r5.children = r9;
            r5 = Reflect.apply(r11, r2, [r10, r5]);
            r0 = 43;
            r6[r0] = r9;
            r0 = 44;
            r6[r0] = r8;
            r0 = 45;
            r6[r0] = r7;
            r0 = 46;
            r6[r0] = r5;
            r4 = r5;
          case 1791:
            return r4;
        }
      }
    }, env);
  }

  // F10058 · _temp2
  function make10058(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r1 = arg1;
      r2 = r5[6];
      r4 = r2.jsx;
      r2 = r5[4];
      r3 = r2.default;
      r2 = {title: null, variant: null, onPress: null, accessibilityLabel: null, style: null};
      r6 = r1.text;
      r2.title = r6;
      r6 = r1.variant;
      r0 = null;
      if (!(!(r6 == r0))) {
        r6 = "primary";
      }
      r2.variant = r6;
      r6 = r1.onPress;
      r2.onPress = r6;
      r6 = r1.accessibilityLabel;
      if (!(!(r6 == r0))) {
        r6 = r1.text;
      }
      r2.accessibilityLabel = r6;
      r5 = r5[9];
      r5 = r5.action;
      r2.style = r5;
      r1 = r1.text;
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F10059 · _temp
  function make10059(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  return make1447(void 0);
};
