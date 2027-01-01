// Metro 2694 · RunningProcessRow
module.exports = function(H) {
  // F2695
  function make2695(env) {
    return H.capture(function module2694(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[2] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[5];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[5] = value14;
      const value15 = dependencies[6];
      const imported10 = metroRequire(value15);
      scope[6] = imported10;
      const value16 = {think: null, read: null, search: null, write: null, edit: null, bash: null, code: null, others: null};
      const value17 = dependencies[7];
      const imported11 = metroRequire(value17);
      const get_IconThinkOutline14 = imported11.IconThinkOutline14;
      value16.think = get_IconThinkOutline14;
      const value18 = dependencies[7];
      const imported12 = metroRequire(value18);
      const get_IconBrowseOutline14 = imported12.IconBrowseOutline14;
      value16.read = get_IconBrowseOutline14;
      const value19 = dependencies[7];
      const imported13 = metroRequire(value19);
      const get_IconSearchOutline14 = imported13.IconSearchOutline14;
      value16.search = get_IconSearchOutline14;
      const value20 = dependencies[7];
      const imported14 = metroRequire(value20);
      const get_IconEditOutline14 = imported14.IconEditOutline14;
      value16.write = get_IconEditOutline14;
      const value21 = dependencies[7];
      const imported15 = metroRequire(value21);
      const get_IconEditOutline142 = imported15.IconEditOutline14;
      value16.edit = get_IconEditOutline142;
      const value22 = dependencies[7];
      const imported16 = metroRequire(value22);
      const get_IconApiOutline14 = imported16.IconApiOutline14;
      value16.bash = get_IconApiOutline14;
      const value23 = dependencies[7];
      const imported17 = metroRequire(value23);
      const get_IconCodeOutline14 = imported17.IconCodeOutline14;
      value16.code = get_IconCodeOutline14;
      const value24 = dependencies[7];
      const imported18 = metroRequire(value24);
      const get_IconSparkleOutline14 = imported18.IconSparkleOutline14;
      value16.others = get_IconSparkleOutline14;
      scope[7] = value16;
      const value25 = {think: "chat.tool.doing.think", read: "chat.tool.doing.read", search: "chat.tool.doing.search", write: "chat.tool.doing.write", edit: "chat.tool.doing.edit", bash: "chat.tool.doing.bash", code: "chat.tool.doing.code", others: "chat.tool.doing.others"};
      scope[8] = value25;
      const get_default5 = value4.default;
      const get_memo = get_default5.memo;
      const fn_RunningProcessRow = make17961(scope);
      const value26 = Reflect.apply(get_memo, get_default5, [fn_RunningProcessRow]);
      exports.default = value26;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value27 = {root: null, row: null, leading: null, title: null, count: null, countText: null, chevron: null};
      const value28 = {flexDirection: "column", alignSelf: "stretch", minWidth: 0};
      value27.root = value28;
      const value29 = {flexDirection: "row", alignItems: "center", gap: 6, minWidth: 0, paddingHorizontal: 2};
      value27.row = value29;
      const value30 = {width: 16, height: 16, alignItems: "center", justifyContent: "center"};
      value27.leading = value30;
      const value31 = {flex: 1, minWidth: 0, fontSize: 14, lineHeight: 24};
      value27.title = value31;
      const value32 = {flexShrink: 0, marginLeft: 8};
      value27.count = value32;
      const value33 = {fontSize: 13, lineHeight: 24, fontVariant: null};
      const value34 = ["tabular-nums"];
      value33.fontVariant = value34;
      value27.countText = value33;
      const value35 = {width: 14, height: 24, alignItems: "center", justifyContent: "center", marginLeft: 2};
      value27.chevron = value35;
      const value36 = Reflect.apply(get_create, get_StyleSheet, [value27]);
      scope[9] = value36;
      return void 0;
    }, env);
  }

  // F17961 · RunningProcessRow
  function make17961(env) {
    return H.capture(function RunningProcessRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r11 = arg1;
            r23 = r8[0];
            r7 = r8[1];
            r9 = r7[8];
            r5 = void 0;
            r9 = Reflect.apply(r23, r5, [r9]);
            r9 = r9.c;
            r0 = 65;
            r9 = Reflect.apply(r9, r5, [r0]);
            r33 = r11.steps;
            r10 = r11.expanded;
            r21 = r11.onToggle;
            r36 = r11.api;
            r34 = r11.sessionId;
            r37 = r11.address;
            r12 = false;
            if (r10 === r5) { block = 81; continue; }
            r12 = r10;
          case 81:
            r10 = r7[9];
            r10 = Reflect.apply(r23, r5, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r5, []);
            r24 = r10.colors;
            r10 = r7[10];
            r10 = Reflect.apply(r23, r5, [r10]);
            r10 = r10.useT;
            r28 = Reflect.apply(r10, r5, []);
            if (!r12) { block = 136; continue; }
            r10 = r33.length;
            r0 = 0;
            r12 = r10 > r0;
          case 136:
            r10 = r9[0];
            if (!(r10 === r33)) { block = 150; continue; }
            r35 = r9[1];
            block = 246; continue;
          case 150:
            r10 = r33.length;
            r0 = 1;
            r1 = r10 - r0;
            r3 = 0;
            r10 = "running";
            if (!(r3 <= r1)) { block = 196; continue; }
          case 172:
            r11 = r33[r1];
            r11 = r11.state;
            r2 = r1;
            if (r11 === r10) { block = 211; continue; }
            r1 = r2 - r0;
            if (r3 <= r1) { block = 172; continue; }
          case 196:
            r10 = r33.length;
            r1 = r10 - r0;
            r11 = r33[r1];
            block = 215; continue;
          case 211:
            r11 = r33[r2];
          case 215:
            r10 = r7[11];
            r10 = Reflect.apply(r23, r5, [r10]);
            r10 = r10.stepActionKind;
            r10 = Reflect.apply(r10, r5, [r11]);
            r9[r3] = r33;
            r9[r0] = r10;
            r35 = r10;
          case 246:
            r10 = r8[7];
            r19 = r10[r35];
            r10 = r9[2];
            if (!(r10 === r37)) { block = 351; continue; }
            r10 = r9[3];
            if (!(r10 === r36)) { block = 351; continue; }
            r10 = r9[4];
            if (!(r10 === r35)) { block = 351; continue; }
            r10 = r9[5];
            if (!(r10 === r12)) { block = 351; continue; }
            r10 = r9[6];
            if (!(r10 === r34)) { block = 351; continue; }
            r10 = r9[7];
            if (!(r10 === r33)) { block = 351; continue; }
            r10 = r9[8];
            if (!(r10 === r28)) { block = 351; continue; }
            r22 = r9[9];
            r13 = r9[10];
            r26 = r9[11];
            r25 = r9[12];
            r17 = r9[13];
            r16 = r9[14];
            r15 = r9[15];
            r11 = r9[16];
            r10 = r9[17];
            block = 913; continue;
          case 351:
            r14 = r8[8];
            r14 = r14[r35];
            r27 = Reflect.apply(r28, r5, [r14]);
            r18 = r9[18];
            r14 = r33.length;
            if (!(r18 === r14)) { block = 391; continue; }
            r14 = r9[19];
            if (!(r14 === r28)) { block = 391; continue; }
            r20 = r9[20];
            block = 445; continue;
          case 391:
            r18 = {count: null};
            r14 = r33.length;
            r18.count = r14;
            r14 = "chat.process.steps";
            r14 = Reflect.apply(r28, r5, [r14, r18]);
            r18 = r33.length;
            r0 = 18;
            r9[r0] = r18;
            r0 = 19;
            r9[r0] = r28;
            r0 = 20;
            r9[r0] = r14;
            r20 = r14;
          case 445:
            r14 = r8[2];
            r18 = r14.View;
            r29 = r8[9];
            r31 = r29.root;
            r29 = r9[21];
            if (!(r29 === r37)) { block = 502; continue; }
            r29 = r9[22];
            if (!(r29 === r36)) { block = 502; continue; }
            r29 = r9[23];
            if (!(r29 === r34)) { block = 502; continue; }
            r29 = r9[24];
            if (!(r29 === r33)) { block = 502; continue; }
            r30 = r9[25];
            block = 590; continue;
          case 502:
            r29 = r8[6];
            r38 = r29.jsx;
            r29 = r8[4];
            r32 = r29.default;
            r29 = {api: null, sessionId: null, steps: null, address: null, followLatest: true};
            r29.api = r36;
            r29.sessionId = r34;
            r29.steps = r33;
            r29.address = r37;
            r29 = Reflect.apply(r38, r5, [r32, r29]);
            r0 = 21;
            r9[r0] = r37;
            r0 = 22;
            r9[r0] = r36;
            r0 = 23;
            r9[r0] = r34;
            r0 = 24;
            r9[r0] = r33;
            r0 = 25;
            r9[r0] = r29;
            r30 = r29;
          case 590:
            r29 = r9[26];
            if (!(r29 === r12)) { block = 620; continue; }
            r29 = r9[27];
            if (!(r29 === r34)) { block = 620; continue; }
            r29 = r9[28];
            if (!(r29 === r30)) { block = 620; continue; }
            r32 = r9[29];
            block = 697; continue;
          case 620:
            r29 = r8[6];
            r39 = r29.jsx;
            r29 = r8[3];
            r38 = r29.default;
            r29 = {open: null, sessionId: null, children: null};
            r29.open = r12;
            r29.sessionId = r34;
            r29.children = r30;
            r29 = Reflect.apply(r39, r5, [r38, r29]);
            r0 = 26;
            r9[r0] = r12;
            r0 = 27;
            r9[r0] = r34;
            r0 = 28;
            r9[r0] = r30;
            r0 = 29;
            r9[r0] = r29;
            r32 = r29;
          case 697:
            r14 = r14.Pressable;
            r29 = r9[30];
            if (!(r29 === r12)) { block = 716; continue; }
            r29 = r9[31];
            block = 743; continue;
          case 716:
            r30 = {expanded: null};
            r30.expanded = r12;
            r0 = 30;
            r9[r0] = r12;
            r0 = 31;
            r9[r0] = r30;
            r29 = r30;
          case 743:
            r38 = "chat.a11y.rowCollapsed";
            if (!r12) { block = 754; continue; }
            r38 = "chat.a11y.rowExpanded";
          case 754:
            r30 = {label: null};
            r30.label = r27;
            r30 = Reflect.apply(r28, r5, [r38, r30]);
            r0 = 2;
            r9[r0] = r37;
            r0 = 3;
            r9[r0] = r36;
            r0 = 4;
            r9[r0] = r35;
            r0 = 5;
            r9[r0] = r12;
            r0 = 6;
            r9[r0] = r34;
            r0 = 7;
            r9[r0] = r33;
            r0 = 8;
            r9[r0] = r28;
            r0 = 9;
            r9[r0] = r14;
            r0 = 10;
            r9[r0] = r18;
            r0 = 11;
            r9[r0] = r20;
            r0 = 12;
            r9[r0] = r27;
            r0 = 13;
            r28 = "button";
            r9[r0] = r28;
            r0 = 14;
            r9[r0] = r29;
            r0 = 15;
            r9[r0] = r30;
            r0 = 16;
            r9[r0] = r31;
            r0 = 17;
            r9[r0] = r32;
            r10 = r32;
            r11 = r31;
            r15 = r30;
            r16 = r29;
            r17 = r28;
            r25 = r27;
            r26 = r20;
            r13 = r18;
            r22 = r14;
          case 913:
            r14 = r9[32];
            if (!(r14 === r19)) { block = 940; continue; }
            r18 = r9[33];
            r14 = r24.textSecondary;
            if (!(r18 === r14)) { block = 940; continue; }
            r14 = r9[34];
            block = 1047; continue;
          case 940:
            r28 = r8[6];
            r27 = r28.jsx;
            r18 = r8[2];
            r20 = r18.View;
            r18 = {style: null, children: null};
            r29 = r8[9];
            r29 = r29.leading;
            r18.style = r29;
            r29 = r28.jsx;
            r28 = {size: 14, color: null};
            r30 = r24.textSecondary;
            r28.color = r30;
            r28 = Reflect.apply(r29, r5, [r19, r28]);
            r18.children = r28;
            r18 = Reflect.apply(r27, r5, [r20, r18]);
            r0 = 32;
            r9[r0] = r19;
            r19 = r24.textSecondary;
            r0 = 33;
            r9[r0] = r19;
            r0 = 34;
            r9[r0] = r18;
            r14 = r18;
          case 1047:
            r19 = r9[35];
            r18 = r24.textSecondary;
            if (!(r19 === r18)) { block = 1066; continue; }
            r19 = r9[36];
            block = 1124; continue;
          case 1066:
            r18 = r8[9];
            r20 = r18.title;
            r18 = [];
            r18[0] = r20;
            r20 = {color: null};
            r27 = r24.textSecondary;
            r20.color = r27;
            r18[1] = r20;
            r20 = r24.textSecondary;
            r0 = 35;
            r9[r0] = r20;
            r0 = 36;
            r9[r0] = r18;
            r19 = r18;
          case 1124:
            r18 = r9[37];
            if (!(r18 === r25)) { block = 1146; continue; }
            r18 = r9[38];
            if (!(r18 === r19)) { block = 1146; continue; }
            r20 = r9[39];
            block = 1212; continue;
          case 1146:
            r18 = r8[6];
            r28 = r18.jsx;
            r18 = r8[5];
            r27 = r18.default;
            r18 = {style: null, numberOfLines: 1, children: null};
            r18.style = r19;
            r18.children = r25;
            r18 = Reflect.apply(r28, r5, [r27, r18]);
            r0 = 37;
            r9[r0] = r25;
            r0 = 38;
            r9[r0] = r19;
            r0 = 39;
            r9[r0] = r18;
            r20 = r18;
          case 1212:
            r19 = r9[40];
            r18 = r24.textMuted;
            if (!(r19 === r18)) { block = 1231; continue; }
            r25 = r9[41];
            block = 1290; continue;
          case 1231:
            r18 = r8[9];
            r19 = r18.countText;
            r18 = [];
            r18[0] = r19;
            r19 = {color: null};
            r27 = r24.textMuted;
            r19.color = r27;
            r18[1] = r19;
            r19 = r24.textMuted;
            r0 = 40;
            r9[r0] = r19;
            r0 = 41;
            r9[r0] = r18;
            r25 = r18;
          case 1290:
            r18 = r9[42];
            if (!(r18 === r26)) { block = 1312; continue; }
            r18 = r9[43];
            if (!(r18 === r25)) { block = 1312; continue; }
            r19 = r9[44];
            block = 1421; continue;
          case 1312:
            r29 = r8[6];
            r28 = r29.jsx;
            r18 = r8[2];
            r27 = r18.View;
            r18 = {style: null, children: null};
            r30 = r8[9];
            r30 = r30.count;
            r18.style = r30;
            r31 = r29.jsx;
            r29 = r8[5];
            r30 = r29.default;
            r29 = {style: null, numberOfLines: 1, children: null};
            r29.style = r25;
            r29.children = r26;
            r29 = Reflect.apply(r31, r5, [r30, r29]);
            r18.children = r29;
            r18 = Reflect.apply(r28, r5, [r27, r18]);
            r0 = 42;
            r9[r0] = r26;
            r0 = 43;
            r9[r0] = r25;
            r0 = 44;
            r9[r0] = r18;
            r19 = r18;
          case 1421:
            r3 = 90;
            if (!r12) { block = 1433; continue; }
            r3 = -90;
          case 1433:
            r18 = r9[45];
            r12 = r24.textSecondary;
            if (!(r18 === r12)) { block = 1452; continue; }
            r12 = r9[46];
            block = 1523; continue;
          case 1452:
            r18 = r8[6];
            r26 = r18.jsx;
            r18 = r7[7];
            r18 = Reflect.apply(r23, r5, [r18]);
            r25 = r18.IconChevronRightOutline14;
            r18 = {size: 14, color: null};
            r27 = r24.textSecondary;
            r18.color = r27;
            r18 = Reflect.apply(r26, r5, [r25, r18]);
            r24 = r24.textSecondary;
            r0 = 45;
            r9[r0] = r24;
            r0 = 46;
            r9[r0] = r18;
            r12 = r18;
          case 1523:
            r18 = r9[47];
            if (!(r18 === r3)) { block = 1545; continue; }
            r18 = r9[48];
            if (!(r18 === r12)) { block = 1545; continue; }
            r18 = r9[49];
            block = 1631; continue;
          case 1545:
            r24 = r8[6];
            r24 = r24.jsx;
            r7 = r7[12];
            r7 = Reflect.apply(r23, r5, [r7]);
            r23 = r7.SpringRotate;
            r7 = {degrees: null, style: null, children: null};
            r7.degrees = r3;
            r25 = r8[9];
            r25 = r25.chevron;
            r7.style = r25;
            r7.children = r12;
            r7 = Reflect.apply(r24, r5, [r23, r7]);
            r0 = 47;
            r9[r0] = r3;
            r0 = 48;
            r9[r0] = r12;
            r0 = 49;
            r9[r0] = r7;
            r18 = r7;
          case 1631:
            r7 = r9[50];
            if (!(r7 === r22)) { block = 1712; continue; }
            r7 = r9[51];
            if (!(r7 === r21)) { block = 1712; continue; }
            r7 = r9[52];
            if (!(r7 === r20)) { block = 1712; continue; }
            r7 = r9[53];
            if (!(r7 === r19)) { block = 1712; continue; }
            r7 = r9[54];
            if (!(r7 === r18)) { block = 1712; continue; }
            r7 = r9[55];
            if (!(r7 === r17)) { block = 1712; continue; }
            r7 = r9[56];
            if (!(r7 === r16)) { block = 1712; continue; }
            r7 = r9[57];
            if (!(r7 === r15)) { block = 1712; continue; }
            r7 = r9[58];
            if (!(r7 === r14)) { block = 1712; continue; }
            r12 = r9[59];
            block = 1863; continue;
          case 1712:
            r7 = r8[6];
            r23 = r7.jsxs;
            r7 = {accessibilityRole: null, accessibilityState: null, accessibilityLabel: null, onPress: null, style: null, children: null};
            r7.accessibilityRole = r17;
            r7.accessibilityState = r16;
            r7.accessibilityLabel = r15;
            r7.onPress = r21;
            r24 = r8[9];
            r24 = r24.row;
            r7.style = r24;
            r24 = [];
            r24[0] = r14;
            r24[1] = r20;
            r24[2] = r19;
            if (r34?.startsWith('codex-')) r24[3] = r18;
            r7.children = r24;
            r7 = Reflect.apply(r23, r5, [r22, r7]);
            r0 = 50;
            r9[r0] = r22;
            r0 = 51;
            r9[r0] = r21;
            r0 = 52;
            r9[r0] = r20;
            r0 = 53;
            r9[r0] = r19;
            r0 = 54;
            r9[r0] = r18;
            r0 = 55;
            r9[r0] = r17;
            r0 = 56;
            r9[r0] = r16;
            r0 = 57;
            r9[r0] = r15;
            r0 = 58;
            r9[r0] = r14;
            r0 = 59;
            r9[r0] = r7;
            r12 = r7;
          case 1863:
            r7 = r9[60];
            if (!(r7 === r13)) { block = 1901; continue; }
            r7 = r9[61];
            if (!(r7 === r12)) { block = 1901; continue; }
            r7 = r9[62];
            if (!(r7 === r11)) { block = 1901; continue; }
            r7 = r9[63];
            if (!(r7 === r10)) { block = 1901; continue; }
            r7 = r9[64];
            block = 1980; continue;
          case 1901:
            r8 = r8[6];
            r14 = r8.jsxs;
            r8 = {style: null, children: null};
            r8.style = r11;
            r15 = [];
            r15[0] = r10;
            r15[1] = r12;
            r8.children = r15;
            r8 = Reflect.apply(r14, r5, [r13, r8]);
            r0 = 60;
            r9[r0] = r13;
            r0 = 61;
            r9[r0] = r12;
            r0 = 62;
            r9[r0] = r11;
            r0 = 63;
            r9[r0] = r10;
            r0 = 64;
            r9[r0] = r8;
            r7 = r8;
          case 1980:
            return r7;
        }
      }
    }, env);
  }

  return make2695(void 0);
};
