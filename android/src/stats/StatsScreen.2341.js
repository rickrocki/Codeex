// Metro 2341 · StatsScreen
module.exports = function(H) {
  // F2342
  function make2342(env) {
    return H.capture(function module2341(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[14] = make16303(scope);
      scope[15] = make16304(scope);
      scope[22] = make16306(scope);
      scope[23] = make16307(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16305(scope);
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
      const value9 = dependencies[2];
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
      const get_default6 = value11.default;
      const get_createAnimatedComponent = get_default6.createAnimatedComponent;
      const get_default7 = value17.default;
      const value19 = Reflect.apply(get_createAnimatedComponent, get_default6, [get_default7]);
      scope[9] = value19;
      const value20 = [];
      const value21 = {key: "today", labelKey: "stats.range.today"};
      value20[0] = value21;
      const value22 = {key: "yesterday", labelKey: "stats.range.yesterday"};
      value20[1] = value22;
      const value23 = {key: "3d", labelKey: "stats.range.3d"};
      value20[2] = value23;
      const value24 = {key: "7d", labelKey: "stats.range.7d"};
      value20[3] = value24;
      const value25 = {key: "30d", labelKey: "stats.range.30d"};
      value20[4] = value25;
      const value26 = {key: "all", labelKey: "stats.range.all"};
      value20[5] = value26;
      scope[10] = value20;
      const get_map = value20.map;
      const value27 = make16308(void 0);
      const value28 = Reflect.apply(get_map, value20, [value27]);
      scope[11] = value28;
      scope[12] = 3;
      const value29 = {code: "(function StatsScreenTsx1(){let[interpolateColor,progress,index,colors]=this.__closure;return{color:interpolateColor(progress.value,[index-1,index,index+1],[colors.textMuted,colors.background,colors.textMuted])};})"};
      scope[13] = value29;
      scope[16] = 20;
      scope[17] = 220;
      const get_map2 = value20.map;
      const value30 = make16309(void 0);
      const value31 = Reflect.apply(get_map2, value20, [value30]);
      scope[18] = value31;
      scope[19] = 600;
      const global_Map = H.globalValue("Map");
      const value32 = Reflect.construct(global_Map, []);
      const value33 = H.isObject(value32) ? value32 : void 0;
      scope[20] = value33;
      const value34 = {code: "(function StatsScreenTsx2(){let[interpolate,rangeProgress,RANGE_INDICES,rangeOffsets,rangeWidths]=this.__closure;return{transform:[{translateX:interpolate(rangeProgress.value,RANGE_INDICES,rangeOffsets)}],width:interpolate(rangeProgress.value,RANGE_INDICES,rangeWidths)};})"};
      scope[21] = value34;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value35 = {scrollContent: null, scrollContentFill: null, sessionsCard: null, sessionsTitle: null, sessionsCount: null, chartPair: null, chartHalf: null, loadMore: null, loadMoreText: null, sessionListContent: null, rangeRow: null, rangeTrack: null, rangeTrackContent: null, rangeThumb: null, rangeTab: null, rangeTabPressed: null, rangeLabel: null, sessionsHead: null, emptyHint: null, statusWrap: null};
      const value36 = {paddingTop: 2, paddingHorizontal: 14};
      value35.scrollContent = value36;
      const value37 = {flexGrow: 1};
      value35.scrollContentFill = value37;
      const value38 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, padding: 12, marginTop: 12};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value38.borderWidth = get_hairlineWidth;
      value35.sessionsCard = value38;
      const value39 = {fontSize: 14, fontWeight: "600"};
      value35.sessionsTitle = value39;
      const value40 = {fontSize: 11};
      value35.sessionsCount = value40;
      const value41 = {flexDirection: "row", alignItems: "stretch", columnGap: 10};
      value35.chartPair = value41;
      const value42 = {flex: 1, minWidth: 0};
      value35.chartHalf = value42;
      const value43 = {borderWidth: null, borderRadius: 9, paddingVertical: 9, alignItems: "center", marginTop: 10};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value43.borderWidth = get_hairlineWidth2;
      value35.loadMore = value43;
      const value44 = {fontSize: 12};
      value35.loadMoreText = value44;
      const value45 = {paddingBottom: 2};
      value35.sessionListContent = value45;
      const value46 = {alignItems: "center", paddingTop: 10, paddingBottom: 2};
      value35.rangeRow = value46;
      const value47 = {width: "100%", maxWidth: 360, padding: 3, borderRadius: 999, borderWidth: null};
      const get_StyleSheet4 = imported5.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value47.borderWidth = get_hairlineWidth3;
      value35.rangeTrack = value47;
      const value48 = {flexGrow: 1};
      value35.rangeTrackContent = value48;
      const value49 = {position: "absolute", top: 0, bottom: 0, left: 0, borderRadius: 999};
      value35.rangeThumb = value49;
      const value50 = {flexGrow: 1, flexShrink: 0, paddingVertical: 6, paddingHorizontal: 8, alignItems: "center", justifyContent: "center"};
      value35.rangeTab = value50;
      const value51 = {opacity: 0.7};
      value35.rangeTabPressed = value51;
      const value52 = {fontSize: 12, fontWeight: "600", lineHeight: 16, textAlign: "center"};
      value35.rangeLabel = value52;
      const value53 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between"};
      value35.sessionsHead = value53;
      const value54 = {fontSize: 11, lineHeight: 15, paddingVertical: 10};
      value35.emptyHint = value54;
      const value55 = {flex: 1, minHeight: 240};
      value35.statusWrap = value55;
      const value56 = Reflect.apply(get_create, get_StyleSheet, [value35]);
      scope[24] = value56;
      return void 0;
    }, env);
  }

  // F16303 · RangeTab
  function make16303(env) {
    return H.capture(function RangeTab(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r4 = H.scope(null);
            r5 = arg1;
            r7 = r14[0];
            r6 = r14[1];
            r6 = r6[9];
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = r6.c;
            r0 = 16;
            r6 = Reflect.apply(r6, r2, [r0]);
            r12 = r5.label;
            r13 = r5.index;
            r4[0] = r13;
            r15 = r5.active;
            r16 = r5.progress;
            r7 = r5.colors;
            r11 = r5.a11yLabel;
            r10 = r5.onPress;
            r5 = r5.onMeasure;
            r4[1] = r5;
            r17 = r14[5];
            r8 = r17.useAnimatedStyle;
            r18 = r14[13];
            r9 = [];
            r9[0] = r18;
            r17 = r17.interpolateColor;
            r9[1] = r17;
            r9[2] = r16;
            r9[3] = r13;
            r9[4] = r7;
            r7 = H.scope(null);
            r7[0] = r2;
            r7[1] = r2;
            r7[2] = r2;
            r7[3] = r2;
            r21 = r9;
            r16 = H.begin(r21);
            r9 = r21;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r9 = r16;
            r1 = r9 === r2;
            r9 = void 0;
            if (r1) { block = 190; continue; }
            r9 = r17;
          case 190:
            r20 = void 0;
            if (r1) { block = 223; continue; }
            r17 = r21;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r3 = r18 === r2;
            r20 = void 0;
            r1 = r3;
            if (r3) { block = 223; continue; }
            r20 = r17;
            r1 = r3;
          case 223:
            r7[0] = r20;
            r19 = void 0;
            if (r1) { block = 260; continue; }
            r17 = r21;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r3 = r18 === r2;
            r19 = void 0;
            r1 = r3;
            if (r3) { block = 260; continue; }
            r19 = r17;
            r1 = r3;
          case 260:
            r7[1] = r19;
            r18 = void 0;
            if (r1) { block = 297; continue; }
            r17 = r21;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r22 = r16;
            r3 = r22 === r2;
            r18 = void 0;
            r1 = r3;
            if (r3) { block = 297; continue; }
            r18 = r17;
            r1 = r3;
          case 297:
            r7[2] = r18;
            r17 = void 0;
            if (r1) { block = 331; continue; }
            step = H.next(r16); if (step) { r21 = step.value; } else { r16 = r21 = void 0; };
            r22 = r16;
            r3 = r22 === r2;
            r17 = void 0;
            r1 = r3;
            if (r3) { block = 331; continue; }
            r17 = r21;
            r1 = r3;
          case 331:
            r7[3] = r17;
            if (r1) { block = 341; continue; }
            H.close(r16, false);
          case 341:
            r7 = make33917(r7);
            r16 = [];
            r16[0] = r20;
            r16[1] = r19;
            r16[2] = r18;
            r16[3] = r17;
            r7.__closure = r16;
            r0 = 16118816453722.0;
            r7.__workletHash = r0;
            r7.__initData = r9;
            r7 = Reflect.apply(r8, r2, [r7]);
            r8 = r6[0];
            if (!(r8 === r15)) { block = 413; continue; }
            r9 = r6[1];
            block = 439; continue;
          case 413:
            r8 = {selected: null};
            r8.selected = r15;
            r0 = 0;
            r6[r0] = r15;
            r0 = 1;
            r6[r0] = r8;
            r9 = r8;
          case 439:
            r8 = r6[2];
            if (!(r8 === r13)) { block = 461; continue; }
            r8 = r6[3];
            if (!(r8 === r5)) { block = 461; continue; }
            r8 = r6[4];
            block = 490; continue;
          case 461:
            r4 = make26809(r4);
            r0 = 2;
            r6[r0] = r13;
            r0 = 3;
            r6[r0] = r5;
            r0 = 4;
            r6[r0] = r4;
            r8 = r4;
          case 490:
            r4 = r6[5];
            if (!(r4 === r7)) { block = 504; continue; }
            r5 = r6[6];
            block = 543; continue;
          case 504:
            r4 = r14[24];
            r13 = r4.rangeLabel;
            r4 = [];
            r4[0] = r13;
            r4[1] = r7;
            r0 = 5;
            r6[r0] = r7;
            r0 = 6;
            r6[r0] = r4;
            r5 = r4;
          case 543:
            r4 = r6[7];
            if (!(r4 === r12)) { block = 565; continue; }
            r4 = r6[8];
            if (!(r4 === r5)) { block = 565; continue; }
            r7 = r6[9];
            block = 626; continue;
          case 565:
            r4 = r14[8];
            r15 = r4.jsx;
            r13 = r14[9];
            r4 = {style: null, numberOfLines: 1, children: null};
            r4.style = r5;
            r4.children = r12;
            r4 = Reflect.apply(r15, r2, [r13, r4]);
            r0 = 7;
            r6[r0] = r12;
            r0 = 8;
            r6[r0] = r5;
            r0 = 9;
            r6[r0] = r4;
            r7 = r4;
          case 626:
            r4 = r6[10];
            if (!(r4 === r11)) { block = 672; continue; }
            r4 = r6[11];
            if (!(r4 === r10)) { block = 672; continue; }
            r4 = r6[12];
            if (!(r4 === r9)) { block = 672; continue; }
            r4 = r6[13];
            if (!(r4 === r8)) { block = 672; continue; }
            r4 = r6[14];
            if (!(r4 === r7)) { block = 672; continue; }
            r4 = r6[15];
            block = 779; continue;
          case 672:
            r5 = r14[8];
            r13 = r5.jsx;
            r5 = r14[4];
            r12 = r5.Pressable;
            r5 = {accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, onLayout: null, onPress: null, style: null, children: null};
            r5.accessibilityState = r9;
            r5.accessibilityLabel = r11;
            r5.onLayout = r8;
            r5.onPress = r10;
            r14 = r14[15];
            r5.style = r14;
            r5.children = r7;
            r5 = Reflect.apply(r13, r2, [r12, r5]);
            r0 = 10;
            r6[r0] = r11;
            r0 = 11;
            r6[r0] = r10;
            r0 = 12;
            r6[r0] = r9;
            r0 = 13;
            r6[r0] = r8;
            r0 = 14;
            r6[r0] = r7;
            r0 = 15;
            r6[r0] = r5;
            r4 = r5;
          case 779:
            return r4;
        }
      }
    }, env);
  }

  // F16304 · _temp
  function make16304(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r3 = r0.pressed;
      r0 = env;
      r2 = r0[24];
      r1 = r2.rangeTab;
      r0 = [];
      r0[0] = r1;
      r1 = null;
      if (r3) {
        r1 = r2.rangeTabPressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F16305 · StatsScreen
  function make16305(env) {
    return H.capture(function StatsScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, step;
      r28 = env;
      r44 = H.scope(env);
      r8 = arg1;
      r17 = r8.sources;
      r44[0] = r17;
      r14 = r8.onBack;
      r2 = void 0;
      r44[1] = r2;
      r44[2] = r2;
      r44[3] = r2;
      r44[4] = r2;
      r44[5] = r2;
      r44[6] = r2;
      r44[7] = r2;
      r44[8] = r2;
      r44[9] = r2;
      r44[10] = r2;
      r44[11] = r2;
      r44[12] = r2;
      r44[13] = r2;
      r44[14] = r2;
      r44[15] = r2;
      r44[16] = r2;
      r44[17] = r2;
      r44[18] = r2;
      r44[19] = r2;
      r44[20] = r2;
      r44[21] = r2;
      r44[22] = r2;
      r44[23] = r2;
      r44[24] = r2;
      r44[25] = r2;
      r44[26] = r2;
      r24 = r28[0];
      r22 = r28[1];
      r8 = r22[11];
      r8 = Reflect.apply(r24, r2, [r8]);
      r8 = r8.useTheme;
      r8 = Reflect.apply(r8, r2, []);
      r54 = r8.colors;
      r44[1] = r54;
      r8 = r22[12];
      r8 = Reflect.apply(r24, r2, [r8]);
      r8 = r8.useT;
      r42 = Reflect.apply(r8, r2, []);
      r44[2] = r42;
      r8 = r22[13];
      r8 = Reflect.apply(r24, r2, [r8]);
      r8 = r8.useSafeAreaInsets;
      r25 = Reflect.apply(r8, r2, []);
      r8 = r22[14];
      r8 = Reflect.apply(r24, r2, [r8]);
      r9 = r8.useEdgeBackGesture;
      r8 = r22[14];
      r8 = Reflect.apply(r24, r2, [r8]);
      r8 = r8.EDGE_BACK_SLIDE;
      r11 = Reflect.apply(r9, r2, [r14, r8]);
      r8 = r22[15];
      r8 = Reflect.apply(r24, r2, [r8]);
      r8 = r8.useWindowSize;
      r8 = Reflect.apply(r8, r2, []);
      r23 = r8.width;
      r9 = r28[3];
      r8 = r9.useState;
      r10 = "today";
      r12 = Reflect.apply(r8, r2, [r10]);
      r15 = r12;
      r8 = H.begin(r15);
      r12 = r15;
      step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
      r13 = r8;
      r3 = r13 === r2;
      r13 = void 0;
      if (!(r3)) {
        r13 = r12;
      }
      r44[3] = r13;
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
        r16 = r8;
        r5 = r16 === r2;
        r12 = void 0;
        r3 = r5;
        if (!(r5)) {
          r12 = r15;
          r3 = r5;
        }
      }
      r44[4] = r12;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r9.useState;
      r7 = false;
      r12 = Reflect.apply(r8, r2, [r7]);
      r15 = r12;
      r8 = H.begin(r15);
      r12 = r15;
      step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
      r16 = r8;
      r3 = r16 === r2;
      r45 = void 0;
      if (!(r3)) {
        r45 = r12;
      }
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
        r16 = r8;
        r5 = r16 === r2;
        r12 = void 0;
        r3 = r5;
        if (!(r5)) {
          r12 = r15;
          r3 = r5;
        }
      }
      r44[5] = r12;
      if (!(r3)) {
        H.close(r8, false);
      }
      r12 = r9.useState;
      r8 = make26810(r28);
      r12 = Reflect.apply(r12, r2, [r8]);
      r15 = r12;
      r8 = H.begin(r15);
      r12 = r15;
      step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
      r16 = r8;
      r3 = r16 === r2;
      r40 = void 0;
      if (!(r3)) {
        r40 = r12;
      }
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
        r16 = r8;
        r5 = r16 === r2;
        r12 = void 0;
        r3 = r5;
        if (!(r5)) {
          r12 = r15;
          r3 = r5;
        }
      }
      r44[6] = r12;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r9.useState;
      r12 = Reflect.apply(r8, r2, [r7]);
      r15 = r12;
      r8 = H.begin(r15);
      r12 = r15;
      step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
      r16 = r8;
      r3 = r16 === r2;
      r29 = void 0;
      if (!(r3)) {
        r29 = r12;
      }
      r44[7] = r29;
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
        r16 = r8;
        r5 = r16 === r2;
        r12 = void 0;
        r3 = r5;
        if (!(r5)) {
          r12 = r15;
          r3 = r5;
        }
      }
      r44[8] = r12;
      if (!(r3)) {
        H.close(r8, false);
      }
      r12 = r9.useState;
      r8 = make26811(r28);
      r12 = Reflect.apply(r12, r2, [r8]);
      r15 = r12;
      r8 = H.begin(r15);
      r12 = r15;
      step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
      r16 = r8;
      r3 = r16 === r2;
      r18 = void 0;
      if (!(r3)) {
        r18 = r12;
      }
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
        r16 = r8;
        r5 = r16 === r2;
        r12 = void 0;
        r3 = r5;
        if (!(r5)) {
          r12 = r15;
          r3 = r5;
        }
      }
      r44[9] = r12;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r9.useRef;
      r0 = 0;
      r8 = Reflect.apply(r8, r2, [r0]);
      r44[10] = r8;
      r8 = r9.useRef;
      r3 = true;
      r8 = Reflect.apply(r8, r2, [r3]);
      r44[11] = r8;
      r8 = r9.useRef;
      r8 = Reflect.apply(r8, r2, [r10]);
      r44[12] = r8;
      r10 = r9.useState;
      r8 = [];
      r10 = Reflect.apply(r10, r2, [r8]);
      r12 = r10;
      r8 = H.begin(r12);
      r10 = r12;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r15 = r8;
      r3 = r15 === r2;
      r15 = void 0;
      if (!(r3)) {
        r15 = r10;
      }
      r44[13] = r15;
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
        r16 = r8;
        r5 = r16 === r2;
        r10 = void 0;
        r3 = r5;
        if (!(r5)) {
          r10 = r12;
          r3 = r5;
        }
      }
      r44[14] = r10;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r9.useRef;
      r5 = null;
      r46 = Reflect.apply(r8, r2, [r5]);
      r44[15] = r46;
      r12 = r9.useCallback;
      r10 = [];
      r8 = make26812(r44);
      r8 = Reflect.apply(r12, r2, [r8, r10]);
      r44[16] = r8;
      r8 = r22[16];
      r8 = Reflect.apply(r24, r2, [r8]);
      r8 = r8.useReduceMotionPreference;
      r10 = Reflect.apply(r8, r2, []);
      r44[17] = r10;
      r8 = globalThis;
      r16 = H.globalValue("Math");
      r12 = r16.max;
      r47 = r28[10];
      r19 = r47.findIndex;
      r8 = make26813(r44);
      r8 = Reflect.apply(r19, r47, [r8]);
      r8 = Reflect.apply(r12, r16, [r0, r8]);
      r44[18] = r8;
      r34 = r28[5];
      r12 = r34.useSharedValue;
      r20 = Reflect.apply(r12, r2, [r8]);
      r44[19] = r20;
      r16 = r9.useEffect;
      r12 = [];
      r12[0] = r8;
      r12[1] = r10;
      r12[2] = r20;
      r10 = make26814(r44);
      r10 = Reflect.apply(r16, r2, [r10, r12]);
      r12 = r47.map;
      r10 = make26815(r44);
      r19 = Reflect.apply(r12, r47, [r10]);
      r12 = r47.map;
      r10 = make26816(r44);
      r10 = Reflect.apply(r12, r47, [r10]);
      r16 = r15.filter;
      r12 = make26817(r2);
      r12 = Reflect.apply(r16, r15, [r12]);
      r16 = r12.length;
      r12 = r47.length;
      r3 = r16 === r12;
      r44[20] = r3;
      r12 = r34.useAnimatedStyle;
      r21 = r28[21];
      r16 = [];
      r16[0] = r21;
      r21 = r34.interpolate;
      r16[1] = r21;
      r16[2] = r20;
      r20 = r28[11];
      r16[3] = r20;
      r16[4] = r19;
      r16[5] = r10;
      r10 = H.scope(null);
      r10[0] = r2;
      r10[1] = r2;
      r10[2] = r2;
      r10[3] = r2;
      r10[4] = r2;
      r31 = r16;
      r19 = H.begin(r31);
      r16 = r31;
      step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
      r16 = r19;
      r4 = r16 === r2;
      r16 = void 0;
      if (!(r4)) {
        r16 = r20;
      }
      r30 = void 0;
      if (!(r4)) {
        r20 = r31;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r6 = r21 === r2;
        r30 = void 0;
        r4 = r6;
        if (!(r6)) {
          r30 = r20;
          r4 = r6;
        }
      }
      r10[0] = r30;
      r27 = void 0;
      if (!(r4)) {
        r20 = r31;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r6 = r21 === r2;
        r27 = void 0;
        r4 = r6;
        if (!(r6)) {
          r27 = r20;
          r4 = r6;
        }
      }
      r10[1] = r27;
      r26 = void 0;
      if (!(r4)) {
        r20 = r31;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r21 = r19;
        r6 = r21 === r2;
        r26 = void 0;
        r4 = r6;
        if (!(r6)) {
          r26 = r20;
          r4 = r6;
        }
      }
      r10[2] = r26;
      r21 = void 0;
      if (!(r4)) {
        r20 = r31;
        step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
        r32 = r19;
        r6 = r32 === r2;
        r21 = void 0;
        r4 = r6;
        if (!(r6)) {
          r21 = r20;
          r4 = r6;
        }
      }
      r10[3] = r21;
      r20 = void 0;
      if (!(r4)) {
        step = H.next(r19); if (step) { r31 = step.value; } else { r19 = r31 = void 0; };
        r32 = r19;
        r6 = r32 === r2;
        r20 = void 0;
        r4 = r6;
        if (!(r6)) {
          r20 = r31;
          r4 = r6;
        }
      }
      r10[4] = r20;
      if (!(r4)) {
        H.close(r19, false);
      }
      r10 = make33919(r10);
      r19 = [];
      r19[0] = r30;
      r19[1] = r27;
      r19[2] = r26;
      r19[3] = r21;
      r19[4] = r20;
      r10.__closure = r19;
      r1 = 2656688151944.0;
      r10.__workletHash = r1;
      r10.__initData = r16;
      r52 = Reflect.apply(r12, r2, [r10]);
      r10 = r9.useRef;
      r10 = Reflect.apply(r10, r2, [r7]);
      r44[21] = r10;
      r12 = r9.useEffect;
      r10 = [];
      r10[0] = r3;
      r10[1] = r15;
      r10[2] = r8;
      r8 = make26818(r44);
      r8 = Reflect.apply(r12, r2, [r8, r10]);
      r12 = r9.useEffect;
      r10 = [];
      r8 = make26819(r44);
      r8 = Reflect.apply(r12, r2, [r8, r10]);
      r12 = r9.useMemo;
      r10 = [];
      r10[0] = r17;
      r8 = make26820(r44);
      r32 = Reflect.apply(r12, r2, [r8, r10]);
      r10 = r17.map;
      r8 = make26821(r2);
      r12 = Reflect.apply(r10, r17, [r8]);
      r10 = r12.join;
      r8 = ",";
      r10 = Reflect.apply(r10, r12, [r8]);
      r8 = r22[18];
      r8 = Reflect.apply(r24, r2, [r8]);
      r8 = r8.useRetryFeedback;
      r8 = Reflect.apply(r8, r2, []);
      r8 = r8.run;
      r44[22] = r8;
      r16 = r9.useCallback;
      r12 = H.scope(r44);
      r12[0] = r2;
      r15 = r28[2];
      r19 = r15.default;
      r15 = make33922(r12);
      r15 = Reflect.apply(r19, r2, [r15]);
      r12[0] = r15;
      r15 = [];
      r15[0] = r17;
      r15[1] = r42;
      r12 = make33923(r12);
      r15 = Reflect.apply(r16, r2, [r12, r15]);
      r44[23] = r15;
      r17 = r9.useEffect;
      r16 = [];
      r16[0] = r10;
      r12 = make26822(r44);
      r12 = Reflect.apply(r17, r2, [r12, r16]);
      r16 = r9.useEffect;
      r12 = [];
      r12[0] = r13;
      r12[1] = r10;
      r10 = make26823(r44);
      r10 = Reflect.apply(r16, r2, [r10, r12]);
      r16 = r9.useCallback;
      r12 = [];
      r12[0] = r29;
      r12[1] = r13;
      r12[2] = r15;
      r10 = make26824(r44);
      r26 = Reflect.apply(r16, r2, [r10, r12]);
      r12 = r9.useCallback;
      r10 = [];
      r10[0] = r15;
      r10[1] = r13;
      r10[2] = r8;
      r8 = make26825(r44);
      r38 = Reflect.apply(r12, r2, [r8, r10]);
      r8 = r40.kind;
      r12 = "ready";
      r27 = null;
      if (!(!(r8 === r12))) {
        r27 = r40.overview;
      }
      r44[24] = r27;
      r10 = r40.kind;
      r8 = 0;
      if (!(!(r10 === r12))) {
        r8 = r40.failedDevices;
      }
      r44[25] = r8;
      if (!(r18)) {
        r12 = r40.kind;
        r10 = "loading";
        r18 = r12 === r10;
      }
      r31 = null;
      if (r27) {
        r10 = r27.retired;
        r7 = r10 == r5;
        r12 = void 0;
        if (!(r7)) {
          r12 = r10.sessions;
        }
        if (!(!(r12 == r5))) {
          r12 = 0;
        }
        r10 = {retiredSessions: null, retiredTokens: null, untrackedBilled: null};
        r10.retiredSessions = r12;
        r13 = r27.retired;
        r7 = r13 == r5;
        r12 = void 0;
        if (!(r7)) {
          r12 = r13.tokens;
        }
        if (!(!(r12 == r5))) {
          r12 = 0;
        }
        r10.retiredTokens = r12;
        r12 = r27.untrackedBilled;
        if (!(!(r12 == r5))) {
          r12 = 0;
        }
        r10.untrackedBilled = r12;
        r31 = r10;
      }
      r13 = r9.useMemo;
      r12 = [];
      r12[0] = r27;
      r10 = make26826(r44);
      r33 = Reflect.apply(r13, r2, [r10, r12]);
      r13 = r9.useMemo;
      r12 = [];
      r12[0] = r27;
      r12[1] = r42;
      r10 = make26827(r44);
      r37 = Reflect.apply(r13, r2, [r10, r12]);
      r10 = r22[21];
      r10 = Reflect.apply(r24, r2, [r10]);
      r10 = r10.kpiPerRow;
      r43 = Reflect.apply(r10, r2, [r23]);
      r10 = r9.useRef;
      r10 = Reflect.apply(r10, r2, [r0]);
      r44[26] = r10;
      r10 = r9.useEffect;
      r9 = [];
      r9[0] = r8;
      r9[1] = r42;
      r8 = make26828(r44);
      r8 = Reflect.apply(r10, r2, [r8, r9]);
      r19 = r28[8];
      r10 = r19.jsx;
      r8 = r22[23];
      r8 = Reflect.apply(r24, r2, [r8]);
      r9 = r8.GestureDetector;
      r8 = {gesture: null, children: null};
      r8.gesture = r11;
      r13 = r19.jsx;
      r11 = r28[6];
      r12 = r11.default;
      r11 = {title: null, onBack: null, children: null};
      r15 = "stats.title";
      r15 = Reflect.apply(r42, r2, [r15]);
      r11.title = r15;
      r11.onBack = r14;
      r16 = r19.jsxs;
      r39 = r28[4];
      r15 = r39.ScrollView;
      r20 = r28[24];
      r14 = r20.scrollContent;
      r17 = [];
      r17[0] = r14;
      r21 = null;
      if (!(r27)) {
        r21 = r20.scrollContentFill;
      }
      r14 = {contentContainerStyle: null, showsVerticalScrollIndicator: false, refreshControl: null, children: null};
      r17[1] = r21;
      r21 = {paddingBottom: null};
      r25 = r25.bottom;
      r0 = 20;
      r25 = r0 + r25;
      r21.paddingBottom = r25;
      r17[2] = r21;
      r14.contentContainerStyle = r17;
      r25 = r19.jsx;
      r21 = r39.RefreshControl;
      r17 = {refreshing: null, onRefresh: null, tintColor: null, colors: null};
      r17.refreshing = r29;
      r17.onRefresh = r26;
      r26 = r54.textSecondary;
      r17.tintColor = r26;
      r29 = r54.textSecondary;
      r26 = [];
      r26[0] = r29;
      r17.colors = r26;
      r17 = Reflect.apply(r25, r2, [r21, r17]);
      r14.refreshControl = r17;
      r25 = r19.jsx;
      r21 = r39.View;
      r17 = {style: null, children: null};
      r26 = r20.rangeRow;
      r17.style = r26;
      r30 = r19.jsx;
      r29 = r39.View;
      r26 = {style: null, children: null};
      r36 = r20.rangeTrack;
      r35 = [];
      r35[0] = r36;
      r36 = {borderColor: null};
      r41 = r54.border;
      r36.borderColor = r41;
      r35[1] = r36;
      r26.style = r35;
      r41 = r19.jsxs;
      r36 = r39.ScrollView;
      r35 = {ref: null, horizontal: true, showsHorizontalScrollIndicator: false, contentContainerStyle: null, children: null};
      r35.ref = r46;
      r46 = r20.rangeTrackContent;
      r35.contentContainerStyle = r46;
      r46 = null;
      if (r3) {
        r50 = r19.jsx;
        r48 = r34.default;
        r49 = r48.View;
        r48 = {style: null};
        r53 = r20.rangeThumb;
        r51 = [];
        r51[0] = r53;
        r53 = {backgroundColor: null};
        r54 = r54.accent;
        r53.backgroundColor = r54;
        r51[1] = r53;
        r51[2] = r52;
        r48.style = r51;
        r46 = Reflect.apply(r50, r2, [r49, r48]);
      }
      r0 = 6;
      r3 = r43 === r0;
      r43 = [];
      r43[0] = r46;
      r46 = r47.map;
      r44 = make26829(r44);
      r44 = Reflect.apply(r46, r47, [r44]);
      r43[1] = r44;
      r35.children = r43;
      r35 = Reflect.apply(r41, r2, [r36, r35]);
      r26.children = r35;
      r26 = Reflect.apply(r30, r2, [r29, r26]);
      r17.children = r26;
      r21 = Reflect.apply(r25, r2, [r21, r17]);
      r17 = [];
      r17[0] = r21;
      if (!(r18)) {
        r25 = r19.jsxs;
        if (!(r27)) {
          r21 = r39.View;
          r18 = {style: null, children: null};
          r26 = r20.statusWrap;
          r18.style = r26;
          r30 = r40.kind;
          r26 = "error";
          r29 = null;
          if (!(!(r30 === r26))) {
            r35 = r19.jsx;
            r26 = r22[27];
            r26 = Reflect.apply(r24, r2, [r26]);
            r30 = r26.FailureView;
            r26 = {size: "page", title: null, message: null, actions: null};
            r36 = "stats.error.title";
            r36 = Reflect.apply(r42, r2, [r36]);
            r26.title = r36;
            r36 = r40.message;
            r26.message = r36;
            r41 = {label: null, onPress: null};
            r36 = "common.retry";
            r36 = Reflect.apply(r42, r2, [r36]);
            r41.label = r36;
            r41.onPress = r38;
            r36 = [];
            r36[0] = r41;
            r26.actions = r36;
            r29 = Reflect.apply(r35, r2, [r30, r26]);
          }
          r26 = [];
          r26[0] = r29;
          r35 = r40.kind;
          r30 = "unavailable";
          r29 = null;
          if (!(!(r35 === r30))) {
            r36 = r19.jsx;
            r30 = r22[27];
            r30 = Reflect.apply(r24, r2, [r30]);
            r35 = r30.FailureView;
            r30 = {size: "page", tone: "info", title: null, message: null, actions: null};
            r41 = "stats.error.unavailable";
            r41 = Reflect.apply(r42, r2, [r41]);
            r30.title = r41;
            r40 = r40.reason;
            r30.message = r40;
            r40 = {label: null, onPress: null};
            r41 = "common.retry";
            r41 = Reflect.apply(r42, r2, [r41]);
            r40.label = r41;
            r40.onPress = r38;
            r38 = [];
            r38[0] = r40;
            r30.actions = r38;
            r29 = Reflect.apply(r36, r2, [r35, r30]);
          }
          r26[1] = r29;
          r18.children = r26;
          r18 = Reflect.apply(r25, r2, [r21, r18]);
        } else {
          r21 = r19.Fragment;
          r30 = r19.jsxs;
          r26 = r22[25];
          r26 = Reflect.apply(r24, r2, [r26]);
          r29 = r26.SpringMount;
          r26 = {fromY: 8, fade: false, exiting: null, children: null};
          r35 = r34.FadeOut;
          r34 = r35.duration;
          r0 = 140;
          r34 = Reflect.apply(r34, r35, [r0]);
          r26.exiting = r34;
          r36 = r19.jsx;
          r34 = r22[21];
          r34 = Reflect.apply(r24, r2, [r34]);
          r35 = r34.StatsKpiCard;
          r34 = {kpi: null, composition: null, compositionSessionTitle: null, compositionAt: null};
          r38 = r27.kpi;
          r34.kpi = r38;
          r38 = r27.composition;
          r34.composition = r38;
          r34.compositionSessionTitle = r37;
          r37 = r27.compositionAt;
          r34.compositionAt = r37;
          r35 = Reflect.apply(r36, r2, [r35, r34]);
          r34 = [];
          r34[0] = r35;
          r37 = r19.jsxs;
          r36 = r39.View;
          r38 = null;
          if (r3) {
            r38 = r20.chartPair;
          }
          r35 = {style: null, children: null};
          r35.style = r38;
          r41 = r19.jsx;
          r40 = r39.View;
          r42 = null;
          if (r3) {
            r42 = r20.chartHalf;
          }
          r38 = {style: null, children: null};
          r38.style = r42;
          r44 = r19.jsx;
          r42 = r22[26];
          r42 = Reflect.apply(r24, r2, [r42]);
          r43 = r42.StatsBarChart;
          r42 = {days: null, range: null, animate: null, fill: null};
          r46 = r27.days;
          r42.days = r46;
          r46 = r27.range;
          r42.range = r46;
          r7 = !r45;
          r42.animate = r7;
          r42.fill = r3;
          r42 = Reflect.apply(r44, r2, [r43, r42]);
          r38.children = r42;
          r40 = Reflect.apply(r41, r2, [r40, r38]);
          r38 = [];
          r38[0] = r40;
          r41 = r19.jsx;
          r40 = r39.View;
          r42 = null;
          if (r3) {
            r42 = r20.chartHalf;
          }
          r20 = {children: null};
          r39 = {style: null, children: null};
          r39.style = r42;
          r44 = r19.jsx;
          r42 = r22[26];
          r42 = Reflect.apply(r24, r2, [r42]);
          r43 = r42.StatsHeatmap;
          r42 = {cells: null};
          r45 = r27.heatmap;
          r42.cells = r45;
          r42 = Reflect.apply(r44, r2, [r43, r42]);
          r39.children = r42;
          r39 = Reflect.apply(r41, r2, [r40, r39]);
          r38[1] = r39;
          r35.children = r38;
          r35 = Reflect.apply(r37, r2, [r36, r35]);
          r34[1] = r35;
          r26.children = r34;
          r29 = Reflect.apply(r30, r2, [r29, r26]);
          r26 = [];
          r26[0] = r29;
          r34 = r19.jsx;
          r29 = r22[21];
          r29 = Reflect.apply(r24, r2, [r29]);
          r30 = r29.StatsModelCard;
          r29 = {models: null, vendors: null};
          r35 = r27.models;
          r29.models = r35;
          r35 = r27.vendors;
          r29.vendors = r35;
          r29 = Reflect.apply(r34, r2, [r30, r29]);
          r26[1] = r29;
          r30 = r19.jsx;
          r29 = r28[22];
          r28 = {range: null, sessions: null, deviceNames: null, outsideCards: null, totalBilled: null};
          r34 = r27.range;
          r28.range = r34;
          r28.sessions = r33;
          r28.deviceNames = r32;
          r28.outsideCards = r31;
          r31 = r27.kpi;
          r32 = r31.uncachedInputTokens;
          r31 = r27.kpi;
          r31 = r31.cacheReadTokens;
          r32 = r32 + r31;
          r31 = r27.kpi;
          r31 = r31.cacheWriteTokens;
          r32 = r32 + r31;
          r31 = r27.kpi;
          r31 = r31.outputTokens;
          r31 = r32 + r31;
          r28.totalBilled = r31;
          r27 = r27.range;
          r27 = Reflect.apply(r30, r2, [r29, r28, r27]);
          r26[2] = r27;
          r20.children = r26;
          r18 = Reflect.apply(r25, r2, [r21, r20]);
        }
      } else {
        r21 = r19.jsx;
        r19 = r22[24];
        r19 = Reflect.apply(r24, r2, [r19]);
        r20 = r19.StatsPageSkeleton;
        r19 = {perRow: null, wideCharts: null};
        r22 = r22[21];
        r22 = Reflect.apply(r24, r2, [r22]);
        r22 = r22.kpiPerRow;
        r22 = Reflect.apply(r22, r2, [r23]);
        r19.perRow = r22;
        r19.wideCharts = r3;
        r18 = Reflect.apply(r21, r2, [r20, r19]);
      }
      r17[1] = r18;
      r14.children = r17;
      r14 = Reflect.apply(r16, r2, [r15, r14]);
      r11.children = r14;
      r11 = Reflect.apply(r13, r2, [r12, r11]);
      r8.children = r11;
      r8 = Reflect.apply(r10, r2, [r9, r8]);
      return r8;
    }, env);
  }

  // F16306 · SessionList
  function make16306(env) {
    return H.capture(function SessionList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r22 = H.scope(env);
            r5 = arg1;
            r14 = r6[0];
            r11 = r6[1];
            r7 = r11[9];
            r2 = void 0;
            r7 = Reflect.apply(r14, r2, [r7]);
            r7 = r7.c;
            r1 = 48;
            r7 = Reflect.apply(r7, r2, [r1]);
            r10 = r5.range;
            r22[0] = r10;
            r27 = r5.sessions;
            r22[1] = r27;
            r8 = r5.deviceNames;
            r22[2] = r8;
            r8 = r5.outsideCards;
            r5 = r5.totalBilled;
            r22[3] = r5;
            r5 = r11[12];
            r5 = Reflect.apply(r14, r2, [r5]);
            r5 = r5.useT;
            r26 = Reflect.apply(r5, r2, []);
            r5 = r11[11];
            r5 = Reflect.apply(r14, r2, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r2, []);
            r29 = r5.colors;
            r22[4] = r29;
            r5 = r11[15];
            r5 = Reflect.apply(r14, r2, [r5]);
            r5 = r5.useWindowSize;
            r5 = Reflect.apply(r5, r2, []);
            r13 = r5.height;
            r5 = r7[0];
            if (!(r5 === r10)) { block = 170; continue; }
            r12 = r7[1];
            block = 191; continue;
          case 170:
            r5 = make26830(r22);
            r1 = 0;
            r7[r1] = r10;
            r1 = 1;
            r7[r1] = r5;
            r12 = r5;
          case 191:
            r5 = r6[3];
            r9 = r5.useState;
            r9 = Reflect.apply(r9, r2, [r12]);
            r16 = r9;
            r12 = H.begin(r16);
            r9 = r16;
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r9 = r12;
            r3 = r9 === r2;
            r9 = void 0;
            if (r3) { block = 233; continue; }
            r9 = r15;
          case 233:
            r22[5] = r9;
            r15 = void 0;
            if (r3) { block = 267; continue; }
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r17 = r12;
            r4 = r17 === r2;
            r15 = void 0;
            r3 = r4;
            if (r4) { block = 267; continue; }
            r15 = r16;
            r3 = r4;
          case 267:
            r22[6] = r15;
            if (r3) { block = 277; continue; }
            H.close(r12, false);
          case 277:
            r12 = r27.slice;
            r1 = 0;
            r24 = Reflect.apply(r12, r27, [r1, r9]);
            r12 = r7[2];
            if (!(r12 === r13)) { block = 304; continue; }
            r17 = r7[3];
            block = 353; continue;
          case 304:
            r12 = globalThis;
            r15 = H.globalValue("Math");
            r12 = r15.round;
            r0 = 0.52;
            r0 = r13 * r0;
            r12 = Reflect.apply(r12, r15, [r0]);
            r0 = 2;
            r7[r0] = r13;
            r0 = 3;
            r7[r0] = r12;
            r17 = r12;
          case 353:
            r12 = globalThis;
            r15 = H.globalValue("Math");
            r13 = r15.max;
            r16 = H.globalValue("Math");
            r12 = r16.min;
            r0 = 460;
            r12 = Reflect.apply(r12, r16, [r0, r17]);
            r0 = 240;
            r19 = Reflect.apply(r13, r15, [r0, r12]);
            r12 = r5.useRef;
            r4 = null;
            r17 = Reflect.apply(r12, r2, [r4]);
            r22[7] = r17;
            r12 = r7[4];
            if (!(r12 === r10)) { block = 428; continue; }
            r13 = r7[5];
            block = 479; continue;
          case 428:
            r15 = r6[20];
            r12 = r15.get;
            r15 = Reflect.apply(r12, r15, [r10]);
            r3 = r15 == r4;
            r12 = void 0;
            if (r3) { block = 456; continue; }
            r12 = r15.offset;
          case 456:
            if (!(r12 == r4)) { block = 462; continue; }
            r12 = 0;
          case 462:
            r0 = 4;
            r7[r0] = r10;
            r0 = 5;
            r7[r0] = r12;
            r13 = r12;
          case 479:
            r12 = r5.useRef;
            r12 = Reflect.apply(r12, r2, [r13]);
            r22[8] = r12;
            r5 = r5.useRef;
            r3 = false;
            r5 = Reflect.apply(r5, r2, [r3]);
            r22[9] = r5;
            r5 = r7[6];
            if (!(r5 === r10)) { block = 544; continue; }
            r12 = r7[7];
            r5 = r27.length;
            if (!(r12 === r5)) { block = 544; continue; }
            r5 = r7[8];
            if (!(r5 === r9)) { block = 544; continue; }
            r16 = r7[9];
            block = 585; continue;
          case 544:
            r5 = make26831(r22);
            r0 = 6;
            r7[r0] = r10;
            r10 = r27.length;
            r0 = 7;
            r7[r0] = r10;
            r0 = 8;
            r7[r0] = r9;
            r0 = 9;
            r7[r0] = r5;
            r16 = r5;
          case 585:
            r5 = r7[10];
            if (!(r5 === r8)) { block = 610; continue; }
            r5 = r7[11];
            if (!(r5 === r26)) { block = 610; continue; }
            r9 = r7[12];
            block = 853; continue;
          case 610:
            r10 = "";
            r5 = r10;
            if (!r8) { block = 829; continue; }
            r12 = r8.retiredSessions;
            if (r12 > r1) { block = 649; continue; }
            r12 = r8.retiredTokens;
            r3 = r12 > r1;
            r13 = r10;
            if (!r3) { block = 730; continue; }
          case 649:
            r15 = {sessions: null, tokens: null};
            r12 = r11[28];
            r12 = Reflect.apply(r14, r2, [r12]);
            r18 = r12.formatCount;
            r12 = r8.retiredSessions;
            r12 = Reflect.apply(r18, r2, [r12]);
            r15.sessions = r12;
            r12 = r11[28];
            r12 = Reflect.apply(r14, r2, [r12]);
            r18 = r12.formatTokens;
            r12 = r8.retiredTokens;
            if (r12) { block = 711; continue; }
            r12 = 0;
          case 711:
            r12 = Reflect.apply(r18, r2, [r12]);
            r15.tokens = r12;
            r12 = "stats.sessions.retiredNote";
            r13 = Reflect.apply(r26, r2, [r12, r15]);
          case 730:
            r12 = [];
            r12[0] = r13;
            r13 = r8.untrackedBilled;
            r3 = r13 > r1;
            if (!r3) { block = 797; continue; }
            r13 = {tokens: null};
            r11 = r11[28];
            r11 = Reflect.apply(r14, r2, [r11]);
            r14 = r11.formatTokens;
            r11 = r8.untrackedBilled;
            r11 = Reflect.apply(r14, r2, [r11]);
            r13.tokens = r11;
            r11 = "stats.sessions.untrackedNote";
            r10 = Reflect.apply(r26, r2, [r11, r13]);
          case 797:
            r12[1] = r10;
            r11 = r12.filter;
            r10 = r6[23];
            r12 = Reflect.apply(r11, r12, [r10]);
            r11 = r12.join;
            r10 = " · ";
            r5 = Reflect.apply(r11, r12, [r10]);
          case 829:
            r0 = 10;
            r7[r0] = r8;
            r0 = 11;
            r7[r0] = r26;
            r0 = 12;
            r7[r0] = r5;
            r9 = r5;
          case 853:
            r18 = r6[4];
            r13 = r18.View;
            r8 = r7[13];
            r5 = r29.border;
            if (!(r8 === r5)) { block = 894; continue; }
            r8 = r7[14];
            r5 = r29.cardBg;
            if (!(r8 === r5)) { block = 894; continue; }
            r8 = r7[15];
            block = 974; continue;
          case 894:
            r5 = r6[24];
            r10 = r5.sessionsCard;
            r5 = [];
            r5[0] = r10;
            r10 = {backgroundColor: null, borderColor: null};
            r11 = r29.cardBg;
            r10.backgroundColor = r11;
            r11 = r29.border;
            r10.borderColor = r11;
            r5[1] = r10;
            r10 = r29.border;
            r0 = 13;
            r7[r0] = r10;
            r10 = r29.cardBg;
            r0 = 14;
            r7[r0] = r10;
            r0 = 15;
            r7[r0] = r5;
            r8 = r5;
          case 974:
            r10 = r7[16];
            r5 = r29.text;
            if (!(r10 === r5)) { block = 993; continue; }
            r12 = r7[17];
            block = 1052; continue;
          case 993:
            r5 = r6[24];
            r10 = r5.sessionsTitle;
            r5 = [];
            r5[0] = r10;
            r10 = {color: null};
            r11 = r29.text;
            r10.color = r11;
            r5[1] = r10;
            r10 = r29.text;
            r0 = 16;
            r7[r0] = r10;
            r0 = 17;
            r7[r0] = r5;
            r12 = r5;
          case 1052:
            r5 = r7[18];
            if (!(r5 === r26)) { block = 1066; continue; }
            r11 = r7[19];
            block = 1092; continue;
          case 1066:
            r5 = "stats.sessions.title";
            r5 = Reflect.apply(r26, r2, [r5]);
            r0 = 18;
            r7[r0] = r26;
            r0 = 19;
            r7[r0] = r5;
            r11 = r5;
          case 1092:
            r5 = r7[20];
            if (!(r5 === r12)) { block = 1114; continue; }
            r5 = r7[21];
            if (!(r5 === r11)) { block = 1114; continue; }
            r10 = r7[22];
            block = 1176; continue;
          case 1114:
            r5 = r6[8];
            r15 = r5.jsx;
            r5 = r6[7];
            r14 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r12;
            r5.children = r11;
            r5 = Reflect.apply(r15, r2, [r14, r5]);
            r0 = 20;
            r7[r0] = r12;
            r0 = 21;
            r7[r0] = r11;
            r0 = 22;
            r7[r0] = r5;
            r10 = r5;
          case 1176:
            r11 = r7[23];
            r5 = r29.textMuted;
            if (!(r11 === r5)) { block = 1195; continue; }
            r14 = r7[24];
            block = 1254; continue;
          case 1195:
            r5 = r6[24];
            r11 = r5.sessionsCount;
            r5 = [];
            r5[0] = r11;
            r11 = {color: null};
            r12 = r29.textMuted;
            r11.color = r12;
            r5[1] = r11;
            r11 = r29.textMuted;
            r0 = 23;
            r7[r0] = r11;
            r0 = 24;
            r7[r0] = r5;
            r14 = r5;
          case 1254:
            r11 = r7[25];
            r5 = r27.length;
            if (!(r11 === r5)) { block = 1281; continue; }
            r5 = r7[26];
            if (!(r5 === r26)) { block = 1281; continue; }
            r12 = r7[27];
            block = 1335; continue;
          case 1281:
            r11 = {count: null};
            r5 = r27.length;
            r11.count = r5;
            r5 = "stats.sessions.count";
            r5 = Reflect.apply(r26, r2, [r5, r11]);
            r11 = r27.length;
            r0 = 25;
            r7[r0] = r11;
            r0 = 26;
            r7[r0] = r26;
            r0 = 27;
            r7[r0] = r5;
            r12 = r5;
          case 1335:
            r5 = r7[28];
            if (!(r5 === r14)) { block = 1357; continue; }
            r5 = r7[29];
            if (!(r5 === r12)) { block = 1357; continue; }
            r11 = r7[30];
            block = 1419; continue;
          case 1357:
            r5 = r6[8];
            r20 = r5.jsx;
            r5 = r6[7];
            r15 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r14;
            r5.children = r12;
            r5 = Reflect.apply(r20, r2, [r15, r5]);
            r0 = 28;
            r7[r0] = r14;
            r0 = 29;
            r7[r0] = r12;
            r0 = 30;
            r7[r0] = r5;
            r11 = r5;
          case 1419:
            r5 = r7[31];
            if (!(r5 === r11)) { block = 1441; continue; }
            r5 = r7[32];
            if (!(r5 === r10)) { block = 1441; continue; }
            r12 = r7[33];
            block = 1521; continue;
          case 1441:
            r5 = r6[8];
            r15 = r5.jsxs;
            r14 = r18.View;
            r5 = {style: null, children: null};
            r20 = r6[24];
            r20 = r20.sessionsHead;
            r5.style = r20;
            r20 = [];
            r20[0] = r10;
            r20[1] = r11;
            r5.children = r20;
            r5 = Reflect.apply(r15, r2, [r14, r5]);
            r0 = 31;
            r7[r0] = r11;
            r0 = 32;
            r7[r0] = r10;
            r0 = 33;
            r7[r0] = r5;
            r12 = r5;
          case 1521:
            r10 = r7[34];
            r5 = r27.length;
            if (!(r10 === r5)) { block = 1564; continue; }
            r5 = r7[35];
            if (!(r5 === r26)) { block = 1564; continue; }
            r10 = r7[36];
            r5 = r29.textMuted;
            if (!(r10 === r5)) { block = 1564; continue; }
            r11 = r7[37];
            block = 1700; continue;
          case 1564:
            r10 = r27.length;
            r5 = null;
            if (!(r10 === r1)) { block = 1659; continue; }
            r10 = r6[8];
            r15 = r10.jsx;
            r10 = r6[7];
            r14 = r10.default;
            r10 = {style: null, children: null};
            r20 = r6[24];
            r21 = r20.emptyHint;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r23 = r29.textMuted;
            r21.color = r23;
            r20[1] = r21;
            r10.style = r20;
            r20 = "stats.sessions.empty";
            r20 = Reflect.apply(r26, r2, [r20]);
            r10.children = r20;
            r5 = Reflect.apply(r15, r2, [r14, r10]);
          case 1659:
            r10 = r27.length;
            r0 = 34;
            r7[r0] = r10;
            r0 = 35;
            r7[r0] = r26;
            r10 = r29.textMuted;
            r0 = 36;
            r7[r0] = r10;
            r0 = 37;
            r7[r0] = r5;
            r11 = r5;
          case 1700:
            r5 = r7[38];
            if (!(r5 === r9)) { block = 1727; continue; }
            r10 = r7[39];
            r5 = r29.textMuted;
            if (!(r10 === r5)) { block = 1727; continue; }
            r10 = r7[40];
            block = 1840; continue;
          case 1727:
            r5 = null;
            if (!r9) { block = 1811; continue; }
            r14 = r6[8];
            r20 = r14.jsx;
            r14 = r6[7];
            r15 = r14.default;
            r14 = {style: null, numberOfLines: 2, children: null};
            r21 = r6[24];
            r23 = r21.emptyHint;
            r21 = [];
            r21[0] = r23;
            r23 = {color: null};
            r25 = r29.textMuted;
            r23.color = r25;
            r21[1] = r23;
            r14.style = r21;
            r14.children = r9;
            r5 = Reflect.apply(r20, r2, [r15, r14]);
          case 1811:
            r0 = 38;
            r7[r0] = r9;
            r9 = r29.textMuted;
            r0 = 39;
            r7[r0] = r9;
            r0 = 40;
            r7[r0] = r5;
            r10 = r5;
          case 1840:
            r5 = r27.length;
            r3 = r5 > r1;
            r9 = null;
            if (!r3) { block = 2148; continue; }
            r21 = r6[8];
            r15 = r21.jsxs;
            r14 = r18.ScrollView;
            r5 = {ref: null, style: null, contentContainerStyle: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, onScroll: null, scrollEventThrottle: 16, onContentSizeChange: null, children: null};
            r5.ref = r17;
            r17 = {maxHeight: null};
            r17.maxHeight = r19;
            r5.style = r17;
            r25 = r6[24];
            r17 = r25.sessionListContent;
            r5.contentContainerStyle = r17;
            r5.onScroll = r16;
            r16 = make26832(r22);
            r5.onContentSizeChange = r16;
            r17 = r24.map;
            r16 = make26833(r22);
            r17 = Reflect.apply(r17, r24, [r16]);
            r16 = [];
            r16[0] = r17;
            r19 = r24.length;
            r17 = r27.length;
            r3 = r19 < r17;
            r17 = null;
            if (!r3) { block = 2134; continue; }
            r20 = r21.jsx;
            r19 = r18.Pressable;
            r18 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, style: null, children: null};
            r23 = "stats.sessions.loadMoreA11y";
            r23 = Reflect.apply(r26, r2, [r23]);
            r18.accessibilityLabel = r23;
            r23 = make26834(r22);
            r18.onPress = r23;
            r22 = make26835(r22);
            r18.style = r22;
            r23 = r21.jsx;
            r21 = r6[7];
            r22 = r21.default;
            r21 = {style: null, children: null};
            r28 = r25.loadMoreText;
            r25 = [];
            r25[0] = r28;
            r28 = {color: null};
            r29 = r29.textMuted;
            r28.color = r29;
            r25[1] = r28;
            r21.style = r25;
            r25 = {count: null};
            r27 = r27.length;
            r24 = r24.length;
            r24 = r27 - r24;
            r25.count = r24;
            r24 = "stats.sessions.loadMore";
            r24 = Reflect.apply(r26, r2, [r24, r25]);
            r21.children = r24;
            r21 = Reflect.apply(r23, r2, [r22, r21]);
            r18.children = r21;
            r17 = Reflect.apply(r20, r2, [r19, r18]);
          case 2134:
            r16[1] = r17;
            r5.children = r16;
            r9 = Reflect.apply(r15, r2, [r14, r5]);
          case 2148:
            r5 = r7[41];
            if (!(r5 === r13)) { block = 2202; continue; }
            r5 = r7[42];
            if (!(r5 === r12)) { block = 2202; continue; }
            r5 = r7[43];
            if (!(r5 === r11)) { block = 2202; continue; }
            r5 = r7[44];
            if (!(r5 === r10)) { block = 2202; continue; }
            r5 = r7[45];
            if (!(r5 === r9)) { block = 2202; continue; }
            r5 = r7[46];
            if (!(r5 === r8)) { block = 2202; continue; }
            r5 = r7[47];
            block = 2303; continue;
          case 2202:
            r6 = r6[8];
            r14 = r6.jsxs;
            r6 = {style: null, children: null};
            r6.style = r8;
            r15 = [];
            r15[0] = r12;
            r15[1] = r11;
            r15[2] = r10;
            r15[3] = r9;
            r6.children = r15;
            r6 = Reflect.apply(r14, r2, [r13, r6]);
            r1 = 41;
            r7[r1] = r13;
            r1 = 42;
            r7[r1] = r12;
            r1 = 43;
            r7[r1] = r11;
            r1 = 44;
            r7[r1] = r10;
            r1 = 45;
            r7[r1] = r9;
            r1 = 46;
            r7[r1] = r8;
            r1 = 47;
            r7[r1] = r6;
            r5 = r6;
          case 2303:
            return r5;
        }
      }
    }, env);
  }

  // F16307 · _temp2
  function make16307(env) {
    return H.capture(function _temp2(arg1) {
      const global_Boolean = H.globalValue("Boolean");
      return global_Boolean(arg1);
    }, env);
  }

  // F16308
  function make16308(env) {
    return H.capture(function fn16308(arg1, arg2) {
      return arg2;
    }, env);
  }

  // F16309
  function make16309(env) {
    return H.capture(function fn16309(arg1) {
      return arg1.key;
    }, env);
  }

  // F26809 · t2
  function make26809(env) {
    return H.capture(function t2(arg1) {
      const value = env[1];
      const value2 = env[0];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      return value(value2, get_layout);
    }, env);
  }

  // F26810
  function make26810(env) {
    return H.capture(function fn26810() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[10];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.cachedStatsOverview;
      r1 = "today";
      r3 = Reflect.apply(r2, r0, [r1]);
      if (!(r3)) {
        r1 = {kind: "loading"};
      } else {
        r2 = {kind: "ready", overview: null, failedDevices: 0};
        r2.overview = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F26811
  function make26811(env) {
    return H.capture(function fn26811() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_cachedStatsOverview = value4.cachedStatsOverview;
      const value5 = get_cachedStatsOverview("today");
      return !value5;
    }, env);
  }

  // F26812
  function make26812(env) {
    return H.capture(function fn26812(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[14];
      const value2 = make33918(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F26813
  function make26813(env) {
    return H.capture(function fn26813(arg1) {
      const get_key = arg1.key;
      const value = env[3];
      return get_key === value;
    }, env);
  }

  // F26814
  function make26814(env) {
    return H.capture(function fn26814() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r2 = r4[19];
      r1 = r4[17];
      r0 = false;
      if (!(r1 === r0)) {
        r1 = r4[18];
      } else {
        r3 = env.p;
        r5 = r3[5];
        r5 = r5.withSpring;
        r4 = r4[18];
        r6 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.SPRING;
        r3 = r3.control;
        r1 = Reflect.apply(r5, r0, [r4, r3]);
      }
      r2.value = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26815
  function make26815(env) {
    return H.capture(function fn26815(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r4 = r3[13];
      r3 = arg2;
      r4 = r4[r3];
      r1 = null;
      r2 = r4 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r4.x;
      }
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      return r3;
    }, env);
  }

  // F26816
  function make26816(env) {
    return H.capture(function fn26816(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r4 = r3[13];
      r3 = arg2;
      r4 = r4[r3];
      r1 = null;
      r2 = r4 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r4.width;
      }
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      return r3;
    }, env);
  }

  // F26817
  function make26817(env) {
    return H.capture(function fn26817(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = r3;
      if (r2) {
        r3 = r3.width;
        r0 = 0;
        r2 = r3 > r0;
      }
      return r2;
    }, env);
  }

  // F26818
  function make26818(env) {
    return H.capture(function fn26818() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = r3[21];
      r5 = r4.current;
      if (!(r5)) {
        r2 = r3[20];
        if (r2) {
          r2 = true;
          r4.current = r2;
          r5 = r3[13];
          r4 = r3[18];
          r8 = r5[r4];
          if (r8) {
            r4 = r8.x;
            r0 = 0;
            if (!(!(r4 > r0))) {
              r3 = r3[15];
              r5 = r3.current;
              r2 = null;
              if (!(r5 == r2)) {
                r4 = r5.scrollTo;
                r3 = {x: null, animated: false};
                r6 = globalThis;
                r7 = H.globalValue("Math");
                r6 = r7.max;
                r8 = r8.x;
                r9 = env.p;
                r2 = r9[12];
                r1 = r8 - r2;
                r6 = Reflect.apply(r6, r7, [r0, r1]);
                r3.x = r6;
                r3 = Reflect.apply(r4, r5, [r3]);
              }
            }
          }
          r2 = void 0;
          return r2;
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F26819
  function make26819(env) {
    return H.capture(function fn26819() {
      const scope = H.scope(env);
      const value = env[11];
      value.current = true;
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value2 = get_p[17];
      const value3 = make33920(env);
      const value4 = global_setTimeout(value3, value2);
      scope[0] = value4;
      return make33921(scope);
    }, env);
  }

  // F26820
  function make26820(env) {
    return H.capture(function fn26820() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r4 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r10 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = env;
              r5 = r1[0];
              r1 = r5;
              r2 = H.begin(r1);
            case 40:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 111; continue; }
              handler = 104;
              r4 = r5;
              r5 = r5.deviceId;
              if (!r5) { block = 102; continue; }
              r5 = r4;
              r5 = r5.deviceName;
              if (!r5) { block = 102; continue; }
              r7 = r0.set;
              r5 = r4;
              r6 = r5.deviceId;
              r5 = r5.deviceName;
              r5 = Reflect.apply(r7, r0, [r6, r5]);
            case 102:
              handler = 104;
              block = 40; continue;
            case 104:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 111:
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

  // F26821
  function make26821(env) {
    return H.capture(function fn26821(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r5 = r1.deviceId;
      if (!(r5)) {
        r5 = "";
      }
      r1 = r1.online;
      r4 = "1";
      r0 = false;
      if (!(!(r1 === r0))) {
        r4 = "0";
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = ":";
      r1 = "";
      r1 = Reflect.apply(r3, r1, [r5, r2, r4]);
      return r1;
    }, env);
  }

  // F26822
  function make26822(env) {
    return H.capture(function fn26822() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r4 = env.p;
      r7 = r4[18];
      r6 = r7.filter;
      r5 = make33924(r4);
      r5 = Reflect.apply(r6, r7, [r5]);
      r3[0] = r5;
      r5 = r5.length;
      r0 = 0;
      if (!(r5 === r0)) {
        r1 = false;
        r3[1] = r1;
        r5 = globalThis;
        r5 = H.globalValue("setTimeout");
        r2 = r4[19];
        r1 = void 0;
        r4 = make33925(r3);
        r4 = Reflect.apply(r5, r1, [r4, r2]);
        r3[2] = r4;
        r3 = make33926(r3);
        return r3;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26823
  function make26823(env) {
    return H.capture(function fn26823() {
      const scope = H.scope(env);
      const global_setTimeout = H.globalValue("setTimeout");
      const value = make33927(env);
      const value2 = global_setTimeout(value, 0);
      scope[0] = value2;
      return make33928(scope);
    }, env);
  }

  // F26824
  function make26824(env) {
    return H.capture(function fn26824() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[7];
      r0 = void 0;
      if (!(r3)) {
        r3 = r2[8];
        r1 = true;
        r3 = Reflect.apply(r3, r0, [r1]);
        r3 = env.p;
        r3 = r3[2];
        r3 = r3.default;
        r2 = make33929(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F26825
  function make26825(env) {
    return H.capture(function fn26825() {
      const value = env[22];
      const value2 = make33930(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F26826
  function make26826(env) {
    return H.capture(function fn26826() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[24];
      r2 = [];
      if (!(r3)) {
        return r2;
      }
      r6 = r3.sessions;
      r5 = 0;
      r7 = r2;
      r0 = H.append(r7, r6, r5);
      r4 = r2.sort;
      r1 = void 0;
      r3 = make33931(r1);
      r3 = Reflect.apply(r4, r2, [r3]);
      return r2;
    }, env);
  }

  // F26827
  function make26827(env) {
    return H.capture(function fn26827() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[24];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r4.compositionSessionId;
      }
      r2 = H.scope(null);
      r2[0] = r5;
      if (!(r5)) {
        return r0;
      }
      r5 = r4.sessions;
      r4 = r5.find;
      r2 = make33932(r2);
      r4 = Reflect.apply(r4, r5, [r2]);
      if (!(r4)) {
        return r0;
      }
      r2 = r4.title;
      if (!(r2)) {
        r5 = env.p;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[20];
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r5.lastPathSegment;
        r4 = r4.cwd;
        r2 = Reflect.apply(r5, r0, [r4]);
      }
      if (!(r2)) {
        r4 = r3[2];
        r3 = "stats.sessions.untitled";
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F26828
  function make26828(env) {
    return H.capture(function fn26828() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r4 = r5[25];
      r0 = 0;
      if (!(r4 <= r0)) {
        r2 = r5[26];
        r3 = r2.current;
        if (!(r4 === r3)) {
          r2.current = r4;
          r2 = env.p;
          r3 = r2[0];
          r2 = r2[1];
          r2 = r2[22];
          r1 = void 0;
          r2 = Reflect.apply(r3, r1, [r2]);
          r3 = r2.showToast;
          r2 = {text: null, tone: "warn", holdMs: 4200};
          r6 = r5[2];
          r5 = {count: null};
          r5.count = r4;
          r4 = "stats.error.partial";
          r4 = Reflect.apply(r6, r1, [r4, r5]);
          r2.text = r4;
          r2 = Reflect.apply(r3, r1, [r2]);
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26829
  function make26829(env) {
    return H.capture(function fn26829(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_labelKey = arg1.labelKey;
      const value2 = value(get_labelKey);
      const get_p = env.p;
      const value3 = get_p[8];
      const get_jsx = value3.jsx;
      const value4 = get_p[14];
      const value5 = {label: null, index: null, active: null, progress: null, colors: null, a11yLabel: null, onPress: null, onMeasure: null};
      value5.label = value2;
      value5.index = arg2;
      const get_key = arg1.key;
      const value6 = env[3];
      const value7 = get_key === value6;
      value5.active = value7;
      const value8 = env[19];
      value5.progress = value8;
      const value9 = env[1];
      value5.colors = value9;
      const value10 = {label: null};
      value10.label = value2;
      const value11 = value("stats.range.a11y", value10);
      value5.a11yLabel = value11;
      value5.onPress = make33933(scope);
      const value12 = env[16];
      value5.onMeasure = value12;
      const get_key2 = arg1.key;
      return get_jsx(value4, value5, get_key2);
    }, env);
  }

  // F26830 · t1
  function make26830(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env.p;
      r5 = r3[20];
      r4 = r5.get;
      r2 = env;
      r2 = r2[0];
      r4 = Reflect.apply(r4, r5, [r2]);
      r0 = null;
      r1 = r4 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r4.count;
      }
      if (!(!(r2 == r0))) {
        r2 = r3[16];
      }
      return r2;
    }, env);
  }

  // F26831 · t4
  function make26831(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = arg1;
      r4 = r3.nativeEvent;
      r3 = r4.layoutMeasurement;
      r5 = r4.contentOffset;
      r4 = r4.contentSize;
      r6 = env.p;
      r9 = r6[20];
      r8 = r9.set;
      r7 = r2[0];
      r6 = {offset: null, count: null};
      r10 = r5.y;
      r6.offset = r10;
      r10 = r2[5];
      r6.count = r10;
      r6 = Reflect.apply(r8, r9, [r7, r6]);
      r4 = r4.height;
      r5 = r5.y;
      r3 = r3.height;
      r3 = r5 + r3;
      r3 = r4 - r3;
      r0 = 320;
      if (!(r3 > r0)) {
        r3 = r2[6];
        r1 = void 0;
        r2 = make33934(r2);
        r2 = Reflect.apply(r3, r1, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26832 · onContentSizeChange
  function make26832(env) {
    return H.capture(function onContentSizeChange() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[9];
      r4 = r3.current;
      if (!(r4)) {
        r1 = true;
        r3.current = r1;
        r3 = r2[8];
        r5 = r3.current;
        r0 = 0;
        if (!(r5 <= r0)) {
          r3.current = r0;
          r2 = r2[7];
          r4 = r2.current;
          r1 = null;
          if (!(r4 == r1)) {
            r3 = r4.scrollTo;
            r2 = {y: null, animated: false};
            r2.y = r5;
            r2 = Reflect.apply(r3, r4, [r2]);
          }
          r1 = void 0;
          return r1;
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26833
  function make26833(env) {
    return H.capture(function fn26833(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r1 = arg1;
      r2 = env.p;
      r3 = r2[8];
      r4 = r3.jsx;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[21];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.StatsSessionRow;
      r2 = {session: null, deviceName: null, totalBilled: null};
      r2.session = r1;
      r7 = r1.deviceId;
      r6 = void 0;
      if (r7) {
        r9 = r5[2];
        r8 = r9.get;
        r7 = r1.deviceId;
        r6 = Reflect.apply(r8, r9, [r7]);
      }
      r2.deviceName = r6;
      r5 = r5[3];
      r2.totalBilled = r5;
      r8 = r1.deviceId;
      if (!(r8)) {
        r8 = "";
      }
      r7 = r1.sessionId;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r6 = r1.concat;
      r5 = ":";
      r1 = "";
      r1 = Reflect.apply(r6, r1, [r8, r5, r7]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F26834 · onPress
  function make26834(env) {
    return H.capture(function onPress() {
      const value = env[6];
      const value2 = make33935(env);
      return value(value2);
    }, env);
  }

  // F26835 · style
  function make26835(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r2 = r0.pressed;
      r0 = env.p;
      r0 = r0[24];
      r1 = r0.loadMore;
      r0 = [];
      r0[0] = r1;
      r1 = {borderColor: null};
      r3 = env;
      r3 = r3[4];
      r3 = r3.border;
      r1.borderColor = r3;
      r0[1] = r1;
      r1 = null;
      if (r2) {
        r1 = {opacity: 0.7};
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F33917 · StatsScreenTsx1
  function make33917(env) {
    return H.capture(function StatsScreenTsx1() {
      const value = {color: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = env[2];
      const value5 = value4 - 1;
      const value6 = [];
      value6[0] = value5;
      value6[1] = value4;
      const value7 = value4 + 1;
      value6[2] = value7;
      const value8 = env[3];
      const get_textMuted = value8.textMuted;
      const value9 = [];
      value9[0] = get_textMuted;
      const get_background = value8.background;
      value9[1] = get_background;
      const get_textMuted2 = value8.textMuted;
      value9[2] = get_textMuted2;
      const value10 = value2(get_value, value6, value9);
      value.color = value10;
      return value;
    }, env);
  }

  // F33918
  function make33918(env) {
    return H.capture(function fn33918(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r1 = arg1;
            r4 = r5[0];
            r7 = r1[r4];
            if (!r7) { block = 101; continue; }
            r3 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.abs;
            r10 = r7.x;
            r2 = r5[1];
            r6 = r2.x;
            r6 = r10 - r6;
            r6 = Reflect.apply(r8, r9, [r6]);
            r0 = 0.5;
            if (!(r6 < r0)) { block = 101; continue; }
            r6 = H.globalValue("Math");
            r3 = r6.abs;
            r7 = r7.width;
            r2 = r2.width;
            r2 = r7 - r2;
            r2 = Reflect.apply(r3, r6, [r2]);
            if (r2 < r0) { block = 144; continue; }
          case 101:
            r2 = r1.slice;
            r2 = Reflect.apply(r2, r1, []);
            r3 = {x: null, width: null};
            r5 = r5[1];
            r6 = r5.x;
            r3.x = r6;
            r5 = r5.width;
            r3.width = r5;
            r2[r4] = r3;
            return r2;
          case 144:
            return r1;
        }
      }
    }, env);
  }

  // F33919 · StatsScreenTsx2
  function make33919(env) {
    return H.capture(function StatsScreenTsx2() {
      const value = {transform: null, width: null};
      const value2 = {translateX: null};
      const value3 = env[0];
      const value4 = env[1];
      const get_value = value4.value;
      const value5 = env[2];
      const value6 = env[3];
      const value7 = value3(get_value, value5, value6);
      value2.translateX = value7;
      const value8 = [];
      value8[0] = value2;
      value.transform = value8;
      const get_value2 = value4.value;
      const value9 = env[4];
      const value10 = value3(get_value2, value5, value9);
      value.width = value10;
      return value;
    }, env);
  }

  // F33920
  function make33920(env) {
    return H.capture(function fn33920() {
      const value = env[9];
      return value(false);
    }, env);
  }

  // F33921
  function make33921(env) {
    return H.capture(function fn33921() {
      const get_p = env.p;
      const value = get_p[11];
      value.current = false;
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value2 = env[0];
      global_clearTimeout(value2);
      return void 0;
    }, env);
  }

  // F33922
  function make33922(env) {
    return H.capture(function fn33922(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37368(scope));
    }, env);
  }

  // F33923
  function make33923(env) {
    return H.capture(function fn33923(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F33924
  function make33924(env) {
    return H.capture(function fn33924(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_cachedStatsOverview = value4.cachedStatsOverview;
      const value5 = get_cachedStatsOverview(arg1);
      return !value5;
    }, env);
  }

  // F33925
  function make33925(env) {
    return H.capture(function fn33925() {
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make37369(env);
      const value4 = get_default(value3);
      value4();
      return void 0;
    }, env);
  }

  // F33926
  function make33926(env) {
    return H.capture(function fn33926() {
      env[1] = true;
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[2];
      global_clearTimeout(value);
      return void 0;
    }, env);
  }

  // F33927
  function make33927(env) {
    return H.capture(function fn33927() {
      const value = env[23];
      const value2 = env[3];
      value(value2, false);
      return void 0;
    }, env);
  }

  // F33928
  function make33928(env) {
    return H.capture(function fn33928() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F33929
  function make33929(env) {
    return H.capture(function fn33929() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37370(scope));
    }, env);
  }

  // F33930
  function make33930(env) {
    return H.capture(function fn33930() {
      const value = env[23];
      const value2 = env[3];
      return value(value2, true);
    }, env);
  }

  // F33931
  function make33931(env) {
    return H.capture(function fn33931(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = arg1;
      r5 = r4.gone;
      r3 = true;
      r1 = 0;
      if (!(!(r5 === r3))) {
        r1 = 1;
      }
      r5 = arg2;
      r6 = r5.gone;
      r0 = 0;
      if (!(!(r6 === r3))) {
        r0 = 1;
      }
      if (!(!(r1 === r0))) {
        r5 = r5.lastAt;
        r4 = r4.lastAt;
        r4 = r5 - r4;
        return r4;
      }
      r1 = r1 - r0;
      return r1;
    }, env);
  }

  // F33932
  function make33932(env) {
    return H.capture(function fn33932(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F33933 · onPress
  function make33933(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r2 = r2[0];
      r5 = r2.key;
      r3 = env.p;
      r4 = r3[3];
      if (!(r5 === r4)) {
        r4 = r3[5];
        r1 = true;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
        r5 = r3[12];
        r4 = r2.key;
        r5.current = r4;
        r3 = r3[4];
        r2 = r2.key;
        r2 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33934
  function make33934(env) {
    return H.capture(function fn33934(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r1 = env;
      r2 = r1[1];
      r4 = r2.length;
      r1 = r3;
      if (!(r1 >= r4)) {
        r4 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.min;
        r6 = env.p;
        r0 = r6[16];
        r3 = r3 + r0;
        r2 = r2.length;
        r1 = Reflect.apply(r4, r5, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F33935
  function make33935(env) {
    return H.capture(function fn33935(arg1) {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const get_p = env.p;
      const value = get_p[16];
      const value2 = arg1 + value;
      const value3 = env[1];
      const get_length = value3.length;
      return Reflect.apply(get_min, global_Math, [value2, get_length]);
    }, env);
  }

  // F37368 · ?anon_0_
  function make37368(env) {
    return H.capture(function fn37368(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 719; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = r13.p;
              r11 = void 0;
              r10 = r13.p.p;
              r9 = "ready";
              r8 = "unavailable";
              if (r15 === r7) { block = 685; continue; }
            case 65:
              handler = 650;
              r2 = r4;
              r1[7] = r4;
              r15 = r1[6];
              if (r14 === r15) { block = 441; continue; }
              if (r5 === r15) { block = 141; continue; }
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 109; continue; }
              r15 = r1[2];
              r15[2] = r0;
              r1[5] = r14;
              block = 227; continue;
            case 109:
              handler = 650;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 132:
              handler = 650;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 141:
              handler = 650;
              r16 = r1[2];
              r17 = r1[3];
              r15 = r1[4];
              r6 = r15;
              r1[5] = r14;
              r16[3] = r15;
              r15 = {kind: "error", message: null};
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[19];
              r18 = Reflect.apply(r19, r11, [r18]);
              r19 = r18.errMsg;
              r18 = r16[3];
              r17 = r17.p;
              r17 = r17[2];
              r17 = Reflect.apply(r19, r11, [r18, r17]);
              r15.message = r17;
              r16[2] = r15;
            case 227:
              handler = 650;
              r15 = r1[3];
              r15 = r15.p;
              r15 = r15[11];
              r15 = r15.current;
              if (!r15) { block = 422; continue; }
              r16 = r1[2];
              r15 = r1[3];
              r16 = r16[1];
              r15 = r15.p;
              r15 = r15[10];
              r15 = r15.current;
              if (!(r16 === r15)) { block = 422; continue; }
              r15 = r1[2];
              r15 = r15[2];
              r15 = r15.kind;
              if (r15 === r8) { block = 377; continue; }
              r15 = r1[2];
              r16 = r1[3];
              r16 = r16.p;
              r17 = r16[6];
              r16 = r15[2];
              r16 = Reflect.apply(r17, r11, [r16]);
              r15 = r15[2];
              r15 = r15.kind;
              r16 = r15 === r9;
              if (!r16) { block = 358; continue; }
              r15 = r1[2];
              r15 = r15[2];
              r15 = r15.failedDevices;
              r16 = r15 === r14;
            case 358:
              handler = 650;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 377:
              handler = 650;
              r15 = r1[2];
              r16 = r1[3];
              r16 = r16.p;
              r16 = r16[6];
              r15 = make38541(r15);
              r15 = Reflect.apply(r16, r11, [r15]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: false, done: true};
              return r15;
            case 422:
              handler = 650;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: false, done: true};
              return r15;
            case 441:
              handler = 650;
              if (r3 === r5) { block = 641; continue; }
              if (r3 === r4) { block = 622; continue; }
              r1[3] = r13;
              r19 = H.scope(r12);
              r1[2] = r19;
              r18 = r1[0];
              r19[0] = r18;
              r20 = r1[1];
              r19[1] = r11;
              r19[2] = r11;
              r16 = r12[10];
              r15 = r16.current;
              r15 = H.inc(r15);
              r16.current = r15;
              r19[1] = r15;
              r16 = r12[6];
              r15 = make38539(r19);
              r15 = Reflect.apply(r16, r11, [r15]);
              r1[5] = r5;
              r16 = r10[0];
              r15 = r10[1];
              r15 = r15[10];
              r15 = Reflect.apply(r16, r11, [r15]);
              r17 = r15.loadStatsOverview;
              r16 = r12[0];
              r15 = {fresh: null, text: null, onPartial: null};
              r15.fresh = r20;
              r20 = r12[2];
              r15.text = r20;
              r19 = make38540(r19);
              r15.onPartial = r19;
              r16 = Reflect.apply(r17, r11, [r16, r18, r15]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 622:
              handler = 650;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 641:
              handler = 650;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 650:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[4] = r15;
              r15 = r1[5];
              if (r14 === r15) { block = 676; continue; }
              r1[6] = r5;
              block = 65; continue;
            case 676:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 685:
              handler = -1;
              if (r3 === r5) { block = 717; continue; }
              if (r3 === r4) { block = 705; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 705:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 717:
              handler = -1;
              throw r0;
            case 719:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37369
  function make37369(env) {
    return H.capture(function fn37369() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38542(scope));
    }, env);
  }

  // F37370 · ?anon_0_
  function make37370(env) {
    return H.capture(function fn37370() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 341; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = true;
              r9 = void 0;
              r8 = false;
              if (r13 === r7) { block = 307; continue; }
            case 53:
              handler = 272;
              r2 = r4;
              r1[4] = r4;
              r13 = r1[1];
              if (r12 === r13) { block = 187; continue; }
              if (r5 === r13) { block = 161; continue; }
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 116; continue; }
              r1[3] = r12;
              r13 = r1[0];
              r13 = r13[8];
              r13 = Reflect.apply(r13, r9, [r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 116:
              handler = 272;
              r1[3] = r12;
              r13 = r1[0];
              r13 = r13[8];
              r13 = Reflect.apply(r13, r9, [r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 152:
              handler = 272;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 161:
              handler = 272;
              r14 = r1[0];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r14 = r14[8];
              r14 = Reflect.apply(r14, r9, [r8]);
              throw r13;
            case 187:
              handler = 272;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 244; continue; }
              r1[0] = r11;
              r1[3] = r5;
              r14 = r11[23];
              r13 = r11[3];
              r14 = Reflect.apply(r14, r9, [r13, r10]);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 244:
              handler = 272;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 263:
              handler = 272;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 272:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 298; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 298:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 307:
              handler = -1;
              if (r3 === r5) { block = 339; continue; }
              if (r3 === r4) { block = 327; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 327:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 339:
              handler = -1;
              throw r0;
            case 341:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38539
  function make38539(env) {
    return H.capture(function fn38539(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env.p.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[10];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r1 = r1.cachedStatsOverview;
            r2 = env;
            r4 = r2[0];
            r2 = Reflect.apply(r1, r0, [r4]);
            if (r2) { block = 89; continue; }
            r1 = arg1;
            r5 = r1.kind;
            r3 = "ready";
            if (!(r5 === r3)) { block = 75; continue; }
            r3 = r1.overview;
            r3 = r3.range;
            if (r3 === r4) { block = 87; continue; }
          case 75:
            r3 = {kind: "loading"};
            return r3;
          case 87:
            return r1;
          case 89:
            r1 = {kind: "ready", overview: null, failedDevices: 0};
            r1.overview = r2;
            return r1;
        }
      }
    }, env);
  }

  // F38540 · onPartial
  function make38540(env) {
    return H.capture(function onPartial(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[11];
      r2 = r2.current;
      if (r2) {
        r2 = env;
        r3 = r2[1];
        r2 = r1[10];
        r2 = r2.current;
        if (!(!(r3 === r2))) {
          r3 = arg1;
          r2 = r1[6];
          r1 = {kind: "ready", overview: null, failedDevices: 0};
          r1.overview = r3;
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38541
  function make38541(env) {
    return H.capture(function fn38541(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r2 = r0.kind;
      r1 = "ready";
      if (!(r2 === r1)) {
        r1 = env;
        r0 = r1[2];
      }
      return r0;
    }, env);
  }

  // F38542 · ?anon_0_
  function make38542(env) {
    return H.capture(function fn38542() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 632; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r11 === r7) { block = 598; continue; }
            case 49:
              handler = 550;
              r2 = r4;
              r1[7] = r4;
              r11 = r1[6];
              if (r10 === r11) { block = 155; continue; }
              if (r5 === r11) { block = 135; continue; }
              if (r4 === r11) { block = 125; continue; }
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[5] = r5;
              block = 129; continue;
            case 86:
              handler = 550;
              r1[5] = r10;
              r11 = r1[0];
              H.close(r11, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 116:
              handler = 550;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 125:
              handler = 550;
              r1[5] = r5;
            case 129:
              handler = 550;
              r1[5] = r10;
              block = 209; continue;
            case 135:
              handler = 550;
              r11 = r1[4];
              r6 = r11;
              r1[5] = r10;
              r12 = r1[0];
              H.close(r12, true);
              throw r11;
            case 155:
              handler = 550;
              if (r3 === r5) { block = 541; continue; }
              if (r3 === r4) { block = 522; continue; }
              r1[3] = r8;
              r11 = H.scope(null);
              r1[2] = r11;
              r11[0] = r9;
              r11 = r8[0];
              r1[1] = r11;
              r12 = r11;
              r11 = H.begin(r12);
              r1[1] = r12;
              r1[0] = r11;
            case 209:
              handler = 550;
              r12 = r1[1];
              r11 = r1[0];
              step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
              r1[0] = r11;
              if (r11 === r9) { block = 503; continue; }
              r12 = r1[2];
              r11 = r1[3];
              r1[5] = r5;
              r12[0] = r13;
              r12 = r11[1];
              if (r12) { block = 473; continue; }
              r11 = r11.p;
              r11 = r11[11];
              r11 = r11.current;
              if (!r11) { block = 473; continue; }
              r12 = r1[2];
              r11 = r1[3];
              r12 = r12[0];
              r11 = r11.p;
              r11 = r11[12];
              r11 = r11.current;
              if (r12 === r11) { block = 464; continue; }
              r11 = r1[2];
              r12 = r1[3];
              r12 = r12.p.p;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[10];
              r12 = Reflect.apply(r13, r9, [r12]);
              r12 = r12.cachedStatsOverview;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r9, [r11]);
              if (r11) { block = 455; continue; }
              r11 = r1[2];
              r12 = r1[3];
              r1[5] = r4;
              r13 = r12.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[10];
              r13 = Reflect.apply(r14, r9, [r13]);
              r14 = r13.loadStatsOverview;
              r15 = r12.p;
              r13 = r15[0];
              r12 = r11[0];
              r11 = {text: null};
              r15 = r15[2];
              r11.text = r15;
              r12 = Reflect.apply(r14, r9, [r13, r12, r11]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 455:
              handler = 550;
              r1[5] = r10;
              block = 209; continue;
            case 464:
              handler = 550;
              r1[5] = r10;
              block = 209; continue;
            case 473:
              handler = 550;
              r1[5] = r10;
              r11 = r1[0];
              H.close(r11, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 503:
              handler = 550;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 522:
              handler = 550;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 541:
              handler = 550;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 550:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[4] = r11;
              r11 = r1[5];
              if (r10 === r11) { block = 589; continue; }
              if (r5 === r11) { block = 580; continue; }
              r1[6] = r4;
              block = 49; continue;
            case 580:
              handler = -1;
              r1[6] = r5;
              block = 49; continue;
            case 589:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 598:
              handler = -1;
              if (r3 === r5) { block = 630; continue; }
              if (r3 === r4) { block = 618; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 618:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 630:
              handler = -1;
              throw r0;
            case 632:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2342(void 0);
};
