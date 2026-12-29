// Metro 1736 · SyncExportModal
module.exports = function(H) {
  // F1737
  function make1737(env) {
    return H.capture(function module1736(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make11933(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make11934(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      scope[7] = 900;
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const global_Math2 = H.globalValue("Math");
      const get_round = global_Math2.round;
      const get_PixelRatio = imported5.PixelRatio;
      const get_get = get_PixelRatio.get;
      const value13 = Reflect.apply(get_get, get_PixelRatio, []);
      const value14 = 268 * value13;
      const value15 = Reflect.apply(get_round, global_Math2, [value14]);
      const value16 = Reflect.apply(get_min, global_Math, [1024, value15]);
      scope[8] = value16;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value17 = {backdrop: null, card: null, title: null, center: null, qrBox: null, qr: null, frameText: null, hint: null, ack: null, missingList: null, missing: null, error: null, actions: null, button: null, secondaryButton: null, buttonText: null};
      const value18 = {flex: 1, backgroundColor: "rgba(0,0,0,0.55)", alignItems: "center", justifyContent: "center", padding: 24};
      value17.backdrop = value18;
      const value19 = {width: "100%", maxWidth: 420, borderRadius: 16, borderCurve: "continuous", padding: 20};
      value17.card = value19;
      const value20 = {fontSize: 18, fontWeight: "700", textAlign: "center"};
      value17.title = value20;
      const value21 = {alignItems: "center", marginTop: 18};
      value17.center = value21;
      const value22 = {width: 268, height: 268, borderRadius: 12, backgroundColor: "#ffffff", alignItems: "center", justifyContent: "center", padding: 8};
      value17.qrBox = value22;
      const value23 = {width: "100%", height: "100%"};
      value17.qr = value23;
      const value24 = {fontSize: 15, fontWeight: "600", marginTop: 14};
      value17.frameText = value24;
      const value25 = {fontSize: 13, lineHeight: 19, textAlign: "center", marginTop: 8, paddingHorizontal: 6};
      value17.hint = value25;
      const value26 = {fontSize: 13, lineHeight: 19, textAlign: "center", marginTop: 8, paddingHorizontal: 6, fontWeight: "600"};
      value17.ack = value26;
      const value27 = {alignItems: "center", marginTop: 10, paddingHorizontal: 6};
      value17.missingList = value27;
      const value28 = {fontSize: 12, lineHeight: 18, textAlign: "center"};
      value17.missing = value28;
      const value29 = {fontSize: 13, lineHeight: 19, textAlign: "center"};
      value17.error = value29;
      const value30 = {flexDirection: "row", justifyContent: "center", marginTop: 18, gap: 10};
      value17.actions = value30;
      const value31 = {minWidth: 96, paddingVertical: 10, paddingHorizontal: 18, borderRadius: 9, alignItems: "center"};
      value17.button = value31;
      const value32 = {borderWidth: null, backgroundColor: "transparent"};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value32.borderWidth = get_hairlineWidth;
      value17.secondaryButton = value32;
      const value33 = {fontSize: 14, fontWeight: "600"};
      value17.buttonText = value33;
      const value34 = Reflect.apply(get_create, get_StyleSheet, [value17]);
      scope[10] = value34;
      return void 0;
    }, env);
  }

  // F11933 · messageOf
  function make11933(env) {
    return H.capture(function messageOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("String");
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r4.message;
      }
      if (!(r2)) {
        r2 = r4;
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F11934 · SyncExportModal
  function make11934(env) {
    return H.capture(function SyncExportModal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r29 = H.scope(env);
            r7 = arg1;
            r10 = r7.visible;
            r29[0] = r10;
            r26 = r7.onClose;
            r2 = void 0;
            r29[1] = r2;
            r29[2] = r2;
            r29[3] = r2;
            r29[4] = r2;
            r29[5] = r2;
            r29[6] = r2;
            r29[7] = r2;
            r29[8] = r2;
            r29[9] = r2;
            r29[10] = r2;
            r29[11] = r2;
            r29[12] = r2;
            r29[13] = r2;
            r29[14] = r2;
            r29[15] = r2;
            r29[16] = r2;
            r29[17] = r2;
            r29[18] = r2;
            r8 = r16[0];
            r7 = r16[1];
            r9 = r7[7];
            r9 = Reflect.apply(r8, r2, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r2, []);
            r30 = r9.colors;
            r29[1] = r30;
            r7 = r7[8];
            r7 = Reflect.apply(r8, r2, [r7]);
            r7 = r7.useT;
            r28 = Reflect.apply(r7, r2, []);
            r29[2] = r28;
            r8 = r16[3];
            r7 = r8.useState;
            r4 = false;
            r9 = Reflect.apply(r7, r2, [r4]);
            r11 = r9;
            r7 = H.begin(r11);
            r9 = r11;
            step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
            r12 = r7;
            r6 = r12 === r2;
            r33 = void 0;
            if (r6) { block = 199; continue; }
            r33 = r9;
          case 199:
            r9 = void 0;
            if (r6) { block = 229; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r3 = r12 === r2;
            r9 = void 0;
            r6 = r3;
            if (r3) { block = 229; continue; }
            r9 = r11;
            r6 = r3;
          case 229:
            r29[3] = r9;
            if (r6) { block = 239; continue; }
            H.close(r7, false);
          case 239:
            r7 = r8.useState;
            r6 = null;
            r9 = Reflect.apply(r7, r2, [r6]);
            r11 = r9;
            r7 = H.begin(r11);
            r9 = r11;
            step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
            r12 = r7;
            r3 = r12 === r2;
            r35 = void 0;
            if (r3) { block = 279; continue; }
            r35 = r9;
          case 279:
            r9 = void 0;
            if (r3) { block = 309; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r5 = r12 === r2;
            r9 = void 0;
            r3 = r5;
            if (r5) { block = 309; continue; }
            r9 = r11;
            r3 = r5;
          case 309:
            r29[4] = r9;
            if (r3) { block = 319; continue; }
            H.close(r7, false);
          case 319:
            r9 = r8.useState;
            r7 = [];
            r9 = Reflect.apply(r9, r2, [r7]);
            r11 = r9;
            r7 = H.begin(r11);
            r9 = r11;
            step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
            r12 = r7;
            r3 = r12 === r2;
            r34 = void 0;
            if (r3) { block = 361; continue; }
            r34 = r9;
          case 361:
            r29[5] = r34;
            r9 = void 0;
            if (r3) { block = 395; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r5 = r12 === r2;
            r9 = void 0;
            r3 = r5;
            if (r5) { block = 395; continue; }
            r9 = r11;
            r3 = r5;
          case 395:
            r29[6] = r9;
            if (r3) { block = 405; continue; }
            H.close(r7, false);
          case 405:
            r9 = r8.useState;
            r7 = {};
            r7 = Reflect.apply(r9, r2, [r7]);
            r12 = r7;
            r9 = H.begin(r12);
            r7 = r12;
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r7 = r9;
            r3 = r7 === r2;
            r7 = void 0;
            if (r3) { block = 445; continue; }
            r7 = r11;
          case 445:
            r29[7] = r7;
            r11 = void 0;
            if (r3) { block = 479; continue; }
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r13 = r9;
            r5 = r13 === r2;
            r11 = void 0;
            r3 = r5;
            if (r5) { block = 479; continue; }
            r11 = r12;
            r3 = r5;
          case 479:
            r29[8] = r11;
            if (r3) { block = 489; continue; }
            H.close(r9, false);
          case 489:
            r11 = r8.useState;
            r9 = [];
            r11 = Reflect.apply(r11, r2, [r9]);
            r12 = r11;
            r9 = H.begin(r12);
            r11 = r12;
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r13 = r9;
            r3 = r13 === r2;
            r39 = void 0;
            if (r3) { block = 531; continue; }
            r39 = r11;
          case 531:
            r11 = void 0;
            if (r3) { block = 561; continue; }
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r13 = r9;
            r5 = r13 === r2;
            r11 = void 0;
            r3 = r5;
            if (r5) { block = 561; continue; }
            r11 = r12;
            r3 = r5;
          case 561:
            r29[9] = r11;
            if (r3) { block = 571; continue; }
            H.close(r9, false);
          case 571:
            r9 = r8.useState;
            r0 = 0;
            r11 = Reflect.apply(r9, r2, [r0]);
            r12 = r11;
            r9 = H.begin(r12);
            r11 = r12;
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r13 = r9;
            r3 = r13 === r2;
            r38 = void 0;
            if (r3) { block = 611; continue; }
            r38 = r11;
          case 611:
            r29[10] = r38;
            r11 = void 0;
            if (r3) { block = 645; continue; }
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r13 = r9;
            r5 = r13 === r2;
            r11 = void 0;
            r3 = r5;
            if (r5) { block = 645; continue; }
            r11 = r12;
            r3 = r5;
          case 645:
            r29[11] = r11;
            if (r3) { block = 655; continue; }
            H.close(r9, false);
          case 655:
            r11 = r8.useState;
            r9 = "";
            r11 = Reflect.apply(r11, r2, [r9]);
            r12 = r11;
            r9 = H.begin(r12);
            r11 = r12;
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r13 = r9;
            r3 = r13 === r2;
            r32 = void 0;
            if (r3) { block = 697; continue; }
            r32 = r11;
          case 697:
            r11 = void 0;
            if (r3) { block = 727; continue; }
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r13 = r9;
            r5 = r13 === r2;
            r11 = void 0;
            r3 = r5;
            if (r5) { block = 727; continue; }
            r11 = r12;
            r3 = r5;
          case 727:
            r29[12] = r11;
            if (r3) { block = 737; continue; }
            H.close(r9, false);
          case 737:
            r9 = r8.useState;
            r11 = Reflect.apply(r9, r2, [r4]);
            r12 = r11;
            r9 = H.begin(r12);
            r11 = r12;
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r13 = r9;
            r4 = r13 === r2;
            r17 = void 0;
            if (r4) { block = 775; continue; }
            r17 = r11;
          case 775:
            r11 = void 0;
            if (r4) { block = 805; continue; }
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r13 = r9;
            r3 = r13 === r2;
            r11 = void 0;
            r4 = r3;
            if (r3) { block = 805; continue; }
            r11 = r12;
            r4 = r3;
          case 805:
            r29[13] = r11;
            if (r4) { block = 815; continue; }
            H.close(r9, false);
          case 815:
            r9 = r8.useState;
            r9 = Reflect.apply(r9, r2, [r0]);
            r13 = r9;
            r11 = H.begin(r13);
            r9 = r13;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r9 = r11;
            r4 = r9 === r2;
            r9 = void 0;
            if (r4) { block = 853; continue; }
            r9 = r12;
          case 853:
            r12 = void 0;
            if (r4) { block = 883; continue; }
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r14 = r11;
            r3 = r14 === r2;
            r12 = void 0;
            r4 = r3;
            if (r3) { block = 883; continue; }
            r12 = r13;
            r4 = r3;
          case 883:
            r29[14] = r12;
            if (r4) { block = 893; continue; }
            H.close(r11, false);
          case 893:
            r11 = r8.useState;
            r12 = Reflect.apply(r11, r2, [r6]);
            r13 = r12;
            r11 = H.begin(r13);
            r12 = r13;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r14 = r11;
            r4 = r14 === r2;
            r40 = void 0;
            if (r4) { block = 931; continue; }
            r40 = r12;
          case 931:
            r29[15] = r40;
            r12 = void 0;
            if (r4) { block = 965; continue; }
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r14 = r11;
            r3 = r14 === r2;
            r12 = void 0;
            r4 = r3;
            if (r3) { block = 965; continue; }
            r12 = r13;
            r4 = r3;
          case 965:
            r29[16] = r12;
            if (r4) { block = 975; continue; }
            H.close(r11, false);
          case 975:
            r11 = r8.useRef;
            r11 = Reflect.apply(r11, r2, [r0]);
            r29[17] = r11;
            r13 = r8.useEffect;
            r12 = [];
            r12[0] = r10;
            r11 = make23454(r29);
            r11 = Reflect.apply(r13, r2, [r11, r12]);
            r12 = r8.useEffect;
            r11 = [];
            r11[0] = r10;
            r11[1] = r9;
            r9 = make23455(r29);
            r9 = Reflect.apply(r12, r2, [r9, r11]);
            r12 = r8.useEffect;
            r11 = [];
            r11[0] = r10;
            r9 = r34.length;
            r11[1] = r9;
            r9 = make23456(r29);
            r9 = Reflect.apply(r12, r2, [r9, r11]);
            r12 = r8.useEffect;
            r11 = [];
            r11[0] = r10;
            r11[1] = r40;
            r9 = r34.length;
            r11[2] = r9;
            r9 = make23457(r29);
            r9 = Reflect.apply(r12, r2, [r9, r11]);
            r11 = r8.useRef;
            r9 = {};
            r9 = Reflect.apply(r11, r2, [r9]);
            r29[18] = r9;
            r11 = r8.useEffect;
            r9 = [];
            r9[0] = r10;
            r9[1] = r34;
            r9[2] = r38;
            r9[3] = r7;
            r9[4] = r28;
            r8 = make23458(r29);
            r8 = Reflect.apply(r11, r2, [r8, r9]);
            r43 = r7[r38];
            r25 = r16[6];
            r9 = r25.jsx;
            r21 = r16[4];
            r8 = r21.Modal;
            r7 = {visible: null, transparent: true, animationType: "fade", onRequestClose: null, children: null};
            r7.visible = r10;
            r7.onRequestClose = r26;
            r12 = r25.jsx;
            r11 = r21.View;
            r10 = {style: null, children: null};
            r27 = r16[10];
            r13 = r27.backdrop;
            r10.style = r13;
            r15 = r25.jsxs;
            r14 = r21.View;
            r13 = {style: null, children: null};
            r19 = r27.card;
            r18 = [];
            r18[0] = r19;
            r19 = {backgroundColor: null};
            r20 = r30.cardBg;
            r19.backgroundColor = r20;
            r18[1] = r19;
            r13.style = r18;
            r19 = r25.jsx;
            r24 = r16[5];
            r18 = r24.default;
            r16 = {style: null, children: null};
            r22 = r27.title;
            r20 = [];
            r20[0] = r22;
            r22 = {color: null};
            r23 = r30.text;
            r22.color = r23;
            r20[1] = r22;
            r16.style = r20;
            r20 = "devices.sync.exportTitle";
            r20 = Reflect.apply(r28, r2, [r20]);
            r16.children = r20;
            r18 = Reflect.apply(r19, r2, [r18, r16]);
            r16 = [];
            r16[0] = r18;
            if (r33) { block = 2253; continue; }
            if (r32) { block = 2150; continue; }
            r18 = r34.length;
            if (!r18) { block = 2041; continue; }
            if (r17) { block = 2041; continue; }
            r19 = r25.jsxs;
            r18 = r21.View;
            r17 = {style: null, children: null};
            r20 = r27.center;
            r17.style = r20;
            r23 = r25.jsx;
            r22 = r21.View;
            r20 = {style: null, children: null};
            r31 = r27.qrBox;
            r20.style = r31;
            r41 = r25.jsx;
            if (r43) { block = 1491; continue; }
            r36 = r21.ActivityIndicator;
            r31 = {color: null};
            r37 = r30.primary;
            r31.color = r37;
            r31 = Reflect.apply(r41, r2, [r36, r31]);
            block = 1537; continue;
          case 1491:
            r37 = r21.Image;
            r36 = {style: null, source: null, resizeMode: "contain"};
            r42 = r27.qr;
            r36.style = r42;
            r42 = {uri: null};
            r42.uri = r43;
            r36.source = r42;
            r31 = Reflect.apply(r41, r2, [r37, r36]);
          case 1537:
            r20.children = r31;
            r22 = Reflect.apply(r23, r2, [r22, r20]);
            r20 = [];
            r20[0] = r22;
            r31 = r25.jsx;
            r23 = r24.default;
            r22 = {style: null, children: null};
            r37 = r27.frameText;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r41 = r30.text;
            r37.color = r41;
            r36[1] = r37;
            r22.style = r36;
            r36 = {index: null, total: null};
            r37 = globalThis;
            r41 = H.globalValue("String");
            r1 = 1;
            r38 = r38 + r1;
            r38 = Reflect.apply(r41, r2, [r38]);
            r36.index = r38;
            r38 = H.globalValue("String");
            r34 = r34.length;
            r34 = Reflect.apply(r38, r2, [r34]);
            r36.total = r34;
            r34 = "devices.sync.frame";
            r34 = Reflect.apply(r28, r2, [r34, r36]);
            r22.children = r34;
            r22 = Reflect.apply(r31, r2, [r23, r22]);
            r20[1] = r22;
            r31 = r25.jsx;
            r23 = r24.default;
            r22 = {style: null, children: null};
            r36 = r27.hint;
            r34 = [];
            r34[0] = r36;
            r36 = {color: null};
            r38 = r30.textSecondary;
            r36.color = r38;
            r34[1] = r36;
            r22.style = r34;
            r34 = "devices.sync.exportHint";
            r34 = Reflect.apply(r28, r2, [r34]);
            r22.children = r34;
            r22 = Reflect.apply(r31, r2, [r23, r22]);
            r20[2] = r22;
            r22 = null;
            if (r40 === r6) { block = 1873; continue; }
            r34 = r25.jsx;
            r31 = r24.default;
            r23 = {style: null, children: null};
            r38 = r27.ack;
            r36 = [];
            r36[0] = r38;
            r38 = {color: null};
            r41 = r30.success;
            r38.color = r41;
            r36[1] = r38;
            r23.style = r36;
            if (r40 > r0) { block = 1832; continue; }
            r36 = "devices.sync.exportAck";
            r36 = Reflect.apply(r28, r2, [r36]);
            block = 1863; continue;
          case 1832:
            r38 = {count: null};
            r37 = H.globalValue("String");
            r37 = Reflect.apply(r37, r2, [r40]);
            r38.count = r37;
            r37 = "devices.sync.exportAckCount";
            r36 = Reflect.apply(r28, r2, [r37, r38]);
          case 1863:
            r23.children = r36;
            r22 = Reflect.apply(r34, r2, [r31, r23]);
          case 1873:
            r20[3] = r22;
            r23 = r39.length;
            r22 = null;
            if (!r23) { block = 2025; continue; }
            r34 = r25.jsxs;
            r31 = r21.View;
            r23 = {style: null, children: null};
            r36 = r27.missingList;
            r23.style = r36;
            r38 = r25.jsx;
            r37 = r24.default;
            r36 = {style: null, children: null};
            r41 = r27.missing;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r42 = r30.textMuted;
            r41.color = r42;
            r40[1] = r41;
            r36.style = r40;
            r40 = "devices.sync.missing";
            r40 = Reflect.apply(r28, r2, [r40]);
            r36.children = r40;
            r37 = Reflect.apply(r38, r2, [r37, r36]);
            r36 = [];
            r36[0] = r37;
            r38 = r39.map;
            r37 = make23459(r29);
            r37 = Reflect.apply(r38, r39, [r37]);
            r36[1] = r37;
            r23.children = r36;
            r22 = Reflect.apply(r34, r2, [r31, r23]);
          case 2025:
            r20[4] = r22;
            r17.children = r20;
            r17 = Reflect.apply(r19, r2, [r18, r17]);
            block = 2148; continue;
          case 2041:
            r20 = r25.jsx;
            r19 = r21.View;
            r18 = {style: null, children: null};
            r22 = r27.center;
            r18.style = r22;
            r31 = r25.jsx;
            r23 = r24.default;
            r22 = {style: null, children: null};
            r36 = r27.hint;
            r34 = [];
            r34[0] = r36;
            r36 = {color: null};
            r37 = r30.textSecondary;
            r36.color = r37;
            r34[1] = r36;
            r22.style = r34;
            r34 = "devices.sync.noneIncluded";
            r34 = Reflect.apply(r28, r2, [r34]);
            r22.children = r34;
            r22 = Reflect.apply(r31, r2, [r23, r22]);
            r18.children = r22;
            r17 = Reflect.apply(r20, r2, [r19, r18]);
          case 2148:
            block = 2248; continue;
          case 2150:
            r20 = r25.jsx;
            r19 = r21.View;
            r18 = {style: null, children: null};
            r22 = r27.center;
            r18.style = r22;
            r31 = r25.jsx;
            r23 = r24.default;
            r22 = {style: null, children: null};
            r36 = r27.error;
            r34 = [];
            r34[0] = r36;
            r36 = {color: null};
            r37 = r30.error;
            r36.color = r37;
            r34[1] = r36;
            r22.style = r34;
            r22.children = r32;
            r22 = Reflect.apply(r31, r2, [r23, r22]);
            r18.children = r22;
            r17 = Reflect.apply(r20, r2, [r19, r18]);
          case 2248:
            block = 2474; continue;
          case 2253:
            r20 = r25.jsxs;
            r19 = r21.View;
            r18 = {style: null, children: null};
            r22 = r27.center;
            r18.style = r22;
            r31 = r25.jsx;
            r23 = r21.ActivityIndicator;
            r22 = {color: null};
            r32 = r30.primary;
            r22.color = r32;
            r23 = Reflect.apply(r31, r2, [r23, r22]);
            r22 = [];
            r22[0] = r23;
            r23 = null;
            if (!r35) { block = 2460; continue; }
            r34 = r25.jsx;
            r32 = r24.default;
            r31 = {style: null, children: null};
            r37 = r27.hint;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r38 = r30.textSecondary;
            r37.color = r38;
            r36[1] = r37;
            r31.style = r36;
            r36 = {done: null, total: null, name: null};
            r37 = globalThis;
            r39 = H.globalValue("String");
            r38 = r35.done;
            r38 = Reflect.apply(r39, r2, [r38]);
            r36.done = r38;
            r38 = H.globalValue("String");
            r37 = r35.total;
            r37 = Reflect.apply(r38, r2, [r37]);
            r36.total = r37;
            r35 = r35.name;
            r36.name = r35;
            r35 = "devices.sync.preparing";
            r35 = Reflect.apply(r28, r2, [r35, r36]);
            r31.children = r35;
            r23 = Reflect.apply(r34, r2, [r32, r31]);
          case 2460:
            r22[1] = r23;
            r18.children = r22;
            r17 = Reflect.apply(r20, r2, [r19, r18]);
          case 2474:
            r16[1] = r17;
            r19 = r25.jsxs;
            r18 = r21.View;
            r17 = {style: null, children: null};
            r20 = r27.actions;
            r17.style = r20;
            r23 = r25.jsx;
            r22 = r21.TouchableOpacity;
            r20 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, children: null};
            r32 = r27.button;
            r31 = [];
            r31[0] = r32;
            r32 = r27.secondaryButton;
            r31[1] = r32;
            r32 = {borderColor: null};
            r34 = r30.border;
            r32.borderColor = r34;
            r31[2] = r32;
            r20.style = r31;
            r29 = make23460(r29);
            r20.onPress = r29;
            if (r33) { block = 2595; continue; }
            r29 = "common.refresh";
            r29 = Reflect.apply(r28, r2, [r29]);
            block = 2604; continue;
          case 2595:
            r31 = "common.retrying";
            r29 = Reflect.apply(r28, r2, [r31]);
          case 2604:
            r20.accessibilityLabel = r29;
            r29 = {busy: null, disabled: null};
            r29.busy = r33;
            r29.disabled = r33;
            r20.accessibilityState = r29;
            r20.disabled = r33;
            r32 = r25.jsx;
            r31 = r24.default;
            r29 = {style: null, children: null};
            r35 = r27.buttonText;
            r34 = [];
            r34[0] = r35;
            r35 = {color: null};
            r36 = r30.text;
            r35.color = r36;
            r34[1] = r35;
            r29.style = r34;
            if (r33) { block = 2697; continue; }
            r33 = "common.refresh";
            r33 = Reflect.apply(r28, r2, [r33]);
            block = 2706; continue;
          case 2697:
            r34 = "common.retrying";
            r33 = Reflect.apply(r28, r2, [r34]);
          case 2706:
            r29.children = r33;
            r29 = Reflect.apply(r32, r2, [r31, r29]);
            r20.children = r29;
            r22 = Reflect.apply(r23, r2, [r22, r20]);
            r20 = [];
            r20[0] = r22;
            r23 = r25.jsx;
            r22 = r21.TouchableOpacity;
            r21 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r31 = r27.button;
            r29 = [];
            r29[0] = r31;
            r31 = {backgroundColor: null};
            r32 = r30.primary;
            r31.backgroundColor = r32;
            r29[1] = r31;
            r21.style = r29;
            r21.onPress = r26;
            r26 = r25.jsx;
            r25 = r24.default;
            r24 = {style: null, children: null};
            r29 = r27.buttonText;
            r27 = [];
            r27[0] = r29;
            r29 = {color: null};
            r30 = r30.white;
            r29.color = r30;
            r27[1] = r29;
            r24.style = r27;
            r27 = "devices.sync.close";
            r27 = Reflect.apply(r28, r2, [r27]);
            r24.children = r27;
            r24 = Reflect.apply(r26, r2, [r25, r24]);
            r21.children = r24;
            r21 = Reflect.apply(r23, r2, [r22, r21]);
            r20[1] = r21;
            r17.children = r20;
            r17 = Reflect.apply(r19, r2, [r18, r17]);
            r16[2] = r17;
            r13.children = r16;
            r13 = Reflect.apply(r15, r2, [r14, r13]);
            r10.children = r13;
            r10 = Reflect.apply(r12, r2, [r11, r10]);
            r7.children = r10;
            r7 = Reflect.apply(r9, r2, [r8, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F23454
  function make23454(env) {
    return H.capture(function fn23454() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r1 = env.p;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[9];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.acquireKeepAwake;
      r2 = Reflect.apply(r2, r0, []);
      r1 = make32125(r1);
      return r1;
    }, env);
  }

  // F23455
  function make23455(env) {
    return H.capture(function fn23455() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = r5[0];
      if (!(r4)) {
        r6 = r5[6];
        r1 = void 0;
        r4 = [];
        r4 = Reflect.apply(r6, r1, [r4]);
        r6 = r5[8];
        r4 = {};
        r4 = Reflect.apply(r6, r1, [r4]);
        r6 = r5[9];
        r4 = [];
        r4 = Reflect.apply(r6, r1, [r4]);
        r4 = r5[4];
        r2 = null;
        r4 = Reflect.apply(r4, r1, [r2]);
        r4 = r5[11];
        r0 = 0;
        r4 = Reflect.apply(r4, r1, [r0]);
        r6 = r5[12];
        r4 = "";
        r4 = Reflect.apply(r6, r1, [r4]);
        r4 = r5[13];
        r2 = false;
        r4 = Reflect.apply(r4, r1, [r2]);
        return r1;
      }
      r4 = H.scope(env);
      r1 = false;
      r4[0] = r1;
      r7 = r5[17];
      r6 = globalThis;
      r8 = H.globalValue("Date");
      r6 = r8.now;
      r6 = Reflect.apply(r6, r8, []);
      r7.current = r6;
      r6 = r5[16];
      r2 = null;
      r1 = void 0;
      r6 = Reflect.apply(r6, r1, [r2]);
      r6 = r5[3];
      r3 = true;
      r6 = Reflect.apply(r6, r1, [r3]);
      r7 = r5[12];
      r6 = "";
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r5[4];
      r6 = Reflect.apply(r6, r1, [r2]);
      r7 = r5[9];
      r6 = [];
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r5[11];
      r0 = 0;
      r6 = Reflect.apply(r6, r1, [r0]);
      r6 = r5[8];
      r5 = {};
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = env.p;
      r5 = r5[2];
      r6 = r5.default;
      r5 = make32126(r4);
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = Reflect.apply(r5, r1, []);
      r4 = make32127(r4);
      return r4;
    }, env);
  }

  // F23456
  function make23456(env) {
    return H.capture(function fn23456() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = r4[0];
      if (r3) {
        r3 = r4[5];
        r3 = r3.length;
        r0 = 1;
        if (!(r3 <= r0)) {
          r3 = H.scope(env);
          r5 = globalThis;
          r5 = H.globalValue("setInterval");
          r6 = env.p;
          r2 = r6[7];
          r1 = void 0;
          r4 = make32128(r4);
          r4 = Reflect.apply(r5, r1, [r4, r2]);
          r3[0] = r4;
          r3 = make32129(r3);
          return r3;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23457
  function make23457(env) {
    return H.capture(function fn23457() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[0];
      if (r3) {
        r3 = r2[15];
        r1 = null;
        if (!(!(r3 === r1))) {
          r2 = r2[5];
          r2 = r2.length;
          if (r2) {
            r2 = H.scope(env);
            r1 = false;
            r2[0] = r1;
            r3 = globalThis;
            r4 = H.globalValue("setInterval");
            r0 = 2500;
            r1 = void 0;
            r3 = make32130(r2);
            r3 = Reflect.apply(r4, r1, [r3, r0]);
            r2[1] = r3;
            r2 = make32131(r2);
            return r2;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23458
  function make23458(env) {
    return H.capture(function fn23458() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[0];
            if (!r1) { block = 22; continue; }
            r4 = r2[5];
            r1 = r4.length;
            if (r1) { block = 26; continue; }
          case 22:
            r0 = void 0;
            return r0;
          case 26:
            r1 = H.scope(env);
            r3 = r2[10];
            r4 = r4[r3];
            r1[0] = r4;
            if (!r4) { block = 123; continue; }
            r4 = r2[7];
            r4 = r4[r3];
            if (r4) { block = 123; continue; }
            r2 = r2[18];
            r4 = r2.current;
            r4 = r4[r3];
            if (r4) { block = 123; continue; }
            r0 = false;
            r1[1] = r0;
            r2 = r2.current;
            r0 = true;
            r2[r3] = r0;
            r2 = env.p;
            r2 = r2[2];
            r3 = r2.default;
            r0 = void 0;
            r2 = make32132(r1);
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = Reflect.apply(r2, r0, []);
            r1 = make32133(r1);
            return r1;
          case 123:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F23459
  function make23459(env) {
    return H.capture(function fn23459(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[5];
      const get_default = value2.default;
      const value3 = {style: null, children: null};
      const value4 = get_p[10];
      const get_missing = value4.missing;
      const value5 = [];
      value5[0] = get_missing;
      const value6 = {color: null};
      const value7 = env[1];
      const get_textMuted = value7.textMuted;
      value6.color = get_textMuted;
      value5[1] = value6;
      value3.style = value5;
      const value8 = env[2];
      const value9 = {name: null, reason: null};
      const get_name = arg1.name;
      value9.name = get_name;
      const value10 = get_p[0];
      const value11 = get_p[1];
      const value12 = value11[12];
      const value13 = value10(value12);
      const get_missingReasonKey = value13.missingReasonKey;
      const get_reason = arg1.reason;
      const value14 = get_missingReasonKey(get_reason);
      const value15 = value8(value14);
      value9.reason = value15;
      const value16 = value8("devices.sync.failedLine", value9);
      value3.children = value16;
      const get_name2 = arg1.name;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value17 = Reflect.apply(get_concat, "", [get_name2, "-", arg2]);
      return get_jsx(get_default, value3, value17);
    }, env);
  }

  // F23460 · onPress
  function make23460(env) {
    return H.capture(function onPress() {
      const value = env[14];
      const value2 = make32134(void 0);
      return value(value2);
    }, env);
  }

  // F32125
  function make32125(env) {
    return H.capture(function fn32125() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_releaseKeepAwake = value4.releaseKeepAwake;
      return get_releaseKeepAwake();
    }, env);
  }

  // F32126
  function make32126(env) {
    return H.capture(function fn32126() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36743(scope));
    }, env);
  }

  // F32127
  function make32127(env) {
    return H.capture(function fn32127() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F32128
  function make32128(env) {
    return H.capture(function fn32128() {
      const value = env[11];
      const value2 = make36744(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F32129
  function make32129(env) {
    return H.capture(function fn32129() {
      const global_clearInterval = H.globalValue("clearInterval");
      const value = env[0];
      return global_clearInterval(value);
    }, env);
  }

  // F32130
  function make32130(env) {
    return H.capture(function fn32130() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[10];
      const value5 = value2(value4);
      const get_pollImportAcks = value5.pollImportAcks;
      const get_p = env.p;
      const value6 = get_p[17];
      const get_current = value6.current;
      const value7 = get_pollImportAcks(get_current);
      const get_then = value7.then;
      const value8 = make36745(env);
      const value9 = Reflect.apply(get_then, value7, [value8]);
      const get_catch = value9.catch;
      const value10 = make36746(void 0);
      Reflect.apply(get_catch, value9, [value10]);
      return void 0;
    }, env);
  }

  // F32131
  function make32131(env) {
    return H.capture(function fn32131() {
      env[0] = true;
      const global_clearInterval = H.globalValue("clearInterval");
      const value = env[1];
      global_clearInterval(value);
      return void 0;
    }, env);
  }

  // F32132
  function make32132(env) {
    return H.capture(function fn32132() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36747(scope));
    }, env);
  }

  // F32133
  function make32133(env) {
    return H.capture(function fn32133() {
      env[1] = true;
      return void 0;
    }, env);
  }

  // F32134
  function make32134(env) {
    return H.capture(function fn32134(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F36743 · ?anon_0_
  function make36743(env) {
    return H.capture(function fn36743() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 618; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p.p;
              r8 = false;
              if (r13 === r7) { block = 584; continue; }
            case 55:
              handler = 536;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 407; continue; }
              if (r5 === r13) { block = 370; continue; }
              if (r4 === r13) { block = 267; continue; }
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 211; continue; }
              r14 = r1[0];
              r13 = r1[1];
              r14[0] = r0;
              r15 = r13[0];
              if (r15) { block = 168; continue; }
              r15 = r13.p;
              r17 = r15[6];
              r16 = r14[0];
              r16 = r16.frames;
              r16 = Reflect.apply(r17, r10, [r16]);
              r15 = r15[9];
              r14 = r14[0];
              r14 = r14.missing;
              r14 = Reflect.apply(r15, r10, [r14]);
              r1[3] = r5;
              block = 323; continue;
            case 168:
              handler = 536;
              r1[3] = r12;
              r14 = r13[0];
              if (r14) { block = 192; continue; }
              r13 = r13.p;
              r13 = r13[3];
              r13 = Reflect.apply(r13, r10, [r8]);
            case 192:
              handler = 536;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 211:
              handler = 536;
              r1[3] = r12;
              r13 = r1[1];
              r14 = r13[0];
              if (r14) { block = 239; continue; }
              r13 = r13.p;
              r13 = r13[3];
              r13 = Reflect.apply(r13, r10, [r8]);
            case 239:
              handler = 536;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 258:
              handler = 536;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 267:
              handler = 536;
              r14 = r1[0];
              r13 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r5;
              r14[1] = r15;
              r14 = r13[0];
              if (r14) { block = 323; continue; }
              r14 = r13.p;
              r14 = r14[12];
              r13 = r13.p.p;
              r13 = r13[9];
              r13 = Reflect.apply(r13, r10, [r15]);
              r13 = Reflect.apply(r14, r10, [r13]);
            case 323:
              handler = 536;
              r1[3] = r12;
              r13 = r1[1];
              r14 = r13[0];
              if (r14) { block = 351; continue; }
              r13 = r13.p;
              r13 = r13[3];
              r13 = Reflect.apply(r13, r10, [r8]);
            case 351:
              handler = 536;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 370:
              handler = 536;
              r14 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r15 = r14[0];
              if (r15) { block = 405; continue; }
              r14 = r14.p;
              r14 = r14[3];
              r14 = Reflect.apply(r14, r10, [r8]);
            case 405:
              handler = 536;
              throw r13;
            case 407:
              handler = 536;
              if (r3 === r5) { block = 527; continue; }
              if (r3 === r4) { block = 508; continue; }
              r1[1] = r11;
              r13 = H.scope(r11);
              r1[0] = r13;
              r13[0] = r10;
              r1[3] = r4;
              r14 = r9[0];
              r13 = r9[1];
              r13 = r13[10];
              r13 = Reflect.apply(r14, r10, [r13]);
              r14 = r13.exportBundle;
              r13 = {onProgress: null};
              r15 = make38324(r11);
              r13.onProgress = r15;
              r14 = Reflect.apply(r14, r10, [r13]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 508:
              handler = 536;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 527:
              handler = 536;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 536:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 575; continue; }
              if (r5 === r13) { block = 566; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 566:
              handler = -1;
              r1[4] = r5;
              block = 55; continue;
            case 575:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 584:
              handler = -1;
              if (r3 === r5) { block = 616; continue; }
              if (r3 === r4) { block = 604; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 604:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 616:
              handler = -1;
              throw r0;
            case 618:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36744
  function make36744(env) {
    return H.capture(function fn36744(arg1) {
      const value = arg1 + 1;
      const value2 = env[5];
      const get_length = value2.length;
      return value % get_length;
    }, env);
  }

  // F36745
  function make36745(env) {
    return H.capture(function fn36745(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r2 = arg1;
        r0 = null;
        if (!(r2 === r0)) {
          r1 = env.p;
          r1 = r1[16];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36746
  function make36746(env) {
    return H.capture(function fn36746() {
      return void 0;
    }, env);
  }

  // F36747 · ?anon_0_
  function make36747(env) {
    return H.capture(function fn36747() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 543; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = r14.p;
              r12 = void 0;
              r11 = r14.p.p;
              r10 = false;
              r9 = true;
              r8 = "devices.sync.noQrModule";
              if (r16 === r7) { block = 509; continue; }
            case 65:
              handler = 461;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 338; continue; }
              if (r5 === r16) { block = 300; continue; }
              if (r4 === r16) { block = 202; continue; }
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 145; continue; }
              r16 = r1[0];
              r17 = r1[1];
              r16[0] = r0;
              r18 = r17[1];
              if (r18) { block = 139; continue; }
              r17 = r17.p;
              r17 = r17[8];
              r16 = make38325(r16);
              r16 = Reflect.apply(r17, r12, [r16]);
            case 139:
              handler = 461;
              r1[3] = r5;
              block = 252; continue;
            case 145:
              handler = 461;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r17 = r16[18];
              r17 = r17.current;
              r16 = r16[10];
              r17[r16] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 193:
              handler = 461;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 202:
              handler = 461;
              r16 = r1[1];
              r6 = r1[2];
              r1[3] = r5;
              r17 = r16[1];
              if (r17) { block = 252; continue; }
              r16 = r16.p;
              r17 = r16[13];
              r17 = Reflect.apply(r17, r12, [r9]);
              r17 = r16[12];
              r16 = r16[2];
              r16 = Reflect.apply(r16, r12, [r8]);
              r16 = Reflect.apply(r17, r12, [r16]);
            case 252:
              handler = 461;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r17 = r16[18];
              r17 = r17.current;
              r16 = r16[10];
              r17[r16] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 300:
              handler = 461;
              r17 = r1[1];
              r16 = r1[2];
              r6 = r16;
              r1[3] = r15;
              r17 = r17.p;
              r18 = r17[18];
              r18 = r18.current;
              r17 = r17[10];
              r18[r17] = r10;
              throw r16;
            case 338:
              handler = 461;
              if (r3 === r5) { block = 452; continue; }
              if (r3 === r4) { block = 433; continue; }
              r1[1] = r14;
              r16 = H.scope(r13);
              r1[0] = r16;
              r16[0] = r12;
              r1[3] = r4;
              r17 = r11[0];
              r16 = r11[1];
              r16 = r16[11];
              r16 = Reflect.apply(r17, r12, [r16]);
              r18 = r16.encodeQr;
              r17 = r14[0];
              r16 = r11[8];
              r17 = Reflect.apply(r18, r12, [r17, r16]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 433:
              handler = 461;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 452:
              handler = 461;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 461:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 500; continue; }
              if (r5 === r16) { block = 491; continue; }
              r1[4] = r4;
              block = 65; continue;
            case 491:
              handler = -1;
              r1[4] = r5;
              block = 65; continue;
            case 500:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 509:
              handler = -1;
              if (r3 === r5) { block = 541; continue; }
              if (r3 === r4) { block = 529; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 529:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 541:
              handler = -1;
              throw r0;
            case 543:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38324 · onProgress
  function make38324(env) {
    return H.capture(function onProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r2 = env;
      r0 = r2[0];
      if (!(r0)) {
        r2 = env.p;
        r2 = r2[4];
        r0 = void 0;
        r1 = make38921(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38325
  function make38325(env) {
    return H.capture(function fn38325(arg1) {
      const value = {};
      H.spread(value, arg1);
      const get_p = env.p;
      const value2 = get_p[10];
      const value3 = env[0];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value4 = Reflect.apply(get_concat, "data:image/png;base64,", [value3]);
      H.own(value, value2, value4, true);
      return value;
    }, env);
  }

  // F38921
  function make38921(env) {
    return H.capture(function fn38921() {
      return env[0];
    }, env);
  }

  return make1737(void 0);
};
