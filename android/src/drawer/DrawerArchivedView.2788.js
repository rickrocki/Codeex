// Metro 2788 · DrawerArchivedView
module.exports = function(H) {
  // F2789
  function make2789(env) {
    return H.capture(function module2788(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make18314(void 0);
      scope[9] = make18315(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerArchivedView = make18313(scope);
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
      scope[7] = make18316(void 0);
      return void 0;
    }, env);
  }

  // F18313 · DrawerArchivedView
  function make18313(env) {
    return H.capture(function DrawerArchivedView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r30 = H.scope(env);
            r4 = arg1;
            r18 = r11[0];
            r17 = r11[1];
            r5 = r17[7];
            r1 = void 0;
            r5 = Reflect.apply(r18, r1, [r5]);
            r5 = r5.c;
            r0 = 29;
            r6 = Reflect.apply(r5, r1, [r0]);
            r16 = r4.archivedSessions;
            r21 = r4.archivedLoading;
            r19 = r4.archivedReadFailed;
            r20 = r4.archivedLoadingMore;
            r8 = r4.onClearArchivedSessions;
            r24 = r4.clearingArchived;
            r30[0] = r24;
            r12 = r4.onUnarchiveSession;
            r22 = r4.activeSessionId;
            r15 = r4.colors;
            r14 = r4.drawerPalette;
            r30[1] = r14;
            r7 = r4.renderViewSwitch;
            r10 = r4.openSession;
            r9 = r4.retryActions;
            r4 = r17[8];
            r4 = Reflect.apply(r18, r1, [r4]);
            r4 = r4.useT;
            r5 = Reflect.apply(r4, r1, []);
            r4 = r17[9];
            r4 = Reflect.apply(r18, r1, [r4]);
            r4 = r4.useDrawerListPrefix;
            r13 = Reflect.apply(r4, r1, []);
            r23 = r6[0];
            r4 = globalThis;
            r26 = H.globalValue("Symbol");
            r25 = r26.for;
            r4 = "react.memo_cache_sentinel";
            r4 = Reflect.apply(r25, r26, [r4]);
            if (r23 === r4) { block = 199; continue; }
            r26 = r6[0];
            block = 260; continue;
          case 199:
            r4 = r17[10];
            r4 = Reflect.apply(r18, r1, [r4]);
            r4 = r4.styles;
            r23 = r4.sectionHeaderRow;
            r4 = [];
            r4[0] = r23;
            r23 = r17[10];
            r23 = Reflect.apply(r18, r1, [r23]);
            r23 = r23.styles;
            r23 = r23.archivedHeaderRow;
            r4[1] = r23;
            r0 = 0;
            r6[r0] = r4;
            r26 = r4;
          case 260:
            r4 = r6[1];
            if (!(r4 === r7)) { block = 274; continue; }
            r23 = r6[2];
            block = 295; continue;
          case 274:
            r4 = Reflect.apply(r7, r1, []);
            r0 = 1;
            r6[r0] = r7;
            r0 = 2;
            r6[r0] = r4;
            r23 = r4;
          case 295:
            r4 = r6[3];
            if (!(r4 === r16)) { block = 352; continue; }
            r4 = r6[4];
            if (!(r4 === r24)) { block = 352; continue; }
            r4 = r6[5];
            if (!(r4 === r15)) { block = 352; continue; }
            r4 = r6[6];
            if (!(r4 === r14)) { block = 352; continue; }
            r4 = r6[7];
            if (!(r4 === r8)) { block = 352; continue; }
            r4 = r6[8];
            if (!(r4 === r5)) { block = 352; continue; }
            r7 = r6[9];
            block = 604; continue;
          case 352:
            r4 = null;
            if (!r8) { block = 552; continue; }
            r25 = r16.length;
            r0 = 0;
            r3 = r25 > r0;
            r4 = null;
            if (!r3) { block = 552; continue; }
            r29 = r11[6];
            r28 = r29.jsx;
            r25 = r11[3];
            r27 = r25.default;
            r25 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, style: null, onPress: null, children: null};
            r31 = "drawer.archived.clearA11y";
            r31 = Reflect.apply(r5, r1, [r31]);
            r25.accessibilityLabel = r31;
            r31 = {busy: null, disabled: null};
            r31.busy = r24;
            r31.disabled = r24;
            r25.accessibilityState = r31;
            r25.disabled = r24;
            r30 = make29016(r30);
            r25.style = r30;
            r25.onPress = r8;
            r32 = r29.jsx;
            if (r24) { block = 506; continue; }
            r29 = r17[11];
            r29 = Reflect.apply(r18, r1, [r29]);
            r30 = r29.IconTrashOutline16;
            r29 = {size: 18, color: null};
            r31 = r15.danger;
            r29.color = r31;
            r29 = Reflect.apply(r32, r1, [r30, r29]);
            block = 542; continue;
          case 506:
            r30 = r11[2];
            r31 = r30.ActivityIndicator;
            r30 = {size: "small", color: null};
            r33 = r15.danger;
            r30.color = r33;
            r29 = Reflect.apply(r32, r1, [r31, r30]);
          case 542:
            r25.children = r29;
            r4 = Reflect.apply(r28, r1, [r27, r25]);
          case 552:
            r0 = 3;
            r6[r0] = r16;
            r0 = 4;
            r6[r0] = r24;
            r0 = 5;
            r6[r0] = r15;
            r0 = 6;
            r6[r0] = r14;
            r0 = 7;
            r6[r0] = r8;
            r0 = 8;
            r6[r0] = r5;
            r0 = 9;
            r6[r0] = r4;
            r7 = r4;
          case 604:
            r4 = r6[10];
            if (!(r4 === r23)) { block = 626; continue; }
            r4 = r6[11];
            if (!(r4 === r7)) { block = 626; continue; }
            r8 = r6[12];
            block = 700; continue;
          case 626:
            r4 = r11[6];
            r25 = r4.jsxs;
            r4 = r11[2];
            r24 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r26;
            r26 = [];
            r26[0] = r23;
            r26[1] = r7;
            r4.children = r26;
            r4 = Reflect.apply(r25, r1, [r24, r4]);
            r0 = 10;
            r6[r0] = r23;
            r0 = 11;
            r6[r0] = r7;
            r0 = 12;
            r6[r0] = r4;
            r8 = r4;
          case 700:
            r4 = r6[13];
            if (!(r4 === r22)) { block = 805; continue; }
            r4 = r6[14];
            if (!(r4 === r21)) { block = 805; continue; }
            r4 = r6[15];
            if (!(r4 === r20)) { block = 805; continue; }
            r4 = r6[16];
            if (!(r4 === r19)) { block = 805; continue; }
            r4 = r6[17];
            if (!(r4 === r16)) { block = 805; continue; }
            r4 = r6[18];
            if (!(r4 === r15)) { block = 805; continue; }
            r4 = r6[19];
            if (!(r4 === r14)) { block = 805; continue; }
            r4 = r6[20];
            if (!(r4 === r13)) { block = 805; continue; }
            r4 = r6[21];
            if (!(r4 === r12)) { block = 805; continue; }
            r4 = r6[22];
            if (!(r4 === r10)) { block = 805; continue; }
            r4 = r6[23];
            if (!(r4 === r9)) { block = 805; continue; }
            r4 = r6[24];
            if (!(r4 === r5)) { block = 805; continue; }
            r7 = r6[25];
            block = 1713; continue;
          case 805:
            if (!r21) { block = 822; continue; }
            r4 = r16.length;
            r0 = 0;
            if (r4 === r0) { block = 1509; continue; }
          case 822:
            r4 = r16.length;
            r0 = 0;
            if (!(r4 === r0)) { block = 839; continue; }
            if (r19) { block = 1437; continue; }
          case 839:
            r4 = r16.length;
            if (r4 === r0) { block = 1286; continue; }
            r31 = r11[6];
            r24 = r31.jsxs;
            r30 = r11[2];
            r23 = r30.View;
            r4 = {style: null, onLayout: null, children: null};
            r25 = r17[10];
            r25 = Reflect.apply(r18, r1, [r25]);
            r25 = r25.styles;
            r25 = r25.groupSection;
            r4.style = r25;
            r25 = r11[9];
            r4.onLayout = r25;
            r27 = r31.jsx;
            r25 = r17[13];
            r25 = Reflect.apply(r18, r1, [r25]);
            r26 = r25.SessionDragList;
            r25 = {sessions: null, activeSessionId: null, palette: null, colors: null, onOpenSession: null, onUnarchive: null, onReorder: null, reorderEnabled: false, onDragActiveChange: null, dropEmptyStatusSlot: true, windowTopOffset: null, renderStatusSlot: null, renderTimeLabel: null};
            r25.sessions = r16;
            r25.activeSessionId = r22;
            r25.palette = r14;
            r25.colors = r15;
            r25.onOpenSession = r10;
            r25.onUnarchive = r12;
            r28 = r11[8];
            r25.onReorder = r28;
            r28 = r11[7];
            r25.onDragActiveChange = r28;
            r25.windowTopOffset = r13;
            r28 = r17[14];
            r28 = Reflect.apply(r18, r1, [r28]);
            r29 = r28.statusSlotRendererFor;
            r28 = r15.textSecondary;
            r28 = Reflect.apply(r29, r1, [r28]);
            r25.renderStatusSlot = r28;
            r28 = r17[14];
            r28 = Reflect.apply(r18, r1, [r28]);
            r28 = r28.timeLabelRendererFor;
            r28 = Reflect.apply(r28, r1, [r5]);
            r25.renderTimeLabel = r28;
            r26 = Reflect.apply(r27, r1, [r26, r25]);
            r25 = [];
            r25[0] = r26;
            r26 = null;
            if (!r20) { block = 1267; continue; }
            r29 = r31.jsxs;
            r28 = r30.View;
            r27 = {style: null, accessibilityLabel: null, children: null};
            r32 = r17[10];
            r32 = Reflect.apply(r18, r1, [r32]);
            r32 = r32.styles;
            r32 = r32.archivedLoadingMore;
            r27.style = r32;
            r32 = "drawer.archived.loadingMore";
            r32 = Reflect.apply(r5, r1, [r32]);
            r27.accessibilityLabel = r32;
            r33 = r31.jsx;
            r32 = r30.ActivityIndicator;
            r30 = {size: "small", color: null};
            r34 = r14.tertiary;
            r30.color = r34;
            r32 = Reflect.apply(r33, r1, [r32, r30]);
            r30 = [];
            r30[0] = r32;
            r33 = r31.jsx;
            r31 = r11[5];
            r32 = r31.default;
            r31 = {style: null, children: null};
            r34 = r17[10];
            r34 = Reflect.apply(r18, r1, [r34]);
            r34 = r34.styles;
            r35 = r34.archivedLoadingText;
            r34 = [];
            r34[0] = r35;
            r35 = {color: null};
            r36 = r14.tertiary;
            r35.color = r36;
            r34[1] = r35;
            r31.style = r34;
            r34 = "common.loading";
            r34 = Reflect.apply(r5, r1, [r34]);
            r31.children = r34;
            r31 = Reflect.apply(r33, r1, [r32, r31]);
            r30[1] = r31;
            r27.children = r30;
            r26 = Reflect.apply(r29, r1, [r28, r27]);
          case 1267:
            r25[1] = r26;
            r4.children = r25;
            r4 = Reflect.apply(r24, r1, [r23, r4]);
            block = 1435; continue;
          case 1286:
            r26 = r11[6];
            r25 = r26.jsx;
            r23 = r11[2];
            r24 = r23.View;
            r23 = {style: null, children: null};
            r27 = r17[10];
            r27 = Reflect.apply(r18, r1, [r27]);
            r27 = r27.styles;
            r27 = r27.archivedEmpty;
            r23.style = r27;
            r28 = r26.jsx;
            r26 = r11[5];
            r27 = r26.default;
            r26 = {style: null, children: null};
            r29 = r17[10];
            r29 = Reflect.apply(r18, r1, [r29]);
            r29 = r29.styles;
            r30 = r29.emptyText;
            r29 = [];
            r29[0] = r30;
            r30 = {color: null};
            r31 = r14.tertiary;
            r30.color = r31;
            r29[1] = r30;
            r26.style = r29;
            r29 = "drawer.archived.empty";
            r29 = Reflect.apply(r5, r1, [r29]);
            r26.children = r29;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r23.children = r26;
            r4 = Reflect.apply(r25, r1, [r24, r23]);
          case 1435:
            block = 1507; continue;
          case 1437:
            r23 = r11[6];
            r25 = r23.jsx;
            r23 = r17[12];
            r23 = Reflect.apply(r18, r1, [r23]);
            r24 = r23.FailureView;
            r23 = {size: "block", tone: "info", title: null, message: null, actions: null};
            r26 = "misc.archived.readFailed";
            r26 = Reflect.apply(r5, r1, [r26]);
            r23.title = r26;
            r26 = "misc.archived.readFailedHint";
            r26 = Reflect.apply(r5, r1, [r26]);
            r23.message = r26;
            r23.actions = r9;
            r4 = Reflect.apply(r25, r1, [r24, r23]);
          case 1507:
            block = 1619; continue;
          case 1509:
            r26 = r11[6];
            r25 = r26.jsx;
            r23 = r11[2];
            r24 = r23.View;
            r23 = {style: null, accessibilityLabel: null, children: null};
            r27 = r17[10];
            r27 = Reflect.apply(r18, r1, [r27]);
            r27 = r27.styles;
            r27 = r27.archivedInitialLoading;
            r23.style = r27;
            r27 = "drawer.archived.loading";
            r27 = Reflect.apply(r5, r1, [r27]);
            r23.accessibilityLabel = r27;
            r28 = r26.jsx;
            r26 = r11[4];
            r27 = r26.default;
            r26 = {color: null};
            r29 = r14.primary;
            r26.color = r29;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r23.children = r26;
            r4 = Reflect.apply(r25, r1, [r24, r23]);
          case 1619:
            r0 = 13;
            r6[r0] = r22;
            r0 = 14;
            r6[r0] = r21;
            r0 = 15;
            r6[r0] = r20;
            r0 = 16;
            r6[r0] = r19;
            r0 = 17;
            r6[r0] = r16;
            r0 = 18;
            r6[r0] = r15;
            r0 = 19;
            r6[r0] = r14;
            r0 = 20;
            r6[r0] = r13;
            r0 = 21;
            r6[r0] = r12;
            r0 = 22;
            r6[r0] = r10;
            r0 = 23;
            r6[r0] = r9;
            r0 = 24;
            r6[r0] = r5;
            r0 = 25;
            r6[r0] = r4;
            r7 = r4;
          case 1713:
            r4 = r6[26];
            if (!(r4 === r8)) { block = 1738; continue; }
            r4 = r6[27];
            if (!(r4 === r7)) { block = 1738; continue; }
            r4 = r6[28];
            block = 1908; continue;
          case 1738:
            r15 = r11[6];
            r10 = r15.jsx;
            r9 = r15.Fragment;
            r5 = {children: null};
            r13 = r15.jsx;
            r14 = r11[2];
            r12 = r14.View;
            r11 = {style: null, children: null};
            r16 = r17[10];
            r16 = Reflect.apply(r18, r1, [r16]);
            r16 = r16.styles;
            r16 = r16.regionArea;
            r11.style = r16;
            r16 = r15.jsxs;
            r15 = r14.View;
            r14 = {style: null, children: null};
            r17 = r17[10];
            r17 = Reflect.apply(r18, r1, [r17]);
            r17 = r17.styles;
            r17 = r17.workspaces;
            r14.style = r17;
            r17 = [];
            r17[0] = r8;
            r17[1] = r7;
            r14.children = r17;
            r14 = Reflect.apply(r16, r1, [r15, r14]);
            r11.children = r14;
            r11 = Reflect.apply(r13, r1, [r12, r11]);
            r5.children = r11;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 26;
            r6[r0] = r8;
            r0 = 27;
            r6[r0] = r7;
            r0 = 28;
            r6[r0] = r5;
            r4 = r5;
          case 1908:
            return r4;
        }
      }
    }, env);
  }

  // F18314 · _temp2
  function make18314(env) {
    return H.capture(function _temp2() {
      return void 0;
    }, env);
  }

  // F18315 · _temp
  function make18315(env) {
    return H.capture(function _temp(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_publishDrawerHeaderHeight = value4.publishDrawerHeaderHeight;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_y = get_layout.y;
      get_publishDrawerHeaderHeight(get_y);
      return void 0;
    }, env);
  }

  // F18316 · NOOP_DRAG_ACTIVE_CHANGE
  function make18316(env) {
    return H.capture(function NOOP_DRAG_ACTIVE_CHANGE() {
      return void 0;
    }, env);
  }

  // F29016 · style
  function make29016(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[10];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.styles;
      r3 = r1.clearArchived;
      r1 = [];
      r1[0] = r3;
      if (r2) {
        r3 = r4[0];
        r2 = !r3;
      }
      if (r2) {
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

  return make2789(void 0);
};
