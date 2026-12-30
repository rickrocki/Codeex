// Metro 2752 · SideDrawer
module.exports = function(H) {
  // F2753
  function make2753(env) {
    return H.capture(function module2752(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SideDrawer = void 0;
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
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      scope[6] = "dsh.mobile.workspace.expanded.v1";
      scope[7] = "dsh.mobile.device.expanded.v1";
      scope[8] = 800;
      scope[9] = 260;
      const value10 = [];
      scope[10] = value10;
      scope[11] = 0;
      scope[12] = make18198(scope);
      const value11 = {code: "(function SideDrawerTsx1(){let[openProgress]=this.__closure;return openProgress?openProgress.value>0:false;})"};
      scope[13] = value11;
      const value12 = {code: "(function SideDrawerTsx2(open_0,wasOpen){let[runOnJS,onProgressLive]=this.__closure;if(open_0!==wasOpen)runOnJS(onProgressLive)(open_0);})"};
      scope[14] = value12;
      const get_default3 = value7.default;
      const get_memo = get_default3.memo;
      const value13 = make18199(scope);
      const value14 = Reflect.apply(get_memo, get_default3, [value13]);
      exports.SideDrawer = value14;
      return void 0;
    }, env);
  }

  // F18198 · nextDrawerOwnerId
  function make18198(env) {
    return H.capture(function nextDrawerOwnerId() {
    }, env);
  }

  // F18199
  function make18199(env) {
    return H.capture(function fn18199(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, r102, r103, r104, r105, r106, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r27 = r9.visible;
            r21 = r9.onClose;
            r31 = r9.groups;
            r35 = r9.deviceGroups;
            r86 = r9.loading;
            r3 = void 0;
            if (!(r86 === r3)) { block = 40; continue; }
            r86 = false;
          case 40:
            r33 = r9.deviceLoading;
            r63 = r9.onRefresh;
            r62 = r9.refreshing;
            if (!(r62 === r3)) { block = 64; continue; }
            r62 = false;
          case 64:
            r14 = r9.onSessionRead;
            if (!(r14 === r3)) { block = 79; continue; }
            r14 = make28828(r3);
          case 79:
            r34 = H.scope(env);
            r34[0] = r14;
            r32 = r9.onOpenSession;
            r34[1] = r32;
            r36 = r9.activeSessionId;
            if (!(r36 === r3)) { block = 108; continue; }
            r36 = null;
          case 108:
            r34[2] = r36;
            r74 = r9.onNewInWorkspace;
            r34[3] = r74;
            r73 = r9.onGoHome;
            r71 = r9.onRenameSession;
            r70 = r9.onForkSession;
            r72 = void 0;
            r72 = void 0;
            r72 = void 0;
            r34[4] = r72;
            r67 = r9.onTogglePinSession;
            r34[5] = r67;
            r75 = void 0;
            r75 = void 0;
            r75 = void 0;
            r84 = r9.archivedView;
            if (!(r84 === r3)) { block = 178; continue; }
            r84 = false;
          case 178:
            r38 = env;
            r39 = r38[3];
            r40 = r38[4];
            r37 = H.pilot.codeexIdentifyComputers;
            r35 = Reflect.apply(r37, r3, [r39, r35]);
            r37 = H.pilot.codeexSelected;
            r84 = Reflect.apply(r37, r3, [r84, r35, r31]);
            r34[6] = r84;
            r37 = H.pilot.codeexDrawer;
            r38 = false;
            r31 = Reflect.apply(r37, r3, [r31, r84, r38]);
            r38 = true;
            r35 = Reflect.apply(r37, r3, [r35, r84, r38]);
            r38 = [];
            r38[0] = r35;
            r38[1] = r84;
            r37 = H.pilot.codeexComputers;
            r37 = Reflect.apply(r37, r3, [r39, r40, r38]);
            r35 = r37[0];
            r37 = r37[1];
            r34[72] = r37;
            r37 = H.pilot.codeexFlat;
            r31 = Reflect.apply(r37, r3, [r31, r35]);
            r84 = false;
            r83 = r9.archivedSessions;
            if (!(r83 === r3)) { block = 302; continue; }
            r83 = [];
          case 302:
            r82 = r9.archivedLoading;
            if (!(r82 === r3)) { block = 314; continue; }
            r82 = false;
          case 314:
            r81 = r9.archivedReadFailed;
            if (!(r81 === r3)) { block = 326; continue; }
            r81 = false;
          case 326:
            r80 = r9.archivedHasMore;
            if (!(r80 === r3)) { block = 338; continue; }
            r80 = false;
          case 338:
            r79 = r9.archivedLoadingMore;
            if (!(r79 === r3)) { block = 350; continue; }
            r79 = false;
          case 350:
            r78 = r9.onLoadMoreArchived;
            r10 = r9.onToggleArchivedView;
            r34[7] = r10;
            r77 = void 0;
            r77 = void 0;
            r77 = void 0;
            r76 = r9.clearingArchived;
            if (!(r76 === r3)) { block = 384; continue; }
            r76 = false;
          case 384:
            r66 = r9.onReorderSession;
            r34[8] = r66;
            r64 = r9.onReorderDevice;
            r65 = r9.onReorderWorkspace;
            r34[9] = r65;
            r69 = r9.onRenameWorkspace;
            r34[10] = r69;
            r68 = r9.onDeleteWorkspace;
            r34[11] = r68;
            r10 = r9.onAddWorkspace;
            r34[12] = r10;
            r26 = r9.docked;
            if (!(r26 === r3)) { block = 452; continue; }
            r26 = false;
          case 452:
            r25 = r9.push;
            if (!(r25 === r3)) { block = 463; continue; }
            r25 = false;
          case 463:
            r20 = r9.panelWidth;
            r18 = r9.pushStyle;
            r24 = r9.flow;
            if (!(r24 === r3)) { block = 487; continue; }
            r24 = false;
          case 487:
            r23 = r9.side;
            if (!(r23 === r3)) { block = 501; continue; }
            r23 = "left";
          case 501:
            r34[13] = r23;
            r28 = r9.blank;
            if (!(r28 === r3)) { block = 517; continue; }
            r28 = false;
          case 517:
            r34[14] = r28;
            r15 = r9.customContent;
            r34[15] = r15;
            r38 = r9.deviceApiFor;
            r34[16] = r38;
            r12 = r9.live;
            if (!(r12 === r3)) { block = 553; continue; }
            r12 = true;
          case 553:
            r10 = env;
            r37 = r9.openProgress;
            r34[17] = r37;
            r34[18] = r3;
            r34[19] = r3;
            r34[20] = r3;
            r34[21] = r3;
            r34[22] = r3;
            r34[23] = r3;
            r34[24] = r3;
            r34[25] = r3;
            r34[26] = r3;
            r34[27] = r3;
            r34[28] = r3;
            r34[29] = r3;
            r34[30] = r3;
            r34[31] = r3;
            r34[32] = r3;
            r34[33] = r3;
            r34[34] = r3;
            r34[35] = r3;
            r34[36] = r3;
            r34[37] = r3;
            r34[38] = r3;
            r34[39] = r3;
            r34[40] = r3;
            r34[41] = r3;
            r34[42] = r3;
            r34[43] = r3;
            r34[44] = r3;
            r34[45] = r3;
            r34[46] = r3;
            r34[47] = r3;
            r34[48] = r3;
            r34[49] = r3;
            r34[50] = r3;
            r34[51] = r3;
            r34[52] = r3;
            r34[53] = r3;
            r34[54] = r3;
            r34[55] = r3;
            r34[56] = r3;
            r34[57] = r3;
            r34[58] = r3;
            r34[59] = r3;
            r34[60] = r3;
            r34[61] = r3;
            r34[62] = r3;
            r34[63] = r3;
            r34[64] = r3;
            r34[65] = r3;
            r34[66] = r3;
            r34[67] = r3;
            r34[68] = r3;
            r34[69] = r3;
            r34[70] = r3;
            r34[71] = r3;
            r17 = r10[0];
            r13 = r10[1];
            r9 = r13[6];
            r9 = Reflect.apply(r17, r3, [r9]);
            r11 = r9.useActionTraceRegion;
            r9 = "right-drawer-shell";
            r16 = "left";
            if (!(r23 === r16)) { block = 825; continue; }
            r9 = "left-drawer";
          case 825:
            r9 = Reflect.apply(r11, r3, [r9]);
            r9 = r13[7];
            r9 = Reflect.apply(r17, r3, [r9]);
            r9 = r9.usePageVisible;
            r16 = Reflect.apply(r9, r3, []);
            r11 = r10[3];
            r9 = r11.useState;
            r6 = false;
            r19 = Reflect.apply(r9, r3, [r6]);
            r22 = r19;
            r9 = H.begin(r22);
            r19 = r22;
            step = H.next(r9); if (step) { r19 = step.value; } else { r9 = r19 = void 0; };
            r29 = r9;
            r7 = r29 === r3;
            r30 = void 0;
            if (r7) { block = 893; continue; }
            r30 = r19;
          case 893:
            r34[18] = r30;
            r19 = void 0;
            if (r7) { block = 927; continue; }
            step = H.next(r9); if (step) { r22 = step.value; } else { r9 = r22 = void 0; };
            r29 = r9;
            r4 = r29 === r3;
            r19 = void 0;
            r7 = r4;
            if (r4) { block = 927; continue; }
            r19 = r22;
            r7 = r4;
          case 927:
            r34[19] = r19;
            if (r7) { block = 937; continue; }
            H.close(r9, false);
          case 937:
            r9 = r11.useRef;
            r9 = Reflect.apply(r9, r3, [r6]);
            r34[20] = r9;
            r19 = r11.useRef;
            r7 = null;
            r19 = Reflect.apply(r19, r3, [r7]);
            r34[21] = r19;
            r19 = r11.useRef;
            r19 = Reflect.apply(r19, r3, [r7]);
            r34[22] = r19;
            r29 = r11.useCallback;
            r22 = [];
            r22[0] = r23;
            r19 = make28829(r34);
            r19 = Reflect.apply(r29, r3, [r19, r22]);
            r34[23] = r19;
            r39 = r11.useEffect;
            r29 = [];
            r22 = make28830(r34);
            r22 = Reflect.apply(r39, r3, [r22, r29]);
            r22 = r13[9];
            r22 = Reflect.apply(r17, r3, [r22]);
            r39 = r22.useAnimatedReaction;
            r29 = r10[13];
            r22 = [];
            r22[0] = r29;
            r22[1] = r37;
            r29 = H.scope(null);
            r29[0] = r3;
            r42 = r22;
            r40 = H.begin(r42);
            r22 = r42;
            step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
            r22 = r40;
            r4 = r22 === r3;
            r22 = void 0;
            if (r4) { block = 1098; continue; }
            r22 = r41;
          case 1098:
            r41 = void 0;
            if (r4) { block = 1128; continue; }
            step = H.next(r40); if (step) { r42 = step.value; } else { r40 = r42 = void 0; };
            r43 = r40;
            r5 = r43 === r3;
            r41 = void 0;
            r4 = r5;
            if (r5) { block = 1128; continue; }
            r41 = r42;
            r4 = r5;
          case 1128:
            r29[0] = r41;
            if (r4) { block = 1138; continue; }
            H.close(r40, false);
          case 1138:
            r29 = make35027(r29);
            r40 = [];
            r40[0] = r41;
            r29.__closure = r40;
            r0 = 17444254385678.0;
            r29.__workletHash = r0;
            r29.__initData = r22;
            r22 = r10[14];
            r40 = [];
            r40[0] = r22;
            r22 = r13[9];
            r22 = Reflect.apply(r17, r3, [r22]);
            r22 = r22.runOnJS;
            r40[1] = r22;
            r40[2] = r19;
            r22 = H.scope(null);
            r22[0] = r3;
            r22[1] = r3;
            r44 = r40;
            r41 = H.begin(r44);
            r40 = r44;
            step = H.next(r41); if (step) { r42 = step.value; } else { r41 = r42 = void 0; };
            r40 = r41;
            r4 = r40 === r3;
            r40 = void 0;
            if (r4) { block = 1256; continue; }
            r40 = r42;
          case 1256:
            r43 = void 0;
            if (r4) { block = 1289; continue; }
            r42 = r44;
            step = H.next(r41); if (step) { r42 = step.value; } else { r41 = r42 = void 0; };
            r45 = r41;
            r5 = r45 === r3;
            r43 = void 0;
            r4 = r5;
            if (r5) { block = 1289; continue; }
            r43 = r42;
            r4 = r5;
          case 1289:
            r22[0] = r43;
            r42 = void 0;
            if (r4) { block = 1323; continue; }
            step = H.next(r41); if (step) { r44 = step.value; } else { r41 = r44 = void 0; };
            r45 = r41;
            r5 = r45 === r3;
            r42 = void 0;
            r4 = r5;
            if (r5) { block = 1323; continue; }
            r42 = r44;
            r4 = r5;
          case 1323:
            r22[1] = r42;
            if (r4) { block = 1333; continue; }
            H.close(r41, false);
          case 1333:
            r22 = make35028(r22);
            r41 = [];
            r41[0] = r43;
            r41[1] = r42;
            r22.__closure = r41;
            r0 = 5239101207817.0;
            r22.__workletHash = r0;
            r22.__initData = r40;
            r22 = Reflect.apply(r39, r3, [r29, r22]);
            r29 = r11.useEffect;
            r22 = [];
            r22[0] = r37;
            r22[1] = r19;
            r19 = make28831(r34);
            r19 = Reflect.apply(r29, r3, [r19, r22]);
            if (!r37) { block = 1418; continue; }
            r12 = r30;
          case 1418:
            r34[24] = r12;
            r19 = r11.useState;
            r19 = Reflect.apply(r19, r3, [r6]);
            r39 = r19;
            r22 = H.begin(r39);
            r19 = r39;
            step = H.next(r22); if (step) { r29 = step.value; } else { r22 = r29 = void 0; };
            r19 = r22;
            r4 = r19 === r3;
            r19 = void 0;
            if (r4) { block = 1460; continue; }
            r19 = r29;
          case 1460:
            r29 = void 0;
            if (r4) { block = 1490; continue; }
            step = H.next(r22); if (step) { r39 = step.value; } else { r22 = r39 = void 0; };
            r40 = r22;
            r5 = r40 === r3;
            r29 = void 0;
            r4 = r5;
            if (r5) { block = 1490; continue; }
            r29 = r39;
            r4 = r5;
          case 1490:
            r34[25] = r29;
            if (r4) { block = 1500; continue; }
            H.close(r22, false);
          case 1500:
            r4 = !r86;
            r22 = r11.useState;
            r22 = Reflect.apply(r22, r3, [r6]);
            r40 = r22;
            r29 = H.begin(r40);
            r22 = r40;
            step = H.next(r29); if (step) { r39 = step.value; } else { r29 = r39 = void 0; };
            r22 = r29;
            r5 = r22 === r3;
            r22 = void 0;
            if (r5) { block = 1541; continue; }
            r22 = r39;
          case 1541:
            r34[26] = r22;
            r39 = void 0;
            if (r5) { block = 1575; continue; }
            step = H.next(r29); if (step) { r40 = step.value; } else { r29 = r40 = void 0; };
            r41 = r29;
            r8 = r41 === r3;
            r39 = void 0;
            r5 = r8;
            if (r8) { block = 1575; continue; }
            r39 = r40;
            r5 = r8;
          case 1575:
            r34[27] = r39;
            if (r5) { block = 1585; continue; }
            H.close(r29, false);
          case 1585:
            r29 = r22;
            if (!r29) { block = 1594; continue; }
            r29 = r4;
          case 1594:
            if (!r29) { block = 1600; continue; }
            r29 = r19;
          case 1600:
            r19 = r13[10];
            r19 = Reflect.apply(r17, r3, [r19]);
            r19 = r19.useLiveValue;
            r19 = Reflect.apply(r19, r3, [r31, r12, r29]);
            r34[28] = r19;
            r31 = r13[10];
            r31 = Reflect.apply(r17, r3, [r31]);
            r31 = r31.useLiveValue;
            r92 = Reflect.apply(r31, r3, [r35, r12, r29]);
            r34[29] = r92;
            r31 = r13[10];
            r31 = Reflect.apply(r17, r3, [r31]);
            r31 = r31.useLiveValue;
            r31 = Reflect.apply(r31, r3, [r33, r12, r29]);
            r34[30] = r31;
            r35 = r11.useEffect;
            r33 = [];
            r33[0] = r37;
            r33[1] = r22;
            r33[2] = r30;
            r30 = make28832(r34);
            r30 = Reflect.apply(r35, r3, [r30, r33]);
            r30 = r13[11];
            r30 = Reflect.apply(r17, r3, [r30]);
            r30 = r30.useWindowSize;
            r30 = Reflect.apply(r30, r3, []);
            r33 = r30.width;
            r4 = r92 == r7;
            r30 = void 0;
            if (r4) { block = 1748; continue; }
            r30 = r92.length;
          case 1748:
            if (!(r30 == r7)) { block = 1754; continue; }
            r30 = 0;
          case 1754:
            r0 = 1;
            r4 = r30 > r0;
            r34[31] = r4;
            r88 = void 0;
            if (r4) { block = 1794; continue; }
            r5 = r92 == r7;
            r30 = void 0;
            if (r5) { block = 1784; continue; }
            r30 = r92.length;
          case 1784:
            r88 = void 0;
            if (!(r30 === r0)) { block = 1794; continue; }
            r88 = r92[0];
          case 1794:
            r34[32] = r88;
            r30 = globalThis;
            r37 = H.globalValue("Object");
            r35 = r37.values;
            if (r31) { block = 1816; continue; }
            r31 = {};
          case 1816:
            r37 = Reflect.apply(r35, r37, [r31]);
            r35 = r37.some;
            r31 = H.globalValue("Boolean");
            r85 = Reflect.apply(r35, r37, [r31]);
            r87 = r4;
            if (!r87) { block = 1854; continue; }
            r31 = H.globalValue("Boolean");
            r87 = Reflect.apply(r31, r3, [r64]);
          case 1854:
            r31 = r11.useState;
            r37 = Reflect.apply(r31, r3, [r6]);
            r35 = r37;
            r31 = H.begin(r35);
            r37 = r35;
            step = H.next(r31); if (step) { r37 = step.value; } else { r31 = r37 = void 0; };
            r39 = r31;
            r5 = r39 === r3;
            r59 = void 0;
            if (r5) { block = 1892; continue; }
            r59 = r37;
          case 1892:
            r58 = void 0;
            if (r5) { block = 1922; continue; }
            step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
            r37 = r31;
            r8 = r37 === r3;
            r58 = void 0;
            r5 = r8;
            if (r8) { block = 1922; continue; }
            r58 = r35;
            r5 = r8;
          case 1922:
            r34[33] = r58;
            if (r5) { block = 1932; continue; }
            H.close(r31, false);
          case 1932:
            if (r12) { block = 1938; continue; }
            if (!r29) { block = 1946; continue; }
          case 1938:
            r5 = true;
            r9.current = r5;
          case 1946:
            r31 = r11.useEffect;
            r29 = [];
            r29[0] = r12;
            r29[1] = r22;
            r29[2] = r23;
            r22 = make28833(r34);
            r22 = Reflect.apply(r31, r3, [r22, r29]);
            r22 = r13[12];
            r22 = Reflect.apply(r17, r3, [r22]);
            r22 = r22.useScrollFreeze;
            r57 = Reflect.apply(r22, r3, []);
            r29 = r11.useMemo;
            r22 = [];
            r22[0] = r92;
            r22[1] = r19;
            r22[2] = r4;
            r19 = make28834(r34);
            r91 = Reflect.apply(r29, r3, [r19, r22]);
            r29 = r11.useMemo;
            r22 = [];
            r22[0] = r92;
            r19 = make28835(r34);
            r90 = Reflect.apply(r29, r3, [r19, r22]);
            r34[34] = r90;
            r19 = r13[13];
            r19 = Reflect.apply(r17, r3, [r19]);
            r19 = r19.useDrawerChrome;
            r60 = Reflect.apply(r19, r3, [r91, r84, r36]);
            r34[35] = r60;
            r29 = r11.useMemo;
            r22 = [];
            r22[0] = r92;
            r22[1] = r4;
            r19 = r60.groupsByDevice;
            r22[2] = r19;
            r19 = make28836(r34);
            r89 = Reflect.apply(r29, r3, [r19, r22]);
            r19 = r13[14];
            r19 = Reflect.apply(r17, r3, [r19]);
            r19 = r19.useSafeAreaInsets;
            r19 = Reflect.apply(r19, r3, []);
            r22 = r13[15];
            r22 = Reflect.apply(r17, r3, [r22]);
            r22 = r22.useTheme;
            r22 = Reflect.apply(r22, r3, []);
            r31 = r22.mode;
            r22 = r22.colors;
            r34[36] = r22;
            r29 = r13[16];
            r29 = Reflect.apply(r17, r3, [r29]);
            r29 = r29.drawerPaletteFor;
            r61 = Reflect.apply(r29, r3, [r31, r22]);
            r34[37] = r61;
            r29 = r13[17];
            r29 = Reflect.apply(r17, r3, [r29]);
            r29 = r29.useDuoPosture;
            r29 = Reflect.apply(r29, r3, []);
            r31 = r29.active;
            r29 = r13[18];
            r29 = Reflect.apply(r17, r3, [r29]);
            r29 = r29.duoTopInset;
            r35 = r13[18];
            r35 = Reflect.apply(r17, r3, [r35]);
            r35 = r35.getTopBarInset;
            r19 = r19.top;
            r19 = Reflect.apply(r35, r3, [r19]);
            r19 = Reflect.apply(r29, r3, [r19, r31]);
            if (!(r20 == r7)) { block = 2309; continue; }
            r31 = H.globalValue("Math");
            r29 = r31.min;
            r1 = 0.85;
            r2 = r33 * r1;
            r1 = 280;
            r20 = Reflect.apply(r29, r31, [r2, r1]);
          case 2309:
            r31 = r11.useState;
            r29 = {};
            r29 = Reflect.apply(r31, r3, [r29]);
            r35 = r29;
            r31 = H.begin(r35);
            r29 = r35;
            step = H.next(r31); if (step) { r33 = step.value; } else { r31 = r33 = void 0; };
            r29 = r31;
            r4 = r29 === r3;
            r29 = void 0;
            if (r4) { block = 2349; continue; }
            r29 = r33;
          case 2349:
            r34[38] = r29;
            r33 = void 0;
            if (r4) { block = 2383; continue; }
            step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
            r37 = r31;
            r5 = r37 === r3;
            r33 = void 0;
            r4 = r5;
            if (r5) { block = 2383; continue; }
            r33 = r35;
            r4 = r5;
          case 2383:
            r34[39] = r33;
            if (r4) { block = 2393; continue; }
            H.close(r31, false);
          case 2393:
            r31 = r11.useRef;
            r31 = Reflect.apply(r31, r3, [r6]);
            r34[40] = r31;
            r33 = r11.useState;
            r31 = {};
            r33 = Reflect.apply(r33, r3, [r31]);
            r35 = r33;
            r31 = H.begin(r35);
            r33 = r35;
            step = H.next(r31); if (step) { r33 = step.value; } else { r31 = r33 = void 0; };
            r37 = r31;
            r4 = r37 === r3;
            r54 = void 0;
            if (r4) { block = 2447; continue; }
            r54 = r33;
          case 2447:
            r34[41] = r54;
            r33 = void 0;
            if (r4) { block = 2481; continue; }
            step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
            r37 = r31;
            r5 = r37 === r3;
            r33 = void 0;
            r4 = r5;
            if (r5) { block = 2481; continue; }
            r33 = r35;
            r4 = r5;
          case 2481:
            r34[42] = r33;
            if (r4) { block = 2491; continue; }
            H.close(r31, false);
          case 2491:
            r33 = r11.useState;
            r31 = {};
            r33 = Reflect.apply(r33, r3, [r31]);
            r35 = r33;
            r31 = H.begin(r35);
            r33 = r35;
            step = H.next(r31); if (step) { r33 = step.value; } else { r31 = r33 = void 0; };
            r37 = r31;
            r4 = r37 === r3;
            r53 = void 0;
            if (r4) { block = 2531; continue; }
            r53 = r33;
          case 2531:
            r34[43] = r53;
            r33 = void 0;
            if (r4) { block = 2565; continue; }
            step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
            r37 = r31;
            r5 = r37 === r3;
            r33 = void 0;
            r4 = r5;
            if (r5) { block = 2565; continue; }
            r33 = r35;
            r4 = r5;
          case 2565:
            r34[44] = r33;
            if (r4) { block = 2575; continue; }
            H.close(r31, false);
          case 2575:
            r31 = r11.useRef;
            r31 = Reflect.apply(r31, r3, [r6]);
            r34[45] = r31;
            r35 = r11.useEffect;
            r33 = [];
            r31 = make28837(r34);
            r31 = Reflect.apply(r35, r3, [r31, r33]);
            r35 = r11.useEffect;
            r33 = [];
            r33[0] = r29;
            r31 = make28838(r34);
            r31 = Reflect.apply(r35, r3, [r31, r33]);
            r35 = r11.useEffect;
            r33 = [];
            r33[0] = r54;
            r31 = make28839(r34);
            r31 = Reflect.apply(r35, r3, [r31, r33]);
            r31 = r11.useRef;
            r31 = Reflect.apply(r31, r3, [r54]);
            r34[46] = r31;
            r31.current = r54;
            r33 = r11.useRef;
            r31 = H.globalValue("Map");
            r35 = void 0;
            r99 = r35;
            r31 = Reflect.construct(r31, []);
            r31 = H.isObject(r31) ? r31 : r35;
            r31 = Reflect.apply(r33, r3, [r31]);
            r34[47] = r31;
            r35 = r11.useCallback;
            r33 = [];
            r31 = make28840(r34);
            r31 = Reflect.apply(r35, r3, [r31, r33]);
            r34[48] = r31;
            r33 = r11.useState;
            r31 = {};
            r33 = Reflect.apply(r33, r3, [r31]);
            r35 = r33;
            r31 = H.begin(r35);
            r33 = r35;
            step = H.next(r31); if (step) { r33 = step.value; } else { r31 = r33 = void 0; };
            r37 = r31;
            r4 = r37 === r3;
            r51 = void 0;
            if (r4) { block = 2776; continue; }
            r51 = r33;
          case 2776:
            r34[49] = r51;
            r33 = void 0;
            if (r4) { block = 2810; continue; }
            step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
            r37 = r31;
            r5 = r37 === r3;
            r33 = void 0;
            r4 = r5;
            if (r5) { block = 2810; continue; }
            r33 = r35;
            r4 = r5;
          case 2810:
            r34[50] = r33;
            if (r4) { block = 2820; continue; }
            H.close(r31, false);
          case 2820:
            r33 = r11.useState;
            r31 = {};
            r33 = Reflect.apply(r33, r3, [r31]);
            r35 = r33;
            r31 = H.begin(r35);
            r33 = r35;
            step = H.next(r31); if (step) { r33 = step.value; } else { r31 = r33 = void 0; };
            r37 = r31;
            r4 = r37 === r3;
            r52 = void 0;
            if (r4) { block = 2860; continue; }
            r52 = r33;
          case 2860:
            r34[51] = r52;
            r33 = void 0;
            if (r4) { block = 2894; continue; }
            step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
            r37 = r31;
            r5 = r37 === r3;
            r33 = void 0;
            r4 = r5;
            if (r5) { block = 2894; continue; }
            r33 = r35;
            r4 = r5;
          case 2894:
            r34[52] = r33;
            if (r4) { block = 2904; continue; }
            H.close(r31, false);
          case 2904:
            r31 = r11.useState;
            r33 = Reflect.apply(r31, r3, [r7]);
            r35 = r33;
            r31 = H.begin(r35);
            r33 = r35;
            step = H.next(r31); if (step) { r33 = step.value; } else { r31 = r33 = void 0; };
            r37 = r31;
            r4 = r37 === r3;
            r44 = void 0;
            if (r4) { block = 2942; continue; }
            r44 = r33;
          case 2942:
            r33 = void 0;
            if (r4) { block = 2972; continue; }
            step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
            r37 = r31;
            r5 = r37 === r3;
            r33 = void 0;
            r4 = r5;
            if (r5) { block = 2972; continue; }
            r33 = r35;
            r4 = r5;
          case 2972:
            r34[53] = r33;
            if (r4) { block = 2982; continue; }
            H.close(r31, false);
          case 2982:
            r31 = r11.useState;
            r33 = Reflect.apply(r31, r3, [r7]);
            r35 = r33;
            r31 = H.begin(r35);
            r33 = r35;
            step = H.next(r31); if (step) { r33 = step.value; } else { r31 = r33 = void 0; };
            r37 = r31;
            r4 = r37 === r3;
            r43 = void 0;
            if (r4) { block = 3020; continue; }
            r43 = r33;
          case 3020:
            r33 = void 0;
            if (r4) { block = 3050; continue; }
            step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
            r37 = r31;
            r5 = r37 === r3;
            r33 = void 0;
            r4 = r5;
            if (r5) { block = 3050; continue; }
            r33 = r35;
            r4 = r5;
          case 3050:
            r34[54] = r33;
            if (r4) { block = 3060; continue; }
            H.close(r31, false);
          case 3060:
            r33 = r11.useRef;
            r31 = r10[12];
            if (typeof r31 === "function") { block = 3087; continue; }
            r98 = "Trying to call a non-function";
            r31 = H.invalid(r98);
          case 3087:
            r4 = r10[11];
            r0 = r4 + r0;
            r10[11] = r0;
            r31 = H.globalValue("HermesInternal");
            r35 = r31.concat;
            r31 = "";
            r37 = Reflect.apply(r35, r31, [r0]);
            r31 = H.globalValue("HermesInternal");
            r35 = r31.concat;
            r31 = "drawer-";
            r31 = Reflect.apply(r35, r31, [r37]);
            r31 = Reflect.apply(r33, r3, [r31]);
            r37 = r31.current;
            r34[55] = r37;
            r35 = r92;
            if (r35) { block = 3165; continue; }
            r35 = [];
          case 3165:
            r33 = r35.map;
            r31 = make28841(r3);
            r35 = Reflect.apply(r33, r35, [r31]);
            r33 = r35.join;
            r31 = "\u0001";
            r31 = Reflect.apply(r33, r35, [r31]);
            r34[56] = r31;
            r35 = r11.useEffect;
            r33 = [];
            r33[0] = r28;
            r33[1] = r15;
            r33[2] = r12;
            r33[3] = r37;
            r33[4] = r31;
            r31 = make28842(r34);
            r31 = Reflect.apply(r35, r3, [r31, r33]);
            r31 = r11.useState;
            r33 = Reflect.apply(r31, r3, [r7]);
            r35 = r33;
            r31 = H.begin(r35);
            r33 = r35;
            step = H.next(r31); if (step) { r33 = step.value; } else { r31 = r33 = void 0; };
            r37 = r31;
            r4 = r37 === r3;
            r41 = void 0;
            if (r4) { block = 3278; continue; }
            r41 = r33;
          case 3278:
            r33 = void 0;
            if (r4) { block = 3308; continue; }
            step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
            r37 = r31;
            r5 = r37 === r3;
            r33 = void 0;
            r4 = r5;
            if (r5) { block = 3308; continue; }
            r33 = r35;
            r4 = r5;
          case 3308:
            r34[57] = r33;
            if (r4) { block = 3318; continue; }
            H.close(r31, false);
          case 3318:
            r31 = r11.useState;
            r35 = Reflect.apply(r31, r3, [r6]);
            r33 = r35;
            r31 = H.begin(r33);
            r35 = r33;
            step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
            r37 = r31;
            r6 = r37 === r3;
            r40 = void 0;
            if (r6) { block = 3356; continue; }
            r40 = r35;
          case 3356:
            r39 = void 0;
            if (r6) { block = 3386; continue; }
            step = H.next(r31); if (step) { r33 = step.value; } else { r31 = r33 = void 0; };
            r35 = r31;
            r4 = r35 === r3;
            r39 = void 0;
            r6 = r4;
            if (r4) { block = 3386; continue; }
            r39 = r33;
            r6 = r4;
          case 3386:
            r34[58] = r39;
            if (r6) { block = 3396; continue; }
            H.close(r31, false);
          case 3396:
            r31 = H.globalValue("Boolean");
            r30 = r71;
            if (r30) { block = 3411; continue; }
            r30 = r70;
          case 3411:
            r46 = Reflect.apply(r31, r3, [r30]);
            r34[59] = r46;
            r47 = make28843(r34);
            r34[60] = r47;
            r45 = make28844(r34);
            r34[61] = r45;
            r33 = r11.useCallback;
            r31 = [];
            r30 = make28845(r34);
            r42 = Reflect.apply(r33, r3, [r30, r31]);
            r33 = r11.useCallback;
            r31 = [];
            r30 = make28846(r34);
            r95 = Reflect.apply(r33, r3, [r30, r31]);
            r30 = r13[22];
            r30 = Reflect.apply(r17, r3, [r30]);
            r30 = r30.useDrawerFloatDismiss;
            r99 = void 0;
            r98 = r12;
            r97 = r60;
            r96 = r42;
            r94 = r36;
            r93 = r84;
            r30 = Reflect.apply(r30, r99, [r98, r97, r96, r95, r94, r93]);
            r31 = r11.useState;
            r30 = {};
            r30 = Reflect.apply(r31, r3, [r30]);
            r35 = r30;
            r31 = H.begin(r35);
            r30 = r35;
            step = H.next(r31); if (step) { r33 = step.value; } else { r31 = r33 = void 0; };
            r30 = r31;
            r6 = r30 === r3;
            r30 = void 0;
            if (r6) { block = 3554; continue; }
            r30 = r33;
          case 3554:
            r34[62] = r30;
            r33 = void 0;
            if (r6) { block = 3588; continue; }
            step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
            r37 = r31;
            r4 = r37 === r3;
            r33 = void 0;
            r6 = r4;
            if (r4) { block = 3588; continue; }
            r33 = r35;
            r6 = r4;
          case 3588:
            r34[63] = r33;
            if (r6) { block = 3598; continue; }
            H.close(r31, false);
          case 3598:
            r35 = r11.useCallback;
            r33 = [];
            r33[0] = r90;
            r31 = make28847(r34);
            r35 = Reflect.apply(r35, r3, [r31, r33]);
            r34[64] = r35;
            r37 = r11.useEffect;
            r31 = r60.groups;
            r33 = [];
            r33[0] = r31;
            r33[1] = r35;
            r31 = make28848(r34);
            r31 = Reflect.apply(r37, r3, [r31, r33]);
            r33 = r11.useMemo;
            r37 = r60.groups;
            r31 = [];
            r31[0] = r37;
            r31[1] = r35;
            r31[2] = r30;
            r30 = make28849(r34);
            r55 = Reflect.apply(r33, r3, [r30, r31]);
            r33 = r11.useMemo;
            r31 = [];
            r31[0] = r90;
            r6 = r88 == r7;
            r35 = void 0;
            if (r6) { block = 3725; continue; }
            r35 = r88.deviceId;
          case 3725:
            r30 = make28850(r34);
            r31[1] = r35;
            r31 = Reflect.apply(r33, r3, [r30, r31]);
            r33 = r11.useCallback;
            r30 = [];
            r30[0] = r29;
            r29 = make28852(r34);
            r50 = Reflect.apply(r33, r3, [r29, r30]);
            r34[65] = r50;
            r29 = r13[26];
            r29 = Reflect.apply(r17, r3, [r29]);
            r30 = r29.useDrawerDeviceGroupOffsets;
            r29 = {deviceGroups: null, groupsByDevice: null, isGroupExpanded: null, allExpanded: null, deviceById: null, expandedDevices: null, enabled: null};
            r29.deviceGroups = r92;
            r33 = r60.groupsByDevice;
            r29.groupsByDevice = r33;
            r29.isGroupExpanded = r50;
            r29.allExpanded = r51;
            r29.deviceById = r90;
            r29.expandedDevices = r54;
            r29.enabled = r87;
            r29 = Reflect.apply(r30, r3, [r29]);
            r29 = r29.offsets;
            r34[66] = r29;
            r33 = r11.useCallback;
            r30 = [];
            r29 = make28853(r34);
            r49 = Reflect.apply(r33, r3, [r29, r30]);
            r34[67] = r49;
            r33 = r11.useCallback;
            r30 = [];
            r29 = make28854(r34);
            r48 = Reflect.apply(r33, r3, [r29, r30]);
            r34[68] = r48;
            r30 = r11.useCallback;
            r29 = [];
            r29[0] = r38;
            r29[1] = r32;
            r29[2] = r14;
            r14 = make28855(r34);
            r56 = Reflect.apply(r30, r3, [r14, r29]);
            r34[69] = r56;
            r14 = r11.useRef;
            r11 = {};
            r37 = Reflect.apply(r14, r3, [r11]);
            r34[70] = r37;
            r35 = make28856(r34);
            r34[71] = r35;
            r14 = r10[5];
            r30 = r14.jsx;
            r11 = r13[34];
            r11 = Reflect.apply(r17, r3, [r11]);
            r11 = r11.DrawerAttentionContext;
            r29 = r11.Provider;
            r11 = {value: null, children: null};
            r11.value = r31;
            r33 = r14.jsx;
            r31 = r13[35];
            r31 = Reflect.apply(r17, r3, [r31]);
            r32 = r31.DrawerBody;
            r31 = {onClose: null, deviceGroups: null, renderedGroups: null, deviceById: null, emptyDevices: null, singleDevice: null, deviceDragEnabled: null, loading: null, anyDeviceLoading: null, archivedView: null, archivedSessions: null, archivedLoading: null, archivedReadFailed: null, archivedHasMore: null, archivedLoadingMore: null, onLoadMoreArchived: null, onClearArchivedSessions: null, clearingArchived: null, onUnarchiveSession: null, onNewInWorkspace: null, onGoHome: null, onArchiveSession: null, onRenameSession: null, onForkSession: null, onRenameWorkspace: null, onDeleteWorkspace: null, onTogglePinSession: null, onReorderSession: null, onReorderWorkspace: null, onReorderDevice: null, onRefresh: null, refreshing: null, activeSessionId: null, panelWidth: null, topInset: null, colors: null, drawerPalette: null, chrome: null, draggingSession: null, setDraggingSession: null, scrollFreeze: null, openSession: null, attentionSessions: null, expandedDevices: null, animatedDevices: null, animatedGroups: null, allExpanded: null, isGroupExpanded: null, toggleGroup: null, toggleShowAll: null, canOpenWorkspaceMenu: null, canOpenSessionMenu: null, openMenu: null, menuTarget: null, menuPoint: null, closeMenu: null, networkCard: null, networkOpen: null, setNetworkOpen: null, deviceApiFor: null, workspaceHeaderPrefixHeights: null, renderViewSwitch: null, renderDeviceRow: null, renderDeviceBlock: null};
            r31.onClose = r21;
            r31.deviceGroups = r92;
            r31.renderedGroups = r91;
            r31.deviceById = r90;
            r31.emptyDevices = r89;
            r31.singleDevice = r88;
            // The Codex picker has already narrowed this list to the selected computer.
            r31.connectionDevice = r34[6] ? r88 : null;
            r31.drawerVisible = !!(r27 || r26);
            r31.onOpenConnection = make35052(r34);
            r31.deviceDragEnabled = r87;
            r31.loading = r86;
            r31.anyDeviceLoading = r85;
            r31.archivedView = r84;
            r31.archivedSessions = r83;
            r31.archivedLoading = r82;
            r31.archivedReadFailed = r81;
            r31.archivedHasMore = r80;
            r31.archivedLoadingMore = r79;
            r31.onLoadMoreArchived = r78;
            r31.onClearArchivedSessions = r77;
            r31.clearingArchived = r76;
            r31.onUnarchiveSession = r75;
            r31.onNewInWorkspace = r74;
            r31.onGoHome = r73;
            r31.onBoard = arg1.onBoard;
            r31.boardActive = r34[13] === "left" && r12;
            r31.onArchiveSession = r72;
            r31.onRenameSession = r71;
            r31.onForkSession = r70;
            r31.onRenameWorkspace = r69;
            r31.onDeleteWorkspace = r68;
            r31.onTogglePinSession = r67;
            r31.onReorderSession = r66;
            r31.onReorderWorkspace = r65;
            r31.onReorderDevice = r64;
            r31.onRefresh = r63;
            r31.refreshing = r62;
            r31.activeSessionId = r36;
            r31.panelWidth = r20;
            r62 = 0;
            if (r26) { block = 4165; continue; }
            r62 = r19;
          case 4165:
            r36 = make28851(r34);
            r2 = r34[72];
            r34 = make28857(r34);
            r31.topInset = r62;
            r31.colors = r22;
            r31.drawerPalette = r61;
            r31.chrome = r60;
            r31.draggingSession = r59;
            r31.setDraggingSession = r58;
            r31.scrollFreeze = r57;
            r31.openSession = r56;
            r31.attentionSessions = r55;
            r31.expandedDevices = r54;
            r31.animatedDevices = r53;
            r31.animatedGroups = r52;
            r31.allExpanded = r51;
            r31.isGroupExpanded = r50;
            r31.toggleGroup = r49;
            r31.toggleShowAll = r48;
            r31.canOpenWorkspaceMenu = r47;
            r31.canOpenSessionMenu = r46;
            r31.openMenu = r45;
            r31.menuTarget = r44;
            r31.menuPoint = r43;
            r31.closeMenu = r42;
            r31.networkCard = r41;
            r31.networkOpen = r40;
            r31.setNetworkOpen = r39;
            r31.deviceApiFor = r38;
            r31.workspaceHeaderPrefixHeights = r37;
            r31.renderViewSwitch = r36;
            r31.renderDeviceRow = r35;
            r31.renderDeviceBlock = r34;
            r31 = Reflect.apply(r33, r3, [r32, r31]);
            r31 = Reflect.apply(r2, r3, [r31]);
            r11.children = r31;
            r11 = Reflect.apply(r30, r3, [r29, r11]);
            if (r15) { block = 4394; continue; }
            if (r28) { block = 4341; continue; }
            r28 = r9.current;
            r9 = null;
            if (!r28) { block = 4339; continue; }
            r9 = r11;
          case 4339:
            block = 4391; continue;
          case 4341:
            r28 = r14.jsx;
            r10 = r10[4];
            r11 = r10.View;
            r10 = {style: null};
            r29 = r13[30];
            r29 = Reflect.apply(r17, r3, [r29]);
            r29 = r29.styles;
            r29 = r29.blankBody;
            r10.style = r29;
            r9 = Reflect.apply(r28, r3, [r11, r10]);
          case 4391:
            r15 = r9;
          case 4394:
            r11 = r14.jsx;
            r9 = r13[36];
            r9 = Reflect.apply(r17, r3, [r9]);
            r10 = r9.DrawerShell;
            r9 = {visible: null, docked: null, push: null, flow: null, side: null, colors: null, onClose: null, panelWidth: null, topPad: null, pushStyle: null, bodyOrBlank: null};
            r9.visible = r27;
            r9.docked = r26;
            r9.push = r25;
            r9.flow = r24;
            r9.side = r23;
            r9.colors = r22;
            r9.onClose = r21;
            r9.panelWidth = r20;
            r9.topPad = r19;
            r9.pushStyle = r18;
            r14 = r14.jsx;
            r13 = r13[7];
            r13 = Reflect.apply(r17, r3, [r13]);
            r13 = r13.PageVisibleProvider;
            if (!r16) { block = 4490; continue; }
            r16 = r12;
          case 4490:
            r12 = {visible: null, children: null};
            r12.visible = r16;
            r12.children = r15;
            r12 = Reflect.apply(r14, r3, [r13, r12]);
            r9.bodyOrBlank = r12;
            r9 = Reflect.apply(r11, r3, [r10, r9]);
            return r9;
        }
      }
    }, env);
  }

  // F28828 · onSessionRead
  function make28828(env) {
    return H.capture(function onSessionRead() {
      return void 0;
    }, env);
  }

  // F28829
  function make28829(env) {
    return H.capture(function fn28829(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r5 = H.scope(env);
      r11 = arg1;
      r5[0] = r11;
      r8 = env.p;
      r7 = r8[0];
      r6 = r8[1];
      r6 = r6[8];
      r3 = void 0;
      r6 = Reflect.apply(r7, r3, [r6]);
      r12 = r6.traceMark;
      r1 = 0;
      if (r11) {
        r1 = 1;
      }
      r7 = env;
      r10 = r7[20];
      r6 = r10.current;
      r0 = 0;
      if (r6) {
        r0 = 1;
      }
      r14 = r7[13];
      r17 = "drawer:content-live";
      r18 = void 0;
      r16 = r1;
      r15 = r0;
      r6 = Reflect.apply(r12, r18, [r17, r16, r15, r14]);
      r6 = r7[21];
      r9 = r6.current;
      if (r9) {
        r9 = globalThis;
        r12 = H.globalValue("clearTimeout");
        r9 = r6.current;
        r9 = Reflect.apply(r12, r3, [r9]);
        r4 = null;
        r6.current = r4;
      }
      r9 = r7[22];
      r12 = r9.current;
      r4 = null;
      if (!(r12 === r4)) {
        r12 = globalThis;
        r13 = H.globalValue("cancelAnimationFrame");
        r12 = r9.current;
        r12 = Reflect.apply(r13, r3, [r12]);
        r9.current = r4;
      }
      if (r11) {
        r10 = r10.current;
        if (!(r10)) {
          r10 = globalThis;
          r10 = H.globalValue("requestAnimationFrame");
          r7 = make35024(r7);
          r7 = Reflect.apply(r10, r3, [r7]);
          r9.current = r7;
          return r3;
        }
      }
      r7 = globalThis;
      r7 = H.globalValue("setTimeout");
      r4 = r8[9];
      r5 = make35025(r5);
      r5 = Reflect.apply(r7, r3, [r5, r4]);
      r6.current = r5;
      return r3;
    }, env);
  }

  // F28830
  function make28830(env) {
    return H.capture(function fn28830() {
      return make35026(env);
    }, env);
  }

  // F28831
  function make28831(env) {
    return H.capture(function fn28831() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[17];
      if (r4) {
        r4 = r4.value;
        r0 = 0;
        if (!(!(r4 > r0))) {
          r3 = r3[23];
          r2 = true;
          r1 = void 0;
          r3 = Reflect.apply(r3, r1, [r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28832
  function make28832(env) {
    return H.capture(function fn28832() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[17];
      if (r2) {
        r2 = r3[26];
        if (!(r2)) {
          r2 = r3[18];
          if (!(r2)) {
            r2 = H.scope(env);
            r4 = globalThis;
            r4 = H.globalValue("setTimeout");
            r5 = env.p;
            r1 = r5[8];
            r0 = void 0;
            r3 = make35029(r3);
            r3 = Reflect.apply(r4, r0, [r3, r1]);
            r2[0] = r3;
            r2 = make35030(r2);
            return r2;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28833
  function make28833(env) {
    return H.capture(function fn28833() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r5 = env.p;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[8];
      r3 = void 0;
      r5 = Reflect.apply(r6, r3, [r5]);
      r6 = r5.traceMark;
      r5 = r4[24];
      r1 = 0;
      if (r5) {
        r1 = 1;
      }
      r5 = r4[26];
      r0 = 0;
      if (r5) {
        r0 = 1;
      }
      r7 = r4[13];
      r10 = "drawer:content-commit";
      r11 = void 0;
      r9 = r1;
      r8 = r0;
      r4 = Reflect.apply(r6, r11, [r10, r9, r8, r7]);
      return r3;
    }, env);
  }

  // F28834
  function make28834(env) {
    return H.capture(function fn28834() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[31];
      if (!(r0)) {
        r1 = r2[28];
      } else {
        r4 = r2[29];
        if (!(r4)) {
          r4 = [];
        }
        r3 = r4.flatMap;
        r0 = void 0;
        r2 = make35031(r0);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F28835
  function make28835(env) {
    return H.capture(function fn28835() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = globalThis;
      r3 = H.globalValue("Map");
      r1 = env;
      r4 = r1[29];
      if (!(r4)) {
        r4 = [];
      }
      r2 = r4.map;
      r0 = void 0;
      r1 = make35032(r0);
      r5 = Reflect.apply(r2, r4, [r1]);
      r2 = void 0;
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      return r1;
    }, env);
  }

  // F28836
  function make28836(env) {
    return H.capture(function fn28836() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[31];
      if (!(r0)) {
        r1 = [];
      } else {
        r4 = r2[29];
        if (!(r4)) {
          r4 = [];
        }
        r3 = r4.filter;
        r2 = make35033(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F28837
  function make28837(env) {
    return H.capture(function fn28837() {
      const scope = H.scope(env);
      scope[0] = false;
      const global_Promise = H.globalValue("Promise");
      const get_all = global_Promise.all;
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const get_getItem = get_default.getItem;
      const value2 = get_p[6];
      const value3 = Reflect.apply(get_getItem, get_default, [value2]);
      const get_catch = value3.catch;
      const value4 = make35034(void 0);
      const value5 = Reflect.apply(get_catch, value3, [value4]);
      const value6 = [];
      value6[0] = value5;
      const get_default2 = value.default;
      const get_getItem2 = get_default2.getItem;
      const value7 = get_p[7];
      const value8 = Reflect.apply(get_getItem2, get_default2, [value7]);
      const get_catch2 = value8.catch;
      const value9 = make35035(void 0);
      const value10 = Reflect.apply(get_catch2, value8, [value9]);
      value6[1] = value10;
      const value11 = Reflect.apply(get_all, global_Promise, [value6]);
      const get_then = value11.then;
      const value12 = make35036(scope);
      Reflect.apply(get_then, value11, [value12]);
      return make35037(scope);
    }, env);
  }

  // F28838
  function make28838(env) {
    return H.capture(function fn28838() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[40];
      r2 = r2.current;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r2 = env.p;
      r3 = r2[2];
      r4 = r3.default;
      r3 = r4.setItem;
      r2 = r2[6];
      r5 = globalThis;
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r1 = r1[38];
      r1 = Reflect.apply(r5, r6, [r1]);
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28839
  function make28839(env) {
    return H.capture(function fn28839() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[45];
      r2 = r2.current;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r2 = env.p;
      r3 = r2[2];
      r4 = r3.default;
      r3 = r4.setItem;
      r2 = r2[7];
      r5 = globalThis;
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r1 = r1[41];
      r1 = Reflect.apply(r5, r6, [r1]);
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28840
  function make28840(env) {
    return H.capture(function fn28840(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = env.p;
            r2 = H.scope(r3);
            r6 = arg1;
            r2[0] = r6;
            r7 = r4[44];
            r0 = void 0;
            r5 = make35038(r2);
            r5 = Reflect.apply(r7, r0, [r5]);
            r5 = r4[46];
            r5 = r5.current;
            r7 = r5[r6];
            r5 = null;
            if (!(r7 == r5)) { block = 57; continue; }
            r7 = true;
          case 57:
            r1 = !r7;
            r5 = null;
            if (r7) { block = 128; continue; }
            r7 = {content: null, y: null};
            r9 = r3[0];
            r8 = r3[1];
            r10 = r8[19];
            r10 = Reflect.apply(r9, r0, [r10]);
            r10 = r10.drawerContentHeight;
            r10 = Reflect.apply(r10, r0, []);
            r7.content = r10;
            r8 = r8[19];
            r8 = Reflect.apply(r9, r0, [r8]);
            r8 = r8.drawerScrollY;
            r8 = Reflect.apply(r8, r0, []);
            r7.y = r8;
            r5 = r7;
          case 128:
            r2[1] = r5;
            r8 = r4[42];
            r7 = make35039(r2);
            r7 = Reflect.apply(r8, r0, [r7]);
            if (r5) { block = 151; continue; }
            return r0;
          case 151:
            r4 = r4[47];
            r5 = r4.current;
            r4 = r5.get;
            r4 = Reflect.apply(r4, r5, [r6]);
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[19];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.drawerScrollView;
            r3 = Reflect.apply(r3, r0, []);
            r2[2] = r3;
            if (!r4) { block = 207; continue; }
            if (r3) { block = 209; continue; }
          case 207:
            return r0;
          case 209:
            r3 = r4.measureInWindow;
            r2 = make35040(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F28841
  function make28841(env) {
    return H.capture(function fn28841(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F28842
  function make28842(env) {
    return H.capture(function fn28842() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[24];
      if (r2) {
        r2 = r1[14];
        if (!(r2)) {
          r2 = r1[15];
          if (!(r2)) {
            r5 = r1[56];
            if (!(r5)) {
              r4 = [];
            } else {
              r3 = r5.split;
              r2 = "\u0001";
              r4 = Reflect.apply(r3, r5, [r2]);
            }
            r2 = env.p;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[21];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.watchSparklines;
            r2 = r1[55];
            r2 = Reflect.apply(r3, r0, [r2, r4]);
            r1 = make35041(r1);
            return r1;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28843 · canOpenWorkspaceMenu
  function make28843(env) {
    return H.capture(function canOpenWorkspaceMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r4 = arg1;
      r1 = r4.registered;
      r2 = globalThis;
      r3 = H.globalValue("Boolean");
      if (!(r1)) {
        r1 = r5[3];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
      } else {
        r2 = r5[10];
        if (!(r2)) {
          r2 = r5[11];
        }
        if (!(r2)) {
          r6 = r4.git;
          r0 = null;
          r0 = r6 == r0;
          r5 = void 0;
          if (!(r0)) {
            r5 = r6.isRepo;
          }
          r0 = true;
          r2 = r5 === r0;
        }
        if (!(r2)) {
          r2 = r4.workspaceId;
        }
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F28844 · openMenu
  function make28844(env) {
    return H.capture(function openMenu(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r5 = arg1;
      r4 = r5.kind;
      r3 = "session";
      if (!(r4 === r3)) {
        r3 = r2[60];
        r7 = r5.value;
        if (!(typeof r3 === "function")) {
          r10 = "Trying to call a non-function";
          r3 = H.invalid(r10);
        }
        r3 = r7.registered;
        r4 = globalThis;
        r6 = H.globalValue("Boolean");
        if (!(r3)) {
          r3 = r2[3];
          r0 = void 0;
          r3 = Reflect.apply(r6, r0, [r3]);
        } else {
          r4 = r2[10];
          if (!(r4)) {
            r4 = r2[11];
          }
          if (!(r4)) {
            r9 = r7.git;
            r0 = null;
            r0 = r9 == r0;
            r8 = void 0;
            if (!(r0)) {
              r8 = r9.isRepo;
            }
            r0 = true;
            r4 = r8 === r0;
          }
          if (!(r4)) {
            r4 = r7.workspaceId;
          }
          r0 = void 0;
          r3 = Reflect.apply(r6, r0, [r4]);
        }
        r1 = !r3;
      } else {
        r3 = r2[59];
        r1 = !r3;
      }
      r0 = void 0;
      if (!(r1)) {
        r3 = arg2;
        r4 = r2[53];
        r4 = Reflect.apply(r4, r0, [r5]);
        r2 = r2[54];
        r2 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F28845
  function make28845(env) {
    return H.capture(function fn28845() {
      const value = env[53];
      value(null);
      const value2 = env[54];
      value2(null);
      return void 0;
    }, env);
  }

  // F28846
  function make28846(env) {
    return H.capture(function fn28846() {
      const value = env[58];
      return value(false);
    }, env);
  }

  // F28847
  function make28847(env) {
    return H.capture(function fn28847(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = env;
      r2 = r1[34];
      r1 = r2.get;
      if (!(r3)) {
        r3 = "";
      }
      r2 = Reflect.apply(r1, r2, [r3]);
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.online;
      }
      r0 = false;
      r0 = r1 !== r0;
      return r0;
    }, env);
  }

  // F28848
  function make28848(env) {
    return H.capture(function fn28848() {
      const get_p = env.p;
      const scope = H.scope(get_p);
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[23];
      const value4 = value(value3);
      const get_pendingWaitingEntries = value4.pendingWaitingEntries;
      const value5 = env[35];
      const get_groups = value5.groups;
      const value6 = env[64];
      const value7 = get_pendingWaitingEntries(get_groups, value6);
      scope[0] = value7;
      const global_Map = H.globalValue("Map");
      const get_map = value7.map;
      const value8 = make35042(void 0);
      const value9 = Reflect.apply(get_map, value7, [value8]);
      const value10 = Reflect.construct(global_Map, [value9]);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[1] = value11;
      const value12 = env[63];
      const value13 = make35043(scope);
      value12(value13);
      return void 0;
    }, env);
  }

  // F28849
  function make28849(env) {
    return H.capture(function fn28849() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[24];
      const value4 = value(value3);
      const get_buildAttentionSessions = value4.buildAttentionSessions;
      const value5 = env[35];
      const get_groups = value5.groups;
      const value6 = env[64];
      const value7 = env[62];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value8 = Reflect.apply(get_now, global_Date, []);
      return get_buildAttentionSessions(get_groups, value6, value7, value8);
    }, env);
  }

  // F28850
  function make28850(env) {
    return H.capture(function fn28850() {
      var r0, r1, r2, r3;
      r2 = env;
      r1 = {deviceById: null, singleDeviceId: null};
      r3 = r2[34];
      r1.deviceById = r3;
      r3 = r2[32];
      r0 = null;
      r0 = r3 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r3.deviceId;
      }
      r1.singleDeviceId = r2;
      return r1;
    }, env);
  }

  // F28851 · renderViewSwitch
  function make28851(env) {
    return H.capture(function renderViewSwitch() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = env;
      r3 = env.p;
      r4 = r3[5];
      r5 = r4.jsx;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[25];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.ViewSwitchMenu;
      r3 = {archivedView: null, onToggleArchivedView: null, colors: null, hover: null, sessionsMode: null};
      r6 = r7[6];
      r3.archivedView = r6;
      r8 = r7[7];
      r3.onToggleArchivedView = r8;
      r8 = r7[36];
      r3.colors = r8;
      r8 = r7[37];
      r8 = r8.hover;
      r3.hover = r8;
      r7 = r7[35];
      r8 = r7.groupMode;
      r7 = "sessions";
      r0 = r8 === r7;
      if (r0) {
        r0 = !r6;
      }
      r3.sessionsMode = r0;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F28852
  function make28852(env) {
    return H.capture(function fn28852(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("Object");
      r3 = r3.prototype;
      r6 = r3.hasOwnProperty;
      r4 = r6.call;
      r3 = env;
      r3 = r3[38];
      r5 = r1.key;
      if (!(r4 === Function.prototype.call)) {
        r4 = Reflect.apply(r4, r6, [r3, r5]);
      } else {
        r4 = Reflect.apply(r6, r3, [r5]);
      }
      if (!(r4)) {
        r0 = false;
        return r0;
      }
      r2 = H.globalValue("Boolean");
      r1 = r1.key;
      r1 = r3[r1];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F28853
  function make28853(env) {
    return H.capture(function fn28853(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[52];
      const value2 = make35044(scope);
      value(value2);
      const value3 = env[39];
      const value4 = make35045(scope);
      value3(value4);
      return void 0;
    }, env);
  }

  // F28854
  function make28854(env) {
    return H.capture(function fn28854(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[52];
      const value2 = make35046(scope);
      value(value2);
      const value3 = env[50];
      const value4 = make35047(scope);
      value3(value4);
      return void 0;
    }, env);
  }

  // F28855
  function make28855(env) {
    return H.capture(function fn28855(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = H.scope(env);
      r7 = arg1;
      r1[0] = r7;
      r2 = arg2;
      r1[1] = r2;
      r6 = arg3;
      r1[2] = r6;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[27];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.requestSessionOpen;
      if (!(r6)) {
        r6 = "";
      }
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r4 = "|";
      r2 = "";
      r2 = Reflect.apply(r5, r2, [r6, r4, r7]);
      r1 = make35048(r1);
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F28856 · renderDeviceRow
  function make28856(env) {
    return H.capture(function renderDeviceRow(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r10 = H.scope(env);
      r12 = arg1;
      r10[0] = r12;
      r6 = env.p;
      r7 = r6[5];
      r5 = r7.jsx;
      r3 = r6[4];
      r4 = r3.View;
      r3 = {collapsable: false, ref: null, children: null};
      r8 = make35049(r10);
      r3.ref = r8;
      r8 = r7.jsx;
      r7 = r6[0];
      r6 = r6[1];
      r6 = r6[29];
      r1 = void 0;
      r6 = Reflect.apply(r7, r1, [r6]);
      r7 = env[6] ? H.pilot.codeexWorkspaceHeader : r6.DrawerDeviceRow;
      r6 = {device: null, expanded: null, colors: null, palette: null, gesture: null, onDragHandleLayout: null, loading: null, onToggle: null, onAddWorkspace: null, onOpenStatus: null};
      r6.device = r12;
      r9 = r12.online;
      r0 = false;
      r14 = r9 !== r0;
      if (!(r14)) {
        r9 = r12.dataReady;
        r0 = true;
        r0 = r9 === r0;
        if (r0) {
          r9 = r12.credentialState;
          r0 = !r9;
        }
        r14 = r0;
      }
      r9 = env;
      if (r14) {
        r13 = r9[41];
        r11 = r12.deviceId;
        r11 = r13[r11];
        r0 = null;
        if (!(!(r11 == r0))) {
          r11 = true;
        }
        r14 = r11;
      }
      r13 = arg2;
      r11 = arg3;
      r6.expanded = r14;
      r14 = r9[36];
      r6.colors = r14;
      r14 = r9[37];
      r6.palette = r14;
      r6.gesture = r13;
      r6.onDragHandleLayout = r11;
      r13 = r9[30];
      r0 = null;
      r0 = r13 == r0;
      r11 = void 0;
      if (!(r0)) {
        r12 = r12.deviceId;
        r11 = r13[r12];
      }
      r0 = true;
      r0 = r11 === r0;
      r6.loading = r0;
      r11 = make35050(r10);
      r6.onToggle = r11;
      r10 = make35051(r10);
      r6.onAddWorkspace = r10;
      r9 = make35052(r9);
      r6.onOpenStatus = r9;
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      r3.children = r6;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F28857 · renderDeviceBlock
  function make28857(env) {
    return H.capture(function renderDeviceBlock(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = H.scope(env);
              r19 = arg1;
              r14[0] = r19;
              r10 = arguments[3];
              r3 = void 0;
              if (!(r10 === r3)) { block = 21; continue; }
              r10 = false;
            case 21:
              handler = -1;
              r14[1] = r3;
              r14[2] = r3;
              r1 = r19.online;
              r0 = false;
              r20 = r1 !== r0;
              if (r20) { block = 71; continue; }
              r1 = r19.dataReady;
              r0 = true;
              r0 = r1 === r0;
              if (!r0) { block = 68; continue; }
              r1 = r19.credentialState;
              r0 = !r1;
            case 68:
              handler = -1;
              r20 = r0;
            case 71:
              handler = -1;
              r15 = env;
              if (!r20) { block = 101; continue; }
              r1 = r15[41];
              r0 = r19.deviceId;
              r0 = r1[r0];
              r1 = null;
              if (!(r0 == r1)) { block = 98; continue; }
              r0 = true;
            case 98:
              handler = -1;
              r20 = r0;
            case 101:
              handler = -1;
              r0 = r15[35];
              r2 = r0.groupsByDevice;
              r1 = r2.get;
              r0 = r19.deviceId;
              r18 = Reflect.apply(r1, r2, [r0]);
              r17 = null;
              if (!(r18 == r17)) { block = 139; continue; }
              r0 = env.p;
              r18 = r0[10];
            case 139:
              handler = -1;
              r14[1] = r18;
              r0 = r18;
              r1 = H.begin(r0);
              r6 = 0;
            case 151:
              handler = -1;
              r2 = r0;
              step = H.next(r1); if (step) { r2 = step.value; } else { r1 = r2 = void 0; };
              r4 = r1;
              if (r4 === r3) { block = 192; continue; }
              handler = 185;
              r4 = r15[70];
              r4 = r4.current;
              r2 = r2.key;
              r4[r2] = r6;
              block = 151; continue;
            case 185:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 192:
              handler = -1;
              r7 = arg2;
              r5 = arg3;
              r16 = globalThis;
              r2 = H.globalValue("Map");
              r1 = r18.map;
              r0 = make35053(r3);
              r23 = Reflect.apply(r1, r18, [r0]);
              r1 = void 0;
              r24 = r1;
              r0 = Reflect.construct(r2, [r23]);
              r0 = H.isObject(r0) ? r0 : r1;
              r14[2] = r0;
              r8 = env.p;
              r13 = r8[5];
              r2 = r13.jsxs;
              r0 = r8[4];
              r1 = r0.View;
              r4 = r15[71];
              r5 = Reflect.apply(r4, r3, [r19, r7, r5]);
              r4 = [];
              r4[0] = r5;
              r5 = r18.length;
              r6 = r5 > r6;
              r5 = null;
              if (!r6) { block = 543; continue; }
              r7 = r13.jsx;
              r6 = r0.View;
              r9 = void 0;
              if (!r10) { block = 340; continue; }
              r11 = r8[0];
              r0 = r8[1];
              r0 = r0[30];
              r0 = Reflect.apply(r11, r3, [r0]);
              r0 = r0.styles;
              r9 = r0.dragClip;
            case 340:
              handler = -1;
              r0 = {style: null, pointerEvents: null, children: null};
              r0.style = r9;
              r9 = "auto";
              if (!r10) { block = 365; continue; }
              r9 = "none";
            case 365:
              handler = -1;
              r0.pointerEvents = r9;
              r10 = r13.jsx;
              r12 = r8[0];
              r11 = r8[1];
              r8 = r11[31];
              r8 = Reflect.apply(r12, r3, [r8]);
              r9 = r8.CollapsibleSection;
              r8 = {expanded: null, animate: null, snap: true, revealRows: false, children: null};
              r8.expanded = r20;
              r20 = r15[43];
              r19 = r19.deviceId;
              r20 = r20[r19];
              r19 = true;
              r19 = r20 === r19;
              r8.animate = r19;
              r13 = r13.jsx;
              r11 = r11[32];
              r11 = Reflect.apply(r12, r3, [r11]);
              r12 = r11.WorkspaceDragList;
              r11 = {groups: null, enabled: null, onReorder: null, onDragActiveChange: null, renderGroup: null};
              r11.groups = r18;
              r18 = H.globalValue("Boolean");
              r16 = r15[9];
              r18 = Reflect.apply(r18, r3, [r16]);
              r11.enabled = r18;
              if (!(r16 == r17)) { block = 496; continue; }
              r16 = make35054(r3);
            case 496:
              handler = -1;
              r11.onReorder = r16;
              r15 = r15[33];
              r11.onDragActiveChange = r15;
              r14 = make35055(r14);
              r11.renderGroup = r14;
              r11 = Reflect.apply(r13, r3, [r12, r11]);
              r8.children = r11;
              r8 = Reflect.apply(r10, r3, [r9, r8]);
              r0.children = r8;
              r5 = Reflect.apply(r7, r3, [r6, r0]);
            case 543:
              handler = -1;
              r0 = {children: null};
              r4[1] = r5;
              r0.children = r4;
              r0 = Reflect.apply(r2, r3, [r1, r0]);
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

  // F35024
  function make35024(env) {
    return H.capture(function fn35024() {
      const value = env[22];
      value.current = null;
      const value2 = env[19];
      value2(true);
      return void 0;
    }, env);
  }

  // F35025
  function make35025(env) {
    return H.capture(function fn35025() {
      const get_p = env.p;
      const value = get_p[21];
      value.current = null;
      const value2 = get_p[19];
      const value3 = env[0];
      value2(value3);
      return void 0;
    }, env);
  }

  // F35026
  function make35026(env) {
    return H.capture(function fn35026() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[21];
      r3 = r2.current;
      if (r3) {
        r3 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r2.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r1 = r1[22];
      r2 = r1.current;
      r0 = null;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r2 = H.globalValue("cancelAnimationFrame");
        r1 = r1.current;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35027 · SideDrawerTsx1
  function make35027(env) {
    return H.capture(function SideDrawerTsx1() {
      var r0, r1, r2, r3;
      r3 = env;
      r3 = r3[0];
      r1 = false;
      if (r3) {
        r3 = r3.value;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F35028 · SideDrawerTsx2
  function make35028(env) {
    return H.capture(function SideDrawerTsx2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = arg2;
      if (!(r2 === r1)) {
        r1 = env;
        r3 = r1[0];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35029
  function make35029(env) {
    return H.capture(function fn35029() {
      const value = env[27];
      return value(true);
    }, env);
  }

  // F35030
  function make35030(env) {
    return H.capture(function fn35030() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F35031
  function make35031(env) {
    return H.capture(function fn35031(arg1) {
      return arg1.groups;
    }, env);
  }

  // F35032
  function make35032(env) {
    return H.capture(function fn35032(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = [];
      value[0] = get_deviceId;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F35033
  function make35033(env) {
    return H.capture(function fn35033(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[35];
      r3 = r1.groupsByDevice;
      r2 = r3.get;
      r1 = arg1;
      r1 = r1.deviceId;
      r2 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.length;
      }
      r0 = !r1;
      return r0;
    }, env);
  }

  // F35034
  function make35034(env) {
    return H.capture(function fn35034() {
      return null;
    }, env);
  }

  // F35035
  function make35035(env) {
    return H.capture(function fn35035() {
      return null;
    }, env);
  }

  // F35036
  function make35036(env) {
    return H.capture(function fn35036(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r1 = H.begin(r3);
              r0 = r3;
              step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
              r2 = r1;
              r0 = void 0;
              r2 = r2 === r0;
              r6 = void 0;
              if (r2) { block = 30; continue; }
              r6 = r4;
            case 30:
              handler = -1;
              r4 = void 0;
              if (r2) { block = 60; continue; }
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r3 = r1;
              r3 = r3 === r0;
              r4 = void 0;
              r2 = r3;
              if (r3) { block = 60; continue; }
              r4 = r5;
              r2 = r3;
            case 60:
              handler = -1;
              if (r2) { block = 66; continue; }
              H.close(r1, false);
            case 66:
              handler = -1;
              r3 = env;
              r2 = void 0;
              r1 = void 0;
              r3 = r3[0];
              if (r3) { block = 227; continue; }
              if (!r6) { block = 137; continue; }
              handler = 135;
              r3 = globalThis;
              r5 = H.globalValue("JSON");
              r3 = r5.parse;
              r3 = Reflect.apply(r3, r5, [r6]);
              r2 = r3;
              if (!r3) { block = 133; continue; }
              r3 = r2;
              if (!(typeof r3 === "object")) { block = 133; continue; }
              r3 = env.p;
              r3 = r3[39];
              r2 = Reflect.apply(r3, r0, [r2]);
            case 133:
              handler = 135;
              block = 137; continue;
            case 135:
              handler = -1;
              r2 = caught;
            case 137:
              handler = -1;
              if (!r4) { block = 191; continue; }
              handler = 189;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r2 = Reflect.apply(r2, r3, [r4]);
              r1 = r2;
              if (!r2) { block = 187; continue; }
              r2 = r1;
              if (!(typeof r2 === "object")) { block = 187; continue; }
              r2 = env.p;
              r2 = r2[42];
              r1 = Reflect.apply(r2, r0, [r1]);
            case 187:
              handler = 189;
              block = 191; continue;
            case 189:
              handler = -1;
              r1 = caught;
            case 191:
              handler = -1;
              r1 = env.p;
              r3 = r1[40];
              r2 = true;
              r3.current = r2;
              r3 = r1[45];
              r3.current = r2;
              r1 = r1[25];
              r1 = Reflect.apply(r1, r0, [r2]);
              return r0;
            case 227:
              handler = -1;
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

  // F35037
  function make35037(env) {
    return H.capture(function fn35037() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F35038
  function make35038(env) {
    return H.capture(function fn35038(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r3 = r1[0];
      r2 = r4[r3];
      r1 = r4;
      if (!(r2)) {
        r2 = {};
        r6 = r2;
        r5 = r4;
        r4 = H.spread(r6, r5);
        r0 = true;
        H.own(r2, r3, r0, true);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F35039
  function make35039(env) {
    return H.capture(function fn35039(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = {};
      r5 = r1;
      r4 = r3;
      r2 = H.spread(r5, r4);
      r2 = env;
      r2 = r2[0];
      r3 = r3[r2];
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = true;
      }
      r0 = !r3;
      H.own(r1, r2, r0, true);
      return r1;
    }, env);
  }

  // F35040
  function make35040(env) {
    return H.capture(function fn35040(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg4;
      const value = env[2];
      const get_measureInWindow = value.measureInWindow;
      const value2 = make37833(scope);
      Reflect.apply(get_measureInWindow, value, [value2]);
      return void 0;
    }, env);
  }

  // F35041
  function make35041(env) {
    return H.capture(function fn35041() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[21];
      const value4 = value(value3);
      const get_watchSparklines = value4.watchSparklines;
      const value5 = env[55];
      const value6 = [];
      return get_watchSparklines(value5, value6);
    }, env);
  }

  // F35042
  function make35042(env) {
    return H.capture(function fn35042(arg1) {
      const get_key = arg1.key;
      const value = [];
      value[0] = get_key;
      const get_updatedAt = arg1.updatedAt;
      value[1] = get_updatedAt;
      return value;
    }, env);
  }

  // F35043
  function make35043(env) {
    return H.capture(function fn35043(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[23];
      const value4 = value(value3);
      const get_nextWaitingSince = value4.nextWaitingSince;
      const value5 = env[0];
      const get_map = value5.map;
      const value6 = make37834(void 0);
      const value7 = Reflect.apply(get_map, value5, [value6]);
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value8 = Reflect.apply(get_now, global_Date, []);
      const value9 = make37835(env);
      return get_nextWaitingSince(arg1, value7, value8, value9);
    }, env);
  }

  // F35044
  function make35044(env) {
    return H.capture(function fn35044(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r3 = r1[0];
      r1 = r3.key;
      r2 = r4[r1];
      r1 = r4;
      if (!(r2)) {
        r2 = {};
        r6 = r2;
        r5 = r4;
        r4 = H.spread(r6, r5);
        r3 = r3.key;
        r0 = true;
        H.own(r2, r3, r0, true);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F35045
  function make35045(env) {
    return H.capture(function fn35045(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Object");
      r2 = r2.prototype;
      r6 = r2.hasOwnProperty;
      r5 = r6.call;
      r2 = env;
      r2 = r2[0];
      r3 = r2.key;
      if (!(r5 === Function.prototype.call)) {
        r5 = Reflect.apply(r5, r6, [r4, r3]);
      } else {
        r5 = Reflect.apply(r6, r4, [r3]);
      }
      r3 = false;
      if (r5) {
        r5 = H.globalValue("Boolean");
        r1 = r2.key;
        r1 = r4[r1];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r1]);
      }
      r1 = {};
      r8 = r1;
      r7 = r4;
      r4 = H.spread(r8, r7);
      r2 = r2.key;
      r0 = !r3;
      H.own(r1, r2, r0, true);
      return r1;
    }, env);
  }

  // F35046
  function make35046(env) {
    return H.capture(function fn35046(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r3 = r1[0];
      r2 = r4[r3];
      r1 = r4;
      if (!(r2)) {
        r2 = {};
        r6 = r2;
        r5 = r4;
        r4 = H.spread(r6, r5);
        r0 = true;
        H.own(r2, r3, r0, true);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F35047
  function make35047(env) {
    return H.capture(function fn35047(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = {};
      r5 = r1;
      r4 = r3;
      r2 = H.spread(r5, r4);
      r2 = env;
      r2 = r2[0];
      r3 = r3[r2];
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = false;
      }
      r0 = !r3;
      H.own(r1, r2, r0, true);
      return r1;
    }, env);
  }

  // F35048
  function make35048(env) {
    return H.capture(function fn35048() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r3 = env.p;
      r6 = r3[16];
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r7 = void 0;
      if (!(r2)) {
        r5 = r4[2];
        if (!(r5)) {
          r5 = "";
        }
        r5 = Reflect.apply(r6, r0, [r5]);
        r1 = r5 == r1;
        r7 = void 0;
        if (!(r1)) {
          r7 = r5.session;
        }
      }
      if (r7) {
        r5 = env.p.p;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[28];
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r5.noteSessionOpenedFromList;
        r5 = r4[0];
        r5 = Reflect.apply(r6, r0, [r7, r5]);
      }
      r7 = r3[1];
      r5 = r4[0];
      r6 = r4[1];
      r4 = r4[2];
      r6 = Reflect.apply(r7, r0, [r5, r6, r4]);
      r3 = r3[0];
      r3 = Reflect.apply(r3, r0, [r5, r4]);
      return r0;
    }, env);
  }

  // F35049 · ref
  function make35049(env) {
    return H.capture(function ref(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg1;
      r2 = env.p;
      r2 = r2[47];
      r3 = r2.current;
      if (!(r4)) {
        r5 = r3.delete;
        r2 = r1[0];
        r2 = r2.deviceId;
        r2 = Reflect.apply(r5, r3, [r2]);
      } else {
        r2 = r3.set;
        r1 = r1[0];
        r1 = r1.deviceId;
        r1 = Reflect.apply(r2, r3, [r1, r4]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35050 · onToggle
  function make35050(env) {
    return H.capture(function onToggle() {
      const get_p = env.p;
      const value = get_p[48];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(get_deviceId);
    }, env);
  }

  // F35051 · onAddWorkspace
  function make35051(env) {
    return H.capture(function onAddWorkspace() {
      const get_p = env.p;
      const value = get_p[12];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(get_deviceId);
    }, env);
  }

  // F35052 · onOpenStatus
  function make35052(env) {
    return H.capture(function onOpenStatus(arg1) {
      const value = env[57];
      value(arg1);
      const value2 = env[58];
      value2(true);
      return void 0;
    }, env);
  }

  // F35053
  function make35053(env) {
    return H.capture(function fn35053(arg1, arg2) {
      const get_key = arg1.key;
      const value = [];
      value[0] = get_key;
      value[1] = arg2;
      return value;
    }, env);
  }

  // F35054
  function make35054(env) {
    return H.capture(function fn35054() {
      return void 0;
    }, env);
  }

  // F35055 · renderGroup
  function make35055(env) {
    return H.capture(function renderGroup(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r14 = env;
      r13 = env.p;
      r12 = H.scope(r13);
      r5 = arg1;
      r12[0] = r5;
      r6 = arg3;
      r12[1] = r6;
      r6 = env.p.p;
      r11 = r6[5];
      r8 = r11.jsx;
      r10 = r6[0];
      r9 = r6[1];
      r6 = r9[33];
      r1 = void 0;
      r6 = Reflect.apply(r10, r1, [r6]);
      r7 = r6.StaggerReveal;
      r6 = {index: null, count: null, enabled: null, children: null};
      r17 = r14[2];
      r16 = r17.get;
      r15 = r5.key;
      r15 = Reflect.apply(r16, r17, [r15]);
      r6.index = r15;
      r15 = r14[1];
      r15 = r15.length;
      r6.count = r15;
      r16 = r13[43];
      r14 = r14[0];
      r15 = r14.deviceId;
      r15 = r16[r15];
      r2 = true;
      r3 = r15 === r2;
      r6.enabled = r3;
      r11 = r11.jsx;
      r9 = r9[16];
      r9 = Reflect.apply(r10, r1, [r9]);
      r10 = r9.DrawerWorkspaceGroup;
      r9 = {group: null, device: null, dragging: null, expanded: null, animateCollapse: null, showAll: null, palette: null, colors: null, canOpenWorkspaceMenu: null, canOpenSessionMenu: null, activeSessionId: null, onToggle: null, onToggleShowAll: null, onOpenWorkspaceMenu: null, onNewInWorkspace: null, onOpenSession: null, onOpenSessionMenu: null, onArchiveSession: null, onTogglePinSession: null, onReorderSession: null, onDragActiveChange: null, windowTopOffset: null, gesture: null, onDragHandleLayout: null};
      r9.group = r5;
      r9.device = r14;
      r14 = arg4;
      r9.dragging = r14;
      r14 = r13[65];
      r14 = Reflect.apply(r14, r1, [r5]);
      r9.expanded = r14;
      r15 = r13[51];
      r14 = r5.key;
      r14 = r15[r14];
      r3 = r14 === r2;
      r9.animateCollapse = r3;
      r15 = r13[49];
      r14 = r5.key;
      r14 = r15[r14];
      r3 = null;
      if (!(!(r14 == r3))) {
        r14 = false;
      }
      r9.showAll = r14;
      r14 = r13[37];
      r9.palette = r14;
      r14 = r13[36];
      r9.colors = r14;
      r14 = r13[60];
      if (!(typeof r14 === "function")) {
        r21 = "Trying to call a non-function";
        r14 = H.invalid(r21);
      }
      r14 = r5.registered;
      r15 = globalThis;
      r16 = H.globalValue("Boolean");
      if (!(r14)) {
        r14 = r13[3];
        r14 = Reflect.apply(r16, r1, [r14]);
      } else {
        r15 = r13[10];
        if (!(r15)) {
          r15 = r13[11];
        }
        if (!(r15)) {
          r18 = r5.git;
          r4 = r18 == r3;
          r17 = void 0;
          if (!(r4)) {
            r17 = r18.isRepo;
          }
          r15 = r17 === r2;
        }
        if (!(r15)) {
          r15 = r5.workspaceId;
        }
        r14 = Reflect.apply(r16, r1, [r15]);
      }
      r9.canOpenWorkspaceMenu = r14;
      r14 = r13[59];
      r9.canOpenSessionMenu = r14;
      r14 = r13[2];
      r9.activeSessionId = r14;
      r14 = make37836(r12);
      r9.onToggle = r14;
      r14 = make37837(r12);
      r9.onToggleShowAll = r14;
      r14 = make37838(r12);
      r9.onOpenWorkspaceMenu = r14;
      r14 = make37839(r12);
      r9.onNewInWorkspace = r14;
      r14 = r13[69];
      r9.onOpenSession = r14;
      r14 = make37840(r13);
      r9.onOpenSessionMenu = r14;
      r14 = r13[4];
      r9.onArchiveSession = r14;
      r14 = r13[5];
      r9.onTogglePinSession = r14;
      r14 = r13[35];
      r16 = r14.orderBy;
      r15 = "manual";
      r14 = void 0;
      if (!(!(r16 === r15))) {
        r14 = r13[8];
      }
      r9.onReorderSession = r14;
      r14 = r13[33];
      r9.onDragActiveChange = r14;
      r15 = r13[66];
      r14 = r15.get;
      r13 = r5.key;
      r14 = Reflect.apply(r14, r15, [r13]);
      if (!(!(r14 == r3))) {
        r14 = 0;
      }
      r13 = arg2;
      r9.windowTopOffset = r14;
      r9.gesture = r13;
      r12 = make37841(r12);
      r9.onDragHandleLayout = r12;
      r9 = Reflect.apply(r11, r1, [r10, r9]);
      r6.children = r9;
      r5 = r5.key;
      r5 = Reflect.apply(r8, r1, [r7, r6, r5]);
      return r5;
    }, env);
  }

  // F37833
  function make37833(env) {
    return H.capture(function fn37833(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r8 = env;
      r3 = env.p.p;
      r11 = r3[0];
      r7 = r3[1];
      r3 = r7[19];
      r1 = void 0;
      r3 = Reflect.apply(r11, r1, [r3]);
      r3 = r3.drawerContentHeight;
      r10 = Reflect.apply(r3, r1, []);
      r3 = r7[20];
      r3 = Reflect.apply(r11, r1, [r3]);
      r5 = r3.expandRevealDelta;
      r4 = {scrollY: null, viewport: null, rowTop: null, rowHeight: null, addedHeight: null, maxScrollY: null};
      r3 = env.p;
      r6 = r3[1];
      r9 = r6.y;
      r4.scrollY = r9;
      r9 = r7[19];
      r9 = Reflect.apply(r11, r1, [r9]);
      r9 = r9.drawerViewportHeight;
      r9 = Reflect.apply(r9, r1, []);
      r4.viewport = r9;
      r12 = r8[0];
      r9 = arg2;
      r9 = r12 - r9;
      r4.rowTop = r9;
      r8 = r8[1];
      r4.rowHeight = r8;
      r8 = r6.content;
      r8 = r10 - r8;
      r4.addedHeight = r8;
      r8 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r7 = r7[19];
      r7 = Reflect.apply(r11, r1, [r7]);
      r7 = r7.drawerViewportHeight;
      r7 = Reflect.apply(r7, r1, []);
      r7 = r10 - r7;
      r0 = 0;
      r7 = Reflect.apply(r8, r9, [r0, r7]);
      r4.maxScrollY = r7;
      r7 = Reflect.apply(r5, r1, [r4]);
      r2 = null;
      if (!(r7 === r2)) {
        r5 = r3[2];
        r4 = r5.scrollTo;
        r3 = {y: null, animated: true};
        r6 = r6.y;
        r6 = r6 + r7;
        r3.y = r6;
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      return r1;
    }, env);
  }

  // F37834
  function make37834(env) {
    return H.capture(function fn37834(arg1) {
      return arg1.key;
    }, env);
  }

  // F37835
  function make37835(env) {
    return H.capture(function fn37835(arg1) {
      const value = env[1];
      const get_get = value.get;
      return Reflect.apply(get_get, value, [arg1]);
    }, env);
  }

  // F37836 · onToggle
  function make37836(env) {
    return H.capture(function onToggle() {
      const get_p = env.p;
      const value = get_p[67];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F37837 · onToggleShowAll
  function make37837(env) {
    return H.capture(function onToggleShowAll() {
      const get_p = env.p;
      const value = get_p[68];
      const value2 = env[0];
      const get_key = value2.key;
      return value(get_key);
    }, env);
  }

  // F37838 · onOpenWorkspaceMenu
  function make37838(env) {
    return H.capture(function onOpenWorkspaceMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env.p;
      r3 = r2[61];
      r5 = {kind: "workspace", value: null};
      r4 = env;
      r4 = r4[0];
      r5.value = r4;
      if (!(typeof r3 === "function")) {
        r10 = "Trying to call a non-function";
        r3 = H.invalid(r10);
      }
      r4 = r5.kind;
      r3 = "session";
      if (!(r4 === r3)) {
        r3 = r2[60];
        r7 = r5.value;
        if (!(typeof r3 === "function")) {
          r10 = "Trying to call a non-function";
          r3 = H.invalid(r10);
        }
        r3 = r7.registered;
        r4 = globalThis;
        r6 = H.globalValue("Boolean");
        if (!(r3)) {
          r3 = r2[3];
          r0 = void 0;
          r3 = Reflect.apply(r6, r0, [r3]);
        } else {
          r4 = r2[10];
          if (!(r4)) {
            r4 = r2[11];
          }
          if (!(r4)) {
            r9 = r7.git;
            r0 = null;
            r0 = r9 == r0;
            r8 = void 0;
            if (!(r0)) {
              r8 = r9.isRepo;
            }
            r0 = true;
            r4 = r8 === r0;
          }
          if (!(r4)) {
            r4 = r7.workspaceId;
          }
          r0 = void 0;
          r3 = Reflect.apply(r6, r0, [r4]);
        }
        r0 = !r3;
      } else {
        r3 = r2[59];
        r0 = !r3;
      }
      if (!(r0)) {
        r3 = arg1;
        r4 = r2[53];
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r5]);
        r2 = r2[54];
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37839 · onNewInWorkspace
  function make37839(env) {
    return H.capture(function onNewInWorkspace() {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      const get_cwd = value2.cwd;
      const get_workspaceId = value2.workspaceId;
      const get_deviceId = value2.deviceId;
      return value(get_cwd, get_workspaceId, get_deviceId);
    }, env);
  }

  // F37840 · onOpenSessionMenu
  function make37840(env) {
    return H.capture(function onOpenSessionMenu(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[61];
      r5 = {kind: "session", value: null};
      r4 = arg1;
      r5.value = r4;
      if (!(typeof r3 === "function")) {
        r10 = "Trying to call a non-function";
        r3 = H.invalid(r10);
      }
      r4 = r5.kind;
      r3 = "session";
      if (!(r4 === r3)) {
        r3 = r2[60];
        r7 = r5.value;
        if (!(typeof r3 === "function")) {
          r10 = "Trying to call a non-function";
          r3 = H.invalid(r10);
        }
        r3 = r7.registered;
        r4 = globalThis;
        r6 = H.globalValue("Boolean");
        if (!(r3)) {
          r3 = r2[3];
          r0 = void 0;
          r3 = Reflect.apply(r6, r0, [r3]);
        } else {
          r4 = r2[10];
          if (!(r4)) {
            r4 = r2[11];
          }
          if (!(r4)) {
            r9 = r7.git;
            r0 = null;
            r0 = r9 == r0;
            r8 = void 0;
            if (!(r0)) {
              r8 = r9.isRepo;
            }
            r0 = true;
            r4 = r8 === r0;
          }
          if (!(r4)) {
            r4 = r7.workspaceId;
          }
          r0 = void 0;
          r3 = Reflect.apply(r6, r0, [r4]);
        }
        r0 = !r3;
      } else {
        r3 = r2[59];
        r0 = !r3;
      }
      if (!(r0)) {
        r3 = arg2;
        r4 = r2[53];
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r5]);
        r2 = r2[54];
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37841 · onDragHandleLayout
  function make37841(env) {
    return H.capture(function onDragHandleLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[1];
      r3 = env.p;
      r3 = r3[70];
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

  return make2753(void 0);
};
