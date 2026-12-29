// Metro 2371 · StatsCompositionSection
module.exports = function(H) {
  // F2372
  function make2372(env) {
    return H.capture(function module2371(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r6 = H.scope(env);
      r12 = metroRequire;
      r6[0] = r12;
      r7 = exports;
      r11 = dependencies;
      r6[1] = r11;
      r5 = make16419(r6);
      r6[10] = r5;
      r2 = void 0;
      r5 = make16420(r2);
      r6[15] = r5;
      r5 = make16422(r6);
      r6[26] = r5;
      r5 = make16423(r2);
      r6[27] = r5;
      r5 = make16424(r6);
      r6[28] = r5;
      r5 = make16425(r6);
      r6[29] = r5;
      r5 = make16427(r2);
      r6[30] = r5;
      r5 = make16428(r6);
      r6[37] = r5;
      r5 = make16430(r2);
      r6[40] = r5;
      r5 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r9, r10, [r7, r8, r5]);
      r7.StatsBarChart = r2;
      r5 = make16429(r6);
      r7.StatsCompositionSection = r5;
      r7.StatsHeatmap = r2;
      r5 = r11[0];
      r9 = Reflect.apply(r12, r2, [r5]);
      r8 = r9.default;
      r5 = r11[1];
      r5 = Reflect.apply(r12, r2, [r5]);
      r5 = Reflect.apply(r8, r9, [r5]);
      r6[2] = r5;
      r8 = r11[2];
      r10 = Reflect.apply(r12, r2, [r8]);
      r6[3] = r10;
      r8 = r11[0];
      r13 = Reflect.apply(r12, r2, [r8]);
      r9 = r13.default;
      r8 = r11[3];
      r8 = Reflect.apply(r12, r2, [r8]);
      r9 = Reflect.apply(r9, r13, [r8]);
      r6[4] = r9;
      r8 = r11[0];
      r14 = Reflect.apply(r12, r2, [r8]);
      r13 = r14.default;
      r8 = r11[4];
      r8 = Reflect.apply(r12, r2, [r8]);
      r8 = Reflect.apply(r13, r14, [r8]);
      r6[5] = r8;
      r13 = r11[5];
      r15 = Reflect.apply(r12, r2, [r13]);
      r14 = r15.default;
      r13 = r11[6];
      r13 = Reflect.apply(r12, r2, [r13]);
      r13 = Reflect.apply(r14, r15, [r13]);
      r6[6] = r13;
      r13 = r11[7];
      r13 = Reflect.apply(r12, r2, [r13]);
      r6[7] = r13;
      r13 = r9.default;
      r9 = r13.createAnimatedComponent;
      r8 = r8.Circle;
      r8 = Reflect.apply(r9, r13, [r8]);
      r6[8] = r8;
      r8 = {code: "(function StatsChartsTsx1(){let[progress]=this.__closure;return{opacity:Math.min(1,Math.max(0,progress.value)),transform:[{scaleY:Math.max(0,progress.value)}]};})"};
      r6[9] = r8;
      r0 = 36;
      r6[11] = r0;
      r0 = 9;
      r6[12] = r0;
      r0 = 100;
      r6[13] = r0;
      r8 = [0, 0.5, 1];
      r6[14] = r8;
      r13 = r5.default;
      r9 = r13.memo;
      r8 = make16421(r6);
      r8 = Reflect.apply(r9, r13, [r8]);
      r7.StatsBarChart = r8;
      r0 = 86400000;
      r6[16] = r0;
      r0 = 26;
      r6[17] = r0;
      r8 = ["stats.weekday.1", "stats.weekday.2", "stats.weekday.3", "stats.weekday.4", "stats.weekday.5", "stats.weekday.6", "stats.weekday.7"];
      r6[18] = r8;
      r8 = [0, 2, 4];
      r6[19] = r8;
      r8 = make16431(r6);
      r6[20] = r8;
      r1 = 240;
      r6[21] = r1;
      r6[22] = r0;
      r0 = 12;
      r6[23] = r0;
      r0 = 552;
      r6[24] = r0;
      r8 = {code: "(function StatsChartsTsx2(){let[sweep,HEAT_SWEEP_MS,delayMs,HEAT_FADE_MS]=this.__closure;const elapsed=sweep.value*HEAT_SWEEP_MS;return{opacity:Math.min(1,Math.max(0,(elapsed-delayMs)/HEAT_FADE_MS))};})"};
      r6[25] = r8;
      r9 = r5.default;
      r8 = r9.memo;
      r5 = make16426(r6);
      r5 = Reflect.apply(r8, r9, [r5]);
      r7.StatsHeatmap = r5;
      r0 = 720;
      r6[31] = r0;
      r0 = 0.03;
      r6[32] = r0;
      r7 = [];
      r5 = {code: "(function sweepEasing_StatsChartsTsx3(t){let[easedProgress]=this.__closure;return t>=1?1:easedProgress(t);})"};
      r7[0] = r5;
      r5 = r11[19];
      r5 = Reflect.apply(r12, r2, [r5]);
      r5 = r5.easedProgress;
      r7[1] = r5;
      r5 = H.scope(env);
      r5[0] = r2;
      r13 = r7;
      r8 = H.begin(r13);
      r7 = r13;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r3 = r7 === r2;
      r7 = void 0;
      if (!(r3)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
        r14 = r8;
        r4 = r14 === r2;
        r9 = void 0;
        r3 = r4;
        if (!(r4)) {
          r9 = r13;
          r3 = r4;
        }
      }
      r5[0] = r9;
      if (!(r3)) {
        H.close(r8, false);
      }
      r5 = make26976(r5);
      r8 = [];
      r8[0] = r9;
      r5.__closure = r8;
      r0 = 5085357324299.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r6[33] = r5;
      r5 = {code: "(function StatsChartsTsx4(){let[sweep]=this.__closure;return sweep.value;})"};
      r6[34] = r5;
      r5 = {code: "(function StatsChartsTsx5(value_0,previous){let[SWEEP_JS_STEP,runOnJS,applyProgress]=this.__closure;if(value_0>=1||previous===null||value_0-previous>=SWEEP_JS_STEP){runOnJS(applyProgress)(value_0>=1?1:value_0);}})"};
      r6[35] = r5;
      r5 = {code: "(function StatsChartsTsx6(){let[spanFrom,spanTo,sweep,_temp2,_temp3,targetTotal,ringArcs,index,RING_CIRCUMFERENCE]=this.__closure;const from=spanFrom.value;const to=spanTo.value;const eased=sweep.value;const values=to.map(function(goal,i){return from[i]+(goal-from[i])*eased;});const fromSum=from.reduce(_temp2,0);const frameSum=values.reduce(_temp3,0);const total=fromSum>0?frameSum:targetTotal;const next=ringArcs(values,total)[index];return{strokeWidth:next.strokeWidth,strokeOpacity:next.visible?1:0,strokeDasharray:[next.length,RING_CIRCUMFERENCE-next.length],strokeDashoffset:next.offset};})"};
      r6[36] = r5;
      r8 = [];
      r5 = {code: "(function _temp3_StatsChartsTsx7(sum_0,value_0){return sum_0+value_0;})"};
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r3 = r7 === r2;
      r7 = void 0;
      if (!(r3)) {
        r7 = r8;
      }
      if (!(r3)) {
        H.close(r5, false);
      }
      r5 = make26977(r2);
      r0 = 1764559131452.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r6[38] = r5;
      r8 = [];
      r5 = {code: "(function _temp2_StatsChartsTsx8(sum,value){return sum+value;})"};
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r3 = r7 === r2;
      r7 = void 0;
      if (!(r3)) {
        r7 = r8;
      }
      if (!(r3)) {
        H.close(r5, false);
      }
      r5 = make26978(r2);
      r0 = 13024306617970.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r6[39] = r5;
      r8 = r10.StyleSheet;
      r7 = r8.create;
      r5 = {barOrigin: null, heatCell: null, card: null, cardHead: null, cardTitle: null, legendItem: null, legendDot: null, legendLabel: null, legendTiny: null, emptyHint: null, chartRow: null, chartRowFill: null, cardFill: null, yAxis: null, yTick: null, plotArea: null, gridLine: null, bars: null, barColumn: null, stack: null, barWide: null, barDense: null, zeroBar: null, legendRow: null, footAxisWrap: null, footAxis: null, footAxisDense: null, windowNote: null, axisLabel: null, axisCell: null, heatBody: null, monthRow: null, monthLabel: null, heatGridRow: null, weekdayCol: null, weekdayLabel: null, heatColumns: null, heatColumn: null, heatFoot: null, heatLegend: null, heatSwatch: null, heatTotal: null, ringBody: null, ringBox: null, ringCenter: null, ringCaption: null, ringValue: null, ringLegend: null, ringLegendRow: null, ringLegendHead: null, ringLegendLabel: null, ringLegendValue: null, ringLegendTokens: null, ringBarTrack: null, ringBarFill: null};
      r9 = {transformOrigin: "bottom"};
      r5.barOrigin = r9;
      r9 = {borderRadius: 2};
      r5.heatCell = r9;
      r9 = {marginTop: 10, borderWidth: null, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 14, paddingVertical: 12};
      r10 = r10.StyleSheet;
      r10 = r10.hairlineWidth;
      r9.borderWidth = r10;
      r5.card = r9;
      r9 = {flexDirection: "row", alignItems: "center", gap: 8};
      r5.cardHead = r9;
      r9 = {flex: 1, minWidth: 0, fontSize: 13, fontWeight: "600", lineHeight: 18};
      r5.cardTitle = r9;
      r9 = {flexDirection: "row", alignItems: "center", gap: 2};
      r5.legendItem = r9;
      r9 = {width: 6, height: 6, borderRadius: 3};
      r5.legendDot = r9;
      r9 = {fontSize: 10, lineHeight: 14};
      r5.legendLabel = r9;
      r9 = {fontSize: 10, lineHeight: 13};
      r5.legendTiny = r9;
      r9 = {fontSize: 11, lineHeight: 15, paddingTop: 10, paddingBottom: 2};
      r5.emptyHint = r9;
      r9 = {flexDirection: "row", marginTop: 12};
      r5.chartRow = r9;
      r9 = {flex: 1, marginBottom: 0};
      r5.chartRowFill = r9;
      r9 = {flex: 1};
      r5.cardFill = r9;
      r9 = {width: 46, marginRight: 6};
      r5.yAxis = r9;
      r9 = {position: "absolute", right: 0, width: 46, textAlign: "right", fontSize: 10, lineHeight: 12, fontVariant: null};
      r10 = ["tabular-nums"];
      r9.fontVariant = r10;
      r5.yTick = r9;
      r9 = {flex: 1, minWidth: 0};
      r5.plotArea = r9;
      r9 = {position: "absolute", left: 0, right: 0, height: 1};
      r5.gridLine = r9;
      r9 = {flex: 1, flexDirection: "row", alignItems: "flex-end", height: "100%"};
      r5.bars = r9;
      r9 = {flex: 1, height: "100%", alignItems: "center", justifyContent: "flex-end"};
      r5.barColumn = r9;
      r9 = {overflow: "hidden", borderTopLeftRadius: 2, borderTopRightRadius: 2};
      r5.stack = r9;
      r9 = {width: "100%", maxWidth: 22};
      r5.barWide = r9;
      r9 = {width: "100%", maxWidth: 6};
      r5.barDense = r9;
      r9 = {height: 2, borderRadius: 1};
      r5.zeroBar = r9;
      r9 = {flexDirection: "row", alignItems: "center", columnGap: 10};
      r5.legendRow = r9;
      r9 = {marginTop: 6};
      r5.footAxisWrap = r9;
      r9 = {flex: 1, minWidth: 0, flexDirection: "row", columnGap: 6};
      r5.footAxis = r9;
      r9 = {flex: 1, minWidth: 0, flexDirection: "row", justifyContent: "space-between"};
      r5.footAxisDense = r9;
      r9 = {marginTop: 2, fontSize: 10, lineHeight: 14, textAlign: "right"};
      r5.windowNote = r9;
      r9 = {fontSize: 10, lineHeight: 13, fontVariant: null};
      r10 = ["tabular-nums"];
      r9.fontVariant = r10;
      r5.axisLabel = r9;
      r9 = {flex: 1, textAlign: "center"};
      r5.axisCell = r9;
      r9 = {marginTop: 8};
      r5.heatBody = r9;
      r9 = {height: null, marginLeft: null};
      r10 = r11[17];
      r10 = Reflect.apply(r12, r2, [r10]);
      r10 = r10.HEAT_MONTH_HEIGHT;
      r9.height = r10;
      r10 = r11[17];
      r10 = Reflect.apply(r12, r2, [r10]);
      r13 = r10.HEAT_LABEL_WIDTH;
      r10 = r11[17];
      r10 = Reflect.apply(r12, r2, [r10]);
      r10 = r10.HEAT_GAP;
      r10 = r13 + r10;
      r9.marginLeft = r10;
      r5.monthRow = r9;
      r9 = {position: "absolute", top: 0, width: 40, fontSize: 10, lineHeight: null};
      r10 = r11[17];
      r10 = Reflect.apply(r12, r2, [r10]);
      r10 = r10.HEAT_MONTH_HEIGHT;
      r9.lineHeight = r10;
      r5.monthLabel = r9;
      r9 = {flexDirection: "row"};
      r5.heatGridRow = r9;
      r9 = {width: null, rowGap: null};
      r10 = r11[17];
      r10 = Reflect.apply(r12, r2, [r10]);
      r10 = r10.HEAT_LABEL_WIDTH;
      r9.width = r10;
      r10 = r11[17];
      r10 = Reflect.apply(r12, r2, [r10]);
      r10 = r10.HEAT_GAP;
      r9.rowGap = r10;
      r5.weekdayCol = r9;
      r9 = {width: null, fontSize: 10, lineHeight: null};
      r10 = r11[17];
      r10 = Reflect.apply(r12, r2, [r10]);
      r10 = r10.HEAT_LABEL_WIDTH;
      r9.width = r10;
      r10 = r11[21];
      r10 = Reflect.apply(r12, r2, [r10]);
      r10 = r10.HEAT_CELL_MIN;
      r9.lineHeight = r10;
      r5.weekdayLabel = r9;
      r9 = {flexDirection: "row"};
      r5.heatColumns = r9;
      r9 = {rowGap: null};
      r10 = r11[17];
      r10 = Reflect.apply(r12, r2, [r10]);
      r10 = r10.HEAT_GAP;
      r9.rowGap = r10;
      r5.heatColumn = r9;
      r9 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8, marginTop: 10};
      r5.heatFoot = r9;
      r9 = {flexDirection: "row", alignItems: "center", gap: 3};
      r5.heatLegend = r9;
      r9 = {width: 9, height: 9, borderRadius: 2};
      r5.heatSwatch = r9;
      r9 = {fontSize: 10, lineHeight: 14, fontVariant: null};
      r10 = ["tabular-nums"];
      r9.fontVariant = r10;
      r5.heatTotal = r9;
      r9 = {flexDirection: "row", alignItems: "center", columnGap: 16, marginTop: 12, paddingBottom: 2};
      r5.ringBody = r9;
      r9 = {width: null, height: null, alignItems: "center", justifyContent: "center"};
      r10 = r11[20];
      r10 = Reflect.apply(r12, r2, [r10]);
      r10 = r10.RING_SIZE;
      r9.width = r10;
      r10 = r11[20];
      r10 = Reflect.apply(r12, r2, [r10]);
      r10 = r10.RING_SIZE;
      r9.height = r10;
      r5.ringBox = r9;
      r9 = {position: "absolute", left: 0, right: 0, top: 0, bottom: 0, alignItems: "center", justifyContent: "center"};
      r5.ringCenter = r9;
      r9 = {fontSize: 10, lineHeight: 12};
      r5.ringCaption = r9;
      r9 = {fontSize: 14, fontWeight: "700", lineHeight: 17, maxWidth: null};
      r10 = r11[20];
      r10 = Reflect.apply(r12, r2, [r10]);
      r10 = r10.RING_SIZE;
      r11 = r11[20];
      r11 = Reflect.apply(r12, r2, [r11]);
      r11 = r11.RING_STROKE;
      r0 = 2;
      r0 = r11 * r0;
      r0 = r10 - r0;
      r9.maxWidth = r0;
      r5.ringValue = r9;
      r9 = {flex: 1, minWidth: 0, gap: 9};
      r5.ringLegend = r9;
      r9 = {gap: 4};
      r5.ringLegendRow = r9;
      r9 = {flexDirection: "row", alignItems: "center", gap: 5};
      r5.ringLegendHead = r9;
      r9 = {flex: 1, minWidth: 0, fontSize: 11.5, lineHeight: 16};
      r5.ringLegendLabel = r9;
      r9 = {fontSize: 12, fontWeight: "600", lineHeight: 16, fontVariant: null};
      r10 = ["tabular-nums"];
      r9.fontVariant = r10;
      r5.ringLegendValue = r9;
      r9 = {width: 56, textAlign: "right", fontSize: 10.5, lineHeight: 14, fontVariant: null};
      r10 = ["tabular-nums"];
      r9.fontVariant = r10;
      r5.ringLegendTokens = r9;
      r9 = {height: 5, borderRadius: 3, overflow: "hidden"};
      r5.ringBarTrack = r9;
      r9 = {height: "100%", borderRadius: 3};
      r5.ringBarFill = r9;
      r5 = Reflect.apply(r7, r8, [r5]);
      r6[41] = r5;
      return r2;
    }, env);
  }

  // F16419 · GrowingBar
  function make16419(env) {
    return H.capture(function GrowingBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r16 = H.scope(env);
            r6 = arg1;
            r18 = r13[0];
            r7 = r13[1];
            r8 = r7[8];
            r3 = void 0;
            r8 = Reflect.apply(r18, r3, [r8]);
            r8 = r8.c;
            r0 = 26;
            r8 = Reflect.apply(r8, r3, [r0]);
            r12 = r6.height;
            r15 = r6.cacheHeight;
            r9 = r6.inputHeight;
            r10 = r6.outputHeight;
            r17 = r6.style;
            r11 = r6.widthStyle;
            r14 = r6.colors;
            r22 = r6.delayMs;
            r16[0] = r22;
            r6 = r6.animate;
            r7 = r7[9];
            r7 = Reflect.apply(r18, r3, [r7]);
            r7 = r7.useReduceMotionPreference;
            r7 = Reflect.apply(r7, r3, []);
            r4 = false;
            r21 = r7 === r4;
            if (!r21) { block = 127; continue; }
            r21 = r6;
          case 127:
            r16[1] = r21;
            r7 = r13[4];
            r6 = r7.useSharedValue;
            r0 = 1;
            r1 = r0;
            if (!r21) { block = 151; continue; }
            r1 = 0;
          case 151:
            r6 = Reflect.apply(r6, r3, [r1]);
            r16[2] = r6;
            r18 = r8[0];
            if (!(r18 === r22)) { block = 194; continue; }
            r18 = r8[1];
            if (!(r18 === r21)) { block = 194; continue; }
            r18 = r8[2];
            if (!(r18 === r6)) { block = 194; continue; }
            r19 = r8[3];
            r18 = r8[4];
            block = 252; continue;
          case 194:
            r16 = make26956(r16);
            r20 = [];
            r20[0] = r6;
            r20[1] = r21;
            r20[2] = r22;
            r1 = 0;
            r8[r1] = r22;
            r8[r0] = r21;
            r0 = 2;
            r8[r0] = r6;
            r0 = 3;
            r8[r0] = r16;
            r0 = 4;
            r8[r0] = r20;
            r18 = r20;
            r19 = r16;
          case 252:
            r16 = r13[2];
            r16 = r16.useEffect;
            r16 = Reflect.apply(r16, r3, [r19, r18]);
            r16 = r7.useAnimatedStyle;
            r19 = r13[9];
            r18 = [];
            r18[0] = r19;
            r18[1] = r6;
            r6 = H.scope(null);
            r6[0] = r3;
            r21 = r18;
            r19 = H.begin(r21);
            r18 = r21;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r18 = r19;
            r4 = r18 === r3;
            r18 = void 0;
            if (r4) { block = 327; continue; }
            r18 = r20;
          case 327:
            r20 = void 0;
            if (r4) { block = 357; continue; }
            step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
            r22 = r19;
            r5 = r22 === r3;
            r20 = void 0;
            r4 = r5;
            if (r5) { block = 357; continue; }
            r20 = r21;
            r4 = r5;
          case 357:
            r6[0] = r20;
            if (r4) { block = 367; continue; }
            H.close(r19, false);
          case 367:
            r6 = make33970(r6);
            r19 = [];
            r19[0] = r20;
            r6.__closure = r19;
            r0 = 13080972019031.0;
            r6.__workletHash = r0;
            r6.__initData = r18;
            r18 = Reflect.apply(r16, r3, [r6]);
            r6 = r8[5];
            if (!(r6 === r12)) { block = 427; continue; }
            r16 = r8[6];
            block = 454; continue;
          case 427:
            r6 = {height: null};
            r6.height = r12;
            r0 = 5;
            r8[r0] = r12;
            r0 = 6;
            r8[r0] = r6;
            r16 = r6;
          case 454:
            r6 = r8[7];
            if (!(r6 === r18)) { block = 492; continue; }
            r6 = r8[8];
            if (!(r6 === r17)) { block = 492; continue; }
            r6 = r8[9];
            if (!(r6 === r16)) { block = 492; continue; }
            r6 = r8[10];
            if (!(r6 === r11)) { block = 492; continue; }
            r12 = r8[11];
            block = 564; continue;
          case 492:
            r6 = [];
            r6[0] = r17;
            r6[1] = r11;
            r19 = r13[41];
            r19 = r19.barOrigin;
            r6[2] = r19;
            r6[3] = r16;
            r6[4] = r18;
            r0 = 7;
            r8[r0] = r18;
            r0 = 8;
            r8[r0] = r17;
            r0 = 9;
            r8[r0] = r16;
            r0 = 10;
            r8[r0] = r11;
            r0 = 11;
            r8[r0] = r6;
            r12 = r6;
          case 564:
            r6 = r8[12];
            if (!(r6 === r14)) { block = 586; continue; }
            r6 = r8[13];
            if (!(r6 === r10)) { block = 586; continue; }
            r11 = r8[14];
            block = 674; continue;
          case 586:
            r0 = 0;
            r4 = r10 > r0;
            r6 = null;
            if (!r4) { block = 650; continue; }
            r16 = r13[7];
            r18 = r16.jsx;
            r16 = r13[3];
            r17 = r16.View;
            r16 = {style: null};
            r19 = {height: null, backgroundColor: null};
            r19.height = r10;
            r20 = r14.primary;
            r19.backgroundColor = r20;
            r16.style = r19;
            r6 = Reflect.apply(r18, r3, [r17, r16]);
          case 650:
            r0 = 12;
            r8[r0] = r14;
            r0 = 13;
            r8[r0] = r10;
            r0 = 14;
            r8[r0] = r6;
            r11 = r6;
          case 674:
            r6 = r8[15];
            if (!(r6 === r14)) { block = 696; continue; }
            r6 = r8[16];
            if (!(r6 === r9)) { block = 696; continue; }
            r10 = r8[17];
            block = 784; continue;
          case 696:
            r0 = 0;
            r4 = r9 > r0;
            r6 = null;
            if (!r4) { block = 760; continue; }
            r16 = r13[7];
            r18 = r16.jsx;
            r16 = r13[3];
            r17 = r16.View;
            r16 = {style: null};
            r19 = {height: null, backgroundColor: null};
            r19.height = r9;
            r20 = r14.accent;
            r19.backgroundColor = r20;
            r16.style = r19;
            r6 = Reflect.apply(r18, r3, [r17, r16]);
          case 760:
            r0 = 15;
            r8[r0] = r14;
            r0 = 16;
            r8[r0] = r9;
            r0 = 17;
            r8[r0] = r6;
            r10 = r6;
          case 784:
            r6 = r8[18];
            if (!(r6 === r15)) { block = 806; continue; }
            r6 = r8[19];
            if (!(r6 === r14)) { block = 806; continue; }
            r9 = r8[20];
            block = 894; continue;
          case 806:
            r0 = 0;
            r4 = r15 > r0;
            r6 = null;
            if (!r4) { block = 870; continue; }
            r16 = r13[7];
            r18 = r16.jsx;
            r16 = r13[3];
            r17 = r16.View;
            r16 = {style: null};
            r19 = {height: null, backgroundColor: null};
            r19.height = r15;
            r20 = r14.textMuted;
            r19.backgroundColor = r20;
            r16.style = r19;
            r6 = Reflect.apply(r18, r3, [r17, r16]);
          case 870:
            r0 = 18;
            r8[r0] = r15;
            r0 = 19;
            r8[r0] = r14;
            r0 = 20;
            r8[r0] = r6;
            r9 = r6;
          case 894:
            r6 = r8[21];
            if (!(r6 === r12)) { block = 932; continue; }
            r6 = r8[22];
            if (!(r6 === r11)) { block = 932; continue; }
            r6 = r8[23];
            if (!(r6 === r10)) { block = 932; continue; }
            r6 = r8[24];
            if (!(r6 === r9)) { block = 932; continue; }
            r6 = r8[25];
            block = 1025; continue;
          case 932:
            r13 = r13[7];
            r14 = r13.jsxs;
            r7 = r7.default;
            r13 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r12;
            r15 = [];
            r15[0] = r11;
            r15[1] = r10;
            r15[2] = r9;
            r7.children = r15;
            r7 = Reflect.apply(r14, r3, [r13, r7]);
            r0 = 21;
            r8[r0] = r12;
            r0 = 22;
            r8[r0] = r11;
            r0 = 23;
            r8[r0] = r10;
            r0 = 24;
            r8[r0] = r9;
            r0 = 25;
            r8[r0] = r7;
            r6 = r7;
          case 1025:
            return r6;
        }
      }
    }, env);
  }

  // F16420 · totalTokensOf
  function make16420(env) {
    return H.capture(function totalTokensOf(arg1) {
      const get_uncachedInputTokens = arg1.uncachedInputTokens;
      const get_cacheWriteTokens = arg1.cacheWriteTokens;
      const value = get_uncachedInputTokens + get_cacheWriteTokens;
      const get_cacheReadTokens = arg1.cacheReadTokens;
      const value2 = value + get_cacheReadTokens;
      const get_outputTokens = arg1.outputTokens;
      return value2 + get_outputTokens;
    }, env);
  }

  // F16421 · StatsBarChartBase
  function make16421(env) {
    return H.capture(function StatsBarChartBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r28 = env;
            r10 = arg1;
            r8 = r28[0];
            r7 = r28[1];
            r9 = r7[8];
            r4 = void 0;
            r9 = Reflect.apply(r8, r4, [r9]);
            r9 = r9.c;
            r1 = 77;
            r9 = Reflect.apply(r9, r4, [r1]);
            r19 = r10.days;
            r11 = r10.range;
            r12 = r10.fill;
            r10 = r10.animate;
            r17 = false;
            if (r12 === r4) { block = 70; continue; }
            r17 = r12;
          case 70:
            r23 = true;
            if (r10 === r4) { block = 79; continue; }
            r23 = r10;
          case 79:
            r40 = H.scope(env);
            r40[0] = r23;
            r10 = r7[11];
            r10 = Reflect.apply(r8, r4, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r4, []);
            r20 = r10.colors;
            r40[1] = r20;
            r7 = r7[12];
            r7 = Reflect.apply(r8, r4, [r7]);
            r7 = r7.useT;
            r10 = Reflect.apply(r7, r4, []);
            r7 = r28[2];
            r7 = r7.useState;
            r5 = r28[13];
            r8 = Reflect.apply(r7, r4, [r5]);
            r12 = r8;
            r7 = H.begin(r12);
            r8 = r12;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r13 = r7;
            r5 = r13 === r4;
            r22 = void 0;
            if (r5) { block = 177; continue; }
            r22 = r8;
          case 177:
            r40[2] = r22;
            r8 = void 0;
            if (r5) { block = 211; continue; }
            step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
            r13 = r7;
            r6 = r13 === r4;
            r8 = void 0;
            r5 = r6;
            if (r6) { block = 211; continue; }
            r8 = r12;
            r5 = r6;
          case 211:
            r40[3] = r8;
            if (r5) { block = 221; continue; }
            H.close(r7, false);
          case 221:
            r7 = r9[0];
            if (!(r7 === r19)) { block = 258; continue; }
            r7 = r9[1];
            if (!(r7 === r11)) { block = 258; continue; }
            r18 = r9[2];
            r12 = r9[3];
            r40[4] = r12;
            r13 = r9[4];
            block = 404; continue;
          case 258:
            r8 = "all";
            r7 = r19;
            if (!(r11 === r8)) { block = 285; continue; }
            r8 = r19.slice;
            r1 = -30;
            r7 = Reflect.apply(r8, r19, [r1]);
          case 285:
            r40[4] = r7;
            r8 = r7.length;
            r1 = 7;
            r5 = r8 > r1;
            r8 = globalThis;
            r15 = H.globalValue("Math");
            r14 = r15.max;
            r16 = r7.map;
            r8 = r28[15];
            r54 = Reflect.apply(r16, r7, [r8]);
            r8 = [1];
            r1 = 1;
            r55 = r8;
            r53 = r1;
            r2 = H.append(r55, r54, r53);
            r55 = r14;
            r54 = r8;
            r53 = r15;
            r8 = Reflect.apply(r55, r53, r54);
            r2 = 0;
            r9[r2] = r19;
            r9[r1] = r11;
            r1 = 2;
            r9[r1] = r5;
            r1 = 3;
            r9[r1] = r7;
            r1 = 4;
            r9[r1] = r8;
            r12 = r7;
            r13 = r8;
            r18 = r5;
          case 404:
            r40[5] = r13;
            r7 = r12[0];
            r6 = null;
            r5 = r7 == r6;
            r16 = void 0;
            if (r5) { block = 429; continue; }
            r16 = r7.day;
          case 429:
            if (!(r16 == r6)) { block = 437; continue; }
            r16 = "";
          case 437:
            r45 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.floor;
            r14 = r12.length;
            r0 = 2;
            r1 = r14 / r0;
            r7 = Reflect.apply(r7, r8, [r1]);
            r7 = r12[r7];
            r5 = r7 == r6;
            r14 = void 0;
            if (r5) { block = 486; continue; }
            r14 = r7.day;
          case 486:
            if (!(r14 == r6)) { block = 494; continue; }
            r14 = "";
          case 494:
            r7 = r12.length;
            r1 = 1;
            r1 = r7 - r1;
            r7 = r12[r1];
            r5 = r7 == r6;
            r15 = void 0;
            if (r5) { block = 525; continue; }
            r15 = r7.day;
          case 525:
            if (!(r15 == r6)) { block = 533; continue; }
            r15 = "";
          case 533:
            r8 = r28[41];
            if (r18) { block = 551; continue; }
            r21 = r8.barWide;
            r31 = r8;
            block = 560; continue;
          case 551:
            r21 = r8.barDense;
            r31 = r8;
          case 560:
            r40[6] = r21;
            r1 = 6;
            r2 = r1;
            if (!r18) { block = 576; continue; }
            r2 = r0;
          case 576:
            r7 = r9[5];
            if (!(r7 === r23)) { block = 708; continue; }
            r7 = r9[6];
            if (!(r7 === r22)) { block = 708; continue; }
            r7 = r9[7];
            if (!(r7 === r2)) { block = 708; continue; }
            r7 = r9[8];
            if (!(r7 === r21)) { block = 708; continue; }
            r7 = r9[9];
            if (!(r7 === r20)) { block = 708; continue; }
            r7 = r9[10];
            if (!(r7 === r19)) { block = 708; continue; }
            r7 = r9[11];
            if (!(r7 === r18)) { block = 708; continue; }
            r7 = r9[12];
            if (!(r7 === r17)) { block = 708; continue; }
            r7 = r9[13];
            if (!(r7 === r16)) { block = 708; continue; }
            r7 = r9[14];
            if (!(r7 === r15)) { block = 708; continue; }
            r7 = r9[15];
            if (!(r7 === r14)) { block = 708; continue; }
            r7 = r9[16];
            if (!(r7 === r13)) { block = 708; continue; }
            r7 = r9[17];
            if (!(r7 === r12)) { block = 708; continue; }
            r7 = r9[18];
            if (!(r7 === r11)) { block = 708; continue; }
            r7 = r9[19];
            if (!(r7 === r10)) { block = 708; continue; }
            r7 = r9[20];
            block = 4097; continue;
          case 708:
            r8 = {key: "peak", value: null, top: -6};
            r8.value = r13;
            r42 = [];
            r42[0] = r8;
            r8 = {key: "mid", value: null, top: null};
            r25 = H.globalValue("Math");
            r24 = r25.floor;
            r3 = r13 / r0;
            r24 = Reflect.apply(r24, r25, [r3]);
            r8.value = r24;
            r0 = r22 / r0;
            r0 = r0 - r1;
            r8.top = r0;
            r42[1] = r8;
            r8 = {key: "zero", value: 0, top: null};
            r0 = r22 - r1;
            r8.top = r0;
            r42[2] = r8;
            r25 = null;
            if (!r17) { block = 813; continue; }
            r25 = r31.cardFill;
          case 813:
            r24 = r9[21];
            r8 = r20.border;
            if (!(r24 === r8)) { block = 845; continue; }
            r24 = r9[22];
            r8 = r20.cardBg;
            if (!(r24 === r8)) { block = 845; continue; }
            r24 = r9[23];
            block = 903; continue;
          case 845:
            r8 = {backgroundColor: null, borderColor: null};
            r26 = r20.cardBg;
            r8.backgroundColor = r26;
            r26 = r20.border;
            r8.borderColor = r26;
            r26 = r20.border;
            r0 = 21;
            r9[r0] = r26;
            r26 = r20.cardBg;
            r0 = 22;
            r9[r0] = r26;
            r0 = 23;
            r9[r0] = r8;
            r24 = r8;
          case 903:
            r8 = r9[24];
            if (!(r8 === r25)) { block = 925; continue; }
            r8 = r9[25];
            if (!(r8 === r24)) { block = 925; continue; }
            r26 = r9[26];
            block = 970; continue;
          case 925:
            r27 = r31.card;
            r8 = [];
            r8[0] = r27;
            r8[1] = r25;
            r8[2] = r24;
            r0 = 24;
            r9[r0] = r25;
            r0 = 25;
            r9[r0] = r24;
            r0 = 26;
            r9[r0] = r8;
            r26 = r8;
          case 970:
            r24 = r9[27];
            r8 = r20.text;
            if (!(r24 === r8)) { block = 989; continue; }
            r27 = r9[28];
            block = 1044; continue;
          case 989:
            r24 = r31.cardTitle;
            r8 = [];
            r8[0] = r24;
            r24 = {color: null};
            r25 = r20.text;
            r24.color = r25;
            r8[1] = r24;
            r24 = r20.text;
            r0 = 27;
            r9[r0] = r24;
            r0 = 28;
            r9[r0] = r8;
            r27 = r8;
          case 1044:
            r8 = r9[29];
            if (!(r8 === r10)) { block = 1058; continue; }
            r24 = r9[30];
            block = 1084; continue;
          case 1058:
            r8 = "stats.chart.daily";
            r8 = Reflect.apply(r10, r4, [r8]);
            r0 = 29;
            r9[r0] = r10;
            r0 = 30;
            r9[r0] = r8;
            r24 = r8;
          case 1084:
            r8 = r9[31];
            if (!(r8 === r27)) { block = 1106; continue; }
            r8 = r9[32];
            if (!(r8 === r24)) { block = 1106; continue; }
            r25 = r9[33];
            block = 1168; continue;
          case 1106:
            r8 = r28[7];
            r30 = r8.jsx;
            r8 = r28[6];
            r29 = r8.default;
            r8 = {style: null, children: null};
            r8.style = r27;
            r8.children = r24;
            r8 = Reflect.apply(r30, r4, [r29, r8]);
            r0 = 31;
            r9[r0] = r27;
            r0 = 32;
            r9[r0] = r24;
            r0 = 33;
            r9[r0] = r8;
            r25 = r8;
          case 1168:
            r24 = r9[34];
            r8 = r20.accent;
            if (!(r24 === r8)) { block = 1187; continue; }
            r27 = r9[35];
            block = 1276; continue;
          case 1187:
            r8 = r28[7];
            r29 = r8.jsx;
            r8 = r28[3];
            r24 = r8.View;
            r8 = {style: null};
            r32 = r31.legendDot;
            r30 = [];
            r30[0] = r32;
            r32 = {backgroundColor: null};
            r33 = r20.accent;
            r32.backgroundColor = r33;
            r30[1] = r32;
            r8.style = r30;
            r8 = Reflect.apply(r29, r4, [r24, r8]);
            r24 = r20.accent;
            r0 = 34;
            r9[r0] = r24;
            r0 = 35;
            r9[r0] = r8;
            r27 = r8;
          case 1276:
            r24 = r9[36];
            r8 = r20.textMuted;
            if (!(r24 === r8)) { block = 1295; continue; }
            r30 = r9[37];
            block = 1350; continue;
          case 1295:
            r24 = r31.legendLabel;
            r8 = [];
            r8[0] = r24;
            r24 = {color: null};
            r29 = r20.textMuted;
            r24.color = r29;
            r8[1] = r24;
            r24 = r20.textMuted;
            r0 = 36;
            r9[r0] = r24;
            r0 = 37;
            r9[r0] = r8;
            r30 = r8;
          case 1350:
            r8 = r9[38];
            if (!(r8 === r10)) { block = 1364; continue; }
            r29 = r9[39];
            block = 1390; continue;
          case 1364:
            r8 = "stats.chart.input";
            r8 = Reflect.apply(r10, r4, [r8]);
            r0 = 38;
            r9[r0] = r10;
            r0 = 39;
            r9[r0] = r8;
            r29 = r8;
          case 1390:
            r8 = r9[40];
            if (!(r8 === r30)) { block = 1412; continue; }
            r8 = r9[41];
            if (!(r8 === r29)) { block = 1412; continue; }
            r24 = r9[42];
            block = 1474; continue;
          case 1412:
            r8 = r28[7];
            r33 = r8.jsx;
            r8 = r28[6];
            r32 = r8.default;
            r8 = {style: null, children: null};
            r8.style = r30;
            r8.children = r29;
            r8 = Reflect.apply(r33, r4, [r32, r8]);
            r0 = 40;
            r9[r0] = r30;
            r0 = 41;
            r9[r0] = r29;
            r0 = 42;
            r9[r0] = r8;
            r24 = r8;
          case 1474:
            r8 = r9[43];
            if (!(r8 === r27)) { block = 1496; continue; }
            r8 = r9[44];
            if (!(r8 === r24)) { block = 1496; continue; }
            r30 = r9[45];
            block = 1576; continue;
          case 1496:
            r8 = r28[7];
            r32 = r8.jsxs;
            r8 = r28[3];
            r29 = r8.View;
            r8 = {style: null, children: null};
            r33 = r31.legendItem;
            r8.style = r33;
            r33 = [];
            r33[0] = r27;
            r33[1] = r24;
            r8.children = r33;
            r8 = Reflect.apply(r32, r4, [r29, r8]);
            r0 = 43;
            r9[r0] = r27;
            r0 = 44;
            r9[r0] = r24;
            r0 = 45;
            r9[r0] = r8;
            r30 = r8;
          case 1576:
            r24 = r9[46];
            r8 = r20.textMuted;
            if (!(r24 === r8)) { block = 1595; continue; }
            r27 = r9[47];
            block = 1684; continue;
          case 1595:
            r8 = r28[7];
            r29 = r8.jsx;
            r8 = r28[3];
            r24 = r8.View;
            r8 = {style: null};
            r33 = r31.legendDot;
            r32 = [];
            r32[0] = r33;
            r33 = {backgroundColor: null};
            r34 = r20.textMuted;
            r33.backgroundColor = r34;
            r32[1] = r33;
            r8.style = r32;
            r8 = Reflect.apply(r29, r4, [r24, r8]);
            r24 = r20.textMuted;
            r0 = 46;
            r9[r0] = r24;
            r0 = 47;
            r9[r0] = r8;
            r27 = r8;
          case 1684:
            r24 = r9[48];
            r8 = r20.textMuted;
            if (!(r24 === r8)) { block = 1703; continue; }
            r32 = r9[49];
            block = 1758; continue;
          case 1703:
            r24 = r31.legendLabel;
            r8 = [];
            r8[0] = r24;
            r24 = {color: null};
            r29 = r20.textMuted;
            r24.color = r29;
            r8[1] = r24;
            r24 = r20.textMuted;
            r0 = 48;
            r9[r0] = r24;
            r0 = 49;
            r9[r0] = r8;
            r32 = r8;
          case 1758:
            r8 = r9[50];
            if (!(r8 === r10)) { block = 1772; continue; }
            r29 = r9[51];
            block = 1798; continue;
          case 1772:
            r8 = "stats.chart.cache";
            r8 = Reflect.apply(r10, r4, [r8]);
            r0 = 50;
            r9[r0] = r10;
            r0 = 51;
            r9[r0] = r8;
            r29 = r8;
          case 1798:
            r8 = r9[52];
            if (!(r8 === r32)) { block = 1820; continue; }
            r8 = r9[53];
            if (!(r8 === r29)) { block = 1820; continue; }
            r24 = r9[54];
            block = 1882; continue;
          case 1820:
            r8 = r28[7];
            r34 = r8.jsx;
            r8 = r28[6];
            r33 = r8.default;
            r8 = {style: null, children: null};
            r8.style = r32;
            r8.children = r29;
            r8 = Reflect.apply(r34, r4, [r33, r8]);
            r0 = 52;
            r9[r0] = r32;
            r0 = 53;
            r9[r0] = r29;
            r0 = 54;
            r9[r0] = r8;
            r24 = r8;
          case 1882:
            r8 = r9[55];
            if (!(r8 === r27)) { block = 1904; continue; }
            r8 = r9[56];
            if (!(r8 === r24)) { block = 1904; continue; }
            r29 = r9[57];
            block = 1984; continue;
          case 1904:
            r8 = r28[7];
            r33 = r8.jsxs;
            r8 = r28[3];
            r32 = r8.View;
            r8 = {style: null, children: null};
            r34 = r31.legendItem;
            r8.style = r34;
            r34 = [];
            r34[0] = r27;
            r34[1] = r24;
            r8.children = r34;
            r8 = Reflect.apply(r33, r4, [r32, r8]);
            r0 = 55;
            r9[r0] = r27;
            r0 = 56;
            r9[r0] = r24;
            r0 = 57;
            r9[r0] = r8;
            r29 = r8;
          case 1984:
            r24 = r9[58];
            r8 = r20.primary;
            if (!(r24 === r8)) { block = 2003; continue; }
            r32 = r9[59];
            block = 2092; continue;
          case 2003:
            r8 = r28[7];
            r27 = r8.jsx;
            r8 = r28[3];
            r24 = r8.View;
            r8 = {style: null};
            r34 = r31.legendDot;
            r33 = [];
            r33[0] = r34;
            r34 = {backgroundColor: null};
            r35 = r20.primary;
            r34.backgroundColor = r35;
            r33[1] = r34;
            r8.style = r33;
            r8 = Reflect.apply(r27, r4, [r24, r8]);
            r24 = r20.primary;
            r0 = 58;
            r9[r0] = r24;
            r0 = 59;
            r9[r0] = r8;
            r32 = r8;
          case 2092:
            r24 = r9[60];
            r8 = r20.textMuted;
            if (!(r24 === r8)) { block = 2111; continue; }
            r33 = r9[61];
            block = 2166; continue;
          case 2111:
            r24 = r31.legendLabel;
            r8 = [];
            r8[0] = r24;
            r24 = {color: null};
            r27 = r20.textMuted;
            r24.color = r27;
            r8[1] = r24;
            r24 = r20.textMuted;
            r0 = 60;
            r9[r0] = r24;
            r0 = 61;
            r9[r0] = r8;
            r33 = r8;
          case 2166:
            r8 = r9[62];
            if (!(r8 === r10)) { block = 2180; continue; }
            r27 = r9[63];
            block = 2206; continue;
          case 2180:
            r8 = "stats.chart.output";
            r8 = Reflect.apply(r10, r4, [r8]);
            r0 = 62;
            r9[r0] = r10;
            r0 = 63;
            r9[r0] = r8;
            r27 = r8;
          case 2206:
            r8 = r9[64];
            if (!(r8 === r33)) { block = 2228; continue; }
            r8 = r9[65];
            if (!(r8 === r27)) { block = 2228; continue; }
            r24 = r9[66];
            block = 2290; continue;
          case 2228:
            r8 = r28[7];
            r35 = r8.jsx;
            r8 = r28[6];
            r34 = r8.default;
            r8 = {style: null, children: null};
            r8.style = r33;
            r8.children = r27;
            r8 = Reflect.apply(r35, r4, [r34, r8]);
            r0 = 64;
            r9[r0] = r33;
            r0 = 65;
            r9[r0] = r27;
            r0 = 66;
            r9[r0] = r8;
            r24 = r8;
          case 2290:
            r8 = r9[67];
            if (!(r8 === r32)) { block = 2312; continue; }
            r8 = r9[68];
            if (!(r8 === r24)) { block = 2312; continue; }
            r27 = r9[69];
            block = 2392; continue;
          case 2312:
            r8 = r28[7];
            r34 = r8.jsxs;
            r8 = r28[3];
            r33 = r8.View;
            r8 = {style: null, children: null};
            r35 = r31.legendItem;
            r8.style = r35;
            r35 = [];
            r35[0] = r32;
            r35[1] = r24;
            r8.children = r35;
            r8 = Reflect.apply(r34, r4, [r33, r8]);
            r0 = 67;
            r9[r0] = r32;
            r0 = 68;
            r9[r0] = r24;
            r0 = 69;
            r9[r0] = r8;
            r27 = r8;
          case 2392:
            r8 = r9[70];
            if (!(r8 === r30)) { block = 2422; continue; }
            r8 = r9[71];
            if (!(r8 === r29)) { block = 2422; continue; }
            r8 = r9[72];
            if (!(r8 === r27)) { block = 2422; continue; }
            r24 = r9[73];
            block = 2513; continue;
          case 2422:
            r8 = r28[7];
            r33 = r8.jsxs;
            r8 = r28[3];
            r32 = r8.View;
            r8 = {style: null, children: null};
            r34 = r31.legendRow;
            r8.style = r34;
            r34 = [];
            r34[0] = r30;
            r34[1] = r29;
            r34[2] = r27;
            r8.children = r34;
            r8 = Reflect.apply(r33, r4, [r32, r8]);
            r0 = 70;
            r9[r0] = r30;
            r0 = 71;
            r9[r0] = r29;
            r0 = 72;
            r9[r0] = r27;
            r0 = 73;
            r9[r0] = r8;
            r24 = r8;
          case 2513:
            r8 = r9[74];
            if (!(r8 === r25)) { block = 2535; continue; }
            r8 = r9[75];
            if (!(r8 === r24)) { block = 2535; continue; }
            r27 = r9[76];
            block = 2615; continue;
          case 2535:
            r8 = r28[7];
            r30 = r8.jsxs;
            r8 = r28[3];
            r29 = r8.View;
            r8 = {style: null, children: null};
            r32 = r31.cardHead;
            r8.style = r32;
            r32 = [];
            r32[0] = r25;
            r32[1] = r24;
            r8.children = r32;
            r8 = Reflect.apply(r30, r4, [r29, r8]);
            r0 = 74;
            r9[r0] = r25;
            r0 = 75;
            r9[r0] = r24;
            r0 = 76;
            r9[r0] = r8;
            r27 = r8;
          case 2615:
            r29 = r28[7];
            r25 = r29.jsxs;
            r37 = r28[3];
            r24 = r37.View;
            r8 = {style: null, children: null};
            r8.style = r26;
            r26 = [];
            r26[0] = r27;
            r27 = r12.length;
            r0 = 0;
            if (r27 === r0) { block = 3895; continue; }
            r32 = r29.jsxs;
            r30 = r29.Fragment;
            r34 = r29.jsxs;
            r33 = r37.View;
            r27 = r31.chartRow;
            r35 = [];
            r35[0] = r27;
            if (r17) { block = 2714; continue; }
            r36 = {height: null};
            r36.height = r22;
            block = 2720; continue;
          case 2714:
            r36 = r31.chartRowFill;
          case 2720:
            r27 = {style: null, onLayout: null, children: null};
            r35[1] = r36;
            r27.style = r35;
            r35 = void 0;
            if (!r17) { block = 2748; continue; }
            r35 = make26957(r40);
          case 2748:
            r27.onLayout = r35;
            r38 = r29.jsx;
            r36 = r37.View;
            r35 = {style: null, children: null};
            r41 = r31.yAxis;
            r39 = [];
            r39[0] = r41;
            r41 = {height: null};
            r41.height = r22;
            r39[1] = r41;
            r35.style = r39;
            r41 = r42.map;
            r39 = make26958(r40);
            r39 = Reflect.apply(r41, r42, [r39]);
            r35.children = r39;
            r36 = Reflect.apply(r38, r4, [r36, r35]);
            r35 = [];
            r35[0] = r36;
            r39 = r29.jsxs;
            r38 = r37.View;
            r36 = {style: null, children: null};
            r42 = r31.plotArea;
            r41 = [];
            r41[0] = r42;
            r42 = {height: null};
            r42.height = r22;
            r41[1] = r42;
            r36.style = r41;
            r43 = r28[14];
            r42 = r43.map;
            r41 = make26959(r40);
            r42 = Reflect.apply(r42, r43, [r41]);
            r41 = [];
            r41[0] = r42;
            r44 = r29.jsx;
            r43 = r37.View;
            r42 = {style: null, children: null};
            r47 = r31.bars;
            r46 = [];
            r46[0] = r47;
            r47 = {columnGap: null};
            r47.columnGap = r2;
            r46[1] = r47;
            r42.style = r46;
            r47 = r12.map;
            r46 = make26960(r40);
            r46 = Reflect.apply(r47, r12, [r46]);
            r42.children = r46;
            r42 = Reflect.apply(r44, r4, [r43, r42]);
            r41[1] = r42;
            r36.children = r41;
            r36 = Reflect.apply(r39, r4, [r38, r36]);
            r35[1] = r36;
            r27.children = r35;
            r27 = Reflect.apply(r34, r4, [r33, r27]);
            r33 = [];
            r33[0] = r27;
            r35 = r29.jsx;
            r34 = r37.View;
            r27 = {style: null, children: null};
            r38 = r31.footAxisWrap;
            r36 = [];
            r36[0] = r38;
            r38 = {marginLeft: 52};
            r36[1] = r38;
            r27.style = r36;
            if (r18) { block = 3120; continue; }
            r39 = r29.jsx;
            r38 = r37.View;
            r36 = {style: null, children: null};
            r41 = r31.footAxis;
            r36.style = r41;
            r41 = r12.map;
            r40 = make26961(r40);
            r40 = Reflect.apply(r41, r12, [r40]);
            r36.children = r40;
            r36 = Reflect.apply(r39, r4, [r38, r36]);
            block = 3750; continue;
          case 3120:
            r39 = r29.jsxs;
            r38 = r37.View;
            r37 = {style: null, children: null};
            r40 = r31.footAxisDense;
            r37.style = r40;
            r43 = r29.jsx;
            r41 = r28[6];
            r42 = r41.default;
            r40 = {style: null, numberOfLines: 1, scaleFont: false, children: null};
            r46 = r31.axisLabel;
            r44 = [];
            r44[0] = r46;
            r46 = {color: null};
            r47 = r20.textMuted;
            r46.color = r47;
            r44[1] = r46;
            r40.style = r44;
            r44 = r16.split;
            r46 = "-";
            r47 = Reflect.apply(r44, r16, [r46]);
            r48 = r47.length;
            r0 = 3;
            r44 = r16;
            if (!(r48 === r0)) { block = 3336; continue; }
            r49 = H.globalValue("Number");
            r48 = r47[1];
            r51 = Reflect.apply(r49, r4, [r48]);
            r48 = H.globalValue("Number");
            r47 = r47[2];
            r50 = Reflect.apply(r48, r4, [r47]);
            r48 = H.globalValue("Number");
            r47 = r48.isFinite;
            r47 = Reflect.apply(r47, r48, [r51]);
            r44 = r16;
            if (!r47) { block = 3336; continue; }
            r48 = H.globalValue("Number");
            r47 = r48.isFinite;
            r47 = Reflect.apply(r47, r48, [r50]);
            r44 = r16;
            if (!r47) { block = 3336; continue; }
            r47 = H.globalValue("HermesInternal");
            r49 = r47.concat;
            r48 = "/";
            r47 = "";
            r44 = Reflect.apply(r49, r47, [r51, r48, r50]);
          case 3336:
            r40.children = r44;
            r42 = Reflect.apply(r43, r4, [r42, r40]);
            r40 = [];
            r40[0] = r42;
            r44 = r29.jsx;
            r43 = r41.default;
            r42 = {style: null, numberOfLines: 1, scaleFont: false, children: null};
            r48 = r31.axisLabel;
            r47 = [];
            r47[0] = r48;
            r48 = {color: null};
            r49 = r20.textMuted;
            r48.color = r49;
            r47[1] = r48;
            r42.style = r47;
            r47 = r14.split;
            r48 = Reflect.apply(r47, r14, [r46]);
            r49 = r48.length;
            r47 = r14;
            if (!(r49 === r0)) { block = 3533; continue; }
            r50 = H.globalValue("Number");
            r49 = r48[1];
            r52 = Reflect.apply(r50, r4, [r49]);
            r49 = H.globalValue("Number");
            r48 = r48[2];
            r51 = Reflect.apply(r49, r4, [r48]);
            r49 = H.globalValue("Number");
            r48 = r49.isFinite;
            r48 = Reflect.apply(r48, r49, [r52]);
            r47 = r14;
            if (!r48) { block = 3533; continue; }
            r49 = H.globalValue("Number");
            r48 = r49.isFinite;
            r48 = Reflect.apply(r48, r49, [r51]);
            r47 = r14;
            if (!r48) { block = 3533; continue; }
            r48 = H.globalValue("HermesInternal");
            r50 = r48.concat;
            r49 = "/";
            r48 = "";
            r47 = Reflect.apply(r50, r48, [r52, r49, r51]);
          case 3533:
            r42.children = r47;
            r42 = Reflect.apply(r44, r4, [r43, r42]);
            r40[1] = r42;
            r43 = r29.jsx;
            r42 = r41.default;
            r41 = {style: null, numberOfLines: 1, scaleFont: false, children: null};
            r47 = r31.axisLabel;
            r44 = [];
            r44[0] = r47;
            r47 = {color: null};
            r48 = r20.textMuted;
            r47.color = r48;
            r44[1] = r47;
            r41.style = r44;
            r44 = r15.split;
            r46 = Reflect.apply(r44, r15, [r46]);
            r47 = r46.length;
            r44 = r15;
            if (!(r47 === r0)) { block = 3726; continue; }
            r48 = H.globalValue("Number");
            r47 = r46[1];
            r49 = Reflect.apply(r48, r4, [r47]);
            r47 = H.globalValue("Number");
            r46 = r46[2];
            r48 = Reflect.apply(r47, r4, [r46]);
            r47 = H.globalValue("Number");
            r46 = r47.isFinite;
            r46 = Reflect.apply(r46, r47, [r49]);
            r44 = r15;
            if (!r46) { block = 3726; continue; }
            r47 = H.globalValue("Number");
            r46 = r47.isFinite;
            r46 = Reflect.apply(r46, r47, [r48]);
            r44 = r15;
            if (!r46) { block = 3726; continue; }
            r45 = H.globalValue("HermesInternal");
            r47 = r45.concat;
            r46 = "/";
            r45 = "";
            r44 = Reflect.apply(r47, r45, [r49, r46, r48]);
          case 3726:
            r41.children = r44;
            r41 = Reflect.apply(r43, r4, [r42, r41]);
            r40[2] = r41;
            r37.children = r40;
            r36 = Reflect.apply(r39, r4, [r38, r37]);
          case 3750:
            r27.children = r36;
            r27 = Reflect.apply(r35, r4, [r34, r27]);
            r33[1] = r27;
            r27 = "all";
            r34 = null;
            if (!(r11 === r27)) { block = 3873; continue; }
            r35 = r19.length;
            r27 = r12.length;
            r5 = r35 > r27;
            r34 = null;
            if (!r5) { block = 3873; continue; }
            r36 = r29.jsx;
            r27 = r28[6];
            r35 = r27.default;
            r27 = {style: null, numberOfLines: 1, children: null};
            r38 = r31.windowNote;
            r37 = [];
            r37[0] = r38;
            r38 = {color: null};
            r39 = r20.textMuted;
            r38.color = r39;
            r37[1] = r38;
            r27.style = r37;
            r37 = "stats.chart.window30";
            r37 = Reflect.apply(r10, r4, [r37]);
            r27.children = r37;
            r34 = Reflect.apply(r36, r4, [r35, r27]);
          case 3873:
            r27 = {children: null};
            r33[2] = r34;
            r27.children = r33;
            r27 = Reflect.apply(r32, r4, [r30, r27]);
            block = 3971; continue;
          case 3895:
            r30 = r29.jsx;
            r28 = r28[6];
            r29 = r28.default;
            r28 = {style: null, children: null};
            r32 = r31.emptyHint;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r33 = r20.textMuted;
            r32.color = r33;
            r31[1] = r32;
            r28.style = r31;
            r31 = "stats.chart.noUsage";
            r31 = Reflect.apply(r10, r4, [r31]);
            r28.children = r31;
            r27 = Reflect.apply(r30, r4, [r29, r28]);
          case 3971:
            r26[1] = r27;
            r8.children = r26;
            r8 = Reflect.apply(r25, r4, [r24, r8]);
            r0 = 5;
            r9[r0] = r23;
            r9[r1] = r22;
            r1 = 7;
            r9[r1] = r2;
            r1 = 8;
            r9[r1] = r21;
            r1 = 9;
            r9[r1] = r20;
            r1 = 10;
            r9[r1] = r19;
            r1 = 11;
            r9[r1] = r18;
            r1 = 12;
            r9[r1] = r17;
            r1 = 13;
            r9[r1] = r16;
            r1 = 14;
            r9[r1] = r15;
            r1 = 15;
            r9[r1] = r14;
            r1 = 16;
            r9[r1] = r13;
            r1 = 17;
            r9[r1] = r12;
            r1 = 18;
            r9[r1] = r11;
            r1 = 19;
            r9[r1] = r10;
            r1 = 20;
            r9[r1] = r8;
            r7 = r8;
          case 4097:
            return r7;
        }
      }
    }, env);
  }

  // F16422 · HeatColumn
  function make16422(env) {
    return H.capture(function HeatColumn(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r4 = H.scope(env);
            r5 = arg1;
            r7 = r9[0];
            r6 = r9[1];
            r6 = r6[8];
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = r6.c;
            r0 = 16;
            r6 = Reflect.apply(r6, r2, [r0]);
            r10 = r5.week;
            r11 = r5.size;
            r4[0] = r11;
            r12 = r5.peak;
            r4[1] = r12;
            r7 = r5.delayMs;
            r16 = r5.sweep;
            r13 = r5.fill;
            r4[2] = r13;
            r14 = r5.empty;
            r4[3] = r14;
            r5 = r9[4];
            r8 = r5.useAnimatedStyle;
            r17 = r9[25];
            r15 = [];
            r15[0] = r17;
            r15[1] = r16;
            r1 = r9[24];
            r15[2] = r1;
            r15[3] = r7;
            r1 = r9[21];
            r15[4] = r1;
            r7 = H.scope(null);
            r7[0] = r2;
            r7[1] = r2;
            r7[2] = r2;
            r7[3] = r2;
            r21 = r15;
            r16 = H.begin(r21);
            r15 = r21;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r15 = r16;
            r1 = r15 === r2;
            r15 = void 0;
            if (r1) { block = 193; continue; }
            r15 = r17;
          case 193:
            r20 = void 0;
            if (r1) { block = 226; continue; }
            r17 = r21;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r3 = r18 === r2;
            r20 = void 0;
            r1 = r3;
            if (r3) { block = 226; continue; }
            r20 = r17;
            r1 = r3;
          case 226:
            r7[0] = r20;
            r19 = void 0;
            if (r1) { block = 263; continue; }
            r17 = r21;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r3 = r18 === r2;
            r19 = void 0;
            r1 = r3;
            if (r3) { block = 263; continue; }
            r19 = r17;
            r1 = r3;
          case 263:
            r7[1] = r19;
            r18 = void 0;
            if (r1) { block = 300; continue; }
            r17 = r21;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r22 = r16;
            r3 = r22 === r2;
            r18 = void 0;
            r1 = r3;
            if (r3) { block = 300; continue; }
            r18 = r17;
            r1 = r3;
          case 300:
            r7[2] = r18;
            r17 = void 0;
            if (r1) { block = 334; continue; }
            step = H.next(r16); if (step) { r21 = step.value; } else { r16 = r21 = void 0; };
            r22 = r16;
            r3 = r22 === r2;
            r17 = void 0;
            r1 = r3;
            if (r3) { block = 334; continue; }
            r17 = r21;
            r1 = r3;
          case 334:
            r7[3] = r17;
            if (r1) { block = 344; continue; }
            H.close(r16, false);
          case 344:
            r7 = make33971(r7);
            r16 = [];
            r16[0] = r20;
            r16[1] = r19;
            r16[2] = r18;
            r16[3] = r17;
            r7.__closure = r16;
            r0 = 16272368900412.0;
            r7.__workletHash = r0;
            r7.__initData = r15;
            r15 = Reflect.apply(r8, r2, [r7]);
            r7 = r6[0];
            if (!(r7 === r15)) { block = 416; continue; }
            r8 = r6[1];
            block = 454; continue;
          case 416:
            r7 = r9[41];
            r16 = r7.heatColumn;
            r7 = [];
            r7[0] = r16;
            r7[1] = r15;
            r0 = 0;
            r6[r0] = r15;
            r0 = 1;
            r6[r0] = r7;
            r8 = r7;
          case 454:
            r7 = r6[2];
            if (!(r7 === r14)) { block = 503; continue; }
            r7 = r6[3];
            if (!(r7 === r13)) { block = 503; continue; }
            r7 = r6[4];
            if (!(r7 === r12)) { block = 503; continue; }
            r7 = r6[5];
            if (!(r7 === r11)) { block = 503; continue; }
            r7 = r6[6];
            if (!(r7 === r10)) { block = 503; continue; }
            r7 = r6[7];
            block = 639; continue;
          case 503:
            r15 = r6[8];
            if (!(r15 === r14)) { block = 541; continue; }
            r15 = r6[9];
            if (!(r15 === r13)) { block = 541; continue; }
            r15 = r6[10];
            if (!(r15 === r12)) { block = 541; continue; }
            r15 = r6[11];
            if (!(r15 === r11)) { block = 541; continue; }
            r15 = r6[12];
            block = 584; continue;
          case 541:
            r4 = make26962(r4);
            r0 = 8;
            r6[r0] = r14;
            r0 = 9;
            r6[r0] = r13;
            r0 = 10;
            r6[r0] = r12;
            r0 = 11;
            r6[r0] = r11;
            r0 = 12;
            r6[r0] = r4;
            r15 = r4;
          case 584:
            r4 = r10.map;
            r4 = Reflect.apply(r4, r10, [r15]);
            r0 = 2;
            r6[r0] = r14;
            r0 = 3;
            r6[r0] = r13;
            r0 = 4;
            r6[r0] = r12;
            r0 = 5;
            r6[r0] = r11;
            r0 = 6;
            r6[r0] = r10;
            r0 = 7;
            r6[r0] = r4;
            r7 = r4;
          case 639:
            r4 = r6[13];
            if (!(r4 === r8)) { block = 661; continue; }
            r4 = r6[14];
            if (!(r4 === r7)) { block = 661; continue; }
            r4 = r6[15];
            block = 724; continue;
          case 661:
            r9 = r9[7];
            r10 = r9.jsx;
            r5 = r5.default;
            r9 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r8;
            r5.children = r7;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 13;
            r6[r0] = r8;
            r0 = 14;
            r6[r0] = r7;
            r0 = 15;
            r6[r0] = r5;
            r4 = r5;
          case 724:
            return r4;
        }
      }
    }, env);
  }

  // F16423 · dayStartOf
  function make16423(env) {
    return H.capture(function dayStartOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = new RegExp("^(\\d{4})-(\\d{2})-(\\d{2})$", "");
      r3 = r4.exec;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      if (!(r2)) {
        r1 = null;
        return r1;
      }
      r6 = globalThis;
      r5 = H.globalValue("Date");
      r4 = r5.UTC;
      r7 = H.globalValue("Number");
      r3 = r2[1];
      r1 = void 0;
      r3 = Reflect.apply(r7, r1, [r3]);
      r8 = H.globalValue("Number");
      r7 = r2[2];
      r7 = Reflect.apply(r8, r1, [r7]);
      r0 = 1;
      r0 = r7 - r0;
      r6 = H.globalValue("Number");
      r2 = r2[3];
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = Reflect.apply(r4, r5, [r3, r0, r2]);
      return r2;
    }, env);
  }

  // F16424 · buildHeatGrid
  function make16424(env) {
    return H.capture(function buildHeatGrid(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r23 = env;
            r22 = arg1;
            r21 = arg2;
            r20 = arg3;
            r19 = arg4;
            r18 = globalThis;
            r14 = H.globalValue("Date");
            r15 = void 0;
            r34 = r15;
            r33 = r20;
            r14 = Reflect.construct(r14, [r33]);
            r15 = H.isObject(r14) ? r14 : r15;
            r14 = r15.getUTCDay;
            r14 = Reflect.apply(r14, r15, []);
            r8 = 6;
            r14 = r14 + r8;
            r11 = r23[16];
            r10 = 7;
            r8 = r14 % r10;
            r8 = r8 * r11;
            r3 = r20 - r8;
            r2 = 1;
            r8 = r19 - r2;
            r8 = r8 * r10;
            r8 = r8 * r11;
            r7 = r3 - r8;
            r14 = [];
            r5 = 0;
            r12 = r5 < r19;
            r13 = null;
            r11 = void 0;
            r17 = "0";
            r3 = 2;
            r16 = "-";
            r15 = "";
            r8 = 0;
            if (!r12) { block = 399; continue; }
          case 135:
            r25 = [];
            r6 = r8 * r10;
            r9 = r8;
            r0 = 0;
          case 148:
            r12 = r23[16];
            r1 = r6 + r0;
            r1 = r1 * r12;
            r4 = r7 + r1;
            r1 = r0;
            if (r4 < r21) { block = 357; continue; }
            if (r4 > r20) { block = 357; continue; }
            r24 = H.globalValue("Date");
            r26 = void 0;
            r34 = r26;
            r33 = r4;
            r24 = Reflect.construct(r24, [r33]);
            r26 = H.isObject(r24) ? r24 : r26;
            r27 = H.globalValue("String");
            r24 = r26.getUTCMonth;
            r24 = Reflect.apply(r24, r26, []);
            r24 = r24 + r2;
            r27 = Reflect.apply(r27, r11, [r24]);
            r24 = r27.padStart;
            r31 = Reflect.apply(r24, r27, [r3, r17]);
            r27 = H.globalValue("String");
            r24 = r26.getUTCDate;
            r24 = Reflect.apply(r24, r26, []);
            r27 = Reflect.apply(r27, r11, [r24]);
            r24 = r27.padStart;
            r29 = Reflect.apply(r24, r27, [r3, r17]);
            r24 = r26.getUTCFullYear;
            r33 = Reflect.apply(r24, r26, []);
            r24 = H.globalValue("HermesInternal");
            r24 = r24.concat;
            r34 = r15;
            r32 = r16;
            r30 = r16;
            r28 = Reflect.apply(r24, r34, [r33, r32, r31, r30, r29]);
            r26 = r25.push;
            r24 = {day: null, tokens: null};
            r24.day = r28;
            r27 = r22.get;
            r27 = Reflect.apply(r27, r22, [r28]);
            if (!(r27 == r13)) { block = 346; continue; }
            r27 = 0;
          case 346:
            r24.tokens = r27;
            r24 = Reflect.apply(r26, r25, [r24]);
            block = 367; continue;
          case 357:
            r24 = r25.push;
            r24 = Reflect.apply(r24, r25, [r13]);
          case 367:
            r0 = r1 + r2;
            if (r0 < r10) { block = 148; continue; }
            r24 = r14.push;
            r24 = Reflect.apply(r24, r14, [r25]);
            r8 = r9 + r2;
            if (r8 < r19) { block = 135; continue; }
          case 399:
            return r14;
        }
      }
    }, env);
  }

  // F16425 · monthLabelsOf
  function make16425(env) {
    return H.capture(function monthLabelsOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r15 = arg1;
            r14 = arg2;
            r8 = [];
            r9 = r15.length;
            r0 = 0;
            r7 = r0 < r9;
            r13 = "";
            r1 = 1;
            r12 = globalThis;
            r11 = "stats.month.";
            r6 = void 0;
            r3 = 12;
            r4 = 7;
            r5 = 5;
            r10 = r13;
            if (!r7) { block = 254; continue; }
          case 59:
            r18 = r15[r0];
            r17 = r18.find;
            r9 = make26963(r6);
            r9 = Reflect.apply(r17, r18, [r9]);
            r2 = r0;
            r18 = r10;
            r17 = r18;
            if (!r9) { block = 235; continue; }
            r21 = r9.day;
            r20 = r14;
            if (!(r20 === r6)) { block = 110; continue; }
            r20 = r16[20];
          case 110:
            r19 = H.globalValue("Number");
            r9 = r21.slice;
            r9 = Reflect.apply(r9, r21, [r5, r4]);
            r21 = Reflect.apply(r19, r6, [r9]);
            r19 = H.globalValue("Number");
            r9 = r19.isFinite;
            r19 = Reflect.apply(r9, r19, [r21]);
            r9 = r13;
            if (!r19) { block = 195; continue; }
            r7 = r21 >= r1;
            r9 = r13;
            if (!r7) { block = 195; continue; }
            r7 = r21 <= r3;
            r9 = r13;
            if (!r7) { block = 195; continue; }
            r19 = H.globalValue("HermesInternal");
            r19 = r19.concat;
            r19 = Reflect.apply(r19, r11, [r21]);
            r9 = Reflect.apply(r20, r6, [r19]);
          case 195:
            r17 = r18;
            if (!r9) { block = 235; continue; }
            r17 = r18;
            if (r9 === r18) { block = 235; continue; }
            r19 = r8.push;
            r18 = {column: null, label: null};
            r18.column = r2;
            r18.label = r9;
            r18 = Reflect.apply(r19, r8, [r18]);
            r17 = r9;
          case 235:
            r0 = r2 + r1;
            r9 = r15.length;
            r10 = r17;
            if (r0 < r9) { block = 59; continue; }
          case 254:
            return r8;
        }
      }
    }, env);
  }

  // F16426 · StatsHeatmapBase
  function make16426(env) {
    return H.capture(function StatsHeatmapBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r34 = H.scope(env);
              r8 = void 0;
              r15 = void 0;
              r5 = void 0;
              r28 = void 0;
              r27 = void 0;
              r14 = void 0;
              r13 = void 0;
              r16 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r11 = r1[0];
              r7 = r1[1];
              r0 = r7[8];
              r0 = Reflect.apply(r11, r8, [r0]);
              r2 = r0.c;
              r0 = 42;
              r3 = Reflect.apply(r2, r8, [r0]);
              r0 = arg1;
              r6 = r0.cells;
              r0 = r7[11];
              r0 = Reflect.apply(r11, r8, [r0]);
              r0 = r0.useTheme;
              r0 = Reflect.apply(r0, r8, []);
              r2 = r0.colors;
              r34[0] = r2;
              r0 = r7[12];
              r0 = Reflect.apply(r11, r8, [r0]);
              r0 = r0.useT;
              r9 = Reflect.apply(r0, r8, []);
              r34[1] = r9;
              r0 = r7[9];
              r0 = Reflect.apply(r11, r8, [r0]);
              r0 = r0.useReduceMotionPreference;
              r0 = Reflect.apply(r0, r8, []);
              r17 = false;
              r26 = r0 === r17;
              r34[2] = r26;
              r0 = r1[4];
              r10 = r0.useSharedValue;
              r4 = 1;
              r0 = r4;
              if (!r26) { block = 165; continue; }
              r0 = 0;
            case 165:
              handler = -1;
              r10 = Reflect.apply(r10, r8, [r0]);
              r34[3] = r10;
              r0 = r1[2];
              r12 = r0.useRef;
              r12 = Reflect.apply(r12, r8, [r17]);
              r34[4] = r12;
              r12 = r7[18];
              r12 = Reflect.apply(r11, r8, [r12]);
              r12 = r12.useSettledMeasured;
              r18 = 0;
              r12 = Reflect.apply(r12, r8, [r18]);
              r34[5] = r12;
              r17 = r12.value;
              r34[6] = r17;
              r19 = r3[0];
              if (!(r19 === r17)) { block = 261; continue; }
              r19 = r3[1];
              if (!(r19 === r26)) { block = 261; continue; }
              r19 = r3[2];
              if (!(r19 === r10)) { block = 261; continue; }
              r23 = r3[3];
              r19 = r3[4];
              block = 317; continue;
            case 261:
              handler = -1;
              r24 = make26964(r34);
              r25 = [];
              r25[0] = r17;
              r25[1] = r10;
              r25[2] = r26;
              r3[r18] = r17;
              r3[r4] = r26;
              r26 = 2;
              r3[r26] = r10;
              r26 = 3;
              r3[r26] = r24;
              r26 = 4;
              r3[r26] = r25;
              r19 = r25;
              r23 = r24;
            case 317:
              handler = -1;
              r0 = r0.useEffect;
              r0 = Reflect.apply(r0, r8, [r23, r19]);
              r0 = r3[5];
              if (!(r0 === r17)) { block = 342; continue; }
              r0 = r3[6];
              block = 379; continue;
            case 342:
              handler = -1;
              r7 = r7[17];
              r7 = Reflect.apply(r11, r8, [r7]);
              r7 = r7.heatMetrics;
              r7 = Reflect.apply(r7, r8, [r17]);
              r11 = 5;
              r3[r11] = r17;
              r11 = 6;
              r3[r11] = r7;
              r0 = r7;
            case 379:
              handler = -1;
              r7 = r0.weeks;
              r19 = r0.cellSize;
              r34[7] = r19;
              r17 = r0.gap;
              r11 = r19 + r17;
              r34[8] = r11;
              r0 = r3[7];
              if (!(r0 === r6)) { block = 449; continue; }
              r0 = r3[8];
              if (!(r0 === r11)) { block = 449; continue; }
              r0 = r3[9];
              if (!(r0 === r9)) { block = 449; continue; }
              r0 = r3[10];
              if (!(r0 === r7)) { block = 449; continue; }
              r0 = r3[11];
              block = 903; continue;
            case 449:
              handler = -1;
              r23 = globalThis;
              r23 = H.globalValue("Map");
              r24 = void 0;
              r44 = r24;
              r23 = Reflect.construct(r23, []);
              r24 = H.isObject(r23) ? r23 : r24;
              r15 = 0;
              r5 = 0;
              r26 = r6;
              r25 = H.begin(r26);
              r23 = null;
            case 484:
              handler = -1;
              r29 = r26;
              step = H.next(r25); if (step) { r29 = step.value; } else { r25 = r29 = void 0; };
              r30 = r25;
              if (r30 === r8) { block = 593; continue; }
              handler = 586;
              r28 = r29;
              r30 = r1[27];
              r29 = r29.day;
              r29 = Reflect.apply(r30, r8, [r29]);
              r27 = r29;
              if (r29 === r23) { block = 584; continue; }
              r31 = r24.set;
              r29 = r28;
              r30 = r29.day;
              r29 = r29.tokens;
              r29 = Reflect.apply(r31, r24, [r30, r29]);
              r29 = r15;
              if (r29 === r18) { block = 566; continue; }
              r30 = r27;
              r29 = r15;
              if (!(r30 < r29)) { block = 569; continue; }
            case 566:
              handler = 586;
              r15 = r27;
            case 569:
              handler = 586;
              r30 = r27;
              r29 = r5;
              if (!(r30 > r29)) { block = 582; continue; }
              r5 = r27;
            case 582:
              handler = 586;
              block = 484; continue;
            case 584:
              handler = 586;
              block = 484; continue;
            case 586:
              handler = -1;
              r23 = caught;
              H.close(r25, true);
              throw r23;
            case 593:
              handler = -1;
              r23 = r5;
              if (r23 === r18) { block = 624; continue; }
              r23 = r1[28];
              r42 = r15;
              r41 = r5;
              r44 = void 0;
              r43 = r24;
              r40 = r7;
              r15 = Reflect.apply(r23, r44, [r43, r42, r41, r40]);
              block = 628; continue;
            case 624:
              handler = -1;
              r15 = [];
            case 628:
              handler = -1;
              r14 = 0;
              r13 = r4;
              r4 = r15;
              r5 = H.begin(r4);
            case 639:
              handler = -1;
              r23 = r4;
              step = H.next(r5); if (step) { r25 = step.value; } else { r5 = r25 = void 0; };
              r23 = r5;
              if (r23 === r8) { block = 737; continue; }
              handler = 730;
              r23 = r25;
              r24 = H.begin(r23);
            case 659:
              handler = 730;
              r25 = r23;
              step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
              r26 = r24;
              if (r26 === r8) { block = 728; continue; }
              handler = 721;
              r16 = r25;
              if (r25) { block = 681; continue; }
              block = 659; continue;
            case 681:
              handler = 721;
              r27 = r14;
              r25 = r16;
              r26 = r25.tokens;
              r14 = r27 + r26;
              r26 = r25.tokens;
              r25 = r13;
              if (!(r26 > r25)) { block = 719; continue; }
              r25 = r16;
              r13 = r25.tokens;
            case 719:
              handler = 721;
              block = 659; continue;
            case 721:
              handler = 730;
              r23 = caught;
              H.close(r24, true);
              throw r23;
            case 728:
              handler = 730;
              block = 639; continue;
            case 730:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 737:
              handler = -1;
              r5 = [];
              r22 = -Infinity;
              r4 = r1[29];
              r23 = Reflect.apply(r4, r8, [r15, r9]);
              r4 = r23;
              r16 = H.begin(r4);
            case 767:
              handler = -1;
              r23 = r4;
              step = H.next(r16); if (step) { r23 = step.value; } else { r16 = r23 = void 0; };
              r24 = r16;
              if (r24 === r8) { block = 839; continue; }
              handler = 832;
              r21 = r23;
              r23 = r23.column;
              r24 = r23 * r11;
              r20 = r24;
              r23 = r22;
              r24 = r24 - r23;
              r23 = r1[17];
              if (r24 < r23) { block = 830; continue; }
              r22 = r20;
              r24 = r5.push;
              r23 = r21;
              r23 = Reflect.apply(r24, r5, [r23]);
              block = 767; continue;
            case 830:
              handler = 832;
              block = 767; continue;
            case 832:
              handler = -1;
              r4 = caught;
              H.close(r16, true);
              throw r4;
            case 839:
              handler = -1;
              r4 = {grid: null, total: null, peak: null, months: null};
              r4.grid = r15;
              r4.total = r14;
              r4.peak = r13;
              r4.months = r5;
              r5 = 7;
              r3[r5] = r6;
              r5 = 8;
              r3[r5] = r11;
              r5 = 9;
              r3[r5] = r9;
              r5 = 10;
              r3[r5] = r7;
              r5 = 11;
              r3[r5] = r4;
              r0 = r4;
            case 903:
              handler = -1;
              r16 = r0.grid;
              r13 = r0.total;
              r14 = r0.peak;
              r34[9] = r14;
              r15 = r0.months;
              r0 = r3[12];
              if (!(r0 === r9)) { block = 952; continue; }
              r0 = r3[13];
              if (!(r0 === r7)) { block = 952; continue; }
              r20 = r3[14];
              block = 996; continue;
            case 952:
              handler = -1;
              r4 = {count: null};
              r4.count = r7;
              r0 = "stats.heat.title";
              r0 = Reflect.apply(r9, r8, [r0, r4]);
              r4 = 12;
              r3[r4] = r9;
              r4 = 13;
              r3[r4] = r7;
              r4 = 14;
              r3[r4] = r0;
              r20 = r0;
            case 996:
              handler = -1;
              r4 = r3[15];
              r0 = r2.border;
              if (!(r4 === r0)) { block = 1028; continue; }
              r4 = r3[16];
              r0 = r2.cardBg;
              if (!(r4 === r0)) { block = 1028; continue; }
              r6 = r3[17];
              block = 1107; continue;
            case 1028:
              handler = -1;
              r0 = r1[41];
              r4 = r0.card;
              r0 = [];
              r0[0] = r4;
              r4 = {backgroundColor: null, borderColor: null};
              r5 = r2.cardBg;
              r4.backgroundColor = r5;
              r5 = r2.border;
              r4.borderColor = r5;
              r0[1] = r4;
              r5 = r2.border;
              r4 = 15;
              r3[r4] = r5;
              r5 = r2.cardBg;
              r4 = 16;
              r3[r4] = r5;
              r4 = 17;
              r3[r4] = r0;
              r6 = r0;
            case 1107:
              handler = -1;
              r4 = r3[18];
              r0 = r2.text;
              if (!(r4 === r0)) { block = 1126; continue; }
              r21 = r3[19];
              block = 1185; continue;
            case 1126:
              handler = -1;
              r0 = r1[41];
              r4 = r0.cardTitle;
              r0 = [];
              r0[0] = r4;
              r4 = {color: null};
              r5 = r2.text;
              r4.color = r5;
              r0[1] = r4;
              r5 = r2.text;
              r4 = 18;
              r3[r4] = r5;
              r4 = 19;
              r3[r4] = r0;
              r21 = r0;
            case 1185:
              handler = -1;
              r0 = r3[20];
              if (!(r0 === r21)) { block = 1207; continue; }
              r0 = r3[21];
              if (!(r0 === r20)) { block = 1207; continue; }
              r5 = r3[22];
              block = 1313; continue;
            case 1207:
              handler = -1;
              r23 = r1[7];
              r22 = r23.jsx;
              r0 = r1[3];
              r4 = r0.View;
              r0 = {style: null, children: null};
              r24 = r1[41];
              r24 = r24.cardHead;
              r0.style = r24;
              r25 = r23.jsx;
              r23 = r1[6];
              r24 = r23.default;
              r23 = {style: null, children: null};
              r23.style = r21;
              r23.children = r20;
              r23 = Reflect.apply(r25, r8, [r24, r23]);
              r0.children = r23;
              r0 = Reflect.apply(r22, r8, [r4, r0]);
              r4 = 20;
              r3[r4] = r21;
              r4 = 21;
              r3[r4] = r20;
              r4 = 22;
              r3[r4] = r0;
              r5 = r0;
            case 1313:
              handler = -1;
              r0 = r3[23];
              if (!(r0 === r19)) { block = 1453; continue; }
              r4 = r3[24];
              r0 = r2.accent;
              if (!(r4 === r0)) { block = 1453; continue; }
              r4 = r3[25];
              r0 = r2.background;
              if (!(r4 === r0)) { block = 1453; continue; }
              r4 = r3[26];
              r0 = r2.textMuted;
              if (!(r4 === r0)) { block = 1453; continue; }
              r0 = r3[27];
              if (!(r0 === r17)) { block = 1453; continue; }
              r0 = r3[28];
              if (!(r0 === r16)) { block = 1453; continue; }
              r0 = r3[29];
              if (!(r0 === r15)) { block = 1453; continue; }
              r0 = r3[30];
              if (!(r0 === r14)) { block = 1453; continue; }
              r0 = r3[31];
              if (!(r0 === r13)) { block = 1453; continue; }
              r0 = r3[32];
              if (!(r0 === r12)) { block = 1453; continue; }
              r0 = r3[33];
              if (!(r0 === r11)) { block = 1453; continue; }
              r0 = r3[34];
              if (!(r0 === r10)) { block = 1453; continue; }
              r0 = r3[35];
              if (!(r0 === r9)) { block = 1453; continue; }
              r0 = r3[36];
              if (!(r0 === r7)) { block = 1453; continue; }
              r4 = r3[37];
              block = 2481; continue;
            case 1453:
              handler = -1;
              r0 = r16.length;
              if (r0 === r18) { block = 2273; continue; }
              r27 = r1[7];
              r20 = r27.jsxs;
              r18 = r27.Fragment;
              r0 = {children: null};
              r23 = r27.jsxs;
              r25 = r1[3];
              r22 = r25.View;
              r21 = {style: null, onLayout: null, children: null};
              r30 = r1[41];
              r24 = r30.heatBody;
              r21.style = r24;
              r24 = make26965(r34);
              r21.onLayout = r24;
              r28 = r27.jsx;
              r26 = r25.View;
              r24 = {style: null, children: null};
              r29 = r30.monthRow;
              r32 = [];
              r32[0] = r29;
              r33 = {width: null, marginLeft: null};
              r29 = r7 * r11;
              r29 = r29 - r17;
              r33.width = r29;
              r31 = r1[0];
              r29 = r1[1];
              r35 = r29[17];
              r35 = Reflect.apply(r31, r8, [r35]);
              r35 = r35.HEAT_LABEL_WIDTH;
              r35 = r35 + r17;
              r33.marginLeft = r35;
              r32[1] = r33;
              r24.style = r32;
              r33 = r15.map;
              r32 = make26966(r34);
              r32 = Reflect.apply(r33, r15, [r32]);
              r24.children = r32;
              r26 = Reflect.apply(r28, r8, [r26, r24]);
              r24 = [];
              r24[0] = r26;
              r32 = r27.jsxs;
              r28 = r25.View;
              r26 = {style: null, children: null};
              r33 = r30.heatGridRow;
              r26.style = r33;
              r36 = r27.jsx;
              r35 = r25.View;
              r33 = {style: null, children: null};
              r38 = r30.weekdayCol;
              r37 = [];
              r37[0] = r38;
              r38 = {marginRight: null};
              r38.marginRight = r17;
              r37[1] = r38;
              r33.style = r37;
              r39 = r1[18];
              r38 = r39.map;
              r37 = make26967(r34);
              r37 = Reflect.apply(r38, r39, [r37]);
              r33.children = r37;
              r35 = Reflect.apply(r36, r8, [r35, r33]);
              r33 = [];
              r33[0] = r35;
              r37 = r27.jsx;
              r36 = r25.View;
              r35 = {style: null, children: null};
              r39 = r30.heatColumns;
              r38 = [];
              r38[0] = r39;
              r39 = {columnGap: null};
              r39.columnGap = r17;
              r38[1] = r39;
              r35.style = r38;
              r39 = r16.map;
              r38 = make26968(r34);
              r38 = Reflect.apply(r39, r16, [r38]);
              r35.children = r38;
              r35 = Reflect.apply(r37, r8, [r36, r35]);
              r33[1] = r35;
              r26.children = r33;
              r26 = Reflect.apply(r32, r8, [r28, r26]);
              r24[1] = r26;
              r21.children = r24;
              r22 = Reflect.apply(r23, r8, [r22, r21]);
              r21 = [];
              r21[0] = r22;
              r24 = r27.jsxs;
              r23 = r25.View;
              r22 = {style: null, children: null};
              r26 = r30.heatFoot;
              r22.style = r26;
              r32 = r27.jsxs;
              r28 = r25.View;
              r25 = {style: null, children: null};
              r26 = r30.heatLegend;
              r25.style = r26;
              r36 = r27.jsx;
              r26 = r1[6];
              r35 = r26.default;
              r33 = {style: null, children: null};
              r38 = r30.legendTiny;
              r37 = [];
              r37[0] = r38;
              r38 = {color: null};
              r39 = r2.textMuted;
              r38.color = r39;
              r37[1] = r38;
              r33.style = r37;
              r37 = "stats.heat.less";
              r37 = Reflect.apply(r9, r8, [r37]);
              r33.children = r37;
              r35 = Reflect.apply(r36, r8, [r35, r33]);
              r33 = [];
              r33[0] = r35;
              r35 = r29[17];
              r35 = Reflect.apply(r31, r8, [r35]);
              r36 = r35.HEAT_TIER_OPACITY;
              r35 = r36.map;
              r34 = make26969(r34);
              r34 = Reflect.apply(r35, r36, [r34]);
              r33[1] = r34;
              r36 = r27.jsx;
              r35 = r26.default;
              r34 = {style: null, children: null};
              r38 = r30.legendTiny;
              r37 = [];
              r37[0] = r38;
              r38 = {color: null};
              r39 = r2.textMuted;
              r38.color = r39;
              r37[1] = r38;
              r34.style = r37;
              r37 = "stats.heat.more";
              r37 = Reflect.apply(r9, r8, [r37]);
              r34.children = r37;
              r34 = Reflect.apply(r36, r8, [r35, r34]);
              r33[2] = r34;
              r25.children = r33;
              r28 = Reflect.apply(r32, r8, [r28, r25]);
              r25 = [];
              r25[0] = r28;
              r28 = r27.jsx;
              r27 = r26.default;
              r26 = {style: null, children: null};
              r32 = r30.heatTotal;
              r30 = [];
              r30[0] = r32;
              r32 = {color: null};
              r33 = r2.textMuted;
              r32.color = r33;
              r30[1] = r32;
              r26.style = r30;
              r30 = {count: null, tokens: null};
              r30.count = r7;
              r29 = r29[13];
              r29 = Reflect.apply(r31, r8, [r29]);
              r29 = r29.formatTokens;
              r29 = Reflect.apply(r29, r8, [r13]);
              r30.tokens = r29;
              r29 = "stats.heat.total";
              r29 = Reflect.apply(r9, r8, [r29, r30]);
              r26.children = r29;
              r26 = Reflect.apply(r28, r8, [r27, r26]);
              r25[1] = r26;
              r22.children = r25;
              r22 = Reflect.apply(r24, r8, [r23, r22]);
              r21[1] = r22;
              r0.children = r21;
              r0 = Reflect.apply(r20, r8, [r18, r0]);
              block = 2357; continue;
            case 2273:
              handler = -1;
              r18 = r1[7];
              r21 = r18.jsx;
              r18 = r1[6];
              r20 = r18.default;
              r18 = {style: null, children: null};
              r22 = r1[41];
              r23 = r22.emptyHint;
              r22 = [];
              r22[0] = r23;
              r23 = {color: null};
              r24 = r2.textMuted;
              r23.color = r24;
              r22[1] = r23;
              r18.style = r22;
              r22 = "stats.heat.noActivity";
              r22 = Reflect.apply(r9, r8, [r22]);
              r18.children = r22;
              r0 = Reflect.apply(r21, r8, [r20, r18]);
            case 2357:
              handler = -1;
              r18 = 23;
              r3[r18] = r19;
              r19 = r2.accent;
              r18 = 24;
              r3[r18] = r19;
              r19 = r2.background;
              r18 = 25;
              r3[r18] = r19;
              r18 = r2.textMuted;
              r2 = 26;
              r3[r2] = r18;
              r2 = 27;
              r3[r2] = r17;
              r2 = 28;
              r3[r2] = r16;
              r2 = 29;
              r3[r2] = r15;
              r2 = 30;
              r3[r2] = r14;
              r2 = 31;
              r3[r2] = r13;
              r2 = 32;
              r3[r2] = r12;
              r2 = 33;
              r3[r2] = r11;
              r2 = 34;
              r3[r2] = r10;
              r2 = 35;
              r3[r2] = r9;
              r2 = 36;
              r3[r2] = r7;
              r2 = 37;
              r3[r2] = r0;
              r4 = r0;
            case 2481:
              handler = -1;
              r0 = r3[38];
              if (!(r0 === r6)) { block = 2511; continue; }
              r0 = r3[39];
              if (!(r0 === r5)) { block = 2511; continue; }
              r0 = r3[40];
              if (!(r0 === r4)) { block = 2511; continue; }
              r0 = r3[41];
              block = 2592; continue;
            case 2511:
              handler = -1;
              r2 = r1[7];
              r7 = r2.jsxs;
              r1 = r1[3];
              r2 = r1.View;
              r1 = {style: null, children: null};
              r1.style = r6;
              r9 = [];
              r9[0] = r5;
              r9[1] = r4;
              r1.children = r9;
              r1 = Reflect.apply(r7, r8, [r2, r1]);
              r2 = 38;
              r3[r2] = r6;
              r2 = 39;
              r3[r2] = r5;
              r2 = 40;
              r3[r2] = r4;
              r2 = 41;
              r3[r2] = r1;
              r0 = r1;
            case 2592:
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

  // F16427 · _temp
  function make16427(env) {
    return H.capture(function _temp(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F16428 · RingSegment
  function make16428(env) {
    return H.capture(function RingSegment(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r11 = arg1;
            r18 = r9[0];
            r17 = r9[1];
            r8 = r17[8];
            r6 = void 0;
            r8 = Reflect.apply(r18, r6, [r8]);
            r8 = r8.c;
            r0 = 10;
            r10 = Reflect.apply(r8, r6, [r0]);
            r8 = r11.index;
            r12 = r11.color;
            r13 = r11.arc;
            r15 = r11.targetTotal;
            r16 = r11.sweep;
            r20 = r11.spanFrom;
            r19 = r11.spanTo;
            r11 = r9[4];
            r11 = r11.useAnimatedProps;
            r21 = r9[36];
            r14 = [];
            r14[0] = r21;
            r14[1] = r20;
            r14[2] = r19;
            r14[3] = r16;
            r16 = r9[39];
            r14[4] = r16;
            r16 = r9[38];
            r14[5] = r16;
            r14[6] = r15;
            r15 = r17[20];
            r15 = Reflect.apply(r18, r6, [r15]);
            r15 = r15.ringArcs;
            r14[7] = r15;
            r14[8] = r8;
            r8 = r17[20];
            r8 = Reflect.apply(r18, r6, [r8]);
            r8 = r8.RING_CIRCUMFERENCE;
            r14[9] = r8;
            r8 = H.scope(null);
            r8[0] = r6;
            r8[1] = r6;
            r8[2] = r6;
            r8[3] = r6;
            r8[4] = r6;
            r8[5] = r6;
            r8[6] = r6;
            r8[7] = r6;
            r8[8] = r6;
            r27 = r14;
            r15 = H.begin(r27);
            r14 = r27;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r14 = r15;
            r5 = r14 === r6;
            r14 = void 0;
            if (r5) { block = 244; continue; }
            r14 = r16;
          case 244:
            r26 = void 0;
            if (r5) { block = 277; continue; }
            r16 = r27;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r19 = r15;
            r7 = r19 === r6;
            r26 = void 0;
            r5 = r7;
            if (r7) { block = 277; continue; }
            r26 = r16;
            r5 = r7;
          case 277:
            r8[0] = r26;
            r25 = void 0;
            if (r5) { block = 314; continue; }
            r16 = r27;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r19 = r15;
            r7 = r19 === r6;
            r25 = void 0;
            r5 = r7;
            if (r7) { block = 314; continue; }
            r25 = r16;
            r5 = r7;
          case 314:
            r8[1] = r25;
            r24 = void 0;
            if (r5) { block = 351; continue; }
            r16 = r27;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r19 = r15;
            r7 = r19 === r6;
            r24 = void 0;
            r5 = r7;
            if (r7) { block = 351; continue; }
            r24 = r16;
            r5 = r7;
          case 351:
            r8[2] = r24;
            r23 = void 0;
            if (r5) { block = 388; continue; }
            r16 = r27;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r19 = r15;
            r7 = r19 === r6;
            r23 = void 0;
            r5 = r7;
            if (r7) { block = 388; continue; }
            r23 = r16;
            r5 = r7;
          case 388:
            r8[3] = r23;
            r22 = void 0;
            if (r5) { block = 425; continue; }
            r16 = r27;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r19 = r15;
            r7 = r19 === r6;
            r22 = void 0;
            r5 = r7;
            if (r7) { block = 425; continue; }
            r22 = r16;
            r5 = r7;
          case 425:
            r8[4] = r22;
            r21 = void 0;
            if (r5) { block = 462; continue; }
            r16 = r27;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r19 = r15;
            r7 = r19 === r6;
            r21 = void 0;
            r5 = r7;
            if (r7) { block = 462; continue; }
            r21 = r16;
            r5 = r7;
          case 462:
            r8[5] = r21;
            r20 = void 0;
            if (r5) { block = 499; continue; }
            r16 = r27;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r19 = r15;
            r7 = r19 === r6;
            r20 = void 0;
            r5 = r7;
            if (r7) { block = 499; continue; }
            r20 = r16;
            r5 = r7;
          case 499:
            r8[6] = r20;
            r19 = void 0;
            if (r5) { block = 536; continue; }
            r16 = r27;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r28 = r15;
            r7 = r28 === r6;
            r19 = void 0;
            r5 = r7;
            if (r7) { block = 536; continue; }
            r19 = r16;
            r5 = r7;
          case 536:
            r8[7] = r19;
            r16 = void 0;
            if (r5) { block = 570; continue; }
            step = H.next(r15); if (step) { r27 = step.value; } else { r15 = r27 = void 0; };
            r28 = r15;
            r7 = r28 === r6;
            r16 = void 0;
            r5 = r7;
            if (r7) { block = 570; continue; }
            r16 = r27;
            r5 = r7;
          case 570:
            r8[8] = r16;
            if (r5) { block = 580; continue; }
            H.close(r15, false);
          case 580:
            r8 = make33978(r8);
            r15 = [];
            r15[0] = r26;
            r15[1] = r25;
            r15[2] = r24;
            r15[3] = r23;
            r15[4] = r22;
            r15[5] = r21;
            r15[6] = r20;
            r15[7] = r19;
            r15[8] = r16;
            r8.__closure = r15;
            r0 = 2854425721870.0;
            r8.__workletHash = r0;
            r8.__initData = r14;
            r14 = Reflect.apply(r11, r6, [r8]);
            r8 = r17[20];
            r8 = Reflect.apply(r18, r6, [r8]);
            r8 = r8.RING_SIZE;
            r3 = 2;
            r0 = r8 / r3;
            r8 = r13.visible;
            r2 = 0;
            r1 = 0;
            if (!r8) { block = 695; continue; }
            r1 = 1;
          case 695:
            r8 = r17[20];
            r8 = Reflect.apply(r18, r6, [r8]);
            r11 = r8.RING_CIRCUMFERENCE;
            r8 = r13.length;
            r15 = r11 - r8;
            r11 = r10[0];
            r8 = r13.length;
            if (!(r11 === r8)) { block = 746; continue; }
            r8 = r10[1];
            if (!(r8 === r15)) { block = 746; continue; }
            r11 = r10[2];
            block = 786; continue;
          case 746:
            r16 = r13.length;
            r8 = [];
            r8[0] = r16;
            r8[1] = r15;
            r16 = r13.length;
            r10[r2] = r16;
            r2 = 1;
            r10[r2] = r15;
            r10[r3] = r8;
            r11 = r8;
          case 786:
            r8 = r10[3];
            if (!(r8 === r14)) { block = 853; continue; }
            r15 = r10[4];
            r8 = r13.offset;
            if (!(r15 === r8)) { block = 853; continue; }
            r15 = r10[5];
            r8 = r13.strokeWidth;
            if (!(r15 === r8)) { block = 853; continue; }
            r8 = r10[6];
            if (!(r8 === r12)) { block = 853; continue; }
            r8 = r10[7];
            if (!(r8 === r1)) { block = 853; continue; }
            r8 = r10[8];
            if (!(r8 === r11)) { block = 853; continue; }
            r8 = r10[9];
            block = 1048; continue;
          case 853:
            r15 = r9[7];
            r16 = r15.jsx;
            r15 = r9[8];
            r9 = {cx: null, cy: null, r: null, fill: "none", stroke: null, strokeLinecap: "round", transform: null, strokeWidth: null, strokeOpacity: null, strokeDasharray: null, strokeDashoffset: null, animatedProps: null};
            r9.cx = r0;
            r9.cy = r0;
            r17 = r17[20];
            r17 = Reflect.apply(r18, r6, [r17]);
            r17 = r17.RING_RADIUS;
            r9.r = r17;
            r9.stroke = r12;
            r17 = globalThis;
            r17 = H.globalValue("HermesInternal");
            r20 = r17.concat;
            r29 = ")";
            r31 = " ";
            r33 = "rotate(-90 ";
            r32 = r0;
            r30 = r0;
            r17 = Reflect.apply(r20, r33, [r32, r31, r30, r29]);
            r9.transform = r17;
            r17 = r13.strokeWidth;
            r9.strokeWidth = r17;
            r9.strokeOpacity = r1;
            r9.strokeDasharray = r11;
            r17 = r13.offset;
            r9.strokeDashoffset = r17;
            r9.animatedProps = r14;
            r9 = Reflect.apply(r16, r6, [r15, r9]);
            r0 = 3;
            r10[r0] = r14;
            r14 = r13.offset;
            r0 = 4;
            r10[r0] = r14;
            r13 = r13.strokeWidth;
            r0 = 5;
            r10[r0] = r13;
            r0 = 6;
            r10[r0] = r12;
            r0 = 7;
            r10[r0] = r1;
            r0 = 8;
            r10[r0] = r11;
            r0 = 9;
            r10[r0] = r9;
            r8 = r9;
          case 1048:
            return r8;
        }
      }
    }, env);
  }

  // F16429 · StatsCompositionSection
  function make16429(env) {
    return H.capture(function StatsCompositionSection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r19 = H.scope(env);
            r47 = r7[0];
            r33 = r7[1];
            r6 = r33[8];
            r4 = void 0;
            r6 = Reflect.apply(r47, r4, [r6]);
            r6 = r6.c;
            r0 = 95;
            r8 = Reflect.apply(r6, r4, [r0]);
            r6 = arg1;
            r6 = r6.composition;
            r9 = r33[11];
            r9 = Reflect.apply(r47, r4, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r4, []);
            r16 = r9.colors;
            r19[0] = r16;
            r9 = r33[12];
            r9 = Reflect.apply(r47, r4, [r9]);
            r9 = r9.useT;
            r41 = Reflect.apply(r9, r4, []);
            r9 = r33[9];
            r9 = Reflect.apply(r47, r4, [r9]);
            r9 = r9.useReduceMotionPreference;
            r14 = Reflect.apply(r9, r4, []);
            r50 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.max;
            r9 = r6.systemTokens;
            r1 = 0;
            r12 = Reflect.apply(r10, r11, [r1, r9]);
            r11 = H.globalValue("Math");
            r10 = r11.max;
            r9 = r6.toolsTokens;
            r10 = Reflect.apply(r10, r11, [r1, r9]);
            r11 = H.globalValue("Math");
            r9 = r11.max;
            r6 = r6.messageTokens;
            r9 = Reflect.apply(r9, r11, [r1, r6]);
            r6 = r8[0];
            if (!(r6 === r12)) { block = 220; continue; }
            r6 = r8[1];
            if (!(r6 === r10)) { block = 220; continue; }
            r6 = r8[2];
            if (!(r6 === r9)) { block = 220; continue; }
            r11 = r8[3];
            block = 264; continue;
          case 220:
            r6 = [];
            r6[0] = r12;
            r6[1] = r10;
            r6[2] = r9;
            r8[r1] = r12;
            r0 = 1;
            r8[r0] = r10;
            r0 = 2;
            r8[r0] = r9;
            r0 = 3;
            r8[r0] = r6;
            r11 = r6;
          case 264:
            r6 = r8[4];
            if (!(r6 === r41)) { block = 278; continue; }
            r9 = r8[5];
            block = 304; continue;
          case 278:
            r6 = "stats.composition.system";
            r6 = Reflect.apply(r41, r4, [r6]);
            r0 = 4;
            r8[r0] = r41;
            r0 = 5;
            r8[r0] = r6;
            r9 = r6;
          case 304:
            r10 = r8[6];
            r6 = r16.chartSystem;
            if (!(r10 === r6)) { block = 332; continue; }
            r6 = r8[7];
            if (!(r6 === r9)) { block = 332; continue; }
            r10 = r8[8];
            block = 386; continue;
          case 332:
            r6 = {key: "system", label: null, color: null};
            r6.label = r9;
            r12 = r16.chartSystem;
            r6.color = r12;
            r12 = r16.chartSystem;
            r0 = 6;
            r8[r0] = r12;
            r0 = 7;
            r8[r0] = r9;
            r0 = 8;
            r8[r0] = r6;
            r10 = r6;
          case 386:
            r6 = r8[9];
            if (!(r6 === r41)) { block = 400; continue; }
            r12 = r8[10];
            block = 426; continue;
          case 400:
            r6 = "stats.composition.tools";
            r6 = Reflect.apply(r41, r4, [r6]);
            r0 = 9;
            r8[r0] = r41;
            r0 = 10;
            r8[r0] = r6;
            r12 = r6;
          case 426:
            r9 = r8[11];
            r6 = r16.chartTools;
            if (!(r9 === r6)) { block = 454; continue; }
            r6 = r8[12];
            if (!(r6 === r12)) { block = 454; continue; }
            r9 = r8[13];
            block = 508; continue;
          case 454:
            r6 = {key: "tools", label: null, color: null};
            r6.label = r12;
            r13 = r16.chartTools;
            r6.color = r13;
            r13 = r16.chartTools;
            r0 = 11;
            r8[r0] = r13;
            r0 = 12;
            r8[r0] = r12;
            r0 = 13;
            r8[r0] = r6;
            r9 = r6;
          case 508:
            r6 = r8[14];
            if (!(r6 === r41)) { block = 522; continue; }
            r13 = r8[15];
            block = 548; continue;
          case 522:
            r6 = "stats.composition.messages";
            r6 = Reflect.apply(r41, r4, [r6]);
            r0 = 14;
            r8[r0] = r41;
            r0 = 15;
            r8[r0] = r6;
            r13 = r6;
          case 548:
            r12 = r8[16];
            r6 = r16.chartMessages;
            if (!(r12 === r6)) { block = 576; continue; }
            r6 = r8[17];
            if (!(r6 === r13)) { block = 576; continue; }
            r12 = r8[18];
            block = 630; continue;
          case 576:
            r6 = {key: "message", label: null, color: null};
            r6.label = r13;
            r15 = r16.chartMessages;
            r6.color = r15;
            r15 = r16.chartMessages;
            r0 = 16;
            r8[r0] = r15;
            r0 = 17;
            r8[r0] = r13;
            r0 = 18;
            r8[r0] = r6;
            r12 = r6;
          case 630:
            r6 = r8[19];
            if (!(r6 === r12)) { block = 660; continue; }
            r6 = r8[20];
            if (!(r6 === r10)) { block = 660; continue; }
            r6 = r8[21];
            if (!(r6 === r9)) { block = 660; continue; }
            r15 = r8[22];
            block = 707; continue;
          case 660:
            r6 = [];
            r6[0] = r10;
            r6[1] = r9;
            r6[2] = r12;
            r0 = 19;
            r8[r0] = r12;
            r0 = 20;
            r8[r0] = r10;
            r0 = 21;
            r8[r0] = r9;
            r0 = 22;
            r8[r0] = r6;
            r15 = r6;
          case 707:
            r9 = r11[0];
            r6 = r11[1];
            r9 = r9 + r6;
            r6 = r11[2];
            r35 = r9 + r6;
            r19[1] = r35;
            r9 = H.scope(env);
            r9[0] = r11;
            r9[1] = r14;
            r9[2] = r4;
            r9[3] = r4;
            r9[4] = r4;
            r9[5] = r4;
            r9[6] = r4;
            r9[7] = r4;
            r9[8] = r4;
            r9[9] = r4;
            r9[10] = r4;
            r10 = r11;
            r6 = H.begin(r10);
            r12 = r10;
            step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
            r13 = r6;
            r3 = r13 === r4;
            r20 = void 0;
            if (r3) { block = 806; continue; }
            r20 = r12;
          case 806:
            r9[2] = r20;
            r18 = void 0;
            if (r3) { block = 843; continue; }
            r12 = r10;
            step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
            r13 = r6;
            r5 = r13 === r4;
            r18 = void 0;
            r3 = r5;
            if (r5) { block = 843; continue; }
            r18 = r12;
            r3 = r5;
          case 843:
            r9[3] = r18;
            r17 = void 0;
            if (r3) { block = 877; continue; }
            step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
            r12 = r6;
            r5 = r12 === r4;
            r17 = void 0;
            r3 = r5;
            if (r5) { block = 877; continue; }
            r17 = r10;
            r3 = r5;
          case 877:
            r9[4] = r17;
            if (r3) { block = 887; continue; }
            H.close(r6, false);
          case 887:
            r10 = r7[2];
            r12 = r10.useState;
            r6 = make26970(r9);
            r12 = Reflect.apply(r12, r4, [r6]);
            r21 = r12;
            r6 = H.begin(r21);
            r12 = r21;
            step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
            r13 = r6;
            r3 = r13 === r4;
            r13 = void 0;
            if (r3) { block = 934; continue; }
            r13 = r12;
          case 934:
            r12 = void 0;
            if (r3) { block = 964; continue; }
            step = H.next(r6); if (step) { r21 = step.value; } else { r6 = r21 = void 0; };
            r22 = r6;
            r5 = r22 === r4;
            r12 = void 0;
            r3 = r5;
            if (r5) { block = 964; continue; }
            r12 = r21;
            r3 = r5;
          case 964:
            r9[5] = r12;
            if (r3) { block = 974; continue; }
            H.close(r6, false);
          case 974:
            r6 = r10.useState;
            r12 = Reflect.apply(r6, r4, [r1]);
            r21 = r12;
            r6 = H.begin(r21);
            r12 = r21;
            step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
            r22 = r6;
            r3 = r22 === r4;
            r45 = void 0;
            if (r3) { block = 1012; continue; }
            r45 = r12;
          case 1012:
            r12 = void 0;
            if (r3) { block = 1042; continue; }
            step = H.next(r6); if (step) { r21 = step.value; } else { r6 = r21 = void 0; };
            r22 = r6;
            r5 = r22 === r4;
            r12 = void 0;
            r3 = r5;
            if (r5) { block = 1042; continue; }
            r12 = r21;
            r3 = r5;
          case 1042:
            r9[6] = r12;
            if (r3) { block = 1052; continue; }
            H.close(r6, false);
          case 1052:
            r6 = r10.useRef;
            r3 = null;
            r6 = Reflect.apply(r6, r4, [r3]);
            r9[7] = r6;
            r12 = r7[4];
            r21 = r12.useSharedValue;
            r22 = r11.map;
            r6 = make26971(r4);
            r6 = Reflect.apply(r22, r11, [r6]);
            r44 = Reflect.apply(r21, r4, [r6]);
            r9[8] = r44;
            r6 = r12.useSharedValue;
            r43 = Reflect.apply(r6, r4, [r11]);
            r9[9] = r43;
            r6 = r12.useSharedValue;
            r0 = 1;
            r3 = false;
            r2 = r0;
            if (!(r14 === r3)) { block = 1134; continue; }
            r2 = 0;
          case 1134:
            r42 = Reflect.apply(r6, r4, [r2]);
            r9[10] = r42;
            r21 = r10.useCallback;
            r11 = [];
            r11[0] = r44;
            r11[1] = r43;
            r6 = make26972(r9);
            r6 = Reflect.apply(r21, r4, [r6, r11]);
            r11 = r10.useEffect;
            r10 = [];
            r10[0] = r20;
            r10[1] = r18;
            r10[2] = r17;
            r10[3] = r14;
            r10[4] = r44;
            r10[5] = r43;
            r10[6] = r42;
            r9 = make26973(r9);
            r9 = Reflect.apply(r11, r4, [r9, r10]);
            r10 = r12.useAnimatedReaction;
            r9 = r7[34];
            r11 = [];
            r11[0] = r9;
            r11[1] = r42;
            r9 = H.scope(null);
            r9[0] = r4;
            r18 = r11;
            r14 = H.begin(r18);
            r11 = r18;
            step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
            r11 = r14;
            r3 = r11 === r4;
            r11 = void 0;
            if (r3) { block = 1279; continue; }
            r11 = r17;
          case 1279:
            r17 = void 0;
            if (r3) { block = 1309; continue; }
            step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
            r20 = r14;
            r5 = r20 === r4;
            r17 = void 0;
            r3 = r5;
            if (r5) { block = 1309; continue; }
            r17 = r18;
            r3 = r5;
          case 1309:
            r9[0] = r17;
            if (r3) { block = 1319; continue; }
            H.close(r14, false);
          case 1319:
            r9 = make33976(r9);
            r14 = [];
            r14[0] = r17;
            r9.__closure = r14;
            r2 = 12078184442790.0;
            r9.__workletHash = r2;
            r9.__initData = r11;
            r14 = r7[35];
            r11 = [];
            r11[0] = r14;
            r3 = r7[32];
            r11[1] = r3;
            r12 = r12.runOnJS;
            r11[2] = r12;
            r11[3] = r6;
            r6 = H.scope(null);
            r6[0] = r4;
            r6[1] = r4;
            r6[2] = r4;
            r20 = r11;
            r12 = H.begin(r20);
            r11 = r20;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r11 = r12;
            r3 = r11 === r4;
            r11 = void 0;
            if (r3) { block = 1440; continue; }
            r11 = r14;
          case 1440:
            r18 = void 0;
            if (r3) { block = 1473; continue; }
            r14 = r20;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r17 = r12;
            r5 = r17 === r4;
            r18 = void 0;
            r3 = r5;
            if (r5) { block = 1473; continue; }
            r18 = r14;
            r3 = r5;
          case 1473:
            r6[0] = r18;
            r17 = void 0;
            if (r3) { block = 1510; continue; }
            r14 = r20;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r21 = r12;
            r5 = r21 === r4;
            r17 = void 0;
            r3 = r5;
            if (r5) { block = 1510; continue; }
            r17 = r14;
            r3 = r5;
          case 1510:
            r6[1] = r17;
            r14 = void 0;
            if (r3) { block = 1544; continue; }
            step = H.next(r12); if (step) { r20 = step.value; } else { r12 = r20 = void 0; };
            r21 = r12;
            r5 = r21 === r4;
            r14 = void 0;
            r3 = r5;
            if (r5) { block = 1544; continue; }
            r14 = r20;
            r3 = r5;
          case 1544:
            r6[2] = r14;
            if (r3) { block = 1554; continue; }
            H.close(r12, false);
          case 1554:
            r6 = make33977(r6);
            r12 = [];
            r12[0] = r18;
            r12[1] = r17;
            r12[2] = r14;
            r6.__closure = r12;
            r2 = 2193101123173.0;
            r6.__workletHash = r2;
            r6.__initData = r11;
            r6 = Reflect.apply(r10, r4, [r9, r6]);
            r19[2] = r42;
            r19[3] = r44;
            r19[4] = r43;
            r19[5] = r13;
            r9 = r8[23];
            r6 = r16.border;
            if (!(r9 === r6)) { block = 1816; continue; }
            r9 = r8[24];
            r6 = r16.text;
            if (!(r9 === r6)) { block = 1816; continue; }
            r9 = r8[25];
            r6 = r16.textMuted;
            if (!(r9 === r6)) { block = 1816; continue; }
            r6 = r8[26];
            if (!(r6 === r45)) { block = 1816; continue; }
            r6 = r8[27];
            if (!(r6 === r15)) { block = 1816; continue; }
            r6 = r8[28];
            if (!(r6 === r44)) { block = 1816; continue; }
            r6 = r8[29];
            if (!(r6 === r43)) { block = 1816; continue; }
            r6 = r8[30];
            if (!(r6 === r42)) { block = 1816; continue; }
            r6 = r8[31];
            if (!(r6 === r41)) { block = 1816; continue; }
            r6 = r8[32];
            if (!(r6 === r35)) { block = 1816; continue; }
            r6 = r8[33];
            if (!(r6 === r13)) { block = 1816; continue; }
            r29 = r8[34];
            r24 = r8[35];
            r20 = r8[36];
            r12 = r8[37];
            r28 = r8[38];
            r27 = r8[39];
            r26 = r8[40];
            r25 = r8[41];
            r9 = r8[42];
            r23 = r8[43];
            r22 = r8[44];
            r21 = r8[45];
            r18 = r8[46];
            r17 = r8[47];
            r11 = r8[48];
            r14 = r8[49];
            r19[6] = r14;
            block = 2850; continue;
          case 1816:
            r10 = r13.reduce;
            r6 = r7[40];
            r46 = Reflect.apply(r10, r13, [r6, r1]);
            r34 = r35;
            if (!(r45 > r1)) { block = 1842; continue; }
            r34 = r46;
          case 1842:
            r19[6] = r34;
            r6 = r33[20];
            r6 = Reflect.apply(r47, r4, [r6]);
            r6 = r6.ringArcs;
            r6 = Reflect.apply(r6, r4, [r13, r34]);
            r19[7] = r6;
            r6 = r33[20];
            r6 = Reflect.apply(r47, r4, [r6]);
            r6 = r6.RING_SIZE;
            r1 = 2;
            r1 = r6 / r1;
            r6 = r7[3];
            r31 = r6.View;
            r48 = r7[41];
            r39 = r48.ringBody;
            r30 = r6.View;
            r37 = r48.ringBox;
            r32 = r8[50];
            r10 = r16.border;
            r40 = r34;
            if (!(r32 === r10)) { block = 1945; continue; }
            r34 = r8[51];
            block = 2057; continue;
          case 1945:
            r10 = r7[7];
            r36 = r10.jsx;
            r10 = r7[5];
            r32 = r10.Circle;
            r10 = {cx: null, cy: null, r: null, fill: "none", stroke: null, strokeWidth: null};
            r10.cx = r1;
            r10.cy = r1;
            r38 = r33[20];
            r38 = Reflect.apply(r47, r4, [r38]);
            r38 = r38.RING_RADIUS;
            r10.r = r38;
            r38 = r16.border;
            r10.stroke = r38;
            r38 = r33[20];
            r38 = Reflect.apply(r47, r4, [r38]);
            r38 = r38.RING_STROKE;
            r10.strokeWidth = r38;
            r10 = Reflect.apply(r36, r4, [r32, r10]);
            r32 = r16.border;
            r1 = 50;
            r8[r1] = r32;
            r1 = 51;
            r8[r1] = r10;
            r34 = r10;
          case 2057:
            r32 = r15.map;
            r10 = make26974(r19);
            r32 = Reflect.apply(r32, r15, [r10]);
            r10 = r8[52];
            if (!(r10 === r34)) { block = 2097; continue; }
            r10 = r8[53];
            if (!(r10 === r32)) { block = 2097; continue; }
            r38 = r8[54];
            block = 2271; continue;
          case 2097:
            r10 = r7[7];
            r49 = r10.jsxs;
            r10 = r7[5];
            r36 = r10.default;
            r10 = {width: null, height: null, viewBox: null, children: null};
            r51 = r33[20];
            r51 = Reflect.apply(r47, r4, [r51]);
            r51 = r51.RING_SIZE;
            r10.width = r51;
            r51 = r33[20];
            r51 = Reflect.apply(r47, r4, [r51]);
            r51 = r51.RING_SIZE;
            r10.height = r51;
            r51 = r33[20];
            r51 = Reflect.apply(r47, r4, [r51]);
            r54 = r51.RING_SIZE;
            r51 = r33[20];
            r51 = Reflect.apply(r47, r4, [r51]);
            r53 = r51.RING_SIZE;
            r50 = H.globalValue("HermesInternal");
            r52 = r50.concat;
            r51 = " ";
            r50 = "0 0 ";
            r50 = Reflect.apply(r52, r50, [r54, r51, r53]);
            r10.viewBox = r50;
            r50 = [];
            r50[0] = r34;
            r50[1] = r32;
            r10.children = r50;
            r10 = Reflect.apply(r49, r4, [r36, r10]);
            r1 = 52;
            r8[r1] = r34;
            r1 = 53;
            r8[r1] = r32;
            r1 = 54;
            r8[r1] = r10;
            r38 = r10;
          case 2271:
            r10 = r6.View;
            r34 = r48.ringCenter;
            r32 = r8[55];
            r6 = r16.textMuted;
            if (!(r32 === r6)) { block = 2301; continue; }
            r49 = r8[56];
            block = 2356; continue;
          case 2301:
            r32 = r48.ringCaption;
            r6 = [];
            r6[0] = r32;
            r32 = {color: null};
            r36 = r16.textMuted;
            r32.color = r36;
            r6[1] = r32;
            r32 = r16.textMuted;
            r1 = 55;
            r8[r1] = r32;
            r1 = 56;
            r8[r1] = r6;
            r49 = r6;
          case 2356:
            r6 = r8[57];
            if (!(r6 === r41)) { block = 2370; continue; }
            r32 = r8[58];
            block = 2396; continue;
          case 2370:
            r6 = "stats.composition.total";
            r6 = Reflect.apply(r41, r4, [r6]);
            r1 = 57;
            r8[r1] = r41;
            r1 = 58;
            r8[r1] = r6;
            r32 = r6;
          case 2396:
            r6 = r8[59];
            if (!(r6 === r49)) { block = 2418; continue; }
            r6 = r8[60];
            if (!(r6 === r32)) { block = 2418; continue; }
            r36 = r8[61];
            block = 2480; continue;
          case 2418:
            r6 = r7[7];
            r51 = r6.jsx;
            r6 = r7[6];
            r50 = r6.default;
            r6 = {style: null, children: null};
            r6.style = r49;
            r6.children = r32;
            r6 = Reflect.apply(r51, r4, [r50, r6]);
            r1 = 59;
            r8[r1] = r49;
            r1 = 60;
            r8[r1] = r32;
            r1 = 61;
            r8[r1] = r6;
            r36 = r6;
          case 2480:
            r6 = r7[6];
            r6 = r6.default;
            r49 = r8[62];
            r32 = r16.text;
            if (!(r49 === r32)) { block = 2508; continue; }
            r32 = r8[63];
            block = 2563; continue;
          case 2508:
            r49 = r48.ringValue;
            r48 = [];
            r48[0] = r49;
            r49 = {color: null};
            r50 = r16.text;
            r49.color = r50;
            r48[1] = r49;
            r49 = r16.text;
            r1 = 62;
            r8[r1] = r49;
            r1 = 63;
            r8[r1] = r48;
            r32 = r48;
          case 2563:
            r33 = r33[13];
            r33 = Reflect.apply(r47, r4, [r33]);
            r33 = r33.formatTokens;
            r33 = Reflect.apply(r33, r4, [r46]);
            r46 = r16.border;
            r1 = 23;
            r8[r1] = r46;
            r46 = r16.text;
            r1 = 24;
            r8[r1] = r46;
            r46 = r16.textMuted;
            r1 = 25;
            r8[r1] = r46;
            r1 = 26;
            r8[r1] = r45;
            r1 = 27;
            r8[r1] = r15;
            r1 = 28;
            r8[r1] = r44;
            r1 = 29;
            r8[r1] = r43;
            r1 = 30;
            r8[r1] = r42;
            r1 = 31;
            r8[r1] = r41;
            r1 = 32;
            r8[r1] = r35;
            r1 = 33;
            r8[r1] = r13;
            r1 = 34;
            r8[r1] = r6;
            r1 = 35;
            r8[r1] = r10;
            r1 = 36;
            r8[r1] = r30;
            r1 = 37;
            r8[r1] = r31;
            r1 = 38;
            r8[r1] = r32;
            r1 = 39;
            r8[r1] = r0;
            r1 = 40;
            r3 = true;
            r8[r1] = r3;
            r2 = 41;
            r1 = 0.65;
            r8[r2] = r1;
            r2 = 42;
            r8[r2] = r33;
            r2 = 43;
            r8[r2] = r34;
            r2 = 44;
            r35 = "none";
            r8[r2] = r35;
            r2 = 45;
            r8[r2] = r36;
            r2 = 46;
            r8[r2] = r37;
            r2 = 47;
            r8[r2] = r38;
            r2 = 48;
            r8[r2] = r39;
            r2 = 49;
            r8[r2] = r40;
            r28 = r32;
            r14 = r40;
            r11 = r39;
            r17 = r38;
            r18 = r37;
            r21 = r36;
            r22 = r35;
            r23 = r34;
            r9 = r33;
            r25 = r1;
            r26 = true;
            r27 = r0;
            r12 = r31;
            r20 = r30;
            r24 = r10;
            r29 = r6;
          case 2850:
            r6 = r8[64];
            if (!(r6 === r29)) { block = 2904; continue; }
            r6 = r8[65];
            if (!(r6 === r28)) { block = 2904; continue; }
            r6 = r8[66];
            if (!(r6 === r27)) { block = 2904; continue; }
            r6 = r8[67];
            if (!(r6 === r26)) { block = 2904; continue; }
            r6 = r8[68];
            if (!(r6 === r25)) { block = 2904; continue; }
            r6 = r8[69];
            if (!(r6 === r9)) { block = 2904; continue; }
            r10 = r8[70];
            block = 3001; continue;
          case 2904:
            r6 = r7[7];
            r30 = r6.jsx;
            r6 = {style: null, numberOfLines: null, adjustsFontSizeToFit: null, minimumFontScale: null, children: null};
            r6.style = r28;
            r6.numberOfLines = r27;
            r6.adjustsFontSizeToFit = r26;
            r6.minimumFontScale = r25;
            r6.children = r9;
            r6 = Reflect.apply(r30, r4, [r29, r6]);
            r0 = 64;
            r8[r0] = r29;
            r0 = 65;
            r8[r0] = r28;
            r0 = 66;
            r8[r0] = r27;
            r0 = 67;
            r8[r0] = r26;
            r0 = 68;
            r8[r0] = r25;
            r0 = 69;
            r8[r0] = r9;
            r0 = 70;
            r8[r0] = r6;
            r10 = r6;
          case 3001:
            r6 = r8[71];
            if (!(r6 === r24)) { block = 3047; continue; }
            r6 = r8[72];
            if (!(r6 === r23)) { block = 3047; continue; }
            r6 = r8[73];
            if (!(r6 === r22)) { block = 3047; continue; }
            r6 = r8[74];
            if (!(r6 === r21)) { block = 3047; continue; }
            r6 = r8[75];
            if (!(r6 === r10)) { block = 3047; continue; }
            r9 = r8[76];
            block = 3141; continue;
          case 3047:
            r6 = r7[7];
            r25 = r6.jsxs;
            r6 = {style: null, pointerEvents: null, children: null};
            r6.style = r23;
            r6.pointerEvents = r22;
            r26 = [];
            r26[0] = r21;
            r26[1] = r10;
            r6.children = r26;
            r6 = Reflect.apply(r25, r4, [r24, r6]);
            r0 = 71;
            r8[r0] = r24;
            r0 = 72;
            r8[r0] = r23;
            r0 = 73;
            r8[r0] = r22;
            r0 = 74;
            r8[r0] = r21;
            r0 = 75;
            r8[r0] = r10;
            r0 = 76;
            r8[r0] = r6;
            r9 = r6;
          case 3141:
            r6 = r8[77];
            if (!(r6 === r20)) { block = 3179; continue; }
            r6 = r8[78];
            if (!(r6 === r18)) { block = 3179; continue; }
            r6 = r8[79];
            if (!(r6 === r17)) { block = 3179; continue; }
            r6 = r8[80];
            if (!(r6 === r9)) { block = 3179; continue; }
            r10 = r8[81];
            block = 3258; continue;
          case 3179:
            r6 = r7[7];
            r21 = r6.jsxs;
            r6 = {style: null, children: null};
            r6.style = r18;
            r22 = [];
            r22[0] = r17;
            r22[1] = r9;
            r6.children = r22;
            r6 = Reflect.apply(r21, r4, [r20, r6]);
            r0 = 77;
            r8[r0] = r20;
            r0 = 78;
            r8[r0] = r18;
            r0 = 79;
            r8[r0] = r17;
            r0 = 80;
            r8[r0] = r9;
            r0 = 81;
            r8[r0] = r6;
            r10 = r6;
          case 3258:
            r9 = r8[82];
            r6 = r16.border;
            if (!(r9 === r6)) { block = 3343; continue; }
            r9 = r8[83];
            r6 = r16.text;
            if (!(r9 === r6)) { block = 3343; continue; }
            r9 = r8[84];
            r6 = r16.textMuted;
            if (!(r9 === r6)) { block = 3343; continue; }
            r9 = r8[85];
            r6 = r16.textSecondary;
            if (!(r9 === r6)) { block = 3343; continue; }
            r6 = r8[86];
            if (!(r6 === r15)) { block = 3343; continue; }
            r6 = r8[87];
            if (!(r6 === r14)) { block = 3343; continue; }
            r6 = r8[88];
            if (!(r6 === r13)) { block = 3343; continue; }
            r9 = r8[89];
            block = 3485; continue;
          case 3343:
            r6 = r7[7];
            r18 = r6.jsx;
            r6 = r7[3];
            r17 = r6.View;
            r6 = {style: null, children: null};
            r20 = r7[41];
            r20 = r20.ringLegend;
            r6.style = r20;
            r20 = r15.map;
            r19 = make26975(r19);
            r19 = Reflect.apply(r20, r15, [r19]);
            r6.children = r19;
            r6 = Reflect.apply(r18, r4, [r17, r6]);
            r17 = r16.border;
            r0 = 82;
            r8[r0] = r17;
            r17 = r16.text;
            r0 = 83;
            r8[r0] = r17;
            r17 = r16.textMuted;
            r0 = 84;
            r8[r0] = r17;
            r16 = r16.textSecondary;
            r0 = 85;
            r8[r0] = r16;
            r0 = 86;
            r8[r0] = r15;
            r0 = 87;
            r8[r0] = r14;
            r0 = 88;
            r8[r0] = r13;
            r0 = 89;
            r8[r0] = r6;
            r9 = r6;
          case 3485:
            r6 = r8[90];
            if (!(r6 === r12)) { block = 3523; continue; }
            r6 = r8[91];
            if (!(r6 === r11)) { block = 3523; continue; }
            r6 = r8[92];
            if (!(r6 === r10)) { block = 3523; continue; }
            r6 = r8[93];
            if (!(r6 === r9)) { block = 3523; continue; }
            r6 = r8[94];
            block = 3602; continue;
          case 3523:
            r7 = r7[7];
            r13 = r7.jsxs;
            r7 = {style: null, children: null};
            r7.style = r11;
            r14 = [];
            r14[0] = r10;
            r14[1] = r9;
            r7.children = r14;
            r7 = Reflect.apply(r13, r4, [r12, r7]);
            r0 = 90;
            r8[r0] = r12;
            r0 = 91;
            r8[r0] = r11;
            r0 = 92;
            r8[r0] = r10;
            r0 = 93;
            r8[r0] = r9;
            r0 = 94;
            r8[r0] = r7;
            r6 = r7;
          case 3602:
            return r6;
        }
      }
    }, env);
  }

  // F16430 · _temp4
  function make16430(env) {
    return H.capture(function _temp4(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F16431 · sourceText
  function make16431(env) {
    return H.capture(function sourceText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[15];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[16];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F26956 · t1
  function make26956(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r3 = r5[2];
      r4 = r5[1];
      r0 = 1;
      r2 = r0;
      if (r4) {
        r4 = env.p;
        r7 = r4[4];
        r6 = r7.withDelay;
        r5 = r5[0];
        r7 = r7.withSpring;
        r8 = r4[0];
        r4 = r4[1];
        r4 = r4[10];
        r1 = void 0;
        r4 = Reflect.apply(r8, r1, [r4]);
        r4 = r4.SPRING;
        r4 = r4.panel;
        r4 = Reflect.apply(r7, r1, [r0, r4]);
        r2 = Reflect.apply(r6, r1, [r5, r4]);
      }
      r3.value = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26957
  function make26957(env) {
    return H.capture(function fn26957(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r2 = r2.nativeEvent;
      r2 = r2.layout;
      r5 = r2.height;
      r0 = 0;
      if (!(!(r5 > r0))) {
        r3 = env;
        r2 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.abs;
        r4 = r3[2];
        r4 = r5 - r4;
        r4 = Reflect.apply(r6, r7, [r4]);
        r0 = 1;
        if (!(!(r4 > r0))) {
          r3 = r3[3];
          r4 = H.globalValue("Math");
          r2 = r4.round;
          r2 = Reflect.apply(r2, r4, [r5]);
          r1 = void 0;
          r2 = Reflect.apply(r3, r1, [r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26958
  function make26958(env) {
    return H.capture(function fn26958(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[6];
      const get_default = value2.default;
      const value3 = {style: null, scaleFont: false, numberOfLines: 1, children: null};
      const value4 = get_p[41];
      const get_yTick = value4.yTick;
      const value5 = [];
      value5[0] = get_yTick;
      const value6 = {top: null, color: null};
      const get_top = arg1.top;
      value6.top = get_top;
      const value7 = env[1];
      const get_textMuted = value7.textMuted;
      value6.color = get_textMuted;
      value5[1] = value6;
      value3.style = value5;
      const value8 = get_p[0];
      const value9 = get_p[1];
      const value10 = value9[13];
      const value11 = value8(value10);
      const get_formatTokens = value11.formatTokens;
      const get_value = arg1.value;
      const value12 = get_formatTokens(get_value);
      value3.children = value12;
      const get_key = arg1.key;
      return get_jsx(get_default, value3, get_key);
    }, env);
  }

  // F26959
  function make26959(env) {
    return H.capture(function fn26959(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null};
      const value4 = get_p[41];
      const get_gridLine = value4.gridLine;
      const value5 = [];
      value5[0] = get_gridLine;
      const value6 = {top: null, backgroundColor: null};
      const value7 = env[2];
      const value8 = arg1 * value7;
      value6.top = value8;
      const value9 = env[1];
      const get_border = value9.border;
      value6.backgroundColor = get_border;
      value5[1] = value6;
      value3.style = value5;
      return get_jsx(get_View, value3, arg1);
    }, env);
  }

  // F26960
  function make26960(env) {
    return H.capture(function fn26960(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r14 = env;
      r4 = arg1;
      r6 = r4.uncachedInputTokens;
      r5 = r4.cacheWriteTokens;
      r6 = r6 + r5;
      r5 = r4.cacheReadTokens;
      r6 = r6 + r5;
      r5 = r4.outputTokens;
      r5 = r6 + r5;
      r16 = 0;
      r3 = r5 === r16;
      r18 = 0;
      if (!(r3)) {
        r6 = globalThis;
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r6 = r14[5];
        r9 = r5 / r6;
        r6 = r14[2];
        r6 = r9 * r6;
        r0 = 3;
        r18 = Reflect.apply(r7, r8, [r0, r6]);
      }
      r13 = 0;
      if (!(r3)) {
        r6 = r4.outputTokens;
        r6 = r18 * r6;
        r13 = r6 / r5;
      }
      r16 = 0;
      if (!(r3)) {
        r6 = r4.uncachedInputTokens;
        r4 = r4.cacheWriteTokens;
        r4 = r6 + r4;
        r4 = r18 * r4;
        r16 = r4 / r5;
      }
      r7 = arg2;
      r4 = r18 - r13;
      r17 = r4 - r16;
      r15 = env.p;
      r8 = r15[7];
      r6 = r8.jsx;
      r9 = r15[3];
      r5 = r9.View;
      r4 = {style: null, children: null};
      r12 = r15[41];
      r10 = r12.barColumn;
      r4.style = r10;
      r11 = r8.jsx;
      if (!(r3)) {
        r10 = r15[10];
        r8 = {height: null, cacheHeight: null, inputHeight: null, outputHeight: null, style: null, widthStyle: null, colors: null, delayMs: null, animate: null};
        r8.height = r18;
        r8.cacheHeight = r17;
        r8.inputHeight = r16;
        r8.outputHeight = r13;
        r13 = r12.stack;
        r8.style = r13;
        r13 = r14[6];
        r8.widthStyle = r13;
        r13 = r14[1];
        r8.colors = r13;
        r13 = r14[4];
        r19 = r13.length;
        r3 = r15[12];
        if (!(r19 > r3)) {
          r13 = globalThis;
          r16 = H.globalValue("Math");
          r13 = r16.min;
          r13 = Reflect.apply(r13, r16, [r7, r3]);
          r3 = r15[11];
          r13 = r13 * r3;
        } else {
          r17 = globalThis;
          r16 = H.globalValue("Math");
          r15 = r16.round;
          r20 = H.globalValue("Math");
          r18 = r20.min;
          r1 = 1;
          r0 = r19 - r1;
          r18 = Reflect.apply(r18, r20, [r7, r0]);
          r0 = 324;
          r0 = r18 * r0;
          r18 = H.globalValue("Math");
          r17 = r18.max;
          r2 = r19 - r1;
          r17 = Reflect.apply(r17, r18, [r1, r2]);
          r0 = r0 / r17;
          r13 = Reflect.apply(r15, r16, [r0]);
        }
        r8.delayMs = r13;
        r13 = r14[0];
        r8.animate = r13;
        r3 = void 0;
        r8 = Reflect.apply(r11, r3, [r10, r8]);
      } else {
        r10 = r9.View;
        r9 = {style: null};
        r13 = r12.zeroBar;
        r12 = [];
        r12[0] = r13;
        r13 = r14[6];
        r12[1] = r13;
        r13 = {backgroundColor: null};
        r14 = r14[1];
        r14 = r14.border;
        r13.backgroundColor = r14;
        r12[2] = r13;
        r9.style = r12;
        r3 = void 0;
        r8 = Reflect.apply(r11, r3, [r10, r9]);
      }
      r4.children = r8;
      r3 = void 0;
      r4 = Reflect.apply(r6, r3, [r5, r4, r7]);
      return r4;
    }, env);
  }

  // F26961
  function make26961(env) {
    return H.capture(function fn26961(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = arg1;
      r6 = env.p;
      r3 = r6[7];
      r5 = r3.jsx;
      r3 = r6[6];
      r4 = r3.default;
      r3 = {style: null, scaleFont: false, numberOfLines: 1, children: null};
      r7 = r6[41];
      r8 = r7.axisLabel;
      r6 = [];
      r6[0] = r8;
      r7 = r7.axisCell;
      r6[1] = r7;
      r7 = {color: null};
      r8 = env;
      r8 = r8[1];
      r8 = r8.textMuted;
      r7.color = r8;
      r6[2] = r7;
      r3.style = r6;
      r9 = r2.day;
      r7 = r9.split;
      r6 = "-";
      r8 = Reflect.apply(r7, r9, [r6]);
      r7 = r8.length;
      r0 = 3;
      r6 = r9;
      if (!(!(r7 === r0))) {
        r7 = globalThis;
        r11 = H.globalValue("Number");
        r10 = r8[1];
        r1 = void 0;
        r11 = Reflect.apply(r11, r1, [r10]);
        r10 = H.globalValue("Number");
        r8 = r8[2];
        r10 = Reflect.apply(r10, r1, [r8]);
        r12 = H.globalValue("Number");
        r8 = r12.isFinite;
        r8 = Reflect.apply(r8, r12, [r11]);
        r6 = r9;
        if (r8) {
          r12 = H.globalValue("Number");
          r8 = r12.isFinite;
          r8 = Reflect.apply(r8, r12, [r10]);
          r6 = r9;
          if (r8) {
            r7 = H.globalValue("HermesInternal");
            r9 = r7.concat;
            r8 = "/";
            r7 = "";
            r6 = Reflect.apply(r9, r7, [r11, r8, r10]);
          }
        }
      }
      r3.children = r6;
      r2 = r2.day;
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F26962 · _t
  function make26962(env) {
    return H.capture(function _t(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r6 = env;
      r5 = arg1;
      if (!(r5)) {
        r12 = arg2;
        r7 = env.p;
        r8 = r7[7];
        r10 = r8.jsx;
        r7 = r7[3];
        r9 = r7.View;
        r8 = {style: null};
        r7 = {width: null, height: null};
        r11 = r6[0];
        r7.width = r11;
        r7.height = r11;
        r8.style = r7;
        r7 = globalThis;
        r7 = H.globalValue("HermesInternal");
        r11 = r7.concat;
        r7 = "blank-";
        r7 = Reflect.apply(r11, r7, [r12]);
        r3 = void 0;
        r7 = Reflect.apply(r10, r3, [r9, r8, r7]);
        return r7;
      }
      r15 = r5.tokens;
      r14 = r6[1];
      r0 = 0;
      r3 = r15 > r0;
      r8 = 0;
      if (r3) {
        r7 = globalThis;
        r10 = H.globalValue("Math");
        r9 = r10.min;
        r12 = H.globalValue("Math");
        r11 = r12.max;
        r13 = H.globalValue("Math");
        r7 = r13.ceil;
        r14 = r15 / r14;
        r2 = 5;
        r1 = r14 * r2;
        r7 = Reflect.apply(r7, r13, [r1]);
        r1 = 1;
        r7 = Reflect.apply(r11, r12, [r1, r7]);
        r8 = Reflect.apply(r9, r10, [r2, r7]);
      }
      r3 = r8 === r0;
      r0 = 1;
      r11 = r0;
      if (!(r3)) {
        r7 = env.p;
        r9 = r7[0];
        r7 = r7[1];
        r7 = r7[17];
        r4 = void 0;
        r7 = Reflect.apply(r9, r4, [r7]);
        r7 = r7.HEAT_TIER_OPACITY;
        r0 = r8 - r0;
        r11 = r7[r0];
      }
      r9 = env.p;
      r7 = r9[7];
      r8 = r7.jsx;
      r7 = r9[3];
      r7 = r7.View;
      r9 = r9[41];
      r10 = r9.heatCell;
      r9 = [];
      r9[0] = r10;
      r10 = {width: null, height: null, backgroundColor: null, opacity: null};
      r12 = r6[0];
      r10.width = r12;
      r10.height = r12;
      if (!(r3)) {
        r12 = r6[2];
      } else {
        r12 = r6[3];
      }
      r6 = {style: null};
      r10.backgroundColor = r12;
      r10.opacity = r11;
      r9[1] = r10;
      r6.style = r9;
      r5 = r5.day;
      r3 = void 0;
      r5 = Reflect.apply(r8, r3, [r7, r6, r5]);
      return r5;
    }, env);
  }

  // F26963
  function make26963(env) {
    return H.capture(function fn26963(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F26964 · t1
  function make26964(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[4];
      r4 = r3.current;
      if (!(r4)) {
        r4 = r2[6];
        r0 = 0;
        if (!(r4 <= r0)) {
          r1 = true;
          r3.current = r1;
          r3 = r2[3];
          r1 = r2[2];
          r0 = 1;
          r2 = r0;
          if (r1) {
            r6 = env.p;
            r4 = r6[4];
            r5 = r4.withTiming;
            r4 = {duration: null};
            r1 = r6[24];
            r4.duration = r1;
            r1 = void 0;
            r2 = Reflect.apply(r5, r1, [r0, r4]);
          }
          r3.value = r2;
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26965 · onLayout
  function make26965(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[5];
      const get_report = value.report;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      Reflect.apply(get_report, value, [get_width]);
      return void 0;
    }, env);
  }

  // F26966
  function make26966(env) {
    return H.capture(function fn26966(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[6];
      const get_default = value2.default;
      const value3 = {style: null, scaleFont: false, numberOfLines: 1, children: null};
      const value4 = get_p[41];
      const get_monthLabel = value4.monthLabel;
      const value5 = [];
      value5[0] = get_monthLabel;
      const value6 = {left: null, width: null, color: null};
      const get_column = arg1.column;
      const value7 = env[8];
      const value8 = get_column * value7;
      value6.left = value8;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value9 = get_p[17];
      const value10 = value7 * 2;
      const value11 = Reflect.apply(get_max, global_Math, [value9, value10]);
      value6.width = value11;
      const value12 = env[0];
      const get_textMuted = value12.textMuted;
      value6.color = get_textMuted;
      value5[1] = value6;
      value3.style = value5;
      const get_label = arg1.label;
      value3.children = get_label;
      const get_column2 = arg1.column;
      const get_label2 = arg1.label;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value13 = Reflect.apply(get_concat, "", [get_column2, "-", get_label2]);
      return get_jsx(get_default, value3, value13);
    }, env);
  }

  // F26967
  function make26967(env) {
    return H.capture(function fn26967(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r4 = arg1;
      r5 = env.p;
      r1 = r5[7];
      r3 = r1.jsx;
      r1 = r5[6];
      r2 = r1.default;
      r1 = {style: null, scaleFont: false, numberOfLines: 1, children: null};
      r7 = r5[41];
      r8 = r7.weekdayLabel;
      r7 = [];
      r7[0] = r8;
      r8 = {height: null, lineHeight: null, color: null};
      r9 = r6[7];
      r8.height = r9;
      r8.lineHeight = r9;
      r9 = r6[0];
      r9 = r9.textMuted;
      r8.color = r9;
      r7[1] = r8;
      r1.style = r7;
      r8 = r5[19];
      r7 = r8.includes;
      r5 = arg2;
      r7 = Reflect.apply(r7, r8, [r5]);
      r5 = "";
      if (r7) {
        r6 = r6[1];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r4]);
      }
      r1.children = r5;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
      return r1;
    }, env);
  }

  // F26968
  function make26968(env) {
    return H.capture(function fn26968(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r9 = env;
      r11 = arg1;
      r10 = arg2;
      r4 = env.p;
      r5 = r4[7];
      r7 = r5.jsx;
      r6 = r4[26];
      r5 = {week: null, size: null, peak: null, delayMs: null, sweep: null, fill: null, empty: null};
      r5.week = r11;
      r8 = r9[7];
      r5.size = r8;
      r8 = r9[9];
      r5.peak = r8;
      r8 = globalThis;
      r13 = H.globalValue("Math");
      r12 = r13.min;
      r1 = r4[23];
      r12 = Reflect.apply(r12, r13, [r10, r1]);
      r1 = r4[22];
      r0 = r12 * r1;
      r5.delayMs = r0;
      r12 = r9[3];
      r5.sweep = r12;
      r9 = r9[0];
      r12 = r9.accent;
      r5.fill = r12;
      r9 = r9.background;
      r5.empty = r9;
      r9 = r11.find;
      r4 = r4[30];
      r9 = Reflect.apply(r9, r11, [r4]);
      r2 = null;
      r3 = r9 == r2;
      r1 = void 0;
      r4 = void 0;
      if (!(r3)) {
        r4 = r9.day;
      }
      if (!(!(r4 == r2))) {
        r8 = H.globalValue("HermesInternal");
        r9 = r8.concat;
        r8 = "col-";
        r4 = Reflect.apply(r9, r8, [r10]);
      }
      r4 = Reflect.apply(r7, r1, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F26969
  function make26969(env) {
    return H.capture(function fn26969(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null};
      const value4 = get_p[41];
      const get_heatSwatch = value4.heatSwatch;
      const value5 = [];
      value5[0] = get_heatSwatch;
      const value6 = {backgroundColor: null, opacity: null};
      const value7 = env[0];
      const get_accent = value7.accent;
      value6.backgroundColor = get_accent;
      value6.opacity = arg1;
      value5[1] = value6;
      value3.style = value5;
      return get_jsx(get_View, value3, arg1);
    }, env);
  }

  // F26970
  function make26970(env) {
    return H.capture(function fn26970() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[1];
      r0 = false;
      if (!(!(r1 === r0))) {
        r4 = r2[0];
        r3 = r4.map;
        r0 = void 0;
        r1 = make33972(r0);
        r1 = Reflect.apply(r3, r4, [r1]);
      } else {
        r1 = r2[0];
      }
      return r1;
    }, env);
  }

  // F26971
  function make26971(env) {
    return H.capture(function fn26971() {
      return 0;
    }, env);
  }

  // F26972
  function make26972(env) {
    return H.capture(function fn26972(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[8];
      const get_value = value.value;
      scope[1] = get_value;
      const value2 = env[9];
      const get_value2 = value2.value;
      const value3 = env[5];
      const get_map = get_value2.map;
      const value4 = make33973(scope);
      const value5 = Reflect.apply(get_map, get_value2, [value4]);
      value3(value5);
      return void 0;
    }, env);
  }

  // F26973
  function make26973(env) {
    return H.capture(function fn26973() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r5 = r3[2];
      r4 = [];
      r4[0] = r5;
      r5 = r3[3];
      r4[1] = r5;
      r5 = r3[4];
      r4[2] = r5;
      r5 = r3[7];
      r8 = r5.current;
      r1 = null;
      if (!(!(r8 == r1))) {
        r7 = r4.map;
        r1 = void 0;
        r6 = make33974(r1);
        r8 = Reflect.apply(r7, r4, [r6]);
      }
      r5.current = r4;
      r5 = r3[8];
      r5.value = r8;
      r5 = r3[9];
      r5.value = r4;
      r6 = r3[6];
      r7 = r8.reduce;
      r0 = 0;
      r1 = void 0;
      r5 = make33975(r1);
      r5 = Reflect.apply(r7, r8, [r5, r0]);
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r3[1];
      r2 = false;
      if (!(!(r5 === r2))) {
        r8 = env.p;
        r5 = r8[4];
        r7 = r5.cancelAnimation;
        r6 = r3[10];
        r7 = Reflect.apply(r7, r1, [r6]);
        r6.value = r0;
        r7 = r5.withTiming;
        r5 = {duration: null, easing: null};
        r2 = r8[31];
        r5.duration = r2;
        r8 = r8[33];
        r5.easing = r8;
        r0 = 1;
        r5 = Reflect.apply(r7, r1, [r0, r5]);
        r6.value = r5;
        return r1;
      }
      r5 = r3[10];
      r0 = 1;
      r5.value = r0;
      r3 = r3[5];
      r3 = Reflect.apply(r3, r1, [r4]);
      return r1;
    }, env);
  }

  // F26974
  function make26974(env) {
    return H.capture(function fn26974(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[37];
      const value3 = {index: null, color: null, arc: null, targetTotal: null, sweep: null, spanFrom: null, spanTo: null};
      value3.index = arg2;
      const get_color = arg1.color;
      value3.color = get_color;
      const value4 = env[7];
      const value5 = value4[arg2];
      value3.arc = value5;
      const value6 = env[1];
      value3.targetTotal = value6;
      const value7 = env[2];
      value3.sweep = value7;
      const value8 = env[3];
      value3.spanFrom = value8;
      const value9 = env[4];
      value3.spanTo = value9;
      const get_key = arg1.key;
      return get_jsx(value2, value3, get_key);
    }, env);
  }

  // F26975
  function make26975(env) {
    return H.capture(function fn26975(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      r19 = env;
      r21 = arg2;
      r23 = r19[6];
      r0 = 0;
      r1 = r23 > r0;
      r16 = 0;
      if (r1) {
        r3 = r19[5];
        r3 = r3[r21];
        r16 = r3 / r23;
      }
      r3 = arg1;
      r20 = env.p;
      r12 = r20[7];
      r6 = r12.jsxs;
      r11 = r20[3];
      r5 = r11.View;
      r4 = {style: null, children: null};
      r14 = r20[41];
      r7 = r14.ringLegendRow;
      r4.style = r7;
      r9 = r12.jsxs;
      r8 = r11.View;
      r7 = {style: null, children: null};
      r10 = r14.ringLegendHead;
      r7.style = r10;
      r15 = r12.jsx;
      r13 = r11.View;
      r10 = {style: null};
      r18 = r14.legendDot;
      r17 = [];
      r17[0] = r18;
      r18 = {backgroundColor: null};
      r22 = r3.color;
      r18.backgroundColor = r22;
      r17[1] = r18;
      r10.style = r17;
      r1 = void 0;
      r13 = Reflect.apply(r15, r1, [r13, r10]);
      r10 = [];
      r10[0] = r13;
      r22 = r12.jsx;
      r13 = r20[6];
      r18 = r13.default;
      r15 = {style: null, numberOfLines: 1, children: null};
      r17 = r14.ringLegendLabel;
      r24 = [];
      r24[0] = r17;
      r25 = {color: null};
      r17 = r19[0];
      r26 = r17.textSecondary;
      r25.color = r26;
      r24[1] = r25;
      r15.style = r24;
      r24 = r3.label;
      r15.children = r24;
      r15 = Reflect.apply(r22, r1, [r18, r15]);
      r10[1] = r15;
      r22 = r12.jsx;
      r18 = r13.default;
      r15 = {style: null, numberOfLines: 1, children: null};
      r25 = r14.ringLegendValue;
      r24 = [];
      r24[0] = r25;
      r25 = {color: null};
      r26 = r17.text;
      r25.color = r26;
      r24[1] = r25;
      r15.style = r24;
      r2 = r23 > r0;
      r23 = "—";
      if (r2) {
        r24 = globalThis;
        r26 = H.globalValue("Math");
        r25 = r26.round;
        r0 = 100;
        r0 = r16 * r0;
        r27 = Reflect.apply(r25, r26, [r0]);
        r24 = H.globalValue("HermesInternal");
        r26 = r24.concat;
        r25 = "%";
        r24 = "";
        r23 = Reflect.apply(r26, r24, [r27, r25]);
      }
      r15.children = r23;
      r15 = Reflect.apply(r22, r1, [r18, r15]);
      r10[2] = r15;
      r18 = r12.jsx;
      r15 = r13.default;
      r13 = {style: null, numberOfLines: 1, children: null};
      r23 = r14.ringLegendTokens;
      r22 = [];
      r22[0] = r23;
      r23 = {color: null};
      r24 = r17.textMuted;
      r23.color = r24;
      r22[1] = r23;
      r13.style = r22;
      r22 = r20[0];
      r20 = r20[1];
      r20 = r20[13];
      r20 = Reflect.apply(r22, r1, [r20]);
      r20 = r20.formatTokens;
      r19 = r19[5];
      r19 = r19[r21];
      r19 = Reflect.apply(r20, r1, [r19]);
      r13.children = r19;
      r13 = Reflect.apply(r18, r1, [r15, r13]);
      r10[3] = r13;
      r7.children = r10;
      r8 = Reflect.apply(r9, r1, [r8, r7]);
      r7 = [];
      r7[0] = r8;
      r10 = r12.jsx;
      r9 = r11.View;
      r8 = {style: null, children: null};
      r15 = r14.ringBarTrack;
      r13 = [];
      r13[0] = r15;
      r15 = {backgroundColor: null};
      r17 = r17.border;
      r15.backgroundColor = r17;
      r13[1] = r15;
      r8.style = r13;
      r13 = r12.jsx;
      r12 = r11.View;
      r11 = {style: null};
      r15 = r14.ringBarFill;
      r14 = [];
      r14[0] = r15;
      r15 = {width: null, backgroundColor: null};
      r0 = 100;
      r0 = r16 * r0;
      r16 = globalThis;
      r16 = H.globalValue("HermesInternal");
      r18 = r16.concat;
      r17 = "%";
      r16 = "";
      r16 = Reflect.apply(r18, r16, [r0, r17]);
      r15.width = r16;
      r16 = r3.color;
      r15.backgroundColor = r16;
      r14[1] = r15;
      r11.style = r14;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[1] = r8;
      r4.children = r7;
      r3 = r3.key;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F26976 · sweepEasing
  function make26976(env) {
    return H.capture(function sweepEasing(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = 1;
      r0 = r3 >= r1;
      if (!(r0)) {
        r2 = env;
        r2 = r2[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F26977 · _temp3
  function make26977(env) {
    return H.capture(function _temp3(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F26978 · _temp2
  function make26978(env) {
    return H.capture(function _temp2(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F33970 · StatsChartsTsx1
  function make33970(env) {
    return H.capture(function StatsChartsTsx1() {
      const value = {opacity: null, transform: null};
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = Reflect.apply(get_max, global_Math2, [0, get_value]);
      const value4 = Reflect.apply(get_min, global_Math, [1, value3]);
      value.opacity = value4;
      const value5 = {scaleY: null};
      const global_Math3 = H.globalValue("Math");
      const get_max2 = global_Math3.max;
      const get_value2 = value2.value;
      const value6 = Reflect.apply(get_max2, global_Math3, [0, get_value2]);
      value5.scaleY = value6;
      const value7 = [];
      value7[0] = value5;
      value.transform = value7;
      return value;
    }, env);
  }

  // F33971 · StatsChartsTsx2
  function make33971(env) {
    return H.capture(function StatsChartsTsx2() {
      const value = env[0];
      const get_value = value.value;
      const value2 = env[1];
      const value3 = get_value * value2;
      const value4 = {opacity: null};
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value5 = env[2];
      const value6 = value3 - value5;
      const value7 = env[3];
      const value8 = value6 / value7;
      const value9 = Reflect.apply(get_max, global_Math2, [0, value8]);
      const value10 = Reflect.apply(get_min, global_Math, [1, value9]);
      value4.opacity = value10;
      return value4;
    }, env);
  }

  // F33972
  function make33972(env) {
    return H.capture(function fn33972() {
      return 0;
    }, env);
  }

  // F33973
  function make33973(env) {
    return H.capture(function fn33973(arg1, arg2) {
      const value = env[1];
      const value2 = value[arg2];
      const value3 = value[arg2];
      const value4 = arg1 - value3;
      const value5 = env[0];
      const value6 = value4 * value5;
      return value2 + value6;
    }, env);
  }

  // F33974
  function make33974(env) {
    return H.capture(function fn33974() {
      return 0;
    }, env);
  }

  // F33975
  function make33975(env) {
    return H.capture(function fn33975(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F33976 · StatsChartsTsx4
  function make33976(env) {
    return H.capture(function StatsChartsTsx4() {
      const value = env[0];
      return value.value;
    }, env);
  }

  // F33977 · StatsChartsTsx5
  function make33977(env) {
    return H.capture(function StatsChartsTsx5(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arg1;
            r3 = 1;
            if (r4 >= r3) { block = 34; continue; }
            r5 = arg2;
            r0 = null;
            if (r5 === r0) { block = 34; continue; }
            r6 = r4 - r5;
            r5 = r2[0];
            if (!(r6 >= r5)) { block = 64; continue; }
          case 34:
            r5 = r2[1];
            r2 = r2[2];
            r0 = void 0;
            r2 = Reflect.apply(r5, r0, [r2]);
            r1 = r4 >= r3;
            if (r1) { block = 59; continue; }
            r3 = r4;
          case 59:
            r2 = Reflect.apply(r2, r0, [r3]);
          case 64:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F33978 · StatsChartsTsx6
  function make33978(env) {
    return H.capture(function StatsChartsTsx6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = env;
      r3 = H.scope(null);
      r4 = r6[0];
      r7 = r4.value;
      r3[0] = r7;
      r4 = r6[1];
      r5 = r4.value;
      r4 = r6[2];
      r4 = r4.value;
      r3[1] = r4;
      r4 = r5.map;
      r3 = make37382(r3);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r7.reduce;
      r3 = r6[3];
      r0 = 0;
      r3 = Reflect.apply(r4, r7, [r3, r0]);
      r7 = r5.reduce;
      r4 = r6[4];
      r4 = Reflect.apply(r7, r5, [r4, r0]);
      if (!(r3 > r0)) {
        r4 = r6[5];
      }
      r3 = r6[6];
      r2 = void 0;
      r4 = Reflect.apply(r3, r2, [r5, r4]);
      r3 = r6[7];
      r4 = r4[r3];
      r3 = {strokeWidth: null, strokeOpacity: null, strokeDasharray: null, strokeDashoffset: null};
      r5 = r4.strokeWidth;
      r3.strokeWidth = r5;
      r5 = r4.visible;
      r0 = 0;
      if (r5) {
        r0 = 1;
      }
      r3.strokeOpacity = r0;
      r7 = r4.length;
      r5 = [];
      r5[0] = r7;
      r7 = r6[8];
      r6 = r4.length;
      r6 = r7 - r6;
      r5[1] = r6;
      r3.strokeDasharray = r5;
      r4 = r4.offset;
      r3.strokeDashoffset = r4;
      return r3;
    }, env);
  }

  // F37382
  function make37382(env) {
    return H.capture(function fn37382(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      const value3 = value[arg2];
      const value4 = arg1 - value3;
      const value5 = env[1];
      const value6 = value4 * value5;
      return value2 + value6;
    }, env);
  }

  return make2372(void 0);
};
