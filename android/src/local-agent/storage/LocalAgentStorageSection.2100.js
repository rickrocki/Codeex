// Metro 2100 · LocalAgentStorageSection
module.exports = function(H) {
  // F2101
  function make2101(env) {
    return H.capture(function module2100(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.backupSize = make14687(void 0);
      exports.default = make14688(scope);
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
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {row: null, copy: null, separator: null, hint: null};
      const value14 = {flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 14};
      value13.row = value14;
      const value15 = {flex: 1, minWidth: 0, fontSize: 15, lineHeight: 21};
      value13.copy = value15;
      const value16 = {height: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value16.height = get_hairlineWidth;
      value13.separator = value16;
      const value17 = {fontSize: 12, lineHeight: 18, marginTop: 8, marginBottom: 8};
      value13.hint = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[7] = value18;
      return void 0;
    }, env);
  }

  // F14687 · backupSize
  function make14687(env) {
    return H.capture(function backupSize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r1 = 1048576;
      if (!(r3 >= r1)) {
        r0 = 1024;
        if (!(r3 >= r0)) {
          r4 = globalThis;
          r4 = H.globalValue("HermesInternal");
          r6 = r4.concat;
          r5 = " B";
          r4 = "";
          r4 = Reflect.apply(r6, r4, [r3, r5]);
          return r4;
        }
        r2 = r3 / r0;
        r4 = r2.toFixed;
        r0 = 1;
        r7 = Reflect.apply(r4, r2, [r0]);
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r6 = r4.concat;
        r5 = " KB";
        r4 = "";
        r4 = Reflect.apply(r6, r4, [r7, r5]);
        return r4;
      }
      r0 = r3 / r1;
      r3 = r0.toFixed;
      r1 = 1;
      r6 = Reflect.apply(r3, r0, [r1]);
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = " MB";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r6, r4]);
      return r3;
    }, env);
  }

  // F14688 · LocalAgentStorageSection
  function make14688(env) {
    return H.capture(function LocalAgentStorageSection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r27 = env;
            r25 = H.scope(env);
            r8 = arg1;
            r9 = r8.name;
            r25[0] = r9;
            r11 = r8.revision;
            r24 = r8.disabled;
            r25[1] = r24;
            r8 = r8.onBusy;
            r25[2] = r8;
            r3 = void 0;
            r25[3] = r3;
            r25[4] = r3;
            r25[5] = r3;
            r25[6] = r3;
            r25[7] = r3;
            r25[8] = r3;
            r25[9] = r3;
            r25[10] = r3;
            r25[11] = r3;
            r25[12] = r3;
            r21 = r27[0];
            r20 = r27[1];
            r8 = r20[7];
            r8 = Reflect.apply(r21, r3, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r3, []);
            r18 = r8.colors;
            r8 = r20[8];
            r8 = Reflect.apply(r21, r3, [r8]);
            r8 = r8.useT;
            r16 = Reflect.apply(r8, r3, []);
            r25[3] = r16;
            r8 = r20[9];
            r8 = Reflect.apply(r21, r3, [r8]);
            r8 = r8.useDialog;
            r8 = Reflect.apply(r8, r3, []);
            r9 = r8.confirm;
            r25[4] = r9;
            r8 = r8.notice;
            r25[5] = r8;
            r9 = r27[3];
            r8 = r9.useState;
            r7 = null;
            r10 = Reflect.apply(r8, r3, [r7]);
            r12 = r10;
            r8 = H.begin(r12);
            r10 = r12;
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r13 = r8;
            r5 = r13 === r3;
            r31 = void 0;
            if (r5) { block = 221; continue; }
            r31 = r10;
          case 221:
            r25[6] = r31;
            r10 = void 0;
            if (r5) { block = 255; continue; }
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r13 = r8;
            r4 = r13 === r3;
            r10 = void 0;
            r5 = r4;
            if (r4) { block = 255; continue; }
            r10 = r12;
            r5 = r4;
          case 255:
            r25[7] = r10;
            if (r5) { block = 265; continue; }
            H.close(r8, false);
          case 265:
            r8 = r9.useState;
            r5 = false;
            r10 = Reflect.apply(r8, r3, [r5]);
            r12 = r10;
            r8 = H.begin(r12);
            r10 = r12;
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r13 = r8;
            r4 = r13 === r3;
            r15 = void 0;
            if (r4) { block = 305; continue; }
            r15 = r10;
          case 305:
            r10 = void 0;
            if (r4) { block = 335; continue; }
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r13 = r8;
            r6 = r13 === r3;
            r10 = void 0;
            r4 = r6;
            if (r6) { block = 335; continue; }
            r10 = r12;
            r4 = r6;
          case 335:
            r25[8] = r10;
            if (r4) { block = 345; continue; }
            H.close(r8, false);
          case 345:
            r8 = r9.useState;
            r2 = 0;
            r8 = Reflect.apply(r8, r3, [r2]);
            r13 = r8;
            r10 = H.begin(r13);
            r8 = r13;
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r8 = r10;
            r4 = r8 === r3;
            r8 = void 0;
            if (r4) { block = 385; continue; }
            r8 = r12;
          case 385:
            r12 = void 0;
            if (r4) { block = 415; continue; }
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r14 = r10;
            r6 = r14 === r3;
            r12 = void 0;
            r4 = r6;
            if (r6) { block = 415; continue; }
            r12 = r13;
            r4 = r6;
          case 415:
            r25[9] = r12;
            if (r4) { block = 425; continue; }
            H.close(r10, false);
          case 425:
            r10 = r9.useState;
            r12 = Reflect.apply(r10, r3, [r5]);
            r13 = r12;
            r10 = H.begin(r13);
            r12 = r13;
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r14 = r10;
            r4 = r14 === r3;
            r26 = void 0;
            if (r4) { block = 463; continue; }
            r26 = r12;
          case 463:
            r12 = void 0;
            if (r4) { block = 493; continue; }
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r14 = r10;
            r6 = r14 === r3;
            r12 = void 0;
            r4 = r6;
            if (r6) { block = 493; continue; }
            r12 = r13;
            r4 = r6;
          case 493:
            r25[10] = r12;
            if (r4) { block = 503; continue; }
            H.close(r10, false);
          case 503:
            r10 = r9.useRef;
            r10 = Reflect.apply(r10, r3, [r5]);
            r25[11] = r10;
            r10 = r9.useEffect;
            r9 = [];
            r9[0] = r11;
            r9[1] = r8;
            r8 = make25440(r25);
            r8 = Reflect.apply(r10, r3, [r8, r9]);
            if (r24) { block = 551; continue; }
            r24 = r26;
          case 551:
            if (r24) { block = 572; continue; }
            r5 = r31 == r7;
            r8 = void 0;
            if (r5) { block = 569; continue; }
            r8 = r31.chats;
          case 569:
            r24 = !r8;
          case 572:
            r8 = H.scope(r25);
            r9 = r27[2];
            r10 = r9.default;
            r9 = make33168(r8);
            r9 = Reflect.apply(r10, r3, [r9]);
            r8[0] = r9;
            r8 = make33169(r8);
            r25[12] = r8;
            r13 = r27[6];
            r10 = r13.jsxs;
            r9 = r13.Fragment;
            r14 = r13.jsx;
            r12 = r27[5];
            r11 = r12.default;
            r8 = {style: null, children: null};
            r17 = r20[11];
            r17 = Reflect.apply(r21, r3, [r17]);
            r17 = r17.localAgentStyles;
            r19 = r17.groupTitle;
            r17 = [];
            r17[0] = r19;
            r19 = {color: null};
            r22 = r18.textMuted;
            r19.color = r22;
            r17[1] = r19;
            r8.style = r17;
            r17 = "localAgentBackup.storage";
            r17 = Reflect.apply(r16, r3, [r17]);
            r8.children = r17;
            r8 = Reflect.apply(r14, r3, [r11, r8]);
            r11 = [];
            r11[0] = r8;
            r19 = r13.jsxs;
            r8 = r27[4];
            r17 = r8.View;
            r14 = {style: null, children: null};
            r20 = r20[11];
            r20 = Reflect.apply(r21, r3, [r20]);
            r20 = r20.localAgentStyles;
            r21 = r20.card;
            r20 = [];
            r20[0] = r21;
            r21 = {backgroundColor: null};
            r22 = r18.cardBg;
            r21.backgroundColor = r22;
            r20[1] = r21;
            r14.style = r20;
            if (r31) { block = 992; continue; }
            r22 = r13.jsx;
            if (r15) { block = 881; continue; }
            r20 = r8.View;
            r15 = {style: null, children: null};
            r21 = r27[7];
            r21 = r21.row;
            r15.style = r21;
            r28 = r13.jsx;
            r23 = r8.ActivityIndicator;
            r21 = {size: "small", color: null};
            r29 = r18.primary;
            r21.color = r29;
            r21 = Reflect.apply(r28, r3, [r23, r21]);
            r15.children = r21;
            r15 = Reflect.apply(r22, r3, [r20, r15]);
            block = 987; continue;
          case 881:
            r21 = r8.Pressable;
            r20 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r23 = make25441(r27);
            r20.style = r23;
            r23 = make25442(r25);
            r20.onPress = r23;
            r30 = "localAgentBackup.refresh";
            r23 = Reflect.apply(r16, r3, [r30]);
            r20.accessibilityLabel = r23;
            r29 = r13.jsx;
            r28 = r12.default;
            r23 = {style: null, children: null};
            r32 = {color: null};
            r33 = r18.primary;
            r32.color = r33;
            r23.style = r32;
            r30 = Reflect.apply(r16, r3, [r30]);
            r23.children = r30;
            r23 = Reflect.apply(r29, r3, [r28, r23]);
            r20.children = r23;
            r15 = Reflect.apply(r22, r3, [r21, r20]);
          case 987:
            block = 2218; continue;
          case 992:
            r22 = r13.jsxs;
            r21 = r13.Fragment;
            r28 = r13.jsxs;
            r23 = r8.View;
            r20 = {style: null, children: null};
            r32 = r27[7];
            r29 = r32.row;
            r20.style = r29;
            r33 = r13.jsx;
            r30 = r12.default;
            r29 = {style: null, children: null};
            r35 = r32.copy;
            r34 = [];
            r34[0] = r35;
            r35 = {color: null};
            r36 = r18.text;
            r35.color = r36;
            r34[1] = r35;
            r29.style = r34;
            r34 = "localAgentBackup.databaseSize";
            r34 = Reflect.apply(r16, r3, [r34]);
            r29.children = r34;
            r30 = Reflect.apply(r33, r3, [r30, r29]);
            r29 = [];
            r29[0] = r30;
            r34 = r13.jsx;
            r33 = r12.default;
            r30 = {style: null, children: null};
            r35 = {color: null};
            r36 = r18.textMuted;
            r35.color = r36;
            r30.style = r35;
            r36 = r31.databaseBytes;
            r2 = 1048576;
            if (r36 >= r2) { block = 1252; continue; }
            r0 = 1024;
            if (r36 >= r0) { block = 1203; continue; }
            r35 = globalThis;
            r35 = H.globalValue("HermesInternal");
            r38 = r35.concat;
            r37 = " B";
            r35 = "";
            r35 = Reflect.apply(r38, r35, [r36, r37]);
            block = 1299; continue;
          case 1203:
            r1 = r36 / r0;
            r37 = r1.toFixed;
            r0 = 1;
            r40 = Reflect.apply(r37, r1, [r0]);
            r37 = globalThis;
            r37 = H.globalValue("HermesInternal");
            r39 = r37.concat;
            r38 = " KB";
            r37 = "";
            r35 = Reflect.apply(r39, r37, [r40, r38]);
            block = 1299; continue;
          case 1252:
            r1 = r36 / r2;
            r36 = r1.toFixed;
            r0 = 1;
            r39 = Reflect.apply(r36, r1, [r0]);
            r36 = globalThis;
            r36 = H.globalValue("HermesInternal");
            r38 = r36.concat;
            r37 = " MB";
            r36 = "";
            r35 = Reflect.apply(r38, r36, [r39, r37]);
          case 1299:
            r30.children = r35;
            r30 = Reflect.apply(r34, r3, [r33, r30]);
            r29[1] = r30;
            r20.children = r29;
            r20 = Reflect.apply(r28, r3, [r23, r20]);
            r23 = [];
            r23[0] = r20;
            r29 = r13.jsx;
            r28 = r8.View;
            r20 = {style: null};
            r33 = r32.separator;
            r30 = [];
            r30[0] = r33;
            r33 = {backgroundColor: null};
            r34 = r18.border;
            r33.backgroundColor = r34;
            r30[1] = r33;
            r20.style = r30;
            r20 = Reflect.apply(r29, r3, [r28, r20]);
            r23[1] = r20;
            r29 = r13.jsxs;
            r28 = r8.View;
            r20 = {style: null, children: null};
            r30 = r32.row;
            r20.style = r30;
            r34 = r13.jsx;
            r33 = r12.default;
            r30 = {style: null, children: null};
            r36 = r32.copy;
            r35 = [];
            r35[0] = r36;
            r36 = {color: null};
            r37 = r18.text;
            r36.color = r37;
            r35[1] = r36;
            r30.style = r35;
            r35 = "localAgentBackup.historySize";
            r35 = Reflect.apply(r16, r3, [r35]);
            r30.children = r35;
            r33 = Reflect.apply(r34, r3, [r33, r30]);
            r30 = [];
            r30[0] = r33;
            r35 = r13.jsx;
            r34 = r12.default;
            r33 = {style: null, children: null};
            r36 = {color: null};
            r37 = r18.textMuted;
            r36.color = r37;
            r33.style = r36;
            r37 = r31.historyBytes;
            if (r37 >= r2) { block = 1634; continue; }
            r0 = 1024;
            if (r37 >= r0) { block = 1585; continue; }
            r36 = globalThis;
            r36 = H.globalValue("HermesInternal");
            r39 = r36.concat;
            r38 = " B";
            r36 = "";
            r36 = Reflect.apply(r39, r36, [r37, r38]);
            block = 1681; continue;
          case 1585:
            r1 = r37 / r0;
            r38 = r1.toFixed;
            r0 = 1;
            r41 = Reflect.apply(r38, r1, [r0]);
            r38 = globalThis;
            r38 = H.globalValue("HermesInternal");
            r40 = r38.concat;
            r39 = " KB";
            r38 = "";
            r36 = Reflect.apply(r40, r38, [r41, r39]);
            block = 1681; continue;
          case 1634:
            r1 = r37 / r2;
            r37 = r1.toFixed;
            r0 = 1;
            r40 = Reflect.apply(r37, r1, [r0]);
            r37 = globalThis;
            r37 = H.globalValue("HermesInternal");
            r39 = r37.concat;
            r38 = " MB";
            r37 = "";
            r36 = Reflect.apply(r39, r37, [r40, r38]);
          case 1681:
            r33.children = r36;
            r33 = Reflect.apply(r35, r3, [r34, r33]);
            r30[1] = r33;
            r20.children = r30;
            r20 = Reflect.apply(r29, r3, [r28, r20]);
            r23[2] = r20;
            r29 = r13.jsx;
            r28 = r8.View;
            r20 = {style: null};
            r33 = r32.separator;
            r30 = [];
            r30[0] = r33;
            r33 = {backgroundColor: null};
            r34 = r18.border;
            r33.backgroundColor = r34;
            r30[1] = r33;
            r20.style = r30;
            r20 = Reflect.apply(r29, r3, [r28, r20]);
            r23[3] = r20;
            r30 = r13.jsxs;
            r29 = r8.View;
            r28 = {style: null, children: null};
            r20 = r32.row;
            r28.style = r20;
            r34 = r13.jsx;
            r33 = r12.default;
            r20 = {style: null, children: null};
            r36 = r32.copy;
            r35 = [];
            r35[0] = r36;
            r36 = {color: null};
            r37 = r18.text;
            r36.color = r37;
            r35[1] = r36;
            r20.style = r35;
            r35 = "localAgentBackup.attachmentSize";
            r35 = Reflect.apply(r16, r3, [r35]);
            r20.children = r35;
            r20 = Reflect.apply(r34, r3, [r33, r20]);
            r33 = [];
            r33[0] = r20;
            r36 = r13.jsx;
            r35 = r12.default;
            r34 = {style: null, children: null};
            r20 = {color: null};
            r37 = r18.textMuted;
            r20.color = r37;
            r34.style = r20;
            r20 = r31.attachmentBytes;
            if (r20 >= r2) { block = 2012; continue; }
            r0 = 1024;
            if (r20 >= r0) { block = 1963; continue; }
            r37 = globalThis;
            r37 = H.globalValue("HermesInternal");
            r39 = r37.concat;
            r38 = " B";
            r37 = "";
            r37 = Reflect.apply(r39, r37, [r20, r38]);
            block = 2059; continue;
          case 1963:
            r1 = r20 / r0;
            r38 = r1.toFixed;
            r0 = 1;
            r41 = Reflect.apply(r38, r1, [r0]);
            r38 = globalThis;
            r38 = H.globalValue("HermesInternal");
            r40 = r38.concat;
            r39 = " KB";
            r38 = "";
            r37 = Reflect.apply(r40, r38, [r41, r39]);
            block = 2059; continue;
          case 2012:
            r0 = r20 / r2;
            r20 = r0.toFixed;
            r2 = 1;
            r40 = Reflect.apply(r20, r0, [r2]);
            r20 = globalThis;
            r20 = H.globalValue("HermesInternal");
            r39 = r20.concat;
            r38 = " MB";
            r20 = "";
            r37 = Reflect.apply(r39, r20, [r40, r38]);
          case 2059:
            r20 = {children: null};
            r34.children = r37;
            r34 = Reflect.apply(r36, r3, [r35, r34]);
            r33[1] = r34;
            r28.children = r33;
            r28 = Reflect.apply(r30, r3, [r29, r28]);
            r23[4] = r28;
            r30 = r13.jsx;
            r29 = r12.default;
            r28 = {style: null, children: null};
            r33 = r32.hint;
            r32 = [];
            r32[0] = r33;
            r33 = {color: null};
            r34 = r18.textMuted;
            r33.color = r34;
            r32[1] = r33;
            r28.style = r32;
            r32 = {chats: null, messages: null, attachments: null};
            r33 = r31.chats;
            r32.chats = r33;
            r33 = r31.messages;
            r32.messages = r33;
            r31 = r31.attachments;
            r32.attachments = r31;
            r31 = "localAgentBackup.usage";
            r31 = Reflect.apply(r16, r3, [r31, r32]);
            r28.children = r31;
            r28 = Reflect.apply(r30, r3, [r29, r28]);
            r23[5] = r28;
            r20.children = r23;
            r15 = Reflect.apply(r22, r3, [r21, r20]);
          case 2218:
            r20 = [];
            r20[0] = r15;
            r23 = r13.jsx;
            r22 = r8.View;
            r21 = {style: null};
            r15 = r27[7];
            r29 = r15.separator;
            r28 = [];
            r28[0] = r29;
            r29 = {backgroundColor: null};
            r30 = r18.border;
            r29.backgroundColor = r30;
            r28[1] = r29;
            r21.style = r28;
            r21 = Reflect.apply(r23, r3, [r22, r21]);
            r20[1] = r21;
            r23 = r13.jsxs;
            r22 = r8.Pressable;
            r21 = {style: null, onPress: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, children: null};
            r27 = make25443(r27);
            r21.style = r27;
            r25 = make25444(r25);
            r21.onPress = r25;
            r21.disabled = r24;
            r28 = "localAgentBackup.clear";
            r25 = Reflect.apply(r16, r3, [r28]);
            r21.accessibilityLabel = r25;
            r25 = {disabled: null, busy: null};
            r25.disabled = r24;
            r25.busy = r26;
            r21.accessibilityState = r25;
            r27 = r13.jsx;
            r25 = r12.default;
            r30 = r15.copy;
            r29 = [];
            r29[0] = r30;
            if (r24) { block = 2401; continue; }
            r31 = r18.errorSoft;
            block = 2406; continue;
          case 2401:
            r31 = r18.textMuted;
          case 2406:
            r24 = {style: null, children: null};
            r30 = {color: null};
            r30.color = r31;
            r29[1] = r30;
            r24.style = r29;
            r28 = Reflect.apply(r16, r3, [r28]);
            r24.children = r28;
            r25 = Reflect.apply(r27, r3, [r25, r24]);
            r24 = [];
            r24[0] = r25;
            r25 = null;
            if (!r26) { block = 2494; continue; }
            r27 = r13.jsx;
            r26 = r8.ActivityIndicator;
            r8 = {size: "small", color: null};
            r28 = r18.primary;
            r8.color = r28;
            r25 = Reflect.apply(r27, r3, [r26, r8]);
          case 2494:
            r8 = {children: null};
            r24[1] = r25;
            r21.children = r24;
            r21 = Reflect.apply(r23, r3, [r22, r21]);
            r20[2] = r21;
            r14.children = r20;
            r14 = Reflect.apply(r19, r3, [r17, r14]);
            r11[1] = r14;
            r14 = r13.jsx;
            r13 = r12.default;
            r12 = {style: null, children: null};
            r17 = r15.hint;
            r15 = [];
            r15[0] = r17;
            r17 = {color: null};
            r18 = r18.textMuted;
            r17.color = r18;
            r15[1] = r17;
            r12.style = r15;
            r15 = "localAgentBackup.storageHint";
            r15 = Reflect.apply(r16, r3, [r15]);
            r12.children = r15;
            r12 = Reflect.apply(r14, r3, [r13, r12]);
            r11[2] = r12;
            r8.children = r11;
            r8 = Reflect.apply(r10, r3, [r9, r8]);
            return r8;
        }
      }
    }, env);
  }

  // F25440
  function make25440(env) {
    return H.capture(function fn25440() {
      const scope = H.scope(env);
      scope[0] = true;
      const value = env[7];
      value(null);
      const value2 = env[8];
      value2(false);
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[10];
      const value6 = value3(value5);
      const get_getHistoryStorageUsage = value6.getHistoryStorageUsage;
      const value7 = get_getHistoryStorageUsage();
      const get_then = value7.then;
      const value8 = make33166(scope);
      const value9 = make33165(scope);
      Reflect.apply(get_then, value7, [value9, value8]);
      return make33167(scope);
    }, env);
  }

  // F25441 · style
  function make25441(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[7];
      r4 = r1.row;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[11];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25442 · onPress
  function make25442(env) {
    return H.capture(function onPress() {
      const value = env[9];
      const value2 = make33170(void 0);
      return value(value2);
    }, env);
  }

  // F25443 · style
  function make25443(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[7];
      r4 = r1.row;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[11];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25444 · onPress
  function make25444(env) {
    return H.capture(function onPress() {
      const value = env[12];
      value();
      return void 0;
    }, env);
  }

  // F33165
  function make33165(env) {
    return H.capture(function fn33165(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r2 = arg1;
        r1 = env.p;
        r1 = r1[7];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33166
  function make33166(env) {
    return H.capture(function fn33166() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[0];
      if (r0) {
        r2 = env.p;
        r2 = r2[8];
        r1 = true;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33167
  function make33167(env) {
    return H.capture(function fn33167() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F33168
  function make33168(env) {
    return H.capture(function fn33168() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37110(scope));
    }, env);
  }

  // F33169 · clear
  function make33169(env) {
    return H.capture(function clear() {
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

  // F33170
  function make33170(env) {
    return H.capture(function fn33170(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F37110 · ?anon_0_
  function make37110(env) {
    return H.capture(function fn37110() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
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
              if (r0 === r4) { block = 1320; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = true;
              r20 = void 0;
              r19 = "localAgentBackup.clear";
              r18 = "localAgentBackup.clearConfirm";
              r17 = 4;
              r16 = null;
              r15 = env.p;
              r14 = r15.p;
              r13 = false;
              r12 = "localAgentBackup.storage";
              r11 = "localAgentBackup.clearFailed";
              r10 = 5;
              r9 = "localAgentBackup.cleared";
              r8 = 6;
              if (r23 === r7) { block = 1286; continue; }
            case 88:
              handler = 1238;
              r2 = r4;
              r1[5] = r4;
              r23 = r1[4];
              if (r22 === r23) { block = 949; continue; }
              if (r5 === r23) { block = 900; continue; }
              if (r4 === r23) { block = 820; continue; }
              if (r7 === r23) { block = 660; continue; }
              if (r17 === r23) { block = 429; continue; }
              if (r10 === r23) { block = 245; continue; }
              if (r3 === r5) { block = 236; continue; }
              if (r3 === r4) { block = 177; continue; }
              r23 = r1[1];
              r23 = r23.p;
              r24 = r23[9];
              r23 = make38466(r20);
              r23 = Reflect.apply(r24, r20, [r23]);
              r1[3] = r5;
              block = 693; continue;
            case 177:
              handler = 1238;
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23.p;
              r24 = r23[11];
              r24.current = r13;
              r24 = r23[10];
              r24 = Reflect.apply(r24, r20, [r13]);
              r23 = r23[2];
              r23 = Reflect.apply(r23, r20, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 236:
              handler = 1238;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 245:
              handler = 1238;
              if (r3 === r5) { block = 420; continue; }
              if (r3 === r4) { block = 361; continue; }
              r27 = r1[0];
              r23 = r1[1];
              r27[1] = r0;
              r25 = r23.p;
              r24 = r25[5];
              r23 = {title: null, message: null};
              r26 = r25[3];
              r26 = Reflect.apply(r26, r20, [r12]);
              r23.title = r26;
              r26 = r25[3];
              r25 = {chats: null};
              r27 = r27[1];
              r27 = r27.chats;
              r25.chats = r27;
              r25 = Reflect.apply(r26, r20, [r9, r25]);
              r23.message = r25;
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 361:
              handler = 1238;
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23.p;
              r24 = r23[11];
              r24.current = r13;
              r24 = r23[10];
              r24 = Reflect.apply(r24, r20, [r13]);
              r23 = r23[2];
              r23 = Reflect.apply(r23, r20, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 420:
              handler = 1238;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 429:
              handler = 1238;
              if (r3 === r5) { block = 651; continue; }
              if (r3 === r4) { block = 592; continue; }
              r23 = r1[0];
              r23[0] = r0;
              r23 = r23[0];
              if (r23) { block = 517; continue; }
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23.p;
              r24 = r23[11];
              r24.current = r13;
              r24 = r23[10];
              r24 = Reflect.apply(r24, r20, [r13]);
              r23 = r23[2];
              r23 = Reflect.apply(r23, r20, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 517:
              handler = 1238;
              r23 = r1[1];
              r24 = r23.p;
              r24 = r24[10];
              r24 = Reflect.apply(r24, r20, [r21]);
              r23 = r23.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[10];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.clearHistory;
              r24 = Reflect.apply(r23, r20, []);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 592:
              handler = 1238;
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23.p;
              r24 = r23[11];
              r24.current = r13;
              r24 = r23[10];
              r24 = Reflect.apply(r24, r20, [r13]);
              r23 = r23[2];
              r23 = Reflect.apply(r23, r20, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 651:
              handler = 1238;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 660:
              handler = 1238;
              if (r3 === r5) { block = 811; continue; }
              if (r3 === r4) { block = 752; continue; }
              r23 = r1[1];
              r23 = r23.p;
              r24 = r23[9];
              r23 = make38467(r20);
              r23 = Reflect.apply(r24, r20, [r23]);
            case 693:
              handler = 1238;
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23.p;
              r24 = r23[11];
              r24.current = r13;
              r24 = r23[10];
              r24 = Reflect.apply(r24, r20, [r13]);
              r23 = r23[2];
              r23 = Reflect.apply(r23, r20, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 752:
              handler = 1238;
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23.p;
              r24 = r23[11];
              r24.current = r13;
              r24 = r23[10];
              r24 = Reflect.apply(r24, r20, [r13]);
              r23 = r23[2];
              r23 = Reflect.apply(r23, r20, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 811:
              handler = 1238;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 820:
              handler = 1238;
              r23 = r1[1];
              r1[3] = r5;
              r25 = r23.p;
              r24 = r25[5];
              r23 = {title: null, message: null};
              r26 = r25[3];
              r26 = Reflect.apply(r26, r20, [r12]);
              r23.title = r26;
              r25 = r25[3];
              r25 = Reflect.apply(r25, r20, [r11]);
              r23.message = r25;
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 900:
              handler = 1238;
              r24 = r1[1];
              r23 = r1[2];
              r6 = r23;
              r1[3] = r22;
              r24 = r24.p;
              r25 = r24[11];
              r25.current = r13;
              r25 = r24[10];
              r25 = Reflect.apply(r25, r20, [r13]);
              r24 = r24[2];
              r24 = Reflect.apply(r24, r20, [r13]);
              throw r23;
            case 949:
              handler = 1238;
              if (r3 === r5) { block = 1229; continue; }
              if (r3 === r4) { block = 1210; continue; }
              r1[1] = r15;
              r23 = H.scope(null);
              r1[0] = r23;
              r23[0] = r20;
              r23[1] = r20;
              r23 = r14[11];
              r23 = r23.current;
              if (r23) { block = 1191; continue; }
              r27 = r14[6];
              r24 = r27 == r16;
              r23 = void 0;
              if (r24) { block = 1019; continue; }
              r23 = r27.chats;
            case 1019:
              handler = 1238;
              if (!r23) { block = 1191; continue; }
              r23 = r14[1];
              if (r23) { block = 1191; continue; }
              r23 = r14[11];
              r23.current = r21;
              r23 = r14[2];
              r23 = Reflect.apply(r23, r20, [r21]);
              r1[3] = r4;
              r24 = r14[4];
              r23 = {title: null, message: null, confirmText: null, destructive: true};
              r25 = r14[3];
              r25 = Reflect.apply(r25, r20, [r19]);
              r23.title = r25;
              r26 = r14[3];
              r25 = {name: null, chats: null, messages: null, attachments: null};
              r28 = r14[0];
              r25.name = r28;
              r28 = r27.chats;
              r25.chats = r28;
              r28 = r27.messages;
              r25.messages = r28;
              r27 = r27.attachments;
              r25.attachments = r27;
              r25 = Reflect.apply(r26, r20, [r18, r25]);
              r23.message = r25;
              r25 = r14[3];
              r25 = Reflect.apply(r25, r20, [r19]);
              r23.confirmText = r25;
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[4] = r17;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1191:
              handler = 1238;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1210:
              handler = 1238;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1229:
              handler = 1238;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1238:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[2] = r23;
              r23 = r1[3];
              if (r22 === r23) { block = 1277; continue; }
              if (r5 === r23) { block = 1268; continue; }
              r1[4] = r4;
              block = 88; continue;
            case 1268:
              handler = -1;
              r1[4] = r5;
              block = 88; continue;
            case 1277:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1286:
              handler = -1;
              if (r3 === r5) { block = 1318; continue; }
              if (r3 === r4) { block = 1306; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1306:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1318:
              handler = -1;
              throw r0;
            case 1320:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38466
  function make38466(env) {
    return H.capture(function fn38466(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F38467
  function make38467(env) {
    return H.capture(function fn38467(arg1) {
      return arg1 + 1;
    }, env);
  }

  return make2101(void 0);
};
