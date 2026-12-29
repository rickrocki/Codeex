// Metro 2370 · DrawerSessionRow
module.exports = function(H) {
  // F2371
  function make2371(env) {
    return H.capture(function module2370(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerSessionRow = make16417(scope);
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
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      scope[5] = imported8;
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      scope[8] = get_default4;
      const fn_DrawerSessionRowInner = make16418(scope);
      const value13 = Reflect.apply(get_memo, get_default4, [fn_DrawerSessionRowInner]);
      scope[6] = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {rowClip: null, attentionRow: null, attentionCopy: null, attentionTitleRow: null, attentionTitle: null, attentionMeta: null, attentionTime: null};
      const value15 = {borderRadius: 8, overflow: "hidden"};
      value14.rowClip = value15;
      const value16 = {flexDirection: "row", alignItems: "center", minHeight: 38, borderRadius: 8, paddingHorizontal: 8};
      value14.attentionRow = value16;
      const value17 = {flex: 1, minWidth: 0, marginLeft: 4};
      value14.attentionCopy = value17;
      const value18 = {flexDirection: "row", alignItems: "center", gap: 4};
      value14.attentionTitleRow = value18;
      const value19 = {flexShrink: 1, fontSize: 13, lineHeight: 18};
      value14.attentionTitle = value19;
      const value20 = {fontSize: 11, lineHeight: 15};
      value14.attentionMeta = value20;
      const value21 = {marginLeft: 6, fontSize: 11, lineHeight: 16};
      value14.attentionTime = value21;
      const value22 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[7] = value22;
      return void 0;
    }, env);
  }

  // F16417 · DrawerSessionRow
  function make16417(env) {
    return H.capture(function DrawerSessionRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r5 = arg1;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[6];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r6 = r3[5];
        r7 = r6.jsx;
        r6 = r3[6];
        r3 = {};
        r10 = r3;
        r9 = r5;
        r8 = H.spread(r10, r9);
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F16418 · DrawerSessionRowInner
  function make16418(env) {
    return H.capture(function DrawerSessionRowInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r25 = H.scope(env);
            r3 = arg1;
            r32 = r11[0];
            r31 = r11[1];
            r4 = r31[6];
            r1 = void 0;
            r4 = Reflect.apply(r32, r1, [r4]);
            r4 = r4.c;
            r0 = 80;
            r5 = Reflect.apply(r4, r1, [r0]);
            r9 = r3.session;
            r25[0] = r9;
            r33 = r3.subline;
            r22 = r3.accessibilityLabel;
            r10 = r3.palette;
            r25[1] = r10;
            r7 = r3.colors;
            r29 = H.pilot.codeexAppearance;
            r7 = Reflect.apply(r29, r1, [r7]);
            r29 = r3.deviceOnline;
            r27 = r3.listStale;
            r28 = r3.lastSyncedAt;
            r19 = H.pilot.codeexSelectedSession(r11[8], r3.selected, r9.sessionId, r3.deviceId);
            r24 = r3.onPress;
            r13 = r3.onOpenMenu;
            r25[2] = r13;
            r14 = void 0;
            r14 = void 0;
            r14 = void 0;
            r25[3] = r14;
            r12 = r3.onTogglePin;
            r25[4] = r12;
            r3 = globalThis;
            r4 = H.globalValue("Boolean");
            r6 = Reflect.apply(r4, r1, [r19]);
            r25[5] = r6;
            r4 = r31[7];
            r4 = Reflect.apply(r32, r1, [r4]);
            r8 = r4.useReportRowHeight;
            r4 = "digest";
            r8 = Reflect.apply(r8, r1, [r4]);
            r4 = r31[8];
            r4 = Reflect.apply(r32, r1, [r4]);
            r4 = r4.useT;
            r4 = Reflect.apply(r4, r1, []);
            r15 = r5[0];
            if (!(r15 === r9)) { block = 225; continue; }
            r15 = r5[1];
            if (!(r15 === r4)) { block = 225; continue; }
            r18 = r5[2];
            block = 301; continue;
          case 225:
            r15 = r31[9];
            r15 = Reflect.apply(r32, r1, [r15]);
            r16 = r15.sessionDisplayName;
            r15 = {newSession: null, untitled: null};
            r17 = "sessions.newSession";
            r17 = Reflect.apply(r4, r1, [r17]);
            r15.newSession = r17;
            r17 = "sessions.untitled";
            r17 = Reflect.apply(r4, r1, [r17]);
            r15.untitled = r17;
            r15 = Reflect.apply(r16, r1, [r9, r15]);
            r0 = 0;
            r5[r0] = r9;
            r0 = 1;
            r5[r0] = r4;
            r0 = 2;
            r5[r0] = r15;
            r18 = r15;
          case 301:
            r15 = r5[3];
            if (!(r15 === r4)) { block = 315; continue; }
            r26 = r5[4];
            block = 352; continue;
          case 315:
            r15 = r31[10];
            r15 = Reflect.apply(r32, r1, [r15]);
            r15 = r15.timeLabelRendererFor;
            r15 = Reflect.apply(r15, r1, [r4]);
            r0 = 3;
            r5[r0] = r4;
            r0 = 4;
            r5[r0] = r15;
            r26 = r15;
          case 352:
            r15 = r5[5];
            if (!(r15 === r29)) { block = 420; continue; }
            r15 = r5[6];
            if (!(r15 === r28)) { block = 420; continue; }
            r15 = r5[7];
            if (!(r15 === r27)) { block = 420; continue; }
            r16 = r5[8];
            r15 = r9.running;
            if (!(r16 === r15)) { block = 420; continue; }
            r16 = r5[9];
            r15 = r9.updatedAt;
            if (!(r16 === r15)) { block = 420; continue; }
            r15 = r5[10];
            if (!(r15 === r4)) { block = 420; continue; }
            r21 = r5[11];
            block = 561; continue;
          case 420:
            r15 = r31[11];
            r15 = Reflect.apply(r32, r1, [r15]);
            r17 = r15.stallTextFor;
            r16 = {running: null, deviceOnline: null, listStale: null, lastActivityAt: null, lastSyncedAt: null};
            r15 = r9.running;
            r16.running = r15;
            r16.deviceOnline = r29;
            r16.listStale = r27;
            r15 = r9.updatedAt;
            r16.lastActivityAt = r15;
            r16.lastSyncedAt = r28;
            r20 = H.globalValue("Date");
            r15 = r20.now;
            r15 = Reflect.apply(r15, r20, []);
            r15 = Reflect.apply(r17, r1, [r16, r15, r4]);
            r0 = 5;
            r5[r0] = r29;
            r0 = 6;
            r5[r0] = r28;
            r0 = 7;
            r5[r0] = r27;
            r16 = r9.running;
            r0 = 8;
            r5[r0] = r16;
            r16 = r9.updatedAt;
            r0 = 9;
            r5[r0] = r16;
            r0 = 10;
            r5[r0] = r4;
            r0 = 11;
            r5[r0] = r15;
            r21 = r15;
          case 561:
            r15 = r9.worktree;
            r20 = null;
            r2 = r15 == r20;
            r16 = void 0;
            if (r2) { block = 584; continue; }
            r16 = r15.branch;
          case 584:
            r15 = r5[12];
            if (!(r15 === r22)) { block = 614; continue; }
            r15 = r5[13];
            if (!(r15 === r21)) { block = 614; continue; }
            r15 = r5[14];
            if (!(r15 === r16)) { block = 614; continue; }
            r17 = r5[15];
            block = 677; continue;
          case 614:
            r30 = [];
            r30[0] = r22;
            r30[1] = r16;
            r30[2] = r21;
            r23 = r30.filter;
            r15 = H.globalValue("Boolean");
            r15 = Reflect.apply(r23, r30, [r15]);
            r0 = 12;
            r5[r0] = r22;
            r0 = 13;
            r5[r0] = r21;
            r0 = 14;
            r5[r0] = r16;
            r0 = 15;
            r5[r0] = r15;
            r17 = r15;
          case 677:
            r16 = r17.join;
            r15 = " · ";
            r22 = Reflect.apply(r16, r17, [r15]);
            r15 = H.globalValue("Boolean");
            r3 = r13;
            if (r3) { block = 706; continue; }
            r3 = r14;
          case 706:
            if (r3) { block = 712; continue; }
            r3 = r12;
          case 712:
            r3 = Reflect.apply(r15, r1, [r3]);
            r15 = r6;
            if (!r15) { block = 726; continue; }
            r15 = r3;
          case 726:
            r3 = r5[16];
            if (!(r3 === r15)) { block = 756; continue; }
            r3 = r5[17];
            if (!(r3 === r13)) { block = 756; continue; }
            r3 = r5[18];
            if (!(r3 === r4)) { block = 756; continue; }
            r23 = r5[19];
            block = 806; continue;
          case 756:
            r3 = void 0;
            if (!r15) { block = 775; continue; }
            r3 = void 0;
            if (!r13) { block = 775; continue; }
            r16 = "drawer.row.hint.menu";
            r3 = Reflect.apply(r4, r1, [r16]);
          case 775:
            r0 = 16;
            r5[r0] = r15;
            r0 = 17;
            r5[r0] = r13;
            r0 = 18;
            r5[r0] = r4;
            r0 = 19;
            r5[r0] = r3;
            r23 = r3;
          case 806:
            r3 = r5[20];
            if (!(r3 === r6)) { block = 834; continue; }
            r16 = r5[21];
            r3 = r10.hover;
            if (!(r16 === r3)) { block = 834; continue; }
            r17 = r5[22];
            block = 869; continue;
          case 834:
            r3 = make26949(r25);
            r0 = 20;
            r5[r0] = r6;
            r6 = r10.hover;
            r0 = 21;
            r5[r0] = r6;
            r0 = 22;
            r5[r0] = r3;
            r17 = r3;
          case 869:
            r6 = r5[23];
            r3 = r10.border;
            if (!(r6 === r3)) { block = 888; continue; }
            r16 = r5[24];
            block = 929; continue;
          case 888:
            r3 = {color: null, borderless: false};
            r6 = r10.border;
            r3.color = r6;
            r6 = r10.border;
            r0 = 23;
            r5[r0] = r6;
            r0 = 24;
            r5[r0] = r3;
            r16 = r3;
          case 929:
            r3 = r5[25];
            if (!(r3 === r19)) { block = 943; continue; }
            r6 = r5[26];
            block = 979; continue;
          case 943:
            r3 = void 0;
            if (r19 === r1) { block = 962; continue; }
            r21 = {selected: null};
            r21.selected = r19;
            r3 = r21;
          case 962:
            r0 = 25;
            r5[r0] = r19;
            r0 = 26;
            r5[r0] = r3;
            r6 = r3;
          case 979:
            r19 = r5[27];
            r3 = r9.completed;
            if (!(r19 === r3)) { block = 1070; continue; }
            r19 = r5[28];
            r3 = r9.lastTurnError;
            if (!(r19 === r3)) { block = 1070; continue; }
            r19 = r5[29];
            r3 = r9.pendingInteraction;
            if (!(r19 === r3)) { block = 1070; continue; }
            r19 = r5[30];
            r3 = r9.running;
            if (!(r19 === r3)) { block = 1070; continue; }
            r19 = r5[31];
            r3 = r9.scheduled;
            if (!(r19 === r3)) { block = 1070; continue; }
            r19 = r5[32];
            r3 = r7.textSecondary;
            if (!(r19 === r3)) { block = 1070; continue; }
            r21 = r5[33];
            block = 1254; continue;
          case 1070:
            r3 = r11[5];
            r30 = r3.jsx;
            r3 = r31[12];
            r3 = Reflect.apply(r32, r1, [r3]);
            r19 = r3.StatusSlot;
            r3 = {running: null, pendingInteraction: null, completed: null, lastTurnError: null, scheduled: null, ongoingColor: null};
            r34 = r9.running;
            r3.running = r34;
            r34 = r9.pendingInteraction;
            r3.pendingInteraction = r34;
            r34 = r9.completed;
            r3.completed = r34;
            r34 = r9.lastTurnError;
            r3.lastTurnError = r34;
            r34 = r9.scheduled;
            r3.scheduled = r34;
            r34 = r7.textSecondary;
            r3.ongoingColor = r34;
            r3 = Reflect.apply(r30, r1, [r19, r3]);
            r19 = r9.completed;
            r0 = 27;
            r5[r0] = r19;
            r19 = r9.lastTurnError;
            r0 = 28;
            r5[r0] = r19;
            r19 = r9.pendingInteraction;
            r0 = 29;
            r5[r0] = r19;
            r19 = r9.running;
            r0 = 30;
            r5[r0] = r19;
            r19 = r9.scheduled;
            r0 = 31;
            r5[r0] = r19;
            r19 = r7.textSecondary;
            r0 = 32;
            r5[r0] = r19;
            r0 = 33;
            r5[r0] = r3;
            r21 = r3;
          case 1254:
            r19 = r5[34];
            r3 = r7.text;
            if (!(r19 === r3)) { block = 1273; continue; }
            r19 = r5[35];
            block = 1346; continue;
          case 1273:
            r3 = r11[7];
            r30 = r3.attentionTitle;
            r3 = 15;
            r0 = H.pilot.codeexRowTitle;
            r30 = Reflect.apply(r0, r1, [r30, r3]);
            r3 = [];
            r3[0] = r30;
            r30 = {color: null};
            r34 = r7.text;
            r30.color = r34;
            r3[1] = r30;
            r30 = r7.text;
            r0 = 34;
            r5[r0] = r30;
            r0 = 35;
            r5[r0] = r3;
            r19 = r3;
          case 1346:
            r3 = r5[36];
            if (!(r3 === r19)) { block = 1368; continue; }
            r3 = r5[37];
            if (!(r3 === r18)) { block = 1368; continue; }
            r30 = r5[38];
            block = 1478; continue;
          case 1368:
            r36 = r11[5];
            r35 = r36.jsx;
            r3 = r11[2];
            r34 = r3.View;
            r3 = {style: null, children: null};
            r37 = r11[7];
            r37 = r37.attentionTitleRow;
            r3.style = r37;
            r38 = r36.jsx;
            r36 = r11[4];
            r37 = r36.default;
            r36 = {style: null, numberOfLines: 1, children: null};
            r36.style = r19;
            r36.children = r18;
            r36 = Reflect.apply(r38, r1, [r37, r36]);
            r3.children = r36;
            r3 = Reflect.apply(r35, r1, [r34, r3]);
            r0 = 36;
            r5[r0] = r19;
            r0 = 37;
            r5[r0] = r18;
            r0 = 38;
            r5[r0] = r3;
            r30 = r3;
          case 1478:
            r18 = r5[39];
            r3 = r7.textMuted;
            if (!(r18 === r3)) { block = 1497; continue; }
            r19 = r5[40];
            block = 1556; continue;
          case 1497:
            r3 = r11[7];
            r18 = r3.attentionMeta;
            r3 = [];
            r3[0] = r18;
            r18 = {color: null};
            r34 = r7.textMuted;
            r18.color = r34;
            r3[1] = r18;
            r18 = r7.textMuted;
            r0 = 39;
            r5[r0] = r18;
            r0 = 40;
            r5[r0] = r3;
            r19 = r3;
          case 1556:
            r3 = r5[41];
            if (!(r3 === r33)) { block = 1578; continue; }
            r3 = r5[42];
            if (!(r3 === r19)) { block = 1578; continue; }
            r18 = r5[43];
            block = 1644; continue;
          case 1578:
            r3 = r11[5];
            r35 = r3.jsx;
            r3 = r11[4];
            r34 = r3.default;
            r3 = {style: null, numberOfLines: 1, children: null};
            r3.style = r19;
            r3.children = r33;
            r3 = Reflect.apply(r35, r1, [r34, r3]);
            r0 = 41;
            r5[r0] = r33;
            r0 = 42;
            r5[r0] = r19;
            r0 = 43;
            r5[r0] = r3;
            r18 = r3;
          case 1644:
            r3 = r5[44];
            if (!(r3 === r30)) { block = 1666; continue; }
            r3 = r5[45];
            if (!(r3 === r18)) { block = 1666; continue; }
            r19 = r5[46];
            block = 1750; continue;
          case 1666:
            r3 = r11[5];
            r34 = r3.jsxs;
            r3 = r11[2];
            r33 = r3.View;
            r3 = {style: null, children: null};
            r35 = r11[7];
            r35 = r35.attentionCopy;
            r3.style = r35;
            r35 = [];
            r35[0] = r30;
            r35[1] = r18;
            r3.children = r35;
            r3 = Reflect.apply(r34, r1, [r33, r3]);
            r0 = 44;
            r5[r0] = r30;
            r0 = 45;
            r5[r0] = r18;
            r0 = 46;
            r5[r0] = r3;
            r19 = r3;
          case 1750:
            r3 = r5[47];
            if (!(r3 === r15)) { block = 1868; continue; }
            r3 = r5[48];
            if (!(r3 === r29)) { block = 1868; continue; }
            r3 = r5[49];
            if (!(r3 === r28)) { block = 1868; continue; }
            r3 = r5[50];
            if (!(r3 === r27)) { block = 1868; continue; }
            r3 = r5[51];
            if (!(r3 === r26)) { block = 1868; continue; }
            r18 = r5[52];
            r3 = r9.running;
            if (!(r18 === r3)) { block = 1868; continue; }
            r18 = r5[53];
            r3 = r9.updatedAt;
            if (!(r18 === r3)) { block = 1868; continue; }
            r18 = r5[54];
            r30 = r9.worktree;
            r2 = r30 == r20;
            r3 = void 0;
            if (r2) { block = 1842; continue; }
            r3 = r30.branch;
          case 1842:
            if (!(r18 === r3)) { block = 1868; continue; }
            r18 = r5[55];
            r3 = r7.textMuted;
            if (!(r18 === r3)) { block = 1868; continue; }
            r18 = r5[56];
            block = 2293; continue;
          case 1868:
            r30 = r11[5];
            if (r15) { block = 2133; continue; }
            r34 = r30.jsxs;
            r33 = r30.Fragment;
            r35 = r9.worktree;
            r2 = r35 == r20;
            r3 = void 0;
            if (r2) { block = 1909; continue; }
            r3 = r35.branch;
          case 1909:
            r36 = null;
            if (!r3) { block = 2013; continue; }
            r37 = r30.jsx;
            r3 = r11[2];
            r35 = r3.View;
            r3 = {style: null, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null};
            r38 = r31[13];
            r38 = Reflect.apply(r32, r1, [r38]);
            r38 = r38.styles;
            r38 = r38.branchIndicator;
            r3.style = r38;
            r40 = r30.jsx;
            r38 = r31[14];
            r38 = Reflect.apply(r32, r1, [r38]);
            r39 = r38.IconBranchOutline16;
            r38 = {size: 12, color: null};
            r41 = r7.textMuted;
            r38.color = r41;
            r38 = Reflect.apply(r40, r1, [r39, r38]);
            r3.children = r38;
            r36 = Reflect.apply(r37, r1, [r35, r3]);
          case 2013:
            r3 = {children: null};
            r35 = [];
            r35[0] = r36;
            r38 = r30.jsx;
            r36 = r31[11];
            r36 = Reflect.apply(r32, r1, [r36]);
            r37 = r36.SessionTrailingText;
            r36 = {running: null, deviceOnline: null, listStale: null, lastActivityAt: null, lastSyncedAt: null, renderTimeLabel: null, color: null, style: null};
            r39 = r9.running;
            r36.running = r39;
            r36.deviceOnline = r29;
            r36.listStale = r27;
            r39 = r9.updatedAt;
            r36.lastActivityAt = r39;
            r36.lastSyncedAt = r28;
            r36.renderTimeLabel = r26;
            r39 = r7.textMuted;
            r36.color = r39;
            r39 = r11[7];
            r39 = r39.attentionTime;
            r36.style = r39;
            r36 = Reflect.apply(r38, r1, [r37, r36]);
            r35[1] = r36;
            r3.children = r35;
            r3 = Reflect.apply(r34, r1, [r33, r3]);
            block = 2183; continue;
          case 2133:
            r34 = r30.jsx;
            r30 = r11[2];
            r33 = r30.View;
            r30 = {style: null};
            r35 = r31[13];
            r35 = Reflect.apply(r32, r1, [r35]);
            r35 = r35.styles;
            r35 = r35.actionsGap;
            r30.style = r35;
            r3 = Reflect.apply(r34, r1, [r33, r30]);
          case 2183:
            r0 = 47;
            r5[r0] = r15;
            r0 = 48;
            r5[r0] = r29;
            r0 = 49;
            r5[r0] = r28;
            r0 = 50;
            r5[r0] = r27;
            r0 = 51;
            r5[r0] = r26;
            r26 = r9.running;
            r0 = 52;
            r5[r0] = r26;
            r26 = r9.updatedAt;
            r0 = 53;
            r5[r0] = r26;
            r27 = r9.worktree;
            r2 = r27 == r20;
            r26 = void 0;
            if (r2) { block = 2264; continue; }
            r26 = r27.branch;
          case 2264:
            r0 = 54;
            r5[r0] = r26;
            r7 = r7.textMuted;
            r0 = 55;
            r5[r0] = r7;
            r0 = 56;
            r5[r0] = r3;
            r18 = r3;
          case 2293:
            r3 = r5[57];
            if (!(r3 === r24)) { block = 2374; continue; }
            r3 = r5[58];
            if (!(r3 === r23)) { block = 2374; continue; }
            r3 = r5[59];
            if (!(r3 === r22)) { block = 2374; continue; }
            r3 = r5[60];
            if (!(r3 === r21)) { block = 2374; continue; }
            r3 = r5[61];
            if (!(r3 === r19)) { block = 2374; continue; }
            r3 = r5[62];
            if (!(r3 === r18)) { block = 2374; continue; }
            r3 = r5[63];
            if (!(r3 === r17)) { block = 2374; continue; }
            r3 = r5[64];
            if (!(r3 === r16)) { block = 2374; continue; }
            r3 = r5[65];
            if (!(r3 === r6)) { block = 2374; continue; }
            r7 = r5[66];
            block = 2582; continue;
          case 2374:
            r3 = r11[5];
            r27 = r3.jsxs;
            r3 = r11[3];
            r26 = r3.default;
            r3 = {pressDuration: null, releaseDuration: null, style: null, onPress: null, android_ripple: null, unstable_pressDelay: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityHint: null, accessibilityState: null, children: null};
            r28 = r31[15];
            r28 = Reflect.apply(r32, r1, [r28]);
            r28 = r28.ROW_PRESS_DURATION_MS;
            r3.pressDuration = r28;
            r28 = r31[15];
            r28 = Reflect.apply(r32, r1, [r28]);
            r28 = r28.ROW_RELEASE_DURATION_MS;
            r3.releaseDuration = r28;
            r3.style = r17;
            r3.onPress = r24;
            r3.android_ripple = r16;
            r28 = r31[15];
            r28 = Reflect.apply(r32, r1, [r28]);
            r28 = r28.ROW_PRESS_DELAY_MS;
            r3.unstable_pressDelay = r28;
            r3.accessibilityLabel = r22;
            r3.accessibilityHint = r23;
            r3.accessibilityState = r6;
            r28 = [];
            r28[0] = r21;
            r28[1] = r19;
            r28[2] = r18;
            r3.children = r28;
            r3 = Reflect.apply(r27, r1, [r26, r3]);
            r0 = 57;
            r5[r0] = r24;
            r0 = 58;
            r5[r0] = r23;
            r0 = 59;
            r5[r0] = r22;
            r0 = 60;
            r5[r0] = r21;
            r0 = 61;
            r5[r0] = r19;
            r0 = 62;
            r5[r0] = r18;
            r0 = 63;
            r5[r0] = r17;
            r0 = 64;
            r5[r0] = r16;
            r0 = 65;
            r5[r0] = r6;
            r0 = 66;
            r5[r0] = r3;
            r7 = r3;
          case 2582:
            r3 = r5[67];
            if (!(r3 === r15)) { block = 2667; continue; }
            r3 = r5[68];
            if (!(r3 === r14)) { block = 2667; continue; }
            r3 = r5[69];
            if (!(r3 === r13)) { block = 2667; continue; }
            r3 = r5[70];
            if (!(r3 === r12)) { block = 2667; continue; }
            r6 = r5[71];
            r3 = r10.hover;
            if (!(r6 === r3)) { block = 2667; continue; }
            r6 = r5[72];
            r3 = r10.tertiary;
            if (!(r6 === r3)) { block = 2667; continue; }
            r3 = r5[73];
            if (!(r3 === r9)) { block = 2667; continue; }
            r3 = r5[74];
            if (!(r3 === r4)) { block = 2667; continue; }
            r6 = r5[75];
            block = 3338; continue;
          case 2667:
            r3 = null;
            if (!r15) { block = 3260; continue; }
            r33 = r11[5];
            r18 = r33.jsxs;
            r24 = r11[2];
            r17 = r24.View;
            r16 = {style: null, children: null};
            r19 = r31[13];
            r19 = Reflect.apply(r32, r1, [r19]);
            r19 = r19.styles;
            r19 = r19.rowActions;
            r16.style = r19;
            r21 = null;
            if (!r13) { block = 2839; continue; }
            r23 = r33.jsx;
            r19 = r11[3];
            r22 = r19.default;
            r19 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r26 = "drawer.row.a11y.more";
            r26 = Reflect.apply(r4, r1, [r26]);
            r19.accessibilityLabel = r26;
            r26 = make26950(r25);
            r19.style = r26;
            r26 = make26951(r25);
            r19.onPress = r26;
            r28 = r33.jsx;
            r26 = r31[14];
            r26 = Reflect.apply(r32, r1, [r26]);
            r27 = r26.IconEllipsisOutline16;
            r26 = {size: 16, color: null};
            r29 = r10.tertiary;
            r26.color = r29;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r19.children = r26;
            r21 = Reflect.apply(r23, r1, [r22, r19]);
          case 2839:
            r19 = [];
            r19[0] = r21;
            r21 = null;
            if (!r14) { block = 2963; continue; }
            r26 = r33.jsx;
            r22 = r11[3];
            r23 = r22.default;
            r22 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r27 = "drawer.action.archive";
            r27 = Reflect.apply(r4, r1, [r27]);
            r22.accessibilityLabel = r27;
            r27 = make26952(r25);
            r22.style = r27;
            r27 = make26953(r25);
            r22.onPress = r27;
            r29 = r33.jsx;
            r27 = r31[14];
            r27 = Reflect.apply(r32, r1, [r27]);
            r28 = r27.IconArchiveOutline16;
            r27 = {size: 16, color: null};
            r30 = r10.tertiary;
            r27.color = r30;
            r27 = Reflect.apply(r29, r1, [r28, r27]);
            r22.children = r27;
            r21 = Reflect.apply(r26, r1, [r23, r22]);
          case 2963:
            r19[1] = r21;
            r20 = null;
            if (!r12) { block = 3246; continue; }
            r23 = r33.jsx;
            r21 = r11[3];
            r22 = r21.default;
            r21 = r9.pinned;
            if (r21) { block = 3009; continue; }
            r21 = "drawer.action.pin";
            r26 = Reflect.apply(r4, r1, [r21]);
            block = 3018; continue;
          case 3009:
            r21 = "drawer.action.unpin";
            r26 = Reflect.apply(r4, r1, [r21]);
          case 3018:
            r21 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r21.accessibilityLabel = r26;
            r26 = make26954(r25);
            r21.style = r26;
            r25 = make26955(r25);
            r21.onPress = r25;
            r26 = r33.jsx;
            r25 = r24.View;
            r24 = {style: null, children: null};
            r27 = {width: 16, height: 16, alignItems: "center", justifyContent: "center"};
            r24.style = r27;
            r29 = r33.jsx;
            r27 = r31[16];
            r27 = Reflect.apply(r32, r1, [r27]);
            r28 = r27.SpringSwap;
            r27 = r9.pinned;
            r30 = "off";
            if (!r27) { block = 3117; continue; }
            r30 = "on";
          case 3117:
            r27 = {token: null, children: null};
            r27.token = r30;
            r30 = r9.pinned;
            r33 = r33.jsx;
            r31 = r31[14];
            r31 = Reflect.apply(r32, r1, [r31]);
            if (r30) { block = 3184; continue; }
            r32 = r31.IconPinOutline16;
            r30 = {size: 16, color: null};
            r34 = r10.tertiary;
            r30.color = r34;
            r30 = Reflect.apply(r33, r1, [r32, r30]);
            block = 3216; continue;
          case 3184:
            r32 = r31.IconPinFill16;
            r31 = {size: 16, color: null};
            r34 = r10.tertiary;
            r31.color = r34;
            r30 = Reflect.apply(r33, r1, [r32, r31]);
          case 3216:
            r27.children = r30;
            r27 = Reflect.apply(r29, r1, [r28, r27]);
            r24.children = r27;
            r24 = Reflect.apply(r26, r1, [r25, r24]);
            r21.children = r24;
            r20 = Reflect.apply(r23, r1, [r22, r21]);
          case 3246:
            r19[2] = r20;
            r16.children = r19;
            r3 = Reflect.apply(r18, r1, [r17, r16]);
          case 3260:
            r0 = 67;
            r5[r0] = r15;
            r0 = 68;
            r5[r0] = r14;
            r0 = 69;
            r5[r0] = r13;
            r0 = 70;
            r5[r0] = r12;
            r12 = r10.hover;
            r0 = 71;
            r5[r0] = r12;
            r10 = r10.tertiary;
            r0 = 72;
            r5[r0] = r10;
            r0 = 73;
            r5[r0] = r9;
            r0 = 74;
            r5[r0] = r4;
            r0 = 75;
            r5[r0] = r3;
            r6 = r3;
          case 3338:
            r3 = r5[76];
            if (!(r3 === r8)) { block = 3368; continue; }
            r3 = r5[77];
            if (!(r3 === r7)) { block = 3368; continue; }
            r3 = r5[78];
            if (!(r3 === r6)) { block = 3368; continue; }
            r3 = r5[79];
            block = 3467; continue;
          case 3368:
            r4 = r11[5];
            r10 = r4.jsxs;
            r4 = r11[2];
            r9 = r4.View;
            r4 = {style: null, onLayout: null, children: null};
            r11 = r11[7];
            r11 = r11.rowClip;
            r4.style = r11;
            r4.onLayout = r8;
            r11 = [];
            r11[0] = r7;
            r11[1] = r6;
            r4.children = r11;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 76;
            r5[r0] = r8;
            r0 = 77;
            r5[r0] = r7;
            r0 = 78;
            r5[r0] = r6;
            r0 = 79;
            r5[r0] = r4;
            r3 = r4;
          case 3467:
            return r3;
        }
      }
    }, env);
  }

  // F26949 · t7
  function make26949(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3;
      r3 = env;
      r0 = env.p;
      r0 = r0[7];
      r1 = r0.attentionRow;
      r0 = [];
      r0[0] = r1;
      r1 = r3[5];
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F26950 · style
  function make26950(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[13];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.styles;
      r3 = r1.rowActionBtn;
      r1 = [];
      r1[0] = r3;
      if (r2) {
        r4 = env;
        r3 = {backgroundColor: null};
        r4 = r4[1];
        r4 = r4.hover;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F26951 · onPress
  function make26951(env) {
    return H.capture(function onPress(arg1) {
      const value = env[2];
      const value2 = env[0];
      const value3 = {x: null, y: null};
      const get_nativeEvent = arg1.nativeEvent;
      const get_pageX = get_nativeEvent.pageX;
      value3.x = get_pageX;
      const get_nativeEvent2 = arg1.nativeEvent;
      const get_pageY = get_nativeEvent2.pageY;
      value3.y = get_pageY;
      value(value2, value3);
      return void 0;
    }, env);
  }

  // F26952 · style
  function make26952(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[13];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.styles;
      r3 = r1.rowActionBtn;
      r1 = [];
      r1[0] = r3;
      if (r2) {
        r4 = env;
        r3 = {backgroundColor: null};
        r4 = r4[1];
        r4 = r4.hover;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F26953 · onPress
  function make26953(env) {
    return H.capture(function onPress() {
      const value = env[3];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F26954 · style
  function make26954(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[13];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.styles;
      r3 = r1.rowActionBtn;
      r1 = [];
      r1[0] = r3;
      if (r2) {
        r4 = env;
        r3 = {backgroundColor: null};
        r4 = r4[1];
        r4 = r4.hover;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F26955 · onPress
  function make26955(env) {
    return H.capture(function onPress() {
      const value = env[4];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  return make2371(void 0);
};
