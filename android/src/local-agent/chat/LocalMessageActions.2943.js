// Metro 2943 · LocalMessageActions
module.exports = function(H) {
  // F2944
  function make2944(env) {
    return H.capture(function module2943(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make18976(void 0);
      scope[7] = make18977(void 0);
      scope[8] = make18978(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LocalMessageActions = make18975(scope);
      exports.LocalMessageHeader = make18974(scope);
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
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[5];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[6];
      const imported8 = metroRequire(value11);
      scope[5] = imported8;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {header: null, files: null, fileChip: null, fileName: null, status: null, actions: null, branch: null, branchGlyph: null, branchCount: null, iconButton: null};
      const value13 = {gap: 8, marginBottom: 8, width: "100%"};
      value12.header = value13;
      const value14 = {flexDirection: "row", flexWrap: "wrap", gap: 8};
      value12.files = value14;
      const value15 = {borderWidth: null, borderRadius: 8, borderCurve: "continuous", paddingHorizontal: 10, paddingVertical: 6, maxWidth: 220};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value15.borderWidth = get_hairlineWidth;
      value12.fileChip = value15;
      const value16 = {fontSize: 12, lineHeight: 16};
      value12.fileName = value16;
      const value17 = {fontSize: 12, lineHeight: 16};
      value12.status = value17;
      const value18 = {flexDirection: "row", alignItems: "center", gap: 10};
      value12.actions = value18;
      const value19 = {flexDirection: "row", alignItems: "center", gap: 2};
      value12.branch = value19;
      const value20 = {fontSize: 14, lineHeight: 18};
      value12.branchGlyph = value20;
      const value21 = {fontSize: 11, lineHeight: 16};
      value12.branchCount = value21;
      const value22 = {width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center"};
      value12.iconButton = value22;
      const value23 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[9] = value23;
      return void 0;
    }, env);
  }

  // F18974 · LocalMessageHeader
  function make18974(env) {
    return H.capture(function LocalMessageHeader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r16 = H.scope(env);
            r5 = arg1;
            r19 = r12[0];
            r18 = r12[1];
            r6 = r18[7];
            r1 = void 0;
            r6 = Reflect.apply(r19, r1, [r6]);
            r6 = r6.c;
            r0 = 12;
            r7 = Reflect.apply(r6, r1, [r0]);
            r11 = r5.item;
            r6 = r5.t;
            r5 = r18[8];
            r5 = Reflect.apply(r19, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r13 = r5.colors;
            r16[0] = r13;
            r8 = r11.localStatus;
            r5 = "failed";
            r2 = r8 === r5;
            if (!r2) { block = 109; continue; }
            r8 = r11.localErrorCode;
            r5 = "aborted";
            r2 = r8 !== r5;
          case 109:
            r10 = r11.localStopped;
            if (r10) { block = 132; continue; }
            r8 = r11.localErrorCode;
            r5 = "stopped";
            r10 = r8 === r5;
          case 132:
            if (r10) { block = 149; continue; }
            r8 = r11.localErrorCode;
            r5 = "aborted";
            r10 = r8 === r5;
          case 149:
            if (r2) { block = 182; continue; }
            if (r10) { block = 182; continue; }
            r8 = r11.localFiles;
            r3 = null;
            r4 = r8 == r3;
            r5 = void 0;
            if (r4) { block = 177; continue; }
            r5 = r8.length;
          case 177:
            if (r5) { block = 182; continue; }
            return r3;
          case 182:
            r5 = r7[0];
            if (!(r5 === r13)) { block = 213; continue; }
            r8 = r7[1];
            r5 = r11.localFiles;
            if (!(r8 === r5)) { block = 213; continue; }
            r9 = r7[2];
            block = 338; continue;
          case 213:
            r14 = r11.localFiles;
            r5 = null;
            r3 = r14 == r5;
            r8 = void 0;
            if (r3) { block = 235; continue; }
            r8 = r14.length;
          case 235:
            r5 = null;
            if (!r8) { block = 309; continue; }
            r8 = r12[5];
            r15 = r8.jsx;
            r8 = r12[3];
            r14 = r8.View;
            r8 = {style: null, children: null};
            r17 = r12[9];
            r17 = r17.files;
            r8.style = r17;
            r20 = r11.localFiles;
            r17 = r20.map;
            r16 = make29788(r16);
            r16 = Reflect.apply(r17, r20, [r16]);
            r8.children = r16;
            r5 = Reflect.apply(r15, r1, [r14, r8]);
          case 309:
            r0 = 0;
            r7[r0] = r13;
            r8 = r11.localFiles;
            r0 = 1;
            r7[r0] = r8;
            r0 = 2;
            r7[r0] = r5;
            r9 = r5;
          case 338:
            r5 = r7[3];
            if (!(r5 === r13)) { block = 393; continue; }
            r5 = r7[4];
            if (!(r5 === r2)) { block = 393; continue; }
            r8 = r7[5];
            r5 = r11.localErrorCode;
            if (!(r8 === r5)) { block = 393; continue; }
            r5 = r7[6];
            if (!(r5 === r10)) { block = 393; continue; }
            r5 = r7[7];
            if (!(r5 === r6)) { block = 393; continue; }
            r8 = r7[8];
            block = 581; continue;
          case 393:
            if (r2) { block = 404; continue; }
            r5 = null;
            if (!r10) { block = 530; continue; }
          case 404:
            r14 = r12[5];
            r16 = r14.jsx;
            r14 = r12[4];
            r15 = r14.default;
            r14 = r12[9];
            r14 = r14.status;
            r17 = [];
            r17[0] = r14;
            if (r2) { block = 449; continue; }
            r21 = r13.textMuted;
            block = 455; continue;
          case 449:
            r21 = r13.danger;
          case 455:
            r14 = {style: null, children: null};
            r20 = {color: null};
            r20.color = r21;
            r17[1] = r20;
            r14.style = r17;
            if (r2) { block = 493; continue; }
            r17 = "localAgentChat.msg.stopped";
            r17 = Reflect.apply(r6, r1, [r17]);
            block = 520; continue;
          case 493:
            r18 = r18[9];
            r18 = Reflect.apply(r19, r1, [r18]);
            r19 = r18.localFailureText;
            r18 = r11.localErrorCode;
            r17 = Reflect.apply(r19, r1, [r18, r6]);
          case 520:
            r14.children = r17;
            r5 = Reflect.apply(r16, r1, [r15, r14]);
          case 530:
            r0 = 3;
            r7[r0] = r13;
            r0 = 4;
            r7[r0] = r2;
            r11 = r11.localErrorCode;
            r0 = 5;
            r7[r0] = r11;
            r0 = 6;
            r7[r0] = r10;
            r0 = 7;
            r7[r0] = r6;
            r0 = 8;
            r7[r0] = r5;
            r8 = r5;
          case 581:
            r5 = r7[9];
            if (!(r5 === r9)) { block = 603; continue; }
            r5 = r7[10];
            if (!(r5 === r8)) { block = 603; continue; }
            r5 = r7[11];
            block = 687; continue;
          case 603:
            r6 = r12[5];
            r11 = r6.jsxs;
            r6 = r12[3];
            r10 = r6.View;
            r6 = {style: null, children: null};
            r12 = r12[9];
            r12 = r12.header;
            r6.style = r12;
            r12 = [];
            r12[0] = r9;
            r12[1] = r8;
            r6.children = r12;
            r6 = Reflect.apply(r11, r1, [r10, r6]);
            r0 = 9;
            r7[r0] = r9;
            r0 = 10;
            r7[r0] = r8;
            r0 = 11;
            r7[r0] = r6;
            r5 = r6;
          case 687:
            return r5;
        }
      }
    }, env);
  }

  // F18975 · LocalMessageActions
  function make18975(env) {
    return H.capture(function LocalMessageActions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r22 = H.scope(env);
            r4 = arg1;
            r20 = r16[0];
            r19 = r16[1];
            r5 = r19[7];
            r1 = void 0;
            r5 = Reflect.apply(r20, r1, [r5]);
            r5 = r5.c;
            r0 = 30;
            r6 = Reflect.apply(r5, r1, [r0]);
            r5 = r4.item;
            r22[0] = r5;
            r9 = r4.chat;
            r22[1] = r9;
            r15 = r4.bookmarkSource;
            r22[2] = r15;
            r12 = r4.bookmarked;
            r11 = r4.onRemoveBookmark;
            r13 = r4.t;
            r22[3] = r13;
            r4 = r19[8];
            r4 = Reflect.apply(r20, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r14 = r4.colors;
            r7 = r6[0];
            r4 = r5.text;
            if (!(r7 === r4)) { block = 133; continue; }
            r4 = r6[1];
            block = 168; continue;
          case 133:
            r8 = r5.text;
            r7 = r8.trim;
            r7 = Reflect.apply(r7, r8, []);
            r8 = r5.text;
            r0 = 0;
            r6[r0] = r8;
            r0 = 1;
            r6[r0] = r7;
            r4 = r7;
          case 168:
            r4 = r4.length;
            r0 = 0;
            r3 = r4 > r0;
            r4 = r6[2];
            if (!(r4 === r15)) { block = 247; continue; }
            r7 = r6[3];
            r4 = r5.images;
            if (!(r7 === r4)) { block = 247; continue; }
            r7 = r6[4];
            r4 = r5.localFiles;
            if (!(r7 === r4)) { block = 247; continue; }
            r7 = r6[5];
            r4 = r5.role;
            if (!(r7 === r4)) { block = 247; continue; }
            r7 = r6[6];
            r4 = r5.text;
            if (!(r7 === r4)) { block = 247; continue; }
            r10 = r6[7];
            block = 349; continue;
          case 247:
            r4 = H.scope(r22);
            r7 = r16[2];
            r8 = r7.default;
            r7 = make35544(r4);
            r7 = Reflect.apply(r8, r1, [r7]);
            r4[0] = r7;
            r4 = make35545(r4);
            r0 = 2;
            r6[r0] = r15;
            r7 = r5.images;
            r0 = 3;
            r6[r0] = r7;
            r7 = r5.localFiles;
            r0 = 4;
            r6[r0] = r7;
            r7 = r5.role;
            r0 = 5;
            r6[r0] = r7;
            r7 = r5.text;
            r0 = 6;
            r6[r0] = r7;
            r0 = 7;
            r6[r0] = r4;
            r10 = r4;
          case 349:
            r8 = r5.localSiblings;
            r4 = r6[8];
            if (!(r4 === r15)) { block = 410; continue; }
            r4 = r6[9];
            if (!(r4 === r12)) { block = 410; continue; }
            r7 = r6[10];
            r4 = r5.localStatus;
            if (!(r7 === r4)) { block = 410; continue; }
            r4 = r6[11];
            if (!(r4 === r11)) { block = 410; continue; }
            r4 = r6[12];
            if (!(r4 === r10)) { block = 410; continue; }
            r4 = r6[13];
            block = 534; continue;
          case 410:
            r7 = null;
            if (!r15) { block = 483; continue; }
            r18 = r5.localStatus;
            r17 = "streaming";
            r7 = null;
            if (r18 === r17) { block = 483; continue; }
            r17 = r16[5];
            r21 = r17.jsx;
            r17 = r19[12];
            r17 = Reflect.apply(r20, r1, [r17]);
            r18 = r17.MessageBookmarkMenu;
            r17 = {save: null, remove: null, bookmarked: null};
            r17.save = r10;
            r17.remove = r11;
            r17.bookmarked = r12;
            r7 = Reflect.apply(r21, r1, [r18, r17]);
          case 483:
            r0 = 8;
            r6[r0] = r15;
            r0 = 9;
            r6[r0] = r12;
            r12 = r5.localStatus;
            r0 = 10;
            r6[r0] = r12;
            r0 = 11;
            r6[r0] = r11;
            r0 = 12;
            r6[r0] = r10;
            r0 = 13;
            r6[r0] = r7;
            r4 = r7;
          case 534:
            r7 = r6[14];
            if (!(r7 === r9)) { block = 588; continue; }
            r7 = r6[15];
            if (!(r7 === r14)) { block = 588; continue; }
            r10 = r6[16];
            r7 = r5.id;
            if (!(r10 === r7)) { block = 588; continue; }
            r7 = r6[17];
            if (!(r7 === r8)) { block = 588; continue; }
            r7 = r6[18];
            if (!(r7 === r13)) { block = 588; continue; }
            r10 = r6[19];
            block = 1065; continue;
          case 588:
            r7 = null;
            if (!r8) { block = 1015; continue; }
            r25 = r16[5];
            r15 = r25.jsxs;
            r18 = r16[3];
            r12 = r18.View;
            r11 = {style: null, children: null};
            r27 = r16[9];
            r17 = r27.branch;
            r11.style = r17;
            r23 = r25.jsx;
            r21 = r18.Pressable;
            r17 = {onPress: null, style: null, hitSlop: 6, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r24 = make29789(r22);
            r17.onPress = r24;
            r24 = r27.iconButton;
            r17.style = r24;
            r24 = "localAgentChat.msg.prevBranchA11y";
            r24 = Reflect.apply(r13, r1, [r24]);
            r17.accessibilityLabel = r24;
            r29 = r25.jsx;
            r24 = r16[4];
            r28 = r24.default;
            r26 = {style: null, children: "‹"};
            r31 = r27.branchGlyph;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r14.textSecondary;
            r31.color = r32;
            r30[1] = r31;
            r26.style = r30;
            r26 = Reflect.apply(r29, r1, [r28, r26]);
            r17.children = r26;
            r21 = Reflect.apply(r23, r1, [r21, r17]);
            r17 = [];
            r17[0] = r21;
            r26 = r25.jsx;
            r23 = r24.default;
            r21 = {style: null, children: null};
            r29 = r27.branchCount;
            r28 = [];
            r28[0] = r29;
            r29 = {color: null};
            r30 = r14.textMuted;
            r29.color = r30;
            r28[1] = r29;
            r21.style = r28;
            r32 = r8.index;
            r31 = r8.count;
            r28 = globalThis;
            r28 = H.globalValue("HermesInternal");
            r30 = r28.concat;
            r29 = "/";
            r28 = "";
            r28 = Reflect.apply(r30, r28, [r32, r29, r31]);
            r21.children = r28;
            r21 = Reflect.apply(r26, r1, [r23, r21]);
            r17[1] = r21;
            r23 = r25.jsx;
            r21 = r18.Pressable;
            r18 = {onPress: null, style: null, hitSlop: 6, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r26 = make29790(r22);
            r18.onPress = r26;
            r26 = r27.iconButton;
            r18.style = r26;
            r26 = "localAgentChat.msg.nextBranchA11y";
            r26 = Reflect.apply(r13, r1, [r26]);
            r18.accessibilityLabel = r26;
            r26 = r25.jsx;
            r25 = r24.default;
            r24 = {style: null, children: "›"};
            r28 = r27.branchGlyph;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r29 = r14.textSecondary;
            r28.color = r29;
            r27[1] = r28;
            r24.style = r27;
            r24 = Reflect.apply(r26, r1, [r25, r24]);
            r18.children = r24;
            r18 = Reflect.apply(r23, r1, [r21, r18]);
            r17[2] = r18;
            r11.children = r17;
            r7 = Reflect.apply(r15, r1, [r12, r11]);
          case 1015:
            r0 = 14;
            r6[r0] = r9;
            r0 = 15;
            r6[r0] = r14;
            r9 = r5.id;
            r0 = 16;
            r6[r0] = r9;
            r0 = 17;
            r6[r0] = r8;
            r0 = 18;
            r6[r0] = r13;
            r0 = 19;
            r6[r0] = r7;
            r10 = r7;
          case 1065:
            r8 = r5.role;
            r11 = "user";
            r9 = null;
            if (!(r8 === r11)) { block = 1083; continue; }
            r9 = r4;
          case 1083:
            r8 = r6[20];
            if (!(r8 === r14)) { block = 1129; continue; }
            r8 = r6[21];
            if (!(r8 === r3)) { block = 1129; continue; }
            r12 = r6[22];
            r8 = r5.text;
            if (!(r12 === r8)) { block = 1129; continue; }
            r8 = r6[23];
            if (!(r8 === r13)) { block = 1129; continue; }
            r8 = r6[24];
            block = 1296; continue;
          case 1129:
            r12 = null;
            if (!r3) { block = 1253; continue; }
            r21 = r16[5];
            r18 = r21.jsx;
            r15 = r16[3];
            r17 = r15.Pressable;
            r15 = {onPress: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r22 = make29791(r22);
            r15.onPress = r22;
            r22 = r16[9];
            r22 = r22.iconButton;
            r15.style = r22;
            r22 = "localAgentChat.msg.copyA11y";
            r22 = Reflect.apply(r13, r1, [r22]);
            r15.accessibilityLabel = r22;
            r21 = r21.jsx;
            r19 = r19[14];
            r19 = Reflect.apply(r20, r1, [r19]);
            r20 = r19.IconCopyOutline16;
            r19 = {size: 16, color: null};
            r22 = r14.textSecondary;
            r19.color = r22;
            r19 = Reflect.apply(r21, r1, [r20, r19]);
            r15.children = r19;
            r12 = Reflect.apply(r18, r1, [r17, r15]);
          case 1253:
            r0 = 20;
            r6[r0] = r14;
            r0 = 21;
            r6[r0] = r3;
            r14 = r5.text;
            r0 = 22;
            r6[r0] = r14;
            r0 = 23;
            r6[r0] = r13;
            r0 = 24;
            r6[r0] = r12;
            r8 = r12;
          case 1296:
            r5 = r5.role;
            r7 = null;
            if (r5 === r11) { block = 1310; continue; }
            r7 = r4;
          case 1310:
            r4 = r6[25];
            if (!(r4 === r10)) { block = 1351; continue; }
            r4 = r6[26];
            if (!(r4 === r9)) { block = 1351; continue; }
            r4 = r6[27];
            if (!(r4 === r8)) { block = 1351; continue; }
            r4 = r6[28];
            if (!(r4 === r7)) { block = 1351; continue; }
            r4 = r6[29];
            block = 1483; continue;
          case 1351:
            r13 = r16[5];
            r12 = r13.jsx;
            r11 = r13.Fragment;
            r5 = {children: null};
            r15 = r13.jsxs;
            r13 = r16[3];
            r14 = r13.View;
            r13 = {style: null, children: null};
            r16 = r16[9];
            r16 = r16.actions;
            r13.style = r16;
            r16 = [];
            r16[0] = r10;
            r16[1] = r9;
            r16[2] = r8;
            r16[3] = r7;
            r13.children = r16;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r5.children = r13;
            r5 = Reflect.apply(r12, r1, [r11, r5]);
            r0 = 25;
            r6[r0] = r10;
            r0 = 26;
            r6[r0] = r9;
            r0 = 27;
            r6[r0] = r8;
            r0 = 28;
            r6[r0] = r7;
            r0 = 29;
            r6[r0] = r5;
            r4 = r5;
          case 1483:
            return r4;
        }
      }
    }, env);
  }

  // F18976 · _temp3
  function make18976(env) {
    return H.capture(function _temp3(arg1) {
      const value = {name: null, mediaType: null, uri: null};
      const get_name = arg1.name;
      value.name = get_name;
      const get_mediaType = arg1.mediaType;
      value.mediaType = get_mediaType;
      const get_uri = arg1.uri;
      value.uri = get_uri;
      return value;
    }, env);
  }

  // F18977 · _temp2
  function make18977(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r2 = r4.name;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "image";
      }
      r1 = {name: null, mediaType: null, uri: null};
      r1.name = r2;
      r2 = r4.mediaType;
      r1.mediaType = r2;
      r2 = r4.uri;
      r1.uri = r2;
      r2 = r4.width;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {width: null};
        r5 = r4.width;
        r3.width = r5;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      r2 = r4.height;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {height: null};
        r4 = r4.height;
        r3.height = r4;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      return r1;
    }, env);
  }

  // F18978 · _temp
  function make18978(env) {
    return H.capture(function _temp(arg1) {
      return arg1.uri;
    }, env);
  }

  // F29788
  function make29788(env) {
    return H.capture(function fn29788(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[5];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[9];
      const get_fileChip = value4.fileChip;
      const value5 = [];
      value5[0] = get_fileChip;
      const value6 = {borderColor: null, backgroundColor: null};
      const value7 = env[0];
      const get_border = value7.border;
      value6.borderColor = get_border;
      const get_surface = value7.surface;
      value6.backgroundColor = get_surface;
      value5[1] = value6;
      value3.style = value5;
      const get_jsx2 = value.jsx;
      const value8 = get_p[4];
      const get_default = value8.default;
      const value9 = {style: null, numberOfLines: 1, children: null};
      const get_fileName = value4.fileName;
      const value10 = [];
      value10[0] = get_fileName;
      const value11 = {color: null};
      const get_text = value7.text;
      value11.color = get_text;
      value10[1] = value11;
      value9.style = value10;
      const get_name = arg1.name;
      value9.children = get_name;
      const value12 = get_jsx2(get_default, value9);
      value3.children = value12;
      const get_name2 = arg1.name;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value13 = Reflect.apply(get_concat, "", [get_name2, "-", arg2]);
      return get_jsx(get_View, value3, value13);
    }, env);
  }

  // F29789 · onPress
  function make29789(env) {
    return H.capture(function onPress() {
      const value = env[1];
      const get_switchSibling = value.switchSibling;
      const value2 = env[0];
      const get_id = value2.id;
      Reflect.apply(get_switchSibling, value, [get_id, "prev"]);
      return void 0;
    }, env);
  }

  // F29790 · onPress
  function make29790(env) {
    return H.capture(function onPress() {
      const value = env[1];
      const get_switchSibling = value.switchSibling;
      const value2 = env[0];
      const get_id = value2.id;
      Reflect.apply(get_switchSibling, value, [get_id, "next"]);
      return void 0;
    }, env);
  }

  // F29791 · onPress
  function make29791(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[3];
      const get_Clipboard = value.Clipboard;
      const get_setString = get_Clipboard.setString;
      const value2 = env[0];
      const get_text = value2.text;
      const get_trim = get_text.trim;
      const value3 = Reflect.apply(get_trim, get_text, []);
      Reflect.apply(get_setString, get_Clipboard, [value3]);
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[13];
      const value7 = value4(value6);
      const get_showToast = value7.showToast;
      const value8 = {text: null};
      const value9 = env[3];
      const value10 = value9("localAgentChat.msg.copyA11y");
      value8.text = value10;
      get_showToast(value8);
      return void 0;
    }, env);
  }

  // F35544
  function make35544(env) {
    return H.capture(function fn35544(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make37955(scope));
    }, env);
  }

  // F35545 · t2
  function make35545(env) {
    return H.capture(function t2(arg1) {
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

  // F37955 · ?anon_0_
  function make37955(env) {
    return H.capture(function fn37955(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 576; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 539; continue; }
              handler = 528;
              r2 = r4;
              r1[7] = r4;
              r5 = r1[6];
              r8 = 0;
              if (r8 === r5) { block = 134; continue; }
              r5 = 1;
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 106; continue; }
              r9 = r1[4];
              r5 = r1[5];
              r7 = r5[0];
              r5 = void 0;
              r7 = Reflect.apply(r9, r5, [r0, r7]);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 106:
              handler = 528;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 125:
              handler = 528;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 134:
              handler = 528;
              r5 = 1;
              if (r3 === r5) { block = 519; continue; }
              if (r3 === r4) { block = 500; continue; }
              r7 = env.p;
              r9 = H.scope(null);
              r1[5] = r9;
              r11 = r1[0];
              r9[0] = r11;
              r9 = r7.p;
              r12 = r9[2];
              if (r12) { block = 212; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r13 = {status: "empty"};
              r10 = {value: null, done: true};
              r10.value = r13;
              return r10;
            case 212:
              handler = 528;
              r10 = {};
              r17 = r10;
              r16 = r12;
              r12 = H.spread(r17, r16);
              r12 = "message";
              H.own(r10, "kind", r12);
              r9 = r9[0];
              r12 = r9.text;
              H.own(r10, "text", r12);
              r14 = r9.role;
              r12 = "markdown";
              r13 = "user";
              if (!(r14 === r13)) { block = 270; continue; }
              r12 = "plain";
            case 270:
              handler = 528;
              H.own(r10, "format", r12);
              r1[1] = r8;
              r8 = r9.images;
              r1[2] = r8;
              r12 = null;
              if (!(r8 == r12)) { block = 304; continue; }
              r8 = [];
              r1[2] = r8;
            case 304:
              handler = 528;
              r14 = r1[2];
              r13 = r14.filter;
              r7 = r7.p.p;
              r8 = r7[8];
              r14 = Reflect.apply(r13, r14, [r8]);
              r13 = r14.map;
              r8 = r7[7];
              r16 = Reflect.apply(r13, r14, [r8]);
              r8 = [];
              r15 = r1[1];
              r17 = r8;
              r13 = H.append(r17, r16, r15);
              r1[1] = r13;
              r9 = r9.localFiles;
              r1[3] = r9;
              if (!(r9 == r12)) { block = 381; continue; }
              r9 = [];
              r1[3] = r9;
            case 381:
              handler = 528;
              r13 = r1[3];
              r12 = r13.map;
              r9 = r7[6];
              r16 = Reflect.apply(r12, r13, [r9]);
              r15 = r1[1];
              r17 = r8;
              r9 = H.append(r17, r16, r15);
              r1[1] = r9;
              H.own(r10, "assets", r8);
              r8 = r7[0];
              r7 = r7[1];
              r12 = r7[10];
              r9 = void 0;
              r12 = Reflect.apply(r8, r9, [r12]);
              r12 = r12.addBookmark;
              r1[4] = r12;
              r7 = r7[11];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.prepareMessageBookmark;
              r7 = {};
              r7 = Reflect.apply(r8, r9, [r10, r7, r11]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 500:
              handler = 528;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 519:
              handler = 528;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 528:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 539:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 574; continue; }
              if (r3 === r4) { block = 562; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 562:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 574:
              handler = -1;
              throw r0;
            case 576:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2944(void 0);
};
