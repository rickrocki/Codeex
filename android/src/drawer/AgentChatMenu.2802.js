// Metro 2802 · AgentChatMenu
module.exports = function(H) {
  // F2803
  function make2803(env) {
    return H.capture(function module2802(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AgentChatMenu = make18356(scope);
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
      const value16 = {group: null, item: null, input: null, actions: null, ghost: null, primary: null, actionLabel: null, disabled: null};
      const value17 = {gap: 2};
      value16.group = value17;
      const value18 = {paddingVertical: 13, paddingHorizontal: 12, borderRadius: 10};
      value16.item = value18;
      const value19 = {borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 15, marginHorizontal: 4};
      value16.input = value19;
      const value20 = {flexDirection: "row", gap: 10, marginTop: 14, padding: 4};
      value16.actions = value20;
      const value21 = {flex: 1, borderRadius: 12, borderCurve: "continuous", paddingVertical: 12};
      value16.ghost = value21;
      const value22 = {flex: 2, borderRadius: 12, borderCurve: "continuous", paddingVertical: 12};
      value16.primary = value22;
      const value23 = {textAlign: "center", fontSize: 15, fontWeight: "600"};
      value16.actionLabel = value23;
      const value24 = {opacity: 0.5};
      value16.disabled = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[8] = value25;
      return void 0;
    }, env);
  }

  // F18356 · AgentChatMenu
  function make18356(env) {
    return H.capture(function AgentChatMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = H.scope(null);
            r7 = arg1;
            r13 = r5[0];
            r4 = r5[1];
            r6 = r4[8];
            r1 = void 0;
            r6 = Reflect.apply(r13, r1, [r6]);
            r6 = r6.c;
            r0 = 82;
            r6 = Reflect.apply(r6, r1, [r0]);
            r9 = r7.target;
            r8[0] = r9;
            r11 = r7.title;
            r14 = r7.colors;
            r16 = r7.onClose;
            r8[1] = r16;
            r17 = r7.onTogglePin;
            r8[2] = r17;
            r22 = r7.onRename;
            r8[3] = r22;
            r18 = r7.onDelete;
            r8[4] = r18;
            r7 = r4[9];
            r7 = Reflect.apply(r13, r1, [r7]);
            r7 = r7.useT;
            r10 = Reflect.apply(r7, r1, []);
            r7 = r6[0];
            if (!(r7 === r14)) { block = 135; continue; }
            r21 = r6[1];
            block = 171; continue;
          case 135:
            r7 = r4[10];
            r7 = Reflect.apply(r13, r1, [r7]);
            r7 = r7.menuStyles;
            r7 = Reflect.apply(r7, r1, [r14]);
            r0 = 0;
            r6[r0] = r14;
            r0 = 1;
            r6[r0] = r7;
            r21 = r7;
          case 171:
            r15 = r5[2];
            r7 = r15.useState;
            r2 = false;
            r12 = Reflect.apply(r7, r1, [r2]);
            r20 = r12;
            r7 = H.begin(r20);
            r12 = r20;
            step = H.next(r7); if (step) { r19 = step.value; } else { r7 = r19 = void 0; };
            r12 = r7;
            r2 = r12 === r1;
            r12 = void 0;
            if (r2) { block = 215; continue; }
            r12 = r19;
          case 215:
            r19 = void 0;
            if (r2) { block = 245; continue; }
            step = H.next(r7); if (step) { r20 = step.value; } else { r7 = r20 = void 0; };
            r23 = r7;
            r3 = r23 === r1;
            r19 = void 0;
            r2 = r3;
            if (r3) { block = 245; continue; }
            r19 = r20;
            r2 = r3;
          case 245:
            r8[5] = r19;
            if (r2) { block = 255; continue; }
            H.close(r7, false);
          case 255:
            r19 = r15.useState;
            r7 = "";
            r19 = Reflect.apply(r19, r1, [r7]);
            r20 = r19;
            r7 = H.begin(r20);
            r19 = r20;
            step = H.next(r7); if (step) { r23 = step.value; } else { r7 = r23 = void 0; };
            r19 = r7;
            r2 = r19 === r1;
            r19 = void 0;
            if (r2) { block = 297; continue; }
            r19 = r23;
          case 297:
            r8[6] = r19;
            r24 = void 0;
            if (r2) { block = 331; continue; }
            step = H.next(r7); if (step) { r20 = step.value; } else { r7 = r20 = void 0; };
            r23 = r7;
            r3 = r23 === r1;
            r24 = void 0;
            r2 = r3;
            if (r3) { block = 331; continue; }
            r24 = r20;
            r2 = r3;
          case 331:
            r8[7] = r24;
            if (r2) { block = 341; continue; }
            H.close(r7, false);
          case 341:
            r23 = r6[2];
            r7 = null;
            r2 = r9 == r7;
            r20 = void 0;
            if (r2) { block = 361; continue; }
            r20 = r9.title;
          case 361:
            if (!(r23 === r20)) { block = 371; continue; }
            r23 = r6[3];
            block = 407; continue;
          case 371:
            r2 = r9 == r7;
            r25 = void 0;
            if (r2) { block = 385; continue; }
            r25 = r9.title;
          case 385:
            r20 = make29098(r8);
            r0 = 2;
            r6[r0] = r25;
            r0 = 3;
            r6[r0] = r20;
            r23 = r20;
          case 407:
            r20 = r6[4];
            if (!(r20 === r9)) { block = 421; continue; }
            r20 = r6[5];
            block = 446; continue;
          case 421:
            r25 = [];
            r25[0] = r9;
            r0 = 4;
            r6[r0] = r9;
            r0 = 5;
            r6[r0] = r25;
            r20 = r25;
          case 446:
            r15 = r15.useEffect;
            r15 = Reflect.apply(r15, r1, [r23, r20]);
            r15 = r6[6];
            if (!(r15 === r16)) { block = 495; continue; }
            r15 = r6[7];
            if (!(r15 === r22)) { block = 495; continue; }
            r15 = r6[8];
            if (!(r15 === r9)) { block = 495; continue; }
            r15 = r6[9];
            if (!(r15 === r19)) { block = 495; continue; }
            r20 = r6[10];
            block = 538; continue;
          case 495:
            r15 = make29099(r8);
            r0 = 6;
            r6[r0] = r16;
            r0 = 7;
            r6[r0] = r22;
            r0 = 8;
            r6[r0] = r9;
            r0 = 9;
            r6[r0] = r19;
            r0 = 10;
            r6[r0] = r15;
            r20 = r15;
          case 538:
            r2 = r9 !== r7;
            if (!r2) { block = 548; continue; }
            r2 = !r12;
          case 548:
            r15 = void 0;
            if (!r9) { block = 556; continue; }
            r15 = r11;
          case 556:
            r22 = r6[11];
            r11 = r14.danger;
            if (!(r22 === r11)) { block = 627; continue; }
            r11 = r6[12];
            if (!(r11 === r21)) { block = 627; continue; }
            r11 = r6[13];
            if (!(r11 === r16)) { block = 627; continue; }
            r11 = r6[14];
            if (!(r11 === r18)) { block = 627; continue; }
            r11 = r6[15];
            if (!(r11 === r17)) { block = 627; continue; }
            r11 = r6[16];
            if (!(r11 === r10)) { block = 627; continue; }
            r11 = r6[17];
            if (!(r11 === r9)) { block = 627; continue; }
            r11 = r6[18];
            block = 1099; continue;
          case 627:
            r7 = null;
            if (!r9) { block = 1034; continue; }
            r31 = r5[7];
            r25 = r31.jsxs;
            r22 = r5[3];
            r23 = r22.View;
            r22 = {style: null, children: null};
            r32 = r5[8];
            r26 = r32.group;
            r22.style = r26;
            r29 = r31.jsx;
            r27 = r5[5];
            r28 = r27.default;
            r26 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r30 = r32.item;
            r26.style = r30;
            r30 = make29100(r8);
            r26.onPress = r30;
            r35 = r31.jsx;
            r30 = r5[6];
            r34 = r30.default;
            r33 = {style: null, children: null};
            r36 = r21.itemText;
            r33.style = r36;
            r36 = r9.pinned;
            if (r36) { block = 765; continue; }
            r36 = "localAgentChat.drawer.pinChat";
            r36 = Reflect.apply(r10, r1, [r36]);
            block = 774; continue;
          case 765:
            r37 = "localAgentChat.drawer.unpinChat";
            r36 = Reflect.apply(r10, r1, [r37]);
          case 774:
            r33.children = r36;
            r33 = Reflect.apply(r35, r1, [r34, r33]);
            r26.children = r33;
            r28 = Reflect.apply(r29, r1, [r28, r26]);
            r26 = [];
            r26[0] = r28;
            r33 = r31.jsx;
            r29 = r27.default;
            r28 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r34 = r32.item;
            r28.style = r34;
            r34 = make29101(r8);
            r28.onPress = r34;
            r36 = r31.jsx;
            r35 = r30.default;
            r34 = {style: null, children: null};
            r37 = r21.itemText;
            r34.style = r37;
            r37 = "localAgentChat.drawer.renameChat";
            r37 = Reflect.apply(r10, r1, [r37]);
            r34.children = r37;
            r34 = Reflect.apply(r36, r1, [r35, r34]);
            r28.children = r34;
            r28 = Reflect.apply(r33, r1, [r29, r28]);
            r26[1] = r28;
            r29 = r31.jsx;
            r28 = r27.default;
            r27 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r32 = r32.item;
            r27.style = r32;
            r32 = make29102(r8);
            r27.onPress = r32;
            r32 = r31.jsx;
            r31 = r30.default;
            r30 = {style: null, children: null};
            r34 = r21.itemText;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r35 = r14.danger;
            r34.color = r35;
            r33[1] = r34;
            r30.style = r33;
            r33 = "localAgentChat.drawer.deleteChat";
            r33 = Reflect.apply(r10, r1, [r33]);
            r30.children = r33;
            r30 = Reflect.apply(r32, r1, [r31, r30]);
            r27.children = r30;
            r27 = Reflect.apply(r29, r1, [r28, r27]);
            r26[2] = r27;
            r22.children = r26;
            r7 = Reflect.apply(r25, r1, [r23, r22]);
          case 1034:
            r22 = r14.danger;
            r0 = 11;
            r6[r0] = r22;
            r0 = 12;
            r6[r0] = r21;
            r0 = 13;
            r6[r0] = r16;
            r0 = 14;
            r6[r0] = r18;
            r0 = 15;
            r6[r0] = r17;
            r0 = 16;
            r6[r0] = r10;
            r0 = 17;
            r6[r0] = r9;
            r0 = 18;
            r6[r0] = r7;
            r11 = r7;
          case 1099:
            r7 = r6[19];
            if (!(r7 === r16)) { block = 1137; continue; }
            r7 = r6[20];
            if (!(r7 === r2)) { block = 1137; continue; }
            r7 = r6[21];
            if (!(r7 === r15)) { block = 1137; continue; }
            r7 = r6[22];
            if (!(r7 === r11)) { block = 1137; continue; }
            r7 = r6[23];
            block = 1231; continue;
          case 1137:
            r9 = r5[7];
            r18 = r9.jsx;
            r9 = r4[10];
            r9 = Reflect.apply(r13, r1, [r9]);
            r17 = r9.BottomMenuModal;
            r9 = {visible: null, title: null, onCancel: null, children: null};
            r9.visible = r2;
            r9.title = r15;
            r9.onCancel = r16;
            r9.children = r11;
            r9 = Reflect.apply(r18, r1, [r17, r9]);
            r0 = 19;
            r6[r0] = r16;
            r0 = 20;
            r6[r0] = r2;
            r0 = 21;
            r6[r0] = r15;
            r0 = 22;
            r6[r0] = r11;
            r0 = 23;
            r6[r0] = r9;
            r7 = r9;
          case 1231:
            r9 = r6[24];
            if (!(r9 === r10)) { block = 1245; continue; }
            r9 = r6[25];
            block = 1271; continue;
          case 1245:
            r11 = "localAgentChat.drawer.renameChat";
            r11 = Reflect.apply(r10, r1, [r11]);
            r0 = 24;
            r6[r0] = r10;
            r0 = 25;
            r6[r0] = r11;
            r9 = r11;
          case 1271:
            r15 = r6[26];
            r16 = globalThis;
            r17 = H.globalValue("Symbol");
            r11 = r17.for;
            r22 = "react.memo_cache_sentinel";
            r11 = Reflect.apply(r11, r17, [r22]);
            if (r15 === r11) { block = 1307; continue; }
            r15 = r6[26];
            block = 1322; continue;
          case 1307:
            r11 = make29103(r8);
            r0 = 26;
            r6[r0] = r11;
            r15 = r11;
          case 1322:
            r17 = r6[27];
            r11 = r14.inputBg;
            if (!(r17 === r11)) { block = 1355; continue; }
            r17 = r6[28];
            r11 = r14.text;
            if (!(r17 === r11)) { block = 1355; continue; }
            r18 = r6[29];
            block = 1437; continue;
          case 1355:
            r11 = r5[8];
            r17 = r11.input;
            r11 = [];
            r11[0] = r17;
            r17 = {backgroundColor: null, color: null};
            r21 = r14.inputBg;
            r17.backgroundColor = r21;
            r21 = r14.text;
            r17.color = r21;
            r11[1] = r17;
            r17 = r14.inputBg;
            r0 = 27;
            r6[r0] = r17;
            r17 = r14.text;
            r0 = 28;
            r6[r0] = r17;
            r0 = 29;
            r6[r0] = r11;
            r18 = r11;
          case 1437:
            r17 = r6[30];
            r11 = r14.placeholder;
            if (!(r17 === r11)) { block = 1472; continue; }
            r11 = r6[31];
            if (!(r11 === r18)) { block = 1472; continue; }
            r11 = r6[32];
            if (!(r11 === r19)) { block = 1472; continue; }
            r11 = r6[33];
            block = 1563; continue;
          case 1472:
            r17 = r5[7];
            r23 = r17.jsx;
            r17 = r5[4];
            r21 = r17.default;
            r17 = {style: null, value: null, onChangeText: null, autoFocus: true, maxLength: 40, placeholderTextColor: null};
            r17.style = r18;
            r17.value = r19;
            r17.onChangeText = r24;
            r24 = r14.placeholder;
            r17.placeholderTextColor = r24;
            r17 = Reflect.apply(r23, r1, [r21, r17]);
            r21 = r14.placeholder;
            r0 = 30;
            r6[r0] = r21;
            r0 = 31;
            r6[r0] = r18;
            r0 = 32;
            r6[r0] = r19;
            r0 = 33;
            r6[r0] = r17;
            r11 = r17;
          case 1563:
            r18 = r6[34];
            r17 = r14.menuBorder;
            if (!(r18 === r17)) { block = 1583; continue; }
            r18 = r6[35];
            block = 1644; continue;
          case 1583:
            r17 = r5[8];
            r21 = r17.ghost;
            r17 = [];
            r17[0] = r21;
            r21 = {backgroundColor: null};
            r23 = r14.menuBorder;
            r21.backgroundColor = r23;
            r17[1] = r21;
            r21 = r14.menuBorder;
            r0 = 34;
            r6[r0] = r21;
            r0 = 35;
            r6[r0] = r17;
            r18 = r17;
          case 1644:
            r17 = r6[36];
            r21 = H.globalValue("Symbol");
            r16 = r21.for;
            r16 = Reflect.apply(r16, r21, [r22]);
            if (r17 === r16) { block = 1674; continue; }
            r23 = r6[36];
            block = 1689; continue;
          case 1674:
            r8 = make29104(r8);
            r0 = 36;
            r6[r0] = r8;
            r23 = r8;
          case 1689:
            r16 = r6[37];
            r8 = r14.textSecondary;
            if (!(r16 === r8)) { block = 1708; continue; }
            r21 = r6[38];
            block = 1767; continue;
          case 1708:
            r8 = r5[8];
            r16 = r8.actionLabel;
            r8 = [];
            r8[0] = r16;
            r16 = {color: null};
            r17 = r14.textSecondary;
            r16.color = r17;
            r8[1] = r16;
            r16 = r14.textSecondary;
            r0 = 37;
            r6[r0] = r16;
            r0 = 38;
            r6[r0] = r8;
            r21 = r8;
          case 1767:
            r8 = r6[39];
            if (!(r8 === r10)) { block = 1781; continue; }
            r16 = r6[40];
            block = 1807; continue;
          case 1781:
            r8 = "common.cancel";
            r8 = Reflect.apply(r10, r1, [r8]);
            r0 = 39;
            r6[r0] = r10;
            r0 = 40;
            r6[r0] = r8;
            r16 = r8;
          case 1807:
            r8 = r6[41];
            if (!(r8 === r21)) { block = 1829; continue; }
            r8 = r6[42];
            if (!(r8 === r16)) { block = 1829; continue; }
            r17 = r6[43];
            block = 1891; continue;
          case 1829:
            r8 = r5[7];
            r24 = r8.jsx;
            r8 = r5[6];
            r22 = r8.default;
            r8 = {style: null, children: null};
            r8.style = r21;
            r8.children = r16;
            r8 = Reflect.apply(r24, r1, [r22, r8]);
            r0 = 41;
            r6[r0] = r21;
            r0 = 42;
            r6[r0] = r16;
            r0 = 43;
            r6[r0] = r8;
            r17 = r8;
          case 1891:
            r8 = r6[44];
            if (!(r8 === r18)) { block = 1913; continue; }
            r8 = r6[45];
            if (!(r8 === r17)) { block = 1913; continue; }
            r16 = r6[46];
            block = 1983; continue;
          case 1913:
            r8 = r5[7];
            r22 = r8.jsx;
            r8 = r5[5];
            r21 = r8.default;
            r8 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r8.style = r18;
            r8.onPress = r23;
            r8.children = r17;
            r8 = Reflect.apply(r22, r1, [r21, r8]);
            r0 = 44;
            r6[r0] = r18;
            r0 = 45;
            r6[r0] = r17;
            r0 = 46;
            r6[r0] = r8;
            r16 = r8;
          case 1983:
            r17 = r6[47];
            r8 = r14.primary;
            if (!(r17 === r8)) { block = 2002; continue; }
            r21 = r6[48];
            block = 2039; continue;
          case 2002:
            r8 = {backgroundColor: null};
            r17 = r14.primary;
            r8.backgroundColor = r17;
            r17 = r14.primary;
            r0 = 47;
            r6[r0] = r17;
            r0 = 48;
            r6[r0] = r8;
            r21 = r8;
          case 2039:
            r8 = r6[49];
            if (!(r8 === r19)) { block = 2053; continue; }
            r17 = r6[50];
            block = 2094; continue;
          case 2053:
            r8 = r19.trim;
            r18 = Reflect.apply(r8, r19, []);
            r8 = !r18;
            if (r18) { block = 2077; continue; }
            r18 = r5[8];
            r8 = r18.disabled;
          case 2077:
            r0 = 49;
            r6[r0] = r19;
            r0 = 50;
            r6[r0] = r8;
            r17 = r8;
          case 2094:
            r8 = r6[51];
            if (!(r8 === r21)) { block = 2116; continue; }
            r8 = r6[52];
            if (!(r8 === r17)) { block = 2116; continue; }
            r18 = r6[53];
            block = 2165; continue;
          case 2116:
            r8 = r5[8];
            r22 = r8.primary;
            r8 = [];
            r8[0] = r22;
            r8[1] = r21;
            r8[2] = r17;
            r0 = 51;
            r6[r0] = r21;
            r0 = 52;
            r6[r0] = r17;
            r0 = 53;
            r6[r0] = r8;
            r18 = r8;
          case 2165:
            r8 = r6[54];
            if (!(r8 === r19)) { block = 2179; continue; }
            r8 = r6[55];
            block = 2205; continue;
          case 2179:
            r17 = r19.trim;
            r17 = Reflect.apply(r17, r19, []);
            r0 = 54;
            r6[r0] = r19;
            r0 = 55;
            r6[r0] = r17;
            r8 = r17;
          case 2205:
            r2 = !r8;
            r8 = r6[56];
            if (!(r8 === r20)) { block = 2230; continue; }
            r8 = r6[57];
            if (!(r8 === r19)) { block = 2230; continue; }
            r17 = r6[58];
            block = 2271; continue;
          case 2230:
            r8 = r19.trim;
            r21 = Reflect.apply(r8, r19, []);
            r8 = void 0;
            if (!r21) { block = 2247; continue; }
            r8 = r20;
          case 2247:
            r0 = 56;
            r6[r0] = r20;
            r0 = 57;
            r6[r0] = r19;
            r0 = 58;
            r6[r0] = r8;
            r17 = r8;
          case 2271:
            r19 = r6[59];
            r8 = r14.white;
            if (!(r19 === r8)) { block = 2291; continue; }
            r19 = r6[60];
            block = 2352; continue;
          case 2291:
            r8 = r5[8];
            r20 = r8.actionLabel;
            r8 = [];
            r8[0] = r20;
            r20 = {color: null};
            r21 = r14.white;
            r20.color = r21;
            r8[1] = r20;
            r14 = r14.white;
            r0 = 59;
            r6[r0] = r14;
            r0 = 60;
            r6[r0] = r8;
            r19 = r8;
          case 2352:
            r8 = r6[61];
            if (!(r8 === r10)) { block = 2366; continue; }
            r14 = r6[62];
            block = 2392; continue;
          case 2366:
            r8 = "common.save";
            r8 = Reflect.apply(r10, r1, [r8]);
            r0 = 61;
            r6[r0] = r10;
            r0 = 62;
            r6[r0] = r8;
            r14 = r8;
          case 2392:
            r8 = r6[63];
            if (!(r8 === r19)) { block = 2414; continue; }
            r8 = r6[64];
            if (!(r8 === r14)) { block = 2414; continue; }
            r10 = r6[65];
            block = 2476; continue;
          case 2414:
            r8 = r5[7];
            r21 = r8.jsx;
            r8 = r5[6];
            r20 = r8.default;
            r8 = {style: null, children: null};
            r8.style = r19;
            r8.children = r14;
            r8 = Reflect.apply(r21, r1, [r20, r8]);
            r0 = 63;
            r6[r0] = r19;
            r0 = 64;
            r6[r0] = r14;
            r0 = 65;
            r6[r0] = r8;
            r10 = r8;
          case 2476:
            r8 = r6[66];
            if (!(r8 === r18)) { block = 2514; continue; }
            r8 = r6[67];
            if (!(r8 === r2)) { block = 2514; continue; }
            r8 = r6[68];
            if (!(r8 === r17)) { block = 2514; continue; }
            r8 = r6[69];
            if (!(r8 === r10)) { block = 2514; continue; }
            r14 = r6[70];
            block = 2602; continue;
          case 2514:
            r8 = r5[7];
            r20 = r8.jsx;
            r8 = r5[5];
            r19 = r8.default;
            r8 = {style: null, accessibilityRole: "button", disabled: null, onPress: null, children: null};
            r8.style = r18;
            r8.disabled = r2;
            r8.onPress = r17;
            r8.children = r10;
            r8 = Reflect.apply(r20, r1, [r19, r8]);
            r0 = 66;
            r6[r0] = r18;
            r0 = 67;
            r6[r0] = r2;
            r0 = 68;
            r6[r0] = r17;
            r0 = 69;
            r6[r0] = r10;
            r0 = 70;
            r6[r0] = r8;
            r14 = r8;
          case 2602:
            r8 = r6[71];
            if (!(r8 === r16)) { block = 2624; continue; }
            r8 = r6[72];
            if (!(r8 === r14)) { block = 2624; continue; }
            r10 = r6[73];
            block = 2708; continue;
          case 2624:
            r8 = r5[7];
            r18 = r8.jsxs;
            r8 = r5[3];
            r17 = r8.View;
            r8 = {style: null, children: null};
            r19 = r5[8];
            r19 = r19.actions;
            r8.style = r19;
            r19 = [];
            r19[0] = r16;
            r19[1] = r14;
            r8.children = r19;
            r8 = Reflect.apply(r18, r1, [r17, r8]);
            r0 = 71;
            r6[r0] = r16;
            r0 = 72;
            r6[r0] = r14;
            r0 = 73;
            r6[r0] = r8;
            r10 = r8;
          case 2708:
            r8 = r6[74];
            if (!(r8 === r12)) { block = 2746; continue; }
            r8 = r6[75];
            if (!(r8 === r11)) { block = 2746; continue; }
            r8 = r6[76];
            if (!(r8 === r10)) { block = 2746; continue; }
            r8 = r6[77];
            if (!(r8 === r9)) { block = 2746; continue; }
            r8 = r6[78];
            block = 2852; continue;
          case 2746:
            r14 = r5[7];
            r14 = r14.jsxs;
            r4 = r4[10];
            r4 = Reflect.apply(r13, r1, [r4]);
            r13 = r4.BottomMenuModal;
            r4 = {visible: null, title: null, onCancel: null, children: null};
            r4.visible = r12;
            r4.title = r9;
            r4.onCancel = r15;
            r15 = [];
            r15[0] = r11;
            r15[1] = r10;
            r4.children = r15;
            r4 = Reflect.apply(r14, r1, [r13, r4]);
            r0 = 74;
            r6[r0] = r12;
            r0 = 75;
            r6[r0] = r11;
            r0 = 76;
            r6[r0] = r10;
            r0 = 77;
            r6[r0] = r9;
            r0 = 78;
            r6[r0] = r4;
            r8 = r4;
          case 2852:
            r4 = r6[79];
            if (!(r4 === r8)) { block = 2874; continue; }
            r4 = r6[80];
            if (!(r4 === r7)) { block = 2874; continue; }
            r4 = r6[81];
            block = 2940; continue;
          case 2874:
            r5 = r5[7];
            r10 = r5.jsxs;
            r9 = r5.Fragment;
            r5 = {children: null};
            r11 = [];
            r11[0] = r7;
            r11[1] = r8;
            r5.children = r11;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 79;
            r6[r0] = r8;
            r0 = 80;
            r6[r0] = r7;
            r0 = 81;
            r6[r0] = r5;
            r4 = r5;
          case 2940:
            return r4;
        }
      }
    }, env);
  }

  // F29098 · t2
  function make29098(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[5];
      r0 = false;
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r0]);
      r4 = r3[7];
      r5 = r3[0];
      r0 = null;
      r2 = r5 == r0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r5.title;
      }
      if (!(!(r3 == r0))) {
        r3 = "";
      }
      r3 = Reflect.apply(r4, r1, [r3]);
      return r1;
    }, env);
  }

  // F29099 · t4
  function make29099(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[6];
            r3 = r4.trim;
            r5 = Reflect.apply(r3, r4, []);
            r3 = r2[0];
            if (!r3) { block = 26; continue; }
            if (r5) { block = 30; continue; }
          case 26:
            r0 = void 0;
            return r0;
          case 30:
            r4 = r2[3];
            r3 = r3.id;
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3, r5]);
            r3 = r2[5];
            r1 = false;
            r3 = Reflect.apply(r3, r0, [r1]);
            r2 = r2[1];
            r2 = Reflect.apply(r2, r0, []);
            return r0;
        }
      }
    }, env);
  }

  // F29100 · onPress
  function make29100(env) {
    return H.capture(function onPress() {
      const value = env[2];
      const value2 = env[0];
      const get_id = value2.id;
      value(get_id);
      const value3 = env[1];
      value3();
      return void 0;
    }, env);
  }

  // F29101 · onPress
  function make29101(env) {
    return H.capture(function onPress() {
      const value = env[5];
      return value(true);
    }, env);
  }

  // F29102 · onPress
  function make29102(env) {
    return H.capture(function onPress() {
      const value = env[4];
      const value2 = env[0];
      const get_id = value2.id;
      value(get_id);
      const value3 = env[1];
      value3();
      return void 0;
    }, env);
  }

  // F29103 · t10
  function make29103(env) {
    return H.capture(function t10() {
      const value = env[5];
      return value(false);
    }, env);
  }

  // F29104 · t14
  function make29104(env) {
    return H.capture(function t14() {
      const value = env[5];
      return value(false);
    }, env);
  }

  return make2803(void 0);
};
