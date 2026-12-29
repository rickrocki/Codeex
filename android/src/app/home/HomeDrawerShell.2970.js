// Metro 2970 · HomeDrawerShell
module.exports = function(H) {
  // F2971
  function make2971(env) {
    return H.capture(function module2970(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HomeDrawerShell = make19031(scope);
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
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const value13 = {code: "(function HomeDrawerShellTsx1(){let[progress,rightProgress,shellRadius,compact]=this.__closure;const opened=Math.max(progress.value,rightProgress.value);return{borderRadius:shellRadius(compact,opened)};})"};
      scope[7] = value13;
      const value14 = {code: "(function HomeDrawerShellTsx2(){let[showMenu,interpolate,progress,panelWidth,Extrapolation,rightProgress]=this.__closure;if(!showMenu){return{transform:[{translateX:0}]};}return{transform:[{translateX:interpolate(progress.value,[0,1],[0,panelWidth],Extrapolation.CLAMP)+interpolate(rightProgress.value,[0,1],[0,-panelWidth],Extrapolation.CLAMP)}]};})"};
      scope[8] = value14;
      const value15 = {code: "(function HomeDrawerShellTsx3(){let[interpolate,progress,panelWidth,Extrapolation]=this.__closure;return{transform:[{translateX:interpolate(progress.value,[0,1],[-panelWidth,0],Extrapolation.CLAMP)}]};})"};
      scope[9] = value15;
      const value16 = {code: "(function HomeDrawerShellTsx4(){let[interpolate,rightProgress,panelWidth,Extrapolation]=this.__closure;return{transform:[{translateX:interpolate(rightProgress.value,[0,1],[panelWidth,0],Extrapolation.CLAMP)}]};})"};
      scope[10] = value16;
      return void 0;
    }, env);
  }

  // F19031 · HomeDrawerShell
  function make19031(env) {
    return H.capture(function HomeDrawerShell(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r11 = arg1;
            r9 = r10[0];
            r5 = r10[1];
            r4 = r5[7];
            r2 = void 0;
            r4 = Reflect.apply(r9, r2, [r4]);
            r4 = r4.c;
            r0 = 59;
            r6 = Reflect.apply(r4, r2, [r0]);
            r16 = r11.showMenu;
            r8 = r11.overlaySwipeDisabled;
            r7 = r11.panelWidth;
            r4 = r11.drawer;
            r33 = r11.leftPanel;
            r30 = r11.rightPanel;
            r20 = r11.onCardLayout;
            r27 = r11.onStackLayout;
            r18 = r11.overlay;
            r15 = r11.after;
            r26 = r11.children;
            r12 = false;
            if (r8 === r2) { block = 112; continue; }
            r12 = r8;
          case 112:
            r8 = r5[8];
            r8 = Reflect.apply(r9, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r29 = r8.colors;
            r8 = H.pilot.codeexAppearance;
            r29 = Reflect.apply(r8, r2, [r29]);
            r8 = r5[9];
            r8 = Reflect.apply(r9, r2, [r8]);
            r8 = r8.useShellCompact;
            r11 = Reflect.apply(r8, r2, []);
            r8 = r10[2];
            r13 = r8.useContext;
            r8 = r5[10];
            r8 = Reflect.apply(r9, r2, [r8]);
            r8 = r8.DrawerSwipeGestureContext;
            r17 = Reflect.apply(r13, r2, [r8]);
            r8 = r5[11];
            r8 = Reflect.apply(r9, r2, [r8]);
            r8 = r8.useSafeAreaInsets;
            r8 = Reflect.apply(r8, r2, []);
            r28 = r8.right;
            r23 = r4.progress;
            r21 = r4.rightProgress;
            r24 = r4.leftOpenSV;
            r22 = r4.rightOpenSV;
            r14 = r4.drawerGesture;
            r8 = r4.surfaceGesture;
            r13 = r4.disabledDrawerGesture;
            r25 = r4.closeAny;
            r4 = r5[12];
            r4 = Reflect.apply(r9, r2, [r4]);
            r4 = r4.useDrawerSwipeEnabled;
            r34 = Reflect.apply(r4, r2, []);
            r4 = r10[4];
            r19 = r4.useAnimatedStyle;
            r32 = r10[7];
            r31 = [];
            r31[0] = r32;
            r31[1] = r23;
            r31[2] = r21;
            r32 = r5[13];
            r32 = Reflect.apply(r9, r2, [r32]);
            r32 = r32.shellRadius;
            r31[3] = r32;
            r31[4] = r11;
            r11 = H.scope(null);
            r11[0] = r2;
            r11[1] = r2;
            r11[2] = r2;
            r11[3] = r2;
            r39 = r31;
            r32 = H.begin(r39);
            r31 = r39;
            step = H.next(r32); if (step) { r35 = step.value; } else { r32 = r35 = void 0; };
            r31 = r32;
            r1 = r31 === r2;
            r31 = void 0;
            if (r1) { block = 388; continue; }
            r31 = r35;
          case 388:
            r38 = void 0;
            if (r1) { block = 421; continue; }
            r35 = r39;
            step = H.next(r32); if (step) { r35 = step.value; } else { r32 = r35 = void 0; };
            r36 = r32;
            r3 = r36 === r2;
            r38 = void 0;
            r1 = r3;
            if (r3) { block = 421; continue; }
            r38 = r35;
            r1 = r3;
          case 421:
            r11[0] = r38;
            r37 = void 0;
            if (r1) { block = 458; continue; }
            r35 = r39;
            step = H.next(r32); if (step) { r35 = step.value; } else { r32 = r35 = void 0; };
            r36 = r32;
            r3 = r36 === r2;
            r37 = void 0;
            r1 = r3;
            if (r3) { block = 458; continue; }
            r37 = r35;
            r1 = r3;
          case 458:
            r11[1] = r37;
            r36 = void 0;
            if (r1) { block = 495; continue; }
            r35 = r39;
            step = H.next(r32); if (step) { r35 = step.value; } else { r32 = r35 = void 0; };
            r40 = r32;
            r3 = r40 === r2;
            r36 = void 0;
            r1 = r3;
            if (r3) { block = 495; continue; }
            r36 = r35;
            r1 = r3;
          case 495:
            r11[2] = r36;
            r35 = void 0;
            if (r1) { block = 529; continue; }
            step = H.next(r32); if (step) { r39 = step.value; } else { r32 = r39 = void 0; };
            r40 = r32;
            r3 = r40 === r2;
            r35 = void 0;
            r1 = r3;
            if (r3) { block = 529; continue; }
            r35 = r39;
            r1 = r3;
          case 529:
            r11[3] = r35;
            if (r1) { block = 539; continue; }
            H.close(r32, false);
          case 539:
            r11 = make35634(r11);
            r32 = [];
            r32[0] = r38;
            r32[1] = r37;
            r32[2] = r36;
            r32[3] = r35;
            r11.__closure = r32;
            r0 = 1155444092691.0;
            r11.__workletHash = r0;
            r11.__initData = r31;
            r31 = Reflect.apply(r19, r2, [r11]);
            r19 = r4.useAnimatedStyle;
            r11 = r10[8];
            r32 = [];
            r32[0] = r11;
            r32[1] = r16;
            r11 = r4.interpolate;
            r32[2] = r11;
            r32[3] = r23;
            r32[4] = r7;
            r11 = r4.Extrapolation;
            r32[5] = r11;
            r32[6] = r21;
            r11 = H.scope(null);
            r11[0] = r2;
            r11[1] = r2;
            r11[2] = r2;
            r11[3] = r2;
            r11[4] = r2;
            r11[5] = r2;
            r42 = r32;
            r35 = H.begin(r42);
            r32 = r42;
            step = H.next(r35); if (step) { r36 = step.value; } else { r35 = r36 = void 0; };
            r32 = r35;
            r1 = r32 === r2;
            r32 = void 0;
            if (r1) { block = 709; continue; }
            r32 = r36;
          case 709:
            r41 = void 0;
            if (r1) { block = 742; continue; }
            r36 = r42;
            step = H.next(r35); if (step) { r36 = step.value; } else { r35 = r36 = void 0; };
            r37 = r35;
            r3 = r37 === r2;
            r41 = void 0;
            r1 = r3;
            if (r3) { block = 742; continue; }
            r41 = r36;
            r1 = r3;
          case 742:
            r11[0] = r41;
            r40 = void 0;
            if (r1) { block = 779; continue; }
            r36 = r42;
            step = H.next(r35); if (step) { r36 = step.value; } else { r35 = r36 = void 0; };
            r37 = r35;
            r3 = r37 === r2;
            r40 = void 0;
            r1 = r3;
            if (r3) { block = 779; continue; }
            r40 = r36;
            r1 = r3;
          case 779:
            r11[1] = r40;
            r39 = void 0;
            if (r1) { block = 816; continue; }
            r36 = r42;
            step = H.next(r35); if (step) { r36 = step.value; } else { r35 = r36 = void 0; };
            r37 = r35;
            r3 = r37 === r2;
            r39 = void 0;
            r1 = r3;
            if (r3) { block = 816; continue; }
            r39 = r36;
            r1 = r3;
          case 816:
            r11[2] = r39;
            r38 = void 0;
            if (r1) { block = 853; continue; }
            r36 = r42;
            step = H.next(r35); if (step) { r36 = step.value; } else { r35 = r36 = void 0; };
            r37 = r35;
            r3 = r37 === r2;
            r38 = void 0;
            r1 = r3;
            if (r3) { block = 853; continue; }
            r38 = r36;
            r1 = r3;
          case 853:
            r11[3] = r38;
            r37 = void 0;
            if (r1) { block = 890; continue; }
            r36 = r42;
            step = H.next(r35); if (step) { r36 = step.value; } else { r35 = r36 = void 0; };
            r43 = r35;
            r3 = r43 === r2;
            r37 = void 0;
            r1 = r3;
            if (r3) { block = 890; continue; }
            r37 = r36;
            r1 = r3;
          case 890:
            r11[4] = r37;
            r36 = void 0;
            if (r1) { block = 924; continue; }
            step = H.next(r35); if (step) { r42 = step.value; } else { r35 = r42 = void 0; };
            r43 = r35;
            r3 = r43 === r2;
            r36 = void 0;
            r1 = r3;
            if (r3) { block = 924; continue; }
            r36 = r42;
            r1 = r3;
          case 924:
            r11[5] = r36;
            if (r1) { block = 934; continue; }
            H.close(r35, false);
          case 934:
            r11 = make35635(r11);
            r35 = [];
            r35[0] = r41;
            r35[1] = r40;
            r35[2] = r39;
            r35[3] = r38;
            r35[4] = r37;
            r35[5] = r36;
            r11.__closure = r35;
            r0 = 15064209282236.0;
            r11.__workletHash = r0;
            r11.__initData = r32;
            r32 = Reflect.apply(r19, r2, [r11]);
            r19 = r4.useAnimatedStyle;
            r11 = r10[9];
            r35 = [];
            r35[0] = r11;
            r11 = r4.interpolate;
            r35[1] = r11;
            r35[2] = r23;
            r35[3] = r7;
            r11 = r4.Extrapolation;
            r35[4] = r11;
            r11 = H.scope(null);
            r11[0] = r2;
            r11[1] = r2;
            r11[2] = r2;
            r11[3] = r2;
            r41 = r35;
            r36 = H.begin(r41);
            r35 = r41;
            step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
            r35 = r36;
            r1 = r35 === r2;
            r35 = void 0;
            if (r1) { block = 1096; continue; }
            r35 = r37;
          case 1096:
            r40 = void 0;
            if (r1) { block = 1129; continue; }
            r37 = r41;
            step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
            r38 = r36;
            r3 = r38 === r2;
            r40 = void 0;
            r1 = r3;
            if (r3) { block = 1129; continue; }
            r40 = r37;
            r1 = r3;
          case 1129:
            r11[0] = r40;
            r39 = void 0;
            if (r1) { block = 1166; continue; }
            r37 = r41;
            step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
            r38 = r36;
            r3 = r38 === r2;
            r39 = void 0;
            r1 = r3;
            if (r3) { block = 1166; continue; }
            r39 = r37;
            r1 = r3;
          case 1166:
            r11[1] = r39;
            r38 = void 0;
            if (r1) { block = 1203; continue; }
            r37 = r41;
            step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
            r42 = r36;
            r3 = r42 === r2;
            r38 = void 0;
            r1 = r3;
            if (r3) { block = 1203; continue; }
            r38 = r37;
            r1 = r3;
          case 1203:
            r11[2] = r38;
            r37 = void 0;
            if (r1) { block = 1237; continue; }
            step = H.next(r36); if (step) { r41 = step.value; } else { r36 = r41 = void 0; };
            r42 = r36;
            r3 = r42 === r2;
            r37 = void 0;
            r1 = r3;
            if (r3) { block = 1237; continue; }
            r37 = r41;
            r1 = r3;
          case 1237:
            r11[3] = r37;
            if (r1) { block = 1247; continue; }
            H.close(r36, false);
          case 1247:
            r11 = make35636(r11);
            r36 = [];
            r36[0] = r40;
            r36[1] = r39;
            r36[2] = r38;
            r36[3] = r37;
            r11.__closure = r36;
            r0 = 13206645944717.0;
            r11.__workletHash = r0;
            r11.__initData = r35;
            r11 = Reflect.apply(r19, r2, [r11]);
            r19 = r4.useAnimatedStyle;
            r36 = r10[10];
            r35 = [];
            r35[0] = r36;
            r36 = r4.interpolate;
            r35[1] = r36;
            r35[2] = r21;
            r35[3] = r7;
            r7 = r4.Extrapolation;
            r35[4] = r7;
            r7 = H.scope(null);
            r7[0] = r2;
            r7[1] = r2;
            r7[2] = r2;
            r7[3] = r2;
            r41 = r35;
            r36 = H.begin(r41);
            r35 = r41;
            step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
            r35 = r36;
            r1 = r35 === r2;
            r35 = void 0;
            if (r1) { block = 1401; continue; }
            r35 = r37;
          case 1401:
            r40 = void 0;
            if (r1) { block = 1434; continue; }
            r37 = r41;
            step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
            r38 = r36;
            r3 = r38 === r2;
            r40 = void 0;
            r1 = r3;
            if (r3) { block = 1434; continue; }
            r40 = r37;
            r1 = r3;
          case 1434:
            r7[0] = r40;
            r39 = void 0;
            if (r1) { block = 1471; continue; }
            r37 = r41;
            step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
            r38 = r36;
            r3 = r38 === r2;
            r39 = void 0;
            r1 = r3;
            if (r3) { block = 1471; continue; }
            r39 = r37;
            r1 = r3;
          case 1471:
            r7[1] = r39;
            r38 = void 0;
            if (r1) { block = 1508; continue; }
            r37 = r41;
            step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
            r42 = r36;
            r3 = r42 === r2;
            r38 = void 0;
            r1 = r3;
            if (r3) { block = 1508; continue; }
            r38 = r37;
            r1 = r3;
          case 1508:
            r7[2] = r38;
            r37 = void 0;
            if (r1) { block = 1542; continue; }
            step = H.next(r36); if (step) { r41 = step.value; } else { r36 = r41 = void 0; };
            r42 = r36;
            r3 = r42 === r2;
            r37 = void 0;
            r1 = r3;
            if (r3) { block = 1542; continue; }
            r37 = r41;
            r1 = r3;
          case 1542:
            r7[3] = r37;
            if (r1) { block = 1552; continue; }
            H.close(r36, false);
          case 1552:
            r7 = make35637(r7);
            r36 = [];
            r36[0] = r40;
            r36[1] = r39;
            r36[2] = r38;
            r36[3] = r37;
            r7.__closure = r36;
            r0 = 1760479198087.0;
            r7.__workletHash = r0;
            r7.__initData = r35;
            r19 = Reflect.apply(r19, r2, [r7]);
            r7 = r13;
            if (!r16) { block = 1631; continue; }
            r7 = r13;
            if (!r34) { block = 1631; continue; }
            r7 = r13;
            if (r12) { block = 1631; continue; }
            r7 = r8;
          case 1631:
            r12 = r6[0];
            r8 = r29.sidebarBackground;
            if (!(r12 === r8)) { block = 1651; continue; }
            r13 = r6[1];
            block = 1720; continue;
          case 1651:
            r8 = r5[14];
            r8 = Reflect.apply(r9, r2, [r8]);
            r8 = r8.styles;
            r12 = r8.flex;
            r8 = [];
            r8[0] = r12;
            r12 = {backgroundColor: null};
            r34 = r29.sidebarBackground;
            r12.backgroundColor = r34;
            r8[1] = r12;
            r12 = r29.sidebarBackground;
            r0 = 0;
            r6[r0] = r12;
            r0 = 1;
            r6[r0] = r8;
            r13 = r8;
          case 1720:
            r8 = r6[2];
            if (!(r8 === r33)) { block = 1750; continue; }
            r8 = r6[3];
            if (!(r8 === r16)) { block = 1750; continue; }
            r8 = r6[4];
            if (!(r8 === r11)) { block = 1750; continue; }
            r12 = r6[5];
            block = 1791; continue;
          case 1750:
            r8 = null;
            if (!r16) { block = 1760; continue; }
            r8 = Reflect.apply(r33, r2, [r11]);
          case 1760:
            r0 = 2;
            r6[r0] = r33;
            r0 = 3;
            r6[r0] = r16;
            r0 = 4;
            r6[r0] = r11;
            r0 = 5;
            r6[r0] = r8;
            r12 = r8;
          case 1791:
            r8 = r6[6];
            if (!(r8 === r30)) { block = 1821; continue; }
            r8 = r6[7];
            if (!(r8 === r19)) { block = 1821; continue; }
            r8 = r6[8];
            if (!(r8 === r16)) { block = 1821; continue; }
            r11 = r6[9];
            block = 1862; continue;
          case 1821:
            r8 = null;
            if (!r16) { block = 1831; continue; }
            r8 = null;
            r8 = r8;
          case 1831:
            r0 = 6;
            r6[r0] = r30;
            r0 = 7;
            r6[r0] = r19;
            r0 = 8;
            r6[r0] = r16;
            r0 = 9;
            r6[r0] = r8;
            r11 = r8;
          case 1862:
            r19 = r6[10];
            r8 = r29.background;
            if (!(r19 === r8)) { block = 1882; continue; }
            r30 = r6[11];
            block = 1921; continue;
          case 1882:
            r8 = {backgroundColor: null};
            r19 = r29.background;
            r8.backgroundColor = r19;
            r19 = r29.background;
            r0 = 10;
            r6[r0] = r19;
            r0 = 11;
            r6[r0] = r8;
            r30 = r8;
          case 1921:
            r8 = r6[12];
            if (!(r8 === r31)) { block = 1951; continue; }
            r8 = r6[13];
            if (!(r8 === r32)) { block = 1951; continue; }
            r8 = r6[14];
            if (!(r8 === r30)) { block = 1951; continue; }
            r8 = r6[15];
            block = 2022; continue;
          case 1951:
            r19 = r5[14];
            r19 = Reflect.apply(r9, r2, [r19]);
            r19 = r19.styles;
            r33 = r19.mainPage;
            r19 = [];
            r19[0] = r33;
            r19[1] = r30;
            r19[2] = r32;
            r19[3] = r31;
            r0 = 12;
            r6[r0] = r31;
            r0 = 13;
            r6[r0] = r32;
            r0 = 14;
            r6[r0] = r30;
            r0 = 15;
            r6[r0] = r19;
            r8 = r19;
          case 2022:
            r30 = r6[16];
            r19 = r29.background;
            if (!(r30 === r19)) { block = 2042; continue; }
            r30 = r6[17];
            block = 2081; continue;
          case 2042:
            r19 = {backgroundColor: null};
            r32 = r29.background;
            r19.backgroundColor = r32;
            r29 = r29.background;
            r0 = 16;
            r6[r0] = r29;
            r0 = 17;
            r6[r0] = r19;
            r30 = r19;
          case 2081:
            r19 = r6[18];
            if (!(r19 === r28)) { block = 2095; continue; }
            r29 = r6[19];
            block = 2122; continue;
          case 2095:
            r19 = {paddingRight: null};
            r19.paddingRight = r28;
            r0 = 18;
            r6[r0] = r28;
            r0 = 19;
            r6[r0] = r19;
            r29 = r19;
          case 2122:
            r19 = r6[20];
            if (!(r19 === r31)) { block = 2152; continue; }
            r19 = r6[21];
            if (!(r19 === r30)) { block = 2152; continue; }
            r19 = r6[22];
            if (!(r19 === r29)) { block = 2152; continue; }
            r19 = r6[23];
            block = 2223; continue;
          case 2152:
            r28 = r5[14];
            r28 = Reflect.apply(r9, r2, [r28]);
            r28 = r28.styles;
            r32 = r28.mainPageClip;
            r28 = [];
            r28[0] = r32;
            r28[1] = r30;
            r28[2] = r29;
            r28[3] = r31;
            r0 = 20;
            r6[r0] = r31;
            r0 = 21;
            r6[r0] = r30;
            r0 = 22;
            r6[r0] = r29;
            r0 = 23;
            r6[r0] = r28;
            r19 = r28;
          case 2223:
            r28 = r17;
            if (!r16) { block = 2232; continue; }
            r28 = r14;
          case 2232:
            r14 = r6[24];
            if (!(r14 === r26)) { block = 2246; continue; }
            r17 = r6[25];
            block = 2307; continue;
          case 2246:
            r14 = r10[6];
            r30 = r14.jsx;
            r14 = r5[15];
            r14 = Reflect.apply(r9, r2, [r14]);
            r29 = r14.ZoneFontScale;
            r14 = {zone: "center", children: null};
            r14.children = r26;
            r14 = Reflect.apply(r30, r2, [r29, r14]);
            r0 = 24;
            r6[r0] = r26;
            r0 = 25;
            r6[r0] = r14;
            r17 = r14;
          case 2307:
            r14 = r6[26];
            if (!(r14 === r28)) { block = 2329; continue; }
            r14 = r6[27];
            if (!(r14 === r17)) { block = 2329; continue; }
            r26 = r6[28];
            block = 2403; continue;
          case 2329:
            r14 = r10[6];
            r30 = r14.jsx;
            r14 = r5[10];
            r14 = Reflect.apply(r9, r2, [r14]);
            r14 = r14.DrawerSwipeGestureContext;
            r29 = r14.Provider;
            r14 = {value: null, children: null};
            r14.value = r28;
            r14.children = r17;
            r14 = Reflect.apply(r30, r2, [r29, r14]);
            r0 = 26;
            r6[r0] = r28;
            r0 = 27;
            r6[r0] = r17;
            r0 = 28;
            r6[r0] = r14;
            r26 = r14;
          case 2403:
            r14 = r6[29];
            if (!(r14 === r18)) { block = 2417; continue; }
            r17 = r6[30];
            block = 2474; continue;
          case 2417:
            r14 = r10[6];
            r29 = r14.jsx;
            r14 = r5[16];
            r14 = Reflect.apply(r9, r2, [r14]);
            r28 = r14.PanelOverlay;
            r14 = {children: null};
            r14.children = r18;
            r14 = Reflect.apply(r29, r2, [r28, r14]);
            r0 = 29;
            r6[r0] = r18;
            r0 = 30;
            r6[r0] = r14;
            r17 = r14;
          case 2474:
            r14 = r6[31];
            if (!(r14 === r27)) { block = 2504; continue; }
            r14 = r6[32];
            if (!(r14 === r26)) { block = 2504; continue; }
            r14 = r6[33];
            if (!(r14 === r17)) { block = 2504; continue; }
            r18 = r6[34];
            block = 2613; continue;
          case 2504:
            r14 = r10[6];
            r29 = r14.jsxs;
            r14 = r10[3];
            r28 = r14.View;
            r14 = {style: null, onLayout: null, children: null};
            r30 = r5[14];
            r30 = Reflect.apply(r9, r2, [r30]);
            r30 = r30.styles;
            r30 = r30.middleStack;
            r14.style = r30;
            r14.onLayout = r27;
            r30 = [];
            r30[0] = r26;
            r30[1] = r17;
            r14.children = r30;
            r14 = Reflect.apply(r29, r2, [r28, r14]);
            r0 = 31;
            r6[r0] = r27;
            r0 = 32;
            r6[r0] = r26;
            r0 = 33;
            r6[r0] = r17;
            r0 = 34;
            r6[r0] = r14;
            r18 = r14;
          case 2613:
            r14 = r6[35];
            if (!(r14 === r25)) { block = 2667; continue; }
            r14 = r6[36];
            if (!(r14 === r24)) { block = 2667; continue; }
            r14 = r6[37];
            if (!(r14 === r23)) { block = 2667; continue; }
            r14 = r6[38];
            if (!(r14 === r22)) { block = 2667; continue; }
            r14 = r6[39];
            if (!(r14 === r21)) { block = 2667; continue; }
            r14 = r6[40];
            if (!(r14 === r16)) { block = 2667; continue; }
            r17 = r6[41];
            block = 2777; continue;
          case 2667:
            r14 = r10[6];
            r27 = r14.jsx;
            r14 = r10[5];
            r26 = r14.default;
            r14 = {progress: null, rightProgress: null, leftOpen: null, rightOpen: null, showMenu: null, onPress: null};
            r14.progress = r23;
            r14.rightProgress = r21;
            r14.leftOpen = r24;
            r14.rightOpen = r22;
            r14.showMenu = r16;
            r14.onPress = r25;
            r14 = Reflect.apply(r27, r2, [r26, r14]);
            r0 = 35;
            r6[r0] = r25;
            r0 = 36;
            r6[r0] = r24;
            r0 = 37;
            r6[r0] = r23;
            r0 = 38;
            r6[r0] = r22;
            r0 = 39;
            r6[r0] = r21;
            r0 = 40;
            r6[r0] = r16;
            r0 = 41;
            r6[r0] = r14;
            r17 = r14;
          case 2777:
            r14 = r6[42];
            if (!(r14 === r20)) { block = 2815; continue; }
            r14 = r6[43];
            if (!(r14 === r19)) { block = 2815; continue; }
            r14 = r6[44];
            if (!(r14 === r18)) { block = 2815; continue; }
            r14 = r6[45];
            if (!(r14 === r17)) { block = 2815; continue; }
            r16 = r6[46];
            block = 2912; continue;
          case 2815:
            r14 = r10[6];
            r22 = r14.jsxs;
            r14 = r4.default;
            r21 = r14.View;
            r14 = {style: null, onLayout: null, children: null};
            r14.style = r19;
            r14.onLayout = r20;
            r23 = [];
            r23[0] = r18;
            r23[1] = r17;
            r14.children = r23;
            r14 = Reflect.apply(r22, r2, [r21, r14]);
            r0 = 42;
            r6[r0] = r20;
            r0 = 43;
            r6[r0] = r19;
            r0 = 44;
            r6[r0] = r18;
            r0 = 45;
            r6[r0] = r17;
            r0 = 46;
            r6[r0] = r14;
            r16 = r14;
          case 2912:
            r14 = r6[47];
            if (!(r14 === r16)) { block = 2934; continue; }
            r14 = r6[48];
            if (!(r14 === r8)) { block = 2934; continue; }
            r14 = r6[49];
            block = 3029; continue;
          case 2934:
            r17 = r10[6];
            r18 = r17.jsx;
            r4 = r4.default;
            r17 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r8;
            r4.children = r16;
            r19 = r10[3];
            r19 = r19.View;
            r20 = [];
            r20[0] = r18;
            r20[1] = r19;
            r0 = H.pilot.codeexDrawerPage;
            r4 = Reflect.apply(r0, r2, [r4, r20]);
            r4 = Reflect.apply(r18, r2, [r17, r4]);
            r0 = 47;
            r6[r0] = r16;
            r0 = 48;
            r6[r0] = r8;
            r0 = 49;
            r6[r0] = r4;
            r14 = r4;
          case 3029:
            r4 = r6[50];
            if (!(r4 === r15)) { block = 3075; continue; }
            r4 = r6[51];
            if (!(r4 === r14)) { block = 3075; continue; }
            r4 = r6[52];
            if (!(r4 === r13)) { block = 3075; continue; }
            r4 = r6[53];
            if (!(r4 === r12)) { block = 3075; continue; }
            r4 = r6[54];
            if (!(r4 === r11)) { block = 3075; continue; }
            r8 = r6[55];
            block = 3178; continue;
          case 3075:
            r4 = r10[6];
            r17 = r4.jsxs;
            r4 = r10[3];
            r16 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r13;
            r18 = [];
            r18[0] = r12;
            r18[1] = r14;
            r18[2] = r15;
            r11 = null;
            r11 = null;
            r4.children = r18;
            r4 = Reflect.apply(r17, r2, [r16, r4]);
            r0 = 50;
            r6[r0] = r15;
            r0 = 51;
            r6[r0] = r14;
            r0 = 52;
            r6[r0] = r13;
            r0 = 53;
            r6[r0] = r12;
            r0 = 54;
            r6[r0] = r11;
            r0 = 55;
            r6[r0] = r4;
            r8 = r4;
          case 3178:
            r4 = r6[56];
            if (!(r4 === r8)) { block = 3200; continue; }
            r4 = r6[57];
            if (!(r4 === r7)) { block = 3200; continue; }
            r4 = r6[58];
            block = 3268; continue;
          case 3200:
            r10 = r10[6];
            r10 = r10.jsx;
            r5 = r5[17];
            r5 = Reflect.apply(r9, r2, [r5]);
            r9 = r5.GestureDetector;
            r5 = {gesture: null, children: null};
            r5.gesture = r7;
            r5.children = r8;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 56;
            r6[r0] = r8;
            r0 = 57;
            r6[r0] = r7;
            r0 = 58;
            r6[r0] = r5;
            r4 = r5;
          case 3268:
            return r4;
        }
      }
    }, env);
  }

  // F35634 · HomeDrawerShellTsx1
  function make35634(env) {
    return H.capture(function HomeDrawerShellTsx1() {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = env[0];
      const get_value = value.value;
      const value2 = env[1];
      const get_value2 = value2.value;
      const value3 = Reflect.apply(get_max, global_Math, [get_value, get_value2]);
      const value4 = {borderRadius: null};
      const value5 = env[2];
      const value6 = env[3];
      const value7 = value5(value6, value3);
      value4.borderRadius = value7;
      return value4;
    }, env);
  }

  // F35635 · HomeDrawerShellTsx2
  function make35635(env) {
    return H.capture(function HomeDrawerShellTsx2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = env;
      r2 = r6[0];
      r1 = {transform: null};
      if (!(r2)) {
        r2 = [];
        r3 = {translateX: 0};
        r2[0] = r3;
        r1.transform = r2;
        return r1;
      }
      r3 = {translateX: null};
      r8 = r6[1];
      r2 = r6[2];
      r14 = r2.value;
      r5 = r6[3];
      r9 = [0];
      r9[1] = r5;
      r2 = r6[4];
      r11 = r2.CLAMP;
      r13 = [0, 1];
      r15 = void 0;
      r12 = r9;
      r4 = Reflect.apply(r8, r15, [r14, r13, r12, r11]);
      r6 = r6[5];
      r14 = r6.value;
      r5 = -r5;
      r6 = [0];
      r6[1] = r5;
      r11 = r2.CLAMP;
      r13 = [0, 1];
      r12 = r6;
      r2 = Reflect.apply(r8, r15, [r14, r13, r12, r11]);
      r2 = r4 + r2;
      r3.translateX = r2;
      r2 = [];
      r2[0] = r3;
      r1.transform = r2;
      return r1;
    }, env);
  }

  // F35636 · HomeDrawerShellTsx3
  function make35636(env) {
    return H.capture(function HomeDrawerShellTsx3() {
      const value = {transform: null};
      const value2 = {translateX: null};
      const value3 = env[0];
      const value4 = env[1];
      const get_value = value4.value;
      const value5 = env[2];
      const value6 = -value5;
      const value7 = [];
      value7[0] = value6;
      value7[1] = 0;
      const value8 = env[3];
      const get_CLAMP = value8.CLAMP;
      const value9 = [0, 1];
      const value10 = value3(get_value, value9, value7, get_CLAMP);
      value2.translateX = value10;
      const value11 = [];
      value11[0] = value2;
      value.transform = value11;
      return value;
    }, env);
  }

  // F35637 · HomeDrawerShellTsx4
  function make35637(env) {
    return H.capture(function HomeDrawerShellTsx4() {
      const value = {transform: null};
      const value2 = {translateX: null};
      const value3 = env[0];
      const value4 = env[1];
      const get_value = value4.value;
      const value5 = env[2];
      const value6 = [];
      value6[0] = value5;
      value6[1] = 0;
      const value7 = env[3];
      const get_CLAMP = value7.CLAMP;
      const value8 = [0, 1];
      const value9 = value3(get_value, value8, value6, get_CLAMP);
      value2.translateX = value9;
      const value10 = [];
      value10[0] = value2;
      value.transform = value10;
      return value;
    }, env);
  }

  return make2971(void 0);
};
