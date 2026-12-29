// Metro 2349 · DrawerWorkspaceGroup
module.exports = function(H) {
  // F2350
  function make2350(env) {
    return H.capture(function module2349(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.COLLAPSED_SESSION_LIMIT = void 0;
      exports.DrawerWorkspaceGroup = make16352(scope);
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
      const value9 = dependencies[0];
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
      const value16 = dependencies[8];
      const imported11 = metroRequire(value16);
      const get_Gesture = imported11.Gesture;
      const get_Pan = get_Gesture.Pan;
      const value17 = Reflect.apply(get_Pan, get_Gesture, []);
      const get_enabled = value17.enabled;
      const value18 = Reflect.apply(get_enabled, value17, [false]);
      scope[8] = value18;
      exports.COLLAPSED_SESSION_LIMIT = 5;
      scope[9] = 5;
      scope[10] = 120;
      scope[11] = 40;
      const global_Map = H.globalValue("Map");
      const value19 = Reflect.construct(global_Map, []);
      const value20 = H.isObject(value19) ? value19 : void 0;
      scope[12] = value20;
      const value21 = {code: "(function DrawerWorkspaceGroupTsx1(){let[actionsProgress]=this.__closure;return{opacity:actionsProgress.value};})"};
      scope[13] = value21;
      const value22 = {code: "(function DrawerWorkspaceGroupTsx2(){let[labelProgress]=this.__closure;return{opacity:labelProgress.value};})"};
      scope[14] = value22;
      const value23 = {code: "(function DrawerWorkspaceGroupTsx3(){let[iconReveal,chatLabelWidth,actionsProgress]=this.__closure;return{opacity:iconReveal.value,transform:[{translateX:Math.max(0,chatLabelWidth.value)*(1-actionsProgress.value)}]};})"};
      scope[15] = value23;
      const get_default5 = value4.default;
      const get_memo = get_default5.memo;
      const fn_DrawerWorkspaceGroupBody = make16353(scope);
      const fn_sameWorkspaceGroupProps = make16351(void 0);
      const value24 = Reflect.apply(get_memo, get_default5, [fn_DrawerWorkspaceGroupBody, fn_sameWorkspaceGroupProps]);
      scope[16] = value24;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value25 = {groupSection: null, dragClip: null, projectRow: null, blockedRow: null, slot: null, rowActions: null, rowActionBtn: null, newChatButton: null, newChatButtonText: null, projectTitle: null, pinnedMark: null, sessionOverflowButton: null};
      const value26 = {marginBottom: 4};
      value25.groupSection = value26;
      const value27 = {height: 0, overflow: "hidden"};
      value25.dragClip = value27;
      const value28 = {flexDirection: "row", alignItems: "center", gap: 6, height: 34, borderRadius: 8, paddingHorizontal: 8};
      value25.projectRow = value28;
      const value29 = {opacity: 0.45};
      value25.blockedRow = value29;
      const value30 = {width: 16, height: 20, alignItems: "center", justifyContent: "center"};
      value25.slot = value30;
      const value31 = {flexDirection: "row", alignItems: "center", gap: 8};
      value25.rowActions = value31;
      const value32 = dependencies[25];
      const imported12 = metroRequire(value32);
      const get_rowActionBtn = imported12.rowActionBtn;
      value25.rowActionBtn = get_rowActionBtn;
      const value33 = {flexDirection: "row", alignItems: "center", alignSelf: "center", height: 24, paddingHorizontal: 8, borderRadius: 12, gap: 4};
      value25.newChatButton = value33;
      const value34 = {fontSize: 13, lineHeight: 18};
      value25.newChatButtonText = value34;
      const value35 = {flex: 1, minWidth: 0, fontSize: 14, lineHeight: 20};
      value25.projectTitle = value35;
      const value36 = {width: 16, height: 20, alignItems: "center", justifyContent: "center"};
      value25.pinnedMark = value36;
      const value37 = {width: "100%", height: 28, borderRadius: 8, alignItems: "center", justifyContent: "center"};
      value25.sessionOverflowButton = value37;
      const value38 = Reflect.apply(get_create, get_StyleSheet, [value25]);
      scope[17] = value38;
      return void 0;
    }, env);
  }

  // F16351 · sameWorkspaceGroupProps
  function make16351(env) {
    return H.capture(function sameWorkspaceGroupProps(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      r4 = arg2;
      r7 = r5.group;
      r6 = r4.group;
      r0 = r7 === r6;
      if (r0) {
        r8 = r5.device;
        r1 = null;
        r2 = r8 == r1;
        r6 = void 0;
        if (!(r2)) {
          r6 = r8.online;
        }
        r8 = r4.device;
        r1 = r8 == r1;
        r7 = void 0;
        if (!(r1)) {
          r7 = r8.online;
        }
        r0 = r6 === r7;
      }
      if (r0) {
        r6 = globalThis;
        r8 = H.globalValue("Boolean");
        r9 = r5.device;
        r2 = null;
        r3 = r9 == r2;
        r1 = void 0;
        r7 = void 0;
        if (!(r3)) {
          r7 = r9.degraded;
        }
        r7 = Reflect.apply(r8, r1, [r7]);
        r8 = H.globalValue("Boolean");
        r9 = r4.device;
        r2 = r9 == r2;
        r6 = void 0;
        if (!(r2)) {
          r6 = r9.degraded;
        }
        r6 = Reflect.apply(r8, r1, [r6]);
        r0 = r7 === r6;
      }
      if (r0) {
        r8 = r5.device;
        r1 = null;
        r2 = r8 == r1;
        r6 = void 0;
        if (!(r2)) {
          r6 = r8.syncedAt;
        }
        r8 = r4.device;
        r1 = r8 == r1;
        r7 = void 0;
        if (!(r1)) {
          r7 = r8.syncedAt;
        }
        r0 = r6 === r7;
      }
      if (r0) {
        r7 = r5.expanded;
        r6 = r4.expanded;
        r0 = r7 === r6;
      }
      if (r0) {
        r7 = r5.animateCollapse;
        r6 = r4.animateCollapse;
        r0 = r7 === r6;
      }
      if (r0) {
        r7 = r5.showAll;
        r6 = r4.showAll;
        r0 = r7 === r6;
      }
      if (r0) {
        r7 = r5.palette;
        r6 = r4.palette;
        r0 = r7 === r6;
      }
      if (r0) {
        r7 = r5.colors;
        r6 = r4.colors;
        r0 = r7 === r6;
      }
      if (r0) {
        r7 = r5.canOpenWorkspaceMenu;
        r6 = r4.canOpenWorkspaceMenu;
        r0 = r7 === r6;
      }
      if (r0) {
        r7 = r5.canOpenSessionMenu;
        r6 = r4.canOpenSessionMenu;
        r0 = r7 === r6;
      }
      if (r0) {
        r6 = H.scope(env);
        r6[0] = r5;
        r8 = r5.activeSessionId;
        r7 = null;
        if (r8) {
          r8 = r5.group;
          r9 = r8.sessions;
          r8 = r9.some;
          r6 = make26853(r6);
          r6 = Reflect.apply(r8, r9, [r6]);
          r7 = null;
          if (r6) {
            r7 = r5.activeSessionId;
          }
        }
        r8 = H.scope(env);
        r8[0] = r4;
        r9 = r4.activeSessionId;
        r6 = null;
        if (r9) {
          r9 = r4.group;
          r10 = r9.sessions;
          r9 = r10.some;
          r8 = make26853(r8);
          r8 = Reflect.apply(r9, r10, [r8]);
          r6 = null;
          if (r8) {
            r6 = r4.activeSessionId;
          }
        }
        r0 = r7 === r6;
      }
      if (r0) {
        r7 = r5.dragging;
        r6 = r4.dragging;
        r0 = r7 === r6;
      }
      if (r0) {
        r7 = r5.windowTopOffset;
        r6 = r4.windowTopOffset;
        r0 = r7 === r6;
      }
      if (r0) {
        r7 = r5.gesture;
        r6 = r4.gesture;
        r0 = r7 === r6;
      }
      if (r0) {
        r6 = globalThis;
        r8 = H.globalValue("Boolean");
        r7 = r5.onReorderSession;
        r1 = void 0;
        r7 = Reflect.apply(r8, r1, [r7]);
        r8 = H.globalValue("Boolean");
        r6 = r4.onReorderSession;
        r6 = Reflect.apply(r8, r1, [r6]);
        r0 = r7 === r6;
      }
      if (r0) {
        r6 = globalThis;
        r8 = H.globalValue("Boolean");
        r7 = r5.onArchiveSession;
        r1 = void 0;
        r7 = Reflect.apply(r8, r1, [r7]);
        r8 = H.globalValue("Boolean");
        r6 = r4.onArchiveSession;
        r6 = Reflect.apply(r8, r1, [r6]);
        r0 = r7 === r6;
      }
      if (r0) {
        r6 = globalThis;
        r8 = H.globalValue("Boolean");
        r7 = r5.onTogglePinSession;
        r1 = void 0;
        r7 = Reflect.apply(r8, r1, [r7]);
        r8 = H.globalValue("Boolean");
        r6 = r4.onTogglePinSession;
        r6 = Reflect.apply(r8, r1, [r6]);
        r0 = r7 === r6;
      }
      if (r0) {
        r6 = globalThis;
        r7 = H.globalValue("Boolean");
        r5 = r5.onOpenSessionMenu;
        r1 = void 0;
        r5 = Reflect.apply(r7, r1, [r5]);
        r6 = H.globalValue("Boolean");
        r4 = r4.onOpenSessionMenu;
        r4 = Reflect.apply(r6, r1, [r4]);
        r0 = r5 === r4;
      }
      return r0;
    }, env);
  }

  // F16352 · DrawerWorkspaceGroup
  function make16352(env) {
    return H.capture(function DrawerWorkspaceGroup(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r5 = arg1;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[24];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r6 = r3[7];
        r7 = r6.jsx;
        r6 = r3[16];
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

  // F16353 · DrawerWorkspaceGroupBody
  function make16353(env) {
    return H.capture(function DrawerWorkspaceGroupBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r65 = H.scope(env);
            r7 = arg1;
            r26 = r7.group;
            r65[0] = r26;
            r38 = r7.device;
            r64 = r7.expanded;
            r65[1] = r64;
            r19 = r7.animateCollapse;
            r25 = r7.showAll;
            r65[2] = r25;
            r31 = r7.palette;
            r65[3] = r31;
            r24 = r7.colors;
            r55 = H.pilot.codeexAppearance;
            r3 = void 0;
            r24 = Reflect.apply(r55, r3, [r24]);
            r55 = r7.canOpenWorkspaceMenu;
            r48 = r7.canOpenSessionMenu;
            r49 = r7.activeSessionId;
            r8 = r7.onToggle;
            r65[4] = r8;
            r34 = r7.onToggleShowAll;
            r8 = r7.onOpenWorkspaceMenu;
            r65[5] = r8;
            r8 = r7.onNewInWorkspace;
            r65[6] = r8;
            r12 = r7.onOpenSession;
            r10 = r7.onOpenSessionMenu;
            r46 = void 0;
            r46 = void 0;
            r46 = void 0;
            r44 = r7.onTogglePinSession;
            r43 = r7.onReorderSession;
            r65[7] = r43;
            r39 = r7.onDragActiveChange;
            r16 = r7.gesture;
            r21 = r7.onDragHandleLayout;
            r15 = r7.dragging;
            r3 = void 0;
            if (!(r15 === r3)) { block = 195; continue; }
            r15 = false;
          case 195:
            r33 = env;
            r50 = r7.windowTopOffset;
            r65[8] = r3;
            r65[9] = r3;
            r65[10] = r3;
            r65[11] = r3;
            r65[12] = r3;
            r65[13] = r3;
            r65[14] = r3;
            r65[15] = r3;
            r65[16] = r3;
            r65[17] = r3;
            r65[18] = r3;
            r65[19] = r3;
            r65[20] = r3;
            r65[21] = r3;
            r65[22] = r3;
            r65[23] = r3;
            r65[24] = r3;
            r65[25] = r3;
            r29 = r33[0];
            r28 = r33[1];
            r7 = r28[9];
            r7 = Reflect.apply(r29, r3, [r7]);
            r7 = r7.useT;
            r32 = Reflect.apply(r7, r3, []);
            r65[8] = r32;
            r7 = r28[10];
            r7 = Reflect.apply(r29, r3, [r7]);
            r8 = r7.useReportRowHeight;
            r7 = "group";
            r56 = Reflect.apply(r8, r3, [r7]);
            r7 = r28[10];
            r7 = Reflect.apply(r29, r3, [r7]);
            r8 = r7.useReportRowHeight;
            r7 = "overflow";
            r27 = Reflect.apply(r8, r3, [r7]);
            r7 = r28[11];
            r7 = Reflect.apply(r29, r3, [r7]);
            r7 = r7.useDrawerSelection;
            r7 = Reflect.apply(r7, r3, []);
            r52 = r7.active;
            r65[9] = r52;
            r8 = r7.kind;
            r7 = "sessions";
            r14 = r8 === r7;
            r65[10] = r14;
            r7 = r26.workspaceId;
            r65[11] = r7;
            r37 = globalThis;
            r8 = H.globalValue("Boolean");
            r58 = Reflect.apply(r8, r3, [r7]);
            r63 = r58;
            if (!r63) { block = 468; continue; }
            r8 = r28[11];
            r8 = Reflect.apply(r29, r3, [r8]);
            r9 = r8.isDrawerWorkspaceSelected;
            r6 = null;
            r8 = r7;
            if (!(r8 == r6)) { block = 457; continue; }
            r8 = "";
          case 457:
            r7 = r26.deviceId;
            r63 = Reflect.apply(r9, r3, [r8, r7]);
          case 468:
            r20 = r64;
            if (r20) { block = 477; continue; }
            r20 = r52;
          case 477:
            r7 = r26.nameKey;
            if (r7) { block = 493; continue; }
            r69 = r26.name;
            block = 504; continue;
          case 493:
            r7 = r26.nameKey;
            r69 = Reflect.apply(r32, r3, [r7]);
          case 504:
            r65[12] = r69;
            r8 = r26.depth;
            r22 = null;
            if (!(r8 == r22)) { block = 522; continue; }
            r8 = 0;
          case 522:
            r7 = r28[12];
            r7 = Reflect.apply(r29, r3, [r7]);
            r7 = r7.WORKSPACE_TREE_INDENT;
            r36 = r8 * r7;
            r18 = r33[2];
            r9 = r18.useMemo;
            r7 = r26.sessions;
            r8 = [];
            r8[0] = r7;
            r8[1] = r52;
            r8[2] = r25;
            r7 = make26854(r65);
            r51 = Reflect.apply(r9, r3, [r7, r8]);
            r65[13] = r51;
            r6 = !r52;
            if (r52) { block = 612; continue; }
            r7 = r26.sessions;
            r7 = r7.length;
            r4 = r33[9];
            r6 = r7 > r4;
          case 612:
            r7 = r28[13];
            r7 = Reflect.apply(r29, r3, [r7]);
            r7 = r7.useReduceMotionPreference;
            r7 = Reflect.apply(r7, r3, []);
            r65[14] = r7;
            r9 = r19;
            if (!r9) { block = 647; continue; }
            r4 = false;
            r9 = r7 === r4;
          case 647:
            r65[15] = r9;
            r60 = r33[5];
            r7 = r60.useSharedValue;
            r1 = 0;
            r0 = 0;
            if (!r64) { block = 670; continue; }
            r0 = 1;
          case 670:
            r7 = Reflect.apply(r7, r3, [r0]);
            r65[16] = r7;
            r8 = r60.useSharedValue;
            r0 = 0;
            if (!r64) { block = 692; continue; }
            r0 = 1;
          case 692:
            r8 = Reflect.apply(r8, r3, [r0]);
            r65[17] = r8;
            r13 = r18.useEffect;
            r11 = [];
            r11[0] = r64;
            r11[1] = r9;
            r11[2] = r7;
            r11[3] = r8;
            r9 = make26855(r65);
            r9 = Reflect.apply(r13, r3, [r9, r11]);
            r11 = r60.useAnimatedStyle;
            r9 = r33[13];
            r13 = [];
            r13[0] = r9;
            r13[1] = r7;
            r9 = H.scope(null);
            r9[0] = r3;
            r30 = r13;
            r17 = H.begin(r30);
            r13 = r30;
            step = H.next(r17); if (step) { r23 = step.value; } else { r17 = r23 = void 0; };
            r13 = r17;
            r4 = r13 === r3;
            r13 = void 0;
            if (r4) { block = 797; continue; }
            r13 = r23;
          case 797:
            r23 = void 0;
            if (r4) { block = 827; continue; }
            step = H.next(r17); if (step) { r30 = step.value; } else { r17 = r30 = void 0; };
            r35 = r17;
            r5 = r35 === r3;
            r23 = void 0;
            r4 = r5;
            if (r5) { block = 827; continue; }
            r23 = r30;
            r4 = r5;
          case 827:
            r9[0] = r23;
            if (r4) { block = 837; continue; }
            H.close(r17, false);
          case 837:
            r9 = make33937(r9);
            r17 = [];
            r17[0] = r23;
            r9.__closure = r17;
            r0 = 2510997508245.0;
            r9.__workletHash = r0;
            r9.__initData = r13;
            r59 = Reflect.apply(r11, r3, [r9]);
            r9 = r60.useAnimatedStyle;
            r13 = r33[14];
            r11 = [];
            r11[0] = r13;
            r11[1] = r8;
            r8 = H.scope(null);
            r8[0] = r3;
            r23 = r11;
            r13 = H.begin(r23);
            r11 = r23;
            step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
            r11 = r13;
            r4 = r11 === r3;
            r11 = void 0;
            if (r4) { block = 943; continue; }
            r11 = r17;
          case 943:
            r17 = void 0;
            if (r4) { block = 973; continue; }
            step = H.next(r13); if (step) { r23 = step.value; } else { r13 = r23 = void 0; };
            r30 = r13;
            r5 = r30 === r3;
            r17 = void 0;
            r4 = r5;
            if (r5) { block = 973; continue; }
            r17 = r23;
            r4 = r5;
          case 973:
            r8[0] = r17;
            if (r4) { block = 983; continue; }
            H.close(r13, false);
          case 983:
            r8 = make33938(r8);
            r13 = [];
            r13[0] = r17;
            r8.__closure = r13;
            r0 = 6702340772950.0;
            r8.__workletHash = r0;
            r8.__initData = r11;
            r67 = Reflect.apply(r9, r3, [r8]);
            r8 = "drawer.newChat";
            r66 = Reflect.apply(r32, r3, [r8]);
            r65[18] = r66;
            r9 = r33[12];
            r8 = r9.get;
            r9 = Reflect.apply(r8, r9, [r66]);
            r11 = r60.useSharedValue;
            r8 = r9;
            if (!(r8 == r22)) { block = 1070; continue; }
            r8 = 0;
          case 1070:
            r11 = Reflect.apply(r11, r3, [r8]);
            r65[19] = r11;
            r8 = r60.useSharedValue;
            r0 = 1;
            if (!(r9 === r3)) { block = 1093; continue; }
            r0 = 0;
          case 1093:
            r13 = Reflect.apply(r8, r3, [r0]);
            r65[20] = r13;
            r8 = make26856(r65);
            r65[21] = r8;
            r8 = r60.useAnimatedStyle;
            r17 = r33[15];
            r9 = [];
            r9[0] = r17;
            r9[1] = r13;
            r9[2] = r11;
            r9[3] = r7;
            r7 = H.scope(null);
            r7[0] = r3;
            r7[1] = r3;
            r7[2] = r3;
            r30 = r9;
            r11 = H.begin(r30);
            r9 = r30;
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r9 = r11;
            r4 = r9 === r3;
            r9 = void 0;
            if (r4) { block = 1187; continue; }
            r9 = r13;
          case 1187:
            r23 = void 0;
            if (r4) { block = 1220; continue; }
            r13 = r30;
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r17 = r11;
            r5 = r17 === r3;
            r23 = void 0;
            r4 = r5;
            if (r5) { block = 1220; continue; }
            r23 = r13;
            r4 = r5;
          case 1220:
            r7[0] = r23;
            r17 = void 0;
            if (r4) { block = 1257; continue; }
            r13 = r30;
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r35 = r11;
            r5 = r35 === r3;
            r17 = void 0;
            r4 = r5;
            if (r5) { block = 1257; continue; }
            r17 = r13;
            r4 = r5;
          case 1257:
            r7[1] = r17;
            r13 = void 0;
            if (r4) { block = 1291; continue; }
            step = H.next(r11); if (step) { r30 = step.value; } else { r11 = r30 = void 0; };
            r35 = r11;
            r5 = r35 === r3;
            r13 = void 0;
            r4 = r5;
            if (r5) { block = 1291; continue; }
            r13 = r30;
            r4 = r5;
          case 1291:
            r7[2] = r13;
            if (r4) { block = 1301; continue; }
            H.close(r11, false);
          case 1301:
            r7 = make33939(r7);
            r11 = [];
            r11[0] = r23;
            r11[1] = r17;
            r11[2] = r13;
            r7.__closure = r11;
            r0 = 3959300148681.0;
            r7.__workletHash = r0;
            r7.__initData = r9;
            r68 = Reflect.apply(r8, r3, [r7]);
            r7 = r18.useRef;
            r11 = Reflect.apply(r7, r3, [r12]);
            r65[22] = r11;
            r7 = r18.useRef;
            r9 = Reflect.apply(r7, r3, [r10]);
            r65[23] = r9;
            r7 = r18.useRef;
            r8 = Reflect.apply(r7, r3, [r46]);
            r65[24] = r8;
            r7 = r18.useRef;
            r7 = Reflect.apply(r7, r3, [r44]);
            r65[25] = r7;
            r11.current = r12;
            r9.current = r10;
            r8.current = r46;
            r7.current = r44;
            r9 = r18.useCallback;
            r8 = [];
            r7 = make26858(r65);
            r41 = Reflect.apply(r9, r3, [r7, r8]);
            r9 = r18.useCallback;
            r8 = [];
            r7 = make26859(r65);
            r47 = Reflect.apply(r9, r3, [r7, r8]);
            r9 = r18.useCallback;
            r8 = [];
            r7 = make26860(r65);
            r45 = Reflect.apply(r9, r3, [r7, r8]);
            r9 = r18.useCallback;
            r8 = [];
            r7 = make26861(r65);
            r42 = Reflect.apply(r9, r3, [r7, r8]);
            r9 = r18.useCallback;
            r8 = [];
            r8[0] = r26;
            r8[1] = r43;
            r8[2] = r25;
            r7 = r51.length;
            r8[3] = r7;
            r7 = make26862(r65);
            r40 = Reflect.apply(r9, r3, [r7, r8]);
            r30 = r33[7];
            r9 = r30.jsxs;
            r11 = r33[3];
            r8 = r11.View;
            r7 = {style: null, children: null};
            r35 = r33[17];
            r10 = r35.groupSection;
            r7.style = r10;
            r13 = r30.jsx;
            r10 = r28[8];
            r10 = Reflect.apply(r29, r3, [r10]);
            r12 = r10.GestureDetector;
            if (!(r16 == r22)) { block = 1622; continue; }
            r16 = r33[8];
          case 1622:
            r10 = {gesture: null, children: null};
            r10.gesture = r16;
            r17 = r30.jsxs;
            r16 = r11.Pressable;
            r23 = r35.projectRow;
            r53 = [];
            r53[0] = r23;
            r23 = r63;
            if (!r23) { block = 1681; continue; }
            r54 = {backgroundColor: null};
            r57 = r31.hover;
            r54.backgroundColor = r57;
            r23 = r54;
          case 1681:
            r53[1] = r23;
            if (!r14) { block = 1694; continue; }
            r14 = r35.blockedRow;
          case 1694:
            r53[2] = r14;
            r54 = r36 > r1;
            if (!r54) { block = 1737; continue; }
            r14 = {paddingLeft: null};
            r23 = r28[15];
            r23 = Reflect.apply(r29, r3, [r23]);
            r23 = r23.ROW_PRESS_PADDING;
            r23 = r23 + r36;
            r14.paddingLeft = r23;
            r54 = r14;
          case 1737:
            r23 = make26863(r65);
            r14 = {style: null, onPress: null, onLayout: null, accessibilityLabel: null, accessibilityRole: null, accessibilityState: null, children: null};
            r53[3] = r54;
            r14.style = r53;
            r14.onPress = r23;
            r14.onLayout = r21;
            r21 = "drawer.view.workspaces";
            r54 = Reflect.apply(r32, r3, [r21]);
            r21 = H.globalValue("HermesInternal");
            r53 = r21.concat;
            r23 = " ";
            r21 = "";
            r21 = Reflect.apply(r53, r21, [r54, r23, r69]);
            r14.accessibilityLabel = r21;
            r21 = void 0;
            if (!r52) { block = 1821; continue; }
            r21 = void 0;
            if (!r58) { block = 1821; continue; }
            r21 = "checkbox";
          case 1821:
            r14.accessibilityRole = r21;
            r21 = void 0;
            if (!r52) { block = 1848; continue; }
            r21 = void 0;
            if (!r58) { block = 1848; continue; }
            r23 = {checked: null};
            r23.checked = r63;
            r21 = r23;
          case 1848:
            r14.accessibilityState = r21;
            r53 = r30.jsx;
            r23 = r11.View;
            r21 = {style: null, children: null};
            r54 = r35.slot;
            r21.style = r54;
            if (r52) { block = 1966; continue; }
            r62 = r30.jsx;
            r54 = r28[17];
            r57 = Reflect.apply(r29, r3, [r54]);
            if (r20) { block = 1932; continue; }
            r61 = r57.DrawerFolderClosedIcon;
            r54 = {size: 16, color: null};
            r70 = r31.projectClosed;
            r54.color = r70;
            r54 = Reflect.apply(r62, r3, [r61, r54]);
            block = 1964; continue;
          case 1932:
            r61 = r57.DrawerFolderOpenIcon;
            r57 = {size: 16, color: null};
            r70 = r31.projectOpen;
            r57.color = r70;
            r54 = Reflect.apply(r62, r3, [r61, r57]);
          case 1964:
            block = 2014; continue;
          case 1966:
            r57 = null;
            if (!r58) { block = 2011; continue; }
            r62 = r30.jsx;
            r58 = r28[16];
            r58 = Reflect.apply(r29, r3, [r58]);
            r61 = r58.DrawerSelectBox;
            r58 = {checked: null, palette: null};
            r58.checked = r63;
            r58.palette = r31;
            r57 = Reflect.apply(r62, r3, [r61, r58]);
          case 2011:
            r54 = r57;
          case 2014:
            r21.children = r54;
            r23 = Reflect.apply(r53, r3, [r23, r21]);
            r21 = [];
            r21[0] = r23;
            r23 = null;
            if (!r52) { block = 2083; continue; }
            r57 = r30.jsx;
            r53 = r28[17];
            r53 = Reflect.apply(r29, r3, [r53]);
            r54 = r53.DrawerFolderOpenIcon;
            r53 = {size: 16, color: null};
            r58 = r31.projectOpen;
            r53.color = r58;
            r23 = Reflect.apply(r57, r3, [r54, r53]);
          case 2083:
            r21[1] = r23;
            r54 = r30.jsx;
            r63 = r33[6];
            r53 = r63.default;
            r23 = {style: null, numberOfLines: 1, onLayout: null, children: null};
            r58 = r35.projectTitle;
            r57 = 16;
            r0 = H.pilot.codeexRowTitle;
            r58 = Reflect.apply(r0, r3, [r58, r57]);
            r57 = [];
            r57[0] = r58;
            r58 = {color: null};
            r61 = r24.text;
            r58.color = r61;
            r57[1] = r58;
            r23.style = r57;
            r23.onLayout = r56;
            r23.children = r69;
            r23 = Reflect.apply(r54, r3, [r53, r23]);
            r21[2] = r23;
            r53 = r26.pinned;
            r23 = null;
            if (!r53) { block = 2269; continue; }
            r56 = r30.jsx;
            r54 = r11.View;
            r53 = {style: null, children: null};
            r57 = r35.pinnedMark;
            r53.style = r57;
            r61 = r30.jsx;
            r57 = r28[18];
            r57 = Reflect.apply(r29, r3, [r57]);
            r58 = r57.IconPinFill16;
            r57 = {size: 12, color: null};
            r62 = r31.caption;
            r57.color = r62;
            r57 = Reflect.apply(r61, r3, [r58, r57]);
            r53.children = r57;
            r23 = Reflect.apply(r56, r3, [r54, r53]);
          case 2269:
            r21[3] = r23;
            r23 = null;
            if (r52) { block = 2827; continue; }
            r54 = r30.jsxs;
            r53 = r11.View;
            r52 = {style: null, children: null};
            r56 = r35.rowActions;
            r52.style = r56;
            r56 = null;
            if (!r55) { block = 2513; continue; }
            r58 = r30.jsx;
            r55 = r60.default;
            r57 = r55.View;
            r55 = {style: null, pointerEvents: null, children: null};
            r55.style = r59;
            r59 = "none";
            if (!r64) { block = 2355; continue; }
            r59 = "auto";
          case 2355:
            r55.pointerEvents = r59;
            r62 = r30.jsx;
            r59 = r33[4];
            r61 = r59.default;
            r59 = {hitSlop: 6, style: null, onPressIn: null, onPressOut: null, onPress: null, accessibilityLabel: null, accessible: null, children: null};
            r70 = make26864(r65);
            r59.style = r70;
            r70 = make26865(r3);
            r59.onPressIn = r70;
            r70 = make26866(r3);
            r59.onPressOut = r70;
            r70 = make26867(r65);
            r59.onPress = r70;
            r70 = {name: null};
            r70.name = r69;
            r69 = "drawer.workspace.more";
            r69 = Reflect.apply(r32, r3, [r69, r70]);
            r59.accessibilityLabel = r69;
            r59.accessible = r64;
            r71 = r30.jsx;
            r69 = r28[18];
            r69 = Reflect.apply(r29, r3, [r69]);
            r70 = r69.IconEllipsisOutline16;
            r69 = {size: 16, color: null};
            r72 = r31.tertiary;
            r69.color = r72;
            r69 = Reflect.apply(r71, r3, [r70, r69]);
            r59.children = r69;
            r59 = Reflect.apply(r62, r3, [r61, r59]);
            r55.children = r59;
            r56 = Reflect.apply(r58, r3, [r57, r55]);
          case 2513:
            r59 = make26857(r65);
            r55 = [];
            r55[0] = r56;
            r58 = r30.jsxs;
            r56 = r33[4];
            r57 = r56.default;
            r56 = {hitSlop: 6, style: null, onPressIn: null, onPressOut: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r61 = make26868(r65);
            r56.style = r61;
            r61 = make26869(r3);
            r56.onPressIn = r61;
            r61 = make26870(r3);
            r56.onPressOut = r61;
            r56.onPress = r59;
            r59 = "drawer.newChat.a11y";
            r59 = Reflect.apply(r32, r3, [r59]);
            r56.accessibilityLabel = r59;
            r62 = r30.jsx;
            r59 = r60.default;
            r61 = r59.View;
            r59 = {style: null, children: null};
            r59.style = r68;
            r70 = r30.jsx;
            r68 = r28[18];
            r68 = Reflect.apply(r29, r3, [r68]);
            r69 = r68.IconNewChatOutline16;
            r68 = {size: 14, color: null};
            r71 = r31.tertiary;
            r68.color = r71;
            r68 = Reflect.apply(r70, r3, [r69, r68]);
            r59.children = r68;
            r61 = Reflect.apply(r62, r3, [r61, r59]);
            r59 = [];
            r59[0] = r61;
            r62 = r30.jsx;
            r60 = r60.default;
            r61 = r60.View;
            r60 = {style: null, onLayout: null, accessible: null, children: null};
            r60.style = r67;
            r65 = make26871(r65);
            r60.onLayout = r65;
            r60.accessible = r64;
            r65 = r30.jsx;
            r64 = r63.default;
            r63 = {style: null, children: null};
            r68 = r35.newChatButtonText;
            r67 = [];
            r67[0] = r68;
            r68 = {color: null};
            r69 = r31.tertiary;
            r68.color = r69;
            r67[1] = r68;
            r63.style = r67;
            r63.children = r66;
            r63 = Reflect.apply(r65, r3, [r64, r63]);
            r60.children = r63;
            r60 = Reflect.apply(r62, r3, [r61, r60]);
            r59[1] = r60;
            r56.children = r59;
            r56 = Reflect.apply(r58, r3, [r57, r56]);
            r55[1] = r56;
            r52.children = r55;
            r23 = Reflect.apply(r54, r3, [r53, r52]);
          case 2827:
            r21[4] = r23;
            r14.children = r21;
            r14 = Reflect.apply(r17, r3, [r16, r14]);
            r10.children = r14;
            r12 = Reflect.apply(r13, r3, [r12, r10]);
            r10 = [];
            r10[0] = r12;
            r13 = r30.jsx;
            r12 = r11.View;
            r14 = void 0;
            if (!r15) { block = 2880; continue; }
            r14 = r35.dragClip;
          case 2880:
            r11 = {style: null, pointerEvents: null, children: null};
            r11.style = r14;
            r14 = "auto";
            if (!r15) { block = 2905; continue; }
            r14 = "none";
          case 2905:
            r11.pointerEvents = r14;
            r14 = r51.length;
            if (r14 > r1) { block = 2926; continue; }
            r14 = null;
            if (!r6) { block = 3556; continue; }
          case 2926:
            r17 = r30.jsx;
            r15 = r28[19];
            r15 = Reflect.apply(r29, r3, [r15]);
            r16 = r15.CollapsibleSection;
            r15 = {expanded: null, animate: null, snap: true, children: null};
            r15.expanded = r20;
            r15.animate = r19;
            r20 = r30.jsxs;
            r18 = r18.default;
            r19 = r18.Fragment;
            r23 = r30.jsx;
            r18 = r28[20];
            r18 = Reflect.apply(r29, r3, [r18]);
            r21 = r18.SessionDragList;
            r18 = {sessions: null, windowTopOffset: null, deviceId: null, activeSessionId: null, palette: null, colors: null, onOpenSession: null, onOpenMenu: null, onArchiveSession: null, onTogglePin: null, reorderEnabled: null, onReorder: null, onDragActiveChange: null, deviceOnline: null, listStale: null, lastSyncedAt: null, lineageCaptions: null, indent: null, renderStatusSlot: null, renderTimeLabel: null};
            r18.sessions = r51;
            r18.windowTopOffset = r50;
            r50 = r26.deviceId;
            r18.deviceId = r50;
            r18.activeSessionId = r49;
            r18.palette = r31;
            r18.colors = r24;
            r18.onOpenSession = r41;
            r41 = void 0;
            if (!r48) { block = 3050; continue; }
            r41 = r47;
          case 3050:
            r18.onOpenMenu = r41;
            r41 = void 0;
            if (!r46) { block = 3062; continue; }
            r41 = r45;
          case 3062:
            r18.onArchiveSession = r41;
            r41 = void 0;
            if (!r44) { block = 3074; continue; }
            r41 = r42;
          case 3074:
            r18.onTogglePin = r41;
            r42 = H.globalValue("Boolean");
            r41 = r26.workspaceId;
            if (!r41) { block = 3096; continue; }
            r41 = r43;
          case 3096:
            r41 = Reflect.apply(r42, r3, [r41]);
            r18.reorderEnabled = r41;
            r18.onReorder = r40;
            r18.onDragActiveChange = r39;
            r4 = r38 == r22;
            r39 = void 0;
            if (r4) { block = 3128; continue; }
            r39 = r38.online;
          case 3128:
            r18.deviceOnline = r39;
            r39 = H.globalValue("Boolean");
            r4 = r38 == r22;
            r37 = void 0;
            if (r4) { block = 3153; continue; }
            r37 = r38.degraded;
          case 3153:
            r37 = Reflect.apply(r39, r3, [r37]);
            r18.listStale = r37;
            r4 = r38 == r22;
            r37 = void 0;
            if (r4) { block = 3177; continue; }
            r37 = r38.syncedAt;
          case 3177:
            r18.lastSyncedAt = r37;
            r37 = r26.lineageCaptions;
            r18.lineageCaptions = r37;
            r18.indent = r36;
            r36 = r28[21];
            r36 = Reflect.apply(r29, r3, [r36]);
            r36 = r36.statusSlotRendererFor;
            r24 = r24.textSecondary;
            r24 = Reflect.apply(r36, r3, [r24]);
            r18.renderStatusSlot = r24;
            r24 = r28[22];
            r24 = Reflect.apply(r29, r3, [r24]);
            r24 = r24.timeLabelRendererFor;
            r24 = Reflect.apply(r24, r3, [r32]);
            r18.renderTimeLabel = r24;
            r18 = Reflect.apply(r23, r3, [r21, r18]);
            r21 = [];
            r21[0] = r18;
            r22 = null;
            if (!r6) { block = 3526; continue; }
            r24 = r30.jsx;
            r18 = r33[4];
            r23 = r18.default;
            r18 = {style: null, onPress: null, onLayout: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
            r35 = r35.sessionOverflowButton;
            r18.style = r35;
            r18.onPress = r34;
            r18.onLayout = r27;
            r27 = {expanded: null};
            r27.expanded = r25;
            r18.accessibilityState = r27;
            if (r25) { block = 3370; continue; }
            r27 = {count: null};
            r26 = r26.sessions;
            r26 = r26.length;
            r6 = r33[9];
            r0 = r26 - r6;
            r27.count = r0;
            r26 = "drawer.expandMore";
            r26 = Reflect.apply(r32, r3, [r26, r27]);
            block = 3379; continue;
          case 3370:
            r27 = "drawer.collapseA11y";
            r26 = Reflect.apply(r32, r3, [r27]);
          case 3379:
            r18.accessibilityLabel = r26;
            r34 = r26;
            r27 = r30.jsx;
            r26 = r28[23];
            r26 = Reflect.apply(r29, r3, [r26]);
            r26 = r26.SpringRotate;
            r1 = 0;
            if (!r25) { block = 3414; continue; }
            r1 = 180;
          case 3414:
            r25 = {degrees: null, children: null};
            r25.degrees = r1;
            r30 = r30.jsx;
            r28 = r28[18];
            r28 = Reflect.apply(r29, r3, [r28]);
            r29 = r28.IconChevronDownOutline14;
            r28 = {size: 14, color: null};
            r31 = r31.tertiary;
            r28.color = r31;
            r28 = Reflect.apply(r30, r3, [r29, r28]);
            r25.children = r28;
            r25 = Reflect.apply(r27, r3, [r26, r25]);
            r28 = [];
            r28[0] = r34;
            r28[1] = r25;
            r28[2] = r31;
            r26 = r33[2];
            r27 = r33[3];
            r29 = H.pilot.codeexGroupDisclosure;
            r25 = Reflect.apply(r29, r3, [r26, r27, r28]);
            r18.children = r25;
            r22 = Reflect.apply(r24, r3, [r23, r18]);
          case 3526:
            r18 = {children: null};
            r21[1] = r22;
            r18.children = r21;
            r18 = Reflect.apply(r20, r3, [r19, r18]);
            r15.children = r18;
            r14 = Reflect.apply(r17, r3, [r16, r15]);
          case 3556:
            r11.children = r14;
            r11 = Reflect.apply(r13, r3, [r12, r11]);
            r10[1] = r11;
            r7.children = r10;
            r7 = Reflect.apply(r9, r3, [r8, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F26853
  function make26853(env) {
    return H.capture(function fn26853(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      const get_activeSessionId = value.activeSessionId;
      return get_sessionId === get_activeSessionId;
    }, env);
  }

  // F26854
  function make26854(env) {
    return H.capture(function fn26854() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[9];
            if (r2) { block = 49; continue; }
            r2 = r3[2];
            if (r2) { block = 49; continue; }
            r2 = r3[0];
            r4 = r2.sessions;
            r2 = r4.slice;
            r5 = env.p;
            r1 = r5[9];
            r0 = 0;
            r2 = Reflect.apply(r2, r4, [r0, r1]);
            block = 59; continue;
          case 49:
            r3 = r3[0];
            r2 = r3.sessions;
          case 59:
            return r2;
        }
      }
    }, env);
  }

  // F26855
  function make26855(env) {
    return H.capture(function fn26855() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = env;
      r6 = r7[15];
      r11 = r7[16];
      if (!(r6)) {
        r8 = r7[1];
        r1 = 0;
        if (r8) {
          r1 = 1;
        }
        r11.value = r1;
        r6 = r7[17];
        r0 = 0;
        if (r8) {
          r0 = 1;
        }
        r6.value = r0;
        r3 = void 0;
        return r3;
      }
      r10 = env.p;
      r8 = r10[5];
      r12 = r8.withTiming;
      r6 = r7[1];
      r0 = 0;
      r1 = 0;
      if (r6) {
        r1 = 1;
      }
      r9 = {duration: null};
      r5 = r10[10];
      r9.duration = r5;
      r3 = void 0;
      r9 = Reflect.apply(r12, r3, [r1, r9]);
      r11.value = r9;
      r7 = r7[17];
      if (!(r6)) {
        r9 = r8.withTiming;
        r6 = {duration: null};
        r6.duration = r5;
        r6 = Reflect.apply(r9, r3, [r0, r6]);
      } else {
        r9 = r8.withDelay;
        r4 = r10[11];
        r10 = r8.withTiming;
        r8 = {duration: null};
        r8.duration = r5;
        r0 = 1;
        r8 = Reflect.apply(r10, r3, [r0, r8]);
        r6 = Reflect.apply(r9, r3, [r4, r8]);
      }
      r7.value = r6;
      return r3;
    }, env);
  }

  // F26856 · onChatLabelLayout
  function make26856(env) {
    return H.capture(function onChatLabelLayout(arg1) {
    }, env);
  }

  // F26857 · pressNewChat
  function make26857(env) {
    return H.capture(function pressNewChat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = arg1;
      r2 = r3.stopPropagation;
      r2 = Reflect.apply(r2, r3, []);
      r2 = r1[1];
      if (!(r2)) {
        r2 = r1[4];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
      }
      r1 = r1[6];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F26858
  function make26858(env) {
    return H.capture(function fn26858(arg1, arg2, arg3) {
      const value = env[22];
      const get_current = value.current;
      return Reflect.apply(get_current, value, [arg1, arg2, arg3]);
    }, env);
  }

  // F26859
  function make26859(env) {
    return H.capture(function fn26859(arg1, arg2) {
      const value = env[23];
      const get_current = value.current;
      return Reflect.apply(get_current, value, [arg1, arg2]);
    }, env);
  }

  // F26860
  function make26860(env) {
    return H.capture(function fn26860(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[24];
      r3 = r4.current;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = arg1;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F26861
  function make26861(env) {
    return H.capture(function fn26861(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[25];
      r3 = r4.current;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = arg1;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F26862
  function make26862(env) {
    return H.capture(function fn26862(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r3 = r4[0];
      r2 = r3.workspaceId;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r7 = r4[7];
      r1 = null;
      r1 = r7 == r1;
      r2 = void 0;
      if (!(r1)) {
        r6 = arg1;
        r13 = arg2;
        r5 = r3.workspaceId;
        r8 = env.p;
        r9 = r8[0];
        r8 = r8[1];
        r8 = r8[12];
        r8 = Reflect.apply(r9, r0, [r8]);
        r9 = r8.reorderAnchor;
        r12 = r4[2];
        r4 = r4[13];
        r11 = r4.length;
        r15 = void 0;
        r14 = r3;
        r12 = Reflect.apply(r9, r15, [r14, r13, r12, r11]);
        r11 = r3.deviceId;
        r14 = r5;
        r13 = r6;
        r2 = Reflect.apply(r7, r15, [r14, r13, r12, r11]);
      }
      return r2;
    }, env);
  }

  // F26863 · pressProjectRow
  function make26863(env) {
    return H.capture(function pressProjectRow() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r1 = r3[9];
            if (!r1) { block = 17; continue; }
            r6 = r3[11];
            if (r6) { block = 29; continue; }
          case 17:
            r1 = r3[4];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, []);
            return r0;
          case 29:
            r0 = r3[10];
            r1 = env.p;
            r2 = r1[0];
            r1 = r1[1];
            if (r0) { block = 106; continue; }
            r4 = r1[11];
            r0 = void 0;
            r4 = Reflect.apply(r2, r0, [r4]);
            r5 = r4.toggleDrawerWorkspace;
            r4 = {workspaceId: null, deviceId: null, name: null};
            r4.workspaceId = r6;
            r6 = r3[0];
            r6 = r6.deviceId;
            r4.deviceId = r6;
            r6 = r3[12];
            r4.name = r6;
            r4 = Reflect.apply(r5, r0, [r4]);
            return r0;
          case 106:
            r1 = r1[14];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r2 = r1.showToast;
            r1 = {text: null, tone: "warn"};
            r4 = r3[8];
            r3 = "drawer.select.blockedBySession";
            r3 = Reflect.apply(r4, r0, [r3]);
            r1.text = r3;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
        }
      }
    }, env);
  }

  // F26864 · style
  function make26864(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[17];
      r2 = r0.rowActionBtn;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[3];
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F26865 · onPressIn
  function make26865(env) {
    return H.capture(function onPressIn(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F26866 · onPressOut
  function make26866(env) {
    return H.capture(function onPressOut(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F26867 · onPress
  function make26867(env) {
    return H.capture(function onPress(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      Reflect.apply(get_stopPropagation, arg1, []);
      const value = env[5];
      const value2 = {x: null, y: null};
      const get_nativeEvent = arg1.nativeEvent;
      const get_pageX = get_nativeEvent.pageX;
      value2.x = get_pageX;
      const get_nativeEvent2 = arg1.nativeEvent;
      const get_pageY = get_nativeEvent2.pageY;
      value2.y = get_pageY;
      value(value2);
      return void 0;
    }, env);
  }

  // F26868 · style
  function make26868(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[17];
      r2 = r0.newChatButton;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[3];
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F26869 · onPressIn
  function make26869(env) {
    return H.capture(function onPressIn(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F26870 · onPressOut
  function make26870(env) {
    return H.capture(function onPressOut(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F26871 · onLayout
  function make26871(env) {
    return H.capture(function onLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = r2[21];
      r4 = arg1;
      r4 = r4.nativeEvent;
      r4 = r4.layout;
      r4 = r4.width;
      r0 = 4;
      r4 = r4 + r0;
      if (!(typeof r3 === "function")) {
        r9 = "Trying to call a non-function";
        r3 = H.invalid(r9);
      }
      r6 = env.p;
      r7 = r6[12];
      r5 = r7.set;
      r3 = r2[18];
      r3 = Reflect.apply(r5, r7, [r3, r4]);
      r3 = r2[19];
      r3.value = r4;
      r3 = r2[20];
      r4 = r3.value;
      r0 = 0;
      if (!(!(r4 === r0))) {
        r4 = r2[14];
        r0 = 1;
        r1 = false;
        r2 = r0;
        if (!(!(r4 === r1))) {
          r4 = r6[5];
          r5 = r4.withTiming;
          r4 = {duration: null};
          r1 = r6[10];
          r4.duration = r1;
          r1 = void 0;
          r2 = Reflect.apply(r5, r1, [r0, r4]);
        }
        r3.value = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F33937 · DrawerWorkspaceGroupTsx1
  function make33937(env) {
    return H.capture(function DrawerWorkspaceGroupTsx1() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      return value;
    }, env);
  }

  // F33938 · DrawerWorkspaceGroupTsx2
  function make33938(env) {
    return H.capture(function DrawerWorkspaceGroupTsx2() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      return value;
    }, env);
  }

  // F33939 · DrawerWorkspaceGroupTsx3
  function make33939(env) {
    return H.capture(function DrawerWorkspaceGroupTsx3() {
      const value = {opacity: null, transform: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      const value3 = {translateX: null};
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value4 = env[1];
      const get_value2 = value4.value;
      const value5 = Reflect.apply(get_max, global_Math, [0, get_value2]);
      const value6 = env[2];
      const get_value3 = value6.value;
      const value7 = 1 - get_value3;
      const value8 = value5 * value7;
      value3.translateX = value8;
      const value9 = [];
      value9[0] = value3;
      value.transform = value9;
      return value;
    }, env);
  }

  return make2350(void 0);
};
