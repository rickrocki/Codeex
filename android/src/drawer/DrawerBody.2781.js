// Metro 2781 · DrawerBody
module.exports = function(H) {
  // F2782
  function make2782(env) {
    return H.capture(function module2781(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerBody = make18298(scope);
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
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const value16 = [];
      scope[8] = value16;
      const value17 = {code: "(function DrawerBodyTsx1(){let[agentProgress,StyleSheet,interpolateColor,colors]=this.__closure;const visible=1-agentProgress.value;return{borderTopWidth:StyleSheet.hairlineWidth,borderTopColor:interpolateColor(visible,[0,1],[colors.sidebarBackground,colors.border])};})"};
      scope[9] = value17;
      const value18 = {code: "(function DrawerBodyTsx2(){let[ink,agentProgress]=this.__closure;return{shadowColor:ink.shadow,shadowOffset:{width:0,height:-6},shadowOpacity:0.24*(1-agentProgress.value),shadowRadius:6,elevation:6*(1-agentProgress.value)};})"};
      scope[10] = value18;
      return void 0;
    }, env);
  }

  // F18298 · DrawerBody
  function make18298(env) {
    return H.capture(function DrawerBody(arg1) {
      const orbScroll = env[2].default.useRef(null);
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, r102, r103, r104, r105, r106, r107, r108, r109, r110, r111;
      var r112, r113, r114, r115, r116, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r80 = env;
            r7 = H.scope(env);
            r8 = arg1;
            r46 = r8.onClose;
            r97 = r8.deviceGroups;
            r19 = r8.deviceById;
            r7[0] = r19;
            r94 = r8.emptyDevices;
            r91 = r8.singleDevice;
            r7[1] = r91;
            r88 = r8.deviceDragEnabled;
            r79 = r8.loading;
            r75 = r8.anyDeviceLoading;
            r104 = false;
            r104 = false;
            r104 = false;
            r7[2] = r104;
            r64 = r8.archivedSessions;
            r63 = r8.archivedLoading;
            r62 = r8.archivedReadFailed;
            r9 = r8.archivedHasMore;
            r7[3] = r9;
            r61 = r8.archivedLoadingMore;
            r9 = r8.onLoadMoreArchived;
            r7[4] = r9;
            r60 = void 0;
            r60 = void 0;
            r60 = void 0;
            r59 = r8.clearingArchived;
            r58 = void 0;
            r58 = void 0;
            r58 = void 0;
            r24 = r8.onNewInWorkspace;
            r7[5] = r24;
            r103 = r8.onGoHome;
            r83 = void 0;
            r83 = void 0;
            r83 = void 0;
            r7[6] = r83;
            r28 = r8.onRenameSession;
            r27 = r8.onForkSession;
            r26 = r8.onRenameWorkspace;
            r25 = r8.onDeleteWorkspace;
            r76 = r8.onTogglePinSession;
            r7[7] = r76;
            r9 = r8.onReorderSession;
            r7[8] = r9;
            r86 = r8.onReorderWorkspace;
            r93 = r8.onReorderDevice;
            r10 = r8.onRefresh;
            r7[9] = r10;
            r9 = r8.refreshing;
            r57 = r8.activeSessionId;
            r7[10] = r57;
            r102 = r8.panelWidth;
            r22 = r8.topInset;
            r21 = r8.colors;
            r20 = H.pilot.codeexAppearance;
            r0 = void 0;
            r21 = Reflect.apply(r20, r0, [r21]);
            r7[11] = r21;
            r20 = r8.drawerPalette;
            r7[12] = r20;
            r23 = r8.chrome;
            r7[13] = r23;
            r65 = r8.draggingSession;
            r96 = r8.setDraggingSession;
            r7[14] = r96;
            r49 = r8.scrollFreeze;
            r7[15] = r49;
            r55 = r8.openSession;
            r7[16] = r55;
            r66 = r8.attentionSessions;
            r18 = r8.expandedDevices;
            r7[17] = r18;
            r11 = r8.animatedDevices;
            r7[18] = r11;
            r11 = r8.animatedGroups;
            r7[19] = r11;
            r33 = r8.allExpanded;
            r7[20] = r33;
            r41 = r8.isGroupExpanded;
            r7[21] = r41;
            r11 = r8.toggleGroup;
            r7[22] = r11;
            r11 = r8.toggleShowAll;
            r7[23] = r11;
            r11 = r8.canOpenWorkspaceMenu;
            r7[24] = r11;
            r84 = r8.canOpenSessionMenu;
            r7[25] = r84;
            r11 = r8.openMenu;
            r7[26] = r11;
            r31 = r8.menuTarget;
            r30 = r8.menuPoint;
            r29 = r8.closeMenu;
            r15 = r8.networkCard;
            r14 = r8.networkOpen;
            r11 = r8.setNetworkOpen;
            r7[27] = r11;
            r16 = r8.deviceApiFor;
            r11 = r8.workspaceHeaderPrefixHeights;
            r7[28] = r11;
            r56 = r8.renderViewSwitch;
            r90 = r8.renderDeviceRow;
            r7[29] = r90;
            r95 = r8.renderDeviceBlock;
            r12 = r80[0];
            r11 = r80[1];
            r8 = r11[8];
            r2 = void 0;
            r8 = Reflect.apply(r12, r2, [r8]);
            r8 = r8.useT;
            r87 = Reflect.apply(r8, r2, []);
            r8 = r80[2];
            r17 = r8.default;
            r13 = r17.useRef;
            r5 = null;
            r32 = Reflect.apply(r13, r17, [r5]);
            r7[30] = r32;
            r17 = r8.default;
            r13 = r17.useRef;
            r0 = 0;
            r17 = Reflect.apply(r13, r17, [r0]);
            r7[31] = r17;
            r13 = r11[9];
            r13 = Reflect.apply(r12, r2, [r13]);
            r13 = r13.useDrawerDragAutoScroll;
            r13 = Reflect.apply(r13, r2, [r32, r17]);
            r17 = r8.default;
            r13 = r17.useRef;
            r13 = Reflect.apply(r13, r17, [r0]);
            r7[32] = r13;
            r13 = r11[10];
            r13 = Reflect.apply(r12, r2, [r13]);
            r13 = r13.useAgentDrawerOpen;
            r40 = Reflect.apply(r13, r2, []);
            r7[33] = r40;
            r17 = r8.default;
            r13 = r17.useState;
            r6 = false;
            r17 = Reflect.apply(r13, r17, [r6]);
            r32 = r17;
            r13 = H.begin(r32);
            r17 = r32;
            step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
            r34 = r13;
            r3 = r34 === r2;
            r44 = void 0;
            if (r3) { block = 700; continue; }
            r44 = r17;
          case 700:
            r17 = void 0;
            if (r3) { block = 730; continue; }
            step = H.next(r13); if (step) { r32 = step.value; } else { r13 = r32 = void 0; };
            r34 = r13;
            r4 = r34 === r2;
            r17 = void 0;
            r3 = r4;
            if (r4) { block = 730; continue; }
            r17 = r32;
            r3 = r4;
          case 730:
            r7[34] = r17;
            if (r3) { block = 740; continue; }
            H.close(r13, false);
          case 740:
            r34 = r8.default;
            r32 = r34.useEffect;
            r17 = [];
            r17[0] = r40;
            r13 = make28974(r7);
            r13 = Reflect.apply(r32, r34, [r13, r17]);
            r13 = r11[11];
            r13 = Reflect.apply(r12, r2, [r13]);
            r13 = r13.useSettledMeasured;
            r36 = Reflect.apply(r13, r2, [r0]);
            r7[35] = r36;
            r17 = r8.default;
            r13 = r17.useState;
            r17 = Reflect.apply(r13, r17, [r0]);
            r32 = r17;
            r13 = H.begin(r32);
            r17 = r32;
            step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
            r34 = r13;
            r3 = r34 === r2;
            r35 = void 0;
            if (r3) { block = 836; continue; }
            r35 = r17;
          case 836:
            r17 = void 0;
            if (r3) { block = 866; continue; }
            step = H.next(r13); if (step) { r32 = step.value; } else { r13 = r32 = void 0; };
            r34 = r13;
            r4 = r34 === r2;
            r17 = void 0;
            r3 = r4;
            if (r4) { block = 866; continue; }
            r17 = r32;
            r3 = r4;
          case 866:
            r7[36] = r17;
            if (r3) { block = 876; continue; }
            H.close(r13, false);
          case 876:
            r17 = r8.default;
            r13 = r17.useState;
            r32 = Reflect.apply(r13, r17, [r0]);
            r17 = r32;
            r13 = H.begin(r17);
            r32 = r17;
            step = H.next(r13); if (step) { r32 = step.value; } else { r13 = r32 = void 0; };
            r34 = r13;
            r3 = r34 === r2;
            r34 = void 0;
            if (r3) { block = 919; continue; }
            r34 = r32;
          case 919:
            r38 = void 0;
            if (r3) { block = 949; continue; }
            step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
            r32 = r13;
            r4 = r32 === r2;
            r38 = void 0;
            r3 = r4;
            if (r4) { block = 949; continue; }
            r38 = r17;
            r3 = r4;
          case 949:
            if (r3) { block = 955; continue; }
            H.close(r13, false);
          case 955:
            r13 = r11[12];
            r13 = Reflect.apply(r12, r2, [r13]);
            r13 = r13.useDrawerAttentionHeight;
            r32 = Reflect.apply(r13, r2, []);
            r13 = r11[13];
            r13 = Reflect.apply(r12, r2, [r13]);
            r17 = r13.useAgentDrawerGesture;
            r13 = {scrollAreaHeight: null, agentFooterHeight: null, agentFooterContentHeight: null, attentionHeight: null, topInset: null};
            r36 = r36.value;
            r13.scrollAreaHeight = r36;
            r13.agentFooterHeight = r35;
            r13.agentFooterContentHeight = r34;
            r13.attentionHeight = r32;
            r13.topInset = r22;
            r39 = Reflect.apply(r17, r2, [r13]);
            r35 = r39.bodyStyle;
            r37 = void 0;
            r42 = r39.innerStyle;
            r13 = r39.progress;
            r53 = r39.attentionNativeGesture;
            r17 = r39.reportListBounds;
            r7[37] = r17;
            r52 = r39.reportAttentionBounds;
            r45 = r39.reportDrawerOffset;
            r32 = r80[4];
            r22 = r32.useAnimatedStyle;
            r17 = r80[9];
            r34 = [];
            r34[0] = r17;
            r34[1] = r13;
            r77 = r80[3];
            r17 = r77.StyleSheet;
            r34[2] = r17;
            r17 = r32.interpolateColor;
            r34[3] = r17;
            r34[4] = r21;
            r17 = H.scope(null);
            r17[0] = r2;
            r17[1] = r2;
            r17[2] = r2;
            r17[3] = r2;
            r51 = r34;
            r36 = H.begin(r51);
            r34 = r51;
            step = H.next(r36); if (step) { r43 = step.value; } else { r36 = r43 = void 0; };
            r34 = r36;
            r3 = r34 === r2;
            r34 = void 0;
            if (r3) { block = 1180; continue; }
            r34 = r43;
          case 1180:
            r50 = void 0;
            if (r3) { block = 1213; continue; }
            r43 = r51;
            step = H.next(r36); if (step) { r43 = step.value; } else { r36 = r43 = void 0; };
            r47 = r36;
            r4 = r47 === r2;
            r50 = void 0;
            r3 = r4;
            if (r4) { block = 1213; continue; }
            r50 = r43;
            r3 = r4;
          case 1213:
            r17[0] = r50;
            r48 = void 0;
            if (r3) { block = 1250; continue; }
            r43 = r51;
            step = H.next(r36); if (step) { r43 = step.value; } else { r36 = r43 = void 0; };
            r47 = r36;
            r4 = r47 === r2;
            r48 = void 0;
            r3 = r4;
            if (r4) { block = 1250; continue; }
            r48 = r43;
            r3 = r4;
          case 1250:
            r17[1] = r48;
            r47 = void 0;
            if (r3) { block = 1287; continue; }
            r43 = r51;
            step = H.next(r36); if (step) { r43 = step.value; } else { r36 = r43 = void 0; };
            r54 = r36;
            r4 = r54 === r2;
            r47 = void 0;
            r3 = r4;
            if (r4) { block = 1287; continue; }
            r47 = r43;
            r3 = r4;
          case 1287:
            r17[2] = r47;
            r43 = void 0;
            if (r3) { block = 1321; continue; }
            step = H.next(r36); if (step) { r51 = step.value; } else { r36 = r51 = void 0; };
            r54 = r36;
            r4 = r54 === r2;
            r43 = void 0;
            r3 = r4;
            if (r4) { block = 1321; continue; }
            r43 = r51;
            r3 = r4;
          case 1321:
            r17[3] = r43;
            if (r3) { block = 1331; continue; }
            H.close(r36, false);
          case 1331:
            r17 = make35094(r17);
            r36 = [];
            r36[0] = r50;
            r36[1] = r48;
            r36[2] = r47;
            r36[3] = r43;
            r17.__closure = r36;
            r1 = 2952030692938.0;
            r17.__workletHash = r1;
            r17.__initData = r34;
            r36 = Reflect.apply(r22, r2, [r17]);
            r17 = r32.useAnimatedStyle;
            r34 = r80[10];
            r22 = [];
            r22[0] = r34;
            r34 = r11[14];
            r34 = Reflect.apply(r12, r2, [r34]);
            r34 = r34.ink;
            r22[1] = r34;
            r22[2] = r13;
            r13 = H.scope(null);
            r13[0] = r2;
            r13[1] = r2;
            r48 = r22;
            r34 = H.begin(r48);
            r22 = r48;
            step = H.next(r34); if (step) { r43 = step.value; } else { r34 = r43 = void 0; };
            r22 = r34;
            r3 = r22 === r2;
            r22 = void 0;
            if (r3) { block = 1472; continue; }
            r22 = r43;
          case 1472:
            r47 = void 0;
            if (r3) { block = 1505; continue; }
            r43 = r48;
            step = H.next(r34); if (step) { r43 = step.value; } else { r34 = r43 = void 0; };
            r50 = r34;
            r4 = r50 === r2;
            r47 = void 0;
            r3 = r4;
            if (r4) { block = 1505; continue; }
            r47 = r43;
            r3 = r4;
          case 1505:
            r13[0] = r47;
            r43 = void 0;
            if (r3) { block = 1539; continue; }
            step = H.next(r34); if (step) { r48 = step.value; } else { r34 = r48 = void 0; };
            r50 = r34;
            r4 = r50 === r2;
            r43 = void 0;
            r3 = r4;
            if (r4) { block = 1539; continue; }
            r43 = r48;
            r3 = r4;
          case 1539:
            r13[1] = r43;
            if (r3) { block = 1549; continue; }
            H.close(r34, false);
          case 1549:
            r13 = make35095(r13);
            r34 = [];
            r34[0] = r47;
            r34[1] = r43;
            r13.__closure = r34;
            r1 = 13166185109974.0;
            r13.__workletHash = r1;
            r13.__initData = r22;
            r34 = Reflect.apply(r17, r2, [r13]);
            r13 = r11[15];
            r13 = Reflect.apply(r12, r2, [r13]);
            r17 = r13.useDrawerSearchData;
            r13 = {chrome: null, deviceGroups: null, singleDevice: null};
            r13.chrome = r23;
            r13.deviceGroups = r97;
            r13.singleDevice = r91;
            r22 = Reflect.apply(r17, r2, [r13]);
            r43 = r8.default;
            r17 = r43.useMemo;
            r8 = r23.groups;
            r13 = [];
            r13[0] = r8;
            r8 = make28975(r7);
            r8 = Reflect.apply(r17, r43, [r8, r13]);
            r7[38] = r8;
            r8 = r11[12];
            r8 = Reflect.apply(r12, r2, [r8]);
            r8 = r8.useDrawerListPrefix;
            r17 = Reflect.apply(r8, r2, []);
            r8 = r11[16];
            r8 = Reflect.apply(r12, r2, [r8]);
            r13 = r8.useDrawerGroupOffsets;
            r8 = {groups: null, isGroupExpanded: null, allExpanded: null, deviceGroups: null, deviceById: null, expandedDevices: null, baseOffset: null, leadingDeviceRows: null};
            r43 = r23.groups;
            r8.groups = r43;
            r8.isGroupExpanded = r41;
            r8.allExpanded = r33;
            r8.deviceGroups = r97;
            r8.deviceById = r19;
            r8.expandedDevices = r18;
            r8.baseOffset = r17;
            r17 = 0;
            if (r88) { block = 1764; continue; }
            r17 = r94.length;
          case 1764:
            r8.leadingDeviceRows = r17;
            r8 = Reflect.apply(r13, r2, [r8]);
            r7[39] = r8;
            r51 = r104;
            if (!r51) { block = 1786; continue; }
            r51 = !r63;
          case 1786:
            if (!r51) { block = 1798; continue; }
            r8 = r64.length;
            r51 = r8 === r0;
          case 1798:
            r8 = r11[17];
            r8 = Reflect.apply(r12, r2, [r8]);
            r13 = r8.drawerReadFailed;
            r8 = r97;
            if (r97) { block = 1823; continue; }
            r8 = [];
          case 1823:
            r8 = Reflect.apply(r13, r2, [r8]);
            if (r10) { block = 1837; continue; }
            r54 = [];
            block = 1884; continue;
          case 1837:
            r10 = {label: null, busy: null, onPress: null};
            r13 = "common.retry";
            r13 = Reflect.apply(r87, r2, [r13]);
            r10.label = r13;
            r10.busy = r9;
            r9 = make28976(r7);
            r10.onPress = r9;
            r9 = [];
            r9[0] = r10;
            r54 = r9;
          case 1884:
            r78 = null;
            if (!r8) { block = 1959; continue; }
            r8 = r80[7];
            r10 = r8.jsx;
            r8 = r11[18];
            r8 = Reflect.apply(r12, r2, [r8]);
            r9 = r8.FailureView;
            r8 = {size: "block", tone: "info", title: null, message: null, actions: null};
            r13 = "misc.list.readFailed";
            r13 = Reflect.apply(r87, r2, [r13]);
            r8.title = r13;
            r13 = "misc.list.readFailedHint";
            r13 = Reflect.apply(r87, r2, [r13]);
            r8.message = r13;
            r8.actions = r54;
            r78 = Reflect.apply(r10, r2, [r9, r8]);
          case 1959:
            r8 = r23.flatItems;
            r3 = r8 !== r5;
            if (!r3) { block = 1987; continue; }
            r8 = r23.flatItems;
            r8 = r8.length;
            r3 = r8 === r0;
          case 1987:
            r8 = r23.searching;
            r82 = void 0;
            if (r8) { block = 2040; continue; }
            r9 = r23.groupMode;
            r8 = "sessions";
            r82 = void 0;
            if (!(r9 === r8)) { block = 2040; continue; }
            r10 = r97;
            if (!(r97 == r5)) { block = 2025; continue; }
            r10 = [];
          case 2025:
            r9 = r10.map;
            r8 = make28977(r7);
            r82 = Reflect.apply(r9, r10, [r8]);
          case 2040:
            r13 = r80[7];
            r9 = r13.jsxs;
            r8 = r77.View;
            r18 = r13.jsx;
            r10 = r11[19];
            r10 = Reflect.apply(r12, r2, [r10]);
            r17 = r10.GestureDetector;
            r10 = {gesture: null, children: null};
            r19 = r39.listScrollGesture;
            r10.gesture = r19;
            r41 = r13.jsx;
            r19 = r11[19];
            r19 = Reflect.apply(r12, r2, [r19]);
            r33 = r19.GestureDetector;
            r19 = {gesture: null, children: null};
            r43 = r39.listNativeGesture;
            r19.gesture = r43;
            r48 = r13.jsxs;
            r47 = r77.ScrollView;
            r43 = {ref: null, style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", scrollEnabled: null, alwaysBounceVertical: true, nestedScrollEnabled: true, onLayout: null, onContentSizeChange: null, onScrollBeginDrag: null, onScrollEndDrag: null, onMomentumScrollEnd: null, onScroll: null, scrollEventThrottle: null, accessibilityLabel: null, children: null};
            r50 = make28978(r7);
            r43.ref = r50;
            r50 = r11[21];
            r50 = Reflect.apply(r12, r2, [r50]);
            r50 = r50.styles;
            r50 = r50.listArea;
            r43.style = r50;
            r50 = void 0;
            if (!r51) { block = 2205; continue; }
            r51 = r11[21];
            r51 = Reflect.apply(r12, r2, [r51]);
            r51 = r51.styles;
            r50 = r51.listContentFill;
          case 2205:
            r4 = H.pilot.codeexDrawerInsets;
            r50 = Reflect.apply(r4, r2, [r50]);
            r43.contentContainerStyle = r50;
            r4 = !r65;
            r43.scrollEnabled = r4;
            r50 = make28979(r7);
            r43.onLayout = r50;
            r50 = make28980(r7);
            r43.onContentSizeChange = r50;
            r50 = r49.onScrollBeginDrag;
            r43.onScrollBeginDrag = H.pilot.codeexOrbScroll(r50, orbScroll, true);
            r50 = make28981(r7);
            r43.onScrollEndDrag = H.pilot.codeexOrbScroll(r50, orbScroll, false);
            r50 = make28982(r7);
            r43.onMomentumScrollEnd = H.pilot.codeexOrbScroll(r50, orbScroll, false);
            r50 = make28983(r7);
            r43.onScroll = r50;
            r49 = r49.scrollEventThrottle;
            r43.scrollEventThrottle = r49;
            r49 = "drawer.list.a11y";
            r49 = Reflect.apply(r87, r2, [r49]);
            r43.accessibilityLabel = r49;
            r51 = r13.jsx;
            r49 = r11[22];
            r49 = Reflect.apply(r12, r2, [r49]);
            r50 = r49.DrawerAttentionArea;
            r49 = r23.searching;
            if (!r49) { block = 2337; continue; }
            r66 = r80[8];
          case 2337:
            r49 = {sessions: null, palette: null, colors: null, activeSessionId: null, dragging: null, nativeGesture: null, reportBounds: null, onOpen: null};
            r49.sessions = r66;
            r49.palette = r20;
            r49.colors = r21;
            r49.activeSessionId = r57;
            r49.dragging = r65;
            r49.nativeGesture = r53;
            r49.reportBounds = r52;
            r49.onOpen = r55;
            r85 = [];
            r89 = r23.groups;
            r85[0] = r89;
            r85[1] = r97;
            r89 = r23.searching;
            r85[2] = r89;
            r89 = "groups";
            r49[r89] = r85;
            r50 = Reflect.apply(r51, r2, [r50, r49]);
            r85 = r80[2];
            r85 = r85.default;
            r89 = [];
            r89[0] = r23;
            r89[1] = r21;
            r92 = H.pilot.codeexDigestRows;
            r89 = Reflect.apply(r92, r2, [r85, r77, r89]);
            r7[40] = r89;
            r49 = r50;
            r49 = r49;
            r50 = void 0;
            r53 = r13.jsx;
            if (r104) { block = 4158; continue; }
            r51 = r13.Fragment;
            r66 = r13.jsx;
            r65 = r77.View;
            r52 = {style: null, children: null};
            r50 = r11[21];
            r50 = Reflect.apply(r12, r2, [r50]);
            r50 = r50.styles;
            r50 = r50.regionArea;
            r52.style = r50;
            r69 = r13.jsxs;
            r68 = r77.View;
            r67 = {style: null, children: null};
            r50 = r11[21];
            r50 = Reflect.apply(r12, r2, [r50]);
            r50 = r50.styles;
            r50 = r50.workspaces;
            r67.style = r50;
            r71 = r13.jsx;
            r70 = r77.View;
            r50 = {style: null, children: null};
            r72 = r11[21];
            r72 = Reflect.apply(r12, r2, [r72]);
            r72 = r72.styles;
            r72 = r72.sectionHeaderRow;
            r73 = arg1;
            r74 = H.pilot.codeexHeader;
            r72 = Reflect.apply(r74, r2, [r72, r73, r102]);
            r50.style = r72;
            r72 = r23.idleHeader;
            if (r72) { block = 2708; continue; }
            r74 = r13.jsx;
            r72 = r11[24];
            r72 = Reflect.apply(r12, r2, [r72]);
            r73 = r72.DrawerHeaderActions;
            r72 = {palette: null, rowWidth: null, chrome: null, onGoHome: null};
            r72.palette = r20;
            r72.rowWidth = r102;
            r72.chrome = r23;
            r89 = r23.groupMode;
            r85 = "sessions";
            r81 = void 0;
            if (!(r89 === r85)) { block = 2693; continue; }
            r81 = void 0;
            if (r104) { block = 2693; continue; }
            r81 = void 0;
            if (!r103) { block = 2693; continue; }
            r81 = r103;
          case 2693:
            r72.onGoHome = r81;
            r72 = Reflect.apply(r74, r2, [r73, r72]);
            block = 2944; continue;
          case 2708:
            r81 = r13.jsxs;
            r73 = r77.Animated;
            r74 = r73.View;
            r73 = {style: null, children: null};
            r85 = r11[21];
            r85 = Reflect.apply(r12, r2, [r85]);
            r85 = r85.styles;
            r89 = r85.headerIdleRow;
            r85 = [];
            r85[0] = r89;
            r89 = {opacity: null};
            r92 = r23.headerOpacity;
            r89.opacity = r92;
            r85[1] = r89;
            r73.style = r85;
            r89 = null;
            if (r104) { block = 2791; continue; }
            r89 = Reflect.apply(r56, r2, []);
          case 2791:
            r85 = [];
            r85[0] = r89;
            r98 = r13.jsx;
            r92 = r77.View;
            r89 = {style: null, children: null};
            r99 = r11[21];
            r99 = Reflect.apply(r12, r2, [r99]);
            r99 = r99.styles;
            r99 = r99.headerRightGroup;
            r89.style = r99;
            r101 = r13.jsx;
            r99 = r11[24];
            r99 = Reflect.apply(r12, r2, [r99]);
            r100 = r99.DrawerHeaderActions;
            r99 = {palette: null, rowWidth: null, chrome: null, onGoHome: null};
            r99.palette = r20;
            r99.rowWidth = r102;
            r99.chrome = r23;
            r106 = r23.groupMode;
            r105 = "sessions";
            r102 = void 0;
            if (!(r106 === r105)) { block = 2910; continue; }
            r102 = void 0;
            if (r104) { block = 2910; continue; }
            r102 = void 0;
            if (!r103) { block = 2910; continue; }
            r102 = r103;
          case 2910:
            r99.onGoHome = r102;
            r99 = Reflect.apply(r101, r2, [r100, r99]);
            r89.children = r99;
            r89 = Reflect.apply(r98, r2, [r92, r89]);
            r85[1] = r89;
            r73.children = r85;
            r72 = Reflect.apply(r81, r2, [r74, r73]);
          case 2944:
            r50.children = r72;
            r50 = Reflect.apply(r71, r2, [r70, r50]);
            r70 = [];
            r70[0] = r50;
            r70[1] = r49;
            r73 = r13.jsx;
            r72 = r77.View;
            r71 = {onLayout: null, children: null};
            r50 = make28984(r80);
            r71.onLayout = r50;
            if (!r3) { block = 3119; continue; }
            r50 = r23.searching;
            if (r50) { block = 3119; continue; }
            if (r79) { block = 3012; continue; }
            if (!r75) { block = 3119; continue; }
          case 3012:
            r81 = r13.jsx;
            r74 = r77.View;
            r50 = {style: null, accessibilityLabel: null, children: null};
            r85 = r11[21];
            r85 = Reflect.apply(r12, r2, [r85]);
            r85 = r85.styles;
            r85 = r85.loadingState;
            r50.style = r85;
            r85 = "drawer.loading";
            r85 = Reflect.apply(r87, r2, [r85]);
            r50.accessibilityLabel = r85;
            r92 = r13.jsx;
            r85 = r80[5];
            r89 = r85.default;
            r85 = {color: null};
            r98 = r20.primary;
            r85.color = r98;
            r85 = Reflect.apply(r92, r2, [r89, r85]);
            r50.children = r85;
            r74 = Reflect.apply(r81, r2, [r74, r50]);
            block = 4106; continue;
          case 3119:
            if (!r3) { block = 3140; continue; }
            r50 = r23.searching;
            if (r50) { block = 3140; continue; }
            r50 = r78;
            if (r50) { block = 4103; continue; }
          case 3140:
            r81 = r23.flatItems;
            if (r81) { block = 3809; continue; }
            r81 = r23.groups;
            r81 = r81.length;
            if (!(r81 === r0)) { block = 3188; continue; }
            r81 = r94.length;
            if (!(r81 === r0)) { block = 3188; continue; }
            if (r79) { block = 3702; continue; }
            if (r75) { block = 3702; continue; }
          case 3188:
            r75 = r23.groups;
            r75 = r75.length;
            if (!(r75 === r0)) { block = 3215; continue; }
            r75 = r94.length;
            if (r75 === r0) { block = 3504; continue; }
          case 3215:
            r81 = r13.jsxs;
            r79 = r13.Fragment;
            r75 = null;
            if (!r88) { block = 3294; continue; }
            r75 = null;
            if (!r93) { block = 3294; continue; }
            r92 = r13.jsx;
            r85 = r11[26];
            r85 = Reflect.apply(r12, r2, [r85]);
            r89 = r85.DeviceDragList;
            if (r97) { block = 3262; continue; }
            r97 = [];
          case 3262:
            r85 = {devices: null, renderDevice: null, onReorder: null, onDragActiveChange: null};
            r85.devices = r97;
            r85.renderDevice = r95;
            r85.onReorder = r93;
            r85.onDragActiveChange = r96;
            r75 = Reflect.apply(r92, r2, [r89, r85]);
          case 3294:
            r85 = [];
            r85[0] = r75;
            r75 = null;
            if (r88) { block = 3455; continue; }
            r89 = r13.jsxs;
            r88 = r13.Fragment;
            r93 = r94.map;
            r92 = make28987(r7);
            r93 = Reflect.apply(r93, r94, [r92]);
            r92 = [];
            r92[0] = r93;
            r95 = r13.jsx;
            r93 = r11[27];
            r93 = Reflect.apply(r12, r2, [r93]);
            r94 = r93.WorkspaceDragList;
            r93 = {groups: null, enabled: null, onReorder: null, onDragActiveChange: null, renderGroup: null};
            r97 = r23.groups;
            r93.groups = r97;
            r97 = globalThis;
            r97 = H.globalValue("Boolean");
            r97 = Reflect.apply(r97, r2, [r86]);
            r93.enabled = r97;
            r97 = r86;
            if (!(r97 == r5)) { block = 3412; continue; }
            r97 = make28988(r2);
          case 3412:
            r86 = {children: null};
            r93.onReorder = r97;
            r93.onDragActiveChange = r96;
            r96 = make28989(r7);
            r93.renderGroup = r96;
            r93 = Reflect.apply(r95, r2, [r94, r93]);
            r92[1] = r93;
            r86.children = r92;
            r75 = Reflect.apply(r89, r2, [r88, r86]);
          case 3455:
            r85[1] = r75;
            r75 = r23.groups;
            r75 = r75.length;
            r86 = null;
            if (!(r75 === r0)) { block = 3479; continue; }
            r86 = r78;
          case 3479:
            r75 = {children: null};
            r85[2] = r86;
            r75.children = r85;
            r75 = Reflect.apply(r81, r2, [r79, r75]);
            block = 3700; continue;
          case 3504:
            r81 = r13.jsxs;
            r79 = r13.Fragment;
            r86 = null;
            if (!r91) { block = 3574; continue; }
            r89 = r13.jsx;
            r88 = r77.View;
            r85 = {style: null, children: null};
            r92 = r11[21];
            r92 = Reflect.apply(r12, r2, [r92]);
            r92 = r92.styles;
            r92 = r92.groupSection;
            r85.style = r92;
            r90 = Reflect.apply(r90, r2, [r91]);
            r85.children = r90;
            r86 = Reflect.apply(r89, r2, [r88, r85]);
          case 3574:
            r85 = [];
            r85[0] = r86;
            r86 = r78;
            if (!(r78 == r5)) { block = 3680; continue; }
            r89 = r13.jsx;
            r78 = r80[6];
            r88 = r78.default;
            r78 = {style: null, children: null};
            r90 = r11[21];
            r90 = Reflect.apply(r12, r2, [r90]);
            r90 = r90.styles;
            r91 = r90.emptyText;
            r90 = [];
            r90[0] = r91;
            r91 = {color: null};
            r92 = r20.tertiary;
            r91.color = r92;
            r90[1] = r91;
            r78.style = r90;
            r90 = "暂无会话。可在「设置 → 设备管理 → ＋」添加服务。";
            r90 = r90;
            r78.children = r90;
            r86 = Reflect.apply(r89, r2, [r88, r78]);
          case 3680:
            r78 = {children: null};
            r85[1] = r86;
            r78.children = r85;
            r75 = Reflect.apply(r81, r2, [r79, r78]);
          case 3700:
            block = 3804; continue;
          case 3702:
            r79 = r13.jsx;
            r78 = r77.View;
            r77 = {style: null, accessibilityLabel: null, children: null};
            r81 = r11[21];
            r81 = Reflect.apply(r12, r2, [r81]);
            r81 = r81.styles;
            r81 = r81.loadingState;
            r77.style = r81;
            r81 = "drawer.loading";
            r81 = Reflect.apply(r87, r2, [r81]);
            r77.accessibilityLabel = r81;
            r85 = r13.jsx;
            r80 = r80[5];
            r81 = r80.default;
            r80 = {color: null};
            r86 = r20.primary;
            r80.color = r86;
            r80 = Reflect.apply(r85, r2, [r81, r80]);
            r77.children = r80;
            r75 = Reflect.apply(r79, r2, [r78, r77]);
          case 3804:
            block = 4100; continue;
          case 3809:
            r78 = r13.jsx;
            r77 = r13.Fragment;
            r81 = r13.jsx;
            r79 = r11[25];
            r79 = Reflect.apply(r12, r2, [r79]);
            r80 = r79.DrawerSessionDigestList;
            r79 = {items: null, activeSessionId: null, palette: null, colors: null, emptyText: null, footnote: null, batchArchive: null, deviceNames: null, deviceRows: null, onOpen: null, onOpenMenu: null, onArchiveSession: null, onTogglePin: null};
            r85 = r7[40];
            r85 = r85[0];
            r79.items = r85;
            r79.activeSessionId = r57;
            r79.palette = r20;
            r79.colors = r21;
            r85 = r23.searching;
            if (r85) { block = 3893; continue; }
            r85 = "暂无会话。可在「设置 → 设备管理 → ＋」添加服务。";
            r85 = r85;
            block = 3902; continue;
          case 3893:
            r86 = "drawer.emptySearch";
            r85 = Reflect.apply(r87, r2, [r86]);
          case 3902:
            r79.emptyText = r85;
            r85 = r22.footnote;
            r79.footnote = r85;
            r85 = r23.searching;
            r79.batchArchive = r85;
            r85 = r22.deviceNames;
            r79.deviceNames = r85;
            r79.deviceRows = r82;
            r82 = make28985(r7);
            r79.onOpen = r82;
            r85 = r23.searching;
            r82 = void 0;
            if (r85) { block = 3986; continue; }
            r86 = r23.groupMode;
            r85 = "sessions";
            r82 = void 0;
            if (!(r86 === r85)) { block = 3986; continue; }
            r82 = void 0;
            if (!r84) { block = 3986; continue; }
            r82 = make28986(r7);
          case 3986:
            r79.onOpenMenu = r82;
            r84 = r23.searching;
            r82 = void 0;
            if (r84) { block = 4020; continue; }
            r85 = r23.groupMode;
            r84 = "sessions";
            r82 = void 0;
            if (!(r85 === r84)) { block = 4020; continue; }
            r82 = r83;
          case 4020:
            r79.onArchiveSession = r82;
            r83 = r23.searching;
            r82 = void 0;
            if (r83) { block = 4054; continue; }
            r84 = r23.groupMode;
            r83 = "sessions";
            r82 = void 0;
            if (!(r84 === r83)) { block = 4054; continue; }
            r82 = r76;
          case 4054:
            r76 = {children: null};
            r79.onTogglePin = r82;
            r79 = Reflect.apply(r81, r2, [r80, r79]);
            r85 = r7[40];
            r85 = r85[1];
            r82 = [];
            r82[0] = r79;
            r82[1] = r85;
            r76.children = r82;
            r75 = Reflect.apply(r78, r2, [r77, r76]);
          case 4100:
            r50 = r75;
          case 4103:
            r74 = r50;
          case 4106:
            r50 = {children: null};
            r71.children = r74;
            r71 = Reflect.apply(r73, r2, [r72, r71]);
            r70[2] = r71;
            r67.children = r70;
            r67 = Reflect.apply(r69, r2, [r68, r67]);
            r52.children = r67;
            r52 = Reflect.apply(r66, r2, [r65, r52]);
            r50.children = r52;
            r50 = Reflect.apply(r53, r2, [r51, r50]);
            block = 4241; continue;
          case 4158:
            r51 = r11[23];
            r51 = Reflect.apply(r12, r2, [r51]);
            r52 = r51.DrawerArchivedView;
            r51 = {archivedSessions: null, archivedLoading: null, archivedReadFailed: null, archivedLoadingMore: null, onClearArchivedSessions: null, clearingArchived: null, onUnarchiveSession: null, activeSessionId: null, colors: null, drawerPalette: null, renderViewSwitch: null, openSession: null, retryActions: null};
            r51.archivedSessions = r64;
            r51.archivedLoading = r63;
            r51.archivedReadFailed = r62;
            r51.archivedLoadingMore = r61;
            r51.onClearArchivedSessions = r60;
            r51.clearingArchived = r59;
            r51.onUnarchiveSession = r58;
            r51.activeSessionId = r57;
            r51.colors = r21;
            r51.drawerPalette = r20;
            r51.renderViewSwitch = r56;
            r51.openSession = r55;
            r51.retryActions = r54;
            r50 = Reflect.apply(r53, r2, [r52, r51]);
          case 4241:
            r49 = [];
            r49[0] = r50;
            r43.children = r49;
            r43 = Reflect.apply(r48, r2, [r47, r43]);
            r19.children = r43;
            r19 = Reflect.apply(r41, r2, [r33, r19]);
            r10.children = r19;
            r17 = Reflect.apply(r18, r2, [r17, r10]);
            r10 = [];
            r10[0] = r17;
            r17 = null;
            r10[1] = r17;
            r34 = r13.jsx;
            r32 = r32.default;
            r33 = r32.View;
            r32 = {style: null, onLayout: null, children: null};
            r35 = [];
            r35[0] = r37;
            r37 = r11[21];
            r37 = Reflect.apply(r12, r2, [r37]);
            r37 = r37.styles;
            r37 = r37.agentBarFull;
            r35[1] = r37;
            r35[2] = r36;
            r32.style = r35;
            r35 = make28990(r7);
            r32.onLayout = r35;
            r37 = r13.jsx;
            r35 = r11[31];
            r35 = Reflect.apply(r12, r2, [r35]);
            r36 = r35.DrawerAgentFooter;
            r35 = {drawerOpen: null, onToggleDrawer: null, onOpenSearch: null, onContentHeight: null};
            r35.drawerOpen = r40;
            r35.connectionDevice = arg1.connectionDevice;
            r35.drawerVisible = arg1.drawerVisible;
            r35.onOpenConnection = arg1.onOpenConnection;
            r35.onContentHeight = r38;
            r35 = Reflect.apply(r37, r2, [r36, r35]);
            r32.children = r35;
            r32 = Reflect.apply(r34, r2, [r33, r32]);
            r10[2] = r32;
            r19 = r13.jsx;
            r17 = r11[32];
            r17 = Reflect.apply(r12, r2, [r17]);
            r18 = r17.SideDrawerMenu;
            r17 = {target: null, point: null, colors: null, onClose: null, onRenameSession: null, onForkSession: null, onRenameWorkspace: null, onDeleteWorkspace: null, onToggleWorkspacePin: null, onNewInWorkspace: null};
            r17.target = r31;
            r17.point = r30;
            r17.colors = r21;
            r17.onClose = r29;
            r17.onRenameSession = r28;
            r17.onForkSession = r27;
            r17.onRenameWorkspace = r26;
            r17.onDeleteWorkspace = r25;
            r25 = r23.toggleWorkspacePin;
            r17.onToggleWorkspacePin = r25;
            r17.onNewInWorkspace = r24;
            r17 = Reflect.apply(r19, r2, [r18, r17]);
            r10[3] = r17;
            r19 = r13.jsx;
            r17 = r11[33];
            r17 = Reflect.apply(r12, r2, [r17]);
            r18 = r17.DrawerViewOptionsMenu;
            r17 = {colors: null, palette: null, chrome: null};
            r17.colors = r21;
            r17.palette = r20;
            r17.chrome = r23;
            r17 = Reflect.apply(r19, r2, [r18, r17]);
            r10[4] = r17;
            r19 = r13.jsx;
            r17 = r11[34];
            r17 = Reflect.apply(r12, r2, [r17]);
            r18 = r17.DrawerSearchScopeSheet;
            r17 = {chrome: null, options: null};
            r17.chrome = r23;
            r22 = r22.scopeOptions;
            r17.options = r22;
            r17 = Reflect.apply(r19, r2, [r18, r17]);
            r10[5] = r17;
            r19 = r13.jsx;
            r17 = r11[35];
            r17 = Reflect.apply(r12, r2, [r17]);
            r18 = r17.DrawerSelectionBar;
            r17 = {colors: null, palette: null};
            r17.colors = r21;
            r17.palette = r20;
            r17 = Reflect.apply(r19, r2, [r18, r17]);
            r10[6] = r17;
            r13 = r13.jsx;
            r11 = r11[36];
            r11 = Reflect.apply(r12, r2, [r11]);
            r12 = r11.DeviceNetworkPopup;
            r11 = {visible: null, deviceId: null, deviceName: null, channelLabel: null, online: null, credentialState: null, onClose: null, api: null};
            r11.visible = r14;
            r3 = r15 == r5;
            r14 = void 0;
            if (r3) { block = 4701; continue; }
            r14 = r15.deviceId;
          case 4701:
            if (!(r14 == r5)) { block = 4709; continue; }
            r14 = "";
          case 4709:
            r11.deviceId = r14;
            r3 = r15 == r5;
            r14 = void 0;
            if (r3) { block = 4727; continue; }
            r14 = r15.name;
          case 4727:
            if (!(r14 == r5)) { block = 4735; continue; }
            r14 = "";
          case 4735:
            r11.deviceName = r14;
            r3 = r15 == r5;
            r14 = void 0;
            if (r3) { block = 4753; continue; }
            r14 = r15.channel;
          case 4753:
            if (!(r14 == r5)) { block = 4761; continue; }
            r14 = "";
          case 4761:
            r11.channelLabel = r14;
            r3 = r15 == r5;
            r14 = void 0;
            if (r3) { block = 4780; continue; }
            r14 = r15.online;
          case 4780:
            r6 = r14 !== r6;
            r11.online = r6;
            r6 = r15 == r5;
            r14 = void 0;
            if (r6) { block = 4803; continue; }
            r14 = r15.credentialState;
          case 4803:
            r11.credentialState = r14;
            r7 = make28992(r7);
            r11.onClose = r7;
            r14 = null;
            if (!r15) { block = 4849; continue; }
            r6 = r16 == r5;
            r7 = void 0;
            if (r6) { block = 4840; continue; }
            r15 = r15.deviceId;
            r7 = Reflect.apply(r16, r2, [r15]);
          case 4840:
            if (!(r7 == r5)) { block = 4846; continue; }
            r7 = null;
          case 4846:
            r14 = r7;
          case 4849:
            r7 = {children: null};
            r11.api = r14;
            r11 = Reflect.apply(r13, r2, [r12, r11]);
            r10[7] = r11;
            if (arg1.boardActive) r10.push(H.pilot.codeexBoardOrb(arg1, orbScroll));
            r7.children = r10;
            r11 = [];
            r11[0] = r13;
            r11[1] = r8;
            r0 = H.pilot.codeexDrawerSurface;
            r7 = Reflect.apply(r0, r2, [r7, r21, r11]);
            r7 = Reflect.apply(r9, r2, [r8, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F28974
  function make28974(env) {
    return H.capture(function fn28974() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[33];
      if (!(r3)) {
        r2 = r2[34];
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28975
  function make28975(env) {
    return H.capture(function fn28975() {
      const global_Map = H.globalValue("Map");
      const value = env[13];
      const get_groups = value.groups;
      const get_map = get_groups.map;
      const value2 = make35096(void 0);
      const value3 = Reflect.apply(get_map, get_groups, [value2]);
      const value4 = Reflect.construct(global_Map, [value3]);
      return H.isObject(value4) ? value4 : void 0;
    }, env);
  }

  // F28976 · onPress
  function make28976(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r1 = env;
      r1 = r1[9];
      r0 = null;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28977
  function make28977(env) {
    return H.capture(function fn28977(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[2];
      const get_default = value2.default;
      const get_Fragment = get_default.Fragment;
      const value3 = {children: null};
      const value4 = env[29];
      const value5 = value4(arg1);
      value3.children = value5;
      const get_deviceId = arg1.deviceId;
      return get_jsx(get_Fragment, value3, get_deviceId);
    }, env);
  }

  // F28978 · ref
  function make28978(env) {
    return H.capture(function ref(arg1) {
      const value = env[30];
      value.current = arg1;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[20];
      const value5 = value2(value4);
      const get_registerDrawerScrollView = value5.registerDrawerScrollView;
      get_registerDrawerScrollView(arg1);
      return void 0;
    }, env);
  }

  // F28979 · onLayout
  function make28979(env) {
    return H.capture(function onLayout(arg1) {
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      const value = env[35];
      const get_report = value.report;
      Reflect.apply(get_report, value, [get_height]);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[20];
      const value5 = value2(value4);
      const get_publishDrawerViewport = value5.publishDrawerViewport;
      get_publishDrawerViewport(get_height);
      const value6 = env[37];
      const value7 = env[32];
      const get_current = value7.current;
      const value8 = env[31];
      const get_current2 = value8.current;
      value6(get_current, get_current2, get_height);
      return void 0;
    }, env);
  }

  // F28980 · onContentSizeChange
  function make28980(env) {
    return H.capture(function onContentSizeChange(arg1, arg2) {
      const value = env[31];
      value.current = arg2;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[20];
      const value5 = value2(value4);
      const get_publishDrawerContentHeight = value5.publishDrawerContentHeight;
      get_publishDrawerContentHeight(arg2);
      const value6 = env[37];
      const value7 = env[32];
      const get_current = value7.current;
      const value8 = env[35];
      const get_value = value8.value;
      value6(get_current, arg2, get_value);
      return void 0;
    }, env);
  }

  // F28981 · onScrollEndDrag
  function make28981(env) {
    return H.capture(function onScrollEndDrag(arg1) {
      const get_nativeEvent = arg1.nativeEvent;
      const get_contentOffset = get_nativeEvent.contentOffset;
      const get_contentSize = get_nativeEvent.contentSize;
      const get_layoutMeasurement = get_nativeEvent.layoutMeasurement;
      const value = env[32];
      const get_y = get_contentOffset.y;
      value.current = get_y;
      const value2 = env[37];
      const get_y2 = get_contentOffset.y;
      const get_height = get_contentSize.height;
      const get_height2 = get_layoutMeasurement.height;
      value2(get_y2, get_height, get_height2);
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[20];
      const value6 = value3(value5);
      const get_publishDrawerScrollY = value6.publishDrawerScrollY;
      const get_y3 = get_contentOffset.y;
      get_publishDrawerScrollY(get_y3);
      const value7 = env[15];
      const get_onScrollEndDrag = value7.onScrollEndDrag;
      Reflect.apply(get_onScrollEndDrag, value7, []);
      return void 0;
    }, env);
  }

  // F28982 · onMomentumScrollEnd
  function make28982(env) {
    return H.capture(function onMomentumScrollEnd(arg1) {
      const get_nativeEvent = arg1.nativeEvent;
      const get_contentOffset = get_nativeEvent.contentOffset;
      const get_contentSize = get_nativeEvent.contentSize;
      const get_layoutMeasurement = get_nativeEvent.layoutMeasurement;
      const value = env[32];
      const get_y = get_contentOffset.y;
      value.current = get_y;
      const value2 = env[37];
      const get_y2 = get_contentOffset.y;
      const get_height = get_contentSize.height;
      const get_height2 = get_layoutMeasurement.height;
      value2(get_y2, get_height, get_height2);
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[20];
      const value6 = value3(value5);
      const get_publishDrawerScrollY = value6.publishDrawerScrollY;
      const get_y3 = get_contentOffset.y;
      get_publishDrawerScrollY(get_y3);
      const value7 = env[15];
      const get_onMomentumScrollEnd = value7.onMomentumScrollEnd;
      Reflect.apply(get_onMomentumScrollEnd, value7, []);
      return void 0;
    }, env);
  }

  // F28983 · onScroll
  function make28983(env) {
    return H.capture(function onScroll(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r6 = r3[15];
            r5 = r6.onScroll;
            r5 = Reflect.apply(r5, r6, []);
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[20];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.publishDrawerScrollY;
            r5 = r4.nativeEvent;
            r5 = r5.contentOffset;
            r5 = r5.y;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r3[32];
            r5 = r4.nativeEvent;
            r5 = r5.contentOffset;
            r5 = r5.y;
            r6.current = r5;
            r8 = r3[37];
            r5 = r4.nativeEvent;
            r5 = r5.contentOffset;
            r7 = r5.y;
            r5 = r4.nativeEvent;
            r5 = r5.contentSize;
            r6 = r5.height;
            r5 = r4.nativeEvent;
            r5 = r5.layoutMeasurement;
            r5 = r5.height;
            r5 = Reflect.apply(r8, r1, [r7, r6, r5]);
            r5 = r3[2];
            if (!r5) { block = 168; continue; }
            r5 = r3[3];
            if (r5) { block = 170; continue; }
          case 168:
            return r1;
          case 170:
            r4 = r4.nativeEvent;
            r6 = r4.contentOffset;
            r5 = r4.contentSize;
            r4 = r4.layoutMeasurement;
            r6 = r6.y;
            r4 = r4.height;
            r4 = r6 + r4;
            r5 = r5.height;
            r0 = 240;
            r0 = r5 - r0;
            if (!(r4 >= r0)) { block = 237; continue; }
            r3 = r3[4];
            r2 = null;
            if (r3 == r2) { block = 237; continue; }
            r3 = Reflect.apply(r3, r1, []);
          case 237:
            return r1;
        }
      }
    }, env);
  }

  // F28984 · onLayout
  function make28984(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_publishDrawerHeaderHeight = value4.publishDrawerHeaderHeight;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_y = get_layout.y;
      get_publishDrawerHeaderHeight(get_y);
      return void 0;
    }, env);
  }

  // F28985 · onOpen
  function make28985(env) {
    return H.capture(function onOpen(arg1) {
      const value = env[16];
      const get_session = arg1.session;
      const get_sessionId = get_session.sessionId;
      const get_session2 = arg1.session;
      const get_title = get_session2.title;
      const get_deviceId = arg1.deviceId;
      value(get_sessionId, get_title, get_deviceId);
      const value2 = env[13];
      const get_closeSearch = value2.closeSearch;
      Reflect.apply(get_closeSearch, value2, []);
      return void 0;
    }, env);
  }

  // F28986
  function make28986(env) {
    return H.capture(function fn28986(arg1, arg2) {
      const value = env[26];
      const value2 = {kind: "session", value: null};
      value2.value = arg1;
      return value(value2, arg2);
    }, env);
  }

  // F28987
  function make28987(env) {
    return H.capture(function fn28987(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[21];
      const value7 = value4(value6);
      const get_styles = value7.styles;
      const get_groupSection = get_styles.groupSection;
      value3.style = get_groupSection;
      const value8 = env[29];
      const value9 = value8(arg1);
      value3.children = value9;
      const get_deviceId = arg1.deviceId;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value10 = Reflect.apply(get_concat, "device:", [get_deviceId]);
      return get_jsx(get_View, value3, value10);
    }, env);
  }

  // F28988
  function make28988(env) {
    return H.capture(function fn28988() {
      return void 0;
    }, env);
  }

  // F28989 · renderGroup
  function make28989(env) {
    return H.capture(function renderGroup(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      r23 = env;
      r20 = H.scope(env);
      r6 = arg1;
      r20[0] = r6;
      r7 = arg3;
      r20[1] = r7;
      r9 = r23[38];
      r8 = r9.get;
      r7 = r6.key;
      r8 = Reflect.apply(r8, r9, [r7]);
      r4 = null;
      if (!(!(r8 == r4))) {
        r8 = -1;
      }
      r7 = r23[39];
      r22 = r7[r8];
      if (!(!(r22 == r4))) {
        r22 = 0;
      }
      r7 = r6.deviceId;
      r2 = void 0;
      r9 = void 0;
      if (r7) {
        r11 = r23[0];
        r10 = r11.get;
        r7 = r6.deviceId;
        r9 = Reflect.apply(r10, r11, [r7]);
      }
      if (!(!(r9 == r4))) {
        r9 = r23[1];
      }
      r7 = globalThis;
      r7 = H.globalValue("Boolean");
      r10 = Reflect.apply(r7, r2, [r9]);
      r21 = r9;
      if (r10) {
        r0 = 0;
        r1 = r8 === r0;
        if (!(r1)) {
          r7 = r23[13];
          r7 = r7.groups;
          r0 = 1;
          r0 = r8 - r0;
          r7 = r7[r0];
          r3 = r7 == r4;
          r8 = void 0;
          if (!(r3)) {
            r8 = r7.deviceId;
          }
          r7 = r6.deviceId;
          r1 = r8 !== r7;
        }
        r10 = r1;
      }
      if (!(r10)) {
        r7 = r23[28];
        r8 = r7.current;
        r7 = r6.key;
        r0 = 0;
        r8[r7] = r0;
      }
      r7 = r23[21];
      r7 = Reflect.apply(r7, r2, [r6]);
      r15 = !r21;
      if (r21) {
        r8 = r21.online;
        r1 = false;
        r8 = r8 !== r1;
        if (!(r8)) {
          r9 = r21.dataReady;
          r1 = true;
          r1 = r9 === r1;
          if (r1) {
            r9 = r21.credentialState;
            r1 = !r9;
          }
          r8 = r1;
        }
        if (r8) {
          r11 = r23[17];
          r9 = r21.deviceId;
          r9 = r11[r9];
          if (!(!(r9 == r4))) {
            r9 = true;
          }
          r8 = r9;
        }
        r15 = r8;
      }
      r14 = env.p;
      r19 = r14[7];
      r9 = r19.jsxs;
      r8 = r14[2];
      r8 = r8.default;
      r8 = r8.Fragment;
      r11 = null;
      if (r10) {
        r11 = null;
        if (r21) {
          r13 = r19.jsx;
          r10 = r14[3];
          r12 = r10.View;
          r16 = void 0;
          if (!(r15)) {
            r17 = r14[0];
            r10 = r14[1];
            r10 = r10[21];
            r10 = Reflect.apply(r17, r2, [r10]);
            r10 = r10.styles;
            r16 = r10.groupWrap;
          }
          r10 = {style: null, onLayout: null, children: null};
          r10.style = r16;
          r16 = make35097(r20);
          r10.onLayout = r16;
          r16 = r23[29];
          r16 = Reflect.apply(r16, r2, [r21]);
          r10.children = r16;
          r11 = Reflect.apply(r13, r2, [r12, r10]);
        }
      }
      r10 = [];
      r10[0] = r11;
      r13 = r19.jsx;
      r18 = r14[0];
      r17 = r14[1];
      r11 = r17[28];
      r11 = Reflect.apply(r18, r2, [r11]);
      r12 = r11.CollapsibleSection;
      r11 = {expanded: null, animate: null, snap: true, children: null};
      r11.expanded = r15;
      r3 = false;
      if (r21) {
        r16 = r23[18];
        r15 = r21.deviceId;
        r15 = r16[r15];
        r5 = true;
        r3 = r15 === r5;
      }
      r11.animate = r3;
      r16 = r19.jsx;
      r14 = r14[3];
      r15 = r14.View;
      r14 = {style: null, children: null};
      r24 = r17[21];
      r24 = Reflect.apply(r18, r2, [r24]);
      r24 = r24.styles;
      r24 = r24.groupWrap;
      r14.style = r24;
      r19 = r19.jsx;
      r17 = r17[29];
      r17 = Reflect.apply(r18, r2, [r17]);
      r18 = r17.DrawerWorkspaceGroup;
      r17 = {group: null, device: null, expanded: null, animateCollapse: null, showAll: null, dragging: null, palette: null, colors: null, canOpenWorkspaceMenu: null, canOpenSessionMenu: null, activeSessionId: null, onToggle: null, onToggleShowAll: null, onOpenWorkspaceMenu: null, onNewInWorkspace: null, onOpenSession: null, onOpenSessionMenu: null, onArchiveSession: null, onTogglePinSession: null, onReorderSession: null, onDragActiveChange: null, windowTopOffset: null, gesture: null, onDragHandleLayout: null};
      r17.group = r6;
      r17.device = r21;
      r17.expanded = r7;
      r21 = r23[19];
      r7 = r6.key;
      r7 = r21[r7];
      r3 = true;
      r3 = r7 === r3;
      r17.animateCollapse = r3;
      r21 = r23[20];
      r7 = r6.key;
      r21 = r21[r7];
      if (!(!(r21 == r4))) {
        r21 = false;
      }
      r7 = arg4;
      r17.showAll = r21;
      r17.dragging = r7;
      r7 = r23[12];
      r17.palette = r7;
      r7 = r23[11];
      r17.colors = r7;
      r7 = r23[24];
      r7 = Reflect.apply(r7, r2, [r6]);
      r17.canOpenWorkspaceMenu = r7;
      r7 = r23[25];
      r17.canOpenSessionMenu = r7;
      r7 = r23[10];
      r17.activeSessionId = r7;
      r7 = make35098(r20);
      r17.onToggle = r7;
      r7 = make35099(r20);
      r17.onToggleShowAll = r7;
      r7 = make35100(r20);
      r17.onOpenWorkspaceMenu = r7;
      r7 = make35101(r20);
      r17.onNewInWorkspace = r7;
      r7 = r23[16];
      r17.onOpenSession = r7;
      r7 = make35102(r23);
      r17.onOpenSessionMenu = r7;
      r7 = r23[6];
      r17.onArchiveSession = r7;
      r7 = r23[7];
      r17.onTogglePinSession = r7;
      r7 = r23[13];
      r21 = r7.orderBy;
      r7 = "manual";
      r24 = void 0;
      if (!(!(r21 === r7))) {
        r24 = r23[8];
      }
      r21 = arg2;
      r7 = {children: null};
      r17.onReorderSession = r24;
      r23 = r23[14];
      r17.onDragActiveChange = r23;
      r17.windowTopOffset = r22;
      r17.gesture = r21;
      r20 = make35103(r20);
      r17.onDragHandleLayout = r20;
      r17 = Reflect.apply(r19, r2, [r18, r17]);
      r14.children = r17;
      r14 = Reflect.apply(r16, r2, [r15, r14]);
      r11.children = r14;
      r11 = Reflect.apply(r13, r2, [r12, r11]);
      r10[1] = r11;
      r7.children = r10;
      r6 = r6.key;
      r6 = Reflect.apply(r9, r2, [r8, r7, r6]);
      return r6;
    }, env);
  }

  // F28990 · onLayout
  function make28990(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[36];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      return value(get_height);
    }, env);
  }

  // F28992 · onClose
  function make28992(env) {
    return H.capture(function onClose() {
      const value = env[27];
      return value(false);
    }, env);
  }

  // F35094 · DrawerBodyTsx1
  function make35094(env) {
    return H.capture(function DrawerBodyTsx1() {
      const value = env[0];
      const get_value = value.value;
      const value2 = 1 - get_value;
      const value3 = {borderTopWidth: null, borderTopColor: null};
      const value4 = env[1];
      const get_hairlineWidth = value4.hairlineWidth;
      value3.borderTopWidth = get_hairlineWidth;
      const value5 = env[2];
      const value6 = env[3];
      const get_sidebarBackground = value6.sidebarBackground;
      const value7 = [];
      value7[0] = get_sidebarBackground;
      const get_border = value6.border;
      value7[1] = get_border;
      const value8 = [0, 1];
      const value9 = value5(value2, value8, value7);
      value3.borderTopColor = value9;
      return value3;
    }, env);
  }

  // F35095 · DrawerBodyTsx2
  function make35095(env) {
    return H.capture(function DrawerBodyTsx2() {
      const value = {shadowColor: null, shadowOffset: null, shadowOpacity: null, shadowRadius: 6, elevation: null};
      const value2 = env[0];
      const get_shadow = value2.shadow;
      value.shadowColor = get_shadow;
      const value3 = {width: 0, height: -6};
      value.shadowOffset = value3;
      const value4 = env[1];
      const get_value = value4.value;
      const value5 = 1 - get_value;
      const get_24 = 0.24;
      const value6 = get_24 * value5;
      value.shadowOpacity = value6;
      const get_value2 = value4.value;
      const value7 = 1 - get_value2;
      const value8 = 6 * value7;
      value.elevation = value8;
      return value;
    }, env);
  }

  // F35096
  function make35096(env) {
    return H.capture(function fn35096(arg1, arg2) {
      const get_key = arg1.key;
      const value = [];
      value[0] = get_key;
      value[1] = arg2;
      return value;
    }, env);
  }

  // F35097 · onLayout
  function make35097(env) {
    return H.capture(function onLayout(arg1) {
      const get_p = env.p;
      const value = get_p[28];
      const get_current = value.current;
      const value2 = env[0];
      const get_key = value2.key;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      get_current[get_key] = get_height;
      return void 0;
    }, env);
  }

  // F35098 · onToggle
  function make35098(env) {
    return H.capture(function onToggle() {
      const get_p = env.p;
      const value = get_p[22];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F35099 · onToggleShowAll
  function make35099(env) {
    return H.capture(function onToggleShowAll() {
      const get_p = env.p;
      const value = get_p[23];
      const value2 = env[0];
      const get_key = value2.key;
      return value(get_key);
    }, env);
  }

  // F35100 · onOpenWorkspaceMenu
  function make35100(env) {
    return H.capture(function onOpenWorkspaceMenu(arg1) {
      const get_p = env.p;
      const value = get_p[26];
      const value2 = {kind: "workspace", value: null};
      const value3 = env[0];
      value2.value = value3;
      return value(value2, arg1);
    }, env);
  }

  // F35101 · onNewInWorkspace
  function make35101(env) {
    return H.capture(function onNewInWorkspace() {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = env[0];
      const get_cwd = value2.cwd;
      const get_workspaceId = value2.workspaceId;
      const get_deviceId = value2.deviceId;
      return value(get_cwd, get_workspaceId, get_deviceId);
    }, env);
  }

  // F35102 · onOpenSessionMenu
  function make35102(env) {
    return H.capture(function onOpenSessionMenu(arg1, arg2) {
      const value = env[26];
      const value2 = {kind: "session", value: null};
      value2.value = arg1;
      return value(value2, arg2);
    }, env);
  }

  // F35103 · onDragHandleLayout
  function make35103(env) {
    return H.capture(function onDragHandleLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[1];
      r3 = env.p;
      r3 = r3[28];
      r3 = r3.current;
      r2 = r2[0];
      r2 = r2.key;
      r3 = r3[r2];
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r2 = arg1;
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2, r3]);
      return r2;
    }, env);
  }

  return make2782(void 0);
};
