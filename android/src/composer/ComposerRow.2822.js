// Metro 2822 · ComposerRow
module.exports = function(H) {
  // F2823
  function make2823(env) {
    return H.capture(function module2822(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18433(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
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
      const value14 = dependencies[0];
      const imported10 = metroRequire(value14);
      const get_default5 = imported10.default;
      const value15 = dependencies[6];
      const imported11 = metroRequire(value15);
      const value16 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[6] = value16;
      const value17 = dependencies[7];
      const imported12 = metroRequire(value17);
      scope[7] = imported12;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value18 = {row: null, leading: null, inlineControls: null, addBtn: null, trailing: null, actionRow: null};
      const value19 = {flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12, paddingHorizontal: 8, paddingTop: 2, paddingBottom: 6};
      value18.row = value19;
      const value20 = {flexDirection: "row", alignItems: "center", gap: 8, flexShrink: 0};
      value18.leading = value20;
      const value21 = {flexDirection: "row", alignItems: "center", gap: 8, minWidth: 0};
      value18.inlineControls = value21;
      const value22 = {width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center"};
      value18.addBtn = value22;
      const value23 = {flexDirection: "row", alignItems: "center", gap: 4, flexShrink: 1};
      value18.trailing = value23;
      const value24 = {flexDirection: "row", alignItems: "center"};
      value18.actionRow = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value18]);
      scope[8] = value25;
      return void 0;
    }, env);
  }

  // F18433 · ComposerRow
  function make18433(env) {
    return H.capture(function ComposerRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r7 = arg1;
            r41 = r11[0];
            r40 = r11[1];
            r4 = r40[8];
            r2 = void 0;
            r4 = Reflect.apply(r41, r2, [r4]);
            r4 = r4.c;
            r0 = 70;
            r6 = Reflect.apply(r4, r2, [r0]);
            r22 = r7.plain;
            r5 = r7.sending;
            r12 = r7.running;
            r45 = r7.onPressAdd;
            r47 = r7.addRef;
            r46 = r7.onAddLayout;
            r9 = r7.inlineControls;
            r4 = r7.menuVisible;
            r38 = r7.isTablet;
            r33 = r7.showPermissionSeat;
            r24 = r7.onModelChipWidth;
            r10 = r7.windowWidth;
            r39 = r7.currentPermission;
            r36 = r7.permissionOpen;
            r35 = r7.permissionPending;
            r37 = r7.onTogglePermission;
            r8 = r7.planMode;
            r34 = r7.onExitPlanMode;
            r26 = r7.modelLabel;
            r30 = r7.modelBadge;
            r29 = r7.modelBadgeTone;
            r27 = r7.modelEffortLabel;
            r28 = r7.modelEffortColor;
            r25 = r7.modelOpen;
            r23 = r7.onOpenModel;
            r18 = r7.hasDraft;
            r20 = r7.canSend;
            r19 = r7.directSendWhileRunning;
            r21 = r7.busySendOpen;
            r16 = r7.onSendNow;
            r13 = r7.queueSend;
            r15 = r7.onStop;
            r17 = r7.onDismissKeyboard;
            r14 = r7.onToggleBusyMenu;
            r7 = null;
            r31 = r40[9];
            r31 = Reflect.apply(r41, r2, [r31]);
            r31 = r31.useT;
            r42 = Reflect.apply(r31, r2, []);
            r31 = r40[10];
            r31 = Reflect.apply(r41, r2, [r31]);
            r31 = r31.useTheme;
            r31 = Reflect.apply(r31, r2, []);
            r31 = r31.colors;
            r43 = r6[0];
            r32 = r31.innerBlockBg;
            if (!(r43 === r32)) { block = 304; continue; }
            r44 = r6[1];
            block = 364; continue;
          case 304:
            r32 = r11[8];
            r43 = r32.addBtn;
            r32 = [];
            r32[0] = r43;
            r43 = {backgroundColor: null};
            r48 = r31.innerBlockBg;
            r43.backgroundColor = r48;
            r32[1] = r43;
            r43 = r31.innerBlockBg;
            r0 = 0;
            r6[r0] = r43;
            r0 = 1;
            r6[r0] = r32;
            r44 = r32;
          case 364:
            r32 = r6[2];
            if (!(r32 === r42)) { block = 378; continue; }
            r43 = r6[3];
            block = 404; continue;
          case 378:
            r32 = "chat.composer.commands";
            r32 = Reflect.apply(r42, r2, [r32]);
            r0 = 2;
            r6[r0] = r42;
            r0 = 3;
            r6[r0] = r32;
            r43 = r32;
          case 404:
            r32 = r6[4];
            if (!(r32 === r4)) { block = 418; continue; }
            r42 = r6[5];
            block = 445; continue;
          case 418:
            r32 = {expanded: null};
            r32.expanded = r4;
            r0 = 4;
            r6[r0] = r4;
            r0 = 5;
            r6[r0] = r32;
            r42 = r32;
          case 445:
            r1 = 0;
            if (!r4) { block = 453; continue; }
            r1 = 45;
          case 453:
            r32 = r6[6];
            r4 = r31.text;
            if (!(r32 === r4)) { block = 472; continue; }
            r32 = r6[7];
            block = 543; continue;
          case 472:
            r4 = r11[7];
            r49 = r4.jsx;
            r4 = r40[11];
            r4 = Reflect.apply(r41, r2, [r4]);
            r48 = r4.IconPlusOutline16;
            r4 = {size: 14, color: null};
            r50 = r31.text;
            r4.color = r50;
            r4 = Reflect.apply(r49, r2, [r48, r4]);
            r31 = r31.text;
            r0 = 6;
            r6[r0] = r31;
            r0 = 7;
            r6[r0] = r4;
            r32 = r4;
          case 543:
            r4 = r6[8];
            if (!(r4 === r1)) { block = 565; continue; }
            r4 = r6[9];
            if (!(r4 === r32)) { block = 565; continue; }
            r31 = r6[10];
            block = 633; continue;
          case 565:
            r4 = r11[7];
            r49 = r4.jsx;
            r4 = r40[12];
            r4 = Reflect.apply(r41, r2, [r4]);
            r48 = r4.SpringRotate;
            r4 = {degrees: null, children: null};
            r4.degrees = r1;
            r4.children = r32;
            r4 = Reflect.apply(r49, r2, [r48, r4]);
            r0 = 8;
            r6[r0] = r1;
            r0 = 9;
            r6[r0] = r32;
            r0 = 10;
            r6[r0] = r4;
            r31 = r4;
          case 633:
            r4 = r6[11];
            if (!(r4 === r47)) { block = 695; continue; }
            r4 = r6[12];
            if (!(r4 === r46)) { block = 695; continue; }
            r4 = r6[13];
            if (!(r4 === r45)) { block = 695; continue; }
            r4 = r6[14];
            if (!(r4 === r44)) { block = 695; continue; }
            r4 = r6[15];
            if (!(r4 === r43)) { block = 695; continue; }
            r4 = r6[16];
            if (!(r4 === r42)) { block = 695; continue; }
            r4 = r6[17];
            if (!(r4 === r31)) { block = 695; continue; }
            r32 = r6[18];
            block = 816; continue;
          case 695:
            r4 = r11[7];
            r49 = r4.jsx;
            r4 = r11[2];
            r48 = r4.default;
            r4 = {ref: null, onLayout: null, style: null, onPress: null, accessibilityLabel: null, accessibilityState: null, children: null};
            r4.ref = r47;
            r4.onLayout = r46;
            r4.style = r44;
            r4.onPress = r45;
            r4.accessibilityLabel = r43;
            r4.accessibilityState = r42;
            r4.children = r31;
            r4 = Reflect.apply(r49, r2, [r48, r4]);
            r0 = 11;
            r6[r0] = r47;
            r0 = 12;
            r6[r0] = r46;
            r0 = 13;
            r6[r0] = r45;
            r0 = 14;
            r6[r0] = r44;
            r0 = 15;
            r6[r0] = r43;
            r0 = 16;
            r6[r0] = r42;
            r0 = 17;
            r6[r0] = r31;
            r0 = 18;
            r6[r0] = r4;
            r32 = r4;
          case 816:
            r4 = r6[19];
            if (!(r4 === r9)) { block = 830; continue; }
            r31 = r6[20];
            block = 900; continue;
          case 830:
            r4 = null;
            if (!r9) { block = 883; continue; }
            r42 = r11[7];
            r44 = r42.jsx;
            r42 = r11[3];
            r43 = r42.View;
            r42 = {style: null, children: null};
            r45 = r11[8];
            r45 = r45.inlineControls;
            r42.style = r45;
            r42.children = r9;
            r4 = Reflect.apply(r44, r2, [r43, r42]);
          case 883:
            r0 = 19;
            r6[r0] = r9;
            r0 = 20;
            r6[r0] = r4;
            r31 = r4;
          case 900:
            r4 = r6[21];
            if (!(r4 === r39)) { block = 965; continue; }
            r4 = r6[22];
            if (!(r4 === r38)) { block = 965; continue; }
            r4 = r6[23];
            if (!(r4 === r37)) { block = 965; continue; }
            r4 = r6[24];
            if (!(r4 === r36)) { block = 965; continue; }
            r4 = r6[25];
            if (!(r4 === r35)) { block = 965; continue; }
            r4 = r6[26];
            if (!(r4 === r22)) { block = 965; continue; }
            r4 = r6[27];
            if (!(r4 === r33)) { block = 965; continue; }
            r9 = r6[28];
            block = 1102; continue;
          case 965:
            r4 = null;
            if (!r33) { block = 1043; continue; }
            r4 = null;
            if (!r39) { block = 1043; continue; }
            r4 = null;
            if (r22) { block = 1043; continue; }
            r42 = r11[7];
            r42 = r42.jsx;
            r40 = r40[13];
            r40 = Reflect.apply(r41, r2, [r40]);
            r41 = r40.PermissionTrigger;
            r40 = {option: null, open: null, pending: null, compact: null, onToggle: null};
            r40.option = r39;
            r40.open = r36;
            r40.pending = r35;
            r3 = !r38;
            r40.compact = r3;
            r40.onToggle = r37;
            r4 = Reflect.apply(r42, r2, [r41, r40]);
          case 1043:
            r0 = 21;
            r6[r0] = r39;
            r0 = 22;
            r6[r0] = r38;
            r0 = 23;
            r6[r0] = r37;
            r0 = 24;
            r6[r0] = r36;
            r0 = 25;
            r6[r0] = r35;
            r0 = 26;
            r6[r0] = r22;
            r0 = 27;
            r6[r0] = r33;
            r0 = 28;
            r6[r0] = r4;
            r9 = r4;
          case 1102:
            r4 = r6[29];
            if (!(r4 === r34)) { block = 1132; continue; }
            r4 = r6[30];
            if (!(r4 === r8)) { block = 1132; continue; }
            r4 = r6[31];
            if (!(r4 === r12)) { block = 1132; continue; }
            r33 = r6[32];
            block = 1214; continue;
          case 1132:
            r4 = null;
            if (!r34) { block = 1183; continue; }
            r35 = r11[7];
            r37 = r35.jsx;
            r35 = r11[4];
            r36 = r35.default;
            r35 = {planMode: null, onExitPlanMode: null, locked: null};
            r35.planMode = r8;
            r35.onExitPlanMode = r34;
            r35.locked = r12;
            r4 = Reflect.apply(r37, r2, [r36, r35]);
          case 1183:
            r0 = 29;
            r6[r0] = r34;
            r0 = 30;
            r6[r0] = r8;
            r0 = 31;
            r6[r0] = r12;
            r0 = 32;
            r6[r0] = r4;
            r33 = r4;
          case 1214:
            r4 = r6[33];
            if (!(r4 === r33)) { block = 1252; continue; }
            r4 = r6[34];
            if (!(r4 === r32)) { block = 1252; continue; }
            r4 = r6[35];
            if (!(r4 === r31)) { block = 1252; continue; }
            r4 = r6[36];
            if (!(r4 === r9)) { block = 1252; continue; }
            r8 = r6[37];
            block = 1358; continue;
          case 1252:
            r4 = r11[7];
            r35 = r4.jsxs;
            r4 = r11[3];
            r34 = r4.View;
            r4 = {style: null, children: null};
            r36 = r11[8];
            r36 = r36.leading;
            r4.style = r36;
            r36 = [];
            r36[0] = r32;
            r36[1] = r31;
            r36[2] = r9;
            r36[3] = r33;
            r4.children = r36;
            r4 = Reflect.apply(r35, r2, [r34, r4]);
            r0 = 33;
            r6[r0] = r33;
            r0 = 34;
            r6[r0] = r32;
            r0 = 35;
            r6[r0] = r31;
            r0 = 36;
            r6[r0] = r9;
            r0 = 37;
            r6[r0] = r4;
            r8 = r4;
          case 1358:
            r4 = r6[38];
            if (!(r4 === r30)) { block = 1447; continue; }
            r4 = r6[39];
            if (!(r4 === r29)) { block = 1447; continue; }
            r4 = r6[40];
            if (!(r4 === r28)) { block = 1447; continue; }
            r4 = r6[41];
            if (!(r4 === r27)) { block = 1447; continue; }
            r4 = r6[42];
            if (!(r4 === r26)) { block = 1447; continue; }
            r4 = r6[43];
            if (!(r4 === r25)) { block = 1447; continue; }
            r4 = r6[44];
            if (!(r4 === r24)) { block = 1447; continue; }
            r4 = r6[45];
            if (!(r4 === r23)) { block = 1447; continue; }
            r4 = r6[46];
            if (!(r4 === r22)) { block = 1447; continue; }
            r4 = r6[47];
            if (!(r4 === r10)) { block = 1447; continue; }
            r9 = r6[48];
            block = 1602; continue;
          case 1447:
            r4 = null;
            if (r22) { block = 1522; continue; }
            r31 = r11[7];
            r33 = r31.jsx;
            r31 = r11[5];
            r32 = r31.default;
            r31 = {label: null, badge: null, badgeTone: null, effortLabel: null, effortColor: null, open: null, onOpen: null, onChipWidth: null, windowWidth: null};
            r31.label = r26;
            r31.badge = r30;
            r31.badgeTone = r29;
            r31.effortLabel = r27;
            r31.effortColor = r28;
            r31.open = r25;
            r31.onOpen = r23;
            r31.onChipWidth = r24;
            r31.windowWidth = r10;
            r4 = Reflect.apply(r33, r2, [r32, r31]);
          case 1522:
            r0 = 38;
            r6[r0] = r30;
            r0 = 39;
            r6[r0] = r29;
            r0 = 40;
            r6[r0] = r28;
            r0 = 41;
            r6[r0] = r27;
            r0 = 42;
            r6[r0] = r26;
            r0 = 43;
            r6[r0] = r25;
            r0 = 44;
            r6[r0] = r24;
            r0 = 45;
            r6[r0] = r23;
            r0 = 46;
            r6[r0] = r22;
            r0 = 47;
            r6[r0] = r10;
            r0 = 48;
            r6[r0] = r4;
            r9 = r4;
          case 1602:
            r4 = r6[49];
            if (!(r4 === r21)) { block = 1699; continue; }
            r4 = r6[50];
            if (!(r4 === r20)) { block = 1699; continue; }
            r4 = r6[51];
            if (!(r4 === r19)) { block = 1699; continue; }
            r4 = r6[52];
            if (!(r4 === r18)) { block = 1699; continue; }
            r4 = r6[53];
            if (!(r4 === r17)) { block = 1699; continue; }
            r4 = r6[54];
            if (!(r4 === r16)) { block = 1699; continue; }
            r4 = r6[55];
            if (!(r4 === r15)) { block = 1699; continue; }
            r4 = r6[56];
            if (!(r4 === r14)) { block = 1699; continue; }
            r4 = r6[57];
            if (!(r4 === r13)) { block = 1699; continue; }
            r4 = r6[58];
            if (!(r4 === r12)) { block = 1699; continue; }
            r4 = r6[59];
            if (!(r4 === r5)) { block = 1699; continue; }
            r10 = r6[60];
            block = 1864; continue;
          case 1699:
            r4 = r11[7];
            r23 = r4.jsx;
            r4 = r11[6];
            r22 = r4.default;
            r4 = {running: null, sending: null, hasDraft: null, canSend: null, directSendWhileRunning: null, menuOpen: null, onSendNow: null, queueSend: null, onStop: null, onDismissKeyboard: null, onToggleMenu: null};
            r4.running = r12;
            r4.sending = r5;
            r4.hasDraft = r18;
            r4.canSend = r20;
            r4.directSendWhileRunning = r19;
            r4.menuOpen = r21;
            r4.onSendNow = r16;
            r4.queueSend = r13;
            r4.onStop = r15;
            r4.onDismissKeyboard = r17;
            r4.onToggleMenu = r14;
            r4 = Reflect.apply(r23, r2, [r22, r4]);
            r0 = 49;
            r6[r0] = r21;
            r0 = 50;
            r6[r0] = r20;
            r0 = 51;
            r6[r0] = r19;
            r0 = 52;
            r6[r0] = r18;
            r0 = 53;
            r6[r0] = r17;
            r0 = 54;
            r6[r0] = r16;
            r0 = 55;
            r6[r0] = r15;
            r0 = 56;
            r6[r0] = r14;
            r0 = 57;
            r6[r0] = r13;
            r0 = 58;
            r6[r0] = r12;
            r0 = 59;
            r6[r0] = r5;
            r0 = 60;
            r6[r0] = r4;
            r10 = r4;
          case 1864:
            r4 = r6[61];
            if (!(r4 === r10)) { block = 1886; continue; }
            r4 = r6[62];
            if (!(r4 === r7)) { block = 1886; continue; }
            r5 = r6[63];
            block = 1970; continue;
          case 1886:
            r4 = r11[7];
            r13 = r4.jsxs;
            r4 = r11[3];
            r12 = r4.View;
            r4 = {style: null, children: null};
            r14 = r11[8];
            r14 = r14.actionRow;
            r4.style = r14;
            r14 = [];
            r14[0] = r7;
            r14[1] = r10;
            r4.children = r14;
            r4 = Reflect.apply(r13, r2, [r12, r4]);
            r0 = 61;
            r6[r0] = r10;
            r0 = 62;
            r6[r0] = r7;
            r0 = 63;
            r6[r0] = r4;
            r5 = r4;
          case 1970:
            r4 = r6[64];
            if (!(r4 === r9)) { block = 1992; continue; }
            r4 = r6[65];
            if (!(r4 === r5)) { block = 1992; continue; }
            r7 = r6[66];
            block = 2076; continue;
          case 1992:
            r4 = r11[7];
            r12 = r4.jsxs;
            r4 = r11[3];
            r10 = r4.View;
            r4 = {style: null, children: null};
            r13 = r11[8];
            r13 = r13.trailing;
            r4.style = r13;
            r13 = [];
            r13[0] = r9;
            r13[1] = r5;
            r4.children = r13;
            r4 = Reflect.apply(r12, r2, [r10, r4]);
            r0 = 64;
            r6[r0] = r9;
            r0 = 65;
            r6[r0] = r5;
            r0 = 66;
            r6[r0] = r4;
            r7 = r4;
          case 2076:
            r4 = r6[67];
            if (!(r4 === r8)) { block = 2098; continue; }
            r4 = r6[68];
            if (!(r4 === r7)) { block = 2098; continue; }
            r4 = r6[69];
            block = 2181; continue;
          case 2098:
            r5 = r11[7];
            r10 = r5.jsxs;
            r5 = r11[3];
            r9 = r5.View;
            r5 = {style: null, children: null};
            r11 = r11[8];
            r11 = r11.row;
            r5.style = r11;
            r11 = [];
            r11[0] = r8;
            r11[1] = r7;
            r5.children = r11;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 67;
            r6[r0] = r8;
            r0 = 68;
            r6[r0] = r7;
            r0 = 69;
            r6[r0] = r5;
            r4 = r5;
          case 2181:
            return r4;
        }
      }
    }, env);
  }

  return make2823(void 0);
};
