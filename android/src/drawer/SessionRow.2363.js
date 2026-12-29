// Metro 2363 · SessionRow
module.exports = function(H) {
  // F2364
  function make2364(env) {
    return H.capture(function module2363(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SessionRow = void 0;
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
      const value12 = dependencies[4];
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
      const value19 = {code: "(function SessionDragRowTsx1(){let[swipeIndex,index,swipeX]=this.__closure;return swipeIndex.value===index&&swipeX.value>0;})"};
      scope[9] = value19;
      const value20 = {code: "(function SessionDragRowTsx2(swiping,wasSwiping){let[runOnJS,cancelFeedback]=this.__closure;if(swiping&&!wasSwiping)runOnJS(cancelFeedback)();})"};
      scope[10] = value20;
      const value21 = {code: "(function SessionDragRowTsx3(){let[lift,swipeIndex,index,swipeX,SWIPE_TRIGGER_X,swipeArchiveTint,LIFT_ASIDE,dragged,LIFT_SCALE_FROM,pressScale,checkedBg,palette,restBg]=this.__closure;const lifted=lift.value;const dx=swipeIndex.value===index?swipeX.value:0;if(dx>0){const progress=Math.min(1,dx/SWIPE_TRIGGER_X);return{transform:[{translateX:dx},{scale:1}],zIndex:5,backgroundColor:swipeArchiveTint(progress),shadowOpacity:0.12,shadowRadius:3,elevation:2};}return{transform:[{translateX:LIFT_ASIDE*lifted},{scale:dragged||lifted>0?1-(1-LIFT_SCALE_FROM)*lifted:pressScale.value}],zIndex:0,backgroundColor:dragged||checkedBg?palette.hover:restBg,shadowOpacity:dragged?0.16:0,shadowRadius:dragged?4:0,elevation:0};})"};
      scope[11] = value21;
      const get_default5 = value4.default;
      const get_memo = get_default5.memo;
      const value22 = make16401(scope);
      const value23 = Reflect.apply(get_memo, get_default5, [value22]);
      exports.SessionRow = value23;
      return void 0;
    }, env);
  }

  // F16401
  function make16401(env) {
    return H.capture(function fn16401(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r23 = env;
            r27 = H.scope(env);
            r9 = arg1;
            r32 = r9.session;
            r27[0] = r32;
            r26 = r9.index;
            r7 = r9.deviceId;
            r27[1] = r7;
            r58 = r9.indent;
            r36 = r9.palette;
            r27[2] = r36;
            r42 = r9.colors;
            r8 = r9.shift;
            r7 = r9.dragged;
            r27[3] = r7;
            r15 = r9.reduceMotion;
            r27[4] = r15;
            r31 = r9.swipeIndex;
            r20 = r9.swipeX;
            r11 = void 0;
            r11 = void 0;
            r11 = void 0;
            r35 = H.pilot.codeexSelectedSession(r23[2].default, r9.selected, r32.sessionId, r9.deviceId);
            r19 = r9.picked;
            r18 = r9.pressed;
            r27[5] = r18;
            r16 = r9.selectionSuppressed;
            r38 = r9.selectMode;
            r27[6] = r38;
            r53 = r9.checked;
            r41 = r9.blocked;
            r27[7] = r41;
            r10 = r9.onRowPressIn;
            r27[8] = r10;
            r10 = r9.onRowPressOut;
            r27[9] = r10;
            r10 = r9.onPick;
            r27[10] = r10;
            r10 = r9.gesture;
            r12 = r9.onOpen;
            r27[11] = r12;
            r21 = r9.onOpenMenu;
            r27[12] = r21;
            r28 = void 0;
            r28 = void 0;
            r28 = void 0;
            r27[13] = r28;
            r30 = void 0;
            r30 = void 0;
            r30 = void 0;
            r27[14] = r30;
            r24 = r9.onTogglePin;
            r27[15] = r24;
            r22 = r9.dropEmptyStatusSlot;
            r46 = r9.deviceOnline;
            r45 = r9.listStale;
            r44 = r9.lastSyncedAt;
            r37 = r9.renderStatusSlot;
            r43 = r9.renderTimeLabel;
            r50 = r9.lineageCaption;
            r5 = void 0;
            r27[16] = r5;
            r27[17] = r5;
            r27[18] = r5;
            r27[19] = r5;
            r27[20] = r5;
            r27[21] = r5;
            r27[22] = r5;
            r27[23] = r5;
            r34 = r23[0];
            r33 = r23[1];
            r9 = r33[9];
            r9 = Reflect.apply(r34, r5, [r9]);
            r9 = r9.useT;
            r29 = Reflect.apply(r9, r5, []);
            r27[16] = r29;
            r9 = r33[10];
            r9 = Reflect.apply(r34, r5, [r9]);
            r12 = r9.usePressFeedback;
            r9 = {active: null, disabled: null, pressDuration: null, releaseDuration: null};
            r4 = !r7;
            r9.active = r4;
            r49 = globalThis;
            r14 = H.globalValue("Boolean");
            r13 = r38;
            if (!r13) { block = 390; continue; }
            r13 = r41;
          case 390:
            r13 = Reflect.apply(r14, r5, [r13]);
            r9.disabled = r13;
            r13 = r33[11];
            r13 = Reflect.apply(r34, r5, [r13]);
            r13 = r13.ROW_PRESS_DURATION_MS;
            r9.pressDuration = r13;
            r13 = r33[11];
            r13 = Reflect.apply(r34, r5, [r13]);
            r13 = r13.ROW_RELEASE_DURATION_MS;
            r9.releaseDuration = r13;
            r12 = Reflect.apply(r12, r5, [r9]);
            r27[17] = r12;
            r17 = r23[2];
            r9 = r17.useRef;
            r4 = false;
            r9 = Reflect.apply(r9, r5, [r4]);
            r27[18] = r9;
            r54 = make26929(r27);
            r27[19] = r54;
            r9 = r12.cancel;
            r27[20] = r9;
            r25 = r17.useEffect;
            r14 = [];
            r14[0] = r9;
            r14[1] = r18;
            r13 = make26930(r27);
            r13 = Reflect.apply(r25, r5, [r13, r14]);
            r13 = r23[4];
            r25 = r13.useAnimatedReaction;
            r14 = r23[9];
            r39 = [];
            r39[0] = r14;
            r39[1] = r31;
            r39[2] = r26;
            r39[3] = r20;
            r14 = H.scope(null);
            r14[0] = r5;
            r14[1] = r5;
            r14[2] = r5;
            r52 = r39;
            r40 = H.begin(r52);
            r39 = r52;
            step = H.next(r40); if (step) { r47 = step.value; } else { r40 = r47 = void 0; };
            r39 = r40;
            r4 = r39 === r5;
            r39 = void 0;
            if (r4) { block = 593; continue; }
            r39 = r47;
          case 593:
            r51 = void 0;
            if (r4) { block = 626; continue; }
            r47 = r52;
            step = H.next(r40); if (step) { r47 = step.value; } else { r40 = r47 = void 0; };
            r48 = r40;
            r6 = r48 === r5;
            r51 = void 0;
            r4 = r6;
            if (r6) { block = 626; continue; }
            r51 = r47;
            r4 = r6;
          case 626:
            r14[0] = r51;
            r48 = void 0;
            if (r4) { block = 663; continue; }
            r47 = r52;
            step = H.next(r40); if (step) { r47 = step.value; } else { r40 = r47 = void 0; };
            r55 = r40;
            r6 = r55 === r5;
            r48 = void 0;
            r4 = r6;
            if (r6) { block = 663; continue; }
            r48 = r47;
            r4 = r6;
          case 663:
            r14[1] = r48;
            r47 = void 0;
            if (r4) { block = 697; continue; }
            step = H.next(r40); if (step) { r52 = step.value; } else { r40 = r52 = void 0; };
            r55 = r40;
            r6 = r55 === r5;
            r47 = void 0;
            r4 = r6;
            if (r6) { block = 697; continue; }
            r47 = r52;
            r4 = r6;
          case 697:
            r14[2] = r47;
            if (r4) { block = 707; continue; }
            H.close(r40, false);
          case 707:
            r14 = make33965(r14);
            r40 = [];
            r40[0] = r51;
            r40[1] = r48;
            r40[2] = r47;
            r14.__closure = r40;
            r0 = 3722621426543.0;
            r14.__workletHash = r0;
            r14.__initData = r39;
            r40 = r23[10];
            r39 = [];
            r39[0] = r40;
            r40 = r13.runOnJS;
            r39[1] = r40;
            r39[2] = r9;
            r9 = H.scope(null);
            r9[0] = r5;
            r9[1] = r5;
            r51 = r39;
            r40 = H.begin(r51);
            r39 = r51;
            step = H.next(r40); if (step) { r47 = step.value; } else { r40 = r47 = void 0; };
            r39 = r40;
            r4 = r39 === r5;
            r39 = void 0;
            if (r4) { block = 824; continue; }
            r39 = r47;
          case 824:
            r48 = void 0;
            if (r4) { block = 857; continue; }
            r47 = r51;
            step = H.next(r40); if (step) { r47 = step.value; } else { r40 = r47 = void 0; };
            r52 = r40;
            r6 = r52 === r5;
            r48 = void 0;
            r4 = r6;
            if (r6) { block = 857; continue; }
            r48 = r47;
            r4 = r6;
          case 857:
            r9[0] = r48;
            r47 = void 0;
            if (r4) { block = 891; continue; }
            step = H.next(r40); if (step) { r51 = step.value; } else { r40 = r51 = void 0; };
            r52 = r40;
            r6 = r52 === r5;
            r47 = void 0;
            r4 = r6;
            if (r6) { block = 891; continue; }
            r47 = r51;
            r4 = r6;
          case 891:
            r9[1] = r47;
            if (r4) { block = 901; continue; }
            H.close(r40, false);
          case 901:
            r9 = make33966(r9);
            r40 = [];
            r40[0] = r48;
            r40[1] = r47;
            r9.__closure = r40;
            r0 = 3763464128058.0;
            r9.__workletHash = r0;
            r9.__initData = r39;
            r9 = Reflect.apply(r25, r5, [r14, r9]);
            r9 = r33[12];
            r9 = Reflect.apply(r34, r5, [r9]);
            r14 = r9.useReportRowHeight;
            r9 = "session";
            r14 = Reflect.apply(r14, r5, [r9]);
            r25 = H.globalValue("Boolean");
            r9 = r32.archived;
            r25 = Reflect.apply(r25, r5, [r9]);
            r27[21] = r25;
            r9 = H.globalValue("Boolean");
            if (r25) { block = 1013; continue; }
            r47 = Reflect.apply(r9, r5, [r35]);
            block = 1018; continue;
          case 1013:
            r47 = Reflect.apply(r9, r5, [r19]);
          case 1018:
            r9 = H.globalValue("Boolean");
            r35 = Reflect.apply(r9, r5, [r18]);
            if (r35) { block = 1044; continue; }
            r9 = r47;
            if (!r9) { block = 1041; continue; }
            r9 = !r16;
          case 1041:
            r35 = r9;
          case 1044:
            r18 = r35;
            if (!r18) { block = 1053; continue; }
            r18 = !r38;
          case 1053:
            r16 = H.globalValue("Boolean");
            if (r25) { block = 1084; continue; }
            r9 = r21;
            if (r9) { block = 1071; continue; }
            r9 = r28;
          case 1071:
            if (r9) { block = 1077; continue; }
            r9 = r24;
          case 1077:
            r9 = Reflect.apply(r16, r5, [r9]);
            block = 1089; continue;
          case 1084:
            r9 = Reflect.apply(r16, r5, [r30]);
          case 1089:
            if (!r18) { block = 1095; continue; }
            r18 = r9;
          case 1095:
            r9 = H.globalValue("Boolean");
            r19 = Reflect.apply(r9, r5, [r24]);
            if (!r19) { block = 1112; continue; }
            r19 = !r38;
          case 1112:
            r16 = !r41;
            if (r41) { block = 1129; continue; }
            r9 = H.globalValue("Boolean");
            r16 = Reflect.apply(r9, r5, [r53]);
          case 1129:
            r9 = "transparent";
            if (!r35) { block = 1142; continue; }
            r9 = r36.hover;
          case 1142:
            r35 = r13.useSharedValue;
            r0 = 0;
            r35 = Reflect.apply(r35, r5, [r0]);
            r27[22] = r35;
            r39 = r17.useEffect;
            r17 = [];
            r17[0] = r7;
            r17[1] = r15;
            r17[2] = r35;
            r15 = make26931(r27);
            r15 = Reflect.apply(r39, r5, [r15, r17]);
            r17 = r12.scale;
            r12 = r13.useAnimatedStyle;
            r39 = r23[11];
            r15 = [];
            r15[0] = r39;
            r15[1] = r35;
            r15[2] = r31;
            r15[3] = r26;
            r15[4] = r20;
            r20 = r33[14];
            r20 = Reflect.apply(r34, r5, [r20]);
            r20 = r20.SWIPE_TRIGGER_X;
            r15[5] = r20;
            r20 = r33[15];
            r20 = Reflect.apply(r34, r5, [r20]);
            r20 = r20.swipeArchiveTint;
            r15[6] = r20;
            r1 = 14;
            r15[7] = r1;
            r15[8] = r7;
            r1 = 0.9;
            r15[9] = r1;
            r15[10] = r17;
            r15[11] = r16;
            r15[12] = r36;
            r15[13] = r9;
            r9 = H.scope(null);
            r9[0] = r5;
            r9[1] = r5;
            r9[2] = r5;
            r9[3] = r5;
            r9[4] = r5;
            r9[5] = r5;
            r9[6] = r5;
            r9[7] = r5;
            r9[8] = r5;
            r9[9] = r5;
            r9[10] = r5;
            r9[11] = r5;
            r9[12] = r5;
            r59 = r15;
            r16 = H.begin(r59);
            r15 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r15 = r16;
            r4 = r15 === r5;
            r15 = void 0;
            if (r4) { block = 1395; continue; }
            r15 = r17;
          case 1395:
            r57 = void 0;
            if (r4) { block = 1428; continue; }
            r17 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r6 = r20 === r5;
            r57 = void 0;
            r4 = r6;
            if (r6) { block = 1428; continue; }
            r57 = r17;
            r4 = r6;
          case 1428:
            r9[0] = r57;
            r56 = void 0;
            if (r4) { block = 1465; continue; }
            r17 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r6 = r20 === r5;
            r56 = void 0;
            r4 = r6;
            if (r6) { block = 1465; continue; }
            r56 = r17;
            r4 = r6;
          case 1465:
            r9[1] = r56;
            r55 = void 0;
            if (r4) { block = 1502; continue; }
            r17 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r6 = r20 === r5;
            r55 = void 0;
            r4 = r6;
            if (r6) { block = 1502; continue; }
            r55 = r17;
            r4 = r6;
          case 1502:
            r9[2] = r55;
            r52 = void 0;
            if (r4) { block = 1539; continue; }
            r17 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r6 = r20 === r5;
            r52 = void 0;
            r4 = r6;
            if (r6) { block = 1539; continue; }
            r52 = r17;
            r4 = r6;
          case 1539:
            r9[3] = r52;
            r51 = void 0;
            if (r4) { block = 1576; continue; }
            r17 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r6 = r20 === r5;
            r51 = void 0;
            r4 = r6;
            if (r6) { block = 1576; continue; }
            r51 = r17;
            r4 = r6;
          case 1576:
            r9[4] = r51;
            r48 = void 0;
            if (r4) { block = 1613; continue; }
            r17 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r6 = r20 === r5;
            r48 = void 0;
            r4 = r6;
            if (r6) { block = 1613; continue; }
            r48 = r17;
            r4 = r6;
          case 1613:
            r9[5] = r48;
            r40 = void 0;
            if (r4) { block = 1650; continue; }
            r17 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r6 = r20 === r5;
            r40 = void 0;
            r4 = r6;
            if (r6) { block = 1650; continue; }
            r40 = r17;
            r4 = r6;
          case 1650:
            r9[6] = r40;
            r39 = void 0;
            if (r4) { block = 1687; continue; }
            r17 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r6 = r20 === r5;
            r39 = void 0;
            r4 = r6;
            if (r6) { block = 1687; continue; }
            r39 = r17;
            r4 = r6;
          case 1687:
            r9[7] = r39;
            r35 = void 0;
            if (r4) { block = 1724; continue; }
            r17 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r6 = r20 === r5;
            r35 = void 0;
            r4 = r6;
            if (r6) { block = 1724; continue; }
            r35 = r17;
            r4 = r6;
          case 1724:
            r9[8] = r35;
            r31 = void 0;
            if (r4) { block = 1761; continue; }
            r17 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r6 = r20 === r5;
            r31 = void 0;
            r4 = r6;
            if (r6) { block = 1761; continue; }
            r31 = r17;
            r4 = r6;
          case 1761:
            r9[9] = r31;
            r26 = void 0;
            if (r4) { block = 1798; continue; }
            r17 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r6 = r20 === r5;
            r26 = void 0;
            r4 = r6;
            if (r6) { block = 1798; continue; }
            r26 = r17;
            r4 = r6;
          case 1798:
            r9[10] = r26;
            r20 = void 0;
            if (r4) { block = 1835; continue; }
            r17 = r59;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r60 = r16;
            r6 = r60 === r5;
            r20 = void 0;
            r4 = r6;
            if (r6) { block = 1835; continue; }
            r20 = r17;
            r4 = r6;
          case 1835:
            r9[11] = r20;
            r17 = void 0;
            if (r4) { block = 1869; continue; }
            step = H.next(r16); if (step) { r59 = step.value; } else { r16 = r59 = void 0; };
            r60 = r16;
            r6 = r60 === r5;
            r17 = void 0;
            r4 = r6;
            if (r6) { block = 1869; continue; }
            r17 = r59;
            r4 = r6;
          case 1869:
            r9[12] = r17;
            if (r4) { block = 1879; continue; }
            H.close(r16, false);
          case 1879:
            r9 = make33967(r9);
            r16 = [];
            r16[0] = r57;
            r16[1] = r56;
            r16[2] = r55;
            r16[3] = r52;
            r16[4] = r51;
            r16[5] = r48;
            r16[6] = r40;
            r16[7] = r39;
            r16[8] = r35;
            r16[9] = r31;
            r16[10] = r26;
            r16[11] = r20;
            r16[12] = r17;
            r9.__closure = r16;
            r1 = 9278292670304.0;
            r9.__workletHash = r1;
            r9.__initData = r15;
            r17 = Reflect.apply(r12, r5, [r9]);
            r12 = H.globalValue("Boolean");
            r9 = r32.lastTurnError;
            if (r9) { block = 1994; continue; }
            r9 = r32.pendingInteraction;
          case 1994:
            if (r9) { block = 2002; continue; }
            r9 = r32.running;
          case 2002:
            if (r9) { block = 2011; continue; }
            r9 = r32.completed;
          case 2011:
            if (r9) { block = 2020; continue; }
            r9 = r32.scheduled;
          case 2020:
            r31 = Reflect.apply(r12, r5, [r9]);
            r9 = H.globalValue("Boolean");
            r52 = Reflect.apply(r9, r5, [r22]);
            if (!r52) { block = 2042; continue; }
            r52 = !r31;
          case 2042:
            if (!r52) { block = 2048; continue; }
            r52 = !r38;
          case 2048:
            r9 = r33[16];
            r9 = Reflect.apply(r34, r5, [r9]);
            r12 = r9.sessionDisplayName;
            r9 = {newSession: null, untitled: null};
            r15 = "sessions.newSession";
            r15 = Reflect.apply(r29, r5, [r15]);
            r9.newSession = r15;
            r15 = "sessions.untitled";
            r15 = Reflect.apply(r29, r5, [r15]);
            r9.untitled = r15;
            r51 = Reflect.apply(r12, r5, [r32, r9]);
            r27[23] = r51;
            r9 = r32.worktree;
            r4 = null;
            r6 = r9 == r4;
            r39 = void 0;
            if (r6) { block = 2128; continue; }
            r39 = r9.branch;
          case 2128:
            r9 = r32.updatedAt;
            r9 = Reflect.apply(r43, r5, [r9]);
            r15 = [];
            r15[0] = r51;
            r15[1] = r39;
            r15[2] = r9;
            r12 = r15.filter;
            r9 = H.globalValue("Boolean");
            r15 = Reflect.apply(r12, r15, [r9]);
            r12 = r15.join;
            r9 = " · ";
            r48 = Reflect.apply(r12, r15, [r9]);
            r9 = "";
            r15 = r9;
            if (r25) { block = 2216; continue; }
            r15 = r9;
            if (!r21) { block = 2216; continue; }
            r15 = r9;
            if (!r18) { block = 2216; continue; }
            r12 = "drawer.row.hint.menu";
            r15 = Reflect.apply(r29, r5, [r12]);
          case 2216:
            r12 = [];
            r12[0] = r15;
            if (!r11) { block = 2236; continue; }
            r11 = "drawer.row.hint.swipeArchive";
            r9 = Reflect.apply(r29, r5, [r11]);
          case 2236:
            r12[1] = r9;
            r11 = r12.filter;
            r9 = H.globalValue("Boolean");
            r12 = Reflect.apply(r11, r12, [r9]);
            r11 = r12.join;
            r9 = "；";
            r40 = Reflect.apply(r11, r12, [r9]);
            if (r40) { block = 2277; continue; }
            r40 = void 0;
          case 2277:
            r15 = {transform: null, zIndex: null, elevation: null};
            r11 = {translateY: null};
            r11.translateY = r8;
            r9 = [];
            r9[0] = r11;
            r15.transform = r9;
            r1 = 10;
            if (r7) { block = 2327; continue; }
            r2 = 0;
            if (r8 === r0) { block = 2324; continue; }
            r2 = 1;
          case 2324:
            r1 = r2;
          case 2327:
            r15.zIndex = r1;
            r0 = 0;
            if (!r7) { block = 2339; continue; }
            r0 = 3;
          case 2339:
            r15.elevation = r0;
            r7 = null;
            if (!r41) { block = 2358; continue; }
            r7 = {opacity: 0.45};
          case 2358:
            r62 = r15;
            r61 = r7;
            r7 = H.spread(r62, r61);
            r35 = r23[7];
            r9 = r35.jsx;
            r7 = r33[8];
            r7 = Reflect.apply(r34, r5, [r7]);
            r8 = r7.GestureDetector;
            if (!(r10 == r4)) { block = 2400; continue; }
            r10 = r23[8];
          case 2400:
            r7 = {gesture: null, children: null};
            r7.gesture = r10;
            r12 = r35.jsx;
            r26 = r23[3];
            r11 = r26.View;
            r10 = {style: null, onLayout: null, children: null};
            r10.style = r15;
            r10.onLayout = r14;
            r15 = r35.jsxs;
            r13 = r13.default;
            r14 = r13.View;
            r13 = {style: null, children: null};
            r16 = r33[17];
            r16 = Reflect.apply(r34, r5, [r16]);
            r16 = r16.styles;
            r20 = r16.row;
            r16 = [];
            r16[0] = r20;
            r16[1] = r17;
            r13.style = r16;
            r20 = r35.jsxs;
            r17 = r26.Pressable;
            r16 = r33[17];
            r16 = Reflect.apply(r34, r5, [r16]);
            r16 = r16.styles;
            r56 = r16.rowPress;
            if (r58) { block = 2536; continue; }
            r55 = r56;
            block = 2580; continue;
          case 2536:
            r16 = [];
            r16[0] = r56;
            r56 = {paddingLeft: null};
            r57 = r33[17];
            r57 = Reflect.apply(r34, r5, [r57]);
            r57 = r57.ROW_PRESS_PADDING;
            r57 = r57 + r58;
            r56.paddingLeft = r57;
            r16[1] = r56;
            r55 = r16;
          case 2580:
            r16 = {style: null, onPressIn: null, onPressOut: null, unstable_pressDelay: null, android_ripple: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityHint: null, accessibilityState: null, onPress: null, children: null};
            r16.style = r55;
            r55 = make26932(r27);
            r16.onPressIn = r55;
            r16.onPressOut = r54;
            r54 = r33[11];
            r54 = Reflect.apply(r34, r5, [r54]);
            r54 = r54.ROW_PRESS_DELAY_MS;
            r16.unstable_pressDelay = r54;
            r54 = {color: null, borderless: false};
            r55 = r36.border;
            r54.color = r55;
            r16.android_ripple = r54;
            r16.accessibilityLabel = r48;
            r16.accessibilityHint = r40;
            if (r38) { block = 2672; continue; }
            r40 = {selected: null};
            r40.selected = r47;
            block = 2696; continue;
          case 2672:
            r47 = {checked: null};
            r48 = H.globalValue("Boolean");
            r48 = Reflect.apply(r48, r5, [r53]);
            r47.checked = r48;
            r40 = r47;
          case 2696:
            r16.accessibilityState = r40;
            r40 = make26933(r27);
            r16.onPress = r40;
            if (r38) { block = 2786; continue; }
            if (r31) { block = 2720; continue; }
            r31 = null;
            if (r22) { block = 2784; continue; }
          case 2720:
            r22 = {running: null, pendingInteraction: null, completed: null, lastTurnError: null, scheduled: null};
            r38 = r32.running;
            r22.running = r38;
            r38 = r32.pendingInteraction;
            r22.pendingInteraction = r38;
            r38 = r32.completed;
            r22.completed = r38;
            r38 = r32.lastTurnError;
            r22.lastTurnError = r38;
            r38 = r32.scheduled;
            r22.scheduled = r38;
            r31 = Reflect.apply(r37, r5, [r22]);
          case 2784:
            block = 2892; continue;
          case 2786:
            r38 = r35.jsx;
            r37 = r26.View;
            r22 = {style: null, children: null};
            r40 = r33[17];
            r40 = Reflect.apply(r34, r5, [r40]);
            r40 = r40.styles;
            r40 = r40.selectSlot;
            r22.style = r40;
            r40 = null;
            if (r41) { block = 2882; continue; }
            r48 = r35.jsx;
            r41 = r33[20];
            r41 = Reflect.apply(r34, r5, [r41]);
            r47 = r41.DrawerSelectBox;
            r41 = {checked: null, palette: null};
            r49 = H.globalValue("Boolean");
            r49 = Reflect.apply(r49, r5, [r53]);
            r41.checked = r49;
            r41.palette = r36;
            r40 = Reflect.apply(r48, r5, [r47, r41]);
          case 2882:
            r22.children = r40;
            r31 = Reflect.apply(r38, r5, [r37, r22]);
          case 2892:
            r22 = [];
            r22[0] = r31;
            if (r50) { block = 3022; continue; }
            r38 = r35.jsx;
            r31 = r23[5];
            r37 = r31.default;
            r31 = r33[17];
            r31 = Reflect.apply(r34, r5, [r31]);
            r31 = r31.styles;
            r31 = r31.title;
            r40 = [];
            r40[0] = r31;
            r41 = r52;
            if (!r52) { block = 2970; continue; }
            r31 = r33[17];
            r31 = Reflect.apply(r34, r5, [r31]);
            r31 = r31.styles;
            r41 = r31.titleFlush;
          case 2970:
            r31 = {style: null, numberOfLines: 1, children: null};
            r40[1] = r41;
            r41 = {color: null};
            r47 = r42.text;
            r41.color = r47;
            r40[2] = r41;
            r31.style = r40;
            r31.children = r51;
            r31 = Reflect.apply(r38, r5, [r37, r31]);
            block = 3331; continue;
          case 3022:
            r40 = r35.jsxs;
            r38 = r26.View;
            r37 = {style: null, children: null};
            r41 = r33[17];
            r41 = Reflect.apply(r34, r5, [r41]);
            r41 = r41.styles;
            r41 = r41.titleStack;
            r37.style = r41;
            r49 = r35.jsx;
            r47 = r23[5];
            r48 = r47.default;
            r41 = r33[17];
            r41 = Reflect.apply(r34, r5, [r41]);
            r41 = r41.styles;
            r41 = r41.title;
            r53 = [];
            r53[0] = r41;
            r54 = r52;
            if (!r52) { block = 3129; continue; }
            r41 = r33[17];
            r41 = Reflect.apply(r34, r5, [r41]);
            r41 = r41.styles;
            r54 = r41.titleFlush;
          case 3129:
            r41 = {style: null, numberOfLines: 1, children: null};
            r53[1] = r54;
            r54 = r33[17];
            r54 = Reflect.apply(r34, r5, [r54]);
            r54 = r54.styles;
            r54 = r54.titleOnStack;
            r53[2] = r54;
            r54 = {color: null};
            r55 = r42.text;
            r54.color = r55;
            r53[3] = r54;
            r41.style = r53;
            r41.children = r51;
            r48 = Reflect.apply(r49, r5, [r48, r41]);
            r41 = [];
            r41[0] = r48;
            r49 = r35.jsx;
            r48 = r47.default;
            r47 = r33[17];
            r47 = Reflect.apply(r34, r5, [r47]);
            r47 = r47.styles;
            r47 = r47.titleCaption;
            r51 = [];
            r51[0] = r47;
            if (!r52) { block = 3269; continue; }
            r47 = r33[17];
            r47 = Reflect.apply(r34, r5, [r47]);
            r47 = r47.styles;
            r52 = r47.titleCaptionFlush;
          case 3269:
            r47 = {style: null, numberOfLines: 1, children: null};
            r51[1] = r52;
            r52 = {color: null};
            r53 = r36.caption;
            r52.color = r53;
            r51[2] = r52;
            r47.style = r51;
            r47.children = r50;
            r47 = Reflect.apply(r49, r5, [r48, r47]);
            r41[1] = r47;
            r37.children = r41;
            r31 = Reflect.apply(r40, r5, [r38, r37]);
          case 3331:
            r22[1] = r31;
            if (r18) { block = 3699; continue; }
            r38 = r35.jsxs;
            r37 = r35.Fragment;
            r31 = null;
            if (!r39) { block = 3452; continue; }
            r41 = r35.jsx;
            r40 = r26.View;
            r39 = {style: null, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null};
            r47 = r33[17];
            r47 = Reflect.apply(r34, r5, [r47]);
            r47 = r47.styles;
            r47 = r47.branchIndicator;
            r39.style = r47;
            r49 = r35.jsx;
            r47 = r33[21];
            r47 = Reflect.apply(r34, r5, [r47]);
            r48 = r47.IconBranchOutline16;
            r47 = {size: 12, color: null};
            r50 = r36.caption;
            r47.color = r50;
            r47 = Reflect.apply(r49, r5, [r48, r47]);
            r39.children = r47;
            r31 = Reflect.apply(r41, r5, [r40, r39]);
          case 3452:
            r39 = [];
            r39[0] = r31;
            r41 = r35.jsx;
            r31 = r33[22];
            r31 = Reflect.apply(r34, r5, [r31]);
            r40 = r31.SessionTrailingText;
            r31 = {running: null, deviceOnline: null, listStale: null, lastActivityAt: null, lastSyncedAt: null, renderTimeLabel: null, color: null, style: null};
            r47 = r32.running;
            r31.running = r47;
            r31.deviceOnline = r46;
            r31.listStale = r45;
            r45 = r32.updatedAt;
            r31.lastActivityAt = r45;
            r31.lastSyncedAt = r44;
            r31.renderTimeLabel = r43;
            r42 = r42.textMuted;
            r31.color = r42;
            r42 = r33[17];
            r42 = Reflect.apply(r34, r5, [r42]);
            r42 = r42.styles;
            r42 = r42.time;
            r31.style = r42;
            r31 = Reflect.apply(r41, r5, [r40, r31]);
            r39[1] = r31;
            r31 = r32.pinned;
            r40 = null;
            if (!r31) { block = 3677; continue; }
            r40 = null;
            if (r25) { block = 3677; continue; }
            r42 = r35.jsx;
            r41 = r26.View;
            r31 = {style: null, children: null};
            r43 = r33[17];
            r43 = Reflect.apply(r34, r5, [r43]);
            r43 = r43.styles;
            r43 = r43.pinIndicator;
            r31.style = r43;
            r43 = null;
            if (r19) { block = 3667; continue; }
            r46 = r35.jsx;
            r44 = r33[21];
            r44 = Reflect.apply(r34, r5, [r44]);
            r45 = r44.IconPinFill16;
            r44 = {size: 12, color: null};
            r47 = r36.caption;
            r44.color = r47;
            r43 = Reflect.apply(r46, r5, [r45, r44]);
          case 3667:
            r31.children = r43;
            r40 = Reflect.apply(r42, r5, [r41, r31]);
          case 3677:
            r31 = {children: null};
            r39[2] = r40;
            r31.children = r39;
            r31 = Reflect.apply(r38, r5, [r37, r31]);
            block = 3745; continue;
          case 3699:
            r39 = r35.jsx;
            r38 = r26.View;
            r37 = {style: null};
            r40 = r33[17];
            r40 = Reflect.apply(r34, r5, [r40]);
            r40 = r40.styles;
            r40 = r40.actionsGap;
            r37.style = r40;
            r31 = Reflect.apply(r39, r5, [r38, r37]);
          case 3745:
            r22[2] = r31;
            r16.children = r22;
            r17 = Reflect.apply(r20, r5, [r17, r16]);
            r16 = [];
            r16[0] = r17;
            r17 = null;
            if (!r19) { block = 3903; continue; }
            r19 = r32.pinned;
            r17 = null;
            if (!r19) { block = 3903; continue; }
            r17 = null;
            if (r25) { block = 3903; continue; }
            r17 = null;
            if (r18) { block = 3903; continue; }
            r22 = r35.jsx;
            r19 = r23[6];
            r20 = r19.default;
            r19 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r31 = "drawer.action.unpin";
            r31 = Reflect.apply(r29, r5, [r31]);
            r19.accessibilityLabel = r31;
            r31 = make26934(r27);
            r19.style = r31;
            r31 = make26935(r27);
            r19.onPress = r31;
            r38 = r35.jsx;
            r31 = r33[21];
            r31 = Reflect.apply(r34, r5, [r31]);
            r37 = r31.IconPinFill16;
            r31 = {size: 12, color: null};
            r39 = r36.caption;
            r31.color = r39;
            r31 = Reflect.apply(r38, r5, [r37, r31]);
            r19.children = r31;
            r17 = Reflect.apply(r22, r5, [r20, r19]);
          case 3903:
            r16[1] = r17;
            r17 = null;
            if (!r18) { block = 4629; continue; }
            r20 = r35.jsxs;
            r19 = r26.View;
            r18 = {style: null, children: null};
            r22 = r33[17];
            r22 = Reflect.apply(r34, r5, [r22]);
            r22 = r22.styles;
            r22 = r22.rowActions;
            r18.style = r22;
            r22 = null;
            if (r25) { block = 4076; continue; }
            r22 = null;
            if (!r21) { block = 4076; continue; }
            r37 = r35.jsx;
            r21 = r23[6];
            r31 = r21.default;
            r21 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r38 = "drawer.row.a11y.more";
            r38 = Reflect.apply(r29, r5, [r38]);
            r21.accessibilityLabel = r38;
            r38 = make26936(r27);
            r21.style = r38;
            r38 = make26937(r27);
            r21.onPress = r38;
            r40 = r35.jsx;
            r38 = r33[21];
            r38 = Reflect.apply(r34, r5, [r38]);
            r39 = r38.IconEllipsisOutline16;
            r38 = {size: 16, color: null};
            r41 = r36.tertiary;
            r38.color = r41;
            r38 = Reflect.apply(r40, r5, [r39, r38]);
            r21.children = r38;
            r22 = Reflect.apply(r37, r5, [r31, r21]);
          case 4076:
            r21 = [];
            r21[0] = r22;
            if (r25) { block = 4205; continue; }
            r22 = null;
            if (!r28) { block = 4203; continue; }
            r37 = r35.jsx;
            r28 = r23[6];
            r31 = r28.default;
            r28 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r38 = "drawer.action.archive";
            r38 = Reflect.apply(r29, r5, [r38]);
            r28.accessibilityLabel = r38;
            r38 = make26940(r27);
            r28.style = r38;
            r38 = make26941(r27);
            r28.onPress = r38;
            r40 = r35.jsx;
            r38 = r33[21];
            r38 = Reflect.apply(r34, r5, [r38]);
            r39 = r38.IconArchiveOutline16;
            r38 = {size: 16, color: null};
            r41 = r36.tertiary;
            r38.color = r41;
            r38 = Reflect.apply(r40, r5, [r39, r38]);
            r28.children = r38;
            r22 = Reflect.apply(r37, r5, [r31, r28]);
          case 4203:
            block = 4324; continue;
          case 4205:
            r28 = null;
            if (!r30) { block = 4321; continue; }
            r37 = r35.jsx;
            r30 = r23[6];
            r31 = r30.default;
            r30 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r38 = "drawer.action.unarchive";
            r38 = Reflect.apply(r29, r5, [r38]);
            r30.accessibilityLabel = r38;
            r38 = make26938(r27);
            r30.style = r38;
            r38 = make26939(r27);
            r30.onPress = r38;
            r40 = r35.jsx;
            r38 = r33[21];
            r38 = Reflect.apply(r34, r5, [r38]);
            r39 = r38.IconUnarchiveOutline16;
            r38 = {size: 16, color: null};
            r41 = r36.tertiary;
            r38.color = r41;
            r38 = Reflect.apply(r40, r5, [r39, r38]);
            r30.children = r38;
            r28 = Reflect.apply(r37, r5, [r31, r30]);
          case 4321:
            r22 = r28;
          case 4324:
            r21[1] = r22;
            r22 = null;
            if (r25) { block = 4615; continue; }
            r22 = null;
            if (!r24) { block = 4615; continue; }
            r25 = r35.jsx;
            r23 = r23[6];
            r24 = r23.default;
            r23 = r32.pinned;
            if (r23) { block = 4378; continue; }
            r23 = "drawer.action.pin";
            r28 = Reflect.apply(r29, r5, [r23]);
            block = 4387; continue;
          case 4378:
            r23 = "drawer.action.unpin";
            r28 = Reflect.apply(r29, r5, [r23]);
          case 4387:
            r23 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r23.accessibilityLabel = r28;
            r28 = make26942(r27);
            r23.style = r28;
            r27 = make26943(r27);
            r23.onPress = r27;
            r28 = r35.jsx;
            r27 = r26.View;
            r26 = {style: null, children: null};
            r29 = {width: 16, height: 16, alignItems: "center", justifyContent: "center"};
            r26.style = r29;
            r31 = r35.jsx;
            r29 = r33[23];
            r29 = Reflect.apply(r34, r5, [r29]);
            r30 = r29.SpringSwap;
            r29 = r32.pinned;
            r37 = "off";
            if (!r29) { block = 4486; continue; }
            r37 = "on";
          case 4486:
            r29 = {token: null, children: null};
            r29.token = r37;
            r32 = r32.pinned;
            r35 = r35.jsx;
            r33 = r33[21];
            r33 = Reflect.apply(r34, r5, [r33]);
            if (r32) { block = 4553; continue; }
            r34 = r33.IconPinOutline16;
            r32 = {size: 16, color: null};
            r37 = r36.tertiary;
            r32.color = r37;
            r32 = Reflect.apply(r35, r5, [r34, r32]);
            block = 4585; continue;
          case 4553:
            r34 = r33.IconPinFill16;
            r33 = {size: 16, color: null};
            r36 = r36.tertiary;
            r33.color = r36;
            r32 = Reflect.apply(r35, r5, [r34, r33]);
          case 4585:
            r29.children = r32;
            r29 = Reflect.apply(r31, r5, [r30, r29]);
            r26.children = r29;
            r26 = Reflect.apply(r28, r5, [r27, r26]);
            r23.children = r26;
            r22 = Reflect.apply(r25, r5, [r24, r23]);
          case 4615:
            r21[2] = r22;
            r18.children = r21;
            r17 = Reflect.apply(r20, r5, [r19, r18]);
          case 4629:
            r16[2] = r17;
            r13.children = r16;
            r13 = Reflect.apply(r15, r5, [r14, r13]);
            r10.children = r13;
            r10 = Reflect.apply(r12, r5, [r11, r10]);
            r7.children = r10;
            r7 = Reflect.apply(r9, r5, [r8, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F26929 · releasePress
  function make26929(env) {
    return H.capture(function releasePress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[18];
      r3 = r2.current;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r0 = false;
      r2.current = r0;
      r3 = r1[17];
      r2 = r3.onPressOut;
      r2 = Reflect.apply(r2, r3, []);
      r2 = r1[9];
      r1 = r1[0];
      r1 = r1.sessionId;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26930
  function make26930(env) {
    return H.capture(function fn26930() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[5];
      r0 = false;
      if (!(!(r2 === r0))) {
        r2 = r1[18];
        r2 = r2.current;
        if (r2) {
          r1 = r1[20];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26931
  function make26931(env) {
    return H.capture(function fn26931() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = env;
      r4 = r6[22];
      r3 = env.p;
      r5 = r3[4];
      r5 = r5.withSpring;
      r7 = r6[3];
      r0 = 0;
      if (r7) {
        r6 = r6[4];
        r0 = 0;
        if (!(r6)) {
          r0 = 1;
        }
      }
      r6 = r3[0];
      r3 = r3[1];
      r3 = r3[13];
      r2 = void 0;
      r3 = Reflect.apply(r6, r2, [r3]);
      r3 = r3.SPRING;
      r3 = r3.dragLift;
      r3 = Reflect.apply(r5, r2, [r0, r3]);
      r4.value = r3;
      return r2;
    }, env);
  }

  // F26932 · onPressIn
  function make26932(env) {
    return H.capture(function onPressIn() {
      const value = env[18];
      value.current = true;
      const value2 = env[17];
      const get_onPressIn = value2.onPressIn;
      Reflect.apply(get_onPressIn, value2, []);
      const value3 = env[8];
      const value4 = env[0];
      const get_sessionId = value4.sessionId;
      value3(get_sessionId);
      return void 0;
    }, env);
  }

  // F26933 · onPress
  function make26933(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r1 = r3[19];
      if (!(typeof r1 === "function")) {
        r10 = "Trying to call a non-function";
        r1 = H.invalid(r10);
      }
      r1 = r3[18];
      r2 = r1.current;
      if (r2) {
        r0 = false;
        r1.current = r0;
        r2 = r3[17];
        r1 = r2.onPressOut;
        r1 = Reflect.apply(r1, r2, []);
        r2 = r3[9];
        r1 = r3[0];
        r1 = r1.sessionId;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r2 = r3[17];
      r1 = r2.onPress;
      r1 = Reflect.apply(r1, r2, []);
      r1 = r3[6];
      if (!(r1)) {
        r1 = r3[21];
        if (!(r1)) {
          r5 = r3[11];
          r1 = r3[0];
          r4 = r1.sessionId;
          r2 = r3[23];
          r1 = r1.deviceId;
          if (!(r1)) {
            r1 = r3[1];
          }
          r0 = void 0;
          r1 = Reflect.apply(r5, r0, [r4, r2, r1]);
          return r0;
        }
        r2 = r3[10];
        r1 = r3[0];
        r1 = r1.sessionId;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r4 = r3[7];
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      if (!(r4)) {
        r4 = r1[19];
        r0 = void 0;
        r4 = Reflect.apply(r2, r0, [r4]);
        r6 = r4.toggleDrawerSession;
        r5 = r3[0];
        r4 = r5.deviceId;
        if (!(r4)) {
          r4 = r3[1];
        }
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        return r0;
      }
      r1 = r1[18];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.showToast;
      r1 = {text: null, tone: "warn"};
      r4 = r3[16];
      r3 = "drawer.select.blockedByWorkspace";
      r3 = Reflect.apply(r4, r0, [r3]);
      r1.text = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26934 · style
  function make26934(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[17];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.styles;
      r3 = r1.pinPress;
      r1 = [];
      r1[0] = r3;
      if (r2) {
        r4 = env;
        r3 = {backgroundColor: null};
        r4 = r4[2];
        r4 = r4.hover;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F26935 · onPress
  function make26935(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[15];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26936 · style
  function make26936(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[17];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.styles;
      r3 = r1.rowActionBtn;
      r1 = [];
      r1[0] = r3;
      if (r2) {
        r4 = env;
        r3 = {backgroundColor: null};
        r4 = r4[2];
        r4 = r4.hover;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F26937 · onPress
  function make26937(env) {
    return H.capture(function onPress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r3 = r4[12];
      r2 = {};
      r1 = r4[0];
      r7 = r2;
      r6 = r1;
      r5 = H.spread(r7, r6);
      r1 = r1.deviceId;
      if (!(r1)) {
        r1 = r4[1];
      }
      r4 = arg1;
      H.own(r2, "deviceId", r1);
      r1 = {x: null, y: null};
      r5 = r4.nativeEvent;
      r5 = r5.pageX;
      r1.x = r5;
      r4 = r4.nativeEvent;
      r4 = r4.pageY;
      r1.y = r4;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F26938 · style
  function make26938(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[17];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.styles;
      r3 = r1.rowActionBtn;
      r1 = [];
      r1[0] = r3;
      if (r2) {
        r4 = env;
        r3 = {backgroundColor: null};
        r4 = r4[2];
        r4 = r4.hover;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F26939 · onPress
  function make26939(env) {
    return H.capture(function onPress() {
      const value = env[14];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F26940 · style
  function make26940(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[17];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.styles;
      r3 = r1.rowActionBtn;
      r1 = [];
      r1[0] = r3;
      if (r2) {
        r4 = env;
        r3 = {backgroundColor: null};
        r4 = r4[2];
        r4 = r4.hover;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F26941 · onPress
  function make26941(env) {
    return H.capture(function onPress() {
      const value = env[13];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F26942 · style
  function make26942(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[17];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.styles;
      r3 = r1.rowActionBtn;
      r1 = [];
      r1[0] = r3;
      if (r2) {
        r4 = env;
        r3 = {backgroundColor: null};
        r4 = r4[2];
        r4 = r4.hover;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F26943 · onPress
  function make26943(env) {
    return H.capture(function onPress() {
      const value = env[15];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F33965 · SessionDragRowTsx1
  function make33965(env) {
    return H.capture(function SessionDragRowTsx1() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r4 = r3[0];
      r5 = r4.value;
      r4 = r3[1];
      r1 = r5 === r4;
      if (r1) {
        r3 = r3[2];
        r3 = r3.value;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F33966 · SessionDragRowTsx2
  function make33966(env) {
    return H.capture(function SessionDragRowTsx2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      if (r1) {
        r1 = arg2;
        if (!(r1)) {
          r1 = env;
          r2 = r1[0];
          r1 = r1[1];
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r1]);
          r1 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33967 · SessionDragRowTsx3
  function make33967(env) {
    return H.capture(function SessionDragRowTsx3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = r5[0];
            r4 = r4.value;
            r6 = r5[1];
            r8 = r6.value;
            r6 = r5[2];
            r0 = 0;
            r7 = 0;
            if (!(r8 === r6)) { block = 42; continue; }
            r6 = r5[3];
            r7 = r6.value;
          case 42:
            if (r7 > r0) { block = 207; continue; }
            r6 = {translateX: null};
            r8 = r5[6];
            r8 = r8 * r4;
            r6.translateX = r8;
            r8 = [];
            r8[0] = r6;
            r6 = r5[7];
            if (r6) { block = 97; continue; }
            if (r4 > r0) { block = 97; continue; }
            r9 = r5[9];
            r10 = r9.value;
            block = 116; continue;
          case 97:
            r9 = r5[8];
            r2 = 1;
            r1 = r2 - r9;
            r1 = r1 * r4;
            r10 = r2 - r1;
          case 116:
            r4 = {transform: null, zIndex: 0, backgroundColor: null, shadowOpacity: null, shadowRadius: null, elevation: 0};
            r9 = {scale: null};
            r9.scale = r10;
            r8[1] = r9;
            r4.transform = r8;
            if (r6) { block = 160; continue; }
            r8 = r5[10];
            if (r8) { block = 160; continue; }
            r8 = r5[12];
            block = 170; continue;
          case 160:
            r9 = r5[11];
            r8 = r9.hover;
          case 170:
            r4.backgroundColor = r8;
            r1 = 0;
            if (!r6) { block = 189; continue; }
            r1 = 0.16;
          case 189:
            r4.shadowOpacity = r1;
            r0 = 0;
            if (!r6) { block = 201; continue; }
            r0 = 4;
          case 201:
            r4.shadowRadius = r0;
            return r4;
          case 207:
            r4 = globalThis;
            r8 = H.globalValue("Math");
            r6 = r8.min;
            r4 = r5[4];
            r4 = r7 / r4;
            r0 = 1;
            r6 = Reflect.apply(r6, r8, [r0, r4]);
            r4 = {transform: null, zIndex: 5, backgroundColor: null, shadowOpacity: 0.12, shadowRadius: 3, elevation: 2};
            r8 = {translateX: null};
            r8.translateX = r7;
            r7 = [];
            r7[0] = r8;
            r8 = {scale: 1};
            r7[1] = r8;
            r4.transform = r7;
            r5 = r5[5];
            r3 = void 0;
            r5 = Reflect.apply(r5, r3, [r6]);
            r4.backgroundColor = r5;
            return r4;
        }
      }
    }, env);
  }

  return make2364(void 0);
};
