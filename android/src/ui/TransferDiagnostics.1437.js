// Metro 1437 · TransferDiagnostics
module.exports = function(H) {
  // F1438
  function make1438(env) {
    return H.capture(function module1437(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make10030(scope);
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
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {layer: null, details: null, text: null, fieldLabel: null, actions: null, action: null, actionText: null};
      const value11 = {position: "absolute", left: 0, right: 0, top: 0, zIndex: 9999, paddingHorizontal: 12, paddingBottom: 10};
      value10.layer = value11;
      const value12 = {paddingHorizontal: 12, paddingVertical: 8, gap: 4};
      value10.details = value12;
      const value13 = {fontSize: 13, lineHeight: 20, flexShrink: 1};
      value10.text = value13;
      const value14 = {fontWeight: "600"};
      value10.fieldLabel = value14;
      const value15 = {flexDirection: "row", alignItems: "stretch", borderTopWidth: null, marginTop: 4};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value15.borderTopWidth = get_hairlineWidth;
      value10.actions = value15;
      const value16 = {flexGrow: 1, flexShrink: 1, minWidth: 0, minHeight: 44, justifyContent: "center"};
      value10.action = value16;
      const value17 = {textAlign: "center"};
      value10.actionText = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[6] = value18;
      return void 0;
    }, env);
  }

  // F10030 · TransferDiagnostics
  function make10030(env) {
    return H.capture(function TransferDiagnostics(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r15 = r8[0];
            r7 = r8[1];
            r9 = r7[6];
            r2 = void 0;
            r9 = Reflect.apply(r15, r2, [r9]);
            r9 = r9.c;
            r0 = 70;
            r9 = Reflect.apply(r9, r2, [r0]);
            r10 = arg1;
            r10 = r10.suspended;
            r4 = false;
            r12 = false;
            if (r10 === r2) { block = 55; continue; }
            r12 = r10;
          case 55:
            r21 = H.scope(env);
            r10 = r7[7];
            r10 = Reflect.apply(r15, r2, [r10]);
            r10 = r10.useT;
            r14 = Reflect.apply(r10, r2, []);
            r21[0] = r14;
            r10 = r7[8];
            r10 = Reflect.apply(r15, r2, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r2, []);
            r18 = r10.colors;
            r21[1] = r18;
            r10 = r7[9];
            r10 = Reflect.apply(r15, r2, [r10]);
            r10 = r10.useSafeAreaInsets;
            r19 = Reflect.apply(r10, r2, []);
            r11 = r8[3];
            r10 = r11.useWindowDimensions;
            r10 = Reflect.apply(r10, r2, []);
            r23 = r10.height;
            r13 = r8[2];
            r20 = r13.useSyncExternalStore;
            r10 = r7[10];
            r10 = Reflect.apply(r15, r2, [r10]);
            r17 = r10.subscribeTransferFailures;
            r10 = r7[10];
            r10 = Reflect.apply(r15, r2, [r10]);
            r16 = r10.transferFailures;
            r10 = r7[10];
            r10 = Reflect.apply(r15, r2, [r10]);
            r10 = r10.transferFailures;
            r26 = Reflect.apply(r20, r2, [r17, r16, r10]);
            r10 = r7[11];
            r10 = Reflect.apply(r15, r2, [r10]);
            r10 = r10.useFeedbackScreenVisible;
            r10 = Reflect.apply(r10, r2, []);
            r16 = r13.useState;
            r6 = null;
            r17 = Reflect.apply(r16, r2, [r6]);
            r20 = r17;
            r16 = H.begin(r20);
            r17 = r20;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r22 = r16;
            r3 = r22 === r2;
            r24 = void 0;
            if (r3) { block = 266; continue; }
            r24 = r17;
          case 266:
            r21[2] = r24;
            r17 = void 0;
            if (r3) { block = 300; continue; }
            step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
            r22 = r16;
            r5 = r22 === r2;
            r17 = void 0;
            r3 = r5;
            if (r5) { block = 300; continue; }
            r17 = r20;
            r3 = r5;
          case 300:
            r21[3] = r17;
            if (r3) { block = 310; continue; }
            H.close(r16, false);
          case 310:
            r16 = r13.useState;
            r17 = Reflect.apply(r16, r2, [r4]);
            r20 = r17;
            r16 = H.begin(r20);
            r17 = r20;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r22 = r16;
            r3 = r22 === r2;
            r29 = void 0;
            if (r3) { block = 348; continue; }
            r29 = r17;
          case 348:
            r17 = void 0;
            if (r3) { block = 378; continue; }
            step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
            r22 = r16;
            r5 = r22 === r2;
            r17 = void 0;
            r3 = r5;
            if (r5) { block = 378; continue; }
            r17 = r20;
            r3 = r5;
          case 378:
            r21[4] = r17;
            if (r3) { block = 388; continue; }
            H.close(r16, false);
          case 388:
            r13 = r13.useState;
            r16 = Reflect.apply(r13, r2, [r4]);
            r17 = r16;
            r13 = H.begin(r17);
            r16 = r17;
            step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
            r20 = r13;
            r4 = r20 === r2;
            r20 = void 0;
            if (r4) { block = 426; continue; }
            r20 = r16;
          case 426:
            r16 = void 0;
            if (r4) { block = 456; continue; }
            step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
            r22 = r13;
            r3 = r22 === r2;
            r16 = void 0;
            r4 = r3;
            if (r3) { block = 456; continue; }
            r16 = r17;
            r4 = r3;
          case 456:
            r21[5] = r16;
            if (r4) { block = 466; continue; }
            H.close(r13, false);
          case 466:
            r13 = r9[0];
            if (!(r13 === r18)) { block = 480; continue; }
            r25 = r9[1];
            block = 516; continue;
          case 480:
            r13 = r7[12];
            r13 = Reflect.apply(r15, r2, [r13]);
            r13 = r13.menuStyles;
            r13 = Reflect.apply(r13, r2, [r18]);
            r0 = 0;
            r9[r0] = r18;
            r0 = 1;
            r9[r0] = r13;
            r25 = r13;
          case 516:
            r16 = r9[2];
            r30 = globalThis;
            r22 = H.globalValue("Symbol");
            r17 = r22.for;
            r13 = "react.memo_cache_sentinel";
            r13 = Reflect.apply(r17, r22, [r13]);
            if (r16 === r13) { block = 552; continue; }
            r17 = r9[2];
            block = 567; continue;
          case 552:
            r13 = make22476(r21);
            r0 = 2;
            r9[r0] = r13;
            r17 = r13;
          case 567:
            r21[6] = r17;
            r13 = r9[3];
            if (!(r13 === r24)) { block = 596; continue; }
            r13 = r9[4];
            if (!(r13 === r14)) { block = 596; continue; }
            r16 = r9[5];
            block = 851; continue;
          case 596:
            if (r24) { block = 608; continue; }
            r13 = [];
            block = 827; continue;
          case 608:
            r22 = r7[10];
            r22 = Reflect.apply(r15, r2, [r22]);
            r22 = r22.transferFailureRows;
            r44 = Reflect.apply(r22, r2, [r24, r14]);
            r22 = [];
            r43 = 0;
            r45 = r22;
            r0 = H.append(r45, r44, r43);
            r27 = {label: null, value: null};
            r28 = "feedback.source";
            r28 = Reflect.apply(r14, r2, [r28]);
            r27.label = r28;
            r32 = r24.operation;
            r28 = H.globalValue("HermesInternal");
            r31 = r28.concat;
            r28 = "transfer.";
            r28 = Reflect.apply(r31, r28, [r32]);
            r27.value = r28;
            H.own(r22, r0, r27, true);
            r1 = 1;
            r0 = r0 + r1;
            r27 = {label: "App", value: null};
            r28 = r7[13];
            r28 = Reflect.apply(r15, r2, [r28]);
            r35 = r28.APP_VERSION;
            r28 = r7[13];
            r28 = Reflect.apply(r15, r2, [r28]);
            r43 = r28.APP_BUILD_NUMBER;
            r28 = H.globalValue("HermesInternal");
            r33 = r28.concat;
            r42 = ")";
            r44 = " (";
            r46 = "";
            r45 = r35;
            r28 = Reflect.apply(r33, r46, [r45, r44, r43, r42]);
            r27.value = r28;
            H.own(r22, r0, r27, true);
            r27 = {label: "Runtime", value: null};
            r28 = r7[13];
            r28 = Reflect.apply(r15, r2, [r28]);
            r28 = r28.RUNTIME_VERSION;
            r27.value = r28;
            r0 = r0 + r1;
            H.own(r22, r0, r27, true);
            r13 = r22;
          case 827:
            r0 = 3;
            r9[r0] = r24;
            r0 = 4;
            r9[r0] = r14;
            r0 = 5;
            r9[r0] = r13;
            r16 = r13;
          case 851:
            r13 = r9[6];
            if (!(r13 === r24)) { block = 876; continue; }
            r13 = r9[7];
            if (!(r13 === r14)) { block = 876; continue; }
            r22 = r9[8];
            block = 1015; continue;
          case 876:
            r37 = "";
            r13 = r37;
            if (!r24) { block = 991; continue; }
            r27 = r7[10];
            r27 = Reflect.apply(r15, r2, [r27]);
            r27 = r27.transferFailureText;
            r36 = Reflect.apply(r27, r2, [r24, r14]);
            r27 = r7[13];
            r27 = Reflect.apply(r15, r2, [r27]);
            r43 = r27.APP_VERSION;
            r27 = r7[13];
            r27 = Reflect.apply(r15, r2, [r27]);
            r41 = r27.APP_BUILD_NUMBER;
            r27 = r7[13];
            r27 = Reflect.apply(r15, r2, [r27]);
            r39 = r27.RUNTIME_VERSION;
            r27 = H.globalValue("HermesInternal");
            r32 = r27.concat;
            r40 = ")\nRuntime: ";
            r42 = " (";
            r44 = "\n\nApp: ";
            r46 = r37;
            r45 = r36;
            r13 = Reflect.apply(r32, r46, [r45, r44, r43, r42, r41, r40, r39]);
          case 991:
            r0 = 6;
            r9[r0] = r24;
            r0 = 7;
            r9[r0] = r14;
            r0 = 8;
            r9[r0] = r13;
            r22 = r13;
          case 1015:
            r21[7] = r22;
            if (r10) { block = 3123; continue; }
            r10 = r9[9];
            if (!(r10 === r26)) { block = 1074; continue; }
            r10 = r9[10];
            if (!(r10 === r23)) { block = 1074; continue; }
            r10 = r9[11];
            if (!(r10 === r19)) { block = 1074; continue; }
            r10 = r9[12];
            if (!(r10 === r12)) { block = 1074; continue; }
            r10 = r9[13];
            if (!(r10 === r14)) { block = 1074; continue; }
            r10 = r9[14];
            block = 1398; continue;
          case 1074:
            r13 = r26.length;
            r1 = 0;
            r4 = r13 > r1;
            r13 = null;
            if (!r4) { block = 1353; continue; }
            r13 = null;
            if (r12) { block = 1353; continue; }
            r32 = r8[5];
            r31 = r32.jsx;
            r28 = r11.View;
            r27 = {pointerEvents: "box-none", style: null, children: null};
            r33 = r8[6];
            r34 = r33.layer;
            r33 = [];
            r33[0] = r34;
            r34 = {paddingTop: null, paddingLeft: null, paddingRight: null};
            r35 = r7[14];
            r35 = Reflect.apply(r15, r2, [r35]);
            r36 = r35.getTopBarInset;
            r35 = r19.top;
            r35 = Reflect.apply(r36, r2, [r35]);
            r0 = 14;
            r35 = r35 + r0;
            r34.paddingTop = r35;
            r35 = r19.left;
            r0 = 12;
            r35 = r35 + r0;
            r34.paddingLeft = r35;
            r35 = r19.right;
            r35 = r35 + r0;
            r34.paddingRight = r35;
            r33[1] = r34;
            r27.style = r33;
            r34 = r32.jsx;
            r32 = r7[15];
            r32 = Reflect.apply(r15, r2, [r32]);
            r33 = r32.NoticeStack;
            r32 = {compact: true, maxHeight: null, notices: null};
            r36 = H.globalValue("Math");
            r35 = r36.max;
            r37 = r7[14];
            r37 = Reflect.apply(r15, r2, [r37]);
            r38 = r37.getTopBarInset;
            r37 = r19.top;
            r37 = Reflect.apply(r38, r2, [r37]);
            r38 = r23 - r37;
            r37 = r19.bottom;
            r37 = r38 - r37;
            r0 = 28;
            r0 = r37 - r0;
            r35 = Reflect.apply(r35, r36, [r1, r0]);
            r32.maxHeight = r35;
            r36 = r26.map;
            r35 = make22477(r21);
            r35 = Reflect.apply(r36, r26, [r35]);
            r32.notices = r35;
            r32 = Reflect.apply(r34, r2, [r33, r32]);
            r27.children = r32;
            r13 = Reflect.apply(r31, r2, [r28, r27]);
          case 1353:
            r0 = 9;
            r9[r0] = r26;
            r0 = 10;
            r9[r0] = r23;
            r0 = 11;
            r9[r0] = r19;
            r0 = 12;
            r9[r0] = r12;
            r0 = 13;
            r9[r0] = r14;
            r0 = 14;
            r9[r0] = r13;
            r10 = r13;
          case 1398:
            r4 = r24 !== r6;
            if (!r4) { block = 1408; continue; }
            r4 = !r12;
          case 1408:
            r12 = r9[15];
            if (!(r12 === r14)) { block = 1422; continue; }
            r12 = r9[16];
            block = 1448; continue;
          case 1422:
            r13 = "transfer.title";
            r13 = Reflect.apply(r14, r2, [r13]);
            r0 = 15;
            r9[r0] = r14;
            r0 = 16;
            r9[r0] = r13;
            r12 = r13;
          case 1448:
            r19 = r9[17];
            r13 = r18.menuHairline;
            if (!(r19 === r13)) { block = 1468; continue; }
            r19 = r9[18];
            block = 1529; continue;
          case 1468:
            r13 = r8[6];
            r23 = r13.actions;
            r13 = [];
            r13[0] = r23;
            r23 = {borderTopColor: null};
            r26 = r18.menuHairline;
            r23.borderTopColor = r26;
            r13[1] = r23;
            r23 = r18.menuHairline;
            r0 = 17;
            r9[r0] = r23;
            r0 = 18;
            r9[r0] = r13;
            r19 = r13;
          case 1529:
            r23 = r9[19];
            r13 = r25.item;
            if (!(r23 === r13)) { block = 1548; continue; }
            r27 = r9[20];
            block = 1596; continue;
          case 1548:
            r23 = r25.item;
            r13 = [];
            r13[0] = r23;
            r23 = r8[6];
            r23 = r23.action;
            r13[1] = r23;
            r23 = r25.item;
            r0 = 19;
            r9[r0] = r23;
            r0 = 20;
            r9[r0] = r13;
            r27 = r13;
          case 1596:
            r23 = r9[21];
            r13 = r25.cancelText;
            if (!(r23 === r13)) { block = 1616; continue; }
            r28 = r9[22];
            block = 1667; continue;
          case 1616:
            r23 = r25.cancelText;
            r13 = [];
            r13[0] = r23;
            r23 = r8[6];
            r23 = r23.actionText;
            r13[1] = r23;
            r23 = r25.cancelText;
            r0 = 21;
            r9[r0] = r23;
            r0 = 22;
            r9[r0] = r13;
            r28 = r13;
          case 1667:
            r13 = r9[23];
            if (!(r13 === r14)) { block = 1681; continue; }
            r23 = r9[24];
            block = 1707; continue;
          case 1681:
            r13 = "common.gotIt";
            r13 = Reflect.apply(r14, r2, [r13]);
            r0 = 23;
            r9[r0] = r14;
            r0 = 24;
            r9[r0] = r13;
            r23 = r13;
          case 1707:
            r13 = r9[25];
            if (!(r13 === r28)) { block = 1729; continue; }
            r13 = r9[26];
            if (!(r13 === r23)) { block = 1729; continue; }
            r26 = r9[27];
            block = 1791; continue;
          case 1729:
            r13 = r8[5];
            r32 = r13.jsx;
            r13 = r8[4];
            r31 = r13.default;
            r13 = {style: null, children: null};
            r13.style = r28;
            r13.children = r23;
            r13 = Reflect.apply(r32, r2, [r31, r13]);
            r0 = 25;
            r9[r0] = r28;
            r0 = 26;
            r9[r0] = r23;
            r0 = 27;
            r9[r0] = r13;
            r26 = r13;
          case 1791:
            r13 = r9[28];
            if (!(r13 === r27)) { block = 1813; continue; }
            r13 = r9[29];
            if (!(r13 === r26)) { block = 1813; continue; }
            r23 = r9[30];
            block = 1879; continue;
          case 1813:
            r13 = r8[5];
            r31 = r13.jsx;
            r28 = r11.Pressable;
            r13 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r13.style = r27;
            r13.onPress = r17;
            r13.children = r26;
            r13 = Reflect.apply(r31, r2, [r28, r13]);
            r0 = 28;
            r9[r0] = r27;
            r0 = 29;
            r9[r0] = r26;
            r0 = 30;
            r9[r0] = r13;
            r23 = r13;
          case 1879:
            r26 = r9[31];
            r13 = r25.item;
            if (!(r26 === r13)) { block = 1898; continue; }
            r27 = r9[32];
            block = 1946; continue;
          case 1898:
            r26 = r25.item;
            r13 = [];
            r13[0] = r26;
            r26 = r8[6];
            r26 = r26.action;
            r13[1] = r26;
            r26 = r25.item;
            r0 = 31;
            r9[r0] = r26;
            r0 = 32;
            r9[r0] = r13;
            r27 = r13;
          case 1946:
            r13 = r9[33];
            if (!(r13 === r22)) { block = 1960; continue; }
            r26 = r9[34];
            block = 1982; continue;
          case 1960:
            r13 = make22478(r21);
            r0 = 33;
            r9[r0] = r22;
            r0 = 34;
            r9[r0] = r13;
            r26 = r13;
          case 1982:
            r22 = r9[35];
            r13 = r25.itemText;
            if (!(r22 === r13)) { block = 2002; continue; }
            r28 = r9[36];
            block = 2053; continue;
          case 2002:
            r22 = r25.itemText;
            r13 = [];
            r13[0] = r22;
            r22 = r8[6];
            r22 = r22.actionText;
            r13[1] = r22;
            r22 = r25.itemText;
            r0 = 35;
            r9[r0] = r22;
            r0 = 36;
            r9[r0] = r13;
            r28 = r13;
          case 2053:
            r13 = r9[37];
            if (!(r13 === r29)) { block = 2083; continue; }
            r13 = r9[38];
            if (!(r13 === r20)) { block = 2083; continue; }
            r13 = r9[39];
            if (!(r13 === r14)) { block = 2083; continue; }
            r22 = r9[40];
            block = 2151; continue;
          case 2083:
            if (r20) { block = 2111; continue; }
            if (r29) { block = 2100; continue; }
            r13 = "transfer.copy";
            r13 = Reflect.apply(r14, r2, [r13]);
            block = 2109; continue;
          case 2100:
            r31 = "chat.notice.copied";
            r13 = Reflect.apply(r14, r2, [r31]);
          case 2109:
            block = 2120; continue;
          case 2111:
            r31 = "transfer.copyFailed";
            r13 = Reflect.apply(r14, r2, [r31]);
          case 2120:
            r0 = 37;
            r9[r0] = r29;
            r0 = 38;
            r9[r0] = r20;
            r0 = 39;
            r9[r0] = r14;
            r0 = 40;
            r9[r0] = r13;
            r22 = r13;
          case 2151:
            r13 = r9[41];
            if (!(r13 === r28)) { block = 2173; continue; }
            r13 = r9[42];
            if (!(r13 === r22)) { block = 2173; continue; }
            r20 = r9[43];
            block = 2235; continue;
          case 2173:
            r13 = r8[5];
            r31 = r13.jsx;
            r13 = r8[4];
            r29 = r13.default;
            r13 = {style: null, children: null};
            r13.style = r28;
            r13.children = r22;
            r13 = Reflect.apply(r31, r2, [r29, r13]);
            r0 = 41;
            r9[r0] = r28;
            r0 = 42;
            r9[r0] = r22;
            r0 = 43;
            r9[r0] = r13;
            r20 = r13;
          case 2235:
            r13 = r9[44];
            if (!(r13 === r27)) { block = 2265; continue; }
            r13 = r9[45];
            if (!(r13 === r26)) { block = 2265; continue; }
            r13 = r9[46];
            if (!(r13 === r20)) { block = 2265; continue; }
            r22 = r9[47];
            block = 2338; continue;
          case 2265:
            r13 = r8[5];
            r29 = r13.jsx;
            r28 = r11.Pressable;
            r13 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r13.style = r27;
            r13.onPress = r26;
            r13.children = r20;
            r13 = Reflect.apply(r29, r2, [r28, r13]);
            r0 = 44;
            r9[r0] = r27;
            r0 = 45;
            r9[r0] = r26;
            r0 = 46;
            r9[r0] = r20;
            r0 = 47;
            r9[r0] = r13;
            r22 = r13;
          case 2338:
            r20 = r9[48];
            r13 = r25.item;
            if (!(r20 === r13)) { block = 2390; continue; }
            r20 = r9[49];
            r13 = r25.itemText;
            if (!(r20 === r13)) { block = 2390; continue; }
            r13 = r9[50];
            if (!(r13 === r24)) { block = 2390; continue; }
            r13 = r9[51];
            if (!(r13 === r14)) { block = 2390; continue; }
            r20 = r9[52];
            block = 2631; continue;
          case 2390:
            r13 = null;
            if (!r24) { block = 2582; continue; }
            r29 = r8[5];
            r28 = r29.jsx;
            r27 = r11.Pressable;
            r26 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r32 = r25.item;
            r31 = [];
            r31[0] = r32;
            r34 = r8[6];
            r32 = r34.action;
            r31[1] = r32;
            r26.style = r31;
            r32 = "feedback.sendThisIssue";
            r36 = Reflect.apply(r14, r2, [r32]);
            r31 = "feedback.sceneRecorded";
            r35 = Reflect.apply(r14, r2, [r31]);
            r30 = H.globalValue("HermesInternal");
            r33 = r30.concat;
            r31 = " · ";
            r30 = "";
            r30 = Reflect.apply(r33, r30, [r36, r31, r35]);
            r26.accessibilityLabel = r30;
            r30 = make22479(r21);
            r26.onPress = r30;
            r31 = r29.jsx;
            r29 = r8[4];
            r30 = r29.default;
            r29 = {style: null, children: null};
            r35 = r25.itemText;
            r33 = [];
            r33[0] = r35;
            r34 = r34.actionText;
            r33[1] = r34;
            r29.style = r33;
            r32 = Reflect.apply(r14, r2, [r32]);
            r29.children = r32;
            r29 = Reflect.apply(r31, r2, [r30, r29]);
            r26.children = r29;
            r13 = Reflect.apply(r28, r2, [r27, r26]);
          case 2582:
            r26 = r25.item;
            r0 = 48;
            r9[r0] = r26;
            r25 = r25.itemText;
            r0 = 49;
            r9[r0] = r25;
            r0 = 50;
            r9[r0] = r24;
            r0 = 51;
            r9[r0] = r14;
            r0 = 52;
            r9[r0] = r13;
            r20 = r13;
          case 2631:
            r13 = r9[53];
            if (!(r13 === r23)) { block = 2669; continue; }
            r13 = r9[54];
            if (!(r13 === r22)) { block = 2669; continue; }
            r13 = r9[55];
            if (!(r13 === r20)) { block = 2669; continue; }
            r13 = r9[56];
            if (!(r13 === r19)) { block = 2669; continue; }
            r14 = r9[57];
            block = 2757; continue;
          case 2669:
            r13 = r8[5];
            r25 = r13.jsxs;
            r24 = r11.View;
            r13 = {style: null, children: null};
            r13.style = r19;
            r26 = [];
            r26[0] = r23;
            r26[1] = r22;
            r26[2] = r20;
            r13.children = r26;
            r13 = Reflect.apply(r25, r2, [r24, r13]);
            r0 = 53;
            r9[r0] = r23;
            r0 = 54;
            r9[r0] = r22;
            r0 = 55;
            r9[r0] = r20;
            r0 = 56;
            r9[r0] = r19;
            r0 = 57;
            r9[r0] = r13;
            r14 = r13;
          case 2757:
            r19 = r9[58];
            r13 = r18.text;
            if (!(r19 === r13)) { block = 2797; continue; }
            r19 = r9[59];
            r13 = r18.textSecondary;
            if (!(r19 === r13)) { block = 2797; continue; }
            r13 = r9[60];
            if (!(r13 === r16)) { block = 2797; continue; }
            r13 = r9[61];
            block = 2897; continue;
          case 2797:
            r19 = r8[5];
            r20 = r19.jsx;
            r19 = r11.View;
            r11 = {style: null, children: null};
            r22 = r8[6];
            r22 = r22.details;
            r11.style = r22;
            r22 = r16.map;
            r21 = make22480(r21);
            r21 = Reflect.apply(r22, r16, [r21]);
            r11.children = r21;
            r11 = Reflect.apply(r20, r2, [r19, r11]);
            r19 = r18.text;
            r0 = 58;
            r9[r0] = r19;
            r18 = r18.textSecondary;
            r0 = 59;
            r9[r0] = r18;
            r0 = 60;
            r9[r0] = r16;
            r0 = 61;
            r9[r0] = r11;
            r13 = r11;
          case 2897:
            r11 = r9[62];
            if (!(r11 === r14)) { block = 2935; continue; }
            r11 = r9[63];
            if (!(r11 === r13)) { block = 2935; continue; }
            r11 = r9[64];
            if (!(r11 === r4)) { block = 2935; continue; }
            r11 = r9[65];
            if (!(r11 === r12)) { block = 2935; continue; }
            r11 = r9[66];
            block = 3033; continue;
          case 2935:
            r16 = r8[5];
            r16 = r16.jsx;
            r7 = r7[12];
            r7 = Reflect.apply(r15, r2, [r7]);
            r15 = r7.BottomMenuModal;
            r7 = {visible: null, title: null, onCancel: null, scrollable: true, footer: null, children: null};
            r7.visible = r4;
            r7.title = r12;
            r7.onCancel = r17;
            r7.footer = r14;
            r7.children = r13;
            r7 = Reflect.apply(r16, r2, [r15, r7]);
            r0 = 62;
            r9[r0] = r14;
            r0 = 63;
            r9[r0] = r13;
            r0 = 64;
            r9[r0] = r4;
            r0 = 65;
            r9[r0] = r12;
            r0 = 66;
            r9[r0] = r7;
            r11 = r7;
          case 3033:
            r7 = r9[67];
            if (!(r7 === r11)) { block = 3055; continue; }
            r7 = r9[68];
            if (!(r7 === r10)) { block = 3055; continue; }
            r7 = r9[69];
            block = 3121; continue;
          case 3055:
            r8 = r8[5];
            r13 = r8.jsxs;
            r12 = r8.Fragment;
            r8 = {children: null};
            r14 = [];
            r14[0] = r10;
            r14[1] = r11;
            r8.children = r14;
            r8 = Reflect.apply(r13, r2, [r12, r8]);
            r0 = 67;
            r9[r0] = r11;
            r0 = 68;
            r9[r0] = r10;
            r0 = 69;
            r9[r0] = r8;
            r7 = r8;
          case 3121:
            return r7;
          case 3123:
            return r6;
        }
      }
    }, env);
  }

  // F22476 · t3
  function make22476(env) {
    return H.capture(function t3() {
      const value = env[3];
      value(null);
      const value2 = env[4];
      value2(false);
      const value3 = env[5];
      value3(false);
      return void 0;
    }, env);
  }

  // F22477
  function make22477(env) {
    return H.capture(function fn22477(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = H.scope(env);
      r6 = arg1;
      r2[0] = r6;
      r1 = {id: null, level: "error", title: null, detail: null, actionIcon: "diagnose", actionLabel: null, onAction: null, onDismiss: null};
      r7 = r6.id;
      r5 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r4 = r3.concat;
      r3 = "transfer-";
      r3 = Reflect.apply(r4, r3, [r7]);
      r1.id = r3;
      r3 = env;
      r4 = r3[0];
      r9 = r6.operation;
      r3 = H.globalValue("HermesInternal");
      r8 = r3.concat;
      r7 = "Failed";
      r3 = "transfer.";
      r3 = Reflect.apply(r8, r3, [r9, r7]);
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r1.title = r3;
      r3 = r6.name;
      if (!(r3)) {
        r7 = r6.stage;
        r5 = H.globalValue("HermesInternal");
        r6 = r5.concat;
        r5 = "transfer.stage.";
        r5 = Reflect.apply(r6, r5, [r7]);
        r3 = Reflect.apply(r4, r0, [r5]);
      }
      r1.detail = r3;
      r3 = "transfer.diagnose";
      r3 = Reflect.apply(r4, r0, [r3]);
      r1.actionLabel = r3;
      r3 = make31641(r2);
      r1.onAction = r3;
      r2 = make31642(r2);
      r1.onDismiss = r2;
      return r1;
    }, env);
  }

  // F22478 · t16
  function make22478(env) {
    return H.capture(function t16() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              handler = 57;
              r1 = env.p;
              r1 = r1[3];
              r3 = r1.Clipboard;
              r2 = r3.setString;
              r1 = r0[7];
              r1 = Reflect.apply(r2, r3, [r1]);
              r2 = r0[4];
              r1 = true;
              r3 = void 0;
              r1 = Reflect.apply(r2, r3, [r1]);
              r2 = r0[5];
              r1 = false;
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 72; continue;
            case 57:
              handler = -1;
              r1 = caught;
              r2 = r0[5];
              r1 = true;
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r1]);
            case 72:
              handler = -1;
              r0 = void 0;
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

  // F22479 · onPress
  function make22479(env) {
    return H.capture(function onPress() {
      const value = env[6];
      value();
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[11];
      const value5 = value2(value4);
      const get_openFeedbackPage = value5.openFeedbackPage;
      const value6 = value3[16];
      const value7 = value2(value6);
      const get_feedbackScene = value7.feedbackScene;
      const value8 = env[2];
      const get_operation = value8.operation;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "transfer.", [get_operation]);
      const get_at = value8.at;
      const value10 = env[0];
      const get_operation2 = value8.operation;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value11 = Reflect.apply(get_concat2, "transfer.", [get_operation2, "Failed"]);
      const value12 = value10(value11);
      const get_stage = value8.stage;
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      const value13 = Reflect.apply(get_concat3, "transfer.stage.", [get_stage]);
      const value14 = value10(value13);
      const global_HermesInternal4 = H.globalValue("HermesInternal");
      const get_concat4 = global_HermesInternal4.concat;
      const value15 = Reflect.apply(get_concat4, "", [value12, " · ", value14]);
      const value16 = {};
      const value17 = value3[10];
      const value18 = value2(value17);
      const get_safeTransferFacts = value18.safeTransferFacts;
      const value19 = get_safeTransferFacts(value8);
      H.spread(value16, value19);
      const value20 = get_feedbackScene(value9, get_at, value15, value16);
      get_openFeedbackPage(value20);
      return void 0;
    }, env);
  }

  // F22480
  function make22480(env) {
    return H.capture(function fn22480(arg1, arg2) {
      const get_label = arg1.label;
      const get_value = arg1.value;
      const get_p = env.p;
      const value = get_p[5];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_default = value2.default;
      const value3 = {style: null, children: null};
      const value4 = get_p[6];
      const get_text = value4.text;
      const value5 = [];
      value5[0] = get_text;
      const value6 = {color: null};
      const value7 = env[1];
      const get_textSecondary = value7.textSecondary;
      value6.color = get_textSecondary;
      value5[1] = value6;
      value3.style = value5;
      const get_jsx = value.jsx;
      const get_default2 = value2.default;
      const value8 = {style: null, children: null};
      const get_fieldLabel = value4.fieldLabel;
      const value9 = [];
      value9[0] = get_fieldLabel;
      const value10 = {color: null};
      const get_text2 = value7.text;
      value10.color = get_text2;
      value9[1] = value10;
      value8.style = value9;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value11 = Reflect.apply(get_concat, "", [get_label, ": "]);
      value8.children = value11;
      const value12 = get_jsx(get_default2, value8);
      const value13 = [];
      value13[0] = value12;
      value13[1] = get_value;
      value3.children = value13;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value14 = Reflect.apply(get_concat2, "", [arg2, "-", get_label]);
      return get_jsxs(get_default, value3, value14);
    }, env);
  }

  // F31641 · onAction
  function make31641(env) {
    return H.capture(function onAction() {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      value(value2);
      const value3 = get_p[4];
      value3(false);
      const value4 = get_p[5];
      value4(false);
      return void 0;
    }, env);
  }

  // F31642 · onDismiss
  function make31642(env) {
    return H.capture(function onDismiss() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[10];
      const value5 = value2(value4);
      const get_dismissTransferFailure = value5.dismissTransferFailure;
      const value6 = env[0];
      const get_id = value6.id;
      return get_dismissTransferFailure(get_id);
    }, env);
  }

  return make1438(void 0);
};
