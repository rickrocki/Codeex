// Metro 2373 · SkeletonBlock
module.exports = function(H) {
  // F2374
  function make2374(env) {
    return H.capture(function module2373(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_SkeletonBlock = make16433(scope);
      scope[14] = fn_SkeletonBlock;
      scope[15] = make16434(scope);
      scope[16] = make16435(scope);
      scope[17] = make16436(scope);
      scope[18] = make16437(scope);
      scope[19] = make16438(scope);
      scope[20] = make16439(scope);
      scope[21] = make16441(scope);
      scope[22] = make16442(scope);
      scope[23] = make16443(scope);
      scope[24] = make16444(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SkeletonBlock = fn_SkeletonBlock;
      exports.StatsPageSkeleton = make16440(scope);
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
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const get_default5 = value4.default;
      const get_createContext = get_default5.createContext;
      const value16 = Reflect.apply(get_createContext, get_default5, [null]);
      scope[8] = value16;
      scope[9] = 1000;
      const get_42 = 0.42;
      scope[10] = get_42;
      const get_1 = 0.1;
      scope[11] = get_1;
      const get_07 = 0.07;
      scope[12] = get_07;
      const value17 = {code: "(function StatsSkeletonTsx1(){let[boxWidth,shared,progress,SHINE_RATIO]=this.__closure;const measured=boxWidth.value;const value=shared?shared.value:progress.value;return{width:measured*SHINE_RATIO,transform:[{translateX:-measured*SHINE_RATIO+value*measured*(1+SHINE_RATIO)}]};})"};
      scope[13] = value17;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value18 = {block: null, shine: null, staticLabel: null, card: null, cardChart: null, cardHead: null, cardTitle: null, kpiGrid: null, kpiCell: null, kpiLabel: null, kpiValueBox: null, kpiSubBox: null, compositionBlock: null, compositionTitle: null, legendRow: null, legendDot: null, legendLabel: null, chartRow: null, chartRowFill: null, cardFill: null, chartAxis: null, chartPlot: null, barColumn: null, chartFoot: null, chartPair: null, chartHalf: null, heatGrid: null, monthRow: null, heatGridRow: null, weekdayCol: null, weekdaySlot: null, weekdayLabel: null, heatColumns: null, heatColumn: null, heatFoot: null, heatSwatch: null, heatTotal: null, ringRow: null, ringSkeleton: null, ringCenter: null, ringLegend: null, ringLegendRow: null, ringLegendHead: null, ringLegendLabel: null, ringLegendTokens: null, sessionsCard: null, sessionsHead: null, sessionsTitle: null, modelRow: null, modelHead: null, modelMeta: null, modelTrack: null, sessionCard: null, sessionHead: null, sessionBody: null};
      const value19 = {overflow: "hidden"};
      value18.block = value19;
      const value20 = {position: "absolute", top: 0, bottom: 0, left: 0};
      value18.shine = value20;
      const value21 = {fontSize: 10.5, letterSpacing: 0.2};
      value18.staticLabel = value21;
      const value22 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, padding: 14, marginTop: 10};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value22.borderWidth = get_hairlineWidth;
      value18.card = value22;
      const value23 = {paddingVertical: 12};
      value18.cardChart = value23;
      const value24 = {flexDirection: "row", alignItems: "center", gap: 8};
      value18.cardHead = value24;
      const value25 = {flex: 1, minWidth: 0, fontSize: 13, fontWeight: "600", lineHeight: 18};
      value18.cardTitle = value25;
      const value26 = {flexDirection: "row", flexWrap: "wrap"};
      value18.kpiGrid = value26;
      const value27 = {paddingVertical: 5, paddingHorizontal: 4, alignItems: "center"};
      value18.kpiCell = value27;
      const value28 = {fontSize: 10.5};
      value18.kpiLabel = value28;
      const value29 = {height: 24, justifyContent: "center", marginTop: 1};
      value18.kpiValueBox = value29;
      const value30 = {height: 13, justifyContent: "center", marginTop: 1};
      value18.kpiSubBox = value30;
      const value31 = {borderTopWidth: null, marginTop: 10, paddingTop: 10};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value31.borderTopWidth = get_hairlineWidth2;
      value18.compositionBlock = value31;
      const value32 = {flex: 1, minWidth: 0, fontSize: 12, fontWeight: "600", lineHeight: 17};
      value18.compositionTitle = value32;
      const value33 = {flexDirection: "row", alignItems: "center", columnGap: 6};
      value18.legendRow = value33;
      const value34 = {width: 6, height: 6, borderRadius: 3};
      value18.legendDot = value34;
      const value35 = {fontSize: 10, lineHeight: 14};
      value18.legendLabel = value35;
      const value36 = {flexDirection: "row", marginTop: 12, height: 100, alignItems: "flex-end"};
      value18.chartRow = value36;
      const value37 = {flex: 1};
      value18.chartRowFill = value37;
      const value38 = {flex: 1};
      value18.cardFill = value38;
      const value39 = {width: 46, height: "100%", justifyContent: "space-between", alignItems: "flex-end", paddingRight: 6};
      value18.chartAxis = value39;
      const value40 = {flex: 1, height: "100%", flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between"};
      value18.chartPlot = value40;
      const value41 = {flex: 1, alignItems: "center", justifyContent: "flex-end"};
      value18.barColumn = value41;
      const value42 = {flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 6, marginLeft: 52, height: 13};
      value18.chartFoot = value42;
      const value43 = {flexDirection: "row", alignItems: "stretch", columnGap: 10};
      value18.chartPair = value43;
      const value44 = {flex: 1, minWidth: 0};
      value18.chartHalf = value44;
      const value45 = {marginTop: 8};
      value18.heatGrid = value45;
      const value46 = {flexDirection: "row", alignItems: "flex-start", gap: 8, height: null};
      const value47 = dependencies[13];
      const imported11 = metroRequire(value47);
      const get_HEAT_MONTH_HEIGHT = imported11.HEAT_MONTH_HEIGHT;
      value46.height = get_HEAT_MONTH_HEIGHT;
      value18.monthRow = value46;
      const value48 = {flexDirection: "row"};
      value18.heatGridRow = value48;
      const value49 = {width: null, rowGap: null};
      const value50 = dependencies[13];
      const imported12 = metroRequire(value50);
      const get_HEAT_LABEL_WIDTH = imported12.HEAT_LABEL_WIDTH;
      value49.width = get_HEAT_LABEL_WIDTH;
      const value51 = dependencies[13];
      const imported13 = metroRequire(value51);
      const get_HEAT_GAP = imported13.HEAT_GAP;
      value49.rowGap = get_HEAT_GAP;
      value18.weekdayCol = value49;
      const value52 = {justifyContent: "center"};
      value18.weekdaySlot = value52;
      const value53 = {fontSize: 10, lineHeight: null};
      const value54 = dependencies[13];
      const imported14 = metroRequire(value54);
      const get_HEAT_CELL_MIN = imported14.HEAT_CELL_MIN;
      value53.lineHeight = get_HEAT_CELL_MIN;
      value18.weekdayLabel = value53;
      const value55 = {flexDirection: "row"};
      value18.heatColumns = value55;
      const value56 = {rowGap: null};
      const value57 = dependencies[13];
      const imported15 = metroRequire(value57);
      const get_HEAT_GAP2 = imported15.HEAT_GAP;
      value56.rowGap = get_HEAT_GAP2;
      value18.heatColumn = value56;
      const value58 = {flexDirection: "row", alignItems: "center", gap: 3, marginTop: 10};
      value18.heatFoot = value58;
      const value59 = {width: 9, height: 9, borderRadius: 2};
      value18.heatSwatch = value59;
      const value60 = {marginLeft: "auto"};
      value18.heatTotal = value60;
      const value61 = {flexDirection: "row", alignItems: "center", gap: 16, marginTop: 12, paddingBottom: 2};
      value18.ringRow = value61;
      const value62 = {width: null, height: null, alignItems: "center", justifyContent: "center"};
      const value63 = dependencies[14];
      const imported16 = metroRequire(value63);
      const get_RING_SIZE = imported16.RING_SIZE;
      value62.width = get_RING_SIZE;
      const value64 = dependencies[14];
      const imported17 = metroRequire(value64);
      const get_RING_SIZE2 = imported17.RING_SIZE;
      value62.height = get_RING_SIZE2;
      value18.ringSkeleton = value62;
      const value65 = {position: "absolute", left: 0, right: 0, top: 0, bottom: 0, alignItems: "center", justifyContent: "center"};
      value18.ringCenter = value65;
      const value66 = {flex: 1, gap: 9};
      value18.ringLegend = value66;
      const value67 = {gap: 4};
      value18.ringLegendRow = value67;
      const value68 = {flexDirection: "row", alignItems: "center", gap: 5};
      value18.ringLegendHead = value68;
      const value69 = {flex: 1, minWidth: 0, fontSize: 11.5, lineHeight: 16};
      value18.ringLegendLabel = value69;
      const value70 = {width: 56, alignItems: "flex-end"};
      value18.ringLegendTokens = value70;
      const value71 = {padding: 12, marginTop: 12};
      value18.sessionsCard = value71;
      const value72 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between"};
      value18.sessionsHead = value72;
      const value73 = {fontSize: 14, fontWeight: "600"};
      value18.sessionsTitle = value73;
      const value74 = {marginTop: 10};
      value18.modelRow = value74;
      const value75 = {flexDirection: "row", alignItems: "center", gap: 7};
      value18.modelHead = value75;
      const value76 = {marginTop: 3};
      value18.modelMeta = value76;
      const value77 = {marginTop: 6};
      value18.modelTrack = value77;
      const value78 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, padding: 12, marginTop: 8};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value78.borderWidth = get_hairlineWidth3;
      value18.sessionCard = value78;
      const value79 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", height: 17};
      value18.sessionHead = value79;
      const value80 = {flexDirection: "row", alignItems: "center", gap: 10, marginTop: 8};
      value18.sessionBody = value80;
      const value81 = Reflect.apply(get_create, get_StyleSheet, [value18]);
      scope[25] = value81;
      return void 0;
    }, env);
  }

  // F16433 · SkeletonBlock
  function make16433(env) {
    return H.capture(function SkeletonBlock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r9 = arg1;
            r10 = r6[0];
            r8 = r6[1];
            r5 = r8[8];
            r3 = void 0;
            r5 = Reflect.apply(r10, r3, [r5]);
            r5 = r5.c;
            r0 = 27;
            r7 = Reflect.apply(r5, r3, [r0]);
            r13 = r9.width;
            r18 = r9.height;
            r12 = r9.radius;
            r5 = r9.shimmer;
            r11 = r9.style;
            r9 = "100%";
            if (r13 === r3) { block = 76; continue; }
            r9 = r13;
          case 76:
            r0 = 8;
            r17 = r0;
            if (r12 === r3) { block = 89; continue; }
            r17 = r12;
          case 89:
            r13 = true;
            if (r5 === r3) { block = 98; continue; }
            r13 = r5;
          case 98:
            r5 = H.scope(env);
            r5[0] = r13;
            r12 = r8[9];
            r12 = Reflect.apply(r10, r3, [r12]);
            r12 = r12.useTheme;
            r12 = Reflect.apply(r12, r3, []);
            r15 = r12.colors;
            r8 = r8[10];
            r8 = Reflect.apply(r10, r3, [r8]);
            r8 = r8.useReduceMotionPreference;
            r14 = Reflect.apply(r8, r3, []);
            r5[1] = r14;
            r12 = r6[2];
            r16 = r12.default;
            r10 = r16.useContext;
            r8 = r6[8];
            r20 = Reflect.apply(r10, r16, [r8]);
            r5[2] = r20;
            r16 = r6[5];
            r8 = r16.useSharedValue;
            r1 = 0;
            r8 = Reflect.apply(r8, r3, [r1]);
            r5[3] = r8;
            r10 = r16.useSharedValue;
            r10 = Reflect.apply(r10, r3, [r1]);
            r5[4] = r10;
            r19 = r7[0];
            if (!(r19 === r10)) { block = 255; continue; }
            r19 = r7[1];
            if (!(r19 === r14)) { block = 255; continue; }
            r19 = r7[2];
            if (!(r19 === r20)) { block = 255; continue; }
            r19 = r7[3];
            if (!(r19 === r13)) { block = 255; continue; }
            r22 = r7[4];
            r21 = r7[5];
            block = 325; continue;
          case 255:
            r19 = make26979(r5);
            r23 = [];
            r23[0] = r10;
            r23[1] = r14;
            r23[2] = r20;
            r23[3] = r13;
            r7[r1] = r10;
            r1 = 1;
            r7[r1] = r14;
            r1 = 2;
            r7[r1] = r20;
            r1 = 3;
            r7[r1] = r13;
            r1 = 4;
            r7[r1] = r19;
            r1 = 5;
            r7[r1] = r23;
            r21 = r23;
            r22 = r19;
          case 325:
            r19 = r12.default;
            r12 = r19.useEffect;
            r12 = Reflect.apply(r12, r19, [r22, r21]);
            r12 = r16.useAnimatedStyle;
            r21 = r6[13];
            r19 = [];
            r19[0] = r21;
            r19[1] = r8;
            r19[2] = r20;
            r19[3] = r10;
            r2 = r6[10];
            r19[4] = r2;
            r10 = H.scope(null);
            r10[0] = r3;
            r10[1] = r3;
            r10[2] = r3;
            r10[3] = r3;
            r25 = r19;
            r20 = H.begin(r25);
            r19 = r25;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r19 = r20;
            r2 = r19 === r3;
            r19 = void 0;
            if (r2) { block = 429; continue; }
            r19 = r21;
          case 429:
            r24 = void 0;
            if (r2) { block = 462; continue; }
            r21 = r25;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r22 = r20;
            r4 = r22 === r3;
            r24 = void 0;
            r2 = r4;
            if (r4) { block = 462; continue; }
            r24 = r21;
            r2 = r4;
          case 462:
            r10[0] = r24;
            r23 = void 0;
            if (r2) { block = 499; continue; }
            r21 = r25;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r22 = r20;
            r4 = r22 === r3;
            r23 = void 0;
            r2 = r4;
            if (r4) { block = 499; continue; }
            r23 = r21;
            r2 = r4;
          case 499:
            r10[1] = r23;
            r22 = void 0;
            if (r2) { block = 536; continue; }
            r21 = r25;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r26 = r20;
            r4 = r26 === r3;
            r22 = void 0;
            r2 = r4;
            if (r4) { block = 536; continue; }
            r22 = r21;
            r2 = r4;
          case 536:
            r10[2] = r22;
            r21 = void 0;
            if (r2) { block = 570; continue; }
            step = H.next(r20); if (step) { r25 = step.value; } else { r20 = r25 = void 0; };
            r26 = r20;
            r4 = r26 === r3;
            r21 = void 0;
            r2 = r4;
            if (r4) { block = 570; continue; }
            r21 = r25;
            r2 = r4;
          case 570:
            r10[3] = r21;
            if (r2) { block = 580; continue; }
            H.close(r20, false);
          case 580:
            r10 = make33981(r10);
            r20 = [];
            r20[0] = r24;
            r20[1] = r23;
            r20[2] = r22;
            r20[3] = r21;
            r10.__closure = r20;
            r1 = 16893534153540.0;
            r10.__workletHash = r1;
            r10.__initData = r19;
            r12 = Reflect.apply(r12, r3, [r10]);
            r10 = r7[6];
            if (!(r10 === r8)) { block = 652; continue; }
            r10 = r7[7];
            block = 674; continue;
          case 652:
            r5 = make26980(r5);
            r1 = 6;
            r7[r1] = r8;
            r1 = 7;
            r7[r1] = r5;
            r10 = r5;
          case 674:
            r5 = r7[8];
            if (!(r5 === r18)) { block = 704; continue; }
            r5 = r7[9];
            if (!(r5 === r17)) { block = 704; continue; }
            r5 = r7[10];
            if (!(r5 === r9)) { block = 704; continue; }
            r8 = r7[11];
            block = 754; continue;
          case 704:
            r5 = {width: null, height: null, borderRadius: null};
            r5.width = r9;
            r5.height = r18;
            r5.borderRadius = r17;
            r7[r0] = r18;
            r0 = 9;
            r7[r0] = r17;
            r0 = 10;
            r7[r0] = r9;
            r0 = 11;
            r7[r0] = r5;
            r8 = r5;
          case 754:
            r5 = r7[12];
            if (!(r5 === r11)) { block = 776; continue; }
            r5 = r7[13];
            if (!(r5 === r8)) { block = 776; continue; }
            r9 = r7[14];
            block = 826; continue;
          case 776:
            r5 = r6[25];
            r17 = r5.block;
            r5 = [];
            r5[0] = r17;
            r5[1] = r8;
            r5[2] = r11;
            r0 = 12;
            r7[r0] = r11;
            r0 = 13;
            r7[r0] = r8;
            r0 = 14;
            r7[r0] = r5;
            r9 = r5;
          case 826:
            r8 = r7[15];
            r5 = r15.text;
            if (!(r8 === r5)) { block = 845; continue; }
            r8 = r7[16];
            block = 951; continue;
          case 845:
            r5 = r6[7];
            r17 = r5.jsx;
            r18 = r6[3];
            r11 = r18.View;
            r5 = {pointerEvents: "none", style: null};
            r18 = r18.StyleSheet;
            r19 = r18.absoluteFill;
            r18 = [];
            r18[0] = r19;
            r19 = {backgroundColor: null, opacity: null};
            r20 = r15.text;
            r19.backgroundColor = r20;
            r2 = r6[11];
            r19.opacity = r2;
            r18[1] = r19;
            r5.style = r18;
            r5 = Reflect.apply(r17, r3, [r11, r5]);
            r11 = r15.text;
            r0 = 15;
            r7[r0] = r11;
            r0 = 16;
            r7[r0] = r5;
            r8 = r5;
          case 951:
            r11 = r7[17];
            r5 = r15.text;
            if (!(r11 === r5)) { block = 997; continue; }
            r5 = r7[18];
            if (!(r5 === r14)) { block = 997; continue; }
            r5 = r7[19];
            if (!(r5 === r13)) { block = 997; continue; }
            r5 = r7[20];
            if (!(r5 === r12)) { block = 997; continue; }
            r11 = r7[21];
            block = 1138; continue;
          case 997:
            r5 = null;
            if (!r13) { block = 1095; continue; }
            r5 = null;
            if (r14) { block = 1095; continue; }
            r17 = r6[7];
            r18 = r17.jsx;
            r16 = r16.default;
            r17 = r16.View;
            r16 = {pointerEvents: "none", style: null};
            r19 = r6[25];
            r20 = r19.shine;
            r19 = [];
            r19[0] = r20;
            r20 = {backgroundColor: null, opacity: null};
            r21 = r15.text;
            r20.backgroundColor = r21;
            r2 = r6[12];
            r20.opacity = r2;
            r19[1] = r20;
            r19[2] = r12;
            r16.style = r19;
            r5 = Reflect.apply(r18, r3, [r17, r16]);
          case 1095:
            r15 = r15.text;
            r0 = 17;
            r7[r0] = r15;
            r0 = 18;
            r7[r0] = r14;
            r0 = 19;
            r7[r0] = r13;
            r0 = 20;
            r7[r0] = r12;
            r0 = 21;
            r7[r0] = r5;
            r11 = r5;
          case 1138:
            r5 = r7[22];
            if (!(r5 === r11)) { block = 1176; continue; }
            r5 = r7[23];
            if (!(r5 === r10)) { block = 1176; continue; }
            r5 = r7[24];
            if (!(r5 === r9)) { block = 1176; continue; }
            r5 = r7[25];
            if (!(r5 === r8)) { block = 1176; continue; }
            r5 = r7[26];
            block = 1272; continue;
          case 1176:
            r12 = r6[7];
            r13 = r12.jsxs;
            r6 = r6[3];
            r12 = r6.View;
            r6 = {onLayout: null, style: null, children: null};
            r6.onLayout = r10;
            r6.style = r9;
            r14 = [];
            r14[0] = r8;
            r14[1] = r11;
            r6.children = r14;
            r6 = Reflect.apply(r13, r3, [r12, r6]);
            r0 = 22;
            r7[r0] = r11;
            r0 = 23;
            r7[r0] = r10;
            r0 = 24;
            r7[r0] = r9;
            r0 = 25;
            r7[r0] = r8;
            r0 = 26;
            r7[r0] = r6;
            r5 = r6;
          case 1272:
            return r5;
        }
      }
    }, env);
  }

  // F16434 · StaticLabel
  function make16434(env) {
    return H.capture(function StaticLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r6 = r3[0];
            r2 = r3[1];
            r4 = r2[8];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 8;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r7.text;
            r8 = r7.style;
            r2 = r2[9];
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r6 = r2.colors;
            r7 = r4[0];
            r2 = r6.textMuted;
            if (!(r7 === r2)) { block = 90; continue; }
            r7 = r4[1];
            block = 126; continue;
          case 90:
            r2 = {color: null};
            r9 = r6.textMuted;
            r2.color = r9;
            r6 = r6.textMuted;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r2;
            r7 = r2;
          case 126:
            r2 = r4[2];
            if (!(r2 === r8)) { block = 148; continue; }
            r2 = r4[3];
            if (!(r2 === r7)) { block = 148; continue; }
            r6 = r4[4];
            block = 198; continue;
          case 148:
            r2 = r3[25];
            r9 = r2.staticLabel;
            r2 = [];
            r2[0] = r9;
            r2[1] = r7;
            r2[2] = r8;
            r0 = 2;
            r4[r0] = r8;
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r2;
            r6 = r2;
          case 198:
            r2 = r4[5];
            if (!(r2 === r6)) { block = 220; continue; }
            r2 = r4[6];
            if (!(r2 === r5)) { block = 220; continue; }
            r2 = r4[7];
            block = 286; continue;
          case 220:
            r7 = r3[7];
            r8 = r7.jsx;
            r3 = r3[6];
            r7 = r3.default;
            r3 = {style: null, numberOfLines: 1, children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r3;
            r2 = r3;
          case 286:
            return r2;
        }
      }
    }, env);
  }

  // F16435 · SkeletonCard
  function make16435(env) {
    return H.capture(function SkeletonCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r8 = r3[0];
            r5 = r3[1];
            r4 = r5[8];
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.c;
            r0 = 10;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r2.children;
            r10 = r2.fill;
            r9 = r2.chart;
            r2 = false;
            if (r10 === r1) { block = 63; continue; }
            r2 = r10;
          case 63:
            r7 = false;
            if (r9 === r1) { block = 72; continue; }
            r7 = r9;
          case 72:
            r5 = r5[9];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r5 = r5.colors;
            r9 = null;
            if (!r7) { block = 110; continue; }
            r7 = r3[25];
            r9 = r7.cardChart;
          case 110:
            r8 = null;
            if (!r2) { block = 125; continue; }
            r2 = r3[25];
            r8 = r2.cardFill;
          case 125:
            r7 = r4[0];
            r2 = r5.border;
            if (!(r7 === r2)) { block = 157; continue; }
            r7 = r4[1];
            r2 = r5.cardBg;
            if (!(r7 === r2)) { block = 157; continue; }
            r7 = r4[2];
            block = 214; continue;
          case 157:
            r2 = {backgroundColor: null, borderColor: null};
            r10 = r5.cardBg;
            r2.backgroundColor = r10;
            r10 = r5.border;
            r2.borderColor = r10;
            r10 = r5.border;
            r0 = 0;
            r4[r0] = r10;
            r5 = r5.cardBg;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r2;
            r7 = r2;
          case 214:
            r2 = r4[3];
            if (!(r2 === r9)) { block = 244; continue; }
            r2 = r4[4];
            if (!(r2 === r8)) { block = 244; continue; }
            r2 = r4[5];
            if (!(r2 === r7)) { block = 244; continue; }
            r5 = r4[6];
            block = 304; continue;
          case 244:
            r2 = r3[25];
            r10 = r2.card;
            r2 = [];
            r2[0] = r10;
            r2[1] = r9;
            r2[2] = r8;
            r2[3] = r7;
            r0 = 3;
            r4[r0] = r9;
            r0 = 4;
            r4[r0] = r8;
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r2;
            r5 = r2;
          case 304:
            r2 = r4[7];
            if (!(r2 === r6)) { block = 326; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 326; continue; }
            r2 = r4[9];
            block = 388; continue;
          case 326:
            r7 = r3[7];
            r8 = r7.jsx;
            r3 = r3[3];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r5;
            r3.children = r6;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 7;
            r4[r0] = r6;
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r3;
            r2 = r3;
          case 388:
            return r2;
        }
      }
    }, env);
  }

  // F16436 · KpiCellSkeleton
  function make16436(env) {
    return H.capture(function KpiCellSkeleton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[8];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 9;
            r4 = Reflect.apply(r4, r1, [r0]);
            r8 = r2.label;
            r2 = r2.perRow;
            r0 = 100;
            r0 = r0 / r2;
            r2 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r6 = "%";
            r5 = "";
            r7 = Reflect.apply(r7, r5, [r0, r6]);
            r5 = r4[0];
            if (!(r5 === r7)) { block = 99; continue; }
            r6 = r4[1];
            block = 147; continue;
          case 99:
            r5 = r3[25];
            r9 = r5.kpiCell;
            r5 = [];
            r5[0] = r9;
            r9 = {width: null};
            r9.width = r7;
            r5[1] = r9;
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r5;
            r6 = r5;
          case 147:
            r5 = r4[2];
            if (!(r5 === r8)) { block = 161; continue; }
            r5 = r4[3];
            block = 221; continue;
          case 161:
            r7 = r3[7];
            r10 = r7.jsx;
            r9 = r3[15];
            r7 = {text: null, style: null};
            r7.text = r8;
            r11 = r3[25];
            r11 = r11.kpiLabel;
            r7.style = r11;
            r7 = Reflect.apply(r10, r1, [r9, r7]);
            r0 = 2;
            r4[r0] = r8;
            r0 = 3;
            r4[r0] = r7;
            r5 = r7;
          case 221:
            r8 = r4[4];
            r10 = H.globalValue("Symbol");
            r7 = r10.for;
            r9 = "react.memo_cache_sentinel";
            r7 = Reflect.apply(r7, r10, [r9]);
            if (r8 === r7) { block = 255; continue; }
            r11 = r4[4];
            block = 338; continue;
          case 255:
            r12 = r3[7];
            r10 = r12.jsx;
            r7 = r3[3];
            r8 = r7.View;
            r7 = {style: null, children: null};
            r13 = r3[25];
            r13 = r13.kpiValueBox;
            r7.style = r13;
            r14 = r12.jsx;
            r13 = r3[14];
            r12 = {width: "62%", height: 19, radius: 5};
            r12 = Reflect.apply(r14, r1, [r13, r12]);
            r7.children = r12;
            r7 = Reflect.apply(r10, r1, [r8, r7]);
            r0 = 4;
            r4[r0] = r7;
            r11 = r7;
          case 338:
            r7 = r4[5];
            r8 = H.globalValue("Symbol");
            r2 = r8.for;
            r2 = Reflect.apply(r2, r8, [r9]);
            if (r7 === r2) { block = 368; continue; }
            r10 = r4[5];
            block = 451; continue;
          case 368:
            r9 = r3[7];
            r8 = r9.jsx;
            r2 = r3[3];
            r7 = r2.View;
            r2 = {style: null, children: null};
            r12 = r3[25];
            r12 = r12.kpiSubBox;
            r2.style = r12;
            r13 = r9.jsx;
            r12 = r3[14];
            r9 = {width: "52%", height: 8, radius: 4};
            r9 = Reflect.apply(r13, r1, [r12, r9]);
            r2.children = r9;
            r2 = Reflect.apply(r8, r1, [r7, r2]);
            r0 = 5;
            r4[r0] = r2;
            r10 = r2;
          case 451:
            r2 = r4[6];
            if (!(r2 === r6)) { block = 473; continue; }
            r2 = r4[7];
            if (!(r2 === r5)) { block = 473; continue; }
            r2 = r4[8];
            block = 551; continue;
          case 473:
            r7 = r3[7];
            r8 = r7.jsxs;
            r3 = r3[3];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r6;
            r9 = [];
            r9[0] = r5;
            r9[1] = r11;
            r9[2] = r10;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r5;
            r0 = 8;
            r4[r0] = r3;
            r2 = r3;
          case 551:
            return r2;
        }
      }
    }, env);
  }

  // F16437 · SessionCardSkeleton
  function make16437(env) {
    return H.capture(function SessionCardSkeleton() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = r3[0];
            r2 = r3[1];
            r4 = r2[8];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 7;
            r4 = Reflect.apply(r4, r1, [r0]);
            r2 = r2[9];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r6 = r2.colors;
            r5 = r4[0];
            r2 = r6.border;
            if (!(r5 === r2)) { block = 91; continue; }
            r5 = r4[1];
            r2 = r6.sunkenBg;
            if (!(r5 === r2)) { block = 91; continue; }
            r5 = r4[2];
            block = 172; continue;
          case 91:
            r2 = r3[25];
            r7 = r2.sessionCard;
            r2 = [];
            r2[0] = r7;
            r7 = {borderColor: null, backgroundColor: null};
            r8 = r6.border;
            r7.borderColor = r8;
            r8 = r6.sunkenBg;
            r7.backgroundColor = r8;
            r2[1] = r7;
            r7 = r6.border;
            r0 = 0;
            r4[r0] = r7;
            r6 = r6.sunkenBg;
            r0 = 1;
            r4[r0] = r6;
            r0 = 2;
            r4[r0] = r2;
            r5 = r2;
          case 172:
            r7 = r4[3];
            r2 = globalThis;
            r9 = H.globalValue("Symbol");
            r6 = r9.for;
            r8 = "react.memo_cache_sentinel";
            r6 = Reflect.apply(r6, r9, [r8]);
            if (r7 === r6) { block = 208; continue; }
            r10 = r4[3];
            block = 324; continue;
          case 208:
            r12 = r3[7];
            r9 = r12.jsxs;
            r6 = r3[3];
            r7 = r6.View;
            r6 = {style: null, children: null};
            r11 = r3[25];
            r11 = r11.sessionHead;
            r6.style = r11;
            r13 = r12.jsx;
            r14 = r3[14];
            r11 = {width: "58%", height: 12, radius: 4};
            r13 = Reflect.apply(r13, r1, [r14, r11]);
            r11 = [];
            r11[0] = r13;
            r13 = r12.jsx;
            r12 = {width: 34, height: 10, radius: 4};
            r12 = Reflect.apply(r13, r1, [r14, r12]);
            r11[1] = r12;
            r6.children = r11;
            r6 = Reflect.apply(r9, r1, [r7, r6]);
            r0 = 3;
            r4[r0] = r6;
            r10 = r6;
          case 324:
            r6 = r4[4];
            r7 = H.globalValue("Symbol");
            r2 = r7.for;
            r2 = Reflect.apply(r2, r7, [r8]);
            if (r6 === r2) { block = 354; continue; }
            r9 = r4[4];
            block = 470; continue;
          case 354:
            r11 = r3[7];
            r7 = r11.jsxs;
            r2 = r3[3];
            r6 = r2.View;
            r2 = {style: null, children: null};
            r8 = r3[25];
            r8 = r8.sessionBody;
            r2.style = r8;
            r12 = r11.jsx;
            r13 = r3[14];
            r8 = {width: 28, height: 28, radius: 14};
            r12 = Reflect.apply(r12, r1, [r13, r8]);
            r8 = [];
            r8[0] = r12;
            r12 = r11.jsx;
            r11 = {width: "42%", height: 11, radius: 4};
            r11 = Reflect.apply(r12, r1, [r13, r11]);
            r8[1] = r11;
            r2.children = r8;
            r2 = Reflect.apply(r7, r1, [r6, r2]);
            r0 = 4;
            r4[r0] = r2;
            r9 = r2;
          case 470:
            r2 = r4[5];
            if (!(r2 === r5)) { block = 484; continue; }
            r2 = r4[6];
            block = 551; continue;
          case 484:
            r6 = r3[7];
            r7 = r6.jsxs;
            r3 = r3[3];
            r6 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r5;
            r8 = [];
            r8[0] = r10;
            r8[1] = r9;
            r3.children = r8;
            r3 = Reflect.apply(r7, r1, [r6, r3]);
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r3;
            r2 = r3;
          case 551:
            return r2;
        }
      }
    }, env);
  }

  // F16438 · ModelCardSkeleton
  function make16438(env) {
    return H.capture(function ModelCardSkeleton() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = r3[0];
            r2 = r3[1];
            r4 = r2[8];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 10;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r2[9];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r6 = r6.colors;
            r2 = r2[11];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useT;
            r5 = Reflect.apply(r2, r1, []);
            r7 = r4[0];
            r2 = r6.text;
            if (!(r7 === r2)) { block = 95; continue; }
            r7 = r4[1];
            block = 153; continue;
          case 95:
            r2 = r3[25];
            r8 = r2.cardTitle;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r9 = r6.text;
            r8.color = r9;
            r2[1] = r8;
            r6 = r6.text;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r2;
            r7 = r2;
          case 153:
            r2 = r4[2];
            if (!(r2 === r5)) { block = 167; continue; }
            r6 = r4[3];
            block = 193; continue;
          case 167:
            r2 = "stats.models.title";
            r2 = Reflect.apply(r5, r1, [r2]);
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r2;
            r6 = r2;
          case 193:
            r2 = r4[4];
            if (!(r2 === r7)) { block = 215; continue; }
            r2 = r4[5];
            if (!(r2 === r6)) { block = 215; continue; }
            r5 = r4[6];
            block = 321; continue;
          case 215:
            r10 = r3[7];
            r9 = r10.jsx;
            r2 = r3[3];
            r8 = r2.View;
            r2 = {style: null, children: null};
            r11 = r3[25];
            r11 = r11.cardHead;
            r2.style = r11;
            r12 = r10.jsx;
            r10 = r3[6];
            r11 = r10.default;
            r10 = {style: null, children: null};
            r10.style = r7;
            r10.children = r6;
            r10 = Reflect.apply(r12, r1, [r11, r10]);
            r2.children = r10;
            r2 = Reflect.apply(r9, r1, [r8, r2]);
            r0 = 4;
            r4[r0] = r7;
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r2;
            r5 = r2;
          case 321:
            r6 = r4[7];
            r2 = globalThis;
            r8 = H.globalValue("Symbol");
            r7 = r8.for;
            r2 = "react.memo_cache_sentinel";
            r2 = Reflect.apply(r7, r8, [r2]);
            if (r6 === r2) { block = 357; continue; }
            r9 = r4[7];
            block = 391; continue;
          case 357:
            r7 = [0, 1];
            r6 = r7.map;
            r2 = r3[20];
            r2 = Reflect.apply(r6, r7, [r2]);
            r0 = 7;
            r4[r0] = r2;
            r9 = r2;
          case 391:
            r2 = r4[8];
            if (!(r2 === r5)) { block = 405; continue; }
            r2 = r4[9];
            block = 463; continue;
          case 405:
            r6 = r3[7];
            r7 = r6.jsxs;
            r6 = r3[16];
            r3 = {children: null};
            r8 = [];
            r8[0] = r5;
            r8[1] = r9;
            r3.children = r8;
            r3 = Reflect.apply(r7, r1, [r6, r3]);
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r3;
            r2 = r3;
          case 463:
            return r2;
        }
      }
    }, env);
  }

  // F16439 · _temp
  function make16439(env) {
    return H.capture(function _temp(arg1) {
      const value = env[7];
      const get_jsxs = value.jsxs;
      const value2 = env[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = env[25];
      const get_modelRow = value4.modelRow;
      value3.style = get_modelRow;
      const get_jsxs2 = value.jsxs;
      const get_View2 = value2.View;
      const value5 = {style: null, children: null};
      const get_modelHead = value4.modelHead;
      value5.style = get_modelHead;
      const get_jsx = value.jsx;
      const value6 = env[14];
      const value7 = {width: 22, height: 22, radius: 6, shimmer: false};
      const value8 = get_jsx(value6, value7);
      const value9 = [];
      value9[0] = value8;
      const get_jsx2 = value.jsx;
      const value10 = {width: "38%", height: 12, radius: 4, shimmer: false};
      const value11 = get_jsx2(value6, value10);
      value9[1] = value11;
      const get_jsx3 = value.jsx;
      const value12 = {width: 40, height: 12, radius: 4};
      const value13 = get_jsx3(value6, value12);
      value9[2] = value13;
      value5.children = value9;
      const value14 = get_jsxs2(get_View2, value5);
      const value15 = [];
      value15[0] = value14;
      const get_jsx4 = value.jsx;
      const value16 = {width: "74%", height: 9, radius: 4, shimmer: false, style: null};
      const get_modelMeta = value4.modelMeta;
      value16.style = get_modelMeta;
      const value17 = get_jsx4(value6, value16);
      value15[1] = value17;
      const get_jsx5 = value.jsx;
      const value18 = {width: "100%", height: 3, radius: 2, shimmer: false, style: null};
      const get_modelTrack = value4.modelTrack;
      value18.style = get_modelTrack;
      const value19 = get_jsx5(value6, value18);
      value15[2] = value19;
      value3.children = value15;
      return get_jsxs(get_View, value3, arg1);
    }, env);
  }

  // F16440 · StatsPageSkeleton
  function make16440(env) {
    return H.capture(function StatsPageSkeleton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r29 = env;
            r5 = arg1;
            r17 = r29[0];
            r10 = r29[1];
            r6 = r10[8];
            r2 = void 0;
            r6 = Reflect.apply(r17, r2, [r6]);
            r6 = r6.c;
            r0 = 186;
            r6 = Reflect.apply(r6, r2, [r0]);
            r7 = r5.perRow;
            r5 = r5.wideCharts;
            r0 = 3;
            r14 = r0;
            if (r7 === r2) { block = 63; continue; }
            r14 = r7;
          case 63:
            r7 = H.scope(env);
            r7[0] = r14;
            r18 = false;
            if (r5 === r2) { block = 79; continue; }
            r18 = r5;
          case 79:
            r5 = r10[9];
            r5 = Reflect.apply(r17, r2, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r2, []);
            r12 = r5.colors;
            r7[1] = r12;
            r5 = r10[12];
            r5 = Reflect.apply(r17, r2, [r5]);
            r5 = r5.useExitSuppressed;
            r21 = Reflect.apply(r5, r2, []);
            r5 = r10[10];
            r5 = Reflect.apply(r17, r2, [r5]);
            r5 = r5.useReduceMotionPreference;
            r25 = Reflect.apply(r5, r2, []);
            r7[2] = r25;
            r5 = r10[11];
            r5 = Reflect.apply(r17, r2, [r5]);
            r5 = r5.useT;
            r34 = Reflect.apply(r5, r2, []);
            r7[3] = r34;
            r5 = r6[0];
            if (!(r5 === r34)) { block = 184; continue; }
            r16 = r6[1];
            block = 209; continue;
          case 184:
            r5 = "stats.kpi.sessions";
            r5 = Reflect.apply(r34, r2, [r5]);
            r1 = 0;
            r6[r1] = r34;
            r1 = 1;
            r6[r1] = r5;
            r16 = r5;
          case 209:
            r5 = r6[2];
            if (!(r5 === r34)) { block = 223; continue; }
            r15 = r6[3];
            block = 246; continue;
          case 223:
            r5 = "stats.kpi.billed";
            r5 = Reflect.apply(r34, r2, [r5]);
            r1 = 2;
            r6[r1] = r34;
            r6[r0] = r5;
            r15 = r5;
          case 246:
            r5 = r6[4];
            if (!(r5 === r34)) { block = 260; continue; }
            r13 = r6[5];
            block = 286; continue;
          case 260:
            r5 = "stats.kpi.turns";
            r5 = Reflect.apply(r34, r2, [r5]);
            r0 = 4;
            r6[r0] = r34;
            r0 = 5;
            r6[r0] = r5;
            r13 = r5;
          case 286:
            r5 = r6[6];
            if (!(r5 === r34)) { block = 300; continue; }
            r11 = r6[7];
            block = 326; continue;
          case 300:
            r5 = "stats.kpi.hit";
            r5 = Reflect.apply(r34, r2, [r5]);
            r0 = 6;
            r6[r0] = r34;
            r0 = 7;
            r6[r0] = r5;
            r11 = r5;
          case 326:
            r5 = r6[8];
            if (!(r5 === r34)) { block = 340; continue; }
            r9 = r6[9];
            block = 366; continue;
          case 340:
            r5 = "stats.kpi.active";
            r5 = Reflect.apply(r34, r2, [r5]);
            r0 = 8;
            r6[r0] = r34;
            r0 = 9;
            r6[r0] = r5;
            r9 = r5;
          case 366:
            r5 = r6[10];
            if (!(r5 === r34)) { block = 380; continue; }
            r8 = r6[11];
            block = 406; continue;
          case 380:
            r5 = "stats.kpi.days";
            r5 = Reflect.apply(r34, r2, [r5]);
            r0 = 10;
            r6[r0] = r34;
            r0 = 11;
            r6[r0] = r5;
            r8 = r5;
          case 406:
            r5 = r6[12];
            if (!(r5 === r16)) { block = 460; continue; }
            r5 = r6[13];
            if (!(r5 === r15)) { block = 460; continue; }
            r5 = r6[14];
            if (!(r5 === r13)) { block = 460; continue; }
            r5 = r6[15];
            if (!(r5 === r11)) { block = 460; continue; }
            r5 = r6[16];
            if (!(r5 === r9)) { block = 460; continue; }
            r5 = r6[17];
            if (!(r5 === r8)) { block = 460; continue; }
            r19 = r6[18];
            block = 540; continue;
          case 460:
            r5 = [];
            r5[0] = r16;
            r5[1] = r15;
            r5[2] = r13;
            r5[3] = r11;
            r5[4] = r9;
            r5[5] = r8;
            r0 = 12;
            r6[r0] = r16;
            r0 = 13;
            r6[r0] = r15;
            r0 = 14;
            r6[r0] = r13;
            r0 = 15;
            r6[r0] = r11;
            r0 = 16;
            r6[r0] = r9;
            r0 = 17;
            r6[r0] = r8;
            r0 = 18;
            r6[r0] = r5;
            r19 = r5;
          case 540:
            r9 = r6[19];
            r5 = globalThis;
            r11 = H.globalValue("Symbol");
            r8 = r11.for;
            r16 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r8, r11, [r16]);
            if (r9 === r8) { block = 576; continue; }
            r31 = r6[19];
            block = 596; continue;
          case 576:
            r8 = [26, 18, 34, 22, 52, 74, 44];
            r0 = 19;
            r6[r0] = r8;
            r31 = r8;
          case 596:
            r11 = r29[2];
            r8 = r11.useState;
            r0 = 0;
            r9 = Reflect.apply(r8, r2, [r0]);
            r13 = r9;
            r8 = H.begin(r13);
            r9 = r13;
            step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
            r15 = r8;
            r3 = r15 === r2;
            r20 = void 0;
            if (r3) { block = 640; continue; }
            r20 = r9;
          case 640:
            r7[4] = r20;
            r9 = void 0;
            if (r3) { block = 674; continue; }
            step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
            r15 = r8;
            r4 = r15 === r2;
            r9 = void 0;
            r3 = r4;
            if (r4) { block = 674; continue; }
            r9 = r13;
            r3 = r4;
          case 674:
            r7[5] = r9;
            if (r3) { block = 684; continue; }
            H.close(r8, false);
          case 684:
            r8 = r10[13];
            r8 = Reflect.apply(r17, r2, [r8]);
            r8 = r8.heatMetrics;
            r8 = Reflect.apply(r8, r2, [r20]);
            r32 = r8.weeks;
            r9 = r8.cellSize;
            r7[6] = r9;
            r15 = r8.gap;
            r8 = r29[5];
            r9 = r8.useSharedValue;
            r9 = Reflect.apply(r9, r2, [r0]);
            r7[7] = r9;
            r13 = r6[20];
            if (!(r13 === r25)) { block = 769; continue; }
            r13 = r6[21];
            if (!(r13 === r9)) { block = 769; continue; }
            r23 = r6[22];
            r22 = r6[23];
            block = 820; continue;
          case 769:
            r13 = make26981(r7);
            r24 = [];
            r24[0] = r25;
            r24[1] = r9;
            r0 = 20;
            r6[r0] = r25;
            r0 = 21;
            r6[r0] = r9;
            r0 = 22;
            r6[r0] = r13;
            r0 = 23;
            r6[r0] = r24;
            r22 = r24;
            r23 = r13;
          case 820:
            r13 = r11.default;
            r11 = r13.useEffect;
            r11 = Reflect.apply(r11, r13, [r23, r22]);
            r11 = r6[24];
            if (!(r11 === r21)) { block = 850; continue; }
            r11 = r6[25];
            block = 891; continue;
          case 850:
            r13 = void 0;
            if (r21) { block = 874; continue; }
            r23 = r8.FadeOut;
            r22 = r23.duration;
            r0 = 120;
            r13 = Reflect.apply(r22, r23, [r0]);
          case 874:
            r0 = 24;
            r6[r0] = r21;
            r0 = 25;
            r6[r0] = r13;
            r11 = r13;
          case 891:
            r13 = r6[26];
            if (!(r13 === r19)) { block = 913; continue; }
            r13 = r6[27];
            if (!(r13 === r14)) { block = 913; continue; }
            r21 = r6[28];
            block = 1000; continue;
          case 913:
            r13 = r29[7];
            r23 = r13.jsx;
            r13 = r29[3];
            r22 = r13.View;
            r13 = {style: null, children: null};
            r24 = r29[25];
            r24 = r24.kpiGrid;
            r13.style = r24;
            r25 = r19.map;
            r24 = make26982(r7);
            r24 = Reflect.apply(r25, r19, [r24]);
            r13.children = r24;
            r13 = Reflect.apply(r23, r2, [r22, r13]);
            r0 = 26;
            r6[r0] = r19;
            r0 = 27;
            r6[r0] = r14;
            r0 = 28;
            r6[r0] = r13;
            r21 = r13;
          case 1000:
            r14 = r6[29];
            r13 = r12.border;
            if (!(r14 === r13)) { block = 1019; continue; }
            r23 = r6[30];
            block = 1078; continue;
          case 1019:
            r13 = r29[25];
            r14 = r13.compositionBlock;
            r13 = [];
            r13[0] = r14;
            r14 = {borderTopColor: null};
            r19 = r12.border;
            r14.borderTopColor = r19;
            r13[1] = r14;
            r14 = r12.border;
            r0 = 29;
            r6[r0] = r14;
            r0 = 30;
            r6[r0] = r13;
            r23 = r13;
          case 1078:
            r14 = r6[31];
            r13 = r12.text;
            if (!(r14 === r13)) { block = 1097; continue; }
            r19 = r6[32];
            block = 1156; continue;
          case 1097:
            r13 = r29[25];
            r14 = r13.compositionTitle;
            r13 = [];
            r13[0] = r14;
            r14 = {color: null};
            r22 = r12.text;
            r14.color = r22;
            r13[1] = r14;
            r14 = r12.text;
            r0 = 31;
            r6[r0] = r14;
            r0 = 32;
            r6[r0] = r13;
            r19 = r13;
          case 1156:
            r13 = r6[33];
            if (!(r13 === r34)) { block = 1170; continue; }
            r14 = r6[34];
            block = 1196; continue;
          case 1170:
            r13 = "stats.composition.title";
            r13 = Reflect.apply(r34, r2, [r13]);
            r0 = 33;
            r6[r0] = r34;
            r0 = 34;
            r6[r0] = r13;
            r14 = r13;
          case 1196:
            r13 = r6[35];
            if (!(r13 === r19)) { block = 1218; continue; }
            r13 = r6[36];
            if (!(r13 === r14)) { block = 1218; continue; }
            r22 = r6[37];
            block = 1324; continue;
          case 1218:
            r26 = r29[7];
            r25 = r26.jsx;
            r13 = r29[3];
            r24 = r13.View;
            r13 = {style: null, children: null};
            r27 = r29[25];
            r27 = r27.cardHead;
            r13.style = r27;
            r28 = r26.jsx;
            r26 = r29[6];
            r27 = r26.default;
            r26 = {style: null, children: null};
            r26.style = r19;
            r26.children = r14;
            r26 = Reflect.apply(r28, r2, [r27, r26]);
            r13.children = r26;
            r13 = Reflect.apply(r25, r2, [r24, r13]);
            r0 = 35;
            r6[r0] = r19;
            r0 = 36;
            r6[r0] = r14;
            r0 = 37;
            r6[r0] = r13;
            r22 = r13;
          case 1324:
            r14 = r6[38];
            r13 = r12.text;
            if (!(r14 === r13)) { block = 1346; continue; }
            r14 = r6[39];
            block = 1567; continue;
          case 1346:
            r26 = r29[7];
            r24 = r26.jsx;
            r25 = r29[4];
            r19 = r25.default;
            r13 = {width: null, height: null, children: null};
            r27 = r10[14];
            r27 = Reflect.apply(r17, r2, [r27]);
            r27 = r27.RING_SIZE;
            r13.width = r27;
            r27 = r10[14];
            r27 = Reflect.apply(r17, r2, [r27]);
            r27 = r27.RING_SIZE;
            r13.height = r27;
            r27 = r26.jsx;
            r26 = r25.Circle;
            r25 = {cx: null, cy: null, r: null, stroke: null, strokeOpacity: 0.12, strokeWidth: null, fill: "none"};
            r28 = r10[14];
            r28 = Reflect.apply(r17, r2, [r28]);
            r28 = r28.RING_SIZE;
            r0 = 2;
            r1 = r28 / r0;
            r25.cx = r1;
            r28 = r10[14];
            r28 = Reflect.apply(r17, r2, [r28]);
            r28 = r28.RING_SIZE;
            r0 = r28 / r0;
            r25.cy = r0;
            r28 = r10[14];
            r28 = Reflect.apply(r17, r2, [r28]);
            r28 = r28.RING_RADIUS;
            r25.r = r28;
            r28 = r12.text;
            r25.stroke = r28;
            r28 = r10[14];
            r28 = Reflect.apply(r17, r2, [r28]);
            r28 = r28.RING_STROKE;
            r25.strokeWidth = r28;
            r25 = Reflect.apply(r27, r2, [r26, r25]);
            r13.children = r25;
            r13 = Reflect.apply(r24, r2, [r19, r13]);
            r19 = r12.text;
            r0 = 38;
            r6[r0] = r19;
            r0 = 39;
            r6[r0] = r13;
            r14 = r13;
          case 1567:
            r19 = r6[40];
            r24 = H.globalValue("Symbol");
            r13 = r24.for;
            r13 = Reflect.apply(r13, r24, [r16]);
            if (r19 === r13) { block = 1597; continue; }
            r27 = r6[40];
            block = 1680; continue;
          case 1597:
            r25 = r29[7];
            r24 = r25.jsx;
            r13 = r29[3];
            r19 = r13.View;
            r13 = {style: null, children: null};
            r26 = r29[25];
            r26 = r26.ringCenter;
            r13.style = r26;
            r28 = r25.jsx;
            r26 = r29[14];
            r25 = {width: 30, height: 8, radius: 4};
            r25 = Reflect.apply(r28, r2, [r26, r25]);
            r13.children = r25;
            r13 = Reflect.apply(r24, r2, [r19, r13]);
            r0 = 40;
            r6[r0] = r13;
            r27 = r13;
          case 1680:
            r13 = r6[41];
            if (!(r13 === r14)) { block = 1694; continue; }
            r24 = r6[42];
            block = 1771; continue;
          case 1694:
            r13 = r29[7];
            r25 = r13.jsxs;
            r13 = r29[3];
            r19 = r13.View;
            r13 = {style: null, children: null};
            r26 = r29[25];
            r26 = r26.ringSkeleton;
            r13.style = r26;
            r26 = [];
            r26[0] = r14;
            r26[1] = r27;
            r13.children = r26;
            r13 = Reflect.apply(r25, r2, [r19, r13]);
            r0 = 41;
            r6[r0] = r14;
            r0 = 42;
            r6[r0] = r13;
            r24 = r13;
          case 1771:
            r13 = r6[43];
            if (!(r13 === r34)) { block = 1785; continue; }
            r14 = r6[44];
            block = 1811; continue;
          case 1785:
            r13 = "stats.composition.system";
            r13 = Reflect.apply(r34, r2, [r13]);
            r0 = 43;
            r6[r0] = r34;
            r0 = 44;
            r6[r0] = r13;
            r14 = r13;
          case 1811:
            r19 = r6[45];
            r13 = r12.chartSystem;
            if (!(r19 === r13)) { block = 1839; continue; }
            r13 = r6[46];
            if (!(r13 === r14)) { block = 1839; continue; }
            r26 = r6[47];
            block = 1893; continue;
          case 1839:
            r13 = {key: "system", label: null, color: null};
            r13.label = r14;
            r19 = r12.chartSystem;
            r13.color = r19;
            r19 = r12.chartSystem;
            r0 = 45;
            r6[r0] = r19;
            r0 = 46;
            r6[r0] = r14;
            r0 = 47;
            r6[r0] = r13;
            r26 = r13;
          case 1893:
            r13 = r6[48];
            if (!(r13 === r34)) { block = 1907; continue; }
            r14 = r6[49];
            block = 1933; continue;
          case 1907:
            r13 = "stats.composition.tools";
            r13 = Reflect.apply(r34, r2, [r13]);
            r0 = 48;
            r6[r0] = r34;
            r0 = 49;
            r6[r0] = r13;
            r14 = r13;
          case 1933:
            r19 = r6[50];
            r13 = r12.chartTools;
            if (!(r19 === r13)) { block = 1961; continue; }
            r13 = r6[51];
            if (!(r13 === r14)) { block = 1961; continue; }
            r25 = r6[52];
            block = 2015; continue;
          case 1961:
            r13 = {key: "tools", label: null, color: null};
            r13.label = r14;
            r19 = r12.chartTools;
            r13.color = r19;
            r19 = r12.chartTools;
            r0 = 50;
            r6[r0] = r19;
            r0 = 51;
            r6[r0] = r14;
            r0 = 52;
            r6[r0] = r13;
            r25 = r13;
          case 2015:
            r13 = r6[53];
            if (!(r13 === r34)) { block = 2029; continue; }
            r19 = r6[54];
            block = 2055; continue;
          case 2029:
            r13 = "stats.composition.messages";
            r13 = Reflect.apply(r34, r2, [r13]);
            r0 = 53;
            r6[r0] = r34;
            r0 = 54;
            r6[r0] = r13;
            r19 = r13;
          case 2055:
            r14 = r6[55];
            r13 = r12.chartMessages;
            if (!(r14 === r13)) { block = 2083; continue; }
            r13 = r6[56];
            if (!(r13 === r19)) { block = 2083; continue; }
            r14 = r6[57];
            block = 2137; continue;
          case 2083:
            r13 = {key: "message", label: null, color: null};
            r13.label = r19;
            r27 = r12.chartMessages;
            r13.color = r27;
            r27 = r12.chartMessages;
            r0 = 55;
            r6[r0] = r27;
            r0 = 56;
            r6[r0] = r19;
            r0 = 57;
            r6[r0] = r13;
            r14 = r13;
          case 2137:
            r13 = r6[58];
            if (!(r13 === r26)) { block = 2167; continue; }
            r13 = r6[59];
            if (!(r13 === r25)) { block = 2167; continue; }
            r13 = r6[60];
            if (!(r13 === r14)) { block = 2167; continue; }
            r19 = r6[61];
            block = 2276; continue;
          case 2167:
            r13 = r29[7];
            r28 = r13.jsx;
            r13 = r29[3];
            r27 = r13.View;
            r13 = {style: null, children: null};
            r30 = r29[25];
            r30 = r30.ringLegend;
            r13.style = r30;
            r35 = [];
            r35[0] = r26;
            r35[1] = r25;
            r35[2] = r14;
            r33 = r35.map;
            r30 = r29[24];
            r30 = Reflect.apply(r33, r35, [r30]);
            r13.children = r30;
            r13 = Reflect.apply(r28, r2, [r27, r13]);
            r0 = 58;
            r6[r0] = r26;
            r0 = 59;
            r6[r0] = r25;
            r0 = 60;
            r6[r0] = r14;
            r0 = 61;
            r6[r0] = r13;
            r19 = r13;
          case 2276:
            r13 = r6[62];
            if (!(r13 === r24)) { block = 2298; continue; }
            r13 = r6[63];
            if (!(r13 === r19)) { block = 2298; continue; }
            r14 = r6[64];
            block = 2382; continue;
          case 2298:
            r13 = r29[7];
            r26 = r13.jsxs;
            r13 = r29[3];
            r25 = r13.View;
            r13 = {style: null, children: null};
            r27 = r29[25];
            r27 = r27.ringRow;
            r13.style = r27;
            r27 = [];
            r27[0] = r24;
            r27[1] = r19;
            r13.children = r27;
            r13 = Reflect.apply(r26, r2, [r25, r13]);
            r0 = 62;
            r6[r0] = r24;
            r0 = 63;
            r6[r0] = r19;
            r0 = 64;
            r6[r0] = r13;
            r14 = r13;
          case 2382:
            r13 = r6[65];
            if (!(r13 === r23)) { block = 2412; continue; }
            r13 = r6[66];
            if (!(r13 === r22)) { block = 2412; continue; }
            r13 = r6[67];
            if (!(r13 === r14)) { block = 2412; continue; }
            r19 = r6[68];
            block = 2493; continue;
          case 2412:
            r13 = r29[7];
            r25 = r13.jsxs;
            r13 = r29[3];
            r24 = r13.View;
            r13 = {style: null, children: null};
            r13.style = r23;
            r26 = [];
            r26[0] = r22;
            r26[1] = r14;
            r13.children = r26;
            r13 = Reflect.apply(r25, r2, [r24, r13]);
            r0 = 65;
            r6[r0] = r23;
            r0 = 66;
            r6[r0] = r22;
            r0 = 67;
            r6[r0] = r14;
            r0 = 68;
            r6[r0] = r13;
            r19 = r13;
          case 2493:
            r13 = r6[69];
            if (!(r13 === r21)) { block = 2515; continue; }
            r13 = r6[70];
            if (!(r13 === r19)) { block = 2515; continue; }
            r14 = r6[71];
            block = 2580; continue;
          case 2515:
            r13 = r29[7];
            r23 = r13.jsxs;
            r22 = r29[16];
            r13 = {children: null};
            r24 = [];
            r24[0] = r21;
            r24[1] = r19;
            r13.children = r24;
            r13 = Reflect.apply(r23, r2, [r22, r13]);
            r0 = 69;
            r6[r0] = r21;
            r0 = 70;
            r6[r0] = r19;
            r0 = 71;
            r6[r0] = r13;
            r14 = r13;
          case 2580:
            r23 = null;
            if (!r18) { block = 2595; continue; }
            r13 = r29[25];
            r23 = r13.chartHalf;
          case 2595:
            r19 = r6[72];
            r13 = r12.text;
            if (!(r19 === r13)) { block = 2614; continue; }
            r24 = r6[73];
            block = 2673; continue;
          case 2614:
            r13 = r29[25];
            r19 = r13.cardTitle;
            r13 = [];
            r13[0] = r19;
            r19 = {color: null};
            r22 = r12.text;
            r19.color = r22;
            r13[1] = r19;
            r19 = r12.text;
            r0 = 72;
            r6[r0] = r19;
            r0 = 73;
            r6[r0] = r13;
            r24 = r13;
          case 2673:
            r13 = r6[74];
            if (!(r13 === r34)) { block = 2687; continue; }
            r19 = r6[75];
            block = 2713; continue;
          case 2687:
            r13 = "stats.chart.daily";
            r13 = Reflect.apply(r34, r2, [r13]);
            r0 = 74;
            r6[r0] = r34;
            r0 = 75;
            r6[r0] = r13;
            r19 = r13;
          case 2713:
            r13 = r6[76];
            if (!(r13 === r24)) { block = 2735; continue; }
            r13 = r6[77];
            if (!(r13 === r19)) { block = 2735; continue; }
            r22 = r6[78];
            block = 2797; continue;
          case 2735:
            r13 = r29[7];
            r26 = r13.jsx;
            r13 = r29[6];
            r25 = r13.default;
            r13 = {style: null, children: null};
            r13.style = r24;
            r13.children = r19;
            r13 = Reflect.apply(r26, r2, [r25, r13]);
            r0 = 76;
            r6[r0] = r24;
            r0 = 77;
            r6[r0] = r19;
            r0 = 78;
            r6[r0] = r13;
            r22 = r13;
          case 2797:
            r19 = r6[79];
            r13 = r12.accent;
            if (!(r19 === r13)) { block = 2816; continue; }
            r30 = r6[80];
            block = 2909; continue;
          case 2816:
            r13 = r29[7];
            r24 = r13.jsx;
            r13 = r29[3];
            r19 = r13.View;
            r13 = {style: null};
            r25 = r29[25];
            r26 = r25.legendDot;
            r25 = [];
            r25[0] = r26;
            r26 = {backgroundColor: null};
            r27 = r12.accent;
            r26.backgroundColor = r27;
            r25[1] = r26;
            r13.style = r25;
            r13 = Reflect.apply(r24, r2, [r19, r13]);
            r19 = r12.accent;
            r0 = 79;
            r6[r0] = r19;
            r0 = 80;
            r6[r0] = r13;
            r30 = r13;
          case 2909:
            r13 = r6[81];
            if (!(r13 === r34)) { block = 2923; continue; }
            r19 = r6[82];
            block = 2949; continue;
          case 2923:
            r13 = "stats.chart.input";
            r13 = Reflect.apply(r34, r2, [r13]);
            r0 = 81;
            r6[r0] = r34;
            r0 = 82;
            r6[r0] = r13;
            r19 = r13;
          case 2949:
            r13 = r6[83];
            if (!(r13 === r19)) { block = 2963; continue; }
            r28 = r6[84];
            block = 3023; continue;
          case 2963:
            r13 = r29[7];
            r25 = r13.jsx;
            r24 = r29[15];
            r13 = {text: null, style: null};
            r13.text = r19;
            r26 = r29[25];
            r26 = r26.legendLabel;
            r13.style = r26;
            r13 = Reflect.apply(r25, r2, [r24, r13]);
            r0 = 83;
            r6[r0] = r19;
            r0 = 84;
            r6[r0] = r13;
            r28 = r13;
          case 3023:
            r19 = r6[85];
            r13 = r12.textMuted;
            if (!(r19 === r13)) { block = 3042; continue; }
            r27 = r6[86];
            block = 3135; continue;
          case 3042:
            r13 = r29[7];
            r24 = r13.jsx;
            r13 = r29[3];
            r19 = r13.View;
            r13 = {style: null};
            r25 = r29[25];
            r26 = r25.legendDot;
            r25 = [];
            r25[0] = r26;
            r26 = {backgroundColor: null};
            r33 = r12.textMuted;
            r26.backgroundColor = r33;
            r25[1] = r26;
            r13.style = r25;
            r13 = Reflect.apply(r24, r2, [r19, r13]);
            r19 = r12.textMuted;
            r0 = 85;
            r6[r0] = r19;
            r0 = 86;
            r6[r0] = r13;
            r27 = r13;
          case 3135:
            r13 = r6[87];
            if (!(r13 === r34)) { block = 3149; continue; }
            r19 = r6[88];
            block = 3175; continue;
          case 3149:
            r13 = "stats.chart.cache";
            r13 = Reflect.apply(r34, r2, [r13]);
            r0 = 87;
            r6[r0] = r34;
            r0 = 88;
            r6[r0] = r13;
            r19 = r13;
          case 3175:
            r13 = r6[89];
            if (!(r13 === r19)) { block = 3189; continue; }
            r26 = r6[90];
            block = 3249; continue;
          case 3189:
            r13 = r29[7];
            r25 = r13.jsx;
            r24 = r29[15];
            r13 = {text: null, style: null};
            r13.text = r19;
            r33 = r29[25];
            r33 = r33.legendLabel;
            r13.style = r33;
            r13 = Reflect.apply(r25, r2, [r24, r13]);
            r0 = 89;
            r6[r0] = r19;
            r0 = 90;
            r6[r0] = r13;
            r26 = r13;
          case 3249:
            r19 = r6[91];
            r13 = r12.primary;
            if (!(r19 === r13)) { block = 3268; continue; }
            r25 = r6[92];
            block = 3361; continue;
          case 3268:
            r13 = r29[7];
            r24 = r13.jsx;
            r13 = r29[3];
            r19 = r13.View;
            r13 = {style: null};
            r33 = r29[25];
            r35 = r33.legendDot;
            r33 = [];
            r33[0] = r35;
            r35 = {backgroundColor: null};
            r36 = r12.primary;
            r35.backgroundColor = r36;
            r33[1] = r35;
            r13.style = r33;
            r13 = Reflect.apply(r24, r2, [r19, r13]);
            r19 = r12.primary;
            r0 = 91;
            r6[r0] = r19;
            r0 = 92;
            r6[r0] = r13;
            r25 = r13;
          case 3361:
            r13 = r6[93];
            if (!(r13 === r34)) { block = 3375; continue; }
            r19 = r6[94];
            block = 3401; continue;
          case 3375:
            r13 = "stats.chart.output";
            r13 = Reflect.apply(r34, r2, [r13]);
            r0 = 93;
            r6[r0] = r34;
            r0 = 94;
            r6[r0] = r13;
            r19 = r13;
          case 3401:
            r13 = r6[95];
            if (!(r13 === r19)) { block = 3415; continue; }
            r24 = r6[96];
            block = 3475; continue;
          case 3415:
            r13 = r29[7];
            r35 = r13.jsx;
            r33 = r29[15];
            r13 = {text: null, style: null};
            r13.text = r19;
            r36 = r29[25];
            r36 = r36.legendLabel;
            r13.style = r36;
            r13 = Reflect.apply(r35, r2, [r33, r13]);
            r0 = 95;
            r6[r0] = r19;
            r0 = 96;
            r6[r0] = r13;
            r24 = r13;
          case 3475:
            r13 = r6[97];
            if (!(r13 === r30)) { block = 3532; continue; }
            r13 = r6[98];
            if (!(r13 === r28)) { block = 3532; continue; }
            r13 = r6[99];
            if (!(r13 === r27)) { block = 3532; continue; }
            r13 = r6[100];
            if (!(r13 === r26)) { block = 3532; continue; }
            r13 = r6[101];
            if (!(r13 === r25)) { block = 3532; continue; }
            r13 = r6[102];
            if (!(r13 === r24)) { block = 3532; continue; }
            r19 = r6[103];
            block = 3660; continue;
          case 3532:
            r13 = r29[7];
            r35 = r13.jsxs;
            r13 = r29[3];
            r33 = r13.View;
            r13 = {style: null, children: null};
            r36 = r29[25];
            r36 = r36.legendRow;
            r13.style = r36;
            r36 = [];
            r36[0] = r30;
            r36[1] = r28;
            r36[2] = r27;
            r36[3] = r26;
            r36[4] = r25;
            r36[5] = r24;
            r13.children = r36;
            r13 = Reflect.apply(r35, r2, [r33, r13]);
            r0 = 97;
            r6[r0] = r30;
            r0 = 98;
            r6[r0] = r28;
            r0 = 99;
            r6[r0] = r27;
            r0 = 100;
            r6[r0] = r26;
            r0 = 101;
            r6[r0] = r25;
            r0 = 102;
            r6[r0] = r24;
            r0 = 103;
            r6[r0] = r13;
            r19 = r13;
          case 3660:
            r13 = r6[104];
            if (!(r13 === r22)) { block = 3682; continue; }
            r13 = r6[105];
            if (!(r13 === r19)) { block = 3682; continue; }
            r24 = r6[106];
            block = 3766; continue;
          case 3682:
            r13 = r29[7];
            r26 = r13.jsxs;
            r13 = r29[3];
            r25 = r13.View;
            r13 = {style: null, children: null};
            r27 = r29[25];
            r27 = r27.cardHead;
            r13.style = r27;
            r27 = [];
            r27[0] = r22;
            r27[1] = r19;
            r13.children = r27;
            r13 = Reflect.apply(r26, r2, [r25, r13]);
            r0 = 104;
            r6[r0] = r22;
            r0 = 105;
            r6[r0] = r19;
            r0 = 106;
            r6[r0] = r13;
            r24 = r13;
          case 3766:
            r19 = null;
            if (!r18) { block = 3781; continue; }
            r13 = r29[25];
            r19 = r13.chartRowFill;
          case 3781:
            r13 = r6[107];
            if (!(r13 === r19)) { block = 3795; continue; }
            r22 = r6[108];
            block = 3834; continue;
          case 3795:
            r13 = r29[25];
            r25 = r13.chartRow;
            r13 = [];
            r13[0] = r25;
            r13[1] = r19;
            r0 = 107;
            r6[r0] = r19;
            r0 = 108;
            r6[r0] = r13;
            r22 = r13;
          case 3834:
            r19 = r6[109];
            r25 = H.globalValue("Symbol");
            r13 = r25.for;
            r13 = Reflect.apply(r13, r25, [r16]);
            if (r19 === r13) { block = 3867; continue; }
            r30 = r6[109];
            block = 4008; continue;
          case 3867:
            r27 = r29[7];
            r25 = r27.jsxs;
            r13 = r29[3];
            r19 = r13.View;
            r13 = {style: null, children: null};
            r26 = r29[25];
            r26 = r26.chartAxis;
            r13.style = r26;
            r28 = r27.jsx;
            r33 = r29[14];
            r26 = {width: 30, height: 8, radius: 3, shimmer: false};
            r28 = Reflect.apply(r28, r2, [r33, r26]);
            r26 = [];
            r26[0] = r28;
            r35 = r27.jsx;
            r28 = {width: 30, height: 8, radius: 3, shimmer: false};
            r28 = Reflect.apply(r35, r2, [r33, r28]);
            r26[1] = r28;
            r28 = r27.jsx;
            r27 = {width: 18, height: 8, radius: 3, shimmer: false};
            r27 = Reflect.apply(r28, r2, [r33, r27]);
            r26[2] = r27;
            r13.children = r26;
            r13 = Reflect.apply(r25, r2, [r19, r13]);
            r0 = 109;
            r6[r0] = r13;
            r30 = r13;
          case 4008:
            r19 = r6[110];
            r25 = H.globalValue("Symbol");
            r13 = r25.for;
            r13 = Reflect.apply(r13, r25, [r16]);
            if (r19 === r13) { block = 4038; continue; }
            r28 = r6[110];
            block = 4110; continue;
          case 4038:
            r13 = r29[7];
            r25 = r13.jsx;
            r13 = r29[3];
            r19 = r13.View;
            r13 = {style: null, children: null};
            r26 = r29[25];
            r26 = r26.chartPlot;
            r13.style = r26;
            r27 = r31.map;
            r26 = r29[23];
            r26 = Reflect.apply(r27, r31, [r26]);
            r13.children = r26;
            r13 = Reflect.apply(r25, r2, [r19, r13]);
            r0 = 110;
            r6[r0] = r13;
            r28 = r13;
          case 4110:
            r13 = r6[111];
            if (!(r13 === r22)) { block = 4124; continue; }
            r19 = r6[112];
            block = 4191; continue;
          case 4124:
            r13 = r29[7];
            r26 = r13.jsxs;
            r13 = r29[3];
            r25 = r13.View;
            r13 = {style: null, children: null};
            r13.style = r22;
            r27 = [];
            r27[0] = r30;
            r27[1] = r28;
            r13.children = r27;
            r13 = Reflect.apply(r26, r2, [r25, r13]);
            r0 = 111;
            r6[r0] = r22;
            r0 = 112;
            r6[r0] = r13;
            r19 = r13;
          case 4191:
            r22 = r6[113];
            r25 = H.globalValue("Symbol");
            r13 = r25.for;
            r13 = Reflect.apply(r13, r25, [r16]);
            if (r22 === r13) { block = 4221; continue; }
            r28 = r6[113];
            block = 4301; continue;
          case 4221:
            r13 = r29[7];
            r25 = r13.jsx;
            r13 = r29[3];
            r22 = r13.View;
            r13 = {style: null, children: null};
            r26 = r29[25];
            r26 = r26.chartFoot;
            r13.style = r26;
            r30 = [0, 1, 2, 3, 4, 5, 6];
            r27 = r30.map;
            r26 = r29[22];
            r26 = Reflect.apply(r27, r30, [r26]);
            r13.children = r26;
            r13 = Reflect.apply(r25, r2, [r22, r13]);
            r0 = 113;
            r6[r0] = r13;
            r28 = r13;
          case 4301:
            r13 = r6[114];
            if (!(r13 === r24)) { block = 4331; continue; }
            r13 = r6[115];
            if (!(r13 === r19)) { block = 4331; continue; }
            r13 = r6[116];
            if (!(r13 === r18)) { block = 4331; continue; }
            r22 = r6[117];
            block = 4411; continue;
          case 4331:
            r13 = r29[7];
            r26 = r13.jsxs;
            r25 = r29[16];
            r13 = {fill: null, chart: true, children: null};
            r13.fill = r18;
            r27 = [];
            r27[0] = r24;
            r27[1] = r19;
            r27[2] = r28;
            r13.children = r27;
            r13 = Reflect.apply(r26, r2, [r25, r13]);
            r0 = 114;
            r6[r0] = r24;
            r0 = 115;
            r6[r0] = r19;
            r0 = 116;
            r6[r0] = r18;
            r0 = 117;
            r6[r0] = r13;
            r22 = r13;
          case 4411:
            r13 = r6[118];
            if (!(r13 === r23)) { block = 4433; continue; }
            r13 = r6[119];
            if (!(r13 === r22)) { block = 4433; continue; }
            r19 = r6[120];
            block = 4495; continue;
          case 4433:
            r13 = r29[7];
            r25 = r13.jsx;
            r13 = r29[3];
            r24 = r13.View;
            r13 = {style: null, children: null};
            r13.style = r23;
            r13.children = r22;
            r13 = Reflect.apply(r25, r2, [r24, r13]);
            r0 = 118;
            r6[r0] = r23;
            r0 = 119;
            r6[r0] = r22;
            r0 = 120;
            r6[r0] = r13;
            r19 = r13;
          case 4495:
            r22 = r6[121];
            r13 = r12.text;
            if (!(r22 === r13)) { block = 4514; continue; }
            r33 = r6[122];
            block = 4573; continue;
          case 4514:
            r13 = r29[25];
            r22 = r13.cardTitle;
            r13 = [];
            r13[0] = r22;
            r22 = {color: null};
            r23 = r12.text;
            r22.color = r23;
            r13[1] = r22;
            r22 = r12.text;
            r0 = 121;
            r6[r0] = r22;
            r0 = 122;
            r6[r0] = r13;
            r33 = r13;
          case 4573:
            r24 = r29[3];
            r23 = r24.View;
            r31 = r29[25];
            r13 = r6[123];
            if (!(r13 === r20)) { block = 4600; continue; }
            r22 = r6[124];
            block = 4622; continue;
          case 4600:
            r13 = make26983(r7);
            r0 = 123;
            r6[r0] = r20;
            r0 = 124;
            r6[r0] = r13;
            r22 = r13;
          case 4622:
            r13 = r10[13];
            r13 = Reflect.apply(r17, r2, [r13]);
            r13 = r13.HEAT_LABEL_WIDTH;
            r20 = r13 + r15;
            r13 = r6[125];
            if (!(r13 === r20)) { block = 4655; continue; }
            r25 = r6[126];
            block = 4700; continue;
          case 4655:
            r26 = r31.monthRow;
            r13 = [];
            r13[0] = r26;
            r26 = {marginLeft: null};
            r26.marginLeft = r20;
            r13[1] = r26;
            r0 = 125;
            r6[r0] = r20;
            r0 = 126;
            r6[r0] = r13;
            r25 = r13;
          case 4700:
            r20 = r6[127];
            r26 = H.globalValue("Symbol");
            r13 = r26.for;
            r13 = Reflect.apply(r13, r26, [r16]);
            if (r20 === r13) { block = 4734; continue; }
            r35 = r6[127];
            r30 = r6[128];
            block = 4804; continue;
          case 4734:
            r20 = r29[7];
            r26 = r20.jsx;
            r27 = r29[14];
            r13 = {width: 40, height: 9, radius: 3, shimmer: false};
            r13 = Reflect.apply(r26, r2, [r27, r13]);
            r26 = r20.jsx;
            r20 = {width: 40, height: 9, radius: 3, shimmer: false};
            r20 = Reflect.apply(r26, r2, [r27, r20]);
            r0 = 127;
            r6[r0] = r13;
            r0 = 128;
            r6[r0] = r20;
            r30 = r20;
            r35 = r13;
          case 4804:
            r13 = r6[129];
            if (!(r13 === r25)) { block = 4818; continue; }
            r20 = r6[130];
            block = 4881; continue;
          case 4818:
            r13 = r29[7];
            r27 = r13.jsxs;
            r26 = r24.View;
            r13 = {style: null, children: null};
            r13.style = r25;
            r28 = [];
            r28[0] = r35;
            r28[1] = r30;
            r13.children = r28;
            r13 = Reflect.apply(r27, r2, [r26, r13]);
            r0 = 129;
            r6[r0] = r25;
            r0 = 130;
            r6[r0] = r13;
            r20 = r13;
          case 4881:
            r27 = r24.View;
            r13 = r6[131];
            if (!(r13 === r15)) { block = 4900; continue; }
            r28 = r6[132];
            block = 4945; continue;
          case 4900:
            r25 = r31.weekdayCol;
            r13 = [];
            r13[0] = r25;
            r25 = {marginRight: null};
            r25.marginRight = r15;
            r13[1] = r25;
            r0 = 131;
            r6[r0] = r15;
            r0 = 132;
            r6[r0] = r13;
            r28 = r13;
          case 4945:
            r26 = [0, 1, 2, 3, 4, 5, 6];
            r25 = r26.map;
            r13 = make26984(r7);
            r25 = Reflect.apply(r25, r26, [r13]);
            r13 = r6[133];
            if (!(r13 === r28)) { block = 4990; continue; }
            r13 = r6[134];
            if (!(r13 === r25)) { block = 4990; continue; }
            r26 = r6[135];
            block = 5048; continue;
          case 4990:
            r13 = r29[7];
            r35 = r13.jsx;
            r30 = r24.View;
            r13 = {style: null, children: null};
            r13.style = r28;
            r13.children = r25;
            r13 = Reflect.apply(r35, r2, [r30, r13]);
            r0 = 133;
            r6[r0] = r28;
            r0 = 134;
            r6[r0] = r25;
            r0 = 135;
            r6[r0] = r13;
            r26 = r13;
          case 5048:
            r30 = r24.View;
            r13 = r6[136];
            if (!(r13 === r15)) { block = 5067; continue; }
            r28 = r6[137];
            block = 5112; continue;
          case 5067:
            r25 = r31.heatColumns;
            r13 = [];
            r13[0] = r25;
            r25 = {columnGap: null};
            r25.columnGap = r15;
            r13[1] = r25;
            r0 = 136;
            r6[r0] = r15;
            r0 = 137;
            r6[r0] = r13;
            r28 = r13;
          case 5112:
            r35 = H.globalValue("Array");
            r25 = r35.from;
            r15 = {length: null};
            r15.length = r32;
            r13 = make26985(r7);
            r15 = Reflect.apply(r25, r35, [r15, r13]);
            r13 = r6[138];
            if (!(r13 === r30)) { block = 5174; continue; }
            r13 = r6[139];
            if (!(r13 === r28)) { block = 5174; continue; }
            r13 = r6[140];
            if (!(r13 === r15)) { block = 5174; continue; }
            r25 = r6[141];
            block = 5234; continue;
          case 5174:
            r13 = r29[7];
            r35 = r13.jsx;
            r13 = {style: null, children: null};
            r13.style = r28;
            r13.children = r15;
            r13 = Reflect.apply(r35, r2, [r30, r13]);
            r0 = 138;
            r6[r0] = r30;
            r0 = 139;
            r6[r0] = r28;
            r0 = 140;
            r6[r0] = r15;
            r0 = 141;
            r6[r0] = r13;
            r25 = r13;
          case 5234:
            r13 = r6[142];
            if (!(r13 === r27)) { block = 5278; continue; }
            r15 = r6[143];
            r13 = r31.heatGridRow;
            if (!(r15 === r13)) { block = 5278; continue; }
            r13 = r6[144];
            if (!(r13 === r26)) { block = 5278; continue; }
            r13 = r6[145];
            if (!(r13 === r25)) { block = 5278; continue; }
            r15 = r6[146];
            block = 5369; continue;
          case 5278:
            r13 = r29[7];
            r28 = r13.jsxs;
            r13 = {style: null, children: null};
            r30 = r31.heatGridRow;
            r13.style = r30;
            r30 = [];
            r30[0] = r26;
            r30[1] = r25;
            r13.children = r30;
            r13 = Reflect.apply(r28, r2, [r27, r13]);
            r0 = 142;
            r6[r0] = r27;
            r27 = r31.heatGridRow;
            r0 = 143;
            r6[r0] = r27;
            r0 = 144;
            r6[r0] = r26;
            r0 = 145;
            r6[r0] = r25;
            r0 = 146;
            r6[r0] = r13;
            r15 = r13;
          case 5369:
            r13 = r6[147];
            if (!(r13 === r23)) { block = 5421; continue; }
            r25 = r6[148];
            r13 = r31.heatGrid;
            if (!(r25 === r13)) { block = 5421; continue; }
            r13 = r6[149];
            if (!(r13 === r22)) { block = 5421; continue; }
            r13 = r6[150];
            if (!(r13 === r20)) { block = 5421; continue; }
            r13 = r6[151];
            if (!(r13 === r15)) { block = 5421; continue; }
            r26 = r6[152];
            block = 5527; continue;
          case 5421:
            r13 = r29[7];
            r25 = r13.jsxs;
            r13 = {style: null, onLayout: null, children: null};
            r27 = r31.heatGrid;
            r13.style = r27;
            r13.onLayout = r22;
            r27 = [];
            r27[0] = r20;
            r27[1] = r15;
            r13.children = r27;
            r13 = Reflect.apply(r25, r2, [r23, r13]);
            r0 = 147;
            r6[r0] = r23;
            r23 = r31.heatGrid;
            r0 = 148;
            r6[r0] = r23;
            r0 = 149;
            r6[r0] = r22;
            r0 = 150;
            r6[r0] = r20;
            r0 = 151;
            r6[r0] = r15;
            r0 = 152;
            r6[r0] = r13;
            r26 = r13;
          case 5527:
            r13 = r6[153];
            if (!(r13 === r34)) { block = 5541; continue; }
            r20 = r6[154];
            block = 5567; continue;
          case 5541:
            r13 = "stats.heat.less";
            r13 = Reflect.apply(r34, r2, [r13]);
            r0 = 153;
            r6[r0] = r34;
            r0 = 154;
            r6[r0] = r13;
            r20 = r13;
          case 5567:
            r13 = r6[155];
            if (!(r13 === r20)) { block = 5581; continue; }
            r15 = r6[156];
            block = 5637; continue;
          case 5581:
            r13 = r29[7];
            r23 = r13.jsx;
            r22 = r29[15];
            r13 = {text: null, style: null};
            r13.text = r20;
            r25 = r31.legendLabel;
            r13.style = r25;
            r13 = Reflect.apply(r23, r2, [r22, r13]);
            r0 = 155;
            r6[r0] = r20;
            r0 = 156;
            r6[r0] = r13;
            r15 = r13;
          case 5637:
            r20 = r6[157];
            r13 = r12.accent;
            if (!(r20 === r13)) { block = 5656; continue; }
            r13 = r6[158];
            block = 5708; continue;
          case 5656:
            r10 = r10[13];
            r10 = Reflect.apply(r17, r2, [r10]);
            r17 = r10.HEAT_TIER_OPACITY;
            r10 = r17.map;
            r7 = make26986(r7);
            r7 = Reflect.apply(r10, r17, [r7]);
            r10 = r12.accent;
            r0 = 157;
            r6[r0] = r10;
            r0 = 158;
            r6[r0] = r7;
            r13 = r7;
          case 5708:
            r7 = r6[159];
            if (!(r7 === r34)) { block = 5722; continue; }
            r17 = r6[160];
            block = 5748; continue;
          case 5722:
            r7 = "stats.heat.more";
            r7 = Reflect.apply(r34, r2, [r7]);
            r0 = 159;
            r6[r0] = r34;
            r0 = 160;
            r6[r0] = r7;
            r17 = r7;
          case 5748:
            r7 = r6[161];
            if (!(r7 === r17)) { block = 5762; continue; }
            r10 = r6[162];
            block = 5818; continue;
          case 5762:
            r7 = r29[7];
            r22 = r7.jsx;
            r20 = r29[15];
            r7 = {text: null, style: null};
            r7.text = r17;
            r23 = r31.legendLabel;
            r7.style = r23;
            r7 = Reflect.apply(r22, r2, [r20, r7]);
            r0 = 161;
            r6[r0] = r17;
            r0 = 162;
            r6[r0] = r7;
            r10 = r7;
          case 5818:
            r17 = r6[163];
            r20 = H.globalValue("Symbol");
            r7 = r20.for;
            r7 = Reflect.apply(r7, r20, [r16]);
            if (r17 === r7) { block = 5848; continue; }
            r23 = r6[163];
            block = 5897; continue;
          case 5848:
            r7 = r29[7];
            r20 = r7.jsx;
            r17 = r29[14];
            r7 = {width: 78, height: 8, radius: 4, style: null};
            r22 = r31.heatTotal;
            r7.style = r22;
            r7 = Reflect.apply(r20, r2, [r17, r7]);
            r0 = 163;
            r6[r0] = r7;
            r23 = r7;
          case 5897:
            r7 = r6[164];
            if (!(r7 === r15)) { block = 5927; continue; }
            r7 = r6[165];
            if (!(r7 === r13)) { block = 5927; continue; }
            r7 = r6[166];
            if (!(r7 === r10)) { block = 5927; continue; }
            r25 = r6[167];
            block = 6018; continue;
          case 5927:
            r7 = r29[7];
            r20 = r7.jsxs;
            r17 = r24.View;
            r7 = {style: null, children: null};
            r22 = r31.heatFoot;
            r7.style = r22;
            r22 = [];
            r22[0] = r15;
            r22[1] = r13;
            r22[2] = r10;
            r22[3] = r23;
            r7.children = r22;
            r7 = Reflect.apply(r20, r2, [r17, r7]);
            r0 = 164;
            r6[r0] = r15;
            r0 = 165;
            r6[r0] = r13;
            r0 = 166;
            r6[r0] = r10;
            r0 = 167;
            r6[r0] = r7;
            r25 = r7;
          case 6018:
            r10 = r6[168];
            r13 = H.globalValue("Symbol");
            r7 = r13.for;
            r7 = Reflect.apply(r7, r13, [r16]);
            if (r10 === r7) { block = 6048; continue; }
            r13 = r6[168];
            block = 6079; continue;
          case 6048:
            r7 = r29[7];
            r15 = r7.jsx;
            r10 = r29[19];
            r7 = {};
            r7 = Reflect.apply(r15, r2, [r10, r7]);
            r0 = 168;
            r6[r0] = r7;
            r13 = r7;
          case 6079:
            r10 = r6[169];
            r7 = r12.border;
            if (!(r10 === r7)) { block = 6111; continue; }
            r10 = r6[170];
            r7 = r12.cardBg;
            if (!(r10 === r7)) { block = 6111; continue; }
            r10 = r6[171];
            block = 6196; continue;
          case 6111:
            r15 = r31.card;
            r7 = [];
            r7[0] = r15;
            r15 = r31.sessionsCard;
            r7[1] = r15;
            r15 = {backgroundColor: null, borderColor: null};
            r17 = r12.cardBg;
            r15.backgroundColor = r17;
            r17 = r12.border;
            r15.borderColor = r17;
            r7[2] = r15;
            r15 = r12.border;
            r0 = 169;
            r6[r0] = r15;
            r15 = r12.cardBg;
            r0 = 170;
            r6[r0] = r15;
            r0 = 171;
            r6[r0] = r7;
            r10 = r7;
          case 6196:
            r15 = r6[172];
            r7 = r12.text;
            if (!(r15 === r7)) { block = 6215; continue; }
            r17 = r6[173];
            block = 6270; continue;
          case 6215:
            r15 = r31.sessionsTitle;
            r7 = [];
            r7[0] = r15;
            r15 = {color: null};
            r20 = r12.text;
            r15.color = r20;
            r7[1] = r15;
            r12 = r12.text;
            r0 = 172;
            r6[r0] = r12;
            r0 = 173;
            r6[r0] = r7;
            r17 = r7;
          case 6270:
            r7 = r6[174];
            if (!(r7 === r34)) { block = 6284; continue; }
            r12 = r6[175];
            block = 6310; continue;
          case 6284:
            r7 = "stats.sessions.title";
            r7 = Reflect.apply(r34, r2, [r7]);
            r0 = 174;
            r6[r0] = r34;
            r0 = 175;
            r6[r0] = r7;
            r12 = r7;
          case 6310:
            r7 = r6[176];
            if (!(r7 === r17)) { block = 6332; continue; }
            r7 = r6[177];
            if (!(r7 === r12)) { block = 6332; continue; }
            r15 = r6[178];
            block = 6394; continue;
          case 6332:
            r7 = r29[7];
            r22 = r7.jsx;
            r7 = r29[6];
            r20 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r17;
            r7.children = r12;
            r7 = Reflect.apply(r22, r2, [r20, r7]);
            r0 = 176;
            r6[r0] = r17;
            r0 = 177;
            r6[r0] = r12;
            r0 = 178;
            r6[r0] = r7;
            r15 = r7;
          case 6394:
            r12 = r6[179];
            r17 = H.globalValue("Symbol");
            r7 = r17.for;
            r7 = Reflect.apply(r7, r17, [r16]);
            if (r12 === r7) { block = 6424; continue; }
            r23 = r6[179];
            block = 6463; continue;
          case 6424:
            r7 = r29[7];
            r17 = r7.jsx;
            r12 = r29[14];
            r7 = {width: 34, height: 12, radius: 4};
            r7 = Reflect.apply(r17, r2, [r12, r7]);
            r0 = 179;
            r6[r0] = r7;
            r23 = r7;
          case 6463:
            r7 = r6[180];
            if (!(r7 === r15)) { block = 6477; continue; }
            r7 = r6[181];
            block = 6546; continue;
          case 6477:
            r12 = r29[7];
            r20 = r12.jsxs;
            r17 = r24.View;
            r12 = {style: null, children: null};
            r22 = r31.sessionsHead;
            r12.style = r22;
            r22 = [];
            r22[0] = r15;
            r22[1] = r23;
            r12.children = r22;
            r12 = Reflect.apply(r20, r2, [r17, r12]);
            r0 = 180;
            r6[r0] = r15;
            r0 = 181;
            r6[r0] = r12;
            r7 = r12;
          case 6546:
            r12 = r6[182];
            r15 = H.globalValue("Symbol");
            r5 = r15.for;
            r5 = Reflect.apply(r5, r15, [r16]);
            if (r12 === r5) { block = 6576; continue; }
            r20 = r6[182];
            block = 6610; continue;
          case 6576:
            r15 = [0, 1, 2];
            r12 = r15.map;
            r5 = r29[21];
            r5 = Reflect.apply(r12, r15, [r5]);
            r0 = 182;
            r6[r0] = r5;
            r20 = r5;
          case 6610:
            r5 = r6[183];
            if (!(r5 === r10)) { block = 6632; continue; }
            r5 = r6[184];
            if (!(r5 === r7)) { block = 6632; continue; }
            r12 = r6[185];
            block = 6702; continue;
          case 6632:
            r5 = r29[7];
            r16 = r5.jsxs;
            r15 = r24.View;
            r5 = {style: null, children: null};
            r5.style = r10;
            r17 = [];
            r17[0] = r7;
            r17[1] = r20;
            r5.children = r17;
            r5 = Reflect.apply(r16, r2, [r15, r5]);
            r0 = 183;
            r6[r0] = r10;
            r0 = 184;
            r6[r0] = r7;
            r0 = 185;
            r6[r0] = r5;
            r12 = r5;
          case 6702:
            r30 = r29[7];
            r7 = r30.jsx;
            r5 = r29[8];
            r6 = r5.Provider;
            r5 = {value: null, children: null};
            r5.value = r9;
            r10 = r30.jsxs;
            r8 = r8.default;
            r9 = r8.View;
            r8 = {exiting: null, children: null};
            r8.exiting = r11;
            r11 = [];
            r11[0] = r14;
            r16 = r30.jsxs;
            r15 = r24.View;
            r17 = null;
            if (!r18) { block = 6785; continue; }
            r17 = r31.chartPair;
          case 6785:
            r14 = {style: null, children: null};
            r14.style = r17;
            r17 = [];
            r17[0] = r19;
            r20 = r30.jsx;
            r19 = r24.View;
            r21 = null;
            if (!r18) { block = 6824; continue; }
            r21 = r31.chartHalf;
          case 6824:
            r18 = {style: null, children: null};
            r18.style = r21;
            r23 = r30.jsxs;
            r22 = r29[16];
            r21 = {chart: true, children: null};
            r28 = r30.jsx;
            r27 = r24.View;
            r24 = {style: null, children: null};
            r31 = r31.cardHead;
            r24.style = r31;
            r31 = r30.jsx;
            r29 = r29[6];
            r30 = r29.default;
            r29 = {style: null, children: null};
            r29.style = r33;
            r33 = {count: null};
            r33.count = r32;
            r32 = "stats.heat.title";
            r32 = Reflect.apply(r34, r2, [r32, r33]);
            r29.children = r32;
            r29 = Reflect.apply(r31, r2, [r30, r29]);
            r24.children = r29;
            r27 = Reflect.apply(r28, r2, [r27, r24]);
            r24 = [];
            r24[0] = r27;
            r24[1] = r26;
            r24[2] = r25;
            r21.children = r24;
            r21 = Reflect.apply(r23, r2, [r22, r21]);
            r18.children = r21;
            r18 = Reflect.apply(r20, r2, [r19, r18]);
            r17[1] = r18;
            r14.children = r17;
            r14 = Reflect.apply(r16, r2, [r15, r14]);
            r11[1] = r14;
            r11[2] = r13;
            r11[3] = r12;
            r8.children = r11;
            r8 = Reflect.apply(r10, r2, [r9, r8]);
            r5.children = r8;
            r5 = Reflect.apply(r7, r2, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F16441 · _temp5
  function make16441(env) {
    return H.capture(function _temp5(arg1) {
      const value = env[7];
      const get_jsx = value.jsx;
      const value2 = env[18];
      const value3 = {};
      return get_jsx(value2, value3, arg1);
    }, env);
  }

  // F16442 · _temp4
  function make16442(env) {
    return H.capture(function _temp4(arg1) {
      const value = env[7];
      const get_jsx = value.jsx;
      const value2 = env[14];
      const value3 = {width: 26, height: 8, radius: 4, shimmer: false};
      return get_jsx(value2, value3, arg1);
    }, env);
  }

  // F16443 · _temp3
  function make16443(env) {
    return H.capture(function _temp3(arg1, arg2) {
      const value = env[7];
      const get_jsx = value.jsx;
      const value2 = env[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = env[25];
      const get_barColumn = value4.barColumn;
      value3.style = get_barColumn;
      const get_jsx2 = value.jsx;
      const value5 = env[14];
      const value6 = {width: "72%", height: null, radius: 3, shimmer: false};
      value6.height = arg1;
      const value7 = get_jsx2(value5, value6);
      value3.children = value7;
      return get_jsx(get_View, value3, arg2);
    }, env);
  }

  // F16444 · _temp2
  function make16444(env) {
    return H.capture(function _temp2(arg1) {
      const value = env[7];
      const get_jsxs = value.jsxs;
      const value2 = env[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = env[25];
      const get_ringLegendRow = value4.ringLegendRow;
      value3.style = get_ringLegendRow;
      const get_jsxs2 = value.jsxs;
      const get_View2 = value2.View;
      const value5 = {style: null, children: null};
      const get_ringLegendHead = value4.ringLegendHead;
      value5.style = get_ringLegendHead;
      const get_jsx = value.jsx;
      const get_View3 = value2.View;
      const value6 = {style: null};
      const get_legendDot = value4.legendDot;
      const value7 = [];
      value7[0] = get_legendDot;
      const value8 = {backgroundColor: null};
      const get_color = arg1.color;
      value8.backgroundColor = get_color;
      value7[1] = value8;
      value6.style = value7;
      const value9 = get_jsx(get_View3, value6);
      const value10 = [];
      value10[0] = value9;
      const get_jsx2 = value.jsx;
      const value11 = env[15];
      const value12 = {text: null, style: null};
      const get_label = arg1.label;
      value12.text = get_label;
      const get_ringLegendLabel = value4.ringLegendLabel;
      value12.style = get_ringLegendLabel;
      const value13 = get_jsx2(value11, value12);
      value10[1] = value13;
      const get_jsx3 = value.jsx;
      const value14 = env[14];
      const value15 = {width: 28, height: 16, radius: 4};
      const value16 = get_jsx3(value14, value15);
      value10[2] = value16;
      const get_jsx4 = value.jsx;
      const get_View4 = value2.View;
      const value17 = {style: null, children: null};
      const get_ringLegendTokens = value4.ringLegendTokens;
      value17.style = get_ringLegendTokens;
      const get_jsx5 = value.jsx;
      const value18 = {width: 48, height: 14, radius: 4};
      const value19 = get_jsx5(value14, value18);
      value17.children = value19;
      const value20 = get_jsx4(get_View4, value17);
      value10[3] = value20;
      value5.children = value10;
      const value21 = get_jsxs2(get_View2, value5);
      const value22 = [];
      value22[0] = value21;
      const get_jsx6 = value.jsx;
      const value23 = {width: "100%", height: 5, radius: 3, shimmer: false};
      const value24 = get_jsx6(value14, value23);
      value22[1] = value24;
      value3.children = value22;
      const get_key = arg1.key;
      return get_jsxs(get_View, value3, get_key);
    }, env);
  }

  // F26979 · t4
  function make26979(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[0];
      if (r3) {
        r3 = r2[1];
        if (!(r3)) {
          r3 = r2[2];
          r1 = void 0;
          if (!(r3)) {
            r3 = H.scope(env);
            r4 = globalThis;
            r5 = H.globalValue("setTimeout");
            r0 = 0;
            r4 = make33979(r2);
            r4 = Reflect.apply(r5, r1, [r4, r0]);
            r3[0] = r4;
            r3 = make33980(r3);
            return r3;
          }
          return r1;
        }
      }
      r2 = r2[4];
      r0 = 0;
      r2.value = r0;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26980 · t6
  function make26980(env) {
    return H.capture(function t6(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r2 = r2.nativeEvent;
      r2 = r2.layout;
      r3 = r2.width;
      r0 = 0;
      if (!(!(r3 > r0))) {
        r2 = env;
        r2 = r2[3];
        r2.value = r3;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26981 · t11
  function make26981(env) {
    return H.capture(function t11() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[2];
      if (!(r3)) {
        r3 = H.scope(env);
        r4 = globalThis;
        r5 = H.globalValue("setTimeout");
        r0 = 0;
        r1 = void 0;
        r4 = make33982(r2);
        r4 = Reflect.apply(r5, r1, [r4, r0]);
        r3[0] = r4;
        r3 = make33983(r3);
        return r3;
      }
      r2 = r2[7];
      r0 = 0;
      r2.value = r0;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26982
  function make26982(env) {
    return H.capture(function fn26982(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[17];
      const value3 = {label: null, perRow: null};
      value3.label = arg1;
      const value4 = env[0];
      value3.perRow = value4;
      return get_jsx(value2, value3, arg1);
    }, env);
  }

  // F26983 · t57
  function make26983(env) {
    return H.capture(function t57(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r2 = r2.nativeEvent;
      r2 = r2.layout;
      r3 = r2.width;
      r0 = 0;
      if (!(!(r3 > r0))) {
        r2 = env;
        r4 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.abs;
        r4 = r2[4];
        r4 = r3 - r4;
        r4 = Reflect.apply(r5, r6, [r4]);
        r0 = 1;
        if (!(!(r4 > r0))) {
          r2 = r2[5];
          r1 = void 0;
          r2 = Reflect.apply(r2, r1, [r3]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26984
  function make26984(env) {
    return H.capture(function fn26984(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r10 = env;
      r5 = arg1;
      r7 = env.p;
      r8 = r7[7];
      r4 = r8.jsx;
      r2 = r7[3];
      r3 = r2.View;
      r2 = {style: null, children: null};
      r11 = r7[25];
      r9 = r11.weekdaySlot;
      r6 = [];
      r6[0] = r9;
      r9 = {height: null};
      r12 = r10[6];
      r9.height = r12;
      r6[1] = r9;
      r2.style = r6;
      r9 = [0, 2, 4];
      r6 = r9.includes;
      r9 = Reflect.apply(r6, r9, [r5]);
      r6 = null;
      if (r9) {
        r9 = r8.jsx;
        r7 = r7[6];
        r8 = r7.default;
        r7 = {style: null, children: null};
        r12 = r11.weekdayLabel;
        r11 = [];
        r11[0] = r12;
        r12 = {color: null};
        r13 = r10[1];
        r13 = r13.textMuted;
        r12.color = r13;
        r11[1] = r12;
        r7.style = r11;
        r11 = r10[3];
        r0 = 1;
        r13 = r5 + r0;
        r10 = globalThis;
        r10 = H.globalValue("HermesInternal");
        r12 = r10.concat;
        r10 = "stats.weekday.";
        r10 = Reflect.apply(r12, r10, [r13]);
        r1 = void 0;
        r10 = Reflect.apply(r11, r1, [r10]);
        r7.children = r10;
        r6 = Reflect.apply(r9, r1, [r8, r7]);
      }
      r2.children = r6;
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r3, r2, r5]);
      return r2;
    }, env);
  }

  // F26985
  function make26985(env) {
    return H.capture(function fn26985(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[25];
      const get_heatColumn = value4.heatColumn;
      value3.style = get_heatColumn;
      const value5 = [0, 1, 2, 3, 4, 5, 6];
      const get_map = value5.map;
      const value6 = make33984(env);
      const value7 = Reflect.apply(get_map, value5, [value6]);
      value3.children = value7;
      return get_jsx(get_View, value3, arg2);
    }, env);
  }

  // F26986
  function make26986(env) {
    return H.capture(function fn26986(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null};
      const value4 = get_p[25];
      const get_heatSwatch = value4.heatSwatch;
      const value5 = [];
      value5[0] = get_heatSwatch;
      const value6 = {backgroundColor: null, opacity: null};
      const value7 = env[1];
      const get_accent = value7.accent;
      value6.backgroundColor = get_accent;
      value6.opacity = arg1;
      value5[1] = value6;
      value3.style = value5;
      return get_jsx(get_View, value3, arg1);
    }, env);
  }

  // F33979
  function make33979(env) {
    return H.capture(function fn33979() {
      const value = env[4];
      value.value = 0;
      const get_p = env.p;
      const value2 = get_p[5];
      const get_withRepeat = value2.withRepeat;
      const get_withTiming = value2.withTiming;
      const value3 = {duration: null, easing: null};
      const value4 = get_p[9];
      value3.duration = value4;
      const get_Easing = value2.Easing;
      const get_linear = get_Easing.linear;
      value3.easing = get_linear;
      const value5 = get_withTiming(1, value3);
      const value6 = -1;
      const value7 = get_withRepeat(value5, value6, false);
      value.value = value7;
      return void 0;
    }, env);
  }

  // F33980
  function make33980(env) {
    return H.capture(function fn33980() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F33981 · StatsSkeletonTsx1
  function make33981(env) {
    return H.capture(function StatsSkeletonTsx1() {
      var r0, r1, r2, r3, r4, r5, r6;
      r2 = env;
      r1 = r2[0];
      r6 = r1.value;
      r1 = r2[1];
      if (!(r1)) {
        r3 = r2[2];
        r5 = r3.value;
      } else {
        r5 = r1.value;
      }
      r1 = {width: null, transform: null};
      r4 = r2[3];
      r2 = r6 * r4;
      r1.width = r2;
      r3 = {translateX: null};
      r2 = -r6;
      r2 = r2 * r4;
      r5 = r5 * r6;
      r0 = 1;
      r4 = r0 + r4;
      r0 = r5 * r4;
      r0 = r2 + r0;
      r3.translateX = r0;
      r2 = [];
      r2[0] = r3;
      r1.transform = r2;
      return r1;
    }, env);
  }

  // F33982
  function make33982(env) {
    return H.capture(function fn33982() {
      const value = env[7];
      value.value = 0;
      const get_p = env.p;
      const value2 = get_p[5];
      const get_withRepeat = value2.withRepeat;
      const get_withTiming = value2.withTiming;
      const value3 = {duration: null, easing: null};
      const value4 = get_p[9];
      value3.duration = value4;
      const get_Easing = value2.Easing;
      const get_linear = get_Easing.linear;
      value3.easing = get_linear;
      const value5 = get_withTiming(1, value3);
      const value6 = -1;
      const value7 = get_withRepeat(value5, value6, false);
      value.value = value7;
      return void 0;
    }, env);
  }

  // F33983
  function make33983(env) {
    return H.capture(function fn33983() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F33984
  function make33984(env) {
    return H.capture(function fn33984(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[14];
      const value3 = {width: null, height: null, radius: 3, shimmer: false};
      const value4 = env[6];
      value3.width = value4;
      value3.height = value4;
      return get_jsx(value2, value3, arg1);
    }, env);
  }

  return make2374(void 0);
};
