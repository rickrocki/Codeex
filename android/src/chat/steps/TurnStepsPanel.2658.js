// Metro 2658 · TurnStepsPanel
module.exports = function(H) {
  // F2659
  function make2659(env) {
    return H.capture(function module2658(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17823(scope);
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
      const value15 = dependencies[0];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      scope[9] = 6;
      scope[10] = 4;
      scope[11] = 4;
      const value19 = {code: "(function TurnStepsPanelTsx1(){let[virtualized,offset,versionShared]=this.__closure;return virtualized?offset.value+\":\"+versionShared.value:'off';})"};
      scope[12] = value19;
      const value20 = {code: "(function TurnStepsPanelTsx2(){let[virtualized,topsShared,totalShared,BODY_PAD_TOP,BODY_PAD_BOTTOM,visibleStepRange,cap,offset,STEP_WINDOW_OVERSCAN,rangeStartShared,rangeEndShared,runOnJS,setRangeCb]=this.__closure;if(!virtualized)return;if(topsShared.value.length<=1)return;const totalBody=totalShared.value+BODY_PAD_TOP+BODY_PAD_BOTTOM;const next_0=visibleStepRange(topsShared.value,totalBody,cap,offset.value,STEP_WINDOW_OVERSCAN);if(next_0.start!==rangeStartShared.value||next_0.end!==rangeEndShared.value){rangeStartShared.value=next_0.start;rangeEndShared.value=next_0.end;runOnJS(setRangeCb)(next_0.start,next_0.end);}})"};
      scope[13] = value20;
      const value21 = {code: "(function TurnStepsPanelTsx3(){let[cancelAnimation,offset]=this.__closure;cancelAnimation(offset);})"};
      scope[14] = value21;
      const value22 = {code: "(function TurnStepsPanelTsx4(event_0){let[offset,limit,pinned,canLoadMore,cap,runOnJS,tryLoadMore]=this.__closure;const next_1=offset.value+event_0.changeY;offset.value=next_1<0?0:next_1>limit.value?limit.value:next_1;pinned.value=offset.value<=1;if(canLoadMore&&!pinned.value&&limit.value-offset.value<=cap*1.5)runOnJS(tryLoadMore)();})"};
      scope[15] = value22;
      const value23 = {code: "(function TurnStepsPanelTsx5(settled){let[pinned,offset,canLoadMore,limit,cap,runOnJS,tryLoadMore]=this.__closure;if(settled){pinned.value=offset.value<=1;if(canLoadMore&&!pinned.value&&limit.value-offset.value<=cap*1.5)runOnJS(tryLoadMore)();}})"};
      scope[16] = value23;
      const value24 = {code: "(function TurnStepsPanelTsx6(event_1){let[offset,withDecay,limit,_worklet_10422374844017_init_data,pinned,canLoadMore,cap,runOnJS,tryLoadMore]=this.__closure;offset.value=withDecay({velocity:event_1.velocityY,clamp:[0,limit.value]},function TurnStepsPanelTsx5Factory([_worklet_10422374844017_init_data,pinned,offset,canLoadMore,limit,cap,runOnJS,tryLoadMore]){const TurnStepsPanelTsx5=function(settled){if(settled){pinned.value=offset.value<=1;if(canLoadMore&&!pinned.value&&limit.value-offset.value<=cap*1.5)runOnJS(tryLoadMore)();}};TurnStepsPanelTsx5.__closure=[pinned,offset,canLoadMore,limit,cap,runOnJS,tryLoadMore];TurnStepsPanelTsx5.__workletHash=10422374844017;TurnStepsPanelTsx5.__initData=_worklet_10422374844017_init_data;return TurnStepsPanelTsx5;}([_worklet_10422374844017_init_data,pinned,offset,canLoadMore,limit,cap,runOnJS,tryLoadMore]));})"};
      scope[17] = value24;
      const value25 = {code: "(function TurnStepsPanelTsx7(){let[offset]=this.__closure;return{transform:[{translateY:offset.value}]};})"};
      scope[18] = value25;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value26 = {window: null, body: null, virtualBody: null, virtualRows: null, loadHint: null, loadHintButton: null, openAction: null, reason: null};
      const value27 = {alignSelf: "stretch", overflow: "hidden", justifyContent: "flex-end"};
      value26.window = value27;
      const value28 = {flexShrink: 0, gap: 6, paddingTop: 6, paddingBottom: 4};
      value26.body = value28;
      const value29 = {gap: 0};
      value26.virtualBody = value29;
      const value30 = {gap: null, paddingBottom: null};
      const value31 = dependencies[9];
      const imported13 = metroRequire(value31);
      const get_STEP_ROW_GAP = imported13.STEP_ROW_GAP;
      value30.gap = get_STEP_ROW_GAP;
      const value32 = dependencies[9];
      const imported14 = metroRequire(value32);
      const get_STEP_ROW_GAP2 = imported14.STEP_ROW_GAP;
      value30.paddingBottom = get_STEP_ROW_GAP2;
      value26.virtualRows = value30;
      const value33 = {position: "absolute", top: 0, left: 0, right: 0, alignItems: "flex-start", paddingHorizontal: 2, paddingTop: 2};
      value26.loadHint = value33;
      const value34 = {alignSelf: "flex-start"};
      value26.loadHintButton = value34;
      const value35 = {alignSelf: "flex-start"};
      value26.openAction = value35;
      const value36 = {paddingLeft: 30, paddingRight: 6, fontSize: 12, lineHeight: 18};
      value26.reason = value36;
      const value37 = Reflect.apply(get_create, get_StyleSheet, [value26]);
      scope[19] = value37;
      return void 0;
    }, env);
  }

  // F17823 · TurnStepsPanel
  function make17823(env) {
    return H.capture(function TurnStepsPanel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, step;
      r12 = env;
      r17 = H.scope(env);
      r15 = arg1;
      r13 = r15.api;
      r17[0] = r13;
      r13 = r15.sessionId;
      r17[1] = r13;
      r22 = r15.steps;
      r13 = r15.address;
      r17[2] = r13;
      r29 = r15.maxHeight;
      r50 = r15.followLatest;
      r17[3] = r50;
      r18 = r15.current;
      r17[4] = r18;
      r14 = r15.reasons;
      r17[5] = r14;
      r51 = r15.focusStep;
      r27 = r15.onLoadMore;
      r17[6] = r27;
      r24 = r15.hasMore;
      r19 = r15.loadingMore;
      r13 = r15.loadError;
      r30 = r15.retry;
      r4 = void 0;
      r17[7] = r4;
      r17[8] = r4;
      r17[9] = r4;
      r17[10] = r4;
      r17[11] = r4;
      r17[12] = r4;
      r17[13] = r4;
      r17[14] = r4;
      r17[15] = r4;
      r17[16] = r4;
      r17[17] = r4;
      r17[18] = r4;
      r17[19] = r4;
      r17[20] = r4;
      r17[21] = r4;
      r17[22] = r4;
      r17[23] = r4;
      r17[24] = r4;
      r17[25] = r4;
      r17[26] = r4;
      r17[27] = r4;
      r17[28] = r4;
      r17[29] = r4;
      r17[30] = r4;
      r17[31] = r4;
      r17[32] = r4;
      r17[33] = r4;
      r17[34] = r4;
      r17[35] = r4;
      r17[36] = r4;
      r17[37] = r4;
      r17[38] = r4;
      r17[39] = r4;
      r17[40] = r4;
      r23 = r12[3];
      r15 = r23.useWindowDimensions;
      r15 = Reflect.apply(r15, r4, []);
      r37 = r15.height;
      r16 = r12[0];
      r15 = r12[1];
      r20 = r15[10];
      r20 = Reflect.apply(r16, r4, [r20]);
      r20 = r20.useTheme;
      r20 = Reflect.apply(r20, r4, []);
      r28 = r20.colors;
      r17[7] = r28;
      r20 = r15[11];
      r20 = Reflect.apply(r16, r4, [r20]);
      r20 = r20.useT;
      r34 = Reflect.apply(r20, r4, []);
      r17[8] = r34;
      r5 = typeof r18 === "number";
      r17[9] = r5;
      r48 = r22.length;
      r17[10] = r48;
      r33 = r12[2];
      r25 = r33.default;
      r21 = r25.useState;
      r20 = make28255(r17);
      r21 = Reflect.apply(r21, r25, [r20]);
      r25 = r21;
      r20 = H.begin(r25);
      r21 = r25;
      step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
      r26 = r20;
      r7 = r26 === r4;
      r32 = void 0;
      if (!(r7)) {
        r32 = r21;
      }
      r21 = void 0;
      if (!(r7)) {
        step = H.next(r20); if (step) { r25 = step.value; } else { r20 = r25 = void 0; };
        r26 = r20;
        r9 = r26 === r4;
        r21 = void 0;
        r7 = r9;
        if (!(r9)) {
          r21 = r25;
          r7 = r9;
        }
      }
      r17[11] = r21;
      if (!(r7)) {
        H.close(r20, false);
      }
      r21 = r33.default;
      r20 = r21.useRef;
      r20 = Reflect.apply(r20, r21, [r18]);
      r17[12] = r20;
      r26 = r33.default;
      r25 = r26.useEffect;
      r21 = [];
      r21[0] = r18;
      r21[1] = r48;
      r20 = make28256(r17);
      r20 = Reflect.apply(r25, r26, [r20, r21]);
      r26 = r48;
      if (!(!(typeof r18 === "number"))) {
        r20 = globalThis;
        r25 = H.globalValue("Math");
        r21 = r25.max;
        r20 = r15[12];
        r20 = Reflect.apply(r16, r4, [r20]);
        r20 = r20.learnVisibleCount;
        r20 = Reflect.apply(r20, r4, [r32, r48]);
        r0 = 1;
        r26 = Reflect.apply(r21, r25, [r0, r20]);
      }
      r17[13] = r26;
      r25 = r22;
      if (!(r26 === r48)) {
        r20 = r22.slice;
        r0 = 0;
        r25 = Reflect.apply(r20, r22, [r0, r26]);
      }
      r17[14] = r25;
      r20 = r5;
      if (!(!(typeof r18 === "number"))) {
        r21 = r15[12];
        r21 = Reflect.apply(r16, r4, [r21]);
        r21 = r21.learnFinished;
        r20 = Reflect.apply(r21, r4, [r32, r48]);
      }
      r21 = "";
      r31 = r21;
      if (!(!(typeof r18 === "number"))) {
        r31 = r21;
        if (!(r20)) {
          r20 = r15[12];
          r20 = Reflect.apply(r16, r4, [r20]);
          r21 = r20.learnStepHint;
          r20 = r22[r26];
          r31 = Reflect.apply(r21, r4, [r20]);
        }
      }
      r7 = null;
      r21 = null;
      if (!(!(typeof r18 === "number"))) {
        r20 = r15[12];
        r20 = Reflect.apply(r16, r4, [r20]);
        r20 = r20.learnNextLabel;
        r63 = void 0;
        r62 = r32;
        r61 = r48;
        r60 = r31;
        r59 = r34;
        r21 = Reflect.apply(r20, r63, [r62, r61, r60, r59]);
      }
      r35 = r33.default;
      r32 = r35.useCallback;
      r31 = [];
      r31[0] = r48;
      r20 = make28257(r17);
      r20 = Reflect.apply(r32, r35, [r20, r31]);
      if (!(!(r29 == r7))) {
        r31 = globalThis;
        r35 = H.globalValue("Math");
        r32 = r35.min;
        r36 = H.globalValue("Math");
        r31 = r36.round;
        r0 = 0.5;
        r0 = r37 * r0;
        r31 = Reflect.apply(r31, r36, [r0]);
        r0 = 400;
        r29 = Reflect.apply(r32, r35, [r0, r31]);
      }
      r17[15] = r29;
      r32 = r33.default;
      r31 = r32.useState;
      r0 = 0;
      r32 = Reflect.apply(r31, r32, [r0]);
      r35 = r32;
      r31 = H.begin(r35);
      r32 = r35;
      step = H.next(r31); if (step) { r32 = step.value; } else { r31 = r32 = void 0; };
      r36 = r31;
      r9 = r36 === r4;
      r41 = void 0;
      if (!(r9)) {
        r41 = r32;
      }
      r17[16] = r41;
      r32 = void 0;
      if (!(r9)) {
        step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
        r36 = r31;
        r6 = r36 === r4;
        r32 = void 0;
        r9 = r6;
        if (!(r6)) {
          r32 = r35;
          r9 = r6;
        }
      }
      r17[17] = r32;
      if (!(r9)) {
        H.close(r31, false);
      }
      r32 = r33.default;
      r31 = r32.useRef;
      r31 = Reflect.apply(r31, r32, [r0]);
      r17[18] = r31;
      r32 = globalThis;
      r36 = H.globalValue("Math");
      r35 = r36.max;
      r31 = r41 - r29;
      r31 = Reflect.apply(r35, r36, [r0, r31]);
      r10 = r31 > r0;
      r17[19] = r10;
      r36 = r33.default;
      r35 = r36.useMemo;
      r31 = [];
      r31[0] = r25;
      r31[1] = r14;
      r14 = make28258(r17);
      r14 = Reflect.apply(r35, r36, [r14, r31]);
      r17[20] = r14;
      r36 = r33.default;
      r35 = r36.useMemo;
      r31 = [];
      r31[0] = r14;
      r14 = make28259(r17);
      r40 = Reflect.apply(r35, r36, [r14, r31]);
      r17[21] = r40;
      r31 = r25.length;
      r14 = r15[9];
      r14 = Reflect.apply(r16, r4, [r14]);
      r14 = r14.STEP_WINDOW_LIMIT;
      r9 = r31 > r14;
      r17[22] = r9;
      r14 = r12[4];
      r31 = r14.useSharedValue;
      r31 = Reflect.apply(r31, r4, [r0]);
      r17[23] = r31;
      r35 = r14.useSharedValue;
      r38 = Reflect.apply(r35, r4, [r0]);
      r17[24] = r38;
      r8 = true;
      r3 = r50 === r8;
      if (!(r3)) {
        r3 = r5;
      }
      r17[25] = r3;
      r35 = r14.useSharedValue;
      r37 = Reflect.apply(r35, r4, [r3]);
      r17[26] = r37;
      r36 = r14.useSharedValue;
      r35 = r40.tops;
      r46 = Reflect.apply(r36, r4, [r35]);
      r17[27] = r46;
      r36 = r14.useSharedValue;
      r35 = r40.totalY;
      r45 = Reflect.apply(r36, r4, [r35]);
      r17[28] = r45;
      r35 = r14.useSharedValue;
      r44 = Reflect.apply(r35, r4, [r0]);
      r35 = r14.useSharedValue;
      r43 = Reflect.apply(r35, r4, [r0]);
      r35 = r14.useSharedValue;
      r39 = Reflect.apply(r35, r4, [r0]);
      r17[29] = r39;
      r36 = r33.default;
      r35 = r36.useRef;
      r35 = Reflect.apply(r35, r36, [r7]);
      r17[30] = r35;
      r6 = typeof r27 === "function";
      if (!(!(typeof r27 === "function"))) {
        r6 = r24 === r8;
      }
      if (r6) {
        r6 = r19 !== r8;
      }
      r17[31] = r6;
      r24 = r33.default;
      r19 = r24.useRef;
      r19 = Reflect.apply(r19, r24, [r0]);
      r17[32] = r19;
      r36 = r33.default;
      r35 = r36.useCallback;
      r24 = [];
      r24[0] = r6;
      r24[1] = r29;
      r24[2] = r38;
      r24[3] = r31;
      r24[4] = r37;
      r24[5] = r27;
      r19 = make28260(r17);
      r24 = Reflect.apply(r35, r36, [r19, r24]);
      r17[33] = r24;
      r1 = -1;
      r35 = r1;
      if (!(!(typeof r51 === "number"))) {
        r36 = H.globalValue("Number");
        r19 = r36.isFinite;
        r19 = Reflect.apply(r19, r36, [r51]);
        r35 = r1;
        if (r19) {
          r8 = r48 > r0;
          r35 = r1;
          if (r8) {
            r42 = H.globalValue("Math");
            r36 = r42.max;
            r47 = H.globalValue("Math");
            r19 = r47.min;
            r1 = 1;
            r2 = r48 - r1;
            r49 = H.globalValue("Math");
            r48 = r49.trunc;
            r48 = Reflect.apply(r48, r49, [r51]);
            r1 = r48 - r1;
            r19 = Reflect.apply(r19, r47, [r2, r1]);
            r35 = Reflect.apply(r36, r42, [r0, r19]);
          }
        }
      }
      r17[34] = r35;
      r42 = r33.default;
      r36 = r42.useRef;
      r19 = {};
      r19 = Reflect.apply(r36, r42, [r19]);
      r17[35] = r19;
      r36 = r33.default;
      r19 = r36.useRef;
      r19 = Reflect.apply(r19, r36, [r7]);
      r17[36] = r19;
      r42 = r33.default;
      r36 = r42.useState;
      r19 = make28261(r17);
      r19 = Reflect.apply(r36, r42, [r19]);
      r47 = r19;
      r36 = H.begin(r47);
      r19 = r47;
      step = H.next(r36); if (step) { r42 = step.value; } else { r36 = r42 = void 0; };
      r19 = r36;
      r8 = r19 === r4;
      r19 = void 0;
      if (!(r8)) {
        r19 = r42;
      }
      r42 = void 0;
      if (!(r8)) {
        step = H.next(r36); if (step) { r47 = step.value; } else { r36 = r47 = void 0; };
        r48 = r36;
        r11 = r48 === r4;
        r42 = void 0;
        r8 = r11;
        if (!(r11)) {
          r42 = r47;
          r8 = r11;
        }
      }
      r17[37] = r42;
      if (!(r8)) {
        H.close(r36, false);
      }
      r48 = r33.default;
      r47 = r48.useCallback;
      r42 = [];
      r36 = make28262(r17);
      r36 = Reflect.apply(r47, r48, [r36, r42]);
      r49 = r33.default;
      r48 = r49.useCallback;
      r47 = [];
      r47[0] = r29;
      r47[1] = r35;
      r47[2] = r31;
      r47[3] = r37;
      r42 = make28263(r17);
      r49 = Reflect.apply(r48, r49, [r42, r47]);
      r17[38] = r49;
      r48 = r33.default;
      r47 = r48.useCallback;
      r42 = [];
      r42[0] = r3;
      r42[1] = r49;
      r42[2] = r29;
      r42[3] = r35;
      r42[4] = r50;
      r42[5] = r5;
      r42[6] = r38;
      r42[7] = r31;
      r42[8] = r37;
      r42[9] = r26;
      r42[10] = r24;
      r26 = make28264(r17);
      r26 = Reflect.apply(r47, r48, [r26, r42]);
      r48 = r33.default;
      r47 = r48.useEffect;
      r42 = [];
      r42[0] = r49;
      r42[1] = r41;
      r42[2] = r35;
      r41 = make28265(r17);
      r41 = Reflect.apply(r47, r48, [r41, r42]);
      r48 = r33.default;
      r47 = r48.useLayoutEffect;
      r42 = [];
      r42[0] = r3;
      r42[1] = r29;
      r42[2] = r38;
      r42[3] = r31;
      r42[4] = r37;
      r41 = make28266(r17);
      r41 = Reflect.apply(r47, r48, [r41, r42]);
      r48 = r33.default;
      r47 = r48.useLayoutEffect;
      r42 = [];
      r42[0] = r40;
      r42[1] = r46;
      r42[2] = r45;
      r42[3] = r39;
      r41 = make28267(r17);
      r41 = Reflect.apply(r47, r48, [r41, r42]);
      r48 = r33.default;
      r47 = r48.useLayoutEffect;
      r42 = [];
      r42[0] = r9;
      r42[1] = r40;
      r42[2] = r29;
      r42[3] = r31;
      r41 = make28268(r17);
      r41 = Reflect.apply(r47, r48, [r41, r42]);
      r41 = r14.useAnimatedReaction;
      r47 = r12[12];
      r42 = [];
      r42[0] = r47;
      r42[1] = r9;
      r42[2] = r31;
      r42[3] = r39;
      r39 = H.scope(null);
      r39[0] = r4;
      r39[1] = r4;
      r39[2] = r4;
      r51 = r42;
      r47 = H.begin(r51);
      r42 = r51;
      step = H.next(r47); if (step) { r48 = step.value; } else { r47 = r48 = void 0; };
      r42 = r47;
      r3 = r42 === r4;
      r42 = void 0;
      if (!(r3)) {
        r42 = r48;
      }
      r50 = void 0;
      if (!(r3)) {
        r48 = r51;
        step = H.next(r47); if (step) { r48 = step.value; } else { r47 = r48 = void 0; };
        r49 = r47;
        r5 = r49 === r4;
        r50 = void 0;
        r3 = r5;
        if (!(r5)) {
          r50 = r48;
          r3 = r5;
        }
      }
      r39[0] = r50;
      r49 = void 0;
      if (!(r3)) {
        r48 = r51;
        step = H.next(r47); if (step) { r48 = step.value; } else { r47 = r48 = void 0; };
        r52 = r47;
        r5 = r52 === r4;
        r49 = void 0;
        r3 = r5;
        if (!(r5)) {
          r49 = r48;
          r3 = r5;
        }
      }
      r39[1] = r49;
      r48 = void 0;
      if (!(r3)) {
        step = H.next(r47); if (step) { r51 = step.value; } else { r47 = r51 = void 0; };
        r52 = r47;
        r5 = r52 === r4;
        r48 = void 0;
        r3 = r5;
        if (!(r5)) {
          r48 = r51;
          r3 = r5;
        }
      }
      r39[2] = r48;
      if (!(r3)) {
        H.close(r47, false);
      }
      r39 = make34733(r39);
      r47 = [];
      r47[0] = r50;
      r47[1] = r49;
      r47[2] = r48;
      r39.__closure = r47;
      r1 = 15585009157122.0;
      r39.__workletHash = r1;
      r39.__initData = r42;
      r47 = r12[13];
      r42 = [];
      r42[0] = r47;
      r42[1] = r9;
      r42[2] = r46;
      r42[3] = r45;
      r3 = r12[9];
      r42[4] = r3;
      r3 = r12[10];
      r42[5] = r3;
      r45 = r15[9];
      r45 = Reflect.apply(r16, r4, [r45]);
      r45 = r45.visibleStepRange;
      r42[6] = r45;
      r42[7] = r29;
      r42[8] = r31;
      r45 = r15[9];
      r45 = Reflect.apply(r16, r4, [r45]);
      r45 = r45.STEP_WINDOW_OVERSCAN;
      r42[9] = r45;
      r42[10] = r44;
      r42[11] = r43;
      r43 = r14.runOnJS;
      r42[12] = r43;
      r42[13] = r36;
      r36 = H.scope(null);
      r36[0] = r4;
      r36[1] = r4;
      r36[2] = r4;
      r36[3] = r4;
      r36[4] = r4;
      r36[5] = r4;
      r36[6] = r4;
      r36[7] = r4;
      r36[8] = r4;
      r36[9] = r4;
      r36[10] = r4;
      r36[11] = r4;
      r36[12] = r4;
      r57 = r42;
      r43 = H.begin(r57);
      r42 = r57;
      step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
      r42 = r43;
      r3 = r42 === r4;
      r42 = void 0;
      if (!(r3)) {
        r42 = r44;
      }
      r56 = void 0;
      if (!(r3)) {
        r44 = r57;
        step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
        r45 = r43;
        r5 = r45 === r4;
        r56 = void 0;
        r3 = r5;
        if (!(r5)) {
          r56 = r44;
          r3 = r5;
        }
      }
      r36[0] = r56;
      r55 = void 0;
      if (!(r3)) {
        r44 = r57;
        step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
        r45 = r43;
        r5 = r45 === r4;
        r55 = void 0;
        r3 = r5;
        if (!(r5)) {
          r55 = r44;
          r3 = r5;
        }
      }
      r36[1] = r55;
      r54 = void 0;
      if (!(r3)) {
        r44 = r57;
        step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
        r45 = r43;
        r5 = r45 === r4;
        r54 = void 0;
        r3 = r5;
        if (!(r5)) {
          r54 = r44;
          r3 = r5;
        }
      }
      r36[2] = r54;
      r53 = void 0;
      if (!(r3)) {
        r44 = r57;
        step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
        r45 = r43;
        r5 = r45 === r4;
        r53 = void 0;
        r3 = r5;
        if (!(r5)) {
          r53 = r44;
          r3 = r5;
        }
      }
      r36[3] = r53;
      r52 = void 0;
      if (!(r3)) {
        r44 = r57;
        step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
        r45 = r43;
        r5 = r45 === r4;
        r52 = void 0;
        r3 = r5;
        if (!(r5)) {
          r52 = r44;
          r3 = r5;
        }
      }
      r36[4] = r52;
      r51 = void 0;
      if (!(r3)) {
        r44 = r57;
        step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
        r45 = r43;
        r5 = r45 === r4;
        r51 = void 0;
        r3 = r5;
        if (!(r5)) {
          r51 = r44;
          r3 = r5;
        }
      }
      r36[5] = r51;
      r50 = void 0;
      if (!(r3)) {
        r44 = r57;
        step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
        r45 = r43;
        r5 = r45 === r4;
        r50 = void 0;
        r3 = r5;
        if (!(r5)) {
          r50 = r44;
          r3 = r5;
        }
      }
      r36[6] = r50;
      r49 = void 0;
      if (!(r3)) {
        r44 = r57;
        step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
        r45 = r43;
        r5 = r45 === r4;
        r49 = void 0;
        r3 = r5;
        if (!(r5)) {
          r49 = r44;
          r3 = r5;
        }
      }
      r36[7] = r49;
      r48 = void 0;
      if (!(r3)) {
        r44 = r57;
        step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
        r45 = r43;
        r5 = r45 === r4;
        r48 = void 0;
        r3 = r5;
        if (!(r5)) {
          r48 = r44;
          r3 = r5;
        }
      }
      r36[8] = r48;
      r47 = void 0;
      if (!(r3)) {
        r44 = r57;
        step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
        r45 = r43;
        r5 = r45 === r4;
        r47 = void 0;
        r3 = r5;
        if (!(r5)) {
          r47 = r44;
          r3 = r5;
        }
      }
      r36[9] = r47;
      r46 = void 0;
      if (!(r3)) {
        r44 = r57;
        step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
        r45 = r43;
        r5 = r45 === r4;
        r46 = void 0;
        r3 = r5;
        if (!(r5)) {
          r46 = r44;
          r3 = r5;
        }
      }
      r36[10] = r46;
      r45 = void 0;
      if (!(r3)) {
        r44 = r57;
        step = H.next(r43); if (step) { r44 = step.value; } else { r43 = r44 = void 0; };
        r58 = r43;
        r5 = r58 === r4;
        r45 = void 0;
        r3 = r5;
        if (!(r5)) {
          r45 = r44;
          r3 = r5;
        }
      }
      r36[11] = r45;
      r44 = void 0;
      if (!(r3)) {
        step = H.next(r43); if (step) { r57 = step.value; } else { r43 = r57 = void 0; };
        r58 = r43;
        r5 = r58 === r4;
        r44 = void 0;
        r3 = r5;
        if (!(r5)) {
          r44 = r57;
          r3 = r5;
        }
      }
      r36[12] = r44;
      if (!(r3)) {
        H.close(r43, false);
      }
      r36 = make34734(r36);
      r43 = [];
      r43[0] = r56;
      r43[1] = r55;
      r43[2] = r54;
      r43[3] = r53;
      r43[4] = r52;
      r43[5] = r51;
      r43[6] = r50;
      r43[7] = r49;
      r43[8] = r48;
      r43[9] = r47;
      r43[10] = r46;
      r43[11] = r45;
      r43[12] = r44;
      r36.__closure = r43;
      r1 = 6332537060932.0;
      r36.__workletHash = r1;
      r36.__initData = r42;
      r36 = Reflect.apply(r41, r4, [r39, r36]);
      r41 = r33.default;
      r39 = r41.useLayoutEffect;
      r36 = [];
      r36[0] = r9;
      r36[1] = r35;
      r36[2] = r40;
      r36[3] = r29;
      r36[4] = r31;
      r36[5] = r37;
      r35 = make28269(r17);
      r35 = Reflect.apply(r39, r41, [r35, r36]);
      r36 = r33.default;
      r35 = r36.useMemo;
      r33 = [];
      r33[0] = r31;
      r33[1] = r38;
      r33[2] = r37;
      r33[3] = r10;
      r33[4] = r6;
      r33[5] = r29;
      r33[6] = r24;
      r24 = make28270(r17);
      r24 = Reflect.apply(r35, r36, [r24, r33]);
      r33 = r14.useAnimatedStyle;
      r36 = r12[18];
      r35 = [];
      r35[0] = r36;
      r35[1] = r31;
      r31 = H.scope(null);
      r31[0] = r4;
      r38 = r35;
      r36 = H.begin(r38);
      r35 = r38;
      step = H.next(r36); if (step) { r37 = step.value; } else { r36 = r37 = void 0; };
      r35 = r36;
      r6 = r35 === r4;
      r35 = void 0;
      if (!(r6)) {
        r35 = r37;
      }
      r37 = void 0;
      if (!(r6)) {
        step = H.next(r36); if (step) { r38 = step.value; } else { r36 = r38 = void 0; };
        r39 = r36;
        r10 = r39 === r4;
        r37 = void 0;
        r6 = r10;
        if (!(r10)) {
          r37 = r38;
          r6 = r10;
        }
      }
      r31[0] = r37;
      if (!(r6)) {
        H.close(r36, false);
      }
      r31 = make34735(r31);
      r36 = [];
      r36[0] = r37;
      r31.__closure = r36;
      r1 = 15473117363588.0;
      r31.__workletHash = r1;
      r31.__initData = r35;
      r33 = Reflect.apply(r33, r4, [r31]);
      r22 = r22.length;
      if (!(r22 === r0)) {
        r41 = r25.length;
        r39 = 0;
        if (r9) {
          r35 = H.globalValue("Math");
          r31 = r35.max;
          r37 = H.globalValue("Math");
          r36 = r37.min;
          r22 = r19.start;
          r6 = r41 > r0;
          r1 = 0;
          if (r6) {
            r2 = 1;
            r1 = r41 - r2;
          }
          r22 = Reflect.apply(r36, r37, [r22, r1]);
          r39 = Reflect.apply(r31, r35, [r0, r22]);
        }
        r17[39] = r39;
        r31 = r41;
        if (r9) {
          r36 = H.globalValue("Math");
          r35 = r36.max;
          r1 = 1;
          r37 = r39 + r1;
          r22 = r41;
          if (!(!(r37 <= r41))) {
            r22 = r39 + r1;
          }
          r38 = H.globalValue("Math");
          r37 = r38.min;
          r19 = r19.end;
          r19 = Reflect.apply(r37, r38, [r19, r41]);
          r31 = Reflect.apply(r35, r36, [r22, r19]);
        }
        r38 = 0;
        if (r9) {
          r19 = r40.tops;
          r19 = r19[r39];
          if (!(!(r19 == r7))) {
            r19 = 0;
          }
          r38 = r19;
        }
        r37 = 0;
        if (r9) {
          r35 = H.globalValue("Math");
          r22 = r35.max;
          r36 = r40.totalY;
          r19 = r40.tops;
          r19 = r19[r31];
          if (!(!(r19 == r7))) {
            r19 = r40.totalY;
          }
          r19 = r36 - r19;
          r37 = Reflect.apply(r22, r35, [r0, r19]);
        }
        r19 = make28271(r17);
        r17[40] = r19;
        if (!(r9)) {
          r22 = r25.map;
          r19 = make28273(r17);
          r36 = Reflect.apply(r22, r25, [r19]);
        } else {
          r25 = H.globalValue("Array");
          r22 = r25.from;
          r19 = {length: null};
          r35 = H.globalValue("Math");
          r32 = r35.max;
          r31 = r31 - r39;
          r31 = Reflect.apply(r32, r35, [r0, r31]);
          r19.length = r31;
          r17 = make28272(r17);
          r36 = Reflect.apply(r22, r25, [r19, r17]);
        }
        r17 = r12[8];
        r25 = r17.jsxs;
        r14 = r14.default;
        r22 = r14.View;
        r32 = r12[19];
        r35 = r32.body;
        if (!(r9)) {
          r31 = [];
          r31[0] = r35;
          r31[1] = r33;
          r19 = r32;
        } else {
          r14 = [];
          r14[0] = r35;
          r35 = r32.virtualBody;
          r14[1] = r35;
          r14[2] = r33;
          r19 = r32;
          r31 = r14;
        }
        r14 = {style: null, onLayout: null, children: null};
        r14.style = r31;
        r14.onLayout = r26;
        r31 = null;
        if (r9) {
          r6 = r38 > r0;
          r31 = null;
          if (r6) {
            r33 = r17.jsx;
            r32 = r23.View;
            r26 = {style: null};
            r35 = {height: null};
            r35.height = r38;
            r26.style = r35;
            r31 = Reflect.apply(r33, r4, [r32, r26]);
          }
        }
        r26 = [];
        r26[0] = r31;
        r31 = r36;
        if (r9) {
          r35 = r17.jsx;
          r33 = r23.View;
          r32 = {style: null, children: null};
          r38 = r19.virtualRows;
          r32.style = r38;
          r32.children = r36;
          r31 = Reflect.apply(r35, r4, [r33, r32]);
        }
        r26[1] = r31;
        r31 = null;
        if (r9) {
          r9 = r37 > r0;
          r31 = null;
          if (r9) {
            r35 = r17.jsx;
            r33 = r23.View;
            r32 = {style: null};
            r36 = {height: null};
            r36.height = r37;
            r32.style = r36;
            r31 = Reflect.apply(r35, r4, [r33, r32]);
          }
        }
        r26[2] = r31;
        r14.children = r26;
        r31 = Reflect.apply(r25, r4, [r22, r14]);
        r32 = null;
        if (!(!(typeof r27 === "function"))) {
          r32 = null;
          if (r13) {
            r32 = null;
            if (r30) {
              r22 = r17.jsx;
              r14 = r23.View;
              r13 = {style: null, pointerEvents: "box-none", children: null};
              r26 = r19.loadHint;
              r25 = [];
              r25[0] = r26;
              r26 = {backgroundColor: null};
              r28 = r28.surface;
              r26.backgroundColor = r28;
              r25[1] = r26;
              r13.style = r25;
              r28 = r17.jsx;
              r25 = r12[5];
              r26 = r25.default;
              r25 = {variant: "text", compact: true, title: null, onPress: null, style: null};
              r33 = "common.retry";
              r33 = Reflect.apply(r34, r4, [r33]);
              r25.title = r33;
              r25.onPress = r30;
              r30 = r19.loadHintButton;
              r25.style = r30;
              r25 = Reflect.apply(r28, r4, [r26, r25]);
              r13.children = r25;
              r32 = Reflect.apply(r22, r4, [r14, r13]);
            }
          }
        }
        r14 = r17.jsxs;
        r13 = r17.Fragment;
        r22 = r17.jsx;
        r15 = r15[13];
        r15 = Reflect.apply(r16, r4, [r15]);
        r16 = r15.GestureDetector;
        r15 = {gesture: null, children: null};
        r15.gesture = r24;
        r25 = r17.jsx;
        r24 = r23.View;
        r23 = {style: null, children: null};
        r28 = r19.window;
        r26 = [];
        r26[0] = r28;
        r28 = {maxHeight: null};
        r28.maxHeight = r29;
        r26[1] = r28;
        r23.style = r26;
        r26 = r31;
        if (!(!(typeof r27 === "function"))) {
          r29 = r17.jsxs;
          r28 = r17.Fragment;
          r27 = {children: null};
          r30 = [];
          r30[0] = r32;
          r30[1] = r31;
          r27.children = r30;
          r26 = Reflect.apply(r29, r4, [r28, r27]);
        }
        r23.children = r26;
        r23 = Reflect.apply(r25, r4, [r24, r23]);
        r15.children = r23;
        r16 = Reflect.apply(r22, r4, [r16, r15]);
        r15 = [];
        r15[0] = r16;
        r16 = null;
        if (!(!(typeof r18 === "number"))) {
          r16 = null;
          if (r21) {
            r18 = r17.jsx;
            r12 = r12[5];
            r17 = r12.default;
            r12 = {variant: "text", compact: true, title: null, onPress: null, style: null};
            r12.title = r21;
            r12.onPress = r20;
            r19 = r19.openAction;
            r12.style = r19;
            r16 = Reflect.apply(r18, r4, [r17, r12]);
          }
        }
        r12 = {children: null};
        r15[1] = r16;
        r12.children = r15;
        r12 = Reflect.apply(r14, r4, [r13, r12]);
        return r12;
      }
      return r7;
    }, env);
  }

  // F28255
  function make28255(env) {
    return H.capture(function fn28255() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_learnInitialState = value4.learnInitialState;
      const value5 = env[4];
      const value6 = env[10];
      return get_learnInitialState(value5, value6);
    }, env);
  }

  // F28256
  function make28256(env) {
    return H.capture(function fn28256() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[12];
      r3 = r2.current;
      r4 = r1[4];
      if (!(r3 === r4)) {
        r2.current = r4;
        r2 = r1[11];
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[12];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.learnInitialState;
        r1 = r1[10];
        r1 = Reflect.apply(r3, r0, [r4, r1]);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28257
  function make28257(env) {
    return H.capture(function fn28257() {
      const value = env[11];
      const value2 = make34729(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F28258
  function make28258(env) {
    return H.capture(function fn28258() {
      const value = env[14];
      const get_map = value.map;
      const value2 = make34730(env);
      return Reflect.apply(get_map, value, [value2]);
    }, env);
  }

  // F28259
  function make28259(env) {
    return H.capture(function fn28259() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env.p;
      r5 = r2[0];
      r2 = r2[1];
      r3 = r2[9];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r4 = r3.buildStepTops;
      r3 = env;
      r3 = r3[20];
      r2 = r2[9];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2.STEP_ROW_GAP;
      r3 = Reflect.apply(r4, r1, [r3, r2]);
      r2 = {tops: null, totalY: null};
      r2.tops = r3;
      r4 = r3.length;
      r0 = 1;
      r0 = r4 - r0;
      r3 = r3[r0];
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r2.totalY = r3;
      return r2;
    }, env);
  }

  // F28260
  function make28260(env) {
    return H.capture(function fn28260() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[31];
      if (r1) {
        r3 = r2[26];
        r3 = r3.value;
        if (!(r3)) {
          r3 = r2[24];
          r4 = r3.value;
          r3 = r2[23];
          r3 = r3.value;
          r3 = r4 - r3;
          r4 = r2[15];
          r0 = 1.5;
          r0 = r4 * r0;
          if (!(r3 > r0)) {
            r3 = globalThis;
            r4 = H.globalValue("Date");
            r3 = r4.now;
            r4 = Reflect.apply(r3, r4, []);
            r3 = r2[32];
            r5 = r3.current;
            r5 = r4 - r5;
            r0 = 500;
            if (!(r5 < r0)) {
              r3.current = r4;
              r2 = r2[6];
              r1 = null;
              if (!(r2 == r1)) {
                r1 = void 0;
                r2 = Reflect.apply(r2, r1, []);
              }
              r1 = void 0;
              return r1;
            }
            r1 = void 0;
            return r1;
          }
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28261
  function make28261(env) {
    return H.capture(function fn28261() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = env;
      r6 = env.p;
      r4 = r3[21];
      r12 = r4.tops;
      r4 = r4.totalY;
      r11 = r3[15];
      r5 = r3[14];
      r8 = r5.length;
      r9 = r5.length;
      r10 = r6[0];
      r5 = r6[1];
      r7 = r5[9];
      r1 = void 0;
      r7 = Reflect.apply(r10, r1, [r7]);
      r7 = r7.STEP_WINDOW_LIMIT;
      r2 = r9 > r7;
      r9 = r3[34];
      if (!(r2)) {
        r3 = {start: 0, end: null};
        r3.end = r8;
      } else {
        r0 = 0;
        if (!(r9 >= r0)) {
          r7 = r5[9];
          r7 = Reflect.apply(r10, r1, [r7]);
          r7 = r7.visibleStepRange;
          r2 = r6[9];
          r4 = r4 + r2;
          r2 = r6[10];
          r6 = r5[9];
          r6 = Reflect.apply(r10, r1, [r6]);
          r13 = r6.STEP_WINDOW_OVERSCAN;
          r16 = r4 + r2;
          r18 = void 0;
          r17 = r12;
          r15 = r11;
          r14 = 0;
          r3 = Reflect.apply(r7, r18, [r17, r16, r15, r14, r13]);
        } else {
          r4 = {start: null, end: null};
          r6 = globalThis;
          r12 = H.globalValue("Math");
          r11 = r12.max;
          r7 = r5[9];
          r7 = Reflect.apply(r10, r1, [r7]);
          r7 = r7.STEP_WINDOW_OVERSCAN;
          r7 = r9 - r7;
          r7 = Reflect.apply(r11, r12, [r0, r7]);
          r4.start = r7;
          r7 = H.globalValue("Math");
          r6 = r7.min;
          r5 = r5[9];
          r5 = Reflect.apply(r10, r1, [r5]);
          r5 = r5.STEP_WINDOW_OVERSCAN;
          r5 = r9 + r5;
          r0 = 1;
          r5 = r5 + r0;
          r5 = Reflect.apply(r6, r7, [r8, r5]);
          r4.end = r5;
          r3 = r4;
        }
      }
      return r3;
    }, env);
  }

  // F28262
  function make28262(env) {
    return H.capture(function fn28262(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[37];
      const value2 = make34731(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F28263
  function make28263(env) {
    return H.capture(function fn28263(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = arg1;
      r0 = 0;
      if (!(r4 < r0)) {
        r5 = env;
        r3 = r5[34];
        if (!(!(r4 === r3))) {
          r3 = r5[36];
          r6 = r3.current;
          if (!(r6 === r4)) {
            r6 = r5[35];
            r6 = r6.current;
            r6 = r6[r4];
            if (r6) {
              r8 = r5[18];
              r7 = r8.current;
              if (!(r7 <= r0)) {
                r7 = env.p;
                r7 = r7[4];
                r9 = r7.cancelAnimation;
                r7 = r5[23];
                r1 = void 0;
                r9 = Reflect.apply(r9, r1, [r7]);
                r10 = globalThis;
                r11 = H.globalValue("Math");
                r9 = r11.max;
                r12 = r8.current;
                r8 = r5[15];
                r8 = r12 - r8;
                r12 = Reflect.apply(r9, r11, [r0, r8]);
                r9 = H.globalValue("Math");
                r8 = r9.max;
                r11 = H.globalValue("Math");
                r10 = r11.min;
                r6 = r6.y;
                r6 = r12 - r6;
                r6 = Reflect.apply(r10, r11, [r12, r6]);
                r6 = Reflect.apply(r8, r9, [r0, r6]);
                r7.value = r6;
                r5 = r5[26];
                r2 = false;
                r5.value = r2;
                r3.current = r4;
                return r1;
              }
            }
            r1 = void 0;
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28264
  function make28264(env) {
    return H.capture(function fn28264(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r5 = r5.nativeEvent;
            r5 = r5.layout;
            r6 = r5.height;
            r12 = globalThis;
            r9 = H.globalValue("Math");
            r7 = r9.max;
            r8 = r4[15];
            r5 = r6 - r8;
            r0 = 0;
            r9 = Reflect.apply(r7, r9, [r0, r5]);
            r7 = r4[30];
            r14 = r7.current;
            r2 = null;
            r1 = r14 !== r2;
            if (!r1) { block = 82; continue; }
            r10 = r4[13];
            r5 = r14.count;
            r1 = r10 > r5;
          case 82:
            r5 = env.p;
            r5 = r5[4];
            r5 = r5.cancelAnimation;
            r10 = r4[23];
            r3 = void 0;
            r5 = Reflect.apply(r5, r3, [r10]);
            r13 = H.globalValue("Math");
            r11 = r13.max;
            r2 = r14 === r2;
            r5 = 0;
            if (r2) { block = 141; continue; }
            r15 = r14.height;
            r14 = r14.cap;
            r5 = r15 - r14;
          case 141:
            r17 = Reflect.apply(r11, r13, [r0, r5]);
            if (r2) { block = 276; continue; }
            r5 = r4[3];
            if (!r5) { block = 177; continue; }
            r5 = r4[26];
            r5 = r5.value;
            if (!r5) { block = 177; continue; }
            r5 = 0;
            if (r1) { block = 274; continue; }
          case 177:
            r2 = r4[9];
            if (!r2) { block = 201; continue; }
            r11 = r4[26];
            r11 = r11.value;
            if (!r11) { block = 201; continue; }
            r5 = 0;
            if (r1) { block = 274; continue; }
          case 201:
            r11 = r4[26];
            r13 = r11.value;
            r11 = 0;
            if (r13) { block = 271; continue; }
            r1 = r17 <= r0;
            r11 = 0;
            if (r1) { block = 271; continue; }
            r14 = H.globalValue("Math");
            r13 = r14.min;
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r12 = r10.value;
            r12 = r12 + r9;
            r12 = r12 - r17;
            r12 = Reflect.apply(r15, r16, [r0, r12]);
            r11 = Reflect.apply(r13, r14, [r9, r12]);
          case 271:
            r5 = r11;
          case 274:
            block = 291; continue;
          case 276:
            r1 = r4[25];
            r11 = 0;
            if (r1) { block = 288; continue; }
            r11 = r9;
          case 288:
            r5 = r11;
          case 291:
            r10.value = r5;
            r5 = r4[24];
            r5.value = r9;
            r5 = {height: null, cap: null, count: null};
            r5.height = r6;
            r5.cap = r8;
            r8 = r4[13];
            r5.count = r8;
            r7.current = r5;
            r5 = r4[18];
            r5.current = r6;
            r5 = r4[17];
            r5 = Reflect.apply(r5, r3, [r6]);
            r6 = r4[38];
            r5 = r4[34];
            r5 = Reflect.apply(r6, r3, [r5]);
            r4 = r4[33];
            r4 = Reflect.apply(r4, r3, []);
            return r3;
        }
      }
    }, env);
  }

  // F28265
  function make28265(env) {
    return H.capture(function fn28265() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[16];
      r0 = 0;
      if (!(r3 <= r0)) {
        r3 = r2[38];
        r2 = r2[34];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28266
  function make28266(env) {
    return H.capture(function fn28266() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = r5[30];
            r4 = r3.current;
            if (!r4) { block = 213; continue; }
            r6 = r4.cap;
            r3 = r5[15];
            if (r6 === r3) { block = 213; continue; }
            r9 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r6 = r4.height;
            r6 = r6 - r3;
            r0 = 0;
            r6 = Reflect.apply(r7, r8, [r0, r6]);
            r7 = env.p;
            r7 = r7[4];
            r7 = r7.cancelAnimation;
            r8 = r5[23];
            r1 = void 0;
            r7 = Reflect.apply(r7, r1, [r8]);
            r2 = r5[25];
            if (!r2) { block = 110; continue; }
            r7 = r5[26];
            r10 = r7.value;
            r7 = 0;
            if (r10) { block = 189; continue; }
          case 110:
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r13 = H.globalValue("Math");
            r12 = r13.max;
            r14 = r8.value;
            r14 = r14 + r6;
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r17 = r4.height;
            r9 = r4.cap;
            r9 = r17 - r9;
            r9 = Reflect.apply(r15, r16, [r0, r9]);
            r9 = r14 - r9;
            r9 = Reflect.apply(r12, r13, [r0, r9]);
            r7 = Reflect.apply(r10, r11, [r6, r9]);
          case 189:
            r8.value = r7;
            r5 = r5[24];
            r5.value = r6;
            r4.cap = r3;
            return r1;
          case 213:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F28267
  function make28267(env) {
    return H.capture(function fn28267() {
      const value = env[27];
      const value2 = env[21];
      const get_tops = value2.tops;
      value.value = get_tops;
      const value3 = env[28];
      const get_totalY = value2.totalY;
      value3.value = get_totalY;
      const value4 = env[29];
      const get_value = value4.value;
      const value5 = get_value + 1;
      value4.value = value5;
      return void 0;
    }, env);
  }

  // F28268
  function make28268(env) {
    return H.capture(function fn28268() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r0 = r3[22];
      r1 = void 0;
      if (!(r0)) {
        return r1;
      }
      r2 = H.scope(null);
      r6 = env.p;
      r10 = r6[0];
      r5 = r6[1];
      r4 = r5[9];
      r4 = Reflect.apply(r10, r1, [r4]);
      r9 = r4.visibleStepRange;
      r4 = r3[21];
      r8 = r4.tops;
      r4 = r4.totalY;
      r0 = r6[9];
      r4 = r4 + r0;
      r0 = r6[10];
      r13 = r3[15];
      r6 = r3[23];
      r12 = r6.value;
      r5 = r5[9];
      r5 = Reflect.apply(r10, r1, [r5]);
      r11 = r5.STEP_WINDOW_OVERSCAN;
      r14 = r4 + r0;
      r16 = void 0;
      r15 = r8;
      r4 = Reflect.apply(r9, r16, [r15, r14, r13, r12, r11]);
      r2[0] = r4;
      r3 = r3[37];
      r2 = make34732(r2);
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F28269
  function make28269(env) {
    return H.capture(function fn28269() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r2 = r4[22];
      if (r2) {
        r5 = r4[34];
        r0 = 0;
        if (!(r5 < r0)) {
          r6 = r4[21];
          r8 = r6.totalY;
          r7 = env.p;
          r2 = r7[9];
          r11 = r8 + r2;
          r2 = r7[10];
          r10 = globalThis;
          r9 = H.globalValue("Math");
          r8 = r9.max;
          r12 = r4[15];
          r11 = r11 + r2;
          r1 = r11 - r12;
          r12 = Reflect.apply(r8, r9, [r0, r1]);
          r7 = r7[4];
          r8 = r7.cancelAnimation;
          r7 = r4[23];
          r2 = void 0;
          r8 = Reflect.apply(r8, r2, [r7]);
          r9 = H.globalValue("Math");
          r8 = r9.max;
          r11 = H.globalValue("Math");
          r10 = r11.min;
          r6 = r6.tops;
          r6 = r6[r5];
          r3 = null;
          if (!(!(r6 == r3))) {
            r6 = 0;
          }
          r6 = r12 - r6;
          r6 = Reflect.apply(r10, r11, [r12, r6]);
          r6 = Reflect.apply(r8, r9, [r0, r6]);
          r7.value = r6;
          r6 = r4[26];
          r3 = false;
          r6.value = r3;
          r4 = r4[36];
          r4.current = r5;
          return r2;
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F28270
  function make28270(env) {
    return H.capture(function fn28270() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      r5 = env;
      r12 = env.p;
      r7 = r12[0];
      r6 = r12[1];
      r6 = r6[13];
      r3 = void 0;
      r6 = Reflect.apply(r7, r3, [r6]);
      r7 = r6.Gesture;
      r6 = r7.Pan;
      r7 = Reflect.apply(r6, r7, []);
      r6 = r7.enabled;
      r1 = r5[19];
      r7 = Reflect.apply(r6, r7, [r1]);
      r6 = r7.minDistance;
      r1 = r12[11];
      r8 = Reflect.apply(r6, r7, [r1]);
      r7 = r8.onStart;
      r6 = r12[14];
      r10 = [];
      r10[0] = r6;
      r9 = r12[4];
      r6 = r9.cancelAnimation;
      r10[1] = r6;
      r14 = r5[23];
      r10[2] = r14;
      r6 = H.scope(null);
      r6[0] = r3;
      r6[1] = r3;
      r16 = r10;
      r11 = H.begin(r16);
      r10 = r16;
      step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
      r10 = r11;
      r1 = r10 === r3;
      r10 = void 0;
      if (!(r1)) {
        r10 = r13;
      }
      r15 = void 0;
      if (!(r1)) {
        r13 = r16;
        step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
        r17 = r11;
        r2 = r17 === r3;
        r15 = void 0;
        r1 = r2;
        if (!(r2)) {
          r15 = r13;
          r1 = r2;
        }
      }
      r6[0] = r15;
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
        r17 = r11;
        r2 = r17 === r3;
        r13 = void 0;
        r1 = r2;
        if (!(r2)) {
          r13 = r16;
          r1 = r2;
        }
      }
      r6[1] = r13;
      if (!(r1)) {
        H.close(r11, false);
      }
      r6 = make37743(r6);
      r11 = [];
      r11[0] = r15;
      r11[1] = r13;
      r6.__closure = r11;
      r0 = 17271267261207.0;
      r6.__workletHash = r0;
      r6.__initData = r10;
      r8 = Reflect.apply(r7, r8, [r6]);
      r7 = r8.onChange;
      r6 = r12[15];
      r15 = [];
      r15[0] = r6;
      r15[1] = r14;
      r13 = r5[24];
      r15[2] = r13;
      r11 = r5[26];
      r15[3] = r11;
      r1 = r5[31];
      r15[4] = r1;
      r10 = r5[15];
      r15[5] = r10;
      r6 = r9.runOnJS;
      r15[6] = r6;
      r5 = r5[33];
      r15[7] = r5;
      r6 = H.scope(null);
      r6[0] = r3;
      r6[1] = r3;
      r6[2] = r3;
      r6[3] = r3;
      r6[4] = r3;
      r6[5] = r3;
      r6[6] = r3;
      r24 = r15;
      r16 = H.begin(r24);
      r15 = r24;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r15 = r16;
      r2 = r15 === r3;
      r15 = void 0;
      if (!(r2)) {
        r15 = r17;
      }
      r23 = void 0;
      if (!(r2)) {
        r17 = r24;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r4 = r18 === r3;
        r23 = void 0;
        r2 = r4;
        if (!(r4)) {
          r23 = r17;
          r2 = r4;
        }
      }
      r6[0] = r23;
      r22 = void 0;
      if (!(r2)) {
        r17 = r24;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r4 = r18 === r3;
        r22 = void 0;
        r2 = r4;
        if (!(r4)) {
          r22 = r17;
          r2 = r4;
        }
      }
      r6[1] = r22;
      r21 = void 0;
      if (!(r2)) {
        r17 = r24;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r4 = r18 === r3;
        r21 = void 0;
        r2 = r4;
        if (!(r4)) {
          r21 = r17;
          r2 = r4;
        }
      }
      r6[2] = r21;
      r20 = void 0;
      if (!(r2)) {
        r17 = r24;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r4 = r18 === r3;
        r20 = void 0;
        r2 = r4;
        if (!(r4)) {
          r20 = r17;
          r2 = r4;
        }
      }
      r6[3] = r20;
      r19 = void 0;
      if (!(r2)) {
        r17 = r24;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r18 = r16;
        r4 = r18 === r3;
        r19 = void 0;
        r2 = r4;
        if (!(r4)) {
          r19 = r17;
          r2 = r4;
        }
      }
      r6[4] = r19;
      r18 = void 0;
      if (!(r2)) {
        r17 = r24;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r25 = r16;
        r4 = r25 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r17;
          r2 = r4;
        }
      }
      r6[5] = r18;
      r17 = void 0;
      if (!(r2)) {
        step = H.next(r16); if (step) { r24 = step.value; } else { r16 = r24 = void 0; };
        r25 = r16;
        r4 = r25 === r3;
        r17 = void 0;
        r2 = r4;
        if (!(r4)) {
          r17 = r24;
          r2 = r4;
        }
      }
      r6[6] = r17;
      if (!(r2)) {
        H.close(r16, false);
      }
      r6 = make37744(r6);
      r16 = [];
      r16[0] = r23;
      r16[1] = r22;
      r16[2] = r21;
      r16[3] = r20;
      r16[4] = r19;
      r16[5] = r18;
      r16[6] = r17;
      r6.__closure = r16;
      r0 = 9950353606309.0;
      r6.__workletHash = r0;
      r6.__initData = r15;
      r7 = Reflect.apply(r7, r8, [r6]);
      r6 = r7.onEnd;
      r15 = r12[17];
      r8 = [];
      r8[0] = r15;
      r8[1] = r14;
      r14 = r9.withDecay;
      r8[2] = r14;
      r8[3] = r13;
      r12 = r12[16];
      r8[4] = r12;
      r8[5] = r11;
      r8[6] = r1;
      r8[7] = r10;
      r9 = r9.runOnJS;
      r8[8] = r9;
      r8[9] = r5;
      r5 = H.scope(null);
      r5[0] = r3;
      r5[1] = r3;
      r5[2] = r3;
      r5[3] = r3;
      r5[4] = r3;
      r5[5] = r3;
      r5[6] = r3;
      r5[7] = r3;
      r5[8] = r3;
      r19 = r8;
      r9 = H.begin(r19);
      r8 = r19;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r3;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r18 = void 0;
      if (!(r1)) {
        r10 = r19;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r2 = r11 === r3;
        r18 = void 0;
        r1 = r2;
        if (!(r2)) {
          r18 = r10;
          r1 = r2;
        }
      }
      r5[0] = r18;
      r17 = void 0;
      if (!(r1)) {
        r10 = r19;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r2 = r11 === r3;
        r17 = void 0;
        r1 = r2;
        if (!(r2)) {
          r17 = r10;
          r1 = r2;
        }
      }
      r5[1] = r17;
      r16 = void 0;
      if (!(r1)) {
        r10 = r19;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r2 = r11 === r3;
        r16 = void 0;
        r1 = r2;
        if (!(r2)) {
          r16 = r10;
          r1 = r2;
        }
      }
      r5[2] = r16;
      r15 = void 0;
      if (!(r1)) {
        r10 = r19;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r2 = r11 === r3;
        r15 = void 0;
        r1 = r2;
        if (!(r2)) {
          r15 = r10;
          r1 = r2;
        }
      }
      r5[3] = r15;
      r14 = void 0;
      if (!(r1)) {
        r10 = r19;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r2 = r11 === r3;
        r14 = void 0;
        r1 = r2;
        if (!(r2)) {
          r14 = r10;
          r1 = r2;
        }
      }
      r5[4] = r14;
      r13 = void 0;
      if (!(r1)) {
        r10 = r19;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r2 = r11 === r3;
        r13 = void 0;
        r1 = r2;
        if (!(r2)) {
          r13 = r10;
          r1 = r2;
        }
      }
      r5[5] = r13;
      r12 = void 0;
      if (!(r1)) {
        r10 = r19;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r2 = r11 === r3;
        r12 = void 0;
        r1 = r2;
        if (!(r2)) {
          r12 = r10;
          r1 = r2;
        }
      }
      r5[6] = r12;
      r11 = void 0;
      if (!(r1)) {
        r10 = r19;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r20 = r9;
        r2 = r20 === r3;
        r11 = void 0;
        r1 = r2;
        if (!(r2)) {
          r11 = r10;
          r1 = r2;
        }
      }
      r5[7] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r19 = step.value; } else { r9 = r19 = void 0; };
        r20 = r9;
        r2 = r20 === r3;
        r10 = void 0;
        r1 = r2;
        if (!(r2)) {
          r10 = r19;
          r1 = r2;
        }
      }
      r5[8] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r5 = make37745(r5);
      r9 = [];
      r9[0] = r18;
      r9[1] = r17;
      r9[2] = r16;
      r9[3] = r15;
      r9[4] = r14;
      r9[5] = r13;
      r9[6] = r12;
      r9[7] = r11;
      r9[8] = r10;
      r5.__closure = r9;
      r0 = 11580916588882.0;
      r5.__workletHash = r0;
      r5.__initData = r8;
      r5 = Reflect.apply(r6, r7, [r5]);
      return r5;
    }, env);
  }

  // F28271 · renderRow
  function make28271(env) {
    return H.capture(function renderRow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r17 = env;
      r9 = H.scope(env);
      r3 = arg2;
      r9[0] = r3;
      r5 = r17[5];
      r1 = null;
      r2 = r5 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5[r3];
      }
      r7 = arg1;
      if (!(r4)) {
        r6 = {summary: null};
        r5 = r7.summary;
        r6.summary = r5;
      } else {
        r5 = {summary: null, desc: null};
        r8 = r7.summary;
        r5.summary = r8;
        r5.desc = r4;
        r6 = r5;
      }
      r11 = "";
      r14 = r11;
      if (r4) {
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[12];
        r4 = Reflect.apply(r5, r0, [r4]);
        r5 = r4.learnReason;
        r4 = r17[8];
        r14 = Reflect.apply(r5, r0, [r6, r4]);
      }
      r4 = r17[34];
      r15 = env.p;
      r10 = r15[8];
      r6 = r10.jsxs;
      r5 = r15[3];
      r5 = r5.View;
      r8 = void 0;
      if (!(!(r3 === r4))) {
        r4 = {backgroundColor: null};
        r12 = r17[7];
        r12 = r12.searchHit;
        r4.backgroundColor = r12;
        r8 = r4;
      }
      r4 = {style: null, onLayout: null, children: null};
      r4.style = r8;
      r2 = r17[22];
      r8 = void 0;
      if (!(r2)) {
        r8 = make34736(r9);
      }
      r4.onLayout = r8;
      r12 = r10.jsx;
      r8 = r15[7];
      r9 = r8.default;
      r8 = {api: null, sessionId: null, step: null, address: null};
      r13 = r17[0];
      r8.api = r13;
      r13 = r17[1];
      r8.sessionId = r13;
      r8.step = r7;
      r13 = r17[2];
      r8.address = r13;
      r9 = Reflect.apply(r12, r0, [r9, r8]);
      r8 = [];
      r8[0] = r9;
      r9 = null;
      if (r14) {
        r13 = r10.jsx;
        r10 = r15[6];
        r12 = r10.default;
        r10 = {style: null, children: null};
        r15 = r15[19];
        r16 = r15.reason;
        r15 = [];
        r15[0] = r16;
        r16 = {color: null};
        r17 = r17[7];
        r17 = r17.textMuted;
        r16.color = r17;
        r15[1] = r16;
        r10.style = r15;
        r10.children = r14;
        r9 = Reflect.apply(r13, r0, [r12, r10]);
      }
      r8[1] = r9;
      r4.children = r8;
      r8 = r7.callId;
      r10 = r7.kind;
      if (!(r8)) {
        r12 = r7.seq;
        if (!(!(r12 == r1))) {
          r12 = r3;
        }
        r9 = r7.index;
        if (!(!(r9 == r1))) {
          r9 = r3;
        }
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r8 = r3.concat;
        r3 = "-";
        r23 = r11;
        r22 = r10;
        r21 = r3;
        r20 = r12;
        r19 = r3;
        r18 = r9;
        r3 = Reflect.apply(r8, r23, [r22, r21, r20, r19, r18]);
      } else {
        r9 = r7.callId;
        r7 = globalThis;
        r7 = H.globalValue("HermesInternal");
        r8 = r7.concat;
        r7 = "-";
        r3 = Reflect.apply(r8, r11, [r10, r7, r9]);
      }
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F28272
  function make28272(env) {
    return H.capture(function fn28272(arg1, arg2) {
      const value = env[40];
      const value2 = env[14];
      const value3 = env[39];
      const value4 = value3 + arg2;
      const value5 = value2[value4];
      const value6 = value3 + arg2;
      return value(value5, value6);
    }, env);
  }

  // F28273
  function make28273(env) {
    return H.capture(function fn28273(arg1, arg2) {
      const value = env[40];
      return value(arg1, arg2);
    }, env);
  }

  // F34729
  function make34729(env) {
    return H.capture(function fn34729(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_learnAdvance = value4.learnAdvance;
      const value5 = env[10];
      return get_learnAdvance(arg1, value5);
    }, env);
  }

  // F34730
  function make34730(env) {
    return H.capture(function fn34730(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[9];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.estimateStepRowHeight;
      r2 = globalThis;
      r5 = H.globalValue("Boolean");
      r2 = env;
      r6 = r2[5];
      r2 = r6;
      if (r2) {
        r3 = arg2;
        r3 = r6[r3];
        r2 = r3 !== r0;
      }
      r3 = arg1;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F34731
  function make34731(env) {
    return H.capture(function fn34731(arg1) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r0 = arg1;
            r1 = r0.start;
            r3 = r2[0];
            if (!(r1 === r3)) { block = 32; continue; }
            r4 = r0.end;
            r1 = r2[1];
            if (r4 === r1) { block = 53; continue; }
          case 32:
            r1 = {start: null, end: null};
            r1.start = r3;
            r2 = r2[1];
            r1.end = r2;
            r0 = r1;
          case 53:
            return r0;
        }
      }
    }, env);
  }

  // F34732
  function make34732(env) {
    return H.capture(function fn34732(arg1) {
      var r0, r1, r2, r3, r4;
      r1 = arg1;
      r3 = r1.start;
      r0 = env;
      r4 = r0[0];
      r2 = r4.start;
      r0 = r4;
      if (!(!(r3 === r2))) {
        r3 = r1.end;
        r2 = r4.end;
        r0 = r4;
        if (!(!(r3 === r2))) {
          r0 = r1;
        }
      }
      return r0;
    }, env);
  }

  // F34733 · TurnStepsPanelTsx1
  function make34733(env) {
    return H.capture(function TurnStepsPanelTsx1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[0];
      r0 = "off";
      if (r2) {
        r2 = r1[1];
        r5 = r2.value;
        r1 = r1[2];
        r4 = r1.value;
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r3 = r1.concat;
        r2 = ":";
        r1 = "";
        r0 = Reflect.apply(r3, r1, [r5, r2, r4]);
      }
      return r0;
    }, env);
  }

  // F34734 · TurnStepsPanelTsx2
  function make34734(env) {
    return H.capture(function TurnStepsPanelTsx2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[0];
            if (r2) { block = 14; continue; }
            r1 = void 0;
            return r1;
          case 14:
            r2 = r3[1];
            r4 = r2.value;
            r4 = r4.length;
            r0 = 1;
            if (r4 <= r0) { block = 190; continue; }
            r4 = r3[2];
            r5 = r4.value;
            r4 = r3[3];
            r5 = r5 + r4;
            r4 = r3[4];
            r12 = r5 + r4;
            r7 = r3[5];
            r13 = r2.value;
            r11 = r3[6];
            r2 = r3[7];
            r10 = r2.value;
            r9 = r3[8];
            r1 = void 0;
            r14 = void 0;
            r2 = Reflect.apply(r7, r14, [r13, r12, r11, r10, r9]);
            r6 = r2.start;
            r5 = r3[9];
            r4 = r5.value;
            if (!(r6 === r4)) { block = 133; continue; }
            r6 = r2.end;
            r4 = r3[10];
            r4 = r4.value;
            if (r6 === r4) { block = 188; continue; }
          case 133:
            r4 = r2.start;
            r5.value = r4;
            r5 = r3[10];
            r4 = r2.end;
            r5.value = r4;
            r4 = r3[11];
            r3 = r3[12];
            r4 = Reflect.apply(r4, r1, [r3]);
            r3 = r2.start;
            r2 = r2.end;
            r2 = Reflect.apply(r4, r1, [r3, r2]);
          case 188:
            return r1;
          case 190:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F34735 · TurnStepsPanelTsx7
  function make34735(env) {
    return H.capture(function TurnStepsPanelTsx7() {
      const value = {transform: null};
      const value2 = {translateY: null};
      const value3 = env[0];
      const get_value = value3.value;
      value2.translateY = get_value;
      const value4 = [];
      value4[0] = value2;
      value.transform = value4;
      return value;
    }, env);
  }

  // F34736
  function make34736(env) {
    return H.capture(function fn34736(arg1) {
      const get_p = env.p;
      const value = get_p[35];
      const get_current = value.current;
      const value2 = env[0];
      const value3 = {y: null, height: null};
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_y = get_layout.y;
      value3.y = get_y;
      const get_nativeEvent2 = arg1.nativeEvent;
      const get_layout2 = get_nativeEvent2.layout;
      const get_height = get_layout2.height;
      value3.height = get_height;
      get_current[value2] = value3;
      const value4 = get_p[38];
      value4(value2);
      return void 0;
    }, env);
  }

  // F37743 · TurnStepsPanelTsx3
  function make37743(env) {
    return H.capture(function TurnStepsPanelTsx3() {
      const value = env[0];
      const value2 = env[1];
      value(value2);
      return void 0;
    }, env);
  }

  // F37744 · TurnStepsPanelTsx4
  function make37744(env) {
    return H.capture(function TurnStepsPanelTsx4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[0];
      r5 = r3.value;
      r4 = arg1;
      r4 = r4.changeY;
      r5 = r5 + r4;
      r4 = 0;
      if (!(r5 < r4)) {
        r6 = r2[1];
        r7 = r6.value;
        if (!(!(r5 > r7))) {
          r5 = r6.value;
        }
        r4 = r5;
      }
      r3.value = r4;
      r4 = r2[2];
      r5 = r3.value;
      r0 = 1;
      r1 = r5 <= r0;
      r4.value = r1;
      r5 = r2[3];
      if (r5) {
        r4 = r4.value;
        if (!(r4)) {
          r4 = r2[1];
          r4 = r4.value;
          r3 = r3.value;
          r3 = r4 - r3;
          r4 = r2[4];
          r0 = 1.5;
          r0 = r4 * r0;
          if (!(!(r3 <= r0))) {
            r3 = r2[5];
            r2 = r2[6];
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r2]);
            r2 = Reflect.apply(r2, r1, []);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F37745 · TurnStepsPanelTsx6
  function make37745(env) {
    return H.capture(function TurnStepsPanelTsx6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r4 = env;
      r5 = r4[0];
      r7 = r4[1];
      r6 = {velocity: null, clamp: null};
      r8 = arg1;
      r8 = r8.velocityY;
      r6.velocity = r8;
      r9 = r4[2];
      r10 = r9.value;
      r8 = [0];
      r8[1] = r10;
      r6.clamp = r8;
      r10 = r4[3];
      r8 = [];
      r8[0] = r10;
      r10 = r4[4];
      r8[1] = r10;
      r8[2] = r5;
      r10 = r4[5];
      r8[3] = r10;
      r8[4] = r9;
      r9 = r4[6];
      r8[5] = r9;
      r9 = r4[7];
      r8[6] = r9;
      r4 = r4[8];
      r8[7] = r4;
      r4 = H.scope(null);
      r2 = void 0;
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r17 = r8;
      r9 = H.begin(r17);
      r8 = r17;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r16 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r10;
          r1 = r3;
        }
      }
      r4[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r10;
          r1 = r3;
        }
      }
      r4[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r10;
          r1 = r3;
        }
      }
      r4[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r10;
          r1 = r3;
        }
      }
      r4[3] = r13;
      r12 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r10;
          r1 = r3;
        }
      }
      r4[4] = r12;
      r11 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r18 = r9;
        r3 = r18 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r4[5] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
        r18 = r9;
        r3 = r18 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r17;
          r1 = r3;
        }
      }
      r4[6] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r4 = make39115(r4);
      r9 = [];
      r9[0] = r16;
      r9[1] = r15;
      r9[2] = r14;
      r9[3] = r13;
      r9[4] = r12;
      r9[5] = r11;
      r9[6] = r10;
      r4.__closure = r9;
      r0 = 10422374844017.0;
      r4.__workletHash = r0;
      r4.__initData = r8;
      r4 = Reflect.apply(r7, r2, [r6, r4]);
      r5.value = r4;
      return r2;
    }, env);
  }

  // F39115 · TurnStepsPanelTsx5
  function make39115(env) {
    return H.capture(function TurnStepsPanelTsx5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (r2) {
        r2 = env;
        r4 = r2[0];
        r3 = r2[1];
        r5 = r3.value;
        r0 = 1;
        r1 = r5 <= r0;
        r4.value = r1;
        r5 = r2[2];
        if (r5) {
          r4 = r4.value;
          if (!(r4)) {
            r4 = r2[3];
            r4 = r4.value;
            r3 = r3.value;
            r3 = r4 - r3;
            r4 = r2[4];
            r0 = 1.5;
            r0 = r4 * r0;
            if (!(!(r3 <= r0))) {
              r3 = r2[5];
              r2 = r2[6];
              r1 = void 0;
              r2 = Reflect.apply(r3, r1, [r2]);
              r2 = Reflect.apply(r2, r1, []);
            }
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2659(void 0);
};
