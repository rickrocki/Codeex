// Metro 1206 · FailureView
module.exports = function(H) {
  // F1207
  function make1207(env) {
    return H.capture(function module1206(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make9237(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FailureView = make9236(scope);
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
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {page: null, block: null, inline: null, inlineText: null, inlineAction: null, inlineActionText: null, head: null, headPage: null, pageTitle: null, blockTitle: null, pageMessage: null, blockMessage: null, detail: null, detailText: null, actions: null, actionsPage: null, button: null, buttonShape: null, buttonText: null, label: null, pressed: null};
      const value17 = {flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center", paddingHorizontal: 32, paddingVertical: 24, gap: 10};
      value16.page = value17;
      const value18 = {alignSelf: "stretch", alignItems: "flex-start", paddingVertical: 12, gap: 8};
      value16.block = value18;
      const value19 = {alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 6};
      value16.inline = value19;
      const value20 = {fontSize: 12, lineHeight: 18, flexShrink: 1};
      value16.inlineText = value20;
      const value21 = {paddingHorizontal: 4};
      value16.inlineAction = value21;
      const value22 = {fontSize: 12, fontWeight: "600"};
      value16.inlineActionText = value22;
      const value23 = {flexDirection: "row", alignItems: "center", gap: 8};
      value16.head = value23;
      const value24 = {flexDirection: "column", gap: 10};
      value16.headPage = value24;
      const value25 = {fontSize: 16, fontWeight: "600", textAlign: "center"};
      value16.pageTitle = value25;
      const value26 = {fontSize: 14, fontWeight: "600", flexShrink: 1};
      value16.blockTitle = value26;
      const value27 = {fontSize: 13, lineHeight: 20, textAlign: "center"};
      value16.pageMessage = value27;
      const value28 = {fontSize: 12, lineHeight: 18};
      value16.blockMessage = value28;
      const value29 = {alignSelf: "stretch", maxHeight: 180, borderWidth: null, borderRadius: 10, borderCurve: "continuous", padding: 10};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value29.borderWidth = get_hairlineWidth;
      value16.detail = value29;
      const value30 = {fontFamily: null, fontSize: 11, lineHeight: 17};
      const value31 = dependencies[18];
      const imported11 = metroRequire(value31);
      const get_monoFamilyFor = imported11.monoFamilyFor;
      const value32 = get_monoFamilyFor("android", "monospace");
      value30.fontFamily = value32;
      value16.detailText = value30;
      const value33 = {flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 10, marginTop: 4};
      value16.actions = value33;
      const value34 = {justifyContent: "center", marginTop: 6};
      value16.actionsPage = value34;
      const value35 = {alignItems: "center", justifyContent: "center"};
      value16.button = value35;
      const value36 = {paddingHorizontal: 18, paddingVertical: 9, borderRadius: 10, borderWidth: null, borderColor: "transparent"};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value36.borderWidth = get_hairlineWidth2;
      value16.buttonShape = value36;
      const value37 = {paddingHorizontal: 10, paddingVertical: 6};
      value16.buttonText = value37;
      const value38 = {fontSize: 13, fontWeight: "600"};
      value16.label = value38;
      const value39 = {opacity: 0.7};
      value16.pressed = value39;
      const value40 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[9] = value40;
      return void 0;
    }, env);
  }

  // F9236 · FailureView
  function make9236(env) {
    return H.capture(function FailureView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r20 = r9.size;
            r16 = r9.tone;
            r2 = void 0;
            if (!(r16 === r2)) { block = 23; continue; }
            r16 = "error";
          case 23:
            r10 = H.scope(env);
            r15 = r9.title;
            r10[0] = r15;
            r27 = r9.message;
            r10[1] = r27;
            r35 = r9.detail;
            r10[2] = r35;
            r12 = r9.actions;
            if (!(r12 === r2)) { block = 67; continue; }
            r12 = [];
          case 67:
            r30 = r9.copyable;
            if (!(r30 === r2)) { block = 79; continue; }
            r30 = true;
          case 79:
            r7 = r9.feedbackScene;
            r10[3] = r7;
            r6 = r9.source;
            r10[4] = r6;
            r8 = r9.feedback;
            if (!(r8 === r2)) { block = 110; continue; }
            r8 = true;
          case 110:
            r19 = r9.style;
            r9 = r9.pressFeedback;
            if (!(r9 === r2)) { block = 127; continue; }
            r9 = false;
          case 127:
            r11 = env;
            r10[5] = r9;
            r10[6] = r2;
            r10[7] = r2;
            if (r9) { block = 156; continue; }
            r9 = r11[4];
            r28 = r9.Pressable;
            block = 165; continue;
          case 156:
            r9 = r11[6];
            r28 = r9.default;
          case 165:
            r14 = r11[0];
            r9 = r11[1];
            r13 = r9[8];
            r13 = Reflect.apply(r14, r2, [r13]);
            r13 = r13.useTheme;
            r13 = Reflect.apply(r13, r2, []);
            r36 = r13.colors;
            r13 = r9[9];
            r13 = Reflect.apply(r14, r2, [r13]);
            r13 = r13.useT;
            r33 = Reflect.apply(r13, r2, []);
            r13 = r11[3];
            r13 = r13.useState;
            r4 = false;
            r17 = Reflect.apply(r13, r2, [r4]);
            r18 = r17;
            r13 = H.begin(r18);
            r17 = r18;
            step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
            r21 = r13;
            r3 = r21 === r2;
            r39 = void 0;
            if (r3) { block = 258; continue; }
            r39 = r17;
          case 258:
            r17 = void 0;
            if (r3) { block = 288; continue; }
            step = H.next(r13); if (step) { r18 = step.value; } else { r13 = r18 = void 0; };
            r21 = r13;
            r5 = r21 === r2;
            r17 = void 0;
            r3 = r5;
            if (r5) { block = 288; continue; }
            r17 = r18;
            r3 = r5;
          case 288:
            r10[6] = r17;
            if (r3) { block = 298; continue; }
            H.close(r13, false);
          case 298:
            r13 = "error";
            if (r16 === r13) { block = 313; continue; }
            r18 = r36.textSecondary;
            block = 318; continue;
          case 313:
            r18 = r36.error;
          case 318:
            if (!r30) { block = 329; continue; }
            r13 = "inline";
            r30 = r20 !== r13;
          case 329:
            if (!r30) { block = 360; continue; }
            r13 = globalThis;
            r16 = H.globalValue("Boolean");
            r13 = r15;
            if (r15) { block = 349; continue; }
            r13 = r27;
          case 349:
            if (r13) { block = 355; continue; }
            r13 = r35;
          case 355:
            r30 = Reflect.apply(r16, r2, [r13]);
          case 360:
            r13 = "inline";
            r3 = r20 === r13;
            r26 = r8 !== r4;
            if (!r26) { block = 378; continue; }
            r26 = !r3;
          case 378:
            if (!r26) { block = 409; continue; }
            r8 = globalThis;
            r13 = H.globalValue("Boolean");
            r8 = r15;
            if (r8) { block = 398; continue; }
            r8 = r27;
          case 398:
            if (r8) { block = 404; continue; }
            r8 = r35;
          case 404:
            r26 = Reflect.apply(r13, r2, [r8]);
          case 409:
            r25 = null;
            r4 = r7 == r25;
            r41 = void 0;
            if (r4) { block = 425; continue; }
            r41 = r7.source;
          case 425:
            if (r41) { block = 431; continue; }
            r41 = r6;
          case 431:
            if (r41) { block = 440; continue; }
            r41 = "app.failure";
          case 440:
            r10[7] = r41;
            r13 = r11[7];
            r8 = r13.jsxs;
            r21 = r11[4];
            r7 = r21.View;
            r6 = {style: null, children: null};
            r16 = r11[9];
            if (r3) { block = 1431; continue; }
            r17 = "page";
            r3 = r20 === r17;
            if (r3) { block = 500; continue; }
            r20 = r16.block;
            r34 = r16;
            block = 509; continue;
          case 500:
            r20 = r16.page;
            r34 = r16;
          case 509:
            r17 = [];
            r17[0] = r20;
            r17[1] = r19;
            r6.style = r17;
            r22 = r13.jsxs;
            r20 = r21.View;
            r17 = r34.head;
            r23 = [];
            r23[0] = r17;
            r24 = null;
            if (!r3) { block = 560; continue; }
            r24 = r34.headPage;
          case 560:
            r17 = {style: null, children: null};
            r23[1] = r24;
            r17.style = r23;
            r29 = r13.jsx;
            r23 = r9[14];
            r23 = Reflect.apply(r14, r2, [r23]);
            r24 = r23.IconWarningOutline16;
            r0 = 15;
            if (!r3) { block = 603; continue; }
            r0 = 26;
          case 603:
            r23 = {size: null, color: null};
            r23.size = r0;
            r23.color = r18;
            r24 = Reflect.apply(r29, r2, [r24, r23]);
            r23 = [];
            r23[0] = r24;
            r32 = r13.jsx;
            r29 = r11[5];
            r31 = r29.default;
            if (r3) { block = 656; continue; }
            r38 = r34.blockTitle;
            block = 662; continue;
          case 656:
            r38 = r34.pageTitle;
          case 662:
            r24 = {style: null, children: null};
            r37 = [];
            r37[0] = r38;
            r38 = {color: null};
            r38.color = r18;
            r37[1] = r38;
            r24.style = r37;
            r24.children = r15;
            r24 = Reflect.apply(r32, r2, [r31, r24]);
            r23[1] = r24;
            r17.children = r23;
            r20 = Reflect.apply(r22, r2, [r20, r17]);
            r17 = [];
            r17[0] = r20;
            r20 = null;
            if (!r27) { block = 805; continue; }
            r24 = r13.jsx;
            r23 = r29.default;
            if (r3) { block = 752; continue; }
            r32 = r34.blockMessage;
            block = 758; continue;
          case 752:
            r32 = r34.pageMessage;
          case 758:
            r22 = {style: null, children: null};
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r37 = r36.textSecondary;
            r32.color = r37;
            r31[1] = r32;
            r22.style = r31;
            r22.children = r27;
            r20 = Reflect.apply(r24, r2, [r23, r22]);
          case 805:
            r17[1] = r20;
            r20 = null;
            if (!r3) { block = 964; continue; }
            r20 = null;
            if (!r35) { block = 964; continue; }
            r24 = r13.jsx;
            r23 = r21.ScrollView;
            r22 = {style: null, showsVerticalScrollIndicator: false, children: null};
            r31 = r34.detail;
            r27 = [];
            r27[0] = r31;
            r31 = {backgroundColor: null, borderColor: null};
            r32 = r36.surface;
            r31.backgroundColor = r32;
            r32 = r36.border;
            r31.borderColor = r32;
            r27[1] = r31;
            r22.style = r27;
            r32 = r13.jsx;
            r31 = r29.default;
            r27 = {style: null, selectable: true, children: null};
            r38 = r34.detailText;
            r37 = [];
            r37[0] = r38;
            r38 = {color: null};
            r40 = r36.textMuted;
            r38.color = r40;
            r37[1] = r38;
            r27.style = r37;
            r27.children = r35;
            r27 = Reflect.apply(r32, r2, [r31, r27]);
            r22.children = r27;
            r20 = Reflect.apply(r24, r2, [r23, r22]);
          case 964:
            r17[2] = r20;
            r20 = r12.length;
            r0 = 0;
            if (r20 > r0) { block = 990; continue; }
            if (r30) { block = 990; continue; }
            r20 = null;
            if (!r26) { block = 1415; continue; }
          case 990:
            r23 = r13.jsxs;
            r22 = r21.View;
            r21 = r34.actions;
            r24 = [];
            r24[0] = r21;
            r27 = null;
            if (!r3) { block = 1025; continue; }
            r27 = r34.actionsPage;
          case 1025:
            r21 = {style: null, children: null};
            r24[1] = r27;
            r21.style = r24;
            r27 = r12.map;
            r24 = make21894(r10);
            r27 = Reflect.apply(r27, r12, [r24]);
            r24 = [];
            r24[0] = r27;
            r27 = null;
            if (!r30) { block = 1207; continue; }
            r32 = make21892(r10);
            r31 = r13.jsx;
            r30 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 6, style: null, children: null};
            r30.onPress = r32;
            r38 = "common.copy";
            r32 = Reflect.apply(r33, r2, [r38]);
            r30.accessibilityLabel = r32;
            r32 = make21895(r11);
            r30.style = r32;
            r37 = r13.jsx;
            r35 = r29.default;
            r32 = {style: null, children: null};
            r42 = r34.label;
            r40 = [];
            r40[0] = r42;
            r42 = {color: null};
            r43 = r36.accent;
            r42.color = r43;
            r40[1] = r42;
            r32.style = r40;
            if (r39) { block = 1178; continue; }
            r38 = Reflect.apply(r33, r2, [r38]);
            block = 1187; continue;
          case 1178:
            r39 = "common.copied";
            r38 = Reflect.apply(r33, r2, [r39]);
          case 1187:
            r32.children = r38;
            r32 = Reflect.apply(r37, r2, [r35, r32]);
            r30.children = r32;
            r27 = Reflect.apply(r31, r2, [r28, r30]);
          case 1207:
            r24[1] = r27;
            r25 = null;
            if (!r26) { block = 1401; continue; }
            r27 = r13.jsx;
            r26 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 6, style: null, children: null};
            r30 = make21896(r10);
            r26.onPress = r30;
            r32 = "feedback.sendThisIssue";
            r40 = Reflect.apply(r33, r2, [r32]);
            r30 = "feedback.sceneRecorded";
            r48 = Reflect.apply(r33, r2, [r30]);
            r30 = "feedback.source";
            r46 = Reflect.apply(r33, r2, [r30]);
            r30 = globalThis;
            r30 = H.globalValue("HermesInternal");
            r37 = r30.concat;
            r45 = " ";
            r31 = " · ";
            r51 = "";
            r50 = r40;
            r49 = r31;
            r47 = r31;
            r44 = r41;
            r30 = Reflect.apply(r37, r51, [r50, r49, r48, r47, r46, r45, r44]);
            r26.accessibilityLabel = r30;
            r30 = make21897(r11);
            r26.style = r30;
            r31 = r13.jsx;
            r30 = r29.default;
            r29 = {style: null, children: null};
            r35 = r34.label;
            r34 = [];
            r34[0] = r35;
            r35 = {color: null};
            r36 = r36.accent;
            r35.color = r36;
            r34[1] = r35;
            r29.style = r34;
            r32 = Reflect.apply(r33, r2, [r32]);
            r29.children = r32;
            r29 = Reflect.apply(r31, r2, [r30, r29]);
            r26.children = r29;
            r25 = Reflect.apply(r27, r2, [r28, r26]);
          case 1401:
            r24[2] = r25;
            r21.children = r24;
            r20 = Reflect.apply(r23, r2, [r22, r21]);
          case 1415:
            r17[3] = r20;
            r6.children = r17;
            r17 = Reflect.apply(r8, r2, [r7, r6]);
            return r17;
          case 1431:
            r20 = r16.inline;
            r17 = [];
            r17[0] = r20;
            r17[1] = r19;
            r6.style = r17;
            r17 = r13.jsx;
            r9 = r9[14];
            r9 = Reflect.apply(r14, r2, [r9]);
            r14 = r9.IconWarningOutline16;
            r9 = {size: 13, color: null};
            r9.color = r18;
            r14 = Reflect.apply(r17, r2, [r14, r9]);
            r9 = [];
            r9[0] = r14;
            r14 = r13.jsx;
            r11 = r11[5];
            r13 = r11.default;
            r11 = {style: null, numberOfLines: 2, children: null};
            r17 = r16.inlineText;
            r16 = [];
            r16[0] = r17;
            r17 = {color: null};
            r17.color = r18;
            r16[1] = r17;
            r11.style = r16;
            r11.children = r15;
            r11 = Reflect.apply(r14, r2, [r13, r11]);
            r9[1] = r11;
            r11 = r12.map;
            r10 = make21893(r10);
            r10 = Reflect.apply(r11, r12, [r10]);
            r9[2] = r10;
            r6.children = r9;
            r6 = Reflect.apply(r8, r2, [r7, r6]);
            return r6;
        }
      }
    }, env);
  }

  // F9237 · FailureButton
  function make9237(env) {
    return H.capture(function FailureButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r10 = H.scope(env);
      r5 = arg1;
      r12 = r5.action;
      r10[0] = r12;
      r17 = r5.inline;
      r1 = void 0;
      if (!(!(r17 === r1))) {
        r17 = false;
      }
      r10[1] = r17;
      r5 = r5.pressFeedback;
      if (!(!(r5 === r1))) {
        r5 = false;
      }
      r13 = env;
      r10[2] = r1;
      r10[3] = r1;
      r10[4] = r1;
      r10[5] = r1;
      r10[6] = r1;
      r10[7] = r1;
      r10[8] = r1;
      if (!(r5)) {
        r5 = r13[4];
        r7 = r5.Pressable;
      } else {
        r5 = r13[6];
        r7 = r5.default;
      }
      r6 = r13[0];
      r5 = r13[1];
      r8 = r5[8];
      r8 = Reflect.apply(r6, r1, [r8]);
      r8 = r8.useTheme;
      r8 = Reflect.apply(r8, r1, []);
      r8 = r8.colors;
      r5 = r5[9];
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.useT;
      r14 = Reflect.apply(r5, r1, []);
      r10[2] = r14;
      r5 = r13[3];
      r6 = r5.useState;
      r3 = false;
      r9 = Reflect.apply(r6, r1, [r3]);
      r15 = r9;
      r6 = H.begin(r15);
      r9 = r15;
      step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
      r9 = r6;
      r2 = r9 === r1;
      r9 = void 0;
      if (!(r2)) {
        r9 = r11;
      }
      r11 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
        r16 = r6;
        r4 = r16 === r1;
        r11 = void 0;
        r2 = r4;
        if (!(r4)) {
          r11 = r15;
          r2 = r4;
        }
      }
      r10[3] = r11;
      if (!(r2)) {
        H.close(r6, false);
      }
      r5 = r5.useRef;
      r5 = Reflect.apply(r5, r1, [r3]);
      r10[4] = r5;
      r5 = globalThis;
      r6 = H.globalValue("Boolean");
      r5 = r12.busy;
      if (!(r5)) {
        r5 = r9;
      }
      r11 = Reflect.apply(r6, r1, [r5]);
      r10[5] = r11;
      r5 = H.scope(r10);
      r5[0] = r1;
      r6 = r13[2];
      r9 = r6.default;
      r6 = make31364(r5);
      r6 = Reflect.apply(r9, r1, [r6]);
      r5[0] = r6;
      r5 = make31365(r5);
      r10[6] = r5;
      r16 = "text";
      r15 = r16;
      if (!(r17)) {
        r5 = r12.kind;
        r3 = null;
        if (!(!(r5 == r3))) {
          r5 = "primary";
        }
        r15 = r5;
      }
      r10[7] = r15;
      r5 = "primary";
      r3 = r15 === r5;
      if (!(r3)) {
        r6 = "secondary";
        r5 = null;
        if (!(!(r15 === r6))) {
          r6 = {backgroundColor: null, borderColor: null};
          r9 = r8.surface;
          r6.backgroundColor = r9;
          r9 = r8.border;
          r6.borderColor = r9;
          r5 = r6;
        }
      } else {
        r6 = {backgroundColor: null};
        r9 = r8.primary;
        r6.backgroundColor = r9;
        r5 = r6;
      }
      r10[8] = r5;
      r9 = r13[7];
      r6 = r9.jsx;
      r5 = {onPress: null, disabled: null, accessibilityState: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
      r18 = make21898(r10);
      r5.onPress = r18;
      r5.disabled = r11;
      r18 = {busy: null, disabled: null};
      r18.busy = r11;
      r18.disabled = r11;
      r5.accessibilityState = r18;
      r2 = void 0;
      if (r17) {
        r2 = 6;
      }
      r5.hitSlop = r2;
      if (!(r11)) {
        r18 = r12.label;
      } else {
        r19 = r12.busyLabel;
        if (!(r19)) {
          r20 = "common.retrying";
          r19 = Reflect.apply(r14, r1, [r20]);
        }
        r18 = r19;
      }
      r5.accessibilityLabel = r18;
      r10 = make21899(r10);
      r5.style = r10;
      r10 = r9.jsx;
      r9 = r13[5];
      r9 = r9.default;
      r13 = r13[9];
      if (!(r17)) {
        r17 = r13.label;
      } else {
        r17 = r13.inlineActionText;
      }
      r13 = [];
      r13[0] = r17;
      if (!(r3)) {
        if (!(r15 === r16)) {
          r16 = r8.text;
        } else {
          r16 = r8.accent;
        }
      } else {
        r16 = r8.white;
      }
      r8 = {style: null, children: null};
      r15 = {color: null};
      r15.color = r16;
      r13[1] = r15;
      r8.style = r13;
      if (!(r11)) {
        r11 = r12.label;
      } else {
        r12 = r12.busyLabel;
        if (!(r12)) {
          r13 = "common.retrying";
          r12 = Reflect.apply(r14, r1, [r13]);
        }
        r11 = r12;
      }
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r5.children = r8;
      r5 = Reflect.apply(r6, r1, [r7, r5]);
      return r5;
    }, env);
  }

  // F21892 · copy
  function make21892(env) {
    return H.capture(function copy() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r5 = void 0;
              r13 = void 0;
              r10 = void 0;
              handler = 707;
              r1 = env;
              r2 = r1[0];
              r4 = [];
              r4[0] = r2;
              r2 = r1[1];
              r4[1] = r2;
              r2 = r1[2];
              r4[2] = r2;
              r3 = r4.filter;
              r2 = make31360(r0);
              r3 = Reflect.apply(r3, r4, [r2]);
              r2 = r3.join;
              r11 = "\n\n";
              r5 = Reflect.apply(r2, r3, [r11]);
              r6 = env.p;
              r4 = r6[0];
              r2 = r6[1];
              r3 = r2[10];
              r3 = Reflect.apply(r4, r0, [r3]);
              r3 = r3.recentAction;
              r13 = Reflect.apply(r3, r0, []);
              r3 = r2[11];
              r3 = Reflect.apply(r4, r0, [r3]);
              r3 = r3.readDiagnosticRing;
              r8 = Reflect.apply(r3, r0, []);
              r7 = r8.filter;
              r3 = make31361(r0);
              r8 = Reflect.apply(r7, r8, [r3]);
              r7 = r8.slice;
              r3 = 3;
              r12 = 0;
              r8 = Reflect.apply(r7, r8, [r12, r3]);
              r7 = r8.map;
              r3 = make31362(r0);
              r10 = Reflect.apply(r7, r8, [r3]);
              r3 = r2[12];
              r3 = Reflect.apply(r4, r0, [r3]);
              r17 = r3.APP_VERSION;
              r3 = r2[12];
              r3 = Reflect.apply(r4, r0, [r3]);
              r20 = r3.APP_BUILD_NUMBER;
              r3 = r2[12];
              r3 = Reflect.apply(r4, r0, [r3]);
              r18 = r3.RUNTIME_VERSION;
              r3 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = ") runtime ";
              r21 = " (";
              r23 = "app ";
              r22 = r17;
              r7 = Reflect.apply(r14, r23, [r22, r21, r20, r19, r18]);
              r9 = ["---"];
              r9[1] = r7;
              r8 = H.globalValue("String");
              r6 = r6[4];
              r7 = r6.Platform;
              r7 = r7.Version;
              r14 = null;
              if (!(r7 == r14)) { block = 294; continue; }
              r7 = "";
            case 294:
              handler = 707;
              r16 = Reflect.apply(r8, r0, [r7]);
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r14 = " ";
              r8 = "android";
              r7 = "os ";
              r8 = Reflect.apply(r15, r7, [r8, r14, r16]);
              r7 = r8.trim;
              r7 = Reflect.apply(r7, r8, []);
              r9[2] = r7;
              r7 = H.globalValue("Date");
              r8 = void 0;
              r23 = r8;
              r7 = Reflect.construct(r7, []);
              r8 = H.isObject(r7) ? r7 : r8;
              r7 = r8.toISOString;
              r14 = Reflect.apply(r7, r8, []);
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "at ";
              r7 = Reflect.apply(r8, r7, [r14]);
              r9[3] = r7;
              r15 = r1[4];
              if (r15) { block = 414; continue; }
              r8 = [];
              block = 447; continue;
            case 414:
              handler = 707;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "source ";
              r14 = Reflect.apply(r14, r7, [r15]);
              r7 = [];
              r7[0] = r14;
              r8 = r7;
            case 447:
              handler = 707;
              r20 = 4;
              r22 = r9;
              r21 = r8;
              r8 = H.append(r22, r21, r20);
              r7 = r13;
              if (r7) { block = 472; continue; }
              r7 = [];
              block = 510; continue;
            case 472:
              handler = 707;
              r15 = r13.label;
              r13 = H.globalValue("HermesInternal");
              r14 = r13.concat;
              r13 = "action ";
              r14 = Reflect.apply(r14, r13, [r15]);
              r13 = [];
              r13[0] = r14;
              r7 = r13;
            case 510:
              handler = 707;
              r22 = r9;
              r21 = r7;
              r20 = r8;
              r8 = H.append(r22, r21, r20);
              r7 = r10;
              r7 = r7.length;
              if (r7 > r12) { block = 541; continue; }
              r7 = [];
              block = 593; continue;
            case 541:
              handler = 707;
              r13 = r10;
              r12 = r13.join;
              r10 = " | ";
              r13 = Reflect.apply(r12, r13, [r10]);
              r10 = H.globalValue("HermesInternal");
              r12 = r10.concat;
              r10 = "recent ";
              r12 = Reflect.apply(r12, r10, [r13]);
              r10 = [];
              r10[0] = r12;
              r7 = r10;
            case 593:
              handler = 707;
              r22 = r9;
              r21 = r7;
              r20 = r8;
              r7 = H.append(r22, r21, r20);
              r8 = r9.join;
              r7 = "\n";
              r10 = Reflect.apply(r8, r9, [r7]);
              r7 = r6.Clipboard;
              r6 = r7.setString;
              r9 = r5;
              r5 = H.globalValue("HermesInternal");
              r8 = r5.concat;
              r5 = "";
              r5 = Reflect.apply(r8, r5, [r9, r11, r10]);
              r5 = Reflect.apply(r6, r7, [r5]);
              r6 = r1[6];
              r5 = true;
              r5 = Reflect.apply(r6, r0, [r5]);
              r3 = H.globalValue("setTimeout");
              r2 = r2[13];
              r2 = Reflect.apply(r4, r0, [r2]);
              r2 = r2.COPY_FEEDBACK_MS;
              r1 = make31363(r1);
              r1 = Reflect.apply(r3, r0, [r1, r2]);
              block = 709; continue;
            case 707:
              handler = -1;
              r1 = caught;
            case 709:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F21893
  function make21893(env) {
    return H.capture(function fn21893(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[8];
      const value3 = {action: null, inline: true, pressFeedback: null};
      value3.action = arg1;
      const value4 = env[5];
      value3.pressFeedback = value4;
      const get_label = arg1.label;
      return get_jsx(value2, value3, get_label);
    }, env);
  }

  // F21894
  function make21894(env) {
    return H.capture(function fn21894(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[8];
      const value3 = {action: null, pressFeedback: null};
      value3.action = arg1;
      const value4 = env[5];
      value3.pressFeedback = value4;
      const get_label = arg1.label;
      return get_jsx(value2, value3, get_label);
    }, env);
  }

  // F21895 · style
  function make21895(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r3 = r0.pressed;
      r0 = env;
      r2 = r0[9];
      r1 = r2.button;
      r0 = [];
      r0[0] = r1;
      r1 = r2.buttonText;
      r0[1] = r1;
      r1 = null;
      if (r3) {
        r1 = r2.pressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F21896 · onPress
  function make21896(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r2 = r6[3];
      r7 = env.p;
      r3 = r7[0];
      r1 = r7[1];
      if (!(r2)) {
        r4 = r1[10];
        r0 = void 0;
        r4 = Reflect.apply(r3, r0, [r4]);
        r4 = r4.recentAction;
        r5 = Reflect.apply(r4, r0, []);
        r4 = r6[0];
        r9 = [];
        r9[0] = r4;
        r4 = r6[1];
        r9[1] = r4;
        r4 = r5;
        if (r4) {
          r4 = r5.label;
        }
        r9[2] = r4;
        r8 = r9.filter;
        r4 = globalThis;
        r5 = H.globalValue("Boolean");
        r9 = Reflect.apply(r8, r9, [r5]);
        r8 = r9.join;
        r5 = " · ";
        r8 = Reflect.apply(r8, r9, [r5]);
        r9 = r7[0];
        r5 = r7[1];
        r5 = r5[15];
        r5 = Reflect.apply(r9, r0, [r5]);
        r5 = r5.openFeedbackPage;
        r9 = r7[0];
        r7 = r7[1];
        r7 = r7[16];
        r7 = Reflect.apply(r9, r0, [r7]);
        r7 = r7.feedbackScene;
        r6 = r6[7];
        r9 = H.globalValue("Date");
        r4 = r9.now;
        r4 = Reflect.apply(r4, r9, []);
        r4 = Reflect.apply(r7, r0, [r6, r4, r8]);
        r4 = Reflect.apply(r5, r0, [r4]);
        return r0;
      }
      r1 = r1[15];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.openFeedbackPage;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F21897 · style
  function make21897(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r3 = r0.pressed;
      r0 = env;
      r2 = r0[9];
      r1 = r2.button;
      r0 = [];
      r0[0] = r1;
      r1 = r2.buttonText;
      r0[1] = r1;
      r1 = null;
      if (r3) {
        r1 = r2.pressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F21898 · onPress
  function make21898(env) {
    return H.capture(function onPress() {
      const value = env[6];
      value();
      return void 0;
    }, env);
  }

  // F21899 · style
  function make21899(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r4 = env;
      r0 = arg1;
      r3 = r0.pressed;
      r6 = r4[1];
      r2 = env.p;
      r0 = r2[9];
      if (!(r6)) {
        r1 = r0.button;
      } else {
        r1 = r0.inlineAction;
      }
      r0 = [];
      r0[0] = r1;
      r5 = null;
      if (!(r6)) {
        r7 = r4[7];
        r6 = "text";
        if (!(r7 === r6)) {
          r6 = r2[9];
          r6 = r6.buttonShape;
        } else {
          r7 = r2[9];
          r6 = r7.buttonText;
        }
        r5 = r6;
      }
      r0[1] = r5;
      r4 = r4[8];
      r0[2] = r4;
      r1 = null;
      if (r3) {
        r2 = r2[9];
        r1 = r2.pressed;
      }
      r0[3] = r1;
      return r0;
    }, env);
  }

  // F31360
  function make31360(env) {
    return H.capture(function fn31360(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = void 0;
      r0 = r3 !== r0;
      if (r0) {
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F31361
  function make31361(env) {
    return H.capture(function fn31361(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.fatal;
      r0 = !r2;
      if (!(r2)) {
        r0 = r1.message;
      }
      return r0;
    }, env);
  }

  // F31362
  function make31362(env) {
    return H.capture(function fn31362(arg1) {
      return arg1.message;
    }, env);
  }

  // F31363
  function make31363(env) {
    return H.capture(function fn31363() {
      const value = env[6];
      return value(false);
    }, env);
  }

  // F31364
  function make31364(env) {
    return H.capture(function fn31364() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make36345(scope));
    }, env);
  }

  // F31365 · press
  function make31365(env) {
    return H.capture(function press() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F36345 · ?anon_0_
  function make36345(env) {
    return H.capture(function fn36345() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 564; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = true;
              r12 = void 0;
              r11 = false;
              r10 = env.p;
              r9 = r10.p;
              r8 = "common.retryFailed";
              if (r15 === r7) { block = 530; continue; }
            case 61:
              handler = 482;
              r2 = r4;
              r1[4] = r4;
              r15 = r1[1];
              if (r14 === r15) { block = 259; continue; }
              if (r5 === r15) { block = 219; continue; }
              if (r4 === r15) { block = 160; continue; }
              if (r3 === r5) { block = 151; continue; }
              if (!(r3 === r4)) { block = 345; continue; }
              r1[3] = r14;
              r15 = r1[0];
              r15 = r15.p;
              r16 = r15[4];
              r16.current = r11;
              r15 = r15[3];
              r15 = Reflect.apply(r15, r12, [r11]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 151:
              handler = 482;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 160:
              handler = 482;
              r15 = r1[0];
              r1[3] = r5;
              r16 = r15.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[17];
              r16 = Reflect.apply(r17, r12, [r16]);
              r16 = r16.reportRetryResult;
              r15 = r15.p;
              r15 = r15[2];
              r15 = Reflect.apply(r15, r12, [r8]);
              r15 = Reflect.apply(r16, r12, [r11, r15]);
              block = 349; continue;
            case 219:
              handler = 482;
              r16 = r1[0];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r16 = r16.p;
              r17 = r16[4];
              r17.current = r11;
              r16 = r16[3];
              r16 = Reflect.apply(r16, r12, [r11]);
              throw r15;
            case 259:
              handler = 482;
              if (r3 === r5) { block = 473; continue; }
              if (r3 === r4) { block = 454; continue; }
              r1[0] = r10;
              r15 = r9[5];
              if (r15) { block = 435; continue; }
              r15 = r9[4];
              r15 = r15.current;
              if (r15) { block = 435; continue; }
              r15 = r9[4];
              r15.current = r13;
              r1[3] = r4;
              r16 = r9[0];
              r15 = r16.onPress;
              r16 = Reflect.apply(r15, r16, []);
              if (!r16) { block = 345; continue; }
              r15 = r16.then;
              if (typeof r15 === "function") { block = 399; continue; }
            case 345:
              handler = 482;
              r1[3] = r5;
            case 349:
              handler = 482;
              r1[3] = r14;
              r15 = r1[0];
              r15 = r15.p;
              r17 = r15[4];
              r17.current = r11;
              r15 = r15[3];
              r15 = Reflect.apply(r15, r12, [r11]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 399:
              handler = 482;
              r15 = r9[3];
              r15 = Reflect.apply(r15, r12, [r13]);
              r1[1] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 435:
              handler = 482;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 454:
              handler = 482;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 473:
              handler = 482;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 482:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 521; continue; }
              if (r5 === r15) { block = 512; continue; }
              r1[1] = r4;
              block = 61; continue;
            case 512:
              handler = -1;
              r1[1] = r5;
              block = 61; continue;
            case 521:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 530:
              handler = -1;
              if (r3 === r5) { block = 562; continue; }
              if (r3 === r4) { block = 550; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 550:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 562:
              handler = -1;
              throw r0;
            case 564:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1207(void 0);
};
