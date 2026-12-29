// Metro 2707 · useTabletLayout
module.exports = function(H) {
  // F2708
  function make2708(env) {
    return H.capture(function module2707(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make17994(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TabletLayout = make17995(scope);
      exports.useTabletLayout = make17993(scope);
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const value10 = [];
      scope[6] = value10;
      scope[7] = make17996(void 0);
      const get_default3 = value4.default;
      const get_createContext = get_default3.createContext;
      const value11 = Reflect.apply(get_createContext, get_default3, [null]);
      scope[8] = value11;
      const value12 = {code: "(function TabletLayoutTsx1(){let[right]=this.__closure;return right.value<=0.0005;})"};
      scope[10] = value12;
      const value13 = {code: "(function TabletLayoutTsx2(closed,wasClosed){let[preserveSplitOnFold,runOnJS,setDraggedSplit]=this.__closure;if(closed&&wasClosed===false&&preserveSplitOnFold.value===0)runOnJS(setDraggedSplit)(null);})"};
      scope[11] = value13;
      return void 0;
    }, env);
  }

  // F17993 · useTabletLayout
  function make17993(env) {
    return H.capture(function useTabletLayout() {
      const value = env[2];
      const get_default = value.default;
      const get_useContext = get_default.useContext;
      const value2 = env[8];
      return Reflect.apply(get_useContext, get_default, [value2]);
    }, env);
  }

  // F17994 · ActiveRightPanel
  function make17994(env) {
    return H.capture(function ActiveRightPanel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r3 = env;
      r4 = H.scope(null);
      r6 = arg1;
      r5 = r6.deviceGroups;
      r4[0] = r5;
      r10 = r6.deviceApis;
      r9 = r6.api;
      r13 = r6.gesture;
      r11 = r6.localChatOpen;
      r16 = r6.activeSessionId;
      r14 = r6.activeDeviceId;
      r8 = r6.activeChatCwd;
      r0 = void 0;
      r4[1] = r0;
      r4[2] = r0;
      r4[3] = r0;
      r4[4] = r0;
      r4[5] = r0;
      r4[6] = r0;
      r7 = r3[0];
      r6 = r3[1];
      r12 = r6[5];
      r12 = Reflect.apply(r7, r0, [r12]);
      r12 = r12.useActiveChat;
      r12 = Reflect.apply(r12, r0, []);
      r1 = null;
      r17 = null;
      if (!(r11)) {
        r2 = r12 == r1;
        r15 = void 0;
        if (!(r2)) {
          r15 = r12.sessionId;
        }
        if (!(!(r15 == r1))) {
          r15 = r16;
        }
        if (!(!(r15 == r1))) {
          r15 = null;
        }
        r17 = r15;
      }
      r4[1] = r17;
      r16 = null;
      if (!(r11)) {
        r2 = r12 == r1;
        r11 = void 0;
        if (!(r2)) {
          r11 = r12.deviceId;
        }
        if (!(!(r11 == r1))) {
          r11 = r14;
        }
        if (!(!(r11 == r1))) {
          r11 = null;
        }
        r16 = r11;
      }
      r4[2] = r16;
      r2 = r12 == r1;
      r11 = void 0;
      if (!(r2)) {
        r12 = r12.newSession;
        r2 = r12 == r1;
        r11 = void 0;
        if (!(r2)) {
          r11 = r12.cwd;
        }
      }
      if (!(!(r11 == r1))) {
        r11 = r8;
      }
      if (!(!(r11 == r1))) {
        r11 = null;
      }
      r4[3] = r11;
      r8 = r3[2];
      r15 = r8.default;
      r14 = r15.useMemo;
      r12 = [];
      r12[0] = r17;
      r12[1] = r16;
      r12[2] = r11;
      r12[3] = r5;
      r11 = make28504(r4);
      r11 = Reflect.apply(r14, r15, [r11, r12]);
      r2 = r11 == r1;
      r16 = void 0;
      if (!(r2)) {
        r16 = r11.sessionId;
      }
      r4[4] = r16;
      r2 = r11 == r1;
      r15 = void 0;
      if (!(r2)) {
        r15 = r11.deviceId;
      }
      r4[5] = r15;
      r2 = r11 == r1;
      r14 = void 0;
      if (!(r2)) {
        r14 = r11.cwd;
      }
      r4[6] = r14;
      r12 = r8.default;
      r11 = r12.useMemo;
      r8 = [];
      r8[0] = r16;
      r8[1] = r15;
      r8[2] = r14;
      r4 = make28505(r4);
      r12 = Reflect.apply(r11, r12, [r4, r8]);
      r4 = r6[6];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = r4.useDrawerDevices;
      if (!(!(r5 == r1))) {
        r5 = [];
      }
      r11 = Reflect.apply(r4, r0, [r5]);
      r8 = r3[5];
      r5 = r8.jsx;
      r3 = r6[7];
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = r3.DrawerSwipeGestureContext;
      r4 = r3.Provider;
      r3 = {value: null, children: null};
      r3.value = r13;
      r8 = r8.jsx;
      r6 = r6[8];
      r6 = Reflect.apply(r7, r0, [r6]);
      r7 = r6.RightPanel;
      r6 = {activeChat: null, devices: null, deviceApis: null, api: null};
      r6.activeChat = r12;
      r6.devices = r11;
      r6.deviceApis = r10;
      r6.api = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r3.children = r6;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r3;
    }, env);
  }

  // F17995 · TabletLayout
  function make17995(env) {
    return H.capture(function TabletLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = H.scope(env);
            r10 = arg1;
            r26 = r10.api;
            r20[0] = r26;
            r21 = r10.compact;
            r9 = r10.immersive;
            r4 = void 0;
            if (!(r9 === r4)) { block = 35; continue; }
            r9 = false;
          case 35:
            r62 = r10.deviceGroups;
            r20[1] = r62;
            r61 = r10.deviceApis;
            r20[2] = r61;
            r60 = r10.deviceLoading;
            r59 = r10.onReorderDevice;
            r58 = r10.onReorderWorkspace;
            r57 = r10.onReorderSession;
            r56 = r10.collapsed;
            r55 = r10.onOpenSession;
            r38 = r10.swipeDisabled;
            if (!(r38 === r4)) { block = 103; continue; }
            r38 = false;
          case 103:
            r46 = r10.drawerSwipeDisabled;
            if (!(r46 === r4)) { block = 115; continue; }
            r46 = false;
          case 115:
            r20[3] = r46;
            r54 = r10.onNewInWorkspace;
            r53 = r10.onAddWorkspace;
            r48 = r10.refreshKey;
            r52 = r10.activeSessionId;
            if (!(r52 === r4)) { block = 149; continue; }
            r52 = null;
          case 149:
            r20[4] = r52;
            r51 = r10.activeDeviceId;
            if (!(r51 === r4)) { block = 165; continue; }
            r51 = null;
          case 165:
            r20[5] = r51;
            r11 = r10.activeChatCwd;
            if (!(r11 === r4)) { block = 181; continue; }
            r11 = null;
          case 181:
            r20[6] = r11;
            r50 = r10.localChatOpen;
            if (!(r50 === r4)) { block = 197; continue; }
            r50 = false;
          case 197:
            r33 = env;
            r20[7] = r50;
            r49 = r10.onCloseSession;
            r45 = r10.children;
            r20[8] = r4;
            r20[9] = r4;
            r20[10] = r4;
            r20[11] = r4;
            r20[12] = r4;
            r20[13] = r4;
            r20[14] = r4;
            r20[15] = r4;
            r20[16] = r4;
            r20[17] = r4;
            r20[18] = r4;
            r20[19] = r4;
            r20[20] = r4;
            r20[21] = r4;
            r20[22] = r4;
            r20[23] = r4;
            r20[24] = r4;
            r20[25] = r4;
            r20[26] = r4;
            r20[27] = r4;
            r20[28] = r4;
            r20[29] = r4;
            r20[30] = r4;
            r30 = r33[0];
            r29 = r33[1];
            r10 = r29[9];
            r10 = Reflect.apply(r30, r4, [r10]);
            r12 = r10.useActionTraceRegion;
            r10 = "tablet";
            r10 = Reflect.apply(r12, r4, [r10]);
            r10 = r29[10];
            r10 = Reflect.apply(r30, r4, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r4, []);
            r44 = r10.colors;
            r10 = r29[11];
            r10 = Reflect.apply(r30, r4, [r10]);
            r10 = r10.useWindowSize;
            r10 = Reflect.apply(r10, r4, []);
            r36 = r10.width;
            r20[8] = r36;
            r19 = r10.height;
            r10 = r29[12];
            r10 = Reflect.apply(r30, r4, [r10]);
            r10 = r10.useFoldGuide;
            r10 = Reflect.apply(r10, r4, []);
            r12 = r29[13];
            r12 = Reflect.apply(r30, r4, [r12]);
            r12 = r12.useShellFoldBands;
            r10 = r10.vertical;
            r47 = Reflect.apply(r12, r4, [r10, r36]);
            r20[9] = r47;
            r10 = r29[14];
            r10 = Reflect.apply(r30, r4, [r10]);
            r12 = r10.sidebarWidthFor;
            r10 = r47.sidebar;
            r35 = Reflect.apply(r12, r4, [r36, r10]);
            r20[10] = r35;
            r27 = r21;
            if (r21) { block = 487; continue; }
            r27 = r9;
          case 487:
            r20[11] = r27;
            r9 = globalThis;
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r0 = 0;
            if (r27) { block = 521; continue; }
            r12 = r36 - r35;
            r63 = Reflect.apply(r9, r10, [r0, r12]);
            block = 527; continue;
          case 521:
            r63 = Reflect.apply(r9, r10, [r0, r36]);
          case 527:
            r20[12] = r63;
            r3 = 3;
            r3 = r36 / r3;
            r20[13] = r3;
            r10 = r33[2];
            r9 = r10.useState;
            r7 = null;
            r9 = Reflect.apply(r9, r4, [r7]);
            r14 = r9;
            r12 = H.begin(r14);
            r9 = r14;
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r9 = r12;
            r5 = r9 === r4;
            r9 = void 0;
            if (r5) { block = 586; continue; }
            r9 = r13;
          case 586:
            r20[14] = r9;
            r13 = void 0;
            if (r5) { block = 620; continue; }
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r15 = r12;
            r6 = r15 === r4;
            r13 = void 0;
            r5 = r6;
            if (r6) { block = 620; continue; }
            r13 = r14;
            r5 = r6;
          case 620:
            r20[15] = r13;
            if (r5) { block = 630; continue; }
            H.close(r12, false);
          case 630:
            r14 = r10.useMemo;
            r12 = [];
            r12[0] = r9;
            r12[1] = r63;
            r12[2] = r3;
            r12[3] = r36;
            r9 = r47.split;
            r12[4] = r9;
            r9 = make28506(r20);
            r16 = Reflect.apply(r14, r4, [r9, r12]);
            r22 = r33[4];
            r9 = r22.useSharedValue;
            r25 = Reflect.apply(r9, r4, [r0]);
            r20[16] = r25;
            r9 = r22.useSharedValue;
            r14 = Reflect.apply(r9, r4, [r0]);
            r20[17] = r14;
            r12 = r10.useRef;
            r9 = r29[15];
            r9 = Reflect.apply(r30, r4, [r9]);
            r9 = r9.initialWideLayoutMemory;
            r9 = Reflect.apply(r9, r4, [r21, r36, r19]);
            r12 = Reflect.apply(r12, r4, [r9]);
            r9 = r22.useSharedValue;
            r18 = Reflect.apply(r9, r4, [r0]);
            r9 = r22.useSharedValue;
            r42 = Reflect.apply(r9, r4, [r16]);
            r20[18] = r42;
            r15 = r22.useSharedValue;
            r9 = {width: null, sidebarWidth: null, maxChatWidth: null, compact: null};
            r9.width = r36;
            r9.sidebarWidth = r35;
            r9.maxChatWidth = r63;
            r9.compact = r27;
            r41 = Reflect.apply(r15, r4, [r9]);
            r15 = r10.useRef;
            r9 = {width: null, sidebarWidth: null, maxChatWidth: null, compact: null};
            r9.width = r36;
            r9.sidebarWidth = r35;
            r9.maxChatWidth = r63;
            r9.compact = r27;
            r9 = Reflect.apply(r15, r4, [r9]);
            r15 = r9.current;
            r15 = r15.width;
            if (!(r15 === r36)) { block = 879; continue; }
            r15 = r9.current;
            r15 = r15.sidebarWidth;
            if (!(r15 === r35)) { block = 879; continue; }
            r15 = r9.current;
            r15 = r15.compact;
            if (r15 === r27) { block = 937; continue; }
          case 879:
            r15 = {width: null, sidebarWidth: null, maxChatWidth: null, compact: null};
            r15.width = r36;
            r15.sidebarWidth = r35;
            r15.maxChatWidth = r63;
            r15.compact = r27;
            r9.current = r15;
            r15 = r29[16];
            r15 = Reflect.apply(r30, r4, [r15]);
            r15 = r15.pushShared;
            r9 = r9.current;
            r9 = Reflect.apply(r15, r4, [r41, r9]);
          case 937:
            r9 = r22.useSharedValue;
            r70 = Reflect.apply(r9, r4, [r0]);
            r9 = r22.useSharedValue;
            r69 = Reflect.apply(r9, r4, [r0]);
            r9 = r22.useSharedValue;
            r68 = Reflect.apply(r9, r4, [r16]);
            r9 = r22.useSharedValue;
            r5 = false;
            r67 = Reflect.apply(r9, r4, [r5]);
            r9 = r22.useSharedValue;
            r66 = Reflect.apply(r9, r4, [r0]);
            r20[19] = r66;
            r9 = r22.useSharedValue;
            r6 = true;
            r40 = Reflect.apply(r9, r4, [r6]);
            r9 = r22.useSharedValue;
            r15 = Reflect.apply(r9, r4, [r0]);
            r20[20] = r15;
            r9 = r22.useSharedValue;
            r32 = Reflect.apply(r9, r4, [r0]);
            r20[21] = r32;
            r9 = r22.useSharedValue;
            r65 = Reflect.apply(r9, r4, [r0]);
            r20[22] = r65;
            r23 = r10.useEffect;
            r17 = [];
            r17[0] = r46;
            r17[1] = r65;
            r9 = make28507(r20);
            r9 = Reflect.apply(r23, r4, [r9, r17]);
            r9 = r22.useSharedValue;
            r64 = Reflect.apply(r9, r4, [r0]);
            r9 = r22.useSharedValue;
            r2 = 1;
            r39 = Reflect.apply(r9, r4, [r2]);
            r20[23] = r39;
            r23 = r10.useCallback;
            r17 = [];
            r9 = make28508(r33);
            r43 = Reflect.apply(r23, r4, [r9, r17]);
            r20[24] = r43;
            r23 = r10.useCallback;
            r17 = [];
            r9 = make28509(r33);
            r28 = Reflect.apply(r23, r4, [r9, r17]);
            r20[25] = r28;
            r23 = r10.useCallback;
            r17 = [];
            r17[0] = r42;
            r9 = make28510(r20);
            r23 = Reflect.apply(r23, r4, [r9, r17]);
            r9 = r10.useState;
            r17 = Reflect.apply(r9, r4, [r5]);
            r24 = r17;
            r9 = H.begin(r24);
            r17 = r24;
            step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
            r31 = r9;
            r6 = r31 === r4;
            r34 = void 0;
            if (r6) { block = 1212; continue; }
            r34 = r17;
          case 1212:
            r17 = void 0;
            if (r6) { block = 1242; continue; }
            step = H.next(r9); if (step) { r24 = step.value; } else { r9 = r24 = void 0; };
            r31 = r9;
            r8 = r31 === r4;
            r17 = void 0;
            r6 = r8;
            if (r8) { block = 1242; continue; }
            r17 = r24;
            r6 = r8;
          case 1242:
            r20[26] = r17;
            if (r6) { block = 1252; continue; }
            H.close(r9, false);
          case 1252:
            r9 = r10.useState;
            r31 = Reflect.apply(r9, r4, [r5]);
            r24 = r31;
            r9 = H.begin(r24);
            r31 = r24;
            step = H.next(r9); if (step) { r31 = step.value; } else { r9 = r31 = void 0; };
            r37 = r9;
            r6 = r37 === r4;
            r71 = void 0;
            if (r6) { block = 1290; continue; }
            r71 = r31;
          case 1290:
            r20[27] = r71;
            r37 = void 0;
            if (r6) { block = 1324; continue; }
            step = H.next(r9); if (step) { r24 = step.value; } else { r9 = r24 = void 0; };
            r31 = r9;
            r8 = r31 === r4;
            r37 = void 0;
            r6 = r8;
            if (r8) { block = 1324; continue; }
            r37 = r24;
            r6 = r8;
          case 1324:
            if (r6) { block = 1330; continue; }
            H.close(r9, false);
          case 1330:
            r9 = r22.useSharedValue;
            r24 = Reflect.apply(r9, r4, [r5]);
            r20[28] = r24;
            r9 = r10.useRef;
            r9 = Reflect.apply(r9, r4, [r16]);
            r31 = r9.current;
            if (r31 === r16) { block = 1390; continue; }
            r9.current = r16;
            r9 = r29[16];
            r9 = Reflect.apply(r30, r4, [r9]);
            r9 = r9.pushShared;
            r9 = Reflect.apply(r9, r4, [r42, r16]);
          case 1390:
            r9 = r29[15];
            r9 = Reflect.apply(r30, r4, [r9]);
            r16 = r9.trackWideLayout;
            r76 = r12.current;
            r77 = void 0;
            r75 = r21;
            r74 = r34;
            r73 = r36;
            r72 = r19;
            r31 = Reflect.apply(r16, r77, [r76, r75, r74, r73, r72]);
            r9 = r31.memory;
            r12.current = r9;
            r9 = r31.rotated;
            if (!r9) { block = 1470; continue; }
            r9 = r29[16];
            r9 = Reflect.apply(r30, r4, [r9]);
            r9 = r9.pushShared;
            r9 = Reflect.apply(r9, r4, [r18, r0]);
          case 1470:
            r12 = r31.action;
            r9 = "save";
            if (r12 === r9) { block = 1603; continue; }
            r12 = r31.action;
            r9 = "restore";
            if (!(r12 === r9)) { block = 1650; continue; }
            r9 = r29[16];
            r9 = Reflect.apply(r30, r4, [r9]);
            r9 = r9.pushShared;
            r9 = Reflect.apply(r9, r4, [r18, r0]);
            r9 = r29[16];
            r9 = Reflect.apply(r30, r4, [r9]);
            r9 = r9.pushShared;
            r12 = false;
            r12 = false;
            r12 = false;
            r1 = 0;
            if (!r12) { block = 1549; continue; }
            r1 = r2;
          case 1549:
            r9 = Reflect.apply(r9, r4, [r14, r1]);
            r9 = r29[16];
            r9 = Reflect.apply(r30, r4, [r9]);
            r9 = r9.pushShared;
            r12 = false;
            r12 = false;
            r12 = false;
            r1 = 0;
            if (!r12) { block = 1584; continue; }
            r1 = r2;
          case 1584:
            r9 = Reflect.apply(r9, r4, [r15, r1]);
            r9 = false;
            r9 = false;
            r9 = false;
            r9 = Reflect.apply(r17, r4, [r9]);
            block = 1650; continue;
          case 1603:
            r9 = r29[16];
            r9 = Reflect.apply(r30, r4, [r9]);
            r9 = r9.pushShared;
            r9 = Reflect.apply(r9, r4, [r18, r2]);
            r9 = r29[16];
            r9 = Reflect.apply(r30, r4, [r9]);
            r9 = r9.pushShared;
            r9 = Reflect.apply(r9, r4, [r14, r0]);
            r9 = Reflect.apply(r17, r4, [r5]);
          case 1650:
            r16 = r10.useCallback;
            r12 = [];
            r12[0] = r25;
            r12[1] = r14;
            r9 = make28511(r20);
            r19 = Reflect.apply(r16, r4, [r9, r12]);
            r16 = r10.useCallback;
            r12 = [];
            r12[0] = r25;
            r12[1] = r14;
            r12[2] = r15;
            r12[3] = r24;
            r12[4] = r43;
            r12[5] = r28;
            r9 = make28512(r20);
            r9 = Reflect.apply(r16, r4, [r9, r12]);
            r20[29] = r9;
            r16 = r10.useMemo;
            r12 = [];
            r12[0] = r71;
            r12[1] = r9;
            r12[2] = r39;
            r9 = make28513(r20);
            r9 = Reflect.apply(r16, r4, [r9, r12]);
            r12 = r29[13];
            r12 = Reflect.apply(r30, r4, [r12]);
            r16 = r12.useTabletSwipeGesture;
            r12 = {leftOut: null, right: null, chatW: null, gestureStartLeft: null, gestureStartRight: null, gestureStartChatW: null, resizing: null, viewportH: null, gestureSettled: null, handleOpacity: null, dragActive: null, drawerOff: null, manualDecided: null, fullscreenPreferred: null, sidebarWidth: null, maxChatWidth: null, minChatWidth: null, width: null, fold: null, drawerSwipeDisabled: null, openFreeze: null, scheduleRelease: null, commitSplit: null, settle: null};
            r12.leftOut = r25;
            r12.right = r14;
            r12.chatW = r42;
            r12.gestureStartLeft = r70;
            r12.gestureStartRight = r69;
            r12.gestureStartChatW = r68;
            r12.resizing = r67;
            r12.viewportH = r66;
            r12.gestureSettled = r40;
            r12.handleOpacity = r15;
            r12.dragActive = r32;
            r12.drawerOff = r65;
            r12.manualDecided = r64;
            r12.fullscreenPreferred = r24;
            r12.sidebarWidth = r35;
            r12.maxChatWidth = r63;
            r12.minChatWidth = r3;
            r12.width = r36;
            r47 = r47.split;
            r12.fold = r47;
            r12.drawerSwipeDisabled = r46;
            r12.openFreeze = r43;
            r12.scheduleRelease = r28;
            r12.commitSplit = r23;
            r12.settle = r19;
            r16 = Reflect.apply(r16, r4, [r12]);
            r23 = r16.gesture;
            r20[30] = r23;
            r12 = r16.surfaceGesture;
            r16 = r16.disabledGesture;
            r19 = r29[19];
            r19 = Reflect.apply(r30, r4, [r19]);
            r28 = r19.useTabletLayoutMotion;
            r19 = {leftOut: null, right: null, chatW: null, metrics: null, handleOpacity: null, dragActive: null, gestureSettled: null, cardSettled: null, setSidebarHidden: null};
            r19.leftOut = r25;
            r19.right = r14;
            r19.chatW = r42;
            r19.metrics = r41;
            r19.handleOpacity = r15;
            r19.dragActive = r32;
            r19.gestureSettled = r40;
            r19.cardSettled = r39;
            r19.setSidebarHidden = r37;
            r37 = Reflect.apply(r28, r4, [r19]);
            r19 = r37.trackStyle;
            r39 = r37.contentStyle;
            r28 = r37.rightColumnStyle;
            r42 = r37.handleStyle;
            r40 = r10.useEffect;
            r37 = [];
            r37[0] = r23;
            r37[1] = r27;
            r37[2] = r32;
            r32 = make28514(r20);
            r32 = Reflect.apply(r40, r4, [r32, r37]);
            r32 = r10.useRef;
            r37 = Reflect.apply(r32, r4, [r21]);
            r32 = r21;
            if (!r32) { block = 2057; continue; }
            r40 = r37.current;
            r32 = !r40;
          case 2057:
            r37.current = r21;
            if (!r32) { block = 2075; continue; }
            r31 = r31.rotated;
            if (r31) { block = 2097; continue; }
          case 2075:
            if (!r27) { block = 2149; continue; }
            if (r21) { block = 2149; continue; }
            if (!r34) { block = 2149; continue; }
            r14.value = r0;
            r17 = Reflect.apply(r17, r4, [r5]);
            block = 2149; continue;
          case 2097:
            r17 = r29[15];
            r17 = Reflect.apply(r30, r4, [r17]);
            r21 = r17.resetWideLayoutOnCompact;
            r17 = {leftOut: null, right: null, fullscreenPreferred: null, handleOpacity: null};
            r17.leftOut = r25;
            r17.right = r14;
            r17.fullscreenPreferred = r24;
            r17.handleOpacity = r15;
            r15 = make28515(r20);
            r15 = Reflect.apply(r21, r4, [r17, r15]);
          case 2149:
            r15 = r22.useAnimatedReaction;
            r21 = r33[10];
            r17 = [];
            r17[0] = r21;
            r17[1] = r14;
            r14 = H.scope(null);
            r14[0] = r4;
            r25 = r17;
            r21 = H.begin(r25);
            r17 = r25;
            step = H.next(r21); if (step) { r24 = step.value; } else { r21 = r24 = void 0; };
            r17 = r21;
            r5 = r17 === r4;
            r17 = void 0;
            if (r5) { block = 2209; continue; }
            r17 = r24;
          case 2209:
            r24 = void 0;
            if (r5) { block = 2239; continue; }
            step = H.next(r21); if (step) { r25 = step.value; } else { r21 = r25 = void 0; };
            r31 = r21;
            r6 = r31 === r4;
            r24 = void 0;
            r5 = r6;
            if (r6) { block = 2239; continue; }
            r24 = r25;
            r5 = r6;
          case 2239:
            r14[0] = r24;
            if (r5) { block = 2249; continue; }
            H.close(r21, false);
          case 2249:
            r14 = make34842(r14);
            r21 = [];
            r21[0] = r24;
            r14.__closure = r21;
            r0 = 14766045819287.0;
            r14.__workletHash = r0;
            r14.__initData = r17;
            r21 = r33[11];
            r17 = [];
            r17[0] = r21;
            r17[1] = r18;
            r18 = r22.runOnJS;
            r17[2] = r18;
            r17[3] = r13;
            r13 = H.scope(null);
            r13[0] = r4;
            r13[1] = r4;
            r13[2] = r4;
            r31 = r17;
            r18 = H.begin(r31);
            r17 = r31;
            step = H.next(r18); if (step) { r21 = step.value; } else { r18 = r21 = void 0; };
            r17 = r18;
            r5 = r17 === r4;
            r17 = void 0;
            if (r5) { block = 2366; continue; }
            r17 = r21;
          case 2366:
            r25 = void 0;
            if (r5) { block = 2399; continue; }
            r21 = r31;
            step = H.next(r18); if (step) { r21 = step.value; } else { r18 = r21 = void 0; };
            r24 = r18;
            r6 = r24 === r4;
            r25 = void 0;
            r5 = r6;
            if (r6) { block = 2399; continue; }
            r25 = r21;
            r5 = r6;
          case 2399:
            r13[0] = r25;
            r24 = void 0;
            if (r5) { block = 2436; continue; }
            r21 = r31;
            step = H.next(r18); if (step) { r21 = step.value; } else { r18 = r21 = void 0; };
            r32 = r18;
            r6 = r32 === r4;
            r24 = void 0;
            r5 = r6;
            if (r6) { block = 2436; continue; }
            r24 = r21;
            r5 = r6;
          case 2436:
            r13[1] = r24;
            r21 = void 0;
            if (r5) { block = 2470; continue; }
            step = H.next(r18); if (step) { r31 = step.value; } else { r18 = r31 = void 0; };
            r32 = r18;
            r6 = r32 === r4;
            r21 = void 0;
            r5 = r6;
            if (r6) { block = 2470; continue; }
            r21 = r31;
            r5 = r6;
          case 2470:
            r13[2] = r21;
            if (r5) { block = 2480; continue; }
            H.close(r18, false);
          case 2480:
            r13 = make34843(r13);
            r18 = [];
            r18[0] = r25;
            r18[1] = r24;
            r18[2] = r21;
            r13.__closure = r18;
            r0 = 2444484667376.0;
            r13.__workletHash = r0;
            r13.__initData = r17;
            r13 = Reflect.apply(r15, r4, [r14, r13]);
            r14 = r10.useMemo;
            r13 = [];
            r13[0] = r23;
            r13[1] = r62;
            r13[2] = r61;
            r13[3] = r26;
            r13[4] = r50;
            r13[5] = r52;
            r13[6] = r51;
            r13[7] = r11;
            r11 = make28516(r20);
            r32 = Reflect.apply(r14, r4, [r11, r13]);
            r13 = r10.useMemo;
            r11 = [];
            r11[0] = r27;
            r11[1] = r35;
            r10 = make28517(r20);
            r18 = Reflect.apply(r13, r4, [r10, r11]);
            r31 = r33[5];
            r11 = r31.jsx;
            r10 = r33[8];
            r10 = r10.Provider;
            r13 = null;
            if (r27) { block = 2642; continue; }
            r13 = r9;
          case 2642:
            r9 = {value: null, children: null};
            r9.value = r13;
            r14 = r31.jsx;
            r13 = r29[21];
            r13 = Reflect.apply(r30, r4, [r13]);
            r13 = r13.GestureDetector;
            r15 = r16;
            if (r27) { block = 2687; continue; }
            if (!r38) { block = 2684; continue; }
            r12 = r16;
          case 2684:
            r15 = r12;
          case 2687:
            r12 = {gesture: null, children: null};
            r12.gesture = r15;
            r17 = r31.jsx;
            r24 = r33[3];
            r16 = r24.View;
            r15 = {style: null, onLayout: null, children: null};
            r21 = r29[20];
            r21 = Reflect.apply(r30, r4, [r21]);
            r21 = r21.styles;
            r25 = r21.viewport;
            r21 = [];
            r21[0] = r25;
            r25 = {backgroundColor: null};
            r37 = r44.sidebarBackground;
            r25.backgroundColor = r37;
            r21[1] = r25;
            r15.style = r21;
            r20 = make28518(r20);
            r15.onLayout = r20;
            r21 = r31.jsxs;
            r20 = r22.default;
            r20 = r20.View;
            r25 = r29[20];
            r25 = Reflect.apply(r30, r4, [r25]);
            r25 = r25.styles;
            r37 = r25.track;
            r25 = [];
            r25[0] = r37;
            r37 = r36;
            if (r27) { block = 2842; continue; }
            r0 = 2;
            r0 = r35 * r0;
            r37 = r36 + r0;
          case 2842:
            r36 = {width: null, backgroundColor: null};
            r36.width = r37;
            r37 = r44.sidebarBackground;
            r36.backgroundColor = r37;
            r25[1] = r36;
            r36 = null;
            if (r27) { block = 2874; continue; }
            r36 = r19;
          case 2874:
            r19 = {style: null, children: null};
            r25[2] = r36;
            r19.style = r25;
            r36 = r31.jsx;
            r25 = r24.View;
            r24 = {style: null, children: null};
            r24.style = r18;
            r18 = null;
            if (r27) { block = 3068; continue; }
            r18 = null;
            if (!r26) { block = 3068; continue; }
            r41 = r31.jsx;
            r37 = r29[22];
            r37 = Reflect.apply(r30, r4, [r37]);
            r40 = r37.ZoneFontScale;
            r37 = {zone: "left", children: null};
            r47 = r31.jsx;
            r43 = r29[23];
            r43 = Reflect.apply(r30, r4, [r43]);
            r46 = r43.TabletSidebar;
            r43 = {api: null, deviceGroups: null, deviceApis: null, deviceLoading: null, onReorderDevice: null, onReorderWorkspace: null, onReorderSession: null, collapsed: null, width: null, onOpenSession: null, onNewInWorkspace: null, onAddWorkspace: null, activeSessionId: null, activeDeviceId: null, localChatOpen: null, onCloseSession: null, refreshKey: null};
            r43.api = r26;
            r43.deviceGroups = r62;
            r43.deviceApis = r61;
            r43.deviceLoading = r60;
            r43.onReorderDevice = r59;
            r43.onReorderWorkspace = r58;
            r43.onReorderSession = r57;
            r43.collapsed = r56;
            r43.width = r35;
            r43.onOpenSession = r55;
            r43.onNewInWorkspace = r54;
            r43.onAddWorkspace = r53;
            r43.activeSessionId = r52;
            r43.activeDeviceId = r51;
            r43.localChatOpen = r50;
            r43.onCloseSession = r49;
            r43.refreshKey = r48;
            r43 = Reflect.apply(r47, r4, [r46, r43]);
            r37.children = r43;
            r18 = Reflect.apply(r41, r4, [r40, r37]);
          case 3068:
            r24.children = r18;
            r18 = "sidebar";
            r24 = Reflect.apply(r36, r4, [r25, r24, r18]);
            r18 = [];
            r18[0] = r24;
            r36 = r31.jsxs;
            r24 = r22.default;
            r25 = r24.View;
            r24 = {style: null, onLayout: null, children: null};
            r37 = r29[20];
            r37 = Reflect.apply(r30, r4, [r37]);
            r37 = r37.styles;
            r40 = r37.content;
            r37 = [];
            r37[0] = r40;
            r37[1] = r39;
            r24.style = r37;
            r37 = make28519(r4);
            r24.onLayout = r37;
            r39 = r31.jsx;
            r37 = r29[7];
            r37 = Reflect.apply(r30, r4, [r37]);
            r37 = r37.DrawerSwipeGestureContext;
            r37 = r37.Provider;
            r40 = null;
            if (r27) { block = 3199; continue; }
            r40 = null;
            if (r38) { block = 3199; continue; }
            r40 = r23;
          case 3199:
            r23 = {value: null, children: null};
            r23.value = r40;
            r43 = r31.jsx;
            r40 = r29[22];
            r40 = Reflect.apply(r30, r4, [r40]);
            r41 = r40.ZoneFontScale;
            r40 = {zone: "center", children: null};
            r40.children = r45;
            r40 = Reflect.apply(r43, r4, [r41, r40]);
            r23.children = r40;
            r37 = Reflect.apply(r39, r4, [r37, r23]);
            r23 = [];
            r23[0] = r37;
            r24.children = r23;
            r23 = "content";
            r23 = Reflect.apply(r36, r4, [r25, r24, r23]);
            r18[1] = r23;
            r19.children = r18;
            r18 = "track";
            r18 = Reflect.apply(r21, r4, [r20, r19, r18]);
            r15.children = r18;
            r15 = Reflect.apply(r17, r4, [r16, r15]);
            r12.children = r15;
            r12 = Reflect.apply(r14, r4, [r13, r12]);
            r9.children = r12;
            r9 = Reflect.apply(r11, r4, [r10, r9]);
            return r9;
        }
      }
    }, env);
  }

  // F17996 · noopRightAction
  function make17996(env) {
    return H.capture(function noopRightAction() {
      return void 0;
    }, env);
  }

  // F28504
  function make28504(env) {
    return H.capture(function fn28504() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = r1[1];
              r4 = null;
              if (r0) { block = 20; continue; }
              return r4;
            case 20:
              handler = -1;
              r8 = r1[0];
              if (!(r8 == r4)) { block = 32; continue; }
              r8 = [];
            case 32:
              handler = -1;
              r0 = r8;
              r2 = H.begin(r0);
            case 38:
              handler = -1;
              r8 = r0;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r3) { block = 234; continue; }
              handler = 227;
              r7 = r8;
              r8 = r1[2];
              r5 = r8;
              if (!r8) { block = 86; continue; }
              r8 = r7;
              r9 = r8.deviceId;
              r8 = r5;
              if (!(r9 === r8)) { block = 222; continue; }
            case 86:
              handler = 227;
              r8 = r7;
              r10 = r8.groups;
              if (!(r10 == r4)) { block = 103; continue; }
              r10 = [];
            case 103:
              handler = 227;
              r8 = r10;
              r9 = H.begin(r8);
            case 109:
              handler = 227;
              r10 = r8;
              step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
              r11 = r9;
              if (r11 === r3) { block = 217; continue; }
              handler = 210;
              r12 = r10.sessions;
              r11 = r12.find;
              r10 = make34840(r1);
              r10 = Reflect.apply(r11, r12, [r10]);
              r6 = r10;
              if (r10) { block = 152; continue; }
              block = 109; continue;
            case 152:
              handler = 210;
              r8 = {sessionId: null, deviceId: null, cwd: null};
              r10 = r6;
              r11 = r10.sessionId;
              r8.sessionId = r11;
              r11 = r7;
              r11 = r11.deviceId;
              r8.deviceId = r11;
              r10 = r10.cwd;
              r8.cwd = r10;
              handler = 227;
              r10 = r9;
              H.close(r10, false);
              handler = -1;
              r10 = r2;
              H.close(r10, false);
              return r8;
            case 210:
              handler = 227;
              r8 = caught;
              H.close(r9, true);
              throw r8;
            case 217:
              handler = 227;
              block = 38; continue;
            case 222:
              handler = 227;
              block = 38; continue;
            case 227:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 234:
              handler = -1;
              r0 = {sessionId: null, deviceId: null, cwd: null};
              r2 = r1[1];
              r0.sessionId = r2;
              r2 = r1[2];
              r5 = r2;
              if (!(r2 == r4)) { block = 265; continue; }
              r2 = void 0;
            case 265:
              handler = -1;
              r0.deviceId = r2;
              r1 = r1[3];
              r0.cwd = r1;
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

  // F28505
  function make28505(env) {
    return H.capture(function fn28505() {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[4];
      r0 = null;
      if (r3) {
        r1 = {sessionId: null, deviceId: null, cwd: null};
        r1.sessionId = r3;
        r3 = r2[5];
        r1.deviceId = r3;
        r2 = r2[6];
        r1.cwd = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F28506
  function make28506(env) {
    return H.capture(function fn28506() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r7 = r2[14];
      r1 = null;
      if (!(r7 === r1)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[14];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r6 = r3.splitPointFor;
        r11 = r2[13];
        r10 = r2[12];
        r9 = r2[8];
        r3 = r2[9];
        r8 = r3.split;
        r13 = void 0;
        r12 = r7;
        r3 = Reflect.apply(r6, r13, [r12, r11, r10, r9, r8]);
        return r3;
      }
      r2 = r2[12];
      return r2;
    }, env);
  }

  // F28507
  function make28507(env) {
    return H.capture(function fn28507() {
      var r0, r1, r2, r3, r4;
      r4 = env;
      r3 = r4[22];
      r4 = r4[3];
      r0 = 0;
      if (r4) {
        r0 = 1;
      }
      r3.value = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F28508
  function make28508(env) {
    return H.capture(function fn28508() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_freezeStream = value4.freezeStream;
      return get_freezeStream();
    }, env);
  }

  // F28509
  function make28509(env) {
    return H.capture(function fn28509() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_releaseStreamAfter = value4.releaseStreamAfter;
      return get_releaseStreamAfter();
    }, env);
  }

  // F28510
  function make28510(env) {
    return H.capture(function fn28510() {
      const value = env[15];
      const value2 = env[18];
      const get_value = value2.value;
      value(get_value);
      return void 0;
    }, env);
  }

  // F28511
  function make28511(env) {
    return H.capture(function fn28511(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arguments[2];
      r2 = void 0;
      if (!(!(r7 === r2))) {
        r7 = 0;
      }
      r12 = 0;
      r5 = arg2;
      r6 = env.p;
      r8 = r6[0];
      r4 = r6[1];
      r9 = r4[18];
      r9 = Reflect.apply(r8, r2, [r9]);
      r10 = r9.traceMark;
      r9 = "drawer:tablet:left:request";
      r9 = Reflect.apply(r10, r2, [r9, r5]);
      r9 = r4[18];
      r9 = Reflect.apply(r8, r2, [r9]);
      r10 = r9.traceMark;
      r9 = "drawer:tablet:right:request";
      r9 = Reflect.apply(r10, r2, [r9, r12]);
      r0 = 0.5;
      r3 = r5 >= r0;
      r0 = 0;
      if (r3) {
        r0 = 1;
      }
      r5 = env;
      r9 = r5[26];
      r1 = 1;
      r3 = r12 === r1;
      r9 = Reflect.apply(r9, r2, [r3]);
      r10 = r5[17];
      r6 = r6[4];
      r11 = r6.withSpring;
      r9 = r4[16];
      r9 = Reflect.apply(r8, r2, [r9]);
      r9 = r9.springConfig;
      r9 = Reflect.apply(r9, r2, [r7]);
      r9 = Reflect.apply(r11, r2, [r12, r9]);
      r10.value = r9;
      r5 = r5[16];
      r6 = r6.withSpring;
      r4 = r4[16];
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = r4.springConfig;
      r4 = Reflect.apply(r4, r2, [r7]);
      r4 = Reflect.apply(r6, r2, [r0, r4]);
      r5.value = r4;
      return r2;
    }, env);
  }

  // F28512
  function make28512(env) {
    return H.capture(function fn28512() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = env;
      r4 = env.p;
      r6 = r4[0];
      r4 = r4[1];
      r5 = r4[18];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r8 = r5.traceMark;
      r5 = "input:tablet-drawer-button";
      r5 = Reflect.apply(r8, r2, [r5]);
      r5 = r7[24];
      r5 = Reflect.apply(r5, r2, []);
      r5 = r7[25];
      r5 = Reflect.apply(r5, r2, []);
      r5 = r7[17];
      r8 = r5.value;
      r0 = 0.001;
      if (!(!(r8 > r0))) {
        r9 = r7[20];
        r8 = r4[16];
        r8 = Reflect.apply(r6, r2, [r8]);
        r8 = r8.spring;
        r1 = 0;
        r8 = Reflect.apply(r8, r2, [r1]);
        r9.value = r8;
      }
      r8 = r7[16];
      r9 = r8.value;
      r1 = 0.5;
      if (!(r9 >= r1)) {
        r9 = r5.value;
        if (!(r9 >= r1)) {
          r9 = r5.value;
          if (!(r9 > r0)) {
            r9 = r4[16];
            r9 = Reflect.apply(r6, r2, [r9]);
            r9 = r9.spring;
            r0 = 1;
            r9 = Reflect.apply(r9, r2, [r0]);
            r8.value = r9;
          } else {
            r0 = 1;
            r8.value = r0;
          }
          r9 = r7[28];
          r3 = true;
          r9.value = r3;
          r9 = r4[16];
          r9 = Reflect.apply(r6, r2, [r9]);
          r9 = r9.spring;
          r0 = 0;
          r9 = Reflect.apply(r9, r2, [r0]);
          r5.value = r9;
          r9 = r7[26];
          r3 = false;
          r9 = Reflect.apply(r9, r2, [r3]);
          return r2;
        }
      }
      r9 = r7[28];
      r3 = false;
      r9.value = r3;
      r7 = r7[26];
      r7 = Reflect.apply(r7, r2, [r3]);
      r7 = r4[16];
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = r7.spring;
      r0 = 0;
      r7 = Reflect.apply(r7, r2, [r0]);
      r8.value = r7;
      r4 = r4[16];
      r4 = Reflect.apply(r6, r2, [r4]);
      r4 = r4.spring;
      r4 = Reflect.apply(r4, r2, [r0]);
      r5.value = r4;
      return r2;
    }, env);
  }

  // F28513
  function make28513(env) {
    return H.capture(function fn28513() {
      const value = {sidebarHidden: null, toggleSidebar: null, cardSettled: null};
      const value2 = env[27];
      value.sidebarHidden = value2;
      const value3 = env[29];
      value.toggleSidebar = value3;
      const value4 = env[23];
      value.cardSettled = value4;
      return value;
    }, env);
  }

  // F28514
  function make28514(env) {
    return H.capture(function fn28514() {
      const value = env[21];
      value.value = 0;
      return make34841(env);
    }, env);
  }

  // F28515
  function make28515(env) {
    return H.capture(function fn28515() {
      const value = env[26];
      return value(false);
    }, env);
  }

  // F28516
  function make28516(env) {
    return H.capture(function fn28516() {
      const get_p = env.p;
      const value = get_p[5];
      const get_jsx = value.jsx;
      const value2 = get_p[9];
      const value3 = {deviceGroups: null, deviceApis: null, api: null, gesture: null, localChatOpen: null, activeSessionId: null, activeDeviceId: null, activeChatCwd: null};
      const value4 = env[1];
      value3.deviceGroups = value4;
      const value5 = env[2];
      value3.deviceApis = value5;
      const value6 = env[0];
      value3.api = value6;
      const value7 = env[30];
      value3.gesture = value7;
      const value8 = env[7];
      value3.localChatOpen = value8;
      const value9 = env[4];
      value3.activeSessionId = value9;
      const value10 = env[5];
      value3.activeDeviceId = value10;
      const value11 = env[6];
      value3.activeChatCwd = value11;
      return get_jsx(value2, value3);
    }, env);
  }

  // F28517
  function make28517(env) {
    return H.capture(function fn28517() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = env;
      r1 = r4[11];
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[20];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.styles;
      if (!(r1)) {
        r3 = r2.sidebarSlot;
        r1 = [];
        r1[0] = r3;
        r3 = {width: null};
        r4 = r4[10];
        r3.width = r4;
        r1[1] = r3;
      } else {
        r1 = r2.sidebarCollapsed;
      }
      return r1;
    }, env);
  }

  // F28518 · onLayout
  function make28518(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[19];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      value.value = get_height;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[11];
      const value5 = value2(value4);
      const get_reportWindowSize = value5.reportWindowSize;
      const get_nativeEvent2 = arg1.nativeEvent;
      const get_layout2 = get_nativeEvent2.layout;
      const get_width = get_layout2.width;
      const get_nativeEvent3 = arg1.nativeEvent;
      const get_layout3 = get_nativeEvent3.layout;
      const get_height2 = get_layout3.height;
      get_reportWindowSize(get_width, get_height2);
      return void 0;
    }, env);
  }

  // F28519 · onLayout
  function make28519(env) {
    return H.capture(function onLayout(arg1) {
      return void 0;
    }, env);
  }

  // F34840
  function make34840(env) {
    return H.capture(function fn34840(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[1];
      return get_sessionId === value;
    }, env);
  }

  // F34841
  function make34841(env) {
    return H.capture(function fn34841() {
      const value = env[21];
      value.value = 0;
      return void 0;
    }, env);
  }

  // F34842 · TabletLayoutTsx1
  function make34842(env) {
    return H.capture(function TabletLayoutTsx1() {
      const value = env[0];
      const get_value = value.value;
      const get_0005 = 0.0005;
      return get_value <= get_0005;
    }, env);
  }

  // F34843 · TabletLayoutTsx2
  function make34843(env) {
    return H.capture(function TabletLayoutTsx2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      if (r3) {
        r3 = arg2;
        r1 = false;
        if (!(!(r3 === r1))) {
          r3 = env;
          r4 = r3[0];
          r4 = r4.value;
          r0 = 0;
          if (!(!(r4 === r0))) {
            r4 = r3[1];
            r3 = r3[2];
            r2 = void 0;
            r3 = Reflect.apply(r4, r2, [r3]);
            r1 = null;
            r3 = Reflect.apply(r3, r2, [r1]);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2708(void 0);
};
