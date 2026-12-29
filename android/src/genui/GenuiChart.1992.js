// Metro 1992 · GenuiChart
module.exports = function(H) {
  // F1993
  function make1993(env) {
    return H.capture(function module1992(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[13] = make13944(scope);
      scope[14] = make13945(scope);
      scope[15] = make13946(scope);
      scope[16] = make13947(scope);
      scope[17] = make13948(void 0);
      scope[18] = make13949(scope);
      scope[19] = make13950(void 0);
      scope[20] = make13951(scope);
      scope[21] = make13952(void 0);
      scope[22] = make13953(void 0);
      scope[23] = make13954(scope);
      scope[24] = make13956(void 0);
      scope[25] = make13957(void 0);
      scope[26] = make13958(void 0);
      scope[27] = make13959(scope);
      scope[29] = make13961(scope);
      scope[30] = make13962(scope);
      scope[31] = make13964(void 0);
      scope[32] = make13965(void 0);
      scope[33] = make13966(scope);
      scope[34] = make13967(void 0);
      scope[35] = make13968(void 0);
      scope[36] = make13969(scope);
      scope[37] = make13970(void 0);
      scope[38] = make13971(scope);
      scope[39] = make13972(void 0);
      scope[40] = make13973(scope);
      scope[41] = make13974(scope);
      scope[42] = make13975(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiChart = make13960(scope);
      exports.GenuiPlot = make13976(scope);
      exports.GenuiSparkline = make13978(scope);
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
      scope[7] = 60;
      scope[8] = 8;
      scope[9] = 6;
      scope[10] = 200;
      scope[11] = 220;
      scope[12] = 10;
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      const fn_GenuiChartInner = make13955(scope);
      const value13 = Reflect.apply(get_memo, get_default4, [fn_GenuiChartInner]);
      scope[28] = value13;
      const get_default5 = value4.default;
      const get_memo2 = get_default5.memo;
      const fn_GenuiPlotInner = make13963(scope);
      const value14 = Reflect.apply(get_memo2, get_default5, [fn_GenuiPlotInner]);
      scope[43] = value14;
      const get_default6 = value4.default;
      const get_memo3 = get_default6.memo;
      const fn_SparklineInner = make13977(scope);
      const value15 = Reflect.apply(get_memo3, get_default6, [fn_SparklineInner]);
      scope[44] = value15;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {card: null, canvas: null, title: null, empty: null, legend: null, legendItem: null, legendDot: null, legendLabel: null, legendValue: null, params: null, paramRow: null, paramName: null, sliderTouch: null, sliderTrack: null, sliderFill: null, sliderKnob: null, paramValue: null, playButton: null, playText: null};
      const value17 = {width: "100%"};
      value16.card = value17;
      const value18 = {width: "100%"};
      value16.canvas = value18;
      const value19 = {fontSize: 13, fontWeight: "600", marginBottom: 6};
      value16.title = value19;
      const value20 = {fontSize: 12, paddingVertical: 18, textAlign: "center"};
      value16.empty = value20;
      const value21 = {flexDirection: "row", flexWrap: "wrap", marginTop: 6};
      value16.legend = value21;
      const value22 = {flexDirection: "row", alignItems: "center", marginRight: 14, marginBottom: 4, maxWidth: "100%"};
      value16.legendItem = value22;
      const value23 = {width: 8, height: 8, borderRadius: 4, marginRight: 5};
      value16.legendDot = value23;
      const value24 = {fontSize: 11, maxWidth: 120};
      value16.legendLabel = value24;
      const value25 = {fontSize: 11, marginLeft: 5, fontVariant: null};
      const value26 = ["tabular-nums"];
      value25.fontVariant = value26;
      value16.legendValue = value25;
      const value27 = {marginTop: 8};
      value16.params = value27;
      const value28 = {flexDirection: "row", alignItems: "center", marginTop: 6};
      value16.paramRow = value28;
      const value29 = {minWidth: 0, maxWidth: 72, flexShrink: 1, fontSize: 11};
      value16.paramName = value29;
      const value30 = {flex: 1, height: 36, justifyContent: "center", marginHorizontal: 8};
      value16.sliderTouch = value30;
      const value31 = {height: 4, borderRadius: 2};
      value16.sliderTrack = value31;
      const value32 = {position: "absolute", left: 0, top: 0, bottom: 0, borderRadius: 2};
      value16.sliderFill = value32;
      const value33 = {position: "absolute", top: -4, width: 12, height: 12, borderRadius: 6};
      value16.sliderKnob = value33;
      const value34 = {minWidth: 40, flexShrink: 1, fontSize: 11, textAlign: "right", fontVariant: null};
      const value35 = ["tabular-nums"];
      value34.fontVariant = value35;
      value16.paramValue = value34;
      const value36 = {alignSelf: "flex-start", marginTop: 10, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 6, borderWidth: 1};
      value16.playButton = value36;
      const value37 = {fontSize: 12};
      value16.playText = value37;
      const value38 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[45] = value38;
      return void 0;
    }, env);
  }

  // F13944 · useCategoryPalette
  function make13944(env) {
    return H.capture(function useCategoryPalette() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            r2 = r2[1];
            r4 = r2[7];
            r1 = void 0;
            r4 = Reflect.apply(r3, r1, [r4]);
            r4 = r4.c;
            r0 = 11;
            r4 = Reflect.apply(r4, r1, [r0]);
            r2 = r2[8];
            r2 = Reflect.apply(r3, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r5 = r2.colors;
            r3 = r4[0];
            r2 = r5.accent;
            if (!(r3 === r2)) { block = 206; continue; }
            r3 = r4[1];
            r2 = r5.brandDot;
            if (!(r3 === r2)) { block = 206; continue; }
            r3 = r4[2];
            r2 = r5.danger;
            if (!(r3 === r2)) { block = 206; continue; }
            r3 = r4[3];
            r2 = r5.deepDiving;
            if (!(r3 === r2)) { block = 206; continue; }
            r3 = r4[4];
            r2 = r5.primary;
            if (!(r3 === r2)) { block = 206; continue; }
            r3 = r4[5];
            r2 = r5.reasoningEffortTextMax;
            if (!(r3 === r2)) { block = 206; continue; }
            r3 = r4[6];
            r2 = r5.success;
            if (!(r3 === r2)) { block = 206; continue; }
            r3 = r4[7];
            r2 = r5.textMuted;
            if (!(r3 === r2)) { block = 206; continue; }
            r3 = r4[8];
            r2 = r5.textSecondary;
            if (!(r3 === r2)) { block = 206; continue; }
            r3 = r4[9];
            r2 = r5.warn;
            if (!(r3 === r2)) { block = 206; continue; }
            r2 = r4[10];
            block = 441; continue;
          case 206:
            r6 = r5.primary;
            r3 = [];
            r3[0] = r6;
            r6 = r5.warn;
            r3[1] = r6;
            r6 = r5.success;
            r3[2] = r6;
            r6 = r5.accent;
            r3[3] = r6;
            r6 = r5.danger;
            r3[4] = r6;
            r6 = r5.reasoningEffortTextMax;
            r3[5] = r6;
            r6 = r5.brandDot;
            r3[6] = r6;
            r6 = r5.deepDiving;
            r3[7] = r6;
            r6 = r5.textSecondary;
            r3[8] = r6;
            r6 = r5.textMuted;
            r3[9] = r6;
            r6 = r5.accent;
            r0 = 0;
            r4[r0] = r6;
            r6 = r5.brandDot;
            r0 = 1;
            r4[r0] = r6;
            r6 = r5.danger;
            r0 = 2;
            r4[r0] = r6;
            r6 = r5.deepDiving;
            r0 = 3;
            r4[r0] = r6;
            r6 = r5.primary;
            r0 = 4;
            r4[r0] = r6;
            r6 = r5.reasoningEffortTextMax;
            r0 = 5;
            r4[r0] = r6;
            r6 = r5.success;
            r0 = 6;
            r4[r0] = r6;
            r6 = r5.textMuted;
            r0 = 7;
            r4[r0] = r6;
            r6 = r5.textSecondary;
            r0 = 8;
            r4[r0] = r6;
            r5 = r5.warn;
            r0 = 9;
            r4[r0] = r5;
            r0 = 10;
            r4[r0] = r3;
            r2 = r3;
          case 441:
            return r2;
        }
      }
    }, env);
  }

  // F13945 · ChartLegend
  function make13945(env) {
    return H.capture(function ChartLegend(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r3 = H.scope(env);
            r6 = arg1;
            r5 = r9[0];
            r4 = r9[1];
            r4 = r4[7];
            r2 = void 0;
            r4 = Reflect.apply(r5, r2, [r4]);
            r4 = r4.c;
            r0 = 9;
            r5 = Reflect.apply(r4, r2, [r0]);
            r8 = r6.items;
            r4 = r6.textColor;
            r3[0] = r4;
            r7 = r6.secondaryColor;
            r3[1] = r7;
            r6 = r8.length;
            r0 = 0;
            if (r6 === r0) { block = 280; continue; }
            r6 = r5[0];
            if (!(r6 === r8)) { block = 110; continue; }
            r6 = r5[1];
            if (!(r6 === r7)) { block = 110; continue; }
            r6 = r5[2];
            if (!(r6 === r4)) { block = 110; continue; }
            r6 = r5[3];
            block = 199; continue;
          case 110:
            r10 = r5[4];
            if (!(r10 === r7)) { block = 132; continue; }
            r10 = r5[5];
            if (!(r10 === r4)) { block = 132; continue; }
            r10 = r5[6];
            block = 161; continue;
          case 132:
            r3 = make24700(r3);
            r1 = 4;
            r5[r1] = r7;
            r1 = 5;
            r5[r1] = r4;
            r1 = 6;
            r5[r1] = r3;
            r10 = r3;
          case 161:
            r3 = r8.map;
            r3 = Reflect.apply(r3, r8, [r10]);
            r5[r0] = r8;
            r0 = 1;
            r5[r0] = r7;
            r0 = 2;
            r5[r0] = r4;
            r0 = 3;
            r5[r0] = r3;
            r6 = r3;
          case 199:
            r3 = r5[7];
            if (!(r3 === r6)) { block = 213; continue; }
            r3 = r5[8];
            block = 278; continue;
          case 213:
            r4 = r9[6];
            r8 = r4.jsx;
            r4 = r9[3];
            r7 = r4.View;
            r4 = {style: null, children: null};
            r9 = r9[45];
            r9 = r9.legend;
            r4.style = r9;
            r4.children = r6;
            r4 = Reflect.apply(r8, r2, [r7, r4]);
            r0 = 7;
            r5[r0] = r6;
            r0 = 8;
            r5[r0] = r4;
            r3 = r4;
          case 278:
            return r3;
          case 280:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F13946 · BarsChart
  function make13946(env) {
    return H.capture(function BarsChart(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r9 = H.scope(env);
              r4 = arg1;
              r11 = void 0;
              r12 = void 0;
              r5 = void 0;
              r17 = void 0;
              r16 = void 0;
              r14 = void 0;
              r13 = void 0;
              r6 = r1[0];
              r0 = r1[1];
              r2 = r0[7];
              r2 = Reflect.apply(r6, r11, [r2]);
              r3 = r2.c;
              r2 = 120;
              r3 = Reflect.apply(r3, r11, [r2]);
              r21 = r4.datasets;
              r9[0] = r21;
              r18 = r4.palette;
              r9[1] = r18;
              r2 = r4.horizontal;
              r15 = r4.stacked;
              r9[2] = r15;
              r4 = r4.width;
              r0 = r0[8];
              r0 = Reflect.apply(r6, r11, [r0]);
              r0 = r0.useTheme;
              r0 = Reflect.apply(r0, r11, []);
              r10 = r0.colors;
              r9[3] = r10;
              r7 = r21.reduce;
              r6 = r1[17];
              r0 = 0;
              r22 = Reflect.apply(r7, r21, [r6, r0]);
              r6 = r3[0];
              if (!(r6 === r22)) { block = 185; continue; }
              r7 = r3[1];
              r8 = r21[0];
              r6 = null;
              r19 = r8 == r6;
              r6 = void 0;
              if (r19) { block = 172; continue; }
              r6 = r8.points;
            case 172:
              handler = -1;
              if (!(r7 === r6)) { block = 185; continue; }
              r25 = r3[2];
              block = 330; continue;
            case 185:
              handler = -1;
              r7 = r3[3];
              r19 = r21[0];
              r8 = null;
              r20 = r19 == r8;
              r6 = void 0;
              if (r20) { block = 210; continue; }
              r6 = r19.points;
            case 210:
              handler = -1;
              if (!(r7 === r6)) { block = 220; continue; }
              r20 = r3[4];
              block = 261; continue;
            case 220:
              handler = -1;
              r6 = r21[0];
              r7 = r6 == r8;
              r19 = void 0;
              if (r7) { block = 239; continue; }
              r19 = r6.points;
            case 239:
              handler = -1;
              r6 = make24701(r9);
              r7 = 3;
              r3[r7] = r19;
              r7 = 4;
              r3[r7] = r6;
              r20 = r6;
            case 261:
              handler = -1;
              r6 = globalThis;
              r19 = H.globalValue("Array");
              r7 = r19.from;
              r6 = {length: null};
              r6.length = r22;
              r6 = Reflect.apply(r7, r19, [r6, r20]);
              r3[r0] = r22;
              r7 = r21[0];
              r19 = r7 == r8;
              r8 = void 0;
              if (r19) { block = 313; continue; }
              r8 = r7.points;
            case 313:
              handler = -1;
              r7 = 1;
              r3[r7] = r8;
              r7 = 2;
              r3[r7] = r6;
              r25 = r6;
            case 330:
              handler = -1;
              r12 = 0;
              r5 = 0;
              r19 = r0 < r22;
              r20 = 1;
              r7 = globalThis;
              r8 = null;
              r6 = 0;
              if (!r19) { block = 690; continue; }
            case 353:
              handler = -1;
              r19 = r6;
              if (r15) { block = 504; continue; }
              r23 = r21;
              r24 = H.begin(r23);
            case 368:
              handler = -1;
              r26 = r23;
              step = H.next(r24); if (step) { r26 = step.value; } else { r24 = r26 = void 0; };
              r27 = r24;
              if (r27 === r11) { block = 679; continue; }
              handler = 497;
              r26 = r26.points;
              r27 = r26[r19];
              r28 = r27 == r8;
              r26 = void 0;
              if (r28) { block = 409; continue; }
              r26 = r27.value;
            case 409:
              handler = 497;
              r13 = r26;
              if (r26 === r11) { block = 495; continue; }
              r27 = r1[0];
              r26 = r1[1];
              r26 = r26[10];
              r26 = Reflect.apply(r27, r11, [r26]);
              r27 = r26.isFiniteNumber;
              r26 = r13;
              r26 = Reflect.apply(r27, r11, [r26]);
              if (!r26) { block = 495; continue; }
              r28 = H.globalValue("Math");
              r27 = r28.min;
              r26 = r12;
              r29 = r13;
              r12 = Reflect.apply(r27, r28, [r26, r29]);
              r28 = H.globalValue("Math");
              r27 = r28.max;
              r26 = r5;
              r5 = Reflect.apply(r27, r28, [r26, r29]);
              block = 368; continue;
            case 495:
              handler = 497;
              block = 368; continue;
            case 497:
              handler = -1;
              r23 = caught;
              H.close(r24, true);
              throw r23;
            case 504:
              handler = -1;
              r17 = 0;
              r16 = 0;
              r23 = r21;
              r24 = H.begin(r23);
            case 514:
              handler = -1;
              r26 = r23;
              step = H.next(r24); if (step) { r26 = step.value; } else { r24 = r26 = void 0; };
              r27 = r24;
              if (r27 === r11) { block = 633; continue; }
              handler = 626;
              r26 = r26.points;
              r27 = r26[r19];
              r28 = r27 == r8;
              r26 = void 0;
              if (r28) { block = 552; continue; }
              r26 = r27.value;
            case 552:
              handler = 626;
              r14 = r26;
              if (r26 === r11) { block = 624; continue; }
              r27 = r1[0];
              r26 = r1[1];
              r26 = r26[10];
              r26 = Reflect.apply(r27, r11, [r26]);
              r27 = r26.isFiniteNumber;
              r26 = r14;
              r26 = Reflect.apply(r27, r11, [r26]);
              if (!r26) { block = 624; continue; }
              r26 = r14;
              if (r26 >= r0) { block = 612; continue; }
              r27 = r16;
              r26 = r14;
              r16 = r27 + r26;
              block = 622; continue;
            case 612:
              handler = 626;
              r27 = r17;
              r26 = r14;
              r17 = r27 + r26;
            case 622:
              handler = 626;
              block = 514; continue;
            case 624:
              handler = 626;
              block = 514; continue;
            case 626:
              handler = -1;
              r23 = caught;
              H.close(r24, true);
              throw r23;
            case 633:
              handler = -1;
              r27 = H.globalValue("Math");
              r26 = r27.min;
              r24 = r12;
              r23 = r16;
              r12 = Reflect.apply(r26, r27, [r24, r23]);
              r27 = H.globalValue("Math");
              r26 = r27.max;
              r24 = r5;
              r23 = r17;
              r5 = Reflect.apply(r26, r27, [r24, r23]);
            case 679:
              handler = -1;
              r6 = r19 + r20;
              if (r6 < r22) { block = 353; continue; }
            case 690:
              handler = -1;
              r8 = r3[5];
              r6 = r5;
              if (!(r8 === r6)) { block = 718; continue; }
              r8 = r3[6];
              r6 = r12;
              if (!(r8 === r6)) { block = 718; continue; }
              r6 = r3[7];
              block = 785; continue;
            case 718:
              handler = -1;
              r13 = r1[0];
              r8 = r1[1];
              r8 = r8[10];
              r8 = Reflect.apply(r13, r11, [r8]);
              r8 = r8.padRange;
              r13 = r5;
              r5 = 0.04;
              r5 = Reflect.apply(r8, r11, [r12, r13, r5]);
              r8 = 5;
              r3[r8] = r13;
              r8 = 6;
              r3[r8] = r12;
              r8 = 7;
              r3[r8] = r5;
              r6 = r5;
            case 785:
              handler = -1;
              r8 = r3[8];
              r5 = r6.max;
              if (!(r8 === r5)) { block = 817; continue; }
              r8 = r3[9];
              r5 = r6.min;
              if (!(r8 === r5)) { block = 817; continue; }
              r8 = r3[10];
              block = 894; continue;
            case 817:
              handler = -1;
              r12 = r1[0];
              r5 = r1[1];
              r5 = r5[10];
              r5 = Reflect.apply(r12, r11, [r5]);
              r14 = r5.axisTicks;
              r13 = r6.min;
              r12 = r6.max;
              r5 = 4;
              r5 = Reflect.apply(r14, r11, [r13, r12, r5]);
              r13 = r6.max;
              r12 = 8;
              r3[r12] = r13;
              r12 = r6.min;
              r6 = 9;
              r3[r6] = r12;
              r6 = 10;
              r3[r6] = r5;
              r8 = r5;
            case 894:
              handler = -1;
              r9[4] = r8;
              r16 = r8.min;
              r9[5] = r16;
              r19 = r8.max;
              r9[6] = r19;
              if (r2) { block = 2210; continue; }
              r2 = 10;
              r23 = r4 - r2;
              r9[17] = r23;
              r2 = 178;
              r9[18] = r2;
              r6 = H.globalValue("Math");
              r5 = r6.max;
              r13 = 20;
              r2 = 42;
              r2 = r23 - r2;
              r6 = Reflect.apply(r5, r6, [r13, r2]);
              r12 = H.globalValue("Math");
              r5 = r12.max;
              r2 = 168;
              r2 = Reflect.apply(r5, r12, [r13, r2]);
              r9[19] = r2;
              r5 = H.globalValue("Math");
              r2 = r5.max;
              r2 = Reflect.apply(r2, r5, [r20, r22]);
              r24 = r6 / r2;
              r9[20] = r24;
              r5 = r1[0];
              r2 = r1[1];
              r2 = r2[11];
              r2 = Reflect.apply(r5, r11, [r2]);
              r5 = r2.labelStride;
              r2 = r1[12];
              r13 = Reflect.apply(r5, r11, [r25, r6, r2]);
              r9[21] = r13;
              r2 = r3[70];
              if (!(r2 === r19)) { block = 1076; continue; }
              r2 = r3[71];
              if (!(r2 === r16)) { block = 1076; continue; }
              r12 = r3[72];
              block = 1105; continue;
            case 1076:
              handler = -1;
              r2 = make24706(r9);
              r5 = 70;
              r3[r5] = r19;
              r5 = 71;
              r3[r5] = r16;
              r5 = 72;
              r3[r5] = r2;
              r12 = r2;
            case 1105:
              handler = -1;
              r9[22] = r12;
              r6 = Reflect.apply(r12, r11, [r0]);
              r9[23] = r6;
              r2 = 0.72;
              r27 = r24 * r2;
              r9[24] = r27;
              r17 = H.globalValue("Math");
              r14 = r17.max;
              r26 = H.globalValue("Math");
              r5 = r26.max;
              r2 = r21.length;
              r2 = Reflect.apply(r5, r26, [r20, r2]);
              r26 = r27 / r2;
              r5 = 2;
              r2 = 0.82;
              r2 = r26 * r2;
              r26 = Reflect.apply(r14, r17, [r5, r2]);
              r9[25] = r26;
              r5 = r3[73];
              r2 = r10.border;
              if (!(r5 === r2)) { block = 1279; continue; }
              r5 = r3[74];
              r2 = r10.textMuted;
              if (!(r5 === r2)) { block = 1279; continue; }
              r2 = r3[75];
              if (!(r2 === r23)) { block = 1279; continue; }
              r5 = r3[76];
              r2 = r8.step;
              if (!(r5 === r2)) { block = 1279; continue; }
              r5 = r3[77];
              r2 = r8.ticks;
              if (!(r5 === r2)) { block = 1279; continue; }
              r2 = r3[78];
              if (!(r2 === r12)) { block = 1279; continue; }
              r17 = r3[79];
              block = 1497; continue;
            case 1279:
              handler = -1;
              r5 = r3[80];
              r2 = r10.border;
              if (!(r5 === r2)) { block = 1341; continue; }
              r5 = r3[81];
              r2 = r10.textMuted;
              if (!(r5 === r2)) { block = 1341; continue; }
              r2 = r3[82];
              if (!(r2 === r23)) { block = 1341; continue; }
              r5 = r3[83];
              r2 = r8.step;
              if (!(r5 === r2)) { block = 1341; continue; }
              r2 = r3[84];
              if (!(r2 === r12)) { block = 1341; continue; }
              r14 = r3[85];
              block = 1407; continue;
            case 1341:
              handler = -1;
              r2 = make24707(r9);
              r28 = r10.border;
              r5 = 80;
              r3[r5] = r28;
              r28 = r10.textMuted;
              r5 = 81;
              r3[r5] = r28;
              r5 = 82;
              r3[r5] = r23;
              r28 = r8.step;
              r5 = 83;
              r3[r5] = r28;
              r5 = 84;
              r3[r5] = r12;
              r5 = 85;
              r3[r5] = r2;
              r14 = r2;
            case 1407:
              handler = -1;
              r5 = r8.ticks;
              r2 = r5.map;
              r2 = Reflect.apply(r2, r5, [r14]);
              r14 = r10.border;
              r5 = 73;
              r3[r5] = r14;
              r14 = r10.textMuted;
              r5 = 74;
              r3[r5] = r14;
              r5 = 75;
              r3[r5] = r23;
              r14 = r8.step;
              r5 = 76;
              r3[r5] = r14;
              r14 = r8.ticks;
              r5 = 77;
              r3[r5] = r14;
              r5 = 78;
              r3[r5] = r12;
              r5 = 79;
              r3[r5] = r2;
              r17 = r2;
            case 1497:
              handler = -1;
              r5 = r3[86];
              r2 = r10.textMuted;
              if (!(r5 === r2)) { block = 1540; continue; }
              r2 = r3[87];
              if (!(r2 === r25)) { block = 1540; continue; }
              r2 = r3[88];
              if (!(r2 === r24)) { block = 1540; continue; }
              r2 = r3[89];
              if (!(r2 === r13)) { block = 1540; continue; }
              r14 = r3[90];
              block = 1598; continue;
            case 1540:
              handler = -1;
              r5 = r25.map;
              r2 = make24708(r9);
              r2 = Reflect.apply(r5, r25, [r2]);
              r28 = r10.textMuted;
              r5 = 86;
              r3[r5] = r28;
              r5 = 87;
              r3[r5] = r25;
              r5 = 88;
              r3[r5] = r24;
              r5 = 89;
              r3[r5] = r13;
              r5 = 90;
              r3[r5] = r2;
              r14 = r2;
            case 1598:
              handler = -1;
              r2 = r3[91];
              if (!(r2 === r22)) { block = 1679; continue; }
              r2 = r3[92];
              if (!(r2 === r21)) { block = 1679; continue; }
              r2 = r3[93];
              if (!(r2 === r27)) { block = 1679; continue; }
              r2 = r3[94];
              if (!(r2 === r26)) { block = 1679; continue; }
              r2 = r3[95];
              if (!(r2 === r18)) { block = 1679; continue; }
              r2 = r3[96];
              if (!(r2 === r24)) { block = 1679; continue; }
              r2 = r3[97];
              if (!(r2 === r15)) { block = 1679; continue; }
              r2 = r3[98];
              if (!(r2 === r12)) { block = 1679; continue; }
              r2 = r3[99];
              if (!(r2 === r6)) { block = 1679; continue; }
              r13 = r3[100];
              block = 1920; continue;
            case 1679:
              handler = -1;
              r2 = r3[101];
              if (!(r2 === r21)) { block = 1749; continue; }
              r2 = r3[102];
              if (!(r2 === r27)) { block = 1749; continue; }
              r2 = r3[103];
              if (!(r2 === r26)) { block = 1749; continue; }
              r2 = r3[104];
              if (!(r2 === r18)) { block = 1749; continue; }
              r2 = r3[105];
              if (!(r2 === r24)) { block = 1749; continue; }
              r2 = r3[106];
              if (!(r2 === r15)) { block = 1749; continue; }
              r2 = r3[107];
              if (!(r2 === r12)) { block = 1749; continue; }
              r2 = r3[108];
              if (!(r2 === r6)) { block = 1749; continue; }
              r29 = r3[109];
              block = 1820; continue;
            case 1749:
              handler = -1;
              r2 = make24709(r9);
              r5 = 101;
              r3[r5] = r21;
              r5 = 102;
              r3[r5] = r27;
              r5 = 103;
              r3[r5] = r26;
              r5 = 104;
              r3[r5] = r18;
              r5 = 105;
              r3[r5] = r24;
              r5 = 106;
              r3[r5] = r15;
              r5 = 107;
              r3[r5] = r12;
              r5 = 108;
              r3[r5] = r6;
              r5 = 109;
              r3[r5] = r2;
              r29 = r2;
            case 1820:
              handler = -1;
              r28 = H.globalValue("Array");
              r5 = r28.from;
              r2 = {length: null};
              r2.length = r22;
              r2 = Reflect.apply(r5, r28, [r2, r29]);
              r5 = 91;
              r3[r5] = r22;
              r5 = 92;
              r3[r5] = r21;
              r5 = 93;
              r3[r5] = r27;
              r5 = 94;
              r3[r5] = r26;
              r5 = 95;
              r3[r5] = r18;
              r5 = 96;
              r3[r5] = r24;
              r5 = 97;
              r3[r5] = r15;
              r5 = 98;
              r3[r5] = r12;
              r5 = 99;
              r3[r5] = r6;
              r5 = 100;
              r3[r5] = r2;
              r13 = r2;
            case 1920:
              handler = -1;
              r5 = r3[110];
              r2 = r10.textMuted;
              if (!(r5 === r2)) { block = 1955; continue; }
              r2 = r3[111];
              if (!(r2 === r23)) { block = 1955; continue; }
              r2 = r3[112];
              if (!(r2 === r6)) { block = 1955; continue; }
              r12 = r3[113];
              block = 2047; continue;
            case 1955:
              handler = -1;
              r2 = r1[6];
              r24 = r2.jsx;
              r2 = r1[4];
              r5 = r2.Line;
              r2 = {x1: 42, y1: null, x2: null, y2: null, stroke: null, strokeWidth: 1};
              r2.y1 = r6;
              r2.x2 = r23;
              r2.y2 = r6;
              r26 = r10.textMuted;
              r2.stroke = r26;
              r2 = Reflect.apply(r24, r11, [r5, r2]);
              r24 = r10.textMuted;
              r5 = 110;
              r3[r5] = r24;
              r5 = 111;
              r3[r5] = r23;
              r5 = 112;
              r3[r5] = r6;
              r5 = 113;
              r3[r5] = r2;
              r12 = r2;
            case 2047:
              handler = -1;
              r2 = r3[114];
              if (!(r2 === r17)) { block = 2093; continue; }
              r2 = r3[115];
              if (!(r2 === r14)) { block = 2093; continue; }
              r2 = r3[116];
              if (!(r2 === r13)) { block = 2093; continue; }
              r2 = r3[117];
              if (!(r2 === r12)) { block = 2093; continue; }
              r2 = r3[118];
              if (!(r2 === r4)) { block = 2093; continue; }
              r2 = r3[119];
              block = 2208; continue;
            case 2093:
              handler = -1;
              r5 = r1[6];
              r23 = r5.jsxs;
              r5 = r1[4];
              r6 = r5.default;
              r5 = {width: null, height: null, children: null};
              r5.width = r4;
              r24 = r1[10];
              r5.height = r24;
              r24 = [];
              r24[0] = r17;
              r24[1] = r14;
              r24[2] = r13;
              r24[3] = r12;
              r5.children = r24;
              r5 = Reflect.apply(r23, r11, [r6, r5]);
              r6 = 114;
              r3[r6] = r17;
              r6 = 115;
              r3[r6] = r14;
              r6 = 116;
              r3[r6] = r13;
              r6 = 117;
              r3[r6] = r12;
              r6 = 118;
              r3[r6] = r4;
              r6 = 119;
              r3[r6] = r5;
              r2 = r5;
            case 2208:
              handler = -1;
              return r2;
            case 2210:
              handler = -1;
              r2 = r3[11];
              if (!(r2 === r25)) { block = 2224; continue; }
              r13 = r3[12];
              block = 2257; continue;
            case 2224:
              handler = -1;
              r5 = r25.reduce;
              r2 = r1[16];
              r2 = Reflect.apply(r5, r25, [r2, r0]);
              r5 = 11;
              r3[r5] = r25;
              r5 = 12;
              r3[r5] = r2;
              r13 = r2;
            case 2257:
              handler = -1;
              r6 = H.globalValue("Math");
              r5 = r6.max;
              r12 = H.globalValue("Math");
              r2 = r12.ceil;
              r12 = Reflect.apply(r2, r12, [r13]);
              r2 = 12;
              r2 = r12 + r2;
              r23 = 56;
              r12 = Reflect.apply(r5, r6, [r23, r2]);
              r2 = r3[13];
              if (!(r2 === r4)) { block = 2315; continue; }
              r6 = r3[14];
              block = 2362; continue;
            case 2315:
              handler = -1;
              r13 = H.globalValue("Math");
              r5 = r13.round;
              r2 = 0.3;
              r2 = r4 * r2;
              r2 = Reflect.apply(r5, r13, [r2]);
              r5 = 13;
              r3[r5] = r4;
              r5 = 14;
              r3[r5] = r2;
              r6 = r2;
            case 2362:
              handler = -1;
              r5 = H.globalValue("Math");
              r2 = r5.min;
              r26 = Reflect.apply(r2, r5, [r12, r6]);
              r9[7] = r26;
              r2 = 6;
              r14 = r26 + r2;
              r9[8] = r14;
              r2 = 10;
              r6 = r4 - r2;
              r13 = H.globalValue("Math");
              r12 = r13.max;
              r24 = H.globalValue("Math");
              r17 = r24.min;
              r29 = 30;
              r5 = r22 * r29;
              r2 = 360;
              r5 = Reflect.apply(r17, r24, [r2, r5]);
              r2 = 96;
              r2 = Reflect.apply(r12, r13, [r2, r5]);
              r5 = 8;
              r2 = r5 + r2;
              r9[9] = r2;
              r13 = H.globalValue("Math");
              r12 = r13.max;
              r27 = 20;
              r6 = r6 - r14;
              r13 = Reflect.apply(r12, r13, [r27, r6]);
              r9[10] = r13;
              r12 = H.globalValue("Math");
              r6 = r12.max;
              r6 = Reflect.apply(r6, r12, [r20, r22]);
              r5 = r2 - r5;
              r17 = r5 / r6;
              r9[11] = r17;
              r5 = r3[15];
              if (!(r5 === r19)) { block = 2557; continue; }
              r5 = r3[16];
              if (!(r5 === r16)) { block = 2557; continue; }
              r5 = r3[17];
              if (!(r5 === r14)) { block = 2557; continue; }
              r5 = r3[18];
              if (!(r5 === r13)) { block = 2557; continue; }
              r5 = r3[19];
              block = 2600; continue;
            case 2557:
              handler = -1;
              r6 = make24702(r9);
              r12 = 15;
              r3[r12] = r19;
              r12 = 16;
              r3[r12] = r16;
              r12 = 17;
              r3[r12] = r14;
              r12 = 18;
              r3[r12] = r13;
              r12 = 19;
              r3[r12] = r6;
              r5 = r6;
            case 2600:
              handler = -1;
              r9[12] = r5;
              r12 = Reflect.apply(r5, r11, [r0]);
              r0 = 0.7;
              r13 = r5;
              if (!r15) { block = 2635; continue; }
              r0 = 0.62;
            case 2635:
              handler = -1;
              r16 = r17 * r0;
              r9[13] = r16;
              r6 = H.globalValue("Math");
              r5 = r6.min;
              r0 = 22;
              r14 = Reflect.apply(r5, r6, [r0, r16]);
              r9[14] = r14;
              r19 = H.globalValue("Math");
              r6 = r19.max;
              r5 = r21.length;
              r5 = Reflect.apply(r6, r19, [r20, r5]);
              r19 = r16 / r5;
              r9[15] = r19;
              r24 = H.globalValue("Math");
              r20 = r24.max;
              r6 = 2;
              r5 = 0.82;
              r5 = r19 * r5;
              r20 = Reflect.apply(r20, r24, [r6, r5]);
              r9[16] = r20;
              r6 = r3[20];
              r5 = r10.border;
              if (!(r6 === r5)) { block = 2814; continue; }
              r6 = r3[21];
              r5 = r10.textMuted;
              if (!(r6 === r5)) { block = 2814; continue; }
              r5 = r3[22];
              if (!(r5 === r2)) { block = 2814; continue; }
              r6 = r3[23];
              r5 = r8.step;
              if (!(r6 === r5)) { block = 2814; continue; }
              r6 = r3[24];
              r5 = r8.ticks;
              if (!(r6 === r5)) { block = 2814; continue; }
              r5 = r3[25];
              if (!(r5 === r13)) { block = 2814; continue; }
              r6 = r3[26];
              block = 3023; continue;
            case 2814:
              handler = -1;
              r24 = r3[27];
              r5 = r10.border;
              if (!(r24 === r5)) { block = 2876; continue; }
              r24 = r3[28];
              r5 = r10.textMuted;
              if (!(r24 === r5)) { block = 2876; continue; }
              r5 = r3[29];
              if (!(r5 === r2)) { block = 2876; continue; }
              r24 = r3[30];
              r5 = r8.step;
              if (!(r24 === r5)) { block = 2876; continue; }
              r5 = r3[31];
              if (!(r5 === r13)) { block = 2876; continue; }
              r28 = r3[32];
              block = 2939; continue;
            case 2876:
              handler = -1;
              r5 = make24703(r9);
              r30 = r10.border;
              r24 = 27;
              r3[r24] = r30;
              r30 = r10.textMuted;
              r24 = 28;
              r3[r24] = r30;
              r24 = 29;
              r3[r24] = r2;
              r24 = r8.step;
              r3[r29] = r24;
              r24 = 31;
              r3[r24] = r13;
              r24 = 32;
              r3[r24] = r5;
              r28 = r5;
            case 2939:
              handler = -1;
              r24 = r8.ticks;
              r5 = r24.map;
              r5 = Reflect.apply(r5, r24, [r28]);
              r24 = r10.border;
              r3[r27] = r24;
              r27 = r10.textMuted;
              r24 = 21;
              r3[r24] = r27;
              r3[r0] = r2;
              r27 = r8.step;
              r24 = 23;
              r3[r24] = r27;
              r24 = r8.ticks;
              r8 = 24;
              r3[r8] = r24;
              r8 = 25;
              r3[r8] = r13;
              r8 = 26;
              r3[r8] = r5;
              r6 = r5;
            case 3023:
              handler = -1;
              r8 = r3[33];
              r5 = r10.textSecondary;
              if (!(r8 === r5)) { block = 3066; continue; }
              r5 = r3[34];
              if (!(r5 === r26)) { block = 3066; continue; }
              r5 = r3[35];
              if (!(r5 === r25)) { block = 3066; continue; }
              r5 = r3[36];
              if (!(r5 === r17)) { block = 3066; continue; }
              r5 = r3[37];
              block = 3124; continue;
            case 3066:
              handler = -1;
              r24 = r25.map;
              r8 = make24704(r9);
              r8 = Reflect.apply(r24, r25, [r8]);
              r27 = r10.textSecondary;
              r24 = 33;
              r3[r24] = r27;
              r24 = 34;
              r3[r24] = r26;
              r24 = 35;
              r3[r24] = r25;
              r24 = 36;
              r3[r24] = r17;
              r24 = 37;
              r3[r24] = r8;
              r5 = r8;
            case 3124:
              handler = -1;
              r8 = r3[38];
              if (!(r8 === r22)) { block = 3213; continue; }
              r8 = r3[39];
              if (!(r8 === r21)) { block = 3213; continue; }
              r8 = r3[40];
              if (!(r8 === r20)) { block = 3213; continue; }
              r8 = r3[41];
              if (!(r8 === r19)) { block = 3213; continue; }
              r8 = r3[42];
              if (!(r8 === r18)) { block = 3213; continue; }
              r8 = r3[43];
              if (!(r8 === r17)) { block = 3213; continue; }
              r8 = r3[44];
              if (!(r8 === r16)) { block = 3213; continue; }
              r8 = r3[45];
              if (!(r8 === r15)) { block = 3213; continue; }
              r8 = r3[46];
              if (!(r8 === r14)) { block = 3213; continue; }
              r8 = r3[47];
              if (!(r8 === r13)) { block = 3213; continue; }
              r8 = r3[48];
              block = 3473; continue;
            case 3213:
              handler = -1;
              r24 = r3[49];
              if (!(r24 === r21)) { block = 3291; continue; }
              r24 = r3[50];
              if (!(r24 === r20)) { block = 3291; continue; }
              r24 = r3[51];
              if (!(r24 === r19)) { block = 3291; continue; }
              r24 = r3[52];
              if (!(r24 === r18)) { block = 3291; continue; }
              r24 = r3[53];
              if (!(r24 === r17)) { block = 3291; continue; }
              r24 = r3[54];
              if (!(r24 === r16)) { block = 3291; continue; }
              r24 = r3[55];
              if (!(r24 === r15)) { block = 3291; continue; }
              r24 = r3[56];
              if (!(r24 === r14)) { block = 3291; continue; }
              r24 = r3[57];
              if (!(r24 === r13)) { block = 3291; continue; }
              r24 = r3[58];
              block = 3366; continue;
            case 3291:
              handler = -1;
              r9 = make24705(r9);
              r25 = 49;
              r3[r25] = r21;
              r25 = 50;
              r3[r25] = r20;
              r25 = 51;
              r3[r25] = r19;
              r25 = 52;
              r3[r25] = r18;
              r25 = 53;
              r3[r25] = r17;
              r25 = 54;
              r3[r25] = r16;
              r25 = 55;
              r3[r25] = r15;
              r3[r23] = r14;
              r23 = 57;
              r3[r23] = r13;
              r23 = 58;
              r3[r23] = r9;
              r24 = r9;
            case 3366:
              handler = -1;
              r23 = H.globalValue("Array");
              r9 = r23.from;
              r7 = {length: null};
              r7.length = r22;
              r7 = Reflect.apply(r9, r23, [r7, r24]);
              r9 = 38;
              r3[r9] = r22;
              r9 = 39;
              r3[r9] = r21;
              r9 = 40;
              r3[r9] = r20;
              r9 = 41;
              r3[r9] = r19;
              r9 = 42;
              r3[r9] = r18;
              r9 = 43;
              r3[r9] = r17;
              r9 = 44;
              r3[r9] = r16;
              r9 = 45;
              r3[r9] = r15;
              r9 = 46;
              r3[r9] = r14;
              r9 = 47;
              r3[r9] = r13;
              r9 = 48;
              r3[r9] = r7;
              r8 = r7;
            case 3473:
              handler = -1;
              r9 = r3[59];
              r7 = r10.textMuted;
              if (!(r9 === r7)) { block = 3508; continue; }
              r7 = r3[60];
              if (!(r7 === r2)) { block = 3508; continue; }
              r7 = r3[61];
              if (!(r7 === r12)) { block = 3508; continue; }
              r7 = r3[62];
              block = 3600; continue;
            case 3508:
              handler = -1;
              r9 = r1[6];
              r14 = r9.jsx;
              r9 = r1[4];
              r13 = r9.Line;
              r9 = {x1: null, y1: 8, x2: null, y2: null, stroke: null, strokeWidth: 1};
              r9.x1 = r12;
              r9.x2 = r12;
              r9.y2 = r2;
              r15 = r10.textMuted;
              r9.stroke = r15;
              r9 = Reflect.apply(r14, r11, [r13, r9]);
              r13 = r10.textMuted;
              r10 = 59;
              r3[r10] = r13;
              r10 = 60;
              r3[r10] = r2;
              r10 = 61;
              r3[r10] = r12;
              r10 = 62;
              r3[r10] = r9;
              r7 = r9;
            case 3600:
              handler = -1;
              r9 = r2 + r0;
              r0 = r3[63];
              if (!(r0 === r9)) { block = 3658; continue; }
              r0 = r3[64];
              if (!(r0 === r8)) { block = 3658; continue; }
              r0 = r3[65];
              if (!(r0 === r7)) { block = 3658; continue; }
              r0 = r3[66];
              if (!(r0 === r6)) { block = 3658; continue; }
              r0 = r3[67];
              if (!(r0 === r5)) { block = 3658; continue; }
              r0 = r3[68];
              if (!(r0 === r4)) { block = 3658; continue; }
              r0 = r3[69];
              block = 3776; continue;
            case 3658:
              handler = -1;
              r2 = r1[6];
              r10 = r2.jsxs;
              r1 = r1[4];
              r2 = r1.default;
              r1 = {width: null, height: null, children: null};
              r1.width = r4;
              r1.height = r9;
              r12 = [];
              r12[0] = r6;
              r12[1] = r5;
              r12[2] = r8;
              r12[3] = r7;
              r1.children = r12;
              r1 = Reflect.apply(r10, r11, [r2, r1]);
              r2 = 63;
              r3[r2] = r9;
              r2 = 64;
              r3[r2] = r8;
              r2 = 65;
              r3[r2] = r7;
              r2 = 66;
              r3[r2] = r6;
              r2 = 67;
              r3[r2] = r5;
              r2 = 68;
              r3[r2] = r4;
              r2 = 69;
              r3[r2] = r1;
              r0 = r1;
            case 3776:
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

  // F13947 · _temp2
  function make13947(env) {
    return H.capture(function _temp2(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_textWidth = value4.textWidth;
      const value5 = env[12];
      const value6 = get_textWidth(arg2, value5);
      return Reflect.apply(get_max, global_Math, [arg1, value6]);
    }, env);
  }

  // F13948 · _temp
  function make13948(env) {
    return H.capture(function _temp(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_points = arg2.points;
      const get_length = get_points.length;
      return Reflect.apply(get_max, global_Math, [arg1, get_length]);
    }, env);
  }

  // F13949 · LineChart
  function make13949(env) {
    return H.capture(function LineChart(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r36 = H.scope(env);
            r11 = arg1;
            r28 = r9[0];
            r8 = r9[1];
            r10 = r8[7];
            r5 = void 0;
            r10 = Reflect.apply(r28, r5, [r10]);
            r10 = r10.c;
            r0 = 72;
            r10 = Reflect.apply(r10, r5, [r0]);
            r35 = r11.datasets;
            r32 = r11.palette;
            r36[0] = r32;
            r27 = r11.width;
            r11 = r8[8];
            r11 = Reflect.apply(r28, r5, [r11]);
            r11 = r11.useTheme;
            r11 = Reflect.apply(r11, r5, []);
            r20 = r11.colors;
            r36[1] = r20;
            r11 = r9[2];
            r11 = r11.useId;
            r12 = Reflect.apply(r11, r5, []);
            r11 = r10[0];
            if (!(r11 === r12)) { block = 117; continue; }
            r31 = r10[1];
            block = 208; continue;
          case 117:
            r13 = r10[2];
            r11 = globalThis;
            r15 = H.globalValue("Symbol");
            r14 = r15.for;
            r11 = "react.memo_cache_sentinel";
            r11 = Reflect.apply(r14, r15, [r11]);
            if (r13 === r11) { block = 153; continue; }
            r14 = r10[2];
            block = 177; continue;
          case 153:
            r11 = new RegExp("[^a-zA-Z0-9_-]", "g");
            r0 = 2;
            r10[r0] = r11;
            r14 = r11;
          case 177:
            r13 = r12.replace;
            r11 = "";
            r11 = Reflect.apply(r13, r12, [r14, r11]);
            r0 = 0;
            r10[r0] = r12;
            r0 = 1;
            r10[r0] = r11;
            r31 = r11;
          case 208:
            r36[2] = r31;
            r12 = r10[3];
            r13 = r35[0];
            r7 = null;
            r6 = r13 == r7;
            r11 = void 0;
            if (r6) { block = 237; continue; }
            r11 = r13.points;
          case 237:
            if (!(r12 === r11)) { block = 247; continue; }
            r33 = r10[4];
            block = 324; continue;
          case 247:
            r12 = r35[0];
            r6 = r12 == r7;
            r11 = void 0;
            if (r6) { block = 280; continue; }
            r14 = r12.points;
            r13 = r14.map;
            r12 = r9[22];
            r11 = Reflect.apply(r13, r14, [r12]);
          case 280:
            if (!(r11 == r7)) { block = 288; continue; }
            r11 = [];
          case 288:
            r13 = r35[0];
            r6 = r13 == r7;
            r12 = void 0;
            if (r6) { block = 307; continue; }
            r12 = r13.points;
          case 307:
            r0 = 3;
            r10[r0] = r12;
            r0 = 4;
            r10[r0] = r11;
            r33 = r11;
          case 324:
            r36[3] = r33;
            r11 = r10[5];
            if (!(r11 === r35)) { block = 342; continue; }
            r34 = r10[6];
            block = 441; continue;
          case 342:
            r12 = r35.flatMap;
            r11 = r9[20];
            r12 = Reflect.apply(r12, r35, [r11]);
            r11 = r8[10];
            r11 = Reflect.apply(r28, r5, [r11]);
            r11 = r11.valueRange;
            r12 = Reflect.apply(r11, r5, [r12]);
            r11 = null;
            if (!r12) { block = 424; continue; }
            r13 = r8[10];
            r13 = Reflect.apply(r28, r5, [r13]);
            r14 = r13.padRange;
            r13 = r12.min;
            r12 = r12.max;
            r0 = 0.08;
            r11 = Reflect.apply(r14, r5, [r13, r12, r0]);
          case 424:
            r0 = 5;
            r10[r0] = r35;
            r0 = 6;
            r10[r0] = r11;
            r34 = r11;
          case 441:
            if (r34) { block = 446; continue; }
            return r7;
          case 446:
            r11 = r10[7];
            if (!(r11 === r20)) { block = 591; continue; }
            r11 = r10[8];
            if (!(r11 === r35)) { block = 591; continue; }
            r12 = r10[9];
            r11 = r34.max;
            if (!(r12 === r11)) { block = 591; continue; }
            r12 = r10[10];
            r11 = r34.min;
            if (!(r12 === r11)) { block = 591; continue; }
            r11 = r10[11];
            if (!(r11 === r33)) { block = 591; continue; }
            r11 = r10[12];
            if (!(r11 === r32)) { block = 591; continue; }
            r11 = r10[13];
            if (!(r11 === r31)) { block = 591; continue; }
            r11 = r10[14];
            if (!(r11 === r27)) { block = 591; continue; }
            r18 = r10[15];
            r23 = r10[16];
            r36[4] = r23;
            r22 = r10[17];
            r36[5] = r22;
            r21 = r10[18];
            r36[6] = r21;
            r19 = r10[19];
            r36[7] = r19;
            r17 = r10[20];
            r15 = r10[21];
            r14 = r10[22];
            r13 = r10[23];
            r12 = r10[24];
            r11 = r10[25];
            block = 1593; continue;
          case 591:
            r16 = r8[10];
            r16 = Reflect.apply(r28, r5, [r16]);
            r25 = r16.axisTicks;
            r24 = r34.min;
            r16 = r34.max;
            r0 = 4;
            r26 = Reflect.apply(r25, r5, [r24, r16, r0]);
            r36[8] = r26;
            r24 = r26.min;
            r36[5] = r24;
            r16 = r26.max;
            r36[4] = r16;
            r3 = 10;
            r0 = r27 - r3;
            r36[7] = r0;
            r4 = 178;
            r36[9] = r4;
            r25 = globalThis;
            r30 = H.globalValue("Math");
            r29 = r30.max;
            r4 = 20;
            r2 = 42;
            r1 = r0 - r2;
            r38 = Reflect.apply(r29, r30, [r4, r1]);
            r36[10] = r38;
            r29 = H.globalValue("Math");
            r25 = r29.max;
            r1 = 168;
            r25 = Reflect.apply(r25, r29, [r4, r1]);
            r36[11] = r25;
            r25 = r10[26];
            if (!(r25 === r16)) { block = 745; continue; }
            r25 = r10[27];
            if (!(r25 === r24)) { block = 745; continue; }
            r37 = r10[28];
            block = 774; continue;
          case 745:
            r25 = make24710(r36);
            r1 = 26;
            r10[r1] = r16;
            r1 = 27;
            r10[r1] = r24;
            r1 = 28;
            r10[r1] = r25;
            r37 = r25;
          case 774:
            r36[12] = r37;
            r1 = 0;
            if (!(r24 <= r1)) { block = 793; continue; }
            r6 = r16 >= r1;
            r25 = 0;
            if (r6) { block = 806; continue; }
          case 793:
            r29 = r16;
            if (!(r24 > r1)) { block = 803; continue; }
            r29 = r24;
          case 803:
            r25 = r29;
          case 806:
            r25 = Reflect.apply(r37, r5, [r25]);
            r36[6] = r25;
            r8 = r8[11];
            r8 = Reflect.apply(r28, r5, [r8]);
            r8 = r8.labelStride;
            r6 = r9[12];
            r39 = Reflect.apply(r8, r5, [r33, r38, r6]);
            r36[13] = r39;
            r8 = r33.length;
            r1 = 1;
            r40 = r38;
            if (r8 <= r1) { block = 873; continue; }
            r8 = r33.length;
            r1 = r8 - r1;
            r40 = r38 / r1;
          case 873:
            r36[14] = r40;
            r29 = r9[4];
            r8 = r29.default;
            r6 = r9[10];
            r28 = r10[29];
            if (!(r28 === r35)) { block = 920; continue; }
            r28 = r10[30];
            if (!(r28 === r32)) { block = 920; continue; }
            r28 = r10[31];
            if (!(r28 === r31)) { block = 920; continue; }
            r30 = r10[32];
            block = 1012; continue;
          case 920:
            r28 = r10[33];
            if (!(r28 === r32)) { block = 942; continue; }
            r28 = r10[34];
            if (!(r28 === r31)) { block = 942; continue; }
            r41 = r10[35];
            block = 971; continue;
          case 942:
            r28 = make24711(r36);
            r1 = 33;
            r10[r1] = r32;
            r1 = 34;
            r10[r1] = r31;
            r1 = 35;
            r10[r1] = r28;
            r41 = r28;
          case 971:
            r28 = r35.map;
            r28 = Reflect.apply(r28, r35, [r41]);
            r1 = 29;
            r10[r1] = r35;
            r1 = 30;
            r10[r1] = r32;
            r1 = 31;
            r10[r1] = r31;
            r1 = 32;
            r10[r1] = r28;
            r30 = r28;
          case 1012:
            r28 = r10[36];
            if (!(r28 === r30)) { block = 1026; continue; }
            r28 = r10[37];
            block = 1074; continue;
          case 1026:
            r41 = r9[6];
            r42 = r41.jsx;
            r41 = r29.Defs;
            r29 = {children: null};
            r29.children = r30;
            r29 = Reflect.apply(r42, r5, [r41, r29]);
            r1 = 36;
            r10[r1] = r30;
            r1 = 37;
            r10[r1] = r29;
            r28 = r29;
          case 1074:
            r30 = r26.ticks;
            r29 = r30.map;
            r26 = make24712(r36);
            r29 = Reflect.apply(r29, r30, [r26]);
            r26 = r10[38];
            if (!(r26 === r20)) { block = 1144; continue; }
            r26 = r10[39];
            if (!(r26 === r40)) { block = 1144; continue; }
            r26 = r10[40];
            if (!(r26 === r33)) { block = 1144; continue; }
            r26 = r10[41];
            if (!(r26 === r38)) { block = 1144; continue; }
            r26 = r10[42];
            if (!(r26 === r39)) { block = 1144; continue; }
            r30 = r10[43];
            block = 1302; continue;
          case 1144:
            r26 = r10[44];
            if (!(r26 === r20)) { block = 1195; continue; }
            r26 = r10[45];
            if (!(r26 === r40)) { block = 1195; continue; }
            r41 = r10[46];
            r26 = r33.length;
            if (!(r41 === r26)) { block = 1195; continue; }
            r26 = r10[47];
            if (!(r26 === r38)) { block = 1195; continue; }
            r26 = r10[48];
            if (!(r26 === r39)) { block = 1195; continue; }
            r41 = r10[49];
            block = 1250; continue;
          case 1195:
            r26 = make24713(r36);
            r1 = 44;
            r10[r1] = r20;
            r1 = 45;
            r10[r1] = r40;
            r42 = r33.length;
            r1 = 46;
            r10[r1] = r42;
            r1 = 47;
            r10[r1] = r38;
            r1 = 48;
            r10[r1] = r39;
            r1 = 49;
            r10[r1] = r26;
            r41 = r26;
          case 1250:
            r26 = r33.map;
            r26 = Reflect.apply(r26, r33, [r41]);
            r1 = 38;
            r10[r1] = r20;
            r1 = 39;
            r10[r1] = r40;
            r1 = 40;
            r10[r1] = r33;
            r1 = 41;
            r10[r1] = r38;
            r10[r2] = r39;
            r2 = 43;
            r10[r2] = r26;
            r30 = r26;
          case 1302:
            r26 = r10[50];
            if (!(r26 === r25)) { block = 1356; continue; }
            r26 = r10[51];
            if (!(r26 === r35)) { block = 1356; continue; }
            r26 = r10[52];
            if (!(r26 === r32)) { block = 1356; continue; }
            r26 = r10[53];
            if (!(r26 === r38)) { block = 1356; continue; }
            r26 = r10[54];
            if (!(r26 === r31)) { block = 1356; continue; }
            r26 = r10[55];
            if (!(r26 === r37)) { block = 1356; continue; }
            r26 = r10[56];
            block = 1423; continue;
          case 1356:
            r39 = r35.map;
            r36 = make24714(r36);
            r36 = Reflect.apply(r39, r35, [r36]);
            r2 = 50;
            r10[r2] = r25;
            r2 = 51;
            r10[r2] = r35;
            r2 = 52;
            r10[r2] = r32;
            r2 = 53;
            r10[r2] = r38;
            r2 = 54;
            r10[r2] = r31;
            r2 = 55;
            r10[r2] = r37;
            r2 = 56;
            r10[r2] = r36;
            r26 = r36;
          case 1423:
            r2 = 7;
            r10[r2] = r20;
            r2 = 8;
            r10[r2] = r35;
            r35 = r34.max;
            r2 = 9;
            r10[r2] = r35;
            r34 = r34.min;
            r10[r3] = r34;
            r3 = 11;
            r10[r3] = r33;
            r3 = 12;
            r10[r3] = r32;
            r3 = 13;
            r10[r3] = r31;
            r3 = 14;
            r10[r3] = r27;
            r3 = 15;
            r10[r3] = r8;
            r3 = 16;
            r10[r3] = r16;
            r3 = 17;
            r10[r3] = r24;
            r3 = 18;
            r10[r3] = r25;
            r3 = 19;
            r10[r3] = r0;
            r10[r4] = r26;
            r4 = 21;
            r10[r4] = r27;
            r4 = 22;
            r10[r4] = r6;
            r4 = 23;
            r10[r4] = r28;
            r4 = 24;
            r10[r4] = r29;
            r4 = 25;
            r10[r4] = r30;
            r17 = r26;
            r11 = r30;
            r12 = r29;
            r13 = r28;
            r14 = r6;
            r15 = r27;
            r19 = r0;
            r21 = r25;
            r22 = r24;
            r23 = r16;
            r18 = r8;
          case 1593:
            r8 = r10[57];
            if (!(r8 === r23)) { block = 1639; continue; }
            r8 = r10[58];
            if (!(r8 === r22)) { block = 1639; continue; }
            r8 = r10[59];
            if (!(r8 === r21)) { block = 1639; continue; }
            r8 = r10[60];
            if (!(r8 === r20)) { block = 1639; continue; }
            r8 = r10[61];
            if (!(r8 === r19)) { block = 1639; continue; }
            r16 = r10[62];
            block = 1760; continue;
          case 1639:
            r0 = 0;
            r6 = r22 <= r0;
            r8 = null;
            if (!r6) { block = 1715; continue; }
            r6 = r23 >= r0;
            r8 = null;
            if (!r6) { block = 1715; continue; }
            r24 = r9[6];
            r26 = r24.jsx;
            r24 = r9[4];
            r25 = r24.Line;
            r24 = {x1: 42, y1: null, x2: null, y2: null, stroke: null, strokeWidth: 1};
            r24.y1 = r21;
            r24.x2 = r19;
            r24.y2 = r21;
            r27 = r20.textMuted;
            r24.stroke = r27;
            r8 = Reflect.apply(r26, r5, [r25, r24]);
          case 1715:
            r0 = 57;
            r10[r0] = r23;
            r0 = 58;
            r10[r0] = r22;
            r0 = 59;
            r10[r0] = r21;
            r0 = 60;
            r10[r0] = r20;
            r0 = 61;
            r10[r0] = r19;
            r0 = 62;
            r10[r0] = r8;
            r16 = r8;
          case 1760:
            r8 = r10[63];
            if (!(r8 === r18)) { block = 1833; continue; }
            r8 = r10[64];
            if (!(r8 === r17)) { block = 1833; continue; }
            r8 = r10[65];
            if (!(r8 === r16)) { block = 1833; continue; }
            r8 = r10[66];
            if (!(r8 === r15)) { block = 1833; continue; }
            r8 = r10[67];
            if (!(r8 === r14)) { block = 1833; continue; }
            r8 = r10[68];
            if (!(r8 === r13)) { block = 1833; continue; }
            r8 = r10[69];
            if (!(r8 === r12)) { block = 1833; continue; }
            r8 = r10[70];
            if (!(r8 === r11)) { block = 1833; continue; }
            r8 = r10[71];
            block = 1960; continue;
          case 1833:
            r9 = r9[6];
            r19 = r9.jsxs;
            r9 = {width: null, height: null, children: null};
            r9.width = r15;
            r9.height = r14;
            r20 = [];
            r20[0] = r13;
            r20[1] = r12;
            r20[2] = r11;
            r20[3] = r17;
            r20[4] = r16;
            r9.children = r20;
            r9 = Reflect.apply(r19, r5, [r18, r9]);
            r0 = 63;
            r10[r0] = r18;
            r0 = 64;
            r10[r0] = r17;
            r0 = 65;
            r10[r0] = r16;
            r0 = 66;
            r10[r0] = r15;
            r0 = 67;
            r10[r0] = r14;
            r0 = 68;
            r10[r0] = r13;
            r0 = 69;
            r10[r0] = r12;
            r0 = 70;
            r10[r0] = r11;
            r0 = 71;
            r10[r0] = r9;
            r8 = r9;
          case 1960:
            return r8;
        }
      }
    }, env);
  }

  // F13950 · _temp6
  function make13950(env) {
    return H.capture(function _temp6(arg1) {
      return arg1.value;
    }, env);
  }

  // F13951 · _temp5
  function make13951(env) {
    return H.capture(function _temp5(arg1) {
      const get_points = arg1.points;
      const get_map = get_points.map;
      const value = env[21];
      return Reflect.apply(get_map, get_points, [value]);
    }, env);
  }

  // F13952 · _temp4
  function make13952(env) {
    return H.capture(function _temp4(arg1) {
      return arg1.value;
    }, env);
  }

  // F13953 · _temp3
  function make13953(env) {
    return H.capture(function _temp3(arg1) {
      return arg1.label;
    }, env);
  }

  // F13954 · DonutChart
  function make13954(env) {
    return H.capture(function DonutChart(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r7 = env;
      r10 = H.scope(env);
      r8 = arg1;
      r11 = r8.points;
      r9 = r8.palette;
      r10[0] = r9;
      r17 = r8.width;
      r6 = void 0;
      r10[1] = r6;
      r10[2] = r6;
      r10[3] = r6;
      r10[4] = r6;
      r10[5] = r6;
      r10[6] = r6;
      r10[7] = r6;
      r20 = r7[0];
      r18 = r7[1];
      r8 = r18[12];
      r8 = Reflect.apply(r20, r6, [r8]);
      r8 = r8.useT;
      r15 = Reflect.apply(r8, r6, []);
      r8 = r18[8];
      r8 = Reflect.apply(r20, r6, [r8]);
      r8 = r8.useTheme;
      r8 = Reflect.apply(r8, r6, []);
      r14 = r8.colors;
      r9 = r11.filter;
      r8 = make24715(r7);
      r9 = Reflect.apply(r9, r11, [r8]);
      r8 = r9.slice;
      r0 = 16;
      r4 = 0;
      r11 = Reflect.apply(r8, r9, [r4, r0]);
      r9 = r11.reduce;
      r8 = make24716(r6);
      r19 = Reflect.apply(r9, r11, [r8, r4]);
      r10[1] = r19;
      r9 = globalThis;
      r13 = H.globalValue("Math");
      r12 = r13.min;
      r16 = H.globalValue("Math");
      r8 = r16.max;
      r0 = 40;
      r3 = r17 - r0;
      r0 = 120;
      r8 = Reflect.apply(r8, r16, [r0, r3]);
      r0 = 176;
      r8 = Reflect.apply(r12, r13, [r0, r8]);
      r0 = 20;
      r10[2] = r0;
      r0 = r8 - r0;
      r2 = 2;
      r5 = r0 / r2;
      r10[3] = r5;
      r0 = r17 / r2;
      r10[4] = r0;
      r1 = r8 / r2;
      r3 = 4;
      r3 = r1 + r3;
      r10[5] = r3;
      r9 = H.globalValue("Math");
      r9 = r9.PI;
      r1 = r2 * r9;
      r1 = r1 * r5;
      r10[6] = r1;
      r1 = 8;
      r13 = r8 + r1;
      r8 = r11.length;
      if (!(r8 === r4)) {
        if (!(r19 <= r4)) {
          r10[7] = r4;
          r9 = r11.map;
          r8 = make24717(r10);
          r16 = Reflect.apply(r9, r11, [r8]);
          r12 = r7[6];
          r9 = r12.jsxs;
          r11 = r7[4];
          r8 = r11.default;
          r7 = {width: null, height: null, children: null};
          r7.width = r17;
          r7.height = r13;
          r13 = r16.map;
          r10 = make24718(r10);
          r13 = Reflect.apply(r13, r16, [r10]);
          r10 = [];
          r10[0] = r13;
          r17 = r12.jsx;
          r16 = r11.Text;
          r13 = {x: null, y: null, fill: null, fontSize: 20, fontWeight: "600", textAnchor: "middle", children: null};
          r13.x = r0;
          r2 = r3 - r2;
          r13.y = r2;
          r21 = r14.text;
          r13.fill = r21;
          r18 = r18[10];
          r18 = Reflect.apply(r20, r6, [r18]);
          r18 = r18.formatCompact;
          r18 = Reflect.apply(r18, r6, [r19]);
          r13.children = r18;
          r13 = Reflect.apply(r17, r6, [r16, r13]);
          r10[1] = r13;
          r13 = r12.jsx;
          r12 = r11.Text;
          r11 = {x: null, y: null, fill: null, fontSize: 10, textAnchor: "middle", children: null};
          r11.x = r0;
          r0 = 15;
          r0 = r3 + r0;
          r11.y = r0;
          r14 = r14.textMuted;
          r11.fill = r14;
          r14 = "genui.chartTotal";
          r14 = Reflect.apply(r15, r6, [r14]);
          r11.children = r14;
          r11 = Reflect.apply(r13, r6, [r12, r11]);
          r10[2] = r11;
          r7.children = r10;
          r7 = Reflect.apply(r9, r6, [r8, r7]);
          return r7;
        }
      }
      r6 = null;
      return r6;
    }, env);
  }

  // F13955 · GenuiChartInner
  function make13955(env) {
    return H.capture(function GenuiChartInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r13 = H.scope(env);
            r24 = r14[0];
            r6 = r14[1];
            r7 = r6[7];
            r2 = void 0;
            r7 = Reflect.apply(r24, r2, [r7]);
            r7 = r7.c;
            r0 = 67;
            r8 = Reflect.apply(r7, r2, [r0]);
            r7 = arg1;
            r9 = r7.node;
            r7 = r6[12];
            r7 = Reflect.apply(r24, r2, [r7]);
            r7 = r7.useT;
            r10 = Reflect.apply(r7, r2, []);
            r13[0] = r10;
            r7 = r6[8];
            r7 = Reflect.apply(r24, r2, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r2, []);
            r7 = r7.colors;
            r11 = r6[13];
            r11 = Reflect.apply(r24, r2, [r11]);
            r11 = r11.useGenuiComputedValues;
            r16 = Reflect.apply(r11, r2, []);
            r11 = r14[13];
            r20 = Reflect.apply(r11, r2, []);
            r13[1] = r20;
            r11 = r6[14];
            r11 = Reflect.apply(r24, r2, [r11]);
            r11 = r11.useWindowSize;
            r11 = Reflect.apply(r11, r2, []);
            r15 = r11.width;
            r11 = r8[0];
            if (!(r11 === r15)) { block = 160; continue; }
            r12 = r8[1];
            block = 196; continue;
          case 160:
            r11 = r6[15];
            r11 = Reflect.apply(r24, r2, [r11]);
            r11 = r11.windowFallbackWidth;
            r11 = Reflect.apply(r11, r2, [r15]);
            r0 = 0;
            r8[r0] = r15;
            r0 = 1;
            r8[r0] = r11;
            r12 = r11;
          case 196:
            r11 = r6[15];
            r11 = Reflect.apply(r24, r2, [r11]);
            r11 = r11.useAdaptiveWidth;
            r11 = Reflect.apply(r11, r2, [r12]);
            r17 = r11;
            r12 = H.begin(r17);
            r11 = r17;
            step = H.next(r12); if (step) { r11 = step.value; } else { r12 = r11 = void 0; };
            r15 = r12;
            r3 = r15 === r2;
            r15 = void 0;
            if (r3) { block = 244; continue; }
            r15 = r11;
          case 244:
            r11 = void 0;
            if (r3) { block = 274; continue; }
            step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
            r18 = r12;
            r4 = r18 === r2;
            r11 = void 0;
            r3 = r4;
            if (r4) { block = 274; continue; }
            r11 = r17;
            r3 = r4;
          case 274:
            if (r3) { block = 280; continue; }
            H.close(r12, false);
          case 280:
            r17 = r8[2];
            r12 = r9.props;
            r12 = r12.title;
            if (!(r17 === r12)) { block = 304; continue; }
            r12 = r8[3];
            block = 388; continue;
          case 304:
            r17 = r6[16];
            r17 = Reflect.apply(r24, r2, [r17]);
            r18 = r17.asString;
            r17 = r9.props;
            r17 = r17.title;
            r19 = Reflect.apply(r18, r2, [r17]);
            r3 = null;
            r4 = r19 == r3;
            r17 = void 0;
            if (r4) { block = 353; continue; }
            r18 = r19.trim;
            r17 = Reflect.apply(r18, r19, []);
          case 353:
            if (!(r17 == r3)) { block = 361; continue; }
            r17 = "";
          case 361:
            r18 = r9.props;
            r18 = r18.title;
            r0 = 2;
            r8[r0] = r18;
            r0 = 3;
            r8[r0] = r17;
            r12 = r17;
          case 388:
            r18 = r8[4];
            r17 = r9.props;
            r17 = r17.kind;
            if (!(r18 === r17)) { block = 412; continue; }
            r17 = r8[5];
            block = 497; continue;
          case 412:
            r18 = r6[16];
            r18 = Reflect.apply(r24, r2, [r18]);
            r19 = r18.asString;
            r18 = r9.props;
            r18 = r18.kind;
            r21 = Reflect.apply(r19, r2, [r18]);
            r3 = null;
            r3 = r21 == r3;
            r18 = void 0;
            if (r3) { block = 470; continue; }
            r19 = r21.trim;
            r21 = Reflect.apply(r19, r21, []);
            r19 = r21.toLowerCase;
            r18 = Reflect.apply(r19, r21, []);
          case 470:
            r19 = r9.props;
            r19 = r19.kind;
            r0 = 4;
            r8[r0] = r19;
            r0 = 5;
            r8[r0] = r18;
            r17 = r18;
          case 497:
            r25 = "line";
            if (r17 === r25) { block = 519; continue; }
            r18 = "bars";
            r19 = "donut";
            if (!(r17 === r19)) { block = 522; continue; }
          case 519:
            r18 = r17;
          case 522:
            r19 = r8[6];
            r17 = r9.props;
            r17 = r17.horizontal;
            if (!(r19 === r17)) { block = 547; continue; }
            r19 = r8[7];
            block = 614; continue;
          case 547:
            r17 = r6[16];
            r17 = Reflect.apply(r24, r2, [r17]);
            r21 = r17.asBool;
            r17 = r9.props;
            r17 = r17.horizontal;
            r17 = Reflect.apply(r21, r2, [r17]);
            r3 = null;
            if (!(r17 == r3)) { block = 586; continue; }
            r17 = false;
          case 586:
            r21 = r9.props;
            r21 = r21.horizontal;
            r0 = 6;
            r8[r0] = r21;
            r0 = 7;
            r8[r0] = r17;
            r19 = r17;
          case 614:
            r21 = r8[8];
            r17 = r9.props;
            r17 = r17.stacked;
            if (!(r21 === r17)) { block = 639; continue; }
            r17 = r8[9];
            block = 706; continue;
          case 639:
            r21 = r6[16];
            r21 = Reflect.apply(r24, r2, [r21]);
            r22 = r21.asBool;
            r21 = r9.props;
            r21 = r21.stacked;
            r21 = Reflect.apply(r22, r2, [r21]);
            r3 = null;
            if (!(r21 == r3)) { block = 678; continue; }
            r21 = false;
          case 678:
            r22 = r9.props;
            r22 = r22.stacked;
            r0 = 8;
            r8[r0] = r22;
            r0 = 9;
            r8[r0] = r21;
            r17 = r21;
          case 706:
            r22 = r8[10];
            r21 = r9.props;
            r21 = r21.palette;
            if (!(r22 === r21)) { block = 731; continue; }
            r22 = r8[11];
            block = 818; continue;
          case 731:
            r21 = r6[16];
            r21 = Reflect.apply(r24, r2, [r21]);
            r23 = r21.asArray;
            r21 = r9.props;
            r21 = r21.palette;
            r26 = Reflect.apply(r23, r2, [r21]);
            r23 = r26.map;
            r21 = r14[27];
            r26 = Reflect.apply(r23, r26, [r21]);
            r23 = r26.filter;
            r21 = r14[26];
            r21 = Reflect.apply(r23, r26, [r21]);
            r23 = r9.props;
            r23 = r23.palette;
            r0 = 10;
            r8[r0] = r23;
            r0 = 11;
            r8[r0] = r21;
            r22 = r21;
          case 818:
            r13[2] = r22;
            r21 = r8[12];
            if (!(r21 === r16)) { block = 849; continue; }
            r23 = r8[13];
            r21 = r9.props;
            if (!(r23 === r21)) { block = 849; continue; }
            r21 = r8[14];
            block = 918; continue;
          case 849:
            r23 = r9.props;
            r6 = r6[9];
            r6 = Reflect.apply(r24, r2, [r6]);
            r6 = r6.readChartDatasets;
            r33 = r14[8];
            r32 = r14[7];
            r36 = void 0;
            r35 = r23;
            r34 = r16;
            r6 = Reflect.apply(r6, r36, [r35, r34, r33, r32]);
            r0 = 12;
            r8[r0] = r16;
            r9 = r9.props;
            r0 = 13;
            r8[r0] = r9;
            r0 = 14;
            r8[r0] = r6;
            r21 = r6;
          case 918:
            r6 = "donut";
            r3 = r18 === r6;
            if (r3) { block = 1184; continue; }
            r6 = r21.length;
            r0 = 1;
            if (!(r6 <= r0)) { block = 1024; continue; }
            r9 = r21[0];
            r4 = null;
            r4 = r9 == r4;
            r6 = void 0;
            if (r4) { block = 966; continue; }
            r6 = r9.label;
          case 966:
            if (r6) { block = 1024; continue; }
            r9 = r8[23];
            r6 = globalThis;
            r23 = H.globalValue("Symbol");
            r16 = r23.for;
            r6 = "react.memo_cache_sentinel";
            r6 = Reflect.apply(r16, r23, [r6]);
            if (r9 === r6) { block = 1005; continue; }
            r9 = r8[23];
            block = 1019; continue;
          case 1005:
            r6 = [];
            r0 = 23;
            r8[r0] = r6;
            r9 = r6;
          case 1019:
            block = 1443; continue;
          case 1024:
            r6 = r8[24];
            if (!(r6 === r22)) { block = 1062; continue; }
            r6 = r8[25];
            if (!(r6 === r21)) { block = 1062; continue; }
            r6 = r8[26];
            if (!(r6 === r20)) { block = 1062; continue; }
            r6 = r8[27];
            if (!(r6 === r10)) { block = 1062; continue; }
            r6 = r8[28];
            block = 1176; continue;
          case 1062:
            r16 = r8[29];
            if (!(r16 === r22)) { block = 1092; continue; }
            r16 = r8[30];
            if (!(r16 === r20)) { block = 1092; continue; }
            r16 = r8[31];
            if (!(r16 === r10)) { block = 1092; continue; }
            r23 = r8[32];
            block = 1128; continue;
          case 1092:
            r16 = make24720(r13);
            r0 = 29;
            r8[r0] = r22;
            r0 = 30;
            r8[r0] = r20;
            r0 = 31;
            r8[r0] = r10;
            r0 = 32;
            r8[r0] = r16;
            r23 = r16;
          case 1128:
            r16 = r21.map;
            r16 = Reflect.apply(r16, r21, [r23]);
            r0 = 24;
            r8[r0] = r22;
            r0 = 25;
            r8[r0] = r21;
            r0 = 26;
            r8[r0] = r20;
            r0 = 27;
            r8[r0] = r10;
            r0 = 28;
            r8[r0] = r16;
            r6 = r16;
          case 1176:
            r9 = r6;
            block = 1443; continue;
          case 1184:
            r6 = r8[15];
            if (!(r6 === r22)) { block = 1238; continue; }
            r16 = r8[16];
            r23 = r21[0];
            r4 = null;
            r4 = r23 == r4;
            r6 = void 0;
            if (r4) { block = 1217; continue; }
            r6 = r23.points;
          case 1217:
            if (!(r16 === r6)) { block = 1238; continue; }
            r6 = r8[17];
            if (!(r6 === r20)) { block = 1238; continue; }
            r6 = r8[18];
            block = 1440; continue;
          case 1238:
            r16 = r21[0];
            r4 = null;
            r5 = r16 == r4;
            r24 = void 0;
            if (r5) { block = 1259; continue; }
            r24 = r16.points;
          case 1259:
            if (!(r24 == r4)) { block = 1267; continue; }
            r24 = [];
          case 1267:
            r23 = r24.filter;
            r16 = r14[25];
            r23 = Reflect.apply(r23, r24, [r16]);
            r16 = r23.slice;
            r0 = 16;
            r1 = 0;
            r23 = Reflect.apply(r16, r23, [r1, r0]);
            r24 = r23.reduce;
            r16 = r14[24];
            r24 = Reflect.apply(r24, r23, [r16, r1]);
            r13[3] = r24;
            r16 = r8[19];
            if (!(r16 === r22)) { block = 1347; continue; }
            r16 = r8[20];
            if (!(r16 === r20)) { block = 1347; continue; }
            r16 = r8[21];
            if (!(r16 === r24)) { block = 1347; continue; }
            r16 = r8[22];
            block = 1383; continue;
          case 1347:
            r13 = make24719(r13);
            r1 = 19;
            r8[r1] = r22;
            r1 = 20;
            r8[r1] = r20;
            r1 = 21;
            r8[r1] = r24;
            r1 = 22;
            r8[r1] = r13;
            r16 = r13;
          case 1383:
            r13 = r23.map;
            r13 = Reflect.apply(r13, r23, [r16]);
            r1 = 15;
            r8[r1] = r22;
            r23 = r21[0];
            r4 = r23 == r4;
            r16 = void 0;
            if (r4) { block = 1419; continue; }
            r16 = r23.points;
          case 1419:
            r8[r0] = r16;
            r0 = 17;
            r8[r0] = r20;
            r0 = 18;
            r8[r0] = r13;
            r6 = r13;
          case 1440:
            r9 = r6;
          case 1443:
            r6 = r21.length;
            r0 = 0;
            if (r6 === r0) { block = 2230; continue; }
            r13 = r8[47];
            r6 = r7.text;
            if (!(r13 === r6)) { block = 1484; continue; }
            r6 = r8[48];
            if (!(r6 === r12)) { block = 1484; continue; }
            r13 = r8[49];
            block = 1592; continue;
          case 1484:
            r6 = null;
            if (!r12) { block = 1563; continue; }
            r16 = r14[6];
            r24 = r16.jsx;
            r16 = r14[5];
            r23 = r16.default;
            r16 = {style: null, children: null};
            r26 = r14[45];
            r27 = r26.title;
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r28 = r7.text;
            r27.color = r28;
            r26[1] = r27;
            r16.style = r26;
            r16.children = r12;
            r6 = Reflect.apply(r24, r2, [r23, r16]);
          case 1563:
            r16 = r7.text;
            r1 = 47;
            r8[r1] = r16;
            r1 = 48;
            r8[r1] = r12;
            r1 = 49;
            r8[r1] = r6;
            r13 = r6;
          case 1592:
            r6 = r8[50];
            if (!(r6 === r22)) { block = 1657; continue; }
            r6 = r8[51];
            if (!(r6 === r21)) { block = 1657; continue; }
            r6 = r8[52];
            if (!(r6 === r20)) { block = 1657; continue; }
            r6 = r8[53];
            if (!(r6 === r19)) { block = 1657; continue; }
            r6 = r8[54];
            if (!(r6 === r18)) { block = 1657; continue; }
            r6 = r8[55];
            if (!(r6 === r17)) { block = 1657; continue; }
            r6 = r8[56];
            if (!(r6 === r15)) { block = 1657; continue; }
            r16 = r8[57];
            block = 1949; continue;
          case 1657:
            r26 = r14[6];
            r24 = r26.jsx;
            r6 = r14[3];
            r23 = r6.View;
            r6 = {style: null, children: null};
            r27 = r14[45];
            r27 = r27.canvas;
            r6.style = r27;
            if (r3) { block = 1818; continue; }
            if (r18 === r25) { block = 1764; continue; }
            r28 = r26.jsx;
            r27 = r14[15];
            r25 = {datasets: null, palette: null, horizontal: null, stacked: null, width: null};
            r25.datasets = r21;
            r30 = r22.length;
            r29 = r20;
            if (!(r30 > r0)) { block = 1740; continue; }
            r29 = r22;
          case 1740:
            r25.palette = r29;
            r25.horizontal = r19;
            r25.stacked = r17;
            r25.width = r15;
            r25 = Reflect.apply(r28, r2, [r27, r25]);
            block = 1816; continue;
          case 1764:
            r29 = r26.jsx;
            r28 = r14[18];
            r27 = {datasets: null, palette: null, width: null};
            r27.datasets = r21;
            r31 = r22.length;
            r30 = r20;
            if (!(r31 > r0)) { block = 1802; continue; }
            r30 = r22;
          case 1802:
            r27.palette = r30;
            r27.width = r15;
            r25 = Reflect.apply(r29, r2, [r28, r27]);
          case 1816:
            block = 1880; continue;
          case 1818:
            r28 = r26.jsx;
            r27 = r14[23];
            r26 = {points: null, palette: null, width: null};
            r29 = r21[0];
            r29 = r29.points;
            r26.points = r29;
            r30 = r22.length;
            r29 = r20;
            if (!(r30 > r0)) { block = 1866; continue; }
            r29 = r22;
          case 1866:
            r26.palette = r29;
            r26.width = r15;
            r25 = Reflect.apply(r28, r2, [r27, r26]);
          case 1880:
            r6.children = r25;
            r6 = Reflect.apply(r24, r2, [r23, r6]);
            r0 = 50;
            r8[r0] = r22;
            r0 = 51;
            r8[r0] = r21;
            r0 = 52;
            r8[r0] = r20;
            r0 = 53;
            r8[r0] = r19;
            r0 = 54;
            r8[r0] = r18;
            r0 = 55;
            r8[r0] = r17;
            r0 = 56;
            r8[r0] = r15;
            r0 = 57;
            r8[r0] = r6;
            r16 = r6;
          case 1949:
            r15 = r8[58];
            r6 = r7.text;
            if (!(r15 === r6)) { block = 1989; continue; }
            r15 = r8[59];
            r6 = r7.textSecondary;
            if (!(r15 === r6)) { block = 1989; continue; }
            r6 = r8[60];
            if (!(r6 === r9)) { block = 1989; continue; }
            r15 = r8[61];
            block = 2081; continue;
          case 1989:
            r6 = r14[6];
            r18 = r6.jsx;
            r17 = r14[14];
            r6 = {items: null, textColor: null, secondaryColor: null};
            r6.items = r9;
            r19 = r7.text;
            r6.textColor = r19;
            r19 = r7.textSecondary;
            r6.secondaryColor = r19;
            r6 = Reflect.apply(r18, r2, [r17, r6]);
            r17 = r7.text;
            r0 = 58;
            r8[r0] = r17;
            r17 = r7.textSecondary;
            r0 = 59;
            r8[r0] = r17;
            r0 = 60;
            r8[r0] = r9;
            r0 = 61;
            r8[r0] = r6;
            r15 = r6;
          case 2081:
            r6 = r8[62];
            if (!(r6 === r11)) { block = 2119; continue; }
            r6 = r8[63];
            if (!(r6 === r16)) { block = 2119; continue; }
            r6 = r8[64];
            if (!(r6 === r15)) { block = 2119; continue; }
            r6 = r8[65];
            if (!(r6 === r13)) { block = 2119; continue; }
            r6 = r8[66];
            block = 2228; continue;
          case 2119:
            r9 = r14[6];
            r18 = r9.jsxs;
            r9 = r14[3];
            r17 = r9.View;
            r9 = {style: null, onLayout: null, children: null};
            r19 = r14[45];
            r19 = r19.card;
            r9.style = r19;
            r9.onLayout = r11;
            r19 = [];
            r19[0] = r13;
            r19[1] = r16;
            r19[2] = r15;
            r9.children = r19;
            r9 = Reflect.apply(r18, r2, [r17, r9]);
            r0 = 62;
            r8[r0] = r11;
            r0 = 63;
            r8[r0] = r16;
            r0 = 64;
            r8[r0] = r15;
            r0 = 65;
            r8[r0] = r13;
            r0 = 66;
            r8[r0] = r9;
            r6 = r9;
          case 2228:
            return r6;
          case 2230:
            r9 = r8[33];
            r6 = r7.text;
            if (!(r9 === r6)) { block = 2257; continue; }
            r6 = r8[34];
            if (!(r6 === r12)) { block = 2257; continue; }
            r9 = r8[35];
            block = 2365; continue;
          case 2257:
            r6 = null;
            if (!r12) { block = 2336; continue; }
            r13 = r14[6];
            r16 = r13.jsx;
            r13 = r14[5];
            r15 = r13.default;
            r13 = {style: null, children: null};
            r17 = r14[45];
            r18 = r17.title;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r19 = r7.text;
            r18.color = r19;
            r17[1] = r18;
            r13.style = r17;
            r13.children = r12;
            r6 = Reflect.apply(r16, r2, [r15, r13]);
          case 2336:
            r13 = r7.text;
            r0 = 33;
            r8[r0] = r13;
            r0 = 34;
            r8[r0] = r12;
            r0 = 35;
            r8[r0] = r6;
            r9 = r6;
          case 2365:
            r12 = r8[36];
            r6 = r7.textMuted;
            if (!(r12 === r6)) { block = 2384; continue; }
            r12 = r8[37];
            block = 2443; continue;
          case 2384:
            r6 = r14[45];
            r13 = r6.empty;
            r6 = [];
            r6[0] = r13;
            r13 = {color: null};
            r15 = r7.textMuted;
            r13.color = r15;
            r6[1] = r13;
            r7 = r7.textMuted;
            r0 = 36;
            r8[r0] = r7;
            r0 = 37;
            r8[r0] = r6;
            r12 = r6;
          case 2443:
            r6 = r8[38];
            if (!(r6 === r10)) { block = 2457; continue; }
            r7 = r8[39];
            block = 2483; continue;
          case 2457:
            r6 = "genui.chartEmpty";
            r6 = Reflect.apply(r10, r2, [r6]);
            r0 = 38;
            r8[r0] = r10;
            r0 = 39;
            r8[r0] = r6;
            r7 = r6;
          case 2483:
            r6 = r8[40];
            if (!(r6 === r12)) { block = 2505; continue; }
            r6 = r8[41];
            if (!(r6 === r7)) { block = 2505; continue; }
            r10 = r8[42];
            block = 2567; continue;
          case 2505:
            r6 = r14[6];
            r15 = r6.jsx;
            r6 = r14[5];
            r13 = r6.default;
            r6 = {style: null, children: null};
            r6.style = r12;
            r6.children = r7;
            r6 = Reflect.apply(r15, r2, [r13, r6]);
            r0 = 40;
            r8[r0] = r12;
            r0 = 41;
            r8[r0] = r7;
            r0 = 42;
            r8[r0] = r6;
            r10 = r6;
          case 2567:
            r6 = r8[43];
            if (!(r6 === r11)) { block = 2597; continue; }
            r6 = r8[44];
            if (!(r6 === r10)) { block = 2597; continue; }
            r6 = r8[45];
            if (!(r6 === r9)) { block = 2597; continue; }
            r6 = r8[46];
            block = 2695; continue;
          case 2597:
            r7 = r14[6];
            r13 = r7.jsxs;
            r7 = r14[3];
            r12 = r7.View;
            r7 = {style: null, onLayout: null, children: null};
            r14 = r14[45];
            r14 = r14.card;
            r7.style = r14;
            r7.onLayout = r11;
            r14 = [];
            r14[0] = r9;
            r14[1] = r10;
            r7.children = r14;
            r7 = Reflect.apply(r13, r2, [r12, r7]);
            r0 = 43;
            r8[r0] = r11;
            r0 = 44;
            r8[r0] = r10;
            r0 = 45;
            r8[r0] = r9;
            r0 = 46;
            r8[r0] = r7;
            r6 = r7;
          case 2695:
            return r6;
        }
      }
    }, env);
  }

  // F13956 · _temp0
  function make13956(env) {
    return H.capture(function _temp0(arg1, arg2) {
      const get_value = arg2.value;
      return arg1 + get_value;
    }, env);
  }

  // F13957 · _temp9
  function make13957(env) {
    return H.capture(function _temp9(arg1) {
      const get_value = arg1.value;
      return get_value > 0;
    }, env);
  }

  // F13958 · _temp8
  function make13958(env) {
    return H.capture(function _temp8(arg1) {
      const global_Boolean = H.globalValue("Boolean");
      return global_Boolean(arg1);
    }, env);
  }

  // F13959 · _temp7
  function make13959(env) {
    return H.capture(function _temp7(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_asString = value4.asString;
      return get_asString(arg1);
    }, env);
  }

  // F13960 · GenuiChart
  function make13960(env) {
    return H.capture(function GenuiChart(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[7];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r5 = r2.node;
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r6 = r3[6];
        r7 = r6.jsx;
        r6 = r3[28];
        r3 = {node: null};
        r3.node = r5;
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

  // F13961 · parsePlotSeries
  function make13961(env) {
    return H.capture(function parsePlotSeries(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r30 = env;
              r17 = void 0;
              r29 = void 0;
              r28 = void 0;
              r27 = void 0;
              r26 = void 0;
              r25 = void 0;
              r24 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r0 = [];
              r2 = r30[0];
              r32 = r2;
              r1 = r30[1];
              r31 = r1;
              r1 = r1[16];
              r1 = Reflect.apply(r2, r17, [r1]);
              r2 = r1.asArray;
              r1 = arg1;
              r1 = r1.props;
              r1 = r1.series;
              r1 = Reflect.apply(r2, r17, [r1]);
              r16 = r1;
              r2 = H.begin(r16);
              r15 = "line";
              r14 = "scatter";
              r13 = "area";
              r12 = "";
              r11 = null;
              r9 = 6000;
              r8 = 200;
              r7 = 1400;
              r6 = globalThis;
              r5 = 0.2;
              r4 = 0.5;
              r3 = 1;
            case 147:
              handler = -1;
              r33 = r16;
              step = H.next(r2); if (step) { r33 = step.value; } else { r2 = r33 = void 0; };
              r34 = r2;
              if (r34 === r17) { block = 1247; continue; }
              handler = 1240;
              r29 = r33;
              r34 = r0.length;
              r33 = r30[8];
              if (r34 >= r33) { block = 1232; continue; }
              r33 = r29;
              if (!(typeof r33 === "object")) { block = 1227; continue; }
              r33 = r29;
              if (r33 === r11) { block = 1227; continue; }
              r33 = r29;
              r28 = r33;
              r35 = r30[0];
              r32 = r35;
              r34 = r30[1];
              r31 = r34;
              r34 = r34[16];
              r34 = Reflect.apply(r35, r17, [r34]);
              r34 = r34.asString;
              r33 = r33.expr;
              r35 = Reflect.apply(r34, r17, [r33]);
              r34 = r35 == r11;
              r33 = void 0;
              if (r34) { block = 267; continue; }
              r34 = r35.trim;
              r33 = Reflect.apply(r34, r35, []);
            case 267:
              handler = 1240;
              r27 = r33;
              if (r33) { block = 275; continue; }
              block = 147; continue;
            case 275:
              handler = 1240;
              r26 = [];
              r34 = r32;
              r33 = r31;
              r33 = r33[16];
              r33 = Reflect.apply(r34, r17, [r33]);
              r34 = r33.asArray;
              r33 = r28;
              r33 = r33.params;
              r35 = Reflect.apply(r34, r17, [r33]);
              r33 = r35;
              r34 = H.begin(r33);
            case 320:
              handler = 1240;
              r35 = r33;
              step = H.next(r34); if (step) { r35 = step.value; } else { r34 = r35 = void 0; };
              r36 = r34;
              if (r36 === r17) { block = 994; continue; }
              handler = 987;
              r25 = r35;
              r35 = r26;
              r36 = r35.length;
              r35 = r30[9];
              if (r36 >= r35) { block = 979; continue; }
              r35 = r25;
              if (!(typeof r35 === "object")) { block = 974; continue; }
              r35 = r25;
              if (r35 === r11) { block = 974; continue; }
              r35 = r25;
              r24 = r35;
              r37 = r30[0];
              r32 = r37;
              r36 = r30[1];
              r31 = r36;
              r36 = r36[16];
              r36 = Reflect.apply(r37, r17, [r36]);
              r36 = r36.asString;
              r35 = r35.name;
              r37 = Reflect.apply(r36, r17, [r35]);
              r36 = r37 == r11;
              r35 = void 0;
              if (r36) { block = 442; continue; }
              r36 = r37.trim;
              r35 = Reflect.apply(r36, r37, []);
            case 442:
              handler = 987;
              r23 = r35;
              if (r35) { block = 450; continue; }
              block = 320; continue;
            case 450:
              handler = 987;
              r36 = r32;
              r35 = r31;
              r35 = r35[16];
              r35 = Reflect.apply(r36, r17, [r35]);
              r36 = r35.asNumber;
              r35 = r24;
              r35 = r35.value;
              r35 = Reflect.apply(r36, r17, [r35]);
              if (!(r35 == r11)) { block = 490; continue; }
              r35 = 0;
            case 490:
              handler = 987;
              r22 = r35;
              r37 = r32;
              r36 = r31;
              r35 = r36[16];
              r35 = Reflect.apply(r37, r17, [r35]);
              r39 = r35.asNumber;
              r35 = r24;
              r38 = r35.animateTo;
              r21 = Reflect.apply(r39, r17, [r38]);
              r36 = r36[16];
              r36 = Reflect.apply(r37, r17, [r36]);
              r36 = r36.asNumber;
              r35 = r35.min;
              r35 = Reflect.apply(r36, r17, [r35]);
              if (!(r35 == r11)) { block = 591; continue; }
              r39 = H.globalValue("Math");
              r38 = r39.min;
              r37 = r22;
              r36 = r21;
              if (!(r36 == r11)) { block = 581; continue; }
              r36 = r22;
            case 581:
              handler = 987;
              r36 = Reflect.apply(r38, r39, [r37, r36]);
              r35 = r36 - r3;
            case 591:
              handler = 987;
              r20 = r35;
              r36 = r32;
              r35 = r31;
              r35 = r35[16];
              r35 = Reflect.apply(r36, r17, [r35]);
              r36 = r35.asNumber;
              r35 = r24;
              r35 = r35.max;
              r36 = Reflect.apply(r36, r17, [r35]);
              if (!(r36 == r11)) { block = 666; continue; }
              r39 = H.globalValue("Math");
              r38 = r39.max;
              r37 = r22;
              r35 = r21;
              if (!(r35 == r11)) { block = 656; continue; }
              r35 = r22;
            case 656:
              handler = 987;
              r35 = Reflect.apply(r38, r39, [r37, r35]);
              r36 = r35 + r3;
            case 666:
              handler = 987;
              r19 = r36;
              r35 = r20;
              if (!(r36 <= r35)) { block = 727; continue; }
              r38 = H.globalValue("Math");
              r37 = r38.max;
              r39 = H.globalValue("Math");
              r36 = r39.abs;
              r35 = r20;
              r36 = Reflect.apply(r36, r39, [r35]);
              r36 = r36 * r5;
              r36 = Reflect.apply(r37, r38, [r4, r36]);
              r20 = r35 - r36;
              r35 = r19;
              r19 = r35 + r36;
            case 727:
              handler = 987;
              r37 = r26;
              r36 = r37.push;
              r35 = {name: null, initial: null, min: null, max: null, animateTo: null, durationMs: null, loop: null};
              r38 = r23;
              r35.name = r38;
              r39 = r32;
              r38 = r31;
              r38 = r38[10];
              r38 = Reflect.apply(r39, r17, [r38]);
              r41 = r38.clamp;
              r40 = r22;
              r39 = r20;
              r38 = r19;
              r40 = Reflect.apply(r41, r17, [r40, r39, r38]);
              r35.initial = r40;
              r35.min = r39;
              r35.max = r38;
              r39 = r21;
              r38 = void 0;
              if (r39 === r17) { block = 847; continue; }
              r40 = r32;
              r39 = r31;
              r39 = r39[10];
              r39 = Reflect.apply(r40, r17, [r39]);
              r42 = r39.clamp;
              r41 = r21;
              r40 = r20;
              r39 = r19;
              r38 = Reflect.apply(r42, r17, [r41, r40, r39]);
            case 847:
              handler = 987;
              r35.animateTo = r38;
              r40 = r32;
              r38 = r31;
              r39 = r38[10];
              r39 = Reflect.apply(r40, r17, [r39]);
              r39 = r39.clamp;
              r38 = r38[16];
              r38 = Reflect.apply(r40, r17, [r38]);
              r40 = r38.asNumber;
              r38 = r24;
              r38 = r38.durationMs;
              r38 = Reflect.apply(r40, r17, [r38]);
              if (!(r38 == r11)) { block = 908; continue; }
              r38 = r7;
            case 908:
              handler = 987;
              r38 = Reflect.apply(r39, r17, [r38, r8, r9]);
              r35.durationMs = r38;
              r39 = r32;
              r38 = r31;
              r38 = r38[16];
              r38 = Reflect.apply(r39, r17, [r38]);
              r39 = r38.asBool;
              r38 = r24;
              r38 = r38.loop;
              r38 = Reflect.apply(r39, r17, [r38]);
              if (!(r38 == r11)) { block = 960; continue; }
              r38 = false;
            case 960:
              handler = 987;
              r35.loop = r38;
              r35 = Reflect.apply(r36, r37, [r35]);
              block = 320; continue;
            case 974:
              handler = 987;
              block = 320; continue;
            case 979:
              handler = 1240;
              r33 = r34;
              H.close(r33, false);
              block = 994; continue;
            case 987:
              handler = 1240;
              r33 = caught;
              H.close(r34, true);
              throw r33;
            case 994:
              handler = 1240;
              r34 = r30[0];
              r32 = r34;
              r33 = r30[1];
              r31 = r33;
              r33 = r33[16];
              r33 = Reflect.apply(r34, r17, [r33]);
              r34 = r33.asString;
              r33 = r28;
              r33 = r33.kind;
              r35 = Reflect.apply(r34, r17, [r33]);
              r34 = r35 == r11;
              r33 = void 0;
              if (r34) { block = 1062; continue; }
              r34 = r35.trim;
              r35 = Reflect.apply(r34, r35, []);
              r34 = r35.toLowerCase;
              r33 = Reflect.apply(r34, r35, []);
            case 1062:
              handler = 1240;
              r18 = r33;
              r34 = r0.push;
              r33 = {expr: null, label: null, color: null, kind: null, params: null};
              r35 = r27;
              r33.expr = r35;
              r36 = r32;
              r35 = r31;
              r35 = r35[16];
              r35 = Reflect.apply(r36, r17, [r35]);
              r36 = r35.asString;
              r35 = r28;
              r35 = r35.label;
              r37 = Reflect.apply(r36, r17, [r35]);
              r36 = r37 == r11;
              r35 = void 0;
              if (r36) { block = 1138; continue; }
              r36 = r37.trim;
              r35 = Reflect.apply(r36, r37, []);
            case 1138:
              handler = 1240;
              if (!(r35 == r11)) { block = 1145; continue; }
              r35 = r12;
            case 1145:
              handler = 1240;
              r33.label = r35;
              r36 = r32;
              r35 = r31;
              r35 = r35[16];
              r35 = Reflect.apply(r36, r17, [r35]);
              r36 = r35.asString;
              r35 = r28;
              r35 = r35.color;
              r35 = Reflect.apply(r36, r17, [r35]);
              r33.color = r35;
              r35 = r18;
              if (r35 === r13) { block = 1203; continue; }
              r36 = r18;
              r35 = r15;
              if (!(r36 === r14)) { block = 1206; continue; }
            case 1203:
              handler = 1240;
              r35 = r18;
            case 1206:
              handler = 1240;
              r33.kind = r35;
              r35 = r26;
              r33.params = r35;
              r33 = Reflect.apply(r34, r0, [r33]);
              block = 147; continue;
            case 1227:
              handler = 1240;
              block = 147; continue;
            case 1232:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 1247; continue;
            case 1240:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 1247:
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

  // F13962 · ParamSlider
  function make13962(env) {
    return H.capture(function ParamSlider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      r7 = env;
      r19 = H.scope(env);
      r4 = arg1;
      r21 = r4.param;
      r19[0] = r21;
      r13 = r4.value;
      r6 = r4.onChange;
      r3 = void 0;
      r19[1] = r3;
      r19[2] = r3;
      r19[3] = r3;
      r19[4] = r3;
      r19[5] = r3;
      r19[6] = r3;
      r19[7] = r3;
      r19[8] = r3;
      r12 = r7[0];
      r11 = r7[1];
      r4 = r11[8];
      r4 = Reflect.apply(r12, r3, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r3, []);
      r16 = r4.colors;
      r4 = r11[17];
      r4 = Reflect.apply(r12, r3, [r4]);
      r4 = r4.useSettledMeasured;
      r1 = 0;
      r4 = Reflect.apply(r4, r3, [r1]);
      r19[1] = r4;
      r30 = r4.value;
      r4 = r11[10];
      r4 = Reflect.apply(r12, r3, [r4]);
      r5 = r4.clamp;
      r4 = r21.min;
      r8 = r13 - r4;
      r9 = r21.max;
      r4 = r21.min;
      r4 = r9 - r4;
      if (!(r4)) {
        r4 = 1;
      }
      r4 = r8 / r4;
      r0 = 1;
      r29 = Reflect.apply(r5, r3, [r4, r1, r0]);
      r4 = r7[2];
      r5 = r4.useRef;
      r5 = Reflect.apply(r5, r3, [r1]);
      r19[2] = r5;
      r5 = r4.useRef;
      r8 = Reflect.apply(r5, r3, [r13]);
      r19[3] = r8;
      r5 = r4.useRef;
      r5 = Reflect.apply(r5, r3, [r6]);
      r19[4] = r5;
      r9 = r4.useRef;
      r9 = Reflect.apply(r9, r3, [r13]);
      r19[5] = r9;
      r9 = r4.useRef;
      r9 = Reflect.apply(r9, r3, [r1]);
      r19[6] = r9;
      r8.current = r13;
      r5.current = r6;
      r27 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r9 = r21.max;
      r8 = r21.min;
      r8 = r9 - r8;
      r0 = 50;
      r2 = r8 / r0;
      r0 = 0.001;
      r5 = Reflect.apply(r5, r6, [r0, r2]);
      r19[7] = r5;
      r6 = r4.useMemo;
      r4 = r21.max;
      r5 = [];
      r5[0] = r4;
      r4 = r21.min;
      r5[1] = r4;
      r4 = make24724(r19);
      r18 = Reflect.apply(r6, r3, [r4, r5]);
      r4 = make24725(r19);
      r19[8] = r4;
      r9 = r7[6];
      r6 = r9.jsxs;
      r22 = r7[3];
      r5 = r22.View;
      r4 = {style: null, children: null};
      r14 = r7[45];
      r8 = r14.paramRow;
      r4.style = r8;
      r15 = r9.jsx;
      r8 = r7[5];
      r10 = r8.default;
      r7 = {style: null, numberOfLines: 1, children: null};
      r20 = r14.paramName;
      r17 = [];
      r17[0] = r20;
      r20 = {color: null};
      r23 = r16.textSecondary;
      r20.color = r23;
      r17[1] = r20;
      r7.style = r17;
      r17 = r21.name;
      r7.children = r17;
      r10 = Reflect.apply(r15, r3, [r10, r7]);
      r7 = [];
      r7[0] = r10;
      r17 = r9.jsx;
      r15 = r22.View;
      r10 = {style: null, onLayout: null, accessibilityRole: "adjustable", accessibilityLabel: null, accessibilityValue: null, accessibilityActions: null, onAccessibilityAction: null};
      r20 = r14.sliderTouch;
      r10.style = r20;
      r20 = make24726(r19);
      r10.onLayout = r20;
      r20 = r21.name;
      r10.accessibilityLabel = r20;
      r20 = {min: null, max: null, now: null};
      r23 = r21.min;
      r20.min = r23;
      r21 = r21.max;
      r20.max = r21;
      r20.now = r13;
      r10.accessibilityValue = r20;
      r20 = [];
      r21 = {name: "increment"};
      r20[0] = r21;
      r21 = {name: "decrement"};
      r20[1] = r21;
      r10.accessibilityActions = r20;
      r19 = make24727(r19);
      r10.onAccessibilityAction = r19;
      r32 = r18.panHandlers;
      r33 = r10;
      r18 = H.spread(r33, r32);
      r20 = r9.jsxs;
      r19 = r22.View;
      r18 = {style: null, children: null};
      r23 = r14.sliderTrack;
      r21 = [];
      r21[0] = r23;
      r23 = {backgroundColor: null};
      r24 = r16.border;
      r23.backgroundColor = r24;
      r21[1] = r23;
      r18.style = r21;
      r24 = r9.jsx;
      r23 = r22.View;
      r21 = {style: null};
      r26 = r14.sliderFill;
      r25 = [];
      r25[0] = r26;
      r26 = {width: null, backgroundColor: null};
      r28 = r29 * r30;
      r26.width = r28;
      r28 = r16.primary;
      r26.backgroundColor = r28;
      r25[1] = r26;
      r21.style = r25;
      r23 = Reflect.apply(r24, r3, [r23, r21]);
      r21 = [];
      r21[0] = r23;
      r24 = r9.jsx;
      r23 = r22.View;
      r22 = {style: null};
      r26 = r14.sliderKnob;
      r25 = [];
      r25[0] = r26;
      r26 = {left: null, backgroundColor: null};
      r28 = r11[10];
      r28 = Reflect.apply(r12, r3, [r28]);
      r28 = r28.clamp;
      r29 = r29 * r30;
      r0 = 6;
      r0 = r29 - r0;
      r29 = H.globalValue("Math");
      r27 = r29.max;
      r2 = 12;
      r2 = r30 - r2;
      r27 = Reflect.apply(r27, r29, [r1, r2]);
      r27 = Reflect.apply(r28, r3, [r0, r1, r27]);
      r26.left = r27;
      r27 = r16.primary;
      r26.backgroundColor = r27;
      r25[1] = r26;
      r22.style = r25;
      r22 = Reflect.apply(r24, r3, [r23, r22]);
      r21[1] = r22;
      r18.children = r21;
      r18 = Reflect.apply(r20, r3, [r19, r18]);
      H.own(r10, "children", r18);
      r10 = Reflect.apply(r17, r3, [r15, r10]);
      r7[1] = r10;
      r10 = r9.jsx;
      r9 = r8.default;
      r8 = {style: null, numberOfLines: 1, children: null};
      r15 = r14.paramValue;
      r14 = [];
      r14[0] = r15;
      r15 = {color: null};
      r16 = r16.text;
      r15.color = r16;
      r14[1] = r15;
      r8.style = r14;
      r11 = r11[10];
      r11 = Reflect.apply(r12, r3, [r11]);
      r12 = r11.trimZeros;
      r11 = r13.toFixed;
      r0 = 2;
      r11 = Reflect.apply(r11, r13, [r0]);
      r11 = Reflect.apply(r12, r3, [r11]);
      r8.children = r11;
      r8 = Reflect.apply(r10, r3, [r9, r8]);
      r7[2] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r3, [r5, r4]);
      return r4;
    }, env);
  }

  // F13963 · GenuiPlotInner
  function make13963(env) {
    return H.capture(function GenuiPlotInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r34 = H.scope(env);
            r20 = r19[0];
            r15 = r19[1];
            r11 = r15[7];
            r8 = void 0;
            r11 = Reflect.apply(r20, r8, [r11]);
            r11 = r11.c;
            r4 = 119;
            r13 = Reflect.apply(r11, r8, [r4]);
            r11 = arg1;
            r18 = r11.node;
            r11 = r15[12];
            r11 = Reflect.apply(r20, r8, [r11]);
            r11 = r11.useT;
            r14 = Reflect.apply(r11, r8, []);
            r11 = r15[8];
            r11 = Reflect.apply(r20, r8, [r11]);
            r11 = r11.useTheme;
            r11 = Reflect.apply(r11, r8, []);
            r12 = r11.colors;
            r34[0] = r12;
            r11 = r19[13];
            r21 = Reflect.apply(r11, r8, []);
            r34[1] = r21;
            r11 = r15[14];
            r11 = Reflect.apply(r20, r8, [r11]);
            r11 = r11.useWindowSize;
            r11 = Reflect.apply(r11, r8, []);
            r17 = r11.width;
            r11 = r13[0];
            if (!(r11 === r17)) { block = 141; continue; }
            r16 = r13[1];
            block = 177; continue;
          case 141:
            r11 = r15[15];
            r11 = Reflect.apply(r20, r8, [r11]);
            r11 = r11.windowFallbackWidth;
            r11 = Reflect.apply(r11, r8, [r17]);
            r4 = 0;
            r13[r4] = r17;
            r4 = 1;
            r13[r4] = r11;
            r16 = r11;
          case 177:
            r11 = r15[15];
            r11 = Reflect.apply(r20, r8, [r11]);
            r11 = r11.useAdaptiveWidth;
            r16 = Reflect.apply(r11, r8, [r16]);
            r17 = r16;
            r11 = H.begin(r17);
            r16 = r17;
            step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
            r22 = r11;
            r9 = r22 === r8;
            r33 = void 0;
            if (r9) { block = 225; continue; }
            r33 = r16;
          case 225:
            r34[2] = r33;
            r16 = void 0;
            if (r9) { block = 259; continue; }
            step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
            r22 = r11;
            r10 = r22 === r8;
            r16 = void 0;
            r9 = r10;
            if (r10) { block = 259; continue; }
            r16 = r17;
            r9 = r10;
          case 259:
            if (r9) { block = 265; continue; }
            H.close(r11, false);
          case 265:
            r11 = r19[2];
            r17 = r11.useId;
            r22 = Reflect.apply(r17, r8, []);
            r17 = r13[2];
            if (!(r17 === r22)) { block = 293; continue; }
            r35 = r13[3];
            block = 385; continue;
          case 293:
            r23 = r13[4];
            r17 = globalThis;
            r25 = H.globalValue("Symbol");
            r24 = r25.for;
            r17 = "react.memo_cache_sentinel";
            r17 = Reflect.apply(r24, r25, [r17]);
            if (r23 === r17) { block = 329; continue; }
            r24 = r13[4];
            block = 353; continue;
          case 329:
            r17 = new RegExp("[^a-zA-Z0-9_-]", "g");
            r4 = 4;
            r13[r4] = r17;
            r24 = r17;
          case 353:
            r23 = r22.replace;
            r17 = "";
            r17 = Reflect.apply(r23, r22, [r24, r17]);
            r4 = 2;
            r13[r4] = r22;
            r4 = 3;
            r13[r4] = r17;
            r35 = r17;
          case 385:
            r34[3] = r35;
            r22 = r13[5];
            r17 = r18.props;
            r17 = r17.title;
            if (!(r22 === r17)) { block = 413; continue; }
            r17 = r13[6];
            block = 497; continue;
          case 413:
            r22 = r15[16];
            r22 = Reflect.apply(r20, r8, [r22]);
            r23 = r22.asString;
            r22 = r18.props;
            r22 = r22.title;
            r24 = Reflect.apply(r23, r8, [r22]);
            r9 = null;
            r10 = r24 == r9;
            r22 = void 0;
            if (r10) { block = 462; continue; }
            r23 = r24.trim;
            r22 = Reflect.apply(r23, r24, []);
          case 462:
            if (!(r22 == r9)) { block = 470; continue; }
            r22 = "";
          case 470:
            r23 = r18.props;
            r23 = r23.title;
            r4 = 5;
            r13[r4] = r23;
            r4 = 6;
            r13[r4] = r22;
            r17 = r22;
          case 497:
            r22 = r13[7];
            if (!(r22 === r18)) { block = 511; continue; }
            r30 = r13[8];
            block = 537; continue;
          case 511:
            r22 = r19[29];
            r22 = Reflect.apply(r22, r8, [r18]);
            r4 = 7;
            r13[r4] = r18;
            r4 = 8;
            r13[r4] = r22;
            r30 = r22;
          case 537:
            r34[4] = r30;
            r23 = r13[9];
            r22 = r18.props;
            r22 = r22.xMin;
            if (!(r23 === r22)) { block = 566; continue; }
            r24 = r13[10];
            block = 655; continue;
          case 566:
            r22 = r15[16];
            r22 = Reflect.apply(r20, r8, [r22]);
            r23 = r22.asNumber;
            r22 = r18.props;
            r22 = r22.xMin;
            r22 = Reflect.apply(r23, r8, [r22]);
            r9 = null;
            if (!(r22 == r9)) { block = 627; continue; }
            r23 = globalThis;
            r23 = H.globalValue("Math");
            r23 = r23.PI;
            r23 = -r23;
            r4 = 2;
            r22 = r23 * r4;
          case 627:
            r23 = r18.props;
            r23 = r23.xMin;
            r4 = 9;
            r13[r4] = r23;
            r4 = 10;
            r13[r4] = r22;
            r24 = r22;
          case 655:
            r23 = r13[11];
            r22 = r18.props;
            r22 = r22.xMax;
            if (!(r23 === r22)) { block = 680; continue; }
            r23 = r13[12];
            block = 766; continue;
          case 680:
            r15 = r15[16];
            r15 = Reflect.apply(r20, r8, [r15]);
            r20 = r15.asNumber;
            r15 = r18.props;
            r15 = r15.xMax;
            r15 = Reflect.apply(r20, r8, [r15]);
            r9 = null;
            if (!(r15 == r9)) { block = 738; continue; }
            r20 = globalThis;
            r20 = H.globalValue("Math");
            r20 = r20.PI;
            r4 = 2;
            r15 = r20 * r4;
          case 738:
            r18 = r18.props;
            r18 = r18.xMax;
            r4 = 11;
            r13[r4] = r18;
            r4 = 12;
            r13[r4] = r15;
            r23 = r15;
          case 766:
            r15 = globalThis;
            r20 = H.globalValue("Math");
            r18 = r20.min;
            r22 = Reflect.apply(r18, r20, [r24, r23]);
            r20 = H.globalValue("Math");
            r18 = r20.max;
            r20 = Reflect.apply(r18, r20, [r24, r23]);
            r23 = r20 - r22;
            r3 = 1;
            r4 = 1e-06;
            r18 = r3;
            if (!(r23 > r4)) { block = 830; continue; }
            r18 = r20 - r22;
          case 830:
            r23 = r22 + r18;
            r18 = r13[13];
            if (!(r18 === r23)) { block = 856; continue; }
            r18 = r13[14];
            if (!(r18 === r22)) { block = 856; continue; }
            r20 = r13[15];
            block = 894; continue;
          case 856:
            r18 = {min: null, max: null};
            r18.min = r22;
            r18.max = r23;
            r4 = 13;
            r13[r4] = r23;
            r4 = 14;
            r13[r4] = r22;
            r4 = 15;
            r13[r4] = r18;
            r20 = r18;
          case 894:
            r18 = r13[16];
            if (!(r18 === r30)) { block = 908; continue; }
            r27 = r13[17];
            block = 939; continue;
          case 908:
            r22 = r30.map;
            r18 = r19[41];
            r18 = Reflect.apply(r22, r30, [r18]);
            r4 = 16;
            r13[r4] = r30;
            r4 = 17;
            r13[r4] = r18;
            r27 = r18;
          case 939:
            r34[5] = r27;
            r18 = r13[18];
            if (!(r18 === r27)) { block = 957; continue; }
            r22 = r13[19];
            block = 979; continue;
          case 957:
            r18 = make24728(r34);
            r4 = 18;
            r13[r4] = r27;
            r4 = 19;
            r13[r4] = r18;
            r22 = r18;
          case 979:
            r18 = r11.useState;
            r22 = Reflect.apply(r18, r8, [r22]);
            r24 = r22;
            r18 = H.begin(r24);
            r22 = r24;
            step = H.next(r18); if (step) { r23 = step.value; } else { r18 = r23 = void 0; };
            r22 = r18;
            r9 = r22 === r8;
            r22 = void 0;
            if (r9) { block = 1017; continue; }
            r22 = r23;
          case 1017:
            r34[6] = r22;
            r23 = void 0;
            if (r9) { block = 1051; continue; }
            step = H.next(r18); if (step) { r24 = step.value; } else { r18 = r24 = void 0; };
            r25 = r18;
            r10 = r25 === r8;
            r23 = void 0;
            r9 = r10;
            if (r10) { block = 1051; continue; }
            r23 = r24;
            r9 = r10;
          case 1051:
            r34[7] = r23;
            if (r9) { block = 1061; continue; }
            H.close(r18, false);
          case 1061:
            r18 = r11.useState;
            r9 = false;
            r23 = Reflect.apply(r18, r8, [r9]);
            r24 = r23;
            r18 = H.begin(r24);
            r23 = r24;
            step = H.next(r18); if (step) { r23 = step.value; } else { r18 = r23 = void 0; };
            r25 = r18;
            r9 = r25 === r8;
            r28 = void 0;
            if (r9) { block = 1101; continue; }
            r28 = r23;
          case 1101:
            r34[8] = r28;
            r23 = void 0;
            if (r9) { block = 1135; continue; }
            step = H.next(r18); if (step) { r24 = step.value; } else { r18 = r24 = void 0; };
            r25 = r18;
            r10 = r25 === r8;
            r23 = void 0;
            r9 = r10;
            if (r10) { block = 1135; continue; }
            r23 = r24;
            r9 = r10;
          case 1135:
            r34[9] = r23;
            if (r9) { block = 1145; continue; }
            H.close(r18, false);
          case 1145:
            r18 = r11.useRef;
            r6 = 0;
            r18 = Reflect.apply(r18, r8, [r6]);
            r34[10] = r18;
            r18 = r13[20];
            if (!(r18 === r27)) { block = 1179; continue; }
            r23 = r13[21];
            r18 = r13[22];
            block = 1219; continue;
          case 1179:
            r24 = make24729(r34);
            r25 = [];
            r25[0] = r27;
            r4 = 20;
            r13[r4] = r27;
            r4 = 21;
            r13[r4] = r24;
            r4 = 22;
            r13[r4] = r25;
            r18 = r25;
            r23 = r24;
          case 1219:
            r11 = r11.useEffect;
            r11 = Reflect.apply(r11, r8, [r23, r18]);
            r11 = r13[23];
            if (!(r11 === r30)) { block = 1244; continue; }
            r24 = r13[24];
            block = 1275; continue;
          case 1244:
            r18 = r30.map;
            r11 = r19[40];
            r11 = Reflect.apply(r18, r30, [r11]);
            r4 = 23;
            r13[r4] = r30;
            r4 = 24;
            r13[r4] = r11;
            r24 = r11;
          case 1275:
            r34[11] = r24;
            r18 = r20.max;
            r11 = r20.min;
            r18 = r18 - r11;
            r4 = 96;
            r7 = 95;
            r11 = null;
            r2 = 0;
          case 1303:
            r23 = r20.min;
            r5 = r18 * r2;
            r5 = r5 / r7;
            r26 = r23 + r5;
            r23 = r30.length;
            r9 = r6 < r23;
            r5 = r2;
            r0 = 0;
            if (!r9) { block = 1476; continue; }
          case 1340:
            r29 = r24[r0];
            r1 = r0;
            if (!r29) { block = 1460; continue; }
            r23 = r30[r1];
            r32 = r23.params;
            r25 = r27[r1];
            if (!(r25 == r11)) { block = 1372; continue; }
            r25 = [];
          case 1372:
            r23 = H.scope(null);
            r23[0] = r25;
            r31 = {};
            r23[1] = r31;
            r25 = r32.forEach;
            r23 = make24721(r23);
            r23 = Reflect.apply(r25, r32, [r23]);
            r25 = r19[0];
            r23 = r19[1];
            r23 = r23[10];
            r23 = Reflect.apply(r25, r8, [r23]);
            r25 = r23.isFiniteNumber;
            r23 = {};
            r55 = r23;
            r54 = r31;
            r31 = H.spread(r55, r54);
            H.own(r23, "x", r26);
            r23 = Reflect.apply(r29, r8, [r23]);
            r25 = Reflect.apply(r25, r8, [r23]);
            r23 = r26;
            if (r25) { block = 1492; continue; }
          case 1460:
            r0 = r1 + r3;
            r25 = r30.length;
            if (r0 < r25) { block = 1340; continue; }
          case 1476:
            r2 = r5 + r3;
            if (r2 < r4) { block = 1303; continue; }
            r23 = r20.min;
          case 1492:
            r18 = r13[25];
            if (!(r18 === r23)) { block = 1519; continue; }
            r25 = r13[26];
            r18 = r20.max;
            if (!(r25 === r18)) { block = 1519; continue; }
            r36 = r13[27];
            block = 1567; continue;
          case 1519:
            r18 = {min: null, max: null};
            r18.min = r23;
            r25 = r20.max;
            r18.max = r25;
            r2 = 25;
            r13[r2] = r23;
            r20 = r20.max;
            r2 = 26;
            r13[r2] = r20;
            r2 = 27;
            r13[r2] = r18;
            r36 = r18;
          case 1567:
            r34[12] = r36;
            r18 = r13[28];
            if (!(r18 === r24)) { block = 1622; continue; }
            r20 = r13[29];
            r18 = r36.max;
            if (!(r20 === r18)) { block = 1622; continue; }
            r20 = r13[30];
            r18 = r36.min;
            if (!(r20 === r18)) { block = 1622; continue; }
            r18 = r13[31];
            if (!(r18 === r30)) { block = 1622; continue; }
            r37 = r13[32];
            block = 1823; continue;
          case 1622:
            r23 = r36.min;
            r18 = r36.max;
            r20 = H.scope(env);
            r20[0] = r24;
            r20[1] = r23;
            r20[4] = r8;
            r20[5] = r8;
            r2 = Infinity;
            r20[2] = r2;
            r5 = -Infinity;
            r20[3] = r5;
            r23 = r18 - r23;
            r20[4] = r23;
            r18 = null;
            if (!(r23 > r6)) { block = 1775; continue; }
            r23 = make24722(r20);
            r20[5] = r23;
            r25 = r30.forEach;
            r23 = make24723(r20);
            r23 = Reflect.apply(r25, r30, [r23]);
            r23 = r20[2];
            r18 = null;
            if (r23 === r2) { block = 1775; continue; }
            r25 = r19[0];
            r23 = r19[1];
            r23 = r23[10];
            r23 = Reflect.apply(r25, r8, [r23]);
            r25 = r23.padRange;
            r23 = r20[2];
            r20 = r20[3];
            r2 = 0.08;
            r18 = Reflect.apply(r25, r8, [r23, r20, r2]);
          case 1775:
            r2 = 28;
            r13[r2] = r24;
            r20 = r36.max;
            r2 = 29;
            r13[r2] = r20;
            r20 = r36.min;
            r2 = 30;
            r13[r2] = r20;
            r2 = 31;
            r13[r2] = r30;
            r2 = 32;
            r13[r2] = r18;
            r37 = r18;
          case 1823:
            r34[13] = r37;
            r18 = r13[33];
            if (!(r18 === r22)) { block = 1849; continue; }
            r18 = r13[34];
            if (!(r18 === r30)) { block = 1849; continue; }
            r20 = r13[35];
            block = 1919; continue;
          case 1849:
            r18 = r13[36];
            if (!(r18 === r22)) { block = 1863; continue; }
            r23 = r13[37];
            block = 1885; continue;
          case 1863:
            r18 = make24730(r34);
            r2 = 36;
            r13[r2] = r22;
            r2 = 37;
            r13[r2] = r18;
            r23 = r18;
          case 1885:
            r18 = r30.map;
            r18 = Reflect.apply(r18, r30, [r23]);
            r2 = 33;
            r13[r2] = r22;
            r2 = 34;
            r13[r2] = r30;
            r2 = 35;
            r13[r2] = r18;
            r20 = r18;
          case 1919:
            r34[14] = r20;
            r18 = r13[38];
            if (!(r18 === r30)) { block = 1937; continue; }
            r29 = r13[39];
            block = 1968; continue;
          case 1937:
            r22 = r30.some;
            r18 = r19[38];
            r18 = Reflect.apply(r22, r30, [r18]);
            r2 = 38;
            r13[r2] = r30;
            r2 = 39;
            r13[r2] = r18;
            r29 = r18;
          case 1968:
            r18 = r13[40];
            if (!(r18 === r27)) { block = 1990; continue; }
            r18 = r13[41];
            if (!(r18 === r28)) { block = 1990; continue; }
            r18 = r13[42];
            block = 2019; continue;
          case 1990:
            r22 = make24731(r34);
            r2 = 40;
            r13[r2] = r27;
            r2 = 41;
            r13[r2] = r28;
            r2 = 42;
            r13[r2] = r22;
            r18 = r22;
          case 2019:
            r22 = r13[43];
            if (!(r22 === r27)) { block = 2053; continue; }
            r22 = r13[44];
            if (!(r22 === r28)) { block = 2053; continue; }
            r22 = r13[45];
            if (!(r22 === r30)) { block = 2053; continue; }
            r25 = r13[46];
            r23 = r13[47];
            block = 2115; continue;
          case 2053:
            r22 = make24732(r34);
            r26 = [];
            r26[0] = r27;
            r26[1] = r28;
            r26[2] = r30;
            r2 = 43;
            r13[r2] = r27;
            r2 = 44;
            r13[r2] = r28;
            r2 = 45;
            r13[r2] = r30;
            r2 = 46;
            r13[r2] = r22;
            r2 = 47;
            r13[r2] = r26;
            r23 = r26;
            r25 = r22;
          case 2115:
            r22 = r19[2];
            r22 = r22.useEffect;
            r22 = Reflect.apply(r22, r8, [r25, r23]);
            if (r37) { block = 2186; continue; }
            r23 = r13[48];
            r26 = H.globalValue("Symbol");
            r25 = r26.for;
            r22 = "react.memo_cache_sentinel";
            r22 = Reflect.apply(r25, r26, [r22]);
            if (r23 === r22) { block = 2167; continue; }
            r38 = r13[48];
            block = 2181; continue;
          case 2167:
            r22 = [];
            r2 = 48;
            r13[r2] = r22;
            r38 = r22;
          case 2181:
            block = 2474; continue;
          case 2186:
            r22 = r13[49];
            if (!(r22 === r24)) { block = 2261; continue; }
            r22 = r13[50];
            if (!(r22 === r21)) { block = 2261; continue; }
            r23 = r13[51];
            r22 = r36.max;
            if (!(r23 === r22)) { block = 2261; continue; }
            r23 = r13[52];
            r22 = r36.min;
            if (!(r23 === r22)) { block = 2261; continue; }
            r22 = r13[53];
            if (!(r22 === r30)) { block = 2261; continue; }
            r22 = r13[54];
            if (!(r22 === r20)) { block = 2261; continue; }
            r22 = r13[55];
            if (!(r22 === r33)) { block = 2261; continue; }
            r22 = r13[56];
            block = 2471; continue;
          case 2261:
            r23 = r13[57];
            if (!(r23 === r24)) { block = 2325; continue; }
            r23 = r13[58];
            if (!(r23 === r21)) { block = 2325; continue; }
            r25 = r13[59];
            r23 = r36.max;
            if (!(r25 === r23)) { block = 2325; continue; }
            r25 = r13[60];
            r23 = r36.min;
            if (!(r25 === r23)) { block = 2325; continue; }
            r23 = r13[61];
            if (!(r23 === r20)) { block = 2325; continue; }
            r23 = r13[62];
            if (!(r23 === r33)) { block = 2325; continue; }
            r25 = r13[63];
            block = 2392; continue;
          case 2325:
            r23 = make24733(r34);
            r2 = 57;
            r13[r2] = r24;
            r2 = 58;
            r13[r2] = r21;
            r26 = r36.max;
            r2 = 59;
            r13[r2] = r26;
            r26 = r36.min;
            r2 = 60;
            r13[r2] = r26;
            r2 = 61;
            r13[r2] = r20;
            r2 = 62;
            r13[r2] = r33;
            r2 = 63;
            r13[r2] = r23;
            r25 = r23;
          case 2392:
            r23 = r30.map;
            r23 = Reflect.apply(r23, r30, [r25]);
            r2 = 49;
            r13[r2] = r24;
            r2 = 50;
            r13[r2] = r21;
            r24 = r36.max;
            r2 = 51;
            r13[r2] = r24;
            r24 = r36.min;
            r2 = 52;
            r13[r2] = r24;
            r2 = 53;
            r13[r2] = r30;
            r2 = 54;
            r13[r2] = r20;
            r2 = 55;
            r13[r2] = r33;
            r2 = 56;
            r13[r2] = r23;
            r22 = r23;
          case 2471:
            r38 = r22;
          case 2474:
            r22 = r30.length;
            if (r22 === r6) { block = 4175; continue; }
            r22 = r13[78];
            if (!(r22 === r12)) { block = 2601; continue; }
            r22 = r13[79];
            if (!(r22 === r38)) { block = 2601; continue; }
            r22 = r13[80];
            if (!(r22 === r37)) { block = 2601; continue; }
            r22 = r13[81];
            if (!(r22 === r16)) { block = 2601; continue; }
            r23 = r13[82];
            r22 = r36.max;
            if (!(r23 === r22)) { block = 2601; continue; }
            r23 = r13[83];
            r22 = r36.min;
            if (!(r23 === r22)) { block = 2601; continue; }
            r22 = r13[84];
            if (!(r22 === r14)) { block = 2601; continue; }
            r22 = r13[85];
            if (!(r22 === r17)) { block = 2601; continue; }
            r22 = r13[86];
            if (!(r22 === r35)) { block = 2601; continue; }
            r22 = r13[87];
            if (!(r22 === r33)) { block = 2601; continue; }
            r27 = r13[88];
            r26 = r13[89];
            r25 = r13[90];
            r24 = r13[91];
            r23 = r13[92];
            block = 3440; continue;
          case 2601:
            r48 = null;
            if (!r37) { block = 2649; continue; }
            r31 = r19[0];
            r22 = r19[1];
            r22 = r22[10];
            r22 = Reflect.apply(r31, r8, [r22]);
            r32 = r22.axisTicks;
            r31 = r37.min;
            r22 = r37.max;
            r2 = 4;
            r48 = Reflect.apply(r32, r8, [r31, r22, r2]);
          case 2649:
            r34[15] = r48;
            r2 = 12;
            r5 = r33 - r2;
            r34[16] = r5;
            r1 = 198;
            r34[17] = r1;
            r31 = H.globalValue("Math");
            r22 = r31.max;
            r0 = 20;
            r2 = 44;
            r2 = r5 - r2;
            r22 = Reflect.apply(r22, r31, [r0, r2]);
            r34[18] = r22;
            r31 = H.globalValue("Math");
            r22 = r31.max;
            r2 = 188;
            r22 = Reflect.apply(r22, r31, [r0, r2]);
            r34[19] = r22;
            r9 = r48 == r11;
            r43 = void 0;
            if (r9) { block = 2740; continue; }
            r43 = r48.min;
          case 2740:
            if (!(r43 == r11)) { block = 2746; continue; }
            r43 = 0;
          case 2746:
            r34[20] = r43;
            r9 = r48 == r11;
            r46 = void 0;
            if (r9) { block = 2764; continue; }
            r46 = r48.max;
          case 2764:
            if (!(r46 == r11)) { block = 2771; continue; }
            r46 = r3;
          case 2771:
            r34[21] = r46;
            r31 = make24734(r34);
            r34[22] = r31;
            r2 = r1;
            if (!r37) { block = 2816; continue; }
            r0 = r6 - r43;
            r31 = r46 - r43;
            if (r31) { block = 2804; continue; }
            r31 = r3;
          case 2804:
            r0 = r0 / r31;
            r0 = r0 * r22;
            r2 = r1 - r0;
          case 2816:
            r32 = H.globalValue("Array");
            r31 = r32.from;
            r22 = make24735(r34);
            r15 = {length: 5};
            r49 = Reflect.apply(r31, r32, [r15, r22]);
            r15 = r19[3];
            r15 = r15.View;
            r41 = r19[45];
            r22 = r41.card;
            r31 = r13[93];
            if (!(r31 === r12)) { block = 2888; continue; }
            r31 = r13[94];
            if (!(r31 === r17)) { block = 2888; continue; }
            r31 = r13[95];
            block = 2984; continue;
          case 2888:
            r32 = null;
            if (!r17) { block = 2963; continue; }
            r39 = r19[6];
            r42 = r39.jsx;
            r39 = r19[5];
            r40 = r39.default;
            r39 = {style: null, children: null};
            r45 = r41.title;
            r44 = [];
            r44[0] = r45;
            r45 = {color: null};
            r47 = r12.text;
            r45.color = r47;
            r44[1] = r45;
            r39.style = r44;
            r39.children = r17;
            r32 = Reflect.apply(r42, r8, [r40, r39]);
          case 2963:
            r0 = 93;
            r13[r0] = r12;
            r0 = 94;
            r13[r0] = r17;
            r13[r7] = r32;
            r31 = r32;
          case 2984:
            r45 = r19[6];
            if (r37) { block = 3072; continue; }
            r40 = r45.jsx;
            r32 = r19[5];
            r39 = r32.default;
            r32 = {style: null, children: null};
            r42 = r41.empty;
            r41 = [];
            r41[0] = r42;
            r42 = {color: null};
            r44 = r12.textMuted;
            r42.color = r44;
            r41[1] = r42;
            r32.style = r41;
            r41 = "genui.plotEmpty";
            r41 = Reflect.apply(r14, r8, [r41]);
            r32.children = r41;
            r32 = Reflect.apply(r40, r8, [r39, r32]);
            block = 3310; continue;
          case 3072:
            r41 = r45.jsxs;
            r44 = r19[4];
            r40 = r44.default;
            r39 = {width: null, height: null, children: null};
            r39.width = r33;
            r9 = r19[11];
            r39.height = r9;
            r50 = r45.jsx;
            r47 = r44.Defs;
            r42 = {children: null};
            r52 = r38.map;
            r51 = make24736(r34);
            r51 = Reflect.apply(r52, r38, [r51]);
            r42.children = r51;
            r47 = Reflect.apply(r50, r8, [r47, r42]);
            r42 = [];
            r42[0] = r47;
            r9 = r48 == r11;
            r47 = void 0;
            if (r9) { block = 3188; continue; }
            r51 = r48.ticks;
            r50 = r51.map;
            r48 = make24737(r34);
            r47 = Reflect.apply(r50, r51, [r48]);
          case 3188:
            r42[1] = r47;
            r48 = r49.map;
            r47 = make24738(r34);
            r47 = Reflect.apply(r48, r49, [r47]);
            r42[2] = r47;
            r9 = r43 <= r6;
            r43 = null;
            if (!r9) { block = 3277; continue; }
            r9 = r46 >= r6;
            r43 = null;
            if (!r9) { block = 3277; continue; }
            r46 = r45.jsx;
            r45 = r44.Line;
            r44 = {x1: 44, y1: null, x2: null, y2: null, stroke: null, strokeWidth: 1};
            r44.y1 = r2;
            r44.x2 = r5;
            r44.y2 = r2;
            r47 = r12.textMuted;
            r44.stroke = r47;
            r43 = Reflect.apply(r46, r8, [r45, r44]);
          case 3277:
            r42[3] = r43;
            r44 = r38.map;
            r43 = make24739(r34);
            r43 = Reflect.apply(r44, r38, [r43]);
            r42[4] = r43;
            r39.children = r42;
            r32 = Reflect.apply(r41, r8, [r40, r39]);
          case 3310:
            r2 = 78;
            r13[r2] = r12;
            r2 = 79;
            r13[r2] = r38;
            r2 = 80;
            r13[r2] = r37;
            r2 = 81;
            r13[r2] = r16;
            r37 = r36.max;
            r2 = 82;
            r13[r2] = r37;
            r36 = r36.min;
            r2 = 83;
            r13[r2] = r36;
            r2 = 84;
            r13[r2] = r14;
            r2 = 85;
            r13[r2] = r17;
            r2 = 86;
            r13[r2] = r35;
            r2 = 87;
            r13[r2] = r33;
            r2 = 88;
            r13[r2] = r15;
            r2 = 89;
            r13[r2] = r22;
            r2 = 90;
            r13[r2] = r16;
            r2 = 91;
            r13[r2] = r31;
            r2 = 92;
            r13[r2] = r32;
            r23 = r32;
            r24 = r31;
            r25 = r16;
            r26 = r22;
            r27 = r15;
          case 3440:
            r15 = r13[96];
            if (!(r15 === r12)) { block = 3470; continue; }
            r15 = r13[97];
            if (!(r15 === r21)) { block = 3470; continue; }
            r15 = r13[98];
            if (!(r15 === r30)) { block = 3470; continue; }
            r22 = r13[99];
            block = 3583; continue;
          case 3470:
            r31 = r30.some;
            r15 = r19[32];
            r31 = Reflect.apply(r31, r30, [r15]);
            r15 = null;
            if (!r31) { block = 3555; continue; }
            r31 = r19[6];
            r33 = r31.jsx;
            r32 = r19[14];
            r31 = {items: null, textColor: null, secondaryColor: null};
            r36 = r30.map;
            r35 = make24740(r34);
            r35 = Reflect.apply(r36, r30, [r35]);
            r31.items = r35;
            r35 = r12.text;
            r31.textColor = r35;
            r35 = r12.textSecondary;
            r31.secondaryColor = r35;
            r15 = Reflect.apply(r33, r8, [r32, r31]);
          case 3555:
            r13[r4] = r12;
            r4 = 97;
            r13[r4] = r21;
            r4 = 98;
            r13[r4] = r30;
            r4 = 99;
            r13[r4] = r15;
            r22 = r15;
          case 3583:
            r15 = r13[100];
            if (!(r15 === r28)) { block = 3613; continue; }
            r15 = r13[101];
            if (!(r15 === r30)) { block = 3613; continue; }
            r15 = r13[102];
            if (!(r15 === r20)) { block = 3613; continue; }
            r21 = r13[103];
            block = 3726; continue;
          case 3613:
            r31 = r30.some;
            r15 = r19[31];
            r31 = Reflect.apply(r31, r30, [r15]);
            r15 = null;
            if (!r31) { block = 3695; continue; }
            r31 = r19[6];
            r33 = r31.jsx;
            r31 = r19[3];
            r32 = r31.View;
            r31 = {style: null, children: null};
            r35 = r19[45];
            r35 = r35.params;
            r31.style = r35;
            r36 = r30.map;
            r35 = make24741(r34);
            r35 = Reflect.apply(r36, r30, [r35]);
            r31.children = r35;
            r15 = Reflect.apply(r33, r8, [r32, r31]);
          case 3695:
            r4 = 100;
            r13[r4] = r28;
            r4 = 101;
            r13[r4] = r30;
            r4 = 102;
            r13[r4] = r20;
            r4 = 103;
            r13[r4] = r15;
            r21 = r15;
          case 3726:
            r15 = r13[104];
            if (!(r15 === r12)) { block = 3775; continue; }
            r15 = r13[105];
            if (!(r15 === r29)) { block = 3775; continue; }
            r15 = r13[106];
            if (!(r15 === r28)) { block = 3775; continue; }
            r15 = r13[107];
            if (!(r15 === r14)) { block = 3775; continue; }
            r15 = r13[108];
            if (!(r15 === r18)) { block = 3775; continue; }
            r20 = r13[109];
            block = 3973; continue;
          case 3775:
            r15 = null;
            if (!r29) { block = 3928; continue; }
            r33 = r19[6];
            r32 = r33.jsx;
            r30 = r19[3];
            r31 = r30.Pressable;
            r30 = {onPress: null, style: null, accessibilityRole: "button", children: null};
            r30.onPress = r18;
            r34 = make24742(r34);
            r30.style = r34;
            r35 = r33.jsx;
            r33 = r19[5];
            r34 = r33.default;
            r33 = {style: null, children: null};
            r36 = r19[45];
            r37 = r36.playText;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r38 = r12.accent;
            r37.color = r38;
            r36[1] = r37;
            r33.style = r36;
            if (r28) { block = 3899; continue; }
            r36 = "genui.chartPlay";
            r36 = Reflect.apply(r14, r8, [r36]);
            block = 3908; continue;
          case 3899:
            r37 = "genui.chartStop";
            r36 = Reflect.apply(r14, r8, [r37]);
          case 3908:
            r33.children = r36;
            r33 = Reflect.apply(r35, r8, [r34, r33]);
            r30.children = r33;
            r15 = Reflect.apply(r32, r8, [r31, r30]);
          case 3928:
            r4 = 104;
            r13[r4] = r12;
            r4 = 105;
            r13[r4] = r29;
            r4 = 106;
            r13[r4] = r28;
            r4 = 107;
            r13[r4] = r14;
            r4 = 108;
            r13[r4] = r18;
            r4 = 109;
            r13[r4] = r15;
            r20 = r15;
          case 3973:
            r15 = r13[110];
            if (!(r15 === r27)) { block = 4046; continue; }
            r15 = r13[111];
            if (!(r15 === r26)) { block = 4046; continue; }
            r15 = r13[112];
            if (!(r15 === r25)) { block = 4046; continue; }
            r15 = r13[113];
            if (!(r15 === r24)) { block = 4046; continue; }
            r15 = r13[114];
            if (!(r15 === r23)) { block = 4046; continue; }
            r15 = r13[115];
            if (!(r15 === r22)) { block = 4046; continue; }
            r15 = r13[116];
            if (!(r15 === r21)) { block = 4046; continue; }
            r15 = r13[117];
            if (!(r15 === r20)) { block = 4046; continue; }
            r15 = r13[118];
            block = 4173; continue;
          case 4046:
            r18 = r19[6];
            r28 = r18.jsxs;
            r18 = {style: null, onLayout: null, children: null};
            r18.style = r26;
            r18.onLayout = r25;
            r29 = [];
            r29[0] = r24;
            r29[1] = r23;
            r29[2] = r22;
            r29[3] = r21;
            r29[4] = r20;
            r18.children = r29;
            r18 = Reflect.apply(r28, r8, [r27, r18]);
            r4 = 110;
            r13[r4] = r27;
            r4 = 111;
            r13[r4] = r26;
            r4 = 112;
            r13[r4] = r25;
            r4 = 113;
            r13[r4] = r24;
            r4 = 114;
            r13[r4] = r23;
            r4 = 115;
            r13[r4] = r22;
            r4 = 116;
            r13[r4] = r21;
            r4 = 117;
            r13[r4] = r20;
            r4 = 118;
            r13[r4] = r18;
            r15 = r18;
          case 4173:
            return r15;
          case 4175:
            r18 = r13[64];
            r15 = r12.text;
            if (!(r18 === r15)) { block = 4202; continue; }
            r15 = r13[65];
            if (!(r15 === r17)) { block = 4202; continue; }
            r15 = r13[66];
            block = 4310; continue;
          case 4202:
            r11 = null;
            if (!r17) { block = 4281; continue; }
            r18 = r19[6];
            r21 = r18.jsx;
            r18 = r19[5];
            r20 = r18.default;
            r18 = {style: null, children: null};
            r22 = r19[45];
            r23 = r22.title;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r12.text;
            r23.color = r24;
            r22[1] = r23;
            r18.style = r22;
            r18.children = r17;
            r11 = Reflect.apply(r21, r8, [r20, r18]);
          case 4281:
            r18 = r12.text;
            r4 = 64;
            r13[r4] = r18;
            r4 = 65;
            r13[r4] = r17;
            r4 = 66;
            r13[r4] = r11;
            r15 = r11;
          case 4310:
            r17 = r13[67];
            r11 = r12.textMuted;
            if (!(r17 === r11)) { block = 4329; continue; }
            r17 = r13[68];
            block = 4388; continue;
          case 4329:
            r11 = r19[45];
            r18 = r11.empty;
            r11 = [];
            r11[0] = r18;
            r18 = {color: null};
            r20 = r12.textMuted;
            r18.color = r20;
            r11[1] = r18;
            r12 = r12.textMuted;
            r4 = 67;
            r13[r4] = r12;
            r4 = 68;
            r13[r4] = r11;
            r17 = r11;
          case 4388:
            r11 = r13[69];
            if (!(r11 === r14)) { block = 4402; continue; }
            r12 = r13[70];
            block = 4428; continue;
          case 4402:
            r11 = "genui.plotNoExpression";
            r11 = Reflect.apply(r14, r8, [r11]);
            r4 = 69;
            r13[r4] = r14;
            r4 = 70;
            r13[r4] = r11;
            r12 = r11;
          case 4428:
            r11 = r13[71];
            if (!(r11 === r17)) { block = 4450; continue; }
            r11 = r13[72];
            if (!(r11 === r12)) { block = 4450; continue; }
            r14 = r13[73];
            block = 4512; continue;
          case 4450:
            r11 = r19[6];
            r20 = r11.jsx;
            r11 = r19[5];
            r18 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r17;
            r11.children = r12;
            r11 = Reflect.apply(r20, r8, [r18, r11]);
            r4 = 71;
            r13[r4] = r17;
            r4 = 72;
            r13[r4] = r12;
            r4 = 73;
            r13[r4] = r11;
            r14 = r11;
          case 4512:
            r11 = r13[74];
            if (!(r11 === r16)) { block = 4542; continue; }
            r11 = r13[75];
            if (!(r11 === r15)) { block = 4542; continue; }
            r11 = r13[76];
            if (!(r11 === r14)) { block = 4542; continue; }
            r11 = r13[77];
            block = 4640; continue;
          case 4542:
            r12 = r19[6];
            r18 = r12.jsxs;
            r12 = r19[3];
            r17 = r12.View;
            r12 = {style: null, onLayout: null, children: null};
            r19 = r19[45];
            r19 = r19.card;
            r12.style = r19;
            r12.onLayout = r16;
            r19 = [];
            r19[0] = r15;
            r19[1] = r14;
            r12.children = r19;
            r12 = Reflect.apply(r18, r8, [r17, r12]);
            r4 = 74;
            r13[r4] = r16;
            r4 = 75;
            r13[r4] = r15;
            r4 = 76;
            r13[r4] = r14;
            r4 = 77;
            r13[r4] = r12;
            r11 = r12;
          case 4640:
            return r11;
        }
      }
    }, env);
  }

  // F13964 · _temp20
  function make13964(env) {
    return H.capture(function _temp20(arg1) {
      const get_params = arg1.params;
      const get_length = get_params.length;
      return get_length > 0;
    }, env);
  }

  // F13965 · _temp19
  function make13965(env) {
    return H.capture(function _temp19(arg1) {
      return arg1.label;
    }, env);
  }

  // F13966 · _temp18
  function make13966(env) {
    return H.capture(function _temp18(arg1) {
      const get_params = arg1.params;
      const get_filter = get_params.filter;
      const value = env[35];
      const value2 = Reflect.apply(get_filter, get_params, [value]);
      const get_map = value2.map;
      const value3 = env[34];
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F13967 · _temp17
  function make13967(env) {
    return H.capture(function _temp17(arg1) {
      return arg1.durationMs;
    }, env);
  }

  // F13968 · _temp16
  function make13968(env) {
    return H.capture(function _temp16(arg1) {
      const get_animateTo = arg1.animateTo;
      return get_animateTo !== void 0;
    }, env);
  }

  // F13969 · _temp15
  function make13969(env) {
    return H.capture(function _temp15(arg1) {
      const get_params = arg1.params;
      const get_some = get_params.some;
      const value = env[37];
      return Reflect.apply(get_some, get_params, [value]);
    }, env);
  }

  // F13970 · _temp14
  function make13970(env) {
    return H.capture(function _temp14(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2.loop;
      if (r1) {
        r2 = r2.animateTo;
        r0 = void 0;
        r1 = r2 !== r0;
      }
      return r1;
    }, env);
  }

  // F13971 · _temp13
  function make13971(env) {
    return H.capture(function _temp13(arg1) {
      const get_params = arg1.params;
      const get_some = get_params.some;
      const value = env[39];
      return Reflect.apply(get_some, get_params, [value]);
    }, env);
  }

  // F13972 · _temp12
  function make13972(env) {
    return H.capture(function _temp12(arg1) {
      const get_animateTo = arg1.animateTo;
      return get_animateTo !== void 0;
    }, env);
  }

  // F13973 · _temp11
  function make13973(env) {
    return H.capture(function _temp11(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_compileMathExpression = value4.compileMathExpression;
      const get_expr = arg1.expr;
      return get_compileMathExpression(get_expr);
    }, env);
  }

  // F13974 · _temp10
  function make13974(env) {
    return H.capture(function _temp10(arg1) {
      const get_params = arg1.params;
      const get_map = get_params.map;
      const value = env[42];
      return Reflect.apply(get_map, get_params, [value]);
    }, env);
  }

  // F13975 · _temp1
  function make13975(env) {
    return H.capture(function _temp1(arg1) {
      return arg1.initial;
    }, env);
  }

  // F13976 · GenuiPlot
  function make13976(env) {
    return H.capture(function GenuiPlot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[7];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r5 = r2.node;
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r6 = r3[6];
        r7 = r6.jsx;
        r6 = r3[43];
        r3 = {node: null};
        r3.node = r5;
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

  // F13977 · SparklineInner
  function make13977(env) {
    return H.capture(function SparklineInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = H.scope(null);
            r8 = arg1;
            r24 = r6[0];
            r9 = r6[1];
            r7 = r9[7];
            r3 = void 0;
            r7 = Reflect.apply(r24, r3, [r7]);
            r7 = r7.c;
            r0 = 41;
            r7 = Reflect.apply(r7, r3, [r0]);
            r18 = r8.data;
            r5[0] = r18;
            r21 = r8.color;
            r12 = r8.width;
            r13 = r8.height;
            r8 = r9[8];
            r8 = Reflect.apply(r24, r3, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r3, []);
            r20 = r8.colors;
            r8 = r6[2];
            r8 = r8.useId;
            r11 = Reflect.apply(r8, r3, []);
            r8 = r7[0];
            if (!(r8 === r11)) { block = 119; continue; }
            r10 = r7[1];
            block = 210; continue;
          case 119:
            r14 = r7[2];
            r8 = globalThis;
            r16 = H.globalValue("Symbol");
            r15 = r16.for;
            r8 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r15, r16, [r8]);
            if (r14 === r8) { block = 155; continue; }
            r15 = r7[2];
            block = 179; continue;
          case 155:
            r8 = new RegExp("[^a-zA-Z0-9_-]", "g");
            r0 = 2;
            r7[r0] = r8;
            r15 = r8;
          case 179:
            r14 = r11.replace;
            r8 = "";
            r8 = Reflect.apply(r14, r11, [r15, r8]);
            r0 = 0;
            r7[r0] = r11;
            r0 = 1;
            r7[r0] = r8;
            r10 = r8;
          case 210:
            r19 = globalThis;
            r11 = H.globalValue("Math");
            r8 = r11.max;
            r4 = null;
            if (!(r12 == r4)) { block = 232; continue; }
            r12 = 72;
          case 232:
            r0 = 8;
            r11 = Reflect.apply(r8, r11, [r0, r12]);
            r5[1] = r11;
            r12 = H.globalValue("Math");
            r8 = r12.max;
            if (!(r13 == r4)) { block = 263; continue; }
            r13 = 20;
          case 263:
            r2 = 6;
            r12 = Reflect.apply(r8, r12, [r2, r13]);
            r5[2] = r12;
            r8 = r7[3];
            if (!(r8 === r18)) { block = 290; continue; }
            r17 = r7[4];
            block = 327; continue;
          case 290:
            r8 = r9[10];
            r8 = Reflect.apply(r24, r3, [r8]);
            r8 = r8.valueRange;
            r8 = Reflect.apply(r8, r3, [r18]);
            r1 = 3;
            r7[r1] = r18;
            r1 = 4;
            r7[r1] = r8;
            r17 = r8;
          case 327:
            r5[3] = r17;
            if (!r17) { block = 1398; continue; }
            r8 = r18.length;
            r1 = 2;
            if (r8 < r1) { block = 1398; continue; }
            r13 = r17.max;
            r8 = r17.min;
            r16 = r13 - r8;
            if (r16) { block = 372; continue; }
            r16 = 1;
          case 372:
            r5[4] = r16;
            r8 = r7[5];
            if (!(r8 === r12)) { block = 454; continue; }
            r8 = r7[6];
            if (!(r8 === r11)) { block = 454; continue; }
            r8 = r7[7];
            if (!(r8 === r21)) { block = 454; continue; }
            r8 = r7[8];
            if (!(r8 === r20)) { block = 454; continue; }
            r8 = r7[9];
            if (!(r8 === r18)) { block = 454; continue; }
            r13 = r7[10];
            r8 = r17.min;
            if (!(r13 === r8)) { block = 454; continue; }
            r8 = r7[11];
            if (!(r8 === r16)) { block = 454; continue; }
            r14 = r7[12];
            r13 = r7[13];
            r15 = r7[14];
            block = 757; continue;
          case 454:
            r8 = r7[15];
            if (!(r8 === r11)) { block = 481; continue; }
            r22 = r7[16];
            r8 = r18.length;
            if (!(r22 === r8)) { block = 481; continue; }
            r22 = r7[17];
            block = 515; continue;
          case 481:
            r8 = make24743(r5);
            r1 = 15;
            r7[r1] = r11;
            r23 = r18.length;
            r1 = 16;
            r7[r1] = r23;
            r1 = 17;
            r7[r1] = r8;
            r22 = r8;
          case 515:
            r8 = r18.map;
            r23 = Reflect.apply(r8, r18, [r22]);
            r8 = r7[18];
            if (!(r8 === r12)) { block = 560; continue; }
            r22 = r7[19];
            r8 = r17.min;
            if (!(r22 === r8)) { block = 560; continue; }
            r8 = r7[20];
            if (!(r8 === r16)) { block = 560; continue; }
            r22 = r7[21];
            block = 601; continue;
          case 560:
            r5 = make24744(r5);
            r1 = 18;
            r7[r1] = r12;
            r8 = r17.min;
            r1 = 19;
            r7[r1] = r8;
            r1 = 20;
            r7[r1] = r16;
            r1 = 21;
            r7[r1] = r5;
            r22 = r5;
          case 601:
            r8 = r21;
            if (!(r8 == r4)) { block = 613; continue; }
            r8 = r20.accent;
          case 613:
            r5 = r9[10];
            r5 = Reflect.apply(r24, r3, [r5]);
            r5 = r5.buildLinePath;
            r5 = Reflect.apply(r5, r3, [r23, r18, r22]);
            r9 = r9[10];
            r9 = Reflect.apply(r24, r3, [r9]);
            r9 = r9.buildAreaPath;
            r1 = 1.5;
            r25 = r12 - r1;
            r29 = void 0;
            r28 = r23;
            r27 = r18;
            r26 = r22;
            r9 = Reflect.apply(r9, r29, [r28, r27, r26, r25]);
            r1 = 5;
            r7[r1] = r12;
            r7[r2] = r11;
            r2 = 7;
            r7[r2] = r21;
            r7[r0] = r20;
            r0 = 9;
            r7[r0] = r18;
            r17 = r17.min;
            r0 = 10;
            r7[r0] = r17;
            r0 = 11;
            r7[r0] = r16;
            r0 = 12;
            r7[r0] = r5;
            r0 = 13;
            r7[r0] = r8;
            r0 = 14;
            r7[r0] = r9;
            r13 = r8;
            r15 = r9;
            r14 = r5;
          case 757:
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r5 = "genui-spark-";
            r17 = Reflect.apply(r8, r5, [r10]);
            r5 = r7[22];
            if (!(r5 === r13)) { block = 797; continue; }
            r16 = r7[23];
            r8 = r7[24];
            block = 894; continue;
          case 797:
            r18 = r6[6];
            r21 = r18.jsx;
            r9 = r6[4];
            r20 = r9.Stop;
            r5 = {offset: "0", stopColor: null, stopOpacity: 0.24};
            r5.stopColor = r13;
            r5 = Reflect.apply(r21, r3, [r20, r5]);
            r20 = r18.jsx;
            r18 = r9.Stop;
            r9 = {offset: "1", stopColor: null, stopOpacity: 0};
            r9.stopColor = r13;
            r9 = Reflect.apply(r20, r3, [r18, r9]);
            r0 = 22;
            r7[r0] = r13;
            r0 = 23;
            r7[r0] = r5;
            r0 = 24;
            r7[r0] = r9;
            r8 = r9;
            r16 = r5;
          case 894:
            r5 = r7[25];
            if (!(r5 === r17)) { block = 924; continue; }
            r5 = r7[26];
            if (!(r5 === r16)) { block = 924; continue; }
            r5 = r7[27];
            if (!(r5 === r8)) { block = 924; continue; }
            r9 = r7[28];
            block = 1037; continue;
          case 924:
            r22 = r6[6];
            r20 = r22.jsx;
            r21 = r6[4];
            r18 = r21.Defs;
            r5 = {children: null};
            r23 = r22.jsxs;
            r22 = r21.LinearGradient;
            r21 = {id: null, x1: "0", y1: "0", x2: "0", y2: "1", children: null};
            r21.id = r17;
            r24 = [];
            r24[0] = r16;
            r24[1] = r8;
            r21.children = r24;
            r21 = Reflect.apply(r23, r3, [r22, r21]);
            r5.children = r21;
            r5 = Reflect.apply(r20, r3, [r18, r5]);
            r0 = 25;
            r7[r0] = r17;
            r0 = 26;
            r7[r0] = r16;
            r0 = 27;
            r7[r0] = r8;
            r0 = 28;
            r7[r0] = r5;
            r9 = r5;
          case 1037:
            r5 = r7[29];
            if (!(r5 === r15)) { block = 1059; continue; }
            r5 = r7[30];
            if (!(r5 === r10)) { block = 1059; continue; }
            r8 = r7[31];
            block = 1155; continue;
          case 1059:
            r5 = null;
            if (!r15) { block = 1131; continue; }
            r16 = r6[6];
            r18 = r16.jsx;
            r16 = r6[4];
            r17 = r16.Path;
            r16 = {d: null, fill: null};
            r16.d = r15;
            r19 = H.globalValue("HermesInternal");
            r21 = r19.concat;
            r20 = ")";
            r19 = "url(#genui-spark-";
            r19 = Reflect.apply(r21, r19, [r10, r20]);
            r16.fill = r19;
            r5 = Reflect.apply(r18, r3, [r17, r16]);
          case 1131:
            r0 = 29;
            r7[r0] = r15;
            r0 = 30;
            r7[r0] = r10;
            r0 = 31;
            r7[r0] = r5;
            r8 = r5;
          case 1155:
            r5 = r7[32];
            if (!(r5 === r14)) { block = 1177; continue; }
            r5 = r7[33];
            if (!(r5 === r13)) { block = 1177; continue; }
            r10 = r7[34];
            block = 1243; continue;
          case 1177:
            r5 = r6[6];
            r16 = r5.jsx;
            r5 = r6[4];
            r15 = r5.Path;
            r5 = {d: null, fill: "none", stroke: null, strokeWidth: 1.5, strokeLinejoin: "round", strokeLinecap: "round"};
            r5.d = r14;
            r5.stroke = r13;
            r5 = Reflect.apply(r16, r3, [r15, r5]);
            r0 = 32;
            r7[r0] = r14;
            r0 = 33;
            r7[r0] = r13;
            r0 = 34;
            r7[r0] = r5;
            r10 = r5;
          case 1243:
            r5 = r7[35];
            if (!(r5 === r12)) { block = 1289; continue; }
            r5 = r7[36];
            if (!(r5 === r11)) { block = 1289; continue; }
            r5 = r7[37];
            if (!(r5 === r10)) { block = 1289; continue; }
            r5 = r7[38];
            if (!(r5 === r9)) { block = 1289; continue; }
            r5 = r7[39];
            if (!(r5 === r8)) { block = 1289; continue; }
            r5 = r7[40];
            block = 1396; continue;
          case 1289:
            r13 = r6[6];
            r14 = r13.jsxs;
            r6 = r6[4];
            r13 = r6.default;
            r6 = {width: null, height: null, children: null};
            r6.width = r11;
            r6.height = r12;
            r15 = [];
            r15[0] = r9;
            r15[1] = r8;
            r15[2] = r10;
            r6.children = r15;
            r6 = Reflect.apply(r14, r3, [r13, r6]);
            r0 = 35;
            r7[r0] = r12;
            r0 = 36;
            r7[r0] = r11;
            r0 = 37;
            r7[r0] = r10;
            r0 = 38;
            r7[r0] = r9;
            r0 = 39;
            r7[r0] = r8;
            r0 = 40;
            r7[r0] = r6;
            r5 = r6;
          case 1396:
            return r5;
          case 1398:
            return r4;
        }
      }
    }, env);
  }

  // F13978 · GenuiSparkline
  function make13978(env) {
    return H.capture(function GenuiSparkline(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[7];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 5;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r2.data;
            r8 = r2.color;
            r5 = r2.width;
            r6 = r2.height;
            r2 = r4[0];
            if (!(r2 === r8)) { block = 96; continue; }
            r2 = r4[1];
            if (!(r2 === r7)) { block = 96; continue; }
            r2 = r4[2];
            if (!(r2 === r6)) { block = 96; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 96; continue; }
            r2 = r4[4];
            block = 178; continue;
          case 96:
            r9 = r3[6];
            r10 = r9.jsx;
            r9 = r3[44];
            r3 = {data: null, color: null, width: null, height: null};
            r3.data = r7;
            r3.color = r8;
            r3.width = r5;
            r3.height = r6;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 0;
            r4[r0] = r8;
            r0 = 1;
            r4[r0] = r7;
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r2 = r3;
          case 178:
            return r2;
        }
      }
    }, env);
  }

  // F24700 · _t
  function make24700(env) {
    return H.capture(function _t(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r12 = env;
      r1 = arg1;
      r6 = env.p;
      r8 = r6[6];
      r4 = r8.jsxs;
      r5 = r6[3];
      r3 = r5.View;
      r2 = {style: null, children: null};
      r10 = r6[45];
      r7 = r10.legendItem;
      r2.style = r7;
      r9 = r8.jsx;
      r7 = r5.View;
      r5 = {style: null};
      r13 = r10.legendDot;
      r11 = [];
      r11[0] = r13;
      r13 = {backgroundColor: null};
      r14 = r1.color;
      r13.backgroundColor = r14;
      r11[1] = r13;
      r5.style = r11;
      r0 = void 0;
      r7 = Reflect.apply(r9, r0, [r7, r5]);
      r5 = [];
      r5[0] = r7;
      r11 = r8.jsx;
      r7 = r6[5];
      r9 = r7.default;
      r6 = {style: null, numberOfLines: 1, children: null};
      r14 = r10.legendLabel;
      r13 = [];
      r13[0] = r14;
      r14 = {color: null};
      r15 = r12[1];
      r14.color = r15;
      r13[1] = r14;
      r6.style = r13;
      r13 = r1.label;
      r6.children = r13;
      r6 = Reflect.apply(r11, r0, [r9, r6]);
      r5[1] = r6;
      r9 = r1.detail;
      r6 = null;
      if (r9) {
        r9 = r8.jsx;
        r8 = r7.default;
        r7 = {style: null, numberOfLines: 1, children: null};
        r11 = r10.legendValue;
        r10 = [];
        r10[0] = r11;
        r11 = {color: null};
        r12 = r12[0];
        r11.color = r12;
        r10[1] = r11;
        r7.style = r10;
        r10 = r1.detail;
        r7.children = r10;
        r6 = Reflect.apply(r9, r0, [r8, r7]);
      }
      r8 = arg2;
      r5[2] = r6;
      r2.children = r5;
      r7 = r1.label;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r6 = r1.concat;
      r5 = "-";
      r1 = "";
      r1 = Reflect.apply(r6, r1, [r7, r5, r8]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F24701 · _t2
  function make24701(env) {
    return H.capture(function _t2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg2;
      r4 = env;
      r4 = r4[0];
      r6 = r4[0];
      r2 = null;
      r3 = r6 == r2;
      r1 = void 0;
      r4 = void 0;
      if (!(r3)) {
        r6 = r6.points;
        r6 = r6[r5];
        r3 = r6 == r2;
        r4 = void 0;
        if (!(r3)) {
          r4 = r6.label;
        }
      }
      if (!(!(r4 == r2))) {
        r6 = globalThis;
        r6 = H.globalValue("String");
        r0 = 1;
        r5 = r5 + r0;
        r4 = Reflect.apply(r6, r1, [r5]);
      }
      return r4;
    }, env);
  }

  // F24702 · _t6
  function make24702(env) {
    return H.capture(function _t6(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r1 = env;
      r2 = r1[8];
      r5 = r1[5];
      r3 = arg1;
      r4 = r3 - r5;
      r3 = r1[6];
      r3 = r3 - r5;
      if (!(r3)) {
        r3 = 1;
      }
      r3 = r4 / r3;
      r1 = r1[10];
      r1 = r3 * r1;
      r1 = r2 + r1;
      return r1;
    }, env);
  }

  // F24703 · _t8
  function make24703(env) {
    return H.capture(function _t8(arg1) {
      const value = env[12];
      const value2 = value(arg1);
      const get_p = env.p;
      const value3 = get_p[6];
      const get_jsxs = value3.jsxs;
      const value4 = get_p[2];
      const get_default = value4.default;
      const get_Fragment = get_default.Fragment;
      const value5 = {children: null};
      const get_jsx = value3.jsx;
      const value6 = get_p[4];
      const get_Line = value6.Line;
      const value7 = {x1: null, y1: 8, x2: null, y2: null, stroke: null, strokeWidth: 1};
      value7.x1 = value2;
      value7.x2 = value2;
      const value8 = env[9];
      value7.y2 = value8;
      const value9 = env[3];
      const get_border = value9.border;
      value7.stroke = get_border;
      const value10 = get_jsx(get_Line, value7);
      const value11 = [];
      value11[0] = value10;
      const get_jsx2 = value3.jsx;
      const get_Text = value6.Text;
      const value12 = {x: null, y: null, fill: null, fontSize: null, textAnchor: "middle", children: null};
      value12.x = value2;
      const value13 = get_p[12];
      const value14 = value8 + value13;
      const value15 = value14 + 6;
      value12.y = value15;
      const get_textMuted = value9.textMuted;
      value12.fill = get_textMuted;
      value12.fontSize = value13;
      const value16 = get_p[0];
      const value17 = get_p[1];
      const value18 = value17[10];
      const value19 = value16(value18);
      const get_formatTickValue = value19.formatTickValue;
      const value20 = env[4];
      const get_step = value20.step;
      const value21 = get_formatTickValue(arg1, get_step);
      value12.children = value21;
      const value22 = get_jsx2(get_Text, value12);
      value11[1] = value22;
      value5.children = value11;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value23 = Reflect.apply(get_concat, "grid-", [arg1]);
      return get_jsxs(get_Fragment, value5, value23);
    }, env);
  }

  // F24704
  function make24704(env) {
    return H.capture(function fn24704(arg1, arg2) {
      const value = env[11];
      const value2 = value * arg2;
      const get_p = env.p;
      const value3 = get_p[6];
      const get_jsx = value3.jsx;
      const value4 = get_p[4];
      const get_Text = value4.Text;
      const value5 = {x: null, y: null, fill: null, fontSize: null, textAnchor: "end", children: null};
      const value6 = env[7];
      value5.x = value6;
      const get_5 = 3.5;
      const value7 = value / 2;
      const value8 = 8 + value2;
      const value9 = value8 + value7;
      const value10 = value9 + get_5;
      value5.y = value10;
      const value11 = env[3];
      const get_textSecondary = value11.textSecondary;
      value5.fill = get_textSecondary;
      const value12 = get_p[12];
      value5.fontSize = value12;
      const value13 = get_p[0];
      const value14 = get_p[1];
      const value15 = value14[11];
      const value16 = value13(value15);
      const get_fitLabel = value16.fitLabel;
      const value17 = value6 - 10;
      const value18 = get_fitLabel(arg1, value17, value12);
      value5.children = value18;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value19 = Reflect.apply(get_concat, "label-", [arg2]);
      return get_jsx(get_Text, value5, value19);
    }, env);
  }

  // F24705 · _t0
  function make24705(env) {
    return H.capture(function _t0(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const value = env[11];
      const value2 = value * arg2;
      const value3 = value / 2;
      const value4 = 8 + value2;
      const value5 = value4 + value3;
      scope[1] = value5;
      scope[2] = 0;
      scope[3] = 0;
      const value6 = env[0];
      const get_map = value6.map;
      const value7 = make32866(scope);
      return Reflect.apply(get_map, value6, [value7]);
    }, env);
  }

  // F24706 · t4
  function make24706(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r1 = r2[18];
      r5 = r2[5];
      r3 = arg1;
      r4 = r3 - r5;
      r3 = r2[6];
      r3 = r3 - r5;
      if (!(r3)) {
        r3 = 1;
      }
      r3 = r4 / r3;
      r2 = r2[19];
      r2 = r3 * r2;
      r0 = r1 - r2;
      return r0;
    }, env);
  }

  // F24707 · _t1
  function make24707(env) {
    return H.capture(function _t1(arg1) {
      const value = env[22];
      const value2 = value(arg1);
      const get_p = env.p;
      const value3 = get_p[6];
      const get_jsxs = value3.jsxs;
      const value4 = get_p[2];
      const get_default = value4.default;
      const get_Fragment = get_default.Fragment;
      const value5 = {children: null};
      const get_jsx = value3.jsx;
      const value6 = get_p[4];
      const get_Line = value6.Line;
      const value7 = {x1: 42, y1: null, x2: null, y2: null, stroke: null, strokeWidth: 1};
      value7.y1 = value2;
      const value8 = env[17];
      value7.x2 = value8;
      value7.y2 = value2;
      const value9 = env[3];
      const get_border = value9.border;
      value7.stroke = get_border;
      const value10 = get_jsx(get_Line, value7);
      const value11 = [];
      value11[0] = value10;
      const get_jsx2 = value3.jsx;
      const get_Text = value6.Text;
      const value12 = {x: 36, y: null, fill: null, fontSize: null, textAnchor: "end", children: null};
      const get_5 = 3.5;
      const value13 = value2 + get_5;
      value12.y = value13;
      const get_textMuted = value9.textMuted;
      value12.fill = get_textMuted;
      const value14 = get_p[12];
      value12.fontSize = value14;
      const value15 = get_p[0];
      const value16 = get_p[1];
      const value17 = value16[10];
      const value18 = value15(value17);
      const get_formatTickValue = value18.formatTickValue;
      const value19 = env[4];
      const get_step = value19.step;
      const value20 = get_formatTickValue(arg1, get_step);
      value12.children = value20;
      const value21 = get_jsx2(get_Text, value12);
      value11[1] = value21;
      value5.children = value11;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value22 = Reflect.apply(get_concat, "grid-", [arg1]);
      return get_jsxs(get_Fragment, value5, value22);
    }, env);
  }

  // F24708
  function make24708(env) {
    return H.capture(function fn24708(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r11 = env;
      r9 = arg2;
      r4 = r11[21];
      r4 = r9 % r4;
      r0 = 0;
      if (!(!(r4 === r0))) {
        r8 = arg1;
        r10 = r11[20];
        r4 = r10 * r9;
        r0 = 42;
        r1 = r0 + r4;
        r0 = 2;
        r0 = r10 / r0;
        r4 = env.p;
        r5 = r4[6];
        r7 = r5.jsx;
        r5 = r4[4];
        r6 = r5.Text;
        r5 = {x: null, y: 195, fill: null, fontSize: null, textAnchor: "middle", children: null};
        r0 = r1 + r0;
        r5.x = r0;
        r11 = r11[3];
        r11 = r11.textMuted;
        r5.fill = r11;
        r3 = r4[12];
        r5.fontSize = r3;
        r11 = r4[0];
        r4 = r4[1];
        r4 = r4[11];
        r2 = void 0;
        r4 = Reflect.apply(r11, r2, [r4]);
        r4 = r4.fitLabel;
        r0 = 6;
        r0 = r10 - r0;
        r4 = Reflect.apply(r4, r2, [r8, r0, r3]);
        r5.children = r4;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r8 = r4.concat;
        r4 = "label-";
        r4 = Reflect.apply(r8, r4, [r9]);
        r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
        return r4;
      }
      r2 = null;
      return r2;
    }, env);
  }

  // F24709 · _t10
  function make24709(env) {
    return H.capture(function _t10(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const value = env[20];
      const value2 = value * arg2;
      const value3 = 42 + value2;
      const value4 = value / 2;
      const value5 = value3 + value4;
      scope[1] = value5;
      scope[2] = 0;
      scope[3] = 0;
      const value6 = env[0];
      const get_map = value6.map;
      const value7 = make32867(scope);
      return Reflect.apply(get_map, value6, [value7]);
    }, env);
  }

  // F24710 · _t12
  function make24710(env) {
    return H.capture(function _t12(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r1 = r2[9];
      r5 = r2[5];
      r3 = arg1;
      r4 = r3 - r5;
      r3 = r2[4];
      r3 = r3 - r5;
      if (!(r3)) {
        r3 = 1;
      }
      r3 = r4 / r3;
      r2 = r2[11];
      r2 = r3 * r2;
      r0 = r1 - r2;
      return r0;
    }, env);
  }

  // F24711 · t13
  function make24711(env) {
    return H.capture(function t13(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_pickColor = value4.pickColor;
      const get_color = arg1.color;
      const value5 = env[0];
      const value6 = get_pickColor(get_color, arg2, value5, value5);
      const value7 = get_p[6];
      const get_jsxs = value7.jsxs;
      const value8 = get_p[4];
      const get_LinearGradient = value8.LinearGradient;
      const value9 = {id: null, x1: "0", y1: "0", x2: "0", y2: "1", children: null};
      const value10 = env[2];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value11 = Reflect.apply(get_concat, "genui-area-", [value10, "-", arg2]);
      value9.id = value11;
      const get_jsx = value7.jsx;
      const get_Stop = value8.Stop;
      const value12 = {offset: "0", stopColor: null, stopOpacity: 0.28};
      value12.stopColor = value6;
      const value13 = get_jsx(get_Stop, value12);
      const value14 = [];
      value14[0] = value13;
      const get_jsx2 = value7.jsx;
      const get_Stop2 = value8.Stop;
      const value15 = {offset: "1", stopColor: null, stopOpacity: 0.01};
      value15.stopColor = value6;
      const value16 = get_jsx2(get_Stop2, value15);
      value14[1] = value16;
      value9.children = value14;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value17 = Reflect.apply(get_concat2, "gradient-", [arg2]);
      return get_jsxs(get_LinearGradient, value9, value17);
    }, env);
  }

  // F24712
  function make24712(env) {
    return H.capture(function fn24712(arg1) {
      const value = env[12];
      const value2 = value(arg1);
      const get_p = env.p;
      const value3 = get_p[6];
      const get_jsxs = value3.jsxs;
      const value4 = get_p[2];
      const get_default = value4.default;
      const get_Fragment = get_default.Fragment;
      const value5 = {children: null};
      const get_jsx = value3.jsx;
      const value6 = get_p[4];
      const get_Line = value6.Line;
      const value7 = {x1: 42, y1: null, x2: null, y2: null, stroke: null, strokeWidth: 1};
      value7.y1 = value2;
      const value8 = env[7];
      value7.x2 = value8;
      value7.y2 = value2;
      const value9 = env[1];
      const get_border = value9.border;
      value7.stroke = get_border;
      const value10 = get_jsx(get_Line, value7);
      const value11 = [];
      value11[0] = value10;
      const get_jsx2 = value3.jsx;
      const get_Text = value6.Text;
      const value12 = {x: 36, y: null, fill: null, fontSize: null, textAnchor: "end", children: null};
      const get_5 = 3.5;
      const value13 = value2 + get_5;
      value12.y = value13;
      const get_textMuted = value9.textMuted;
      value12.fill = get_textMuted;
      const value14 = get_p[12];
      value12.fontSize = value14;
      const value15 = get_p[0];
      const value16 = get_p[1];
      const value17 = value16[10];
      const value18 = value15(value17);
      const get_formatTickValue = value18.formatTickValue;
      const value19 = env[8];
      const get_step = value19.step;
      const value20 = get_formatTickValue(arg1, get_step);
      value12.children = value20;
      const value21 = get_jsx2(get_Text, value12);
      value11[1] = value21;
      value5.children = value11;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value22 = Reflect.apply(get_concat, "grid-", [arg1]);
      return get_jsxs(get_Fragment, value5, value22);
    }, env);
  }

  // F24713 · _t14
  function make24713(env) {
    return H.capture(function _t14(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r13 = env;
      r9 = arg2;
      r4 = r13[13];
      r4 = r9 % r4;
      r0 = 0;
      if (!(!(r4 === r0))) {
        r5 = r13[3];
        r4 = r5.length;
        r0 = 1;
        if (!(r4 <= r0)) {
          r4 = r13[10];
          r4 = r4 * r9;
          r5 = r5.length;
          r0 = r5 - r0;
          r1 = r4 / r0;
        } else {
          r4 = r13[10];
          r0 = 2;
          r1 = r4 / r0;
        }
        r11 = arg1;
        r4 = env.p;
        r5 = r4[6];
        r7 = r5.jsx;
        r5 = r4[4];
        r6 = r5.Text;
        r5 = {x: null, y: 195, fill: null, fontSize: null, textAnchor: "middle", children: null};
        r0 = 42;
        r0 = r0 + r1;
        r5.x = r0;
        r8 = r13[1];
        r8 = r8.textMuted;
        r5.fill = r8;
        r3 = r4[12];
        r5.fontSize = r3;
        r8 = r4[0];
        r4 = r4[1];
        r4 = r4[11];
        r2 = void 0;
        r4 = Reflect.apply(r8, r2, [r4]);
        r10 = r4.fitLabel;
        r4 = globalThis;
        r12 = H.globalValue("Math");
        r8 = r12.max;
        r13 = r13[14];
        r0 = 6;
        r1 = r13 - r0;
        r0 = 24;
        r8 = Reflect.apply(r8, r12, [r0, r1]);
        r8 = Reflect.apply(r10, r2, [r11, r8, r3]);
        r5.children = r8;
        r4 = H.globalValue("HermesInternal");
        r8 = r4.concat;
        r4 = "label-";
        r4 = Reflect.apply(r8, r4, [r9]);
        r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
        return r4;
      }
      r2 = null;
      return r2;
    }, env);
  }

  // F24714
  function make24714(env) {
    return H.capture(function fn24714(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r13 = env;
      r5 = H.scope(env);
      r4 = arg1;
      r5[0] = r4;
      r7 = arg2;
      r6 = env.p;
      r3 = r6[0];
      r2 = r6[1];
      r8 = r2[10];
      r1 = void 0;
      r8 = Reflect.apply(r3, r1, [r8]);
      r10 = r8.pickColor;
      r21 = r4.color;
      r8 = r13[0];
      r22 = void 0;
      r20 = r7;
      r19 = r8;
      r18 = r8;
      r10 = Reflect.apply(r10, r22, [r21, r20, r19, r18]);
      r9 = r4.points;
      r8 = r9.map;
      r5 = make32868(r5);
      r8 = Reflect.apply(r8, r9, [r5]);
      r9 = r4.points;
      r5 = r9.map;
      r4 = r6[19];
      r5 = Reflect.apply(r5, r9, [r4]);
      r4 = r2[10];
      r4 = Reflect.apply(r3, r1, [r4]);
      r9 = r4.buildLinePath;
      r4 = r13[12];
      r11 = Reflect.apply(r9, r1, [r8, r5, r4]);
      r14 = "";
      r0 = 0;
      if (!(!(r7 === r0))) {
        r2 = r2[10];
        r2 = Reflect.apply(r3, r1, [r2]);
        r3 = r2.buildAreaPath;
        r18 = r13[6];
        r22 = void 0;
        r21 = r8;
        r20 = r5;
        r19 = r4;
        r14 = Reflect.apply(r3, r22, [r21, r20, r19, r18]);
      }
      r8 = r6[6];
      r5 = r8.jsxs;
      r2 = r6[2];
      r2 = r2.default;
      r4 = r2.Fragment;
      r9 = null;
      if (r14) {
        r12 = r8.jsx;
        r2 = r6[4];
        r3 = r2.Path;
        r2 = {d: null, fill: null};
        r2.d = r14;
        r21 = r13[2];
        r13 = globalThis;
        r13 = H.globalValue("HermesInternal");
        r16 = r13.concat;
        r18 = ")";
        r20 = "-";
        r22 = "url(#genui-area-";
        r19 = r7;
        r13 = Reflect.apply(r16, r22, [r21, r20, r19, r18]);
        r2.fill = r13;
        r9 = Reflect.apply(r12, r1, [r3, r2]);
      }
      r3 = {children: null};
      r2 = [];
      r2[0] = r9;
      r9 = r8.jsx;
      r6 = r6[4];
      r8 = r6.Path;
      r6 = {d: null, fill: "none", stroke: null, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round"};
      r6.d = r11;
      r6.stroke = r10;
      r6 = Reflect.apply(r9, r1, [r8, r6]);
      r2[1] = r6;
      r3.children = r2;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r6 = r2.concat;
      r2 = "series-";
      r2 = Reflect.apply(r6, r2, [r7]);
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F24715
  function make24715(env) {
    return H.capture(function fn24715(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[10];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r4 = r2.isFiniteNumber;
      r2 = r3.value;
      r2 = Reflect.apply(r4, r1, [r2]);
      if (r2) {
        r3 = r3.value;
        r0 = 0;
        r2 = r3 > r0;
      }
      return r2;
    }, env);
  }

  // F24716
  function make24716(env) {
    return H.capture(function fn24716(arg1, arg2) {
      const get_value = arg2.value;
      return arg1 + get_value;
    }, env);
  }

  // F24717
  function make24717(env) {
    return H.capture(function fn24717(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = arg1;
      r5 = r4.value;
      r2 = r3[1];
      r2 = r5 / r2;
      r1 = r3[6];
      r0 = r2 * r1;
      r2 = {point: null, color: null, length: null, offset: null};
      r2.point = r4;
      r4 = r4.color;
      r1 = null;
      if (!(!(r4 == r1))) {
        r10 = arg2;
        r5 = env.p;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[10];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r5.pickColor;
        r5 = r3[0];
        r12 = void 0;
        r11 = void 0;
        r9 = r5;
        r8 = r5;
        r4 = Reflect.apply(r6, r12, [r11, r10, r9, r8]);
      }
      r2.color = r4;
      r2.length = r0;
      r1 = r3[7];
      r2.offset = r1;
      r0 = r1 + r0;
      r3[7] = r0;
      return r2;
    }, env);
  }

  // F24718
  function make24718(env) {
    return H.capture(function fn24718(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[4];
      const get_Circle = value2.Circle;
      const value3 = {cx: null, cy: null, r: null, fill: "none", stroke: null, strokeWidth: null, strokeDasharray: null, strokeDashoffset: null, transform: null};
      const value4 = env[4];
      value3.cx = value4;
      const value5 = env[5];
      value3.cy = value5;
      const value6 = env[3];
      value3.r = value6;
      const get_color = arg1.color;
      value3.stroke = get_color;
      const value7 = env[2];
      value3.strokeWidth = value7;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_length = arg1.length;
      const get_5 = 0.5;
      const value8 = Reflect.apply(get_max, global_Math, [get_5, get_length]);
      const global_Math2 = H.globalValue("Math");
      const get_max2 = global_Math2.max;
      const value9 = env[6];
      const get_length2 = arg1.length;
      const value10 = value9 - get_length2;
      const value11 = Reflect.apply(get_max2, global_Math2, [get_5, value10]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value12 = Reflect.apply(get_concat, "", [value8, " ", value11]);
      value3.strokeDasharray = value12;
      const get_offset = arg1.offset;
      const value13 = -get_offset;
      value3.strokeDashoffset = value13;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value14 = Reflect.apply(get_concat2, "rotate(-90 ", [value4, " ", value5, ")"]);
      value3.transform = value14;
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      const value15 = Reflect.apply(get_concat3, "arc-", [arg2]);
      return get_jsx(get_Circle, value3, value15);
    }, env);
  }

  // F24719 · _t16
  function make24719(env) {
    return H.capture(function _t16(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = env;
      r5 = arg1;
      r4 = r6[3];
      r0 = 0;
      r2 = r4 > r0;
      if (r2) {
        r3 = r5.value;
        r3 = r3 / r4;
        r1 = 100;
        r0 = r3 * r1;
      }
      r3 = {label: null, color: null, detail: null};
      r4 = r5.label;
      r3.label = r4;
      r4 = r5.color;
      r2 = null;
      if (!(!(r4 == r2))) {
        r12 = arg2;
        r7 = env.p;
        r8 = r7[0];
        r7 = r7[1];
        r7 = r7[10];
        r2 = void 0;
        r7 = Reflect.apply(r8, r2, [r7]);
        r8 = r7.pickColor;
        r11 = r6[2];
        r10 = r6[1];
        r14 = void 0;
        r13 = void 0;
        r4 = Reflect.apply(r8, r14, [r13, r12, r11, r10]);
      }
      r3.color = r4;
      r4 = env.p;
      r7 = r4[0];
      r6 = r4[1];
      r6 = r6[10];
      r2 = void 0;
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.formatCompact;
      r5 = r5.value;
      r9 = Reflect.apply(r6, r2, [r5]);
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[10];
      r4 = Reflect.apply(r5, r2, [r4]);
      r5 = r4.trimZeros;
      r4 = r0.toFixed;
      r1 = 1;
      r4 = Reflect.apply(r4, r0, [r1]);
      r11 = Reflect.apply(r5, r2, [r4]);
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r7 = r4.concat;
      r10 = "%";
      r12 = " · ";
      r14 = "";
      r13 = r9;
      r4 = Reflect.apply(r7, r14, [r13, r12, r11, r10]);
      r3.detail = r4;
      return r3;
    }, env);
  }

  // F24720 · _t19
  function make24720(env) {
    return H.capture(function _t19(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = arg1;
      r7 = arg2;
      r5 = r4.label;
      if (!(r5)) {
        r8 = r3[0];
        r6 = {index: null};
        r0 = 1;
        r2 = r7 + r0;
        r6.index = r2;
        r2 = "genui.chartSeries";
        r1 = void 0;
        r5 = Reflect.apply(r8, r1, [r2, r6]);
      }
      r2 = {label: null, color: null};
      r2.label = r5;
      r5 = env.p;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[10];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r6 = r5.pickColor;
      r12 = r4.color;
      r10 = r3[2];
      r9 = r3[1];
      r13 = void 0;
      r11 = r7;
      r3 = Reflect.apply(r6, r13, [r12, r11, r10, r9]);
      r2.color = r3;
      return r2;
    }, env);
  }

  // F24721
  function make24721(env) {
    return H.capture(function fn24721(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r1 = env;
      r4 = arg1;
      r3 = r1[1];
      r2 = r4.name;
      r5 = r1[0];
      r1 = arg2;
      r1 = r5[r1];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r4.initial;
      }
      r3[r2] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24722 · sampleVariant
  function make24722(env) {
    return H.capture(function sampleVariant(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r8 = arg1;
            r12 = arg2;
            r7 = env.p;
            r10 = H.scope(null);
            r6 = arg3;
            r10[0] = r6;
            r6 = {};
            r10[1] = r6;
            r11 = r12.forEach;
            r10 = make24721(r10);
            r10 = Reflect.apply(r11, r12, [r10]);
            r2 = 1;
            r4 = 96;
            r3 = 95;
            r5 = void 0;
            r0 = 0;
          case 59:
            r10 = r9[1];
            r11 = r9[4];
            r1 = r11 * r0;
            r1 = r1 / r3;
            r11 = r10 + r1;
            r10 = {};
            r14 = r10;
            r13 = r6;
            r12 = H.spread(r14, r13);
            H.own(r10, "x", r11);
            r10 = Reflect.apply(r8, r5, [r10]);
            r12 = r7[0];
            r11 = r7[1];
            r11 = r11[10];
            r11 = Reflect.apply(r12, r5, [r11]);
            r11 = r11.isFiniteNumber;
            r11 = Reflect.apply(r11, r5, [r10]);
            r1 = r0;
            if (!r11) { block = 160; continue; }
            r11 = r9[2];
            if (!(r10 < r11)) { block = 148; continue; }
            r9[2] = r10;
          case 148:
            r11 = r9[3];
            if (!(r10 > r11)) { block = 160; continue; }
            r9[3] = r10;
          case 160:
            r0 = r1 + r2;
            if (r0 < r4) { block = 59; continue; }
            return r5;
        }
      }
    }, env);
  }

  // F24723
  function make24723(env) {
    return H.capture(function fn24723(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r2 = H.scope(env);
              r4 = arg1;
              r2[0] = r4;
              r0 = void 0;
              r1 = void 0;
              r9 = void 0;
              r8 = void 0;
              r6 = r5[0];
              r3 = arg2;
              r3 = r6[r3];
              r2[1] = r3;
              if (r3) { block = 41; continue; }
              return r0;
            case 41:
              handler = -1;
              r10 = r4.params;
              r7 = r10.map;
              r6 = make32869(r0);
              r10 = Reflect.apply(r7, r10, [r6]);
              r2[2] = r10;
              r7 = r5[5];
              r6 = r4.params;
              r6 = Reflect.apply(r7, r0, [r3, r6, r10]);
              r7 = r4.params;
              r6 = r7.forEach;
              r2 = make32870(r2);
              r2 = Reflect.apply(r6, r7, [r2]);
              r2 = r4.params;
              r6 = r2.length;
              r2 = 1;
              if (!(r6 > r2)) { block = 333; continue; }
              r2 = [];
              r6 = [];
              r2[0] = r6;
              r1 = r2;
              r2 = r4.params;
              r7 = r2;
              r6 = H.begin(r7);
            case 152:
              handler = -1;
              r10 = r7;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r11 = r6;
              if (r11 === r0) { block = 284; continue; }
              handler = 277;
              r9 = r10;
              r8 = [];
              r12 = r1;
              r10 = r12;
              r11 = H.begin(r10);
            case 182:
              handler = 277;
              r12 = r10;
              step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
              r12 = r11;
              if (r12 === r0) { block = 272; continue; }
              handler = 265;
              r15 = r8;
              r14 = r15.push;
              r13 = [];
              r21 = r13;
              r20 = r17;
              r19 = 0;
              r18 = H.append(r21, r20, r19);
              r16 = r9;
              r12 = r16.min;
              H.own(r13, r18, r12, true);
              r12 = [];
              r21 = r12;
              r20 = r17;
              r17 = H.append(r21, r20, r19);
              r16 = r16.max;
              H.own(r12, r17, r16, true);
              r12 = Reflect.apply(r14, r15, [r13, r12]);
              block = 182; continue;
            case 265:
              handler = 277;
              r10 = caught;
              H.close(r11, true);
              throw r10;
            case 272:
              handler = 277;
              r1 = r8;
              block = 152; continue;
            case 277:
              handler = -1;
              r2 = caught;
              H.close(r6, true);
              throw r2;
            case 284:
              handler = -1;
              r6 = r1;
              r1 = r6;
              r2 = H.begin(r1);
            case 293:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 333; continue; }
              handler = 326;
              r7 = r5[5];
              r6 = r4.params;
              r6 = Reflect.apply(r7, r0, [r3, r6, r8]);
              block = 293; continue;
            case 326:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 333:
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

  // F24724
  function make24724(env) {
    return H.capture(function fn24724() {
      const get_p = env.p;
      const value = get_p[3];
      const get_PanResponder = value.PanResponder;
      const get_create = get_PanResponder.create;
      const value2 = {onStartShouldSetPanResponder: null, onMoveShouldSetPanResponder: null, onPanResponderGrant: null, onPanResponderMove: null};
      value2.onStartShouldSetPanResponder = make32871(void 0);
      value2.onMoveShouldSetPanResponder = make32872(void 0);
      value2.onPanResponderGrant = make32873(env);
      value2.onPanResponderMove = make32874(env);
      return Reflect.apply(get_create, get_PanResponder, [value2]);
    }, env);
  }

  // F24725 · nudge
  function make24725(env) {
    return H.capture(function nudge(arg1) {
    }, env);
  }

  // F24726 · onLayout
  function make24726(env) {
    return H.capture(function onLayout(arg1) {
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      const value = Reflect.apply(get_round, global_Math, [get_width]);
      const value2 = env[2];
      value2.current = value;
      const value3 = env[1];
      const get_report = value3.report;
      Reflect.apply(get_report, value3, [value]);
      return void 0;
    }, env);
  }

  // F24727 · onAccessibilityAction
  function make24727(env) {
    return H.capture(function onAccessibilityAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = r3[8];
      r5 = arg1;
      r5 = r5.nativeEvent;
      r6 = r5.actionName;
      r0 = -1;
      r5 = "increment";
      if (!(!(r6 === r5))) {
        r0 = 1;
      }
      if (!(typeof r4 === "function")) {
        r11 = "Trying to call a non-function";
        r4 = H.invalid(r11);
      }
      r5 = r3[4];
      r4 = r5.current;
      r6 = env.p;
      r7 = r6[0];
      r6 = r6[1];
      r6 = r6[10];
      r2 = void 0;
      r6 = Reflect.apply(r7, r2, [r6]);
      r8 = r6.clamp;
      r6 = r3[3];
      r6 = r6.current;
      r7 = r3[7];
      r0 = r0 * r7;
      r7 = r6 + r0;
      r3 = r3[0];
      r6 = r3.min;
      r3 = r3.max;
      r3 = Reflect.apply(r8, r2, [r7, r6, r3]);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r2;
    }, env);
  }

  // F24728 · t11
  function make24728(env) {
    return H.capture(function t11() {
      return env[5];
    }, env);
  }

  // F24729 · t12
  function make24729(env) {
    return H.capture(function t12() {
      const value = env[7];
      const value2 = env[5];
      value(value2);
      return void 0;
    }, env);
  }

  // F24730 · _t25
  function make24730(env) {
    return H.capture(function _t25(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_params = arg1.params;
      const get_map = get_params.map;
      const value = make32875(scope);
      return Reflect.apply(get_map, get_params, [value]);
    }, env);
  }

  // F24731 · t20
  function make24731(env) {
    return H.capture(function t20() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[8];
      if (!(r3)) {
        r4 = r2[7];
        r3 = r2[5];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r2[9];
        r1 = true;
        r3 = Reflect.apply(r3, r0, [r1]);
        return r0;
      }
      r3 = r2[9];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[7];
      r2 = r2[5];
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F24732 · t21
  function make24732(env) {
    return H.capture(function t21() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = r2[8];
      if (!(r3)) {
        r1 = void 0;
        return r1;
      }
      r4 = H.scope(env);
      r3 = globalThis;
      r6 = H.globalValue("Date");
      r5 = r6.now;
      r5 = Reflect.apply(r5, r6, []);
      r4[0] = r5;
      r9 = r2[4];
      r7 = r9.some;
      r5 = env.p;
      r6 = r5[36];
      r6 = Reflect.apply(r7, r9, [r6]);
      r4[1] = r6;
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r8 = r9.flatMap;
      r5 = r5[33];
      r11 = Reflect.apply(r8, r9, [r5]);
      r5 = [200];
      r10 = 1;
      r12 = r5;
      r0 = H.append(r12, r11, r10);
      r12 = r6;
      r11 = r5;
      r10 = r7;
      r5 = Reflect.apply(r12, r10, r11);
      r4[2] = r5;
      r5 = make32876(r4);
      r4[3] = r5;
      r4 = r2[10];
      r3 = H.globalValue("requestAnimationFrame");
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r5]);
      r4.current = r3;
      r2 = make32877(r2);
      return r2;
    }, env);
  }

  // F24733 · _t28
  function make24733(env) {
    return H.capture(function _t28(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r7 = arg1;
            r9 = arg2;
            r5 = r6[11];
            r11 = r5[r9];
            if (r11) { block = 105; continue; }
            r5 = {values: null, kind: null, color: null};
            r8 = [];
            r5.values = r8;
            r8 = r7.kind;
            r5.kind = r8;
            r8 = env.p;
            r10 = r8[0];
            r8 = r8[1];
            r8 = r8[10];
            r3 = void 0;
            r8 = Reflect.apply(r10, r3, [r8]);
            r12 = r8.pickColor;
            r19 = r7.color;
            r8 = r6[1];
            r20 = void 0;
            r18 = r9;
            r17 = r8;
            r16 = r8;
            r8 = Reflect.apply(r12, r20, [r19, r18, r17, r16]);
            r5.color = r8;
            return r5;
          case 105:
            r5 = globalThis;
            r10 = H.globalValue("Math");
            r8 = r10.max;
            r13 = H.globalValue("Math");
            r12 = r13.min;
            r15 = H.globalValue("Math");
            r14 = r15.round;
            r5 = r6[2];
            r5 = Reflect.apply(r14, r15, [r5]);
            r2 = 300;
            r5 = Reflect.apply(r12, r13, [r2, r5]);
            r2 = 120;
            r8 = Reflect.apply(r8, r10, [r2, r5]);
            r13 = r7.params;
            r5 = r6[14];
            r5 = r5[r9];
            r3 = null;
            if (!(r5 == r3)) { block = 194; continue; }
            r5 = [];
          case 194:
            r10 = H.scope(null);
            r10[0] = r5;
            r5 = {};
            r10[1] = r5;
            r12 = r13.forEach;
            r10 = make24721(r10);
            r10 = Reflect.apply(r12, r13, [r10]);
            r10 = [];
            r0 = 0;
            r4 = r0 < r8;
            r2 = 1;
            r3 = void 0;
            if (!r4) { block = 323; continue; }
          case 243:
            r13 = r6[12];
            r12 = r13.min;
            r14 = r13.max;
            r13 = r13.min;
            r13 = r14 - r13;
            r1 = r8 - r2;
            r1 = r0 / r1;
            r1 = r13 * r1;
            r14 = r12 + r1;
            r13 = r10.push;
            r12 = {};
            r19 = r12;
            r18 = r5;
            r15 = H.spread(r19, r18);
            H.own(r12, "x", r14);
            r12 = Reflect.apply(r11, r3, [r12]);
            r12 = Reflect.apply(r13, r10, [r12]);
            r0 = r0 + r2;
            if (r0 < r8) { block = 243; continue; }
          case 323:
            r8 = env.p;
            r5 = {values: null, kind: null, color: null};
            r5.values = r10;
            r10 = r7.kind;
            r5.kind = r10;
            r10 = r8[0];
            r8 = r8[1];
            r8 = r8[10];
            r8 = Reflect.apply(r10, r3, [r8]);
            r8 = r8.pickColor;
            r19 = r7.color;
            r6 = r6[1];
            r20 = void 0;
            r18 = r9;
            r17 = r6;
            r16 = r6;
            r6 = Reflect.apply(r8, r20, [r19, r18, r17, r16]);
            r5.color = r6;
            return r5;
        }
      }
    }, env);
  }

  // F24734 · yFor
  function make24734(env) {
    return H.capture(function yFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = env;
      r4 = r3[13];
      r2 = r3[17];
      if (!(r4)) {
        r1 = r2;
      } else {
        r4 = arg1;
        r6 = r3[20];
        r5 = r4 - r6;
        r4 = r3[21];
        r4 = r4 - r6;
        if (!(r4)) {
          r4 = 1;
        }
        r4 = r5 / r4;
        r3 = r3[19];
        r3 = r4 * r3;
        r1 = r2 - r3;
      }
      return r1;
    }, env);
  }

  // F24735
  function make24735(env) {
    return H.capture(function fn24735(arg1, arg2) {
      const value = env[12];
      const get_min = value.min;
      const get_max = value.max;
      const get_min2 = value.min;
      const value2 = get_max - get_min2;
      const value3 = value2 * arg2;
      const value4 = value3 / 4;
      return get_min + value4;
    }, env);
  }

  // F24736
  function make24736(env) {
    return H.capture(function fn24736(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_LinearGradient = value2.LinearGradient;
      const value3 = {id: null, x1: "0", y1: "0", x2: "0", y2: "1", children: null};
      const value4 = env[3];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "genui-plot-", [value4, "-", arg2]);
      value3.id = value5;
      const get_jsx = value.jsx;
      const get_Stop = value2.Stop;
      const value6 = {offset: "0", stopColor: null, stopOpacity: 0.26};
      const get_color = arg1.color;
      value6.stopColor = get_color;
      const value7 = get_jsx(get_Stop, value6);
      const value8 = [];
      value8[0] = value7;
      const get_jsx2 = value.jsx;
      const get_Stop2 = value2.Stop;
      const value9 = {offset: "1", stopColor: null, stopOpacity: 0.01};
      const get_color2 = arg1.color;
      value9.stopColor = get_color2;
      const value10 = get_jsx2(get_Stop2, value9);
      value8[1] = value10;
      value3.children = value8;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value11 = Reflect.apply(get_concat2, "plot-gradient-", [arg2]);
      return get_jsxs(get_LinearGradient, value3, value11);
    }, env);
  }

  // F24737
  function make24737(env) {
    return H.capture(function fn24737(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r11 = env;
      r3 = r11[22];
      if (!(typeof r3 === "function")) {
        r18 = "Trying to call a non-function";
        r3 = H.invalid(r18);
      }
      r8 = arg1;
      r3 = r11[13];
      r1 = r11[17];
      if (!(r3)) {
        r2 = r1;
      } else {
        r5 = r11[20];
        r4 = r8 - r5;
        r3 = r11[21];
        r3 = r3 - r5;
        if (!(r3)) {
          r3 = 1;
        }
        r4 = r4 / r3;
        r3 = r11[19];
        r3 = r4 * r3;
        r2 = r1 - r3;
      }
      r12 = env.p;
      r9 = r12[6];
      r6 = r9.jsxs;
      r3 = r12[2];
      r3 = r3.default;
      r5 = r3.Fragment;
      r4 = {children: null};
      r14 = r9.jsx;
      r7 = r12[4];
      r10 = r7.Line;
      r3 = {x1: 44, y1: null, x2: null, y2: null, stroke: null, strokeWidth: 1};
      r3.y1 = r2;
      r1 = r11[16];
      r3.x2 = r1;
      r3.y2 = r2;
      r13 = r11[0];
      r15 = r13.border;
      r3.stroke = r15;
      r1 = void 0;
      r10 = Reflect.apply(r14, r1, [r10, r3]);
      r3 = [];
      r3[0] = r10;
      r10 = r9.jsx;
      r9 = r7.Text;
      r7 = {x: 38, y: null, fill: null, fontSize: null, textAnchor: "end", children: null};
      r0 = 3.5;
      r0 = r2 + r0;
      r7.y = r0;
      r13 = r13.textMuted;
      r7.fill = r13;
      r2 = r12[12];
      r7.fontSize = r2;
      r13 = r12[0];
      r12 = r12[1];
      r12 = r12[10];
      r12 = Reflect.apply(r13, r1, [r12]);
      r12 = r12.formatTickValue;
      r11 = r11[15];
      r11 = r11.step;
      r11 = Reflect.apply(r12, r1, [r8, r11]);
      r7.children = r11;
      r7 = Reflect.apply(r10, r1, [r9, r7]);
      r3[1] = r7;
      r4.children = r3;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r7 = r3.concat;
      r3 = "plot-y-";
      r3 = Reflect.apply(r7, r3, [r8]);
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F24738
  function make24738(env) {
    return H.capture(function fn24738(arg1, arg2) {
      const value = env[18];
      const value2 = value * arg2;
      const value3 = value2 / 4;
      const value4 = 44 + value3;
      const get_p = env.p;
      const value5 = get_p[6];
      const get_jsxs = value5.jsxs;
      const value6 = get_p[2];
      const get_default = value6.default;
      const get_Fragment = get_default.Fragment;
      const value7 = {children: null};
      const get_jsx = value5.jsx;
      const value8 = get_p[4];
      const get_Line = value8.Line;
      const value9 = {x1: null, y1: 10, x2: null, y2: null, stroke: null, strokeWidth: 1, opacity: 0.5};
      value9.x1 = value4;
      value9.x2 = value4;
      const value10 = env[17];
      value9.y2 = value10;
      const value11 = env[0];
      const get_border = value11.border;
      value9.stroke = get_border;
      const value12 = get_jsx(get_Line, value9);
      const value13 = [];
      value13[0] = value12;
      const get_jsx2 = value5.jsx;
      const get_Text = value8.Text;
      const value14 = {x: null, y: 215, fill: null, fontSize: null, textAnchor: "middle", children: null};
      value14.x = value4;
      const get_textMuted = value11.textMuted;
      value14.fill = get_textMuted;
      const value15 = get_p[12];
      value14.fontSize = value15;
      const value16 = get_p[0];
      const value17 = get_p[1];
      const value18 = value17[10];
      const value19 = value16(value18);
      const get_trimZeros = value19.trimZeros;
      const get_toFixed = arg1.toFixed;
      const value20 = Reflect.apply(get_toFixed, arg1, [2]);
      const value21 = get_trimZeros(value20);
      value14.children = value21;
      const value22 = get_jsx2(get_Text, value14);
      value13[1] = value22;
      value7.children = value13;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value23 = Reflect.apply(get_concat, "plot-x-", [arg2]);
      return get_jsxs(get_Fragment, value7, value23);
    }, env);
  }

  // F24739
  function make24739(env) {
    return H.capture(function fn24739(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r7 = H.scope(env);
      r9 = arg1;
      r7[0] = r9;
      r8 = arg2;
      r7[1] = r8;
      r3 = r9.values;
      r3 = r3.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r5 = r9.values;
        r4 = r5.map;
        r3 = make32878(r7);
        r6 = Reflect.apply(r4, r5, [r3]);
        r7[2] = r6;
        r4 = r9.kind;
        r3 = "scatter";
        if (!(r4 === r3)) {
          r14 = env;
          r10 = env.p;
          r4 = r10[0];
          r3 = r10[1];
          r5 = r3[10];
          r1 = void 0;
          r5 = Reflect.apply(r4, r1, [r5]);
          r12 = r5.buildLinePath;
          r11 = r9.values;
          r5 = r14[22];
          r13 = Reflect.apply(r12, r1, [r6, r11, r5]);
          r12 = r9.kind;
          r15 = "";
          r11 = "area";
          if (!(!(r12 === r11))) {
            r3 = r3[10];
            r3 = Reflect.apply(r4, r1, [r3]);
            r4 = r3.buildAreaPath;
            r21 = r9.values;
            r19 = r14[17];
            r23 = void 0;
            r22 = r6;
            r20 = r5;
            r15 = Reflect.apply(r4, r23, [r22, r21, r20, r19]);
          }
          r3 = r10[6];
          r6 = r3.jsxs;
          r3 = r10[2];
          r3 = r3.default;
          r5 = r3.Fragment;
          r11 = null;
          if (r15) {
            r3 = r10[6];
            r12 = r3.jsx;
            r3 = r10[4];
            r4 = r3.Path;
            r3 = {d: null, fill: null};
            r3.d = r15;
            r22 = r14[3];
            r14 = globalThis;
            r14 = H.globalValue("HermesInternal");
            r17 = r14.concat;
            r19 = ")";
            r21 = "-";
            r23 = "url(#genui-plot-";
            r20 = r8;
            r14 = Reflect.apply(r17, r23, [r22, r21, r20, r19]);
            r3.fill = r14;
            r11 = Reflect.apply(r12, r1, [r4, r3]);
          }
          r4 = {children: null};
          r3 = [];
          r3[0] = r11;
          r11 = r10[6];
          r12 = r11.jsx;
          r10 = r10[4];
          r11 = r10.Path;
          r10 = {d: null, fill: "none", stroke: null, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round"};
          r10.d = r13;
          r13 = r9.color;
          r10.stroke = r13;
          r10 = Reflect.apply(r12, r1, [r11, r10]);
          r3[1] = r10;
          r4.children = r3;
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r10 = r3.concat;
          r3 = "plot-series-";
          r3 = Reflect.apply(r10, r3, [r8]);
          r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
          return r3;
        }
        r3 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.max;
        r10 = H.globalValue("Math");
        r4 = r10.ceil;
        r11 = r9.values;
        r11 = r11.length;
        r0 = 120;
        r0 = r11 / r0;
        r4 = Reflect.apply(r4, r10, [r0]);
        r0 = 1;
        r4 = Reflect.apply(r5, r6, [r0, r4]);
        r7[3] = r4;
        r4 = env.p;
        r5 = r4[6];
        r6 = r5.jsx;
        r4 = r4[2];
        r4 = r4.default;
        r5 = r4.Fragment;
        r4 = {children: null};
        r10 = r9.values;
        r9 = r10.map;
        r7 = make32879(r7);
        r7 = Reflect.apply(r9, r10, [r7]);
        r4.children = r7;
        r3 = H.globalValue("HermesInternal");
        r7 = r3.concat;
        r3 = "plot-series-";
        r3 = Reflect.apply(r7, r3, [r8]);
        r1 = void 0;
        r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
        return r3;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F24740
  function make24740(env) {
    return H.capture(function fn24740(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      r4 = r3.label;
      if (!(r4)) {
        r4 = r3.expr;
      }
      r2 = env;
      r9 = arg2;
      r1 = {label: null, color: null};
      r1.label = r4;
      r4 = env.p;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[10];
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.pickColor;
      r10 = r3.color;
      r2 = r2[1];
      r11 = void 0;
      r8 = r2;
      r7 = r2;
      r2 = Reflect.apply(r4, r11, [r10, r9, r8, r7]);
      r1.color = r2;
      return r1;
    }, env);
  }

  // F24741
  function make24741(env) {
    return H.capture(function fn24741(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_params = arg1.params;
      const get_map = get_params.map;
      const value = make32880(scope);
      return Reflect.apply(get_map, get_params, [value]);
    }, env);
  }

  // F24742 · style
  function make24742(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r4 = r0.pressed;
      r0 = env.p;
      r0 = r0[45];
      r1 = r0.playButton;
      r0 = [];
      r0[0] = r1;
      r1 = {borderColor: null, backgroundColor: null};
      r2 = env;
      r3 = r2[0];
      r2 = r3.border;
      r1.borderColor = r2;
      r2 = "transparent";
      if (r4) {
        r2 = r3.surface;
      }
      r1.backgroundColor = r2;
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F24743 · _t35
  function make24743(env) {
    return H.capture(function _t35(arg1, arg2) {
      const value = env[1];
      const value2 = value - 3;
      const value3 = value2 * arg2;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value4 = env[0];
      const get_length = value4.length;
      const value5 = get_length - 1;
      const value6 = Reflect.apply(get_max, global_Math, [1, value5]);
      const value7 = value3 / value6;
      const get_5 = 1.5;
      return get_5 + value7;
    }, env);
  }

  // F24744 · _t36
  function make24744(env) {
    return H.capture(function _t36(arg1) {
      const value = env[2];
      const get_5 = 1.5;
      const value2 = value - get_5;
      const value3 = env[3];
      const get_min = value3.min;
      const value4 = arg1 - get_min;
      const value5 = env[4];
      const value6 = value4 / value5;
      const value7 = value - 3;
      const value8 = value6 * value7;
      return value2 - value8;
    }, env);
  }

  // F32866
  function make32866(env) {
    return H.capture(function fn32866(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r8 = arg1;
            r7 = r8.points;
            r14 = r9[0];
            r15 = r7[r14];
            if (!r15) { block = 64; continue; }
            r7 = env.p.p;
            r11 = r7[0];
            r10 = r7[1];
            r12 = r10[10];
            r3 = void 0;
            r12 = Reflect.apply(r11, r3, [r12]);
            r13 = r12.isFiniteNumber;
            r12 = r15.value;
            r12 = Reflect.apply(r13, r3, [r12]);
            if (r12) { block = 68; continue; }
          case 64:
            r4 = null;
            return r4;
          case 68:
            r13 = arg2;
            r10 = r10[10];
            r10 = Reflect.apply(r11, r3, [r10]);
            r12 = r10.pickColor;
            r27 = r8.color;
            r8 = env.p;
            r10 = r8[1];
            r28 = void 0;
            r26 = r13;
            r25 = r10;
            r24 = r10;
            r17 = Reflect.apply(r12, r28, [r27, r26, r25, r24]);
            r12 = r8[2];
            r10 = r15.value;
            r11 = 0;
            if (r12) { block = 134; continue; }
            r16 = r10;
            r18 = 0;
            block = 186; continue;
          case 134:
            if (r10 >= r11) { block = 163; continue; }
            r10 = r9[3];
            r19 = r15.value;
            r19 = r10 + r19;
            r9[3] = r19;
            r16 = r19;
            r18 = r10;
            block = 186; continue;
          case 163:
            r10 = r9[2];
            r19 = r15.value;
            r19 = r10 + r19;
            r9[2] = r19;
            r16 = r19;
            r18 = r10;
          case 186:
            r10 = r8[12];
            r23 = Reflect.apply(r10, r3, [r18]);
            r18 = Reflect.apply(r10, r3, [r16]);
            r4 = r9[1];
            if (r12) { block = 252; continue; }
            r6 = r8[13];
            r5 = r8[15];
            r2 = r13 * r5;
            r9 = r8[16];
            r1 = r5 - r9;
            r0 = 2;
            r1 = r1 / r0;
            r0 = r6 / r0;
            r0 = r4 - r0;
            r0 = r0 + r2;
            r0 = r0 + r1;
            block = 267; continue;
          case 252:
            r9 = r8[14];
            r1 = 2;
            r1 = r9 / r1;
            r0 = r4 - r1;
          case 267:
            if (r12) { block = 276; continue; }
            r16 = r8[16];
            block = 280; continue;
          case 276:
            r16 = r8[14];
          case 280:
            r8 = r7[6];
            r10 = r8.jsx;
            r7 = r7[4];
            r9 = r7.Rect;
            r8 = {x: null, y: null, width: null, height: null, fill: null, rx: null};
            r7 = globalThis;
            r20 = H.globalValue("Math");
            r19 = r20.min;
            r19 = Reflect.apply(r19, r20, [r23, r18]);
            r8.x = r19;
            r8.y = r0;
            r20 = H.globalValue("Math");
            r19 = r20.max;
            r22 = H.globalValue("Math");
            r21 = r22.abs;
            r18 = r18 - r23;
            r18 = Reflect.apply(r21, r22, [r18]);
            r0 = 1;
            r18 = Reflect.apply(r19, r20, [r0, r18]);
            r8.width = r18;
            r8.height = r16;
            r15 = r15.color;
            r4 = null;
            if (!(r15 == r4)) { block = 398; continue; }
            r15 = r17;
          case 398:
            r8.fill = r15;
            r11 = 0;
            if (r12) { block = 431; continue; }
            r15 = H.globalValue("Math");
            r12 = r15.min;
            r1 = 2;
            r0 = r16 / r1;
            r11 = Reflect.apply(r12, r15, [r1, r0]);
          case 431:
            r8.rx = r11;
            r7 = H.globalValue("HermesInternal");
            r12 = r7.concat;
            r11 = "-";
            r7 = "bar-";
            r7 = Reflect.apply(r12, r7, [r13, r11, r14]);
            r7 = Reflect.apply(r10, r3, [r9, r8, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F32867
  function make32867(env) {
    return H.capture(function fn32867(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r6 = arg1;
            r7 = r6.points;
            r13 = r15[0];
            r10 = r7[r13];
            if (!r10) { block = 64; continue; }
            r7 = env.p.p;
            r9 = r7[0];
            r8 = r7[1];
            r11 = r8[10];
            r3 = void 0;
            r11 = Reflect.apply(r9, r3, [r11]);
            r12 = r11.isFiniteNumber;
            r11 = r10.value;
            r11 = Reflect.apply(r12, r3, [r11]);
            if (r11) { block = 68; continue; }
          case 64:
            r4 = null;
            return r4;
          case 68:
            r12 = arg2;
            r8 = r8[10];
            r8 = Reflect.apply(r9, r3, [r8]);
            r11 = r8.pickColor;
            r26 = r6.color;
            r6 = env.p;
            r8 = r6[1];
            r27 = void 0;
            r25 = r12;
            r24 = r8;
            r23 = r8;
            r11 = Reflect.apply(r11, r27, [r26, r25, r24, r23]);
            r8 = r6[2];
            if (r8) { block = 365; continue; }
            r4 = r15[1];
            r5 = r6[24];
            r8 = r6[0];
            r9 = r8.length;
            r0 = r5 / r9;
            r2 = r12 * r0;
            r14 = r6[22];
            r9 = r10.value;
            r22 = Reflect.apply(r14, r3, [r9]);
            r9 = r7[6];
            r16 = r9.jsx;
            r9 = r7[4];
            r14 = r9.Rect;
            r9 = {x: null, y: null, width: null, height: null, fill: null, rx: 2};
            r8 = r8.length;
            r0 = r5 / r8;
            r18 = r6[25];
            r1 = r0 - r18;
            r0 = 2;
            r1 = r1 / r0;
            r0 = r5 / r0;
            r0 = r4 - r0;
            r0 = r0 + r2;
            r0 = r0 + r1;
            r9.x = r0;
            r8 = globalThis;
            r20 = H.globalValue("Math");
            r19 = r20.min;
            r17 = r6[23];
            r19 = Reflect.apply(r19, r20, [r17, r22]);
            r9.y = r19;
            r9.width = r18;
            r19 = H.globalValue("Math");
            r18 = r19.max;
            r21 = H.globalValue("Math");
            r20 = r21.abs;
            r17 = r17 - r22;
            r17 = Reflect.apply(r20, r21, [r17]);
            r0 = 1;
            r17 = Reflect.apply(r18, r19, [r0, r17]);
            r9.height = r17;
            r17 = r10.color;
            r4 = null;
            if (!(r17 == r4)) { block = 324; continue; }
            r17 = r11;
          case 324:
            r9.fill = r17;
            r8 = H.globalValue("HermesInternal");
            r18 = r8.concat;
            r17 = "-";
            r8 = "bar-";
            r8 = Reflect.apply(r18, r8, [r12, r17, r13]);
            r8 = Reflect.apply(r16, r3, [r14, r9, r8]);
            return r8;
          case 365:
            r8 = r10.value;
            r0 = 0;
            if (r8 >= r0) { block = 395; continue; }
            r9 = r15[3];
            r8 = r10.value;
            r14 = r9 + r8;
            r15[3] = r14;
            block = 418; continue;
          case 395:
            r8 = r15[2];
            r16 = r10.value;
            r16 = r8 + r16;
            r15[2] = r16;
            r14 = r16;
            r9 = r8;
          case 418:
            r8 = r6[22];
            r19 = Reflect.apply(r8, r3, [r14]);
            r14 = Reflect.apply(r8, r3, [r9]);
            r8 = r7[6];
            r9 = r8.jsx;
            r7 = r7[4];
            r8 = r7.Rect;
            r7 = {x: null, y: null, width: null, height: null, fill: null};
            r4 = r15[1];
            r15 = r6[20];
            r0 = 0.62;
            r2 = r15 * r0;
            r1 = 2;
            r1 = r2 / r1;
            r1 = r4 - r1;
            r7.x = r1;
            r6 = globalThis;
            r17 = H.globalValue("Math");
            r16 = r17.min;
            r16 = Reflect.apply(r16, r17, [r19, r14]);
            r7.y = r16;
            r0 = r15 * r0;
            r7.width = r0;
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r18 = H.globalValue("Math");
            r17 = r18.abs;
            r14 = r14 - r19;
            r14 = Reflect.apply(r17, r18, [r14]);
            r0 = 1;
            r14 = Reflect.apply(r15, r16, [r0, r14]);
            r7.height = r14;
            r10 = r10.color;
            r4 = null;
            if (!(r10 == r4)) { block = 587; continue; }
            r10 = r11;
          case 587:
            r7.fill = r10;
            r6 = H.globalValue("HermesInternal");
            r11 = r6.concat;
            r10 = "-";
            r6 = "bar-";
            r6 = Reflect.apply(r11, r6, [r12, r10, r13]);
            r6 = Reflect.apply(r9, r3, [r8, r7, r6]);
            return r6;
        }
      }
    }, env);
  }

  // F32868
  function make32868(env) {
    return H.capture(function fn32868(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r3 = r2[0];
      r2 = r3.points;
      r2 = r2.length;
      r0 = 1;
      if (!(r2 <= r0)) {
        r4 = arg2;
        r2 = env.p;
        r2 = r2[10];
        r2 = r2 * r4;
        r3 = r3.points;
        r3 = r3.length;
        r0 = r3 - r0;
        r1 = r2 / r0;
      } else {
        r2 = env.p;
        r2 = r2[10];
        r0 = 2;
        r1 = r2 / r0;
      }
      r0 = 42;
      r0 = r0 + r1;
      return r0;
    }, env);
  }

  // F32869
  function make32869(env) {
    return H.capture(function fn32869(arg1) {
      return arg1.initial;
    }, env);
  }

  // F32870
  function make32870(env) {
    return H.capture(function fn32870(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r11 = arg1;
            r13 = arg2;
            r7 = r11.animateTo;
            r6 = void 0;
            if (r7 === r6) { block = 241; continue; }
            r8 = r12[2];
            r7 = r8.slice;
            r7 = Reflect.apply(r7, r8, []);
            r8 = r11.animateTo;
            r7[r13] = r8;
            r10 = env.p;
            r8 = r10[5];
            r9 = r12[1];
            r14 = r12[0];
            r16 = r14.params;
            if (typeof r8 === "function") { block = 86; continue; }
            r19 = "Trying to call a non-function";
            r8 = H.invalid(r19);
          case 86:
            r8 = r10.p;
            r14 = H.scope(null);
            r14[0] = r7;
            r7 = {};
            r14[1] = r7;
            r15 = r16.forEach;
            r14 = make24721(r14);
            r14 = Reflect.apply(r15, r16, [r14]);
            r3 = 1;
            r5 = 96;
            r4 = 95;
            r1 = 0;
          case 132:
            r14 = r10[1];
            r15 = r10[4];
            r0 = r15 * r1;
            r0 = r0 / r4;
            r15 = r14 + r0;
            r14 = {};
            r19 = r14;
            r18 = r7;
            r16 = H.spread(r19, r18);
            H.own(r14, "x", r15);
            r14 = Reflect.apply(r9, r6, [r14]);
            r16 = r8[0];
            r15 = r8[1];
            r15 = r15[10];
            r15 = Reflect.apply(r16, r6, [r15]);
            r15 = r15.isFiniteNumber;
            r15 = Reflect.apply(r15, r6, [r14]);
            r0 = r1;
            if (!r15) { block = 233; continue; }
            r15 = r10[2];
            if (!(r14 < r15)) { block = 221; continue; }
            r10[2] = r14;
          case 221:
            r15 = r10[3];
            if (!(r14 > r15)) { block = 233; continue; }
            r10[3] = r14;
          case 233:
            r1 = r0 + r3;
            if (r1 < r5) { block = 132; continue; }
          case 241:
            r14 = r12[2];
            r7 = r14.slice;
            r7 = Reflect.apply(r7, r14, []);
            r8 = r11.min;
            r7[r13] = r8;
            r10 = env.p;
            r8 = r10[5];
            r9 = r12[1];
            r12 = r12[0];
            r17 = r12.params;
            if (typeof r8 === "function") { block = 302; continue; }
            r19 = "Trying to call a non-function";
            r8 = H.invalid(r19);
          case 302:
            r8 = r10.p;
            r15 = H.scope(null);
            r15[0] = r7;
            r7 = {};
            r15[1] = r7;
            r16 = r17.forEach;
            r15 = make24721(r15);
            r15 = Reflect.apply(r16, r17, [r15]);
            r3 = 1;
            r5 = 96;
            r4 = 95;
            r0 = 0;
          case 348:
            r15 = r10[1];
            r16 = r10[4];
            r2 = r16 * r0;
            r2 = r2 / r4;
            r16 = r15 + r2;
            r15 = {};
            r19 = r15;
            r18 = r7;
            r17 = H.spread(r19, r18);
            H.own(r15, "x", r16);
            r15 = Reflect.apply(r9, r6, [r15]);
            r17 = r8[0];
            r16 = r8[1];
            r16 = r16[10];
            r16 = Reflect.apply(r17, r6, [r16]);
            r16 = r16.isFiniteNumber;
            r16 = Reflect.apply(r16, r6, [r15]);
            r2 = r0;
            if (!r16) { block = 449; continue; }
            r16 = r10[2];
            if (!(r15 < r16)) { block = 437; continue; }
            r10[2] = r15;
          case 437:
            r16 = r10[3];
            if (!(r15 > r16)) { block = 449; continue; }
            r10[3] = r15;
          case 449:
            r0 = r2 + r3;
            if (r0 < r5) { block = 348; continue; }
            r7 = r14.slice;
            r7 = Reflect.apply(r7, r14, []);
            r11 = r11.max;
            r7[r13] = r11;
            r11 = r10[5];
            r13 = r12.params;
            if (typeof r11 === "function") { block = 503; continue; }
            r19 = "Trying to call a non-function";
            r11 = H.invalid(r19);
          case 503:
            r11 = H.scope(null);
            r11[0] = r7;
            r7 = {};
            r11[1] = r7;
            r12 = r13.forEach;
            r11 = make24721(r11);
            r11 = Reflect.apply(r12, r13, [r11]);
            r1 = 0;
          case 536:
            r11 = r10[1];
            r12 = r10[4];
            r0 = r12 * r1;
            r0 = r0 / r4;
            r12 = r11 + r0;
            r11 = {};
            r19 = r11;
            r18 = r7;
            r13 = H.spread(r19, r18);
            H.own(r11, "x", r12);
            r11 = Reflect.apply(r9, r6, [r11]);
            r13 = r8[0];
            r12 = r8[1];
            r12 = r12[10];
            r12 = Reflect.apply(r13, r6, [r12]);
            r12 = r12.isFiniteNumber;
            r12 = Reflect.apply(r12, r6, [r11]);
            r0 = r1;
            if (!r12) { block = 637; continue; }
            r12 = r10[2];
            if (!(r11 < r12)) { block = 625; continue; }
            r10[2] = r11;
          case 625:
            r12 = r10[3];
            if (!(r11 > r12)) { block = 637; continue; }
            r10[3] = r11;
          case 637:
            r1 = r0 + r3;
            if (r1 < r5) { block = 536; continue; }
            return r6;
        }
      }
    }, env);
  }

  // F32871 · onStartShouldSetPanResponder
  function make32871(env) {
    return H.capture(function onStartShouldSetPanResponder() {
      return false;
    }, env);
  }

  // F32872 · onMoveShouldSetPanResponder
  function make32872(env) {
    return H.capture(function onMoveShouldSetPanResponder(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg2;
      r4 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.abs;
      r5 = r3.dx;
      r5 = Reflect.apply(r6, r7, [r5]);
      r8 = H.globalValue("Math");
      r7 = r8.abs;
      r6 = r3.dy;
      r6 = Reflect.apply(r7, r8, [r6]);
      r0 = 1.5;
      r0 = r6 * r0;
      r1 = r5 > r0;
      if (r1) {
        r5 = H.globalValue("Math");
        r4 = r5.abs;
        r3 = r3.dx;
        r3 = Reflect.apply(r4, r5, [r3]);
        r0 = 4;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F32873 · onPanResponderGrant
  function make32873(env) {
    return H.capture(function onPanResponderGrant(arg1, arg2) {
      const value = env[5];
      const value2 = env[3];
      const get_current = value2.current;
      value.current = get_current;
      const value3 = env[6];
      const get_dx = arg2.dx;
      value3.current = get_dx;
      return void 0;
    }, env);
  }

  // F32874 · onPanResponderMove
  function make32874(env) {
    return H.capture(function onPanResponderMove(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = r2[2];
      r4 = r3.current;
      r0 = 0;
      if (!(r4 <= r0)) {
        r3 = arg2;
        r5 = r3.dx;
        r3 = r2[6];
        r3 = r3.current;
        r3 = r5 - r3;
        r5 = env.p;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[10];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r5.clamp;
        r5 = r2[5];
        r5 = r5.current;
        r7 = r3 / r4;
        r3 = r2[0];
        r8 = r3.max;
        r4 = r3.min;
        r4 = r8 - r4;
        r4 = r7 * r4;
        r5 = r5 + r4;
        r4 = r3.min;
        r3 = r3.max;
        r4 = Reflect.apply(r6, r1, [r5, r4, r3]);
        r3 = r2[4];
        r2 = r3.current;
        r2 = Reflect.apply(r2, r3, [r4]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F32875
  function make32875(env) {
    return H.capture(function fn32875(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env.p.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[10];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r6 = r3.clamp;
      r3 = env.p;
      r4 = r3[6];
      r3 = env;
      r3 = r3[0];
      r4 = r4[r3];
      r1 = null;
      r2 = r4 == r1;
      r5 = void 0;
      if (!(r2)) {
        r3 = arg2;
        r5 = r4[r3];
      }
      r3 = arg1;
      if (!(!(r5 == r1))) {
        r5 = r3.initial;
      }
      r4 = r3.min;
      r3 = r3.max;
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F32876 · tick
  function make32876(env) {
    return H.capture(function tick() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = env.p;
            r7 = H.scope(r4);
            r5 = globalThis;
            r8 = H.globalValue("Date");
            r6 = r8.now;
            r8 = Reflect.apply(r6, r8, []);
            r6 = r3[0];
            r6 = r8 - r6;
            r7[0] = r6;
            r9 = r4[4];
            r8 = r9.map;
            r7 = make37047(r7);
            r8 = Reflect.apply(r8, r9, [r7]);
            r7 = r4[7];
            r1 = void 0;
            r8 = Reflect.apply(r7, r1, [r8]);
            r8 = r3[1];
            if (r8) { block = 116; continue; }
            r8 = r3[2];
            r0 = 2;
            r0 = r8 * r0;
            if (r6 < r0) { block = 116; continue; }
            r6 = r4[5];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r4[9];
            r2 = false;
            r6 = Reflect.apply(r6, r1, [r2]);
            block = 141; continue;
          case 116:
            r4 = r4[10];
            r5 = H.globalValue("requestAnimationFrame");
            r3 = r3[3];
            r3 = Reflect.apply(r5, r1, [r3]);
            r4.current = r3;
          case 141:
            return r1;
        }
      }
    }, env);
  }

  // F32877
  function make32877(env) {
    return H.capture(function fn32877() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[10];
      r3 = r2.current;
      if (r3) {
        r3 = globalThis;
        r4 = H.globalValue("cancelAnimationFrame");
        r3 = r2.current;
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r0 = 0;
      r2.current = r0;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F32878
  function make32878(env) {
    return H.capture(function fn32878(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[18];
      const value2 = value * arg2;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value3 = env[0];
      const get_values = value3.values;
      const get_length = get_values.length;
      const value4 = get_length - 1;
      const value5 = Reflect.apply(get_max, global_Math, [1, value4]);
      const value6 = value2 / value5;
      return 44 + value6;
    }, env);
  }

  // F32879
  function make32879(env) {
    return H.capture(function fn32879(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r11 = arg2;
      r5 = r4[3];
      r5 = r11 % r5;
      r0 = 0;
      if (!(!(r5 === r0))) {
        r9 = arg1;
        r5 = env.p.p;
        r7 = r5[0];
        r6 = r5[1];
        r6 = r6[10];
        r2 = void 0;
        r6 = Reflect.apply(r7, r2, [r6]);
        r6 = r6.isFiniteNumber;
        r6 = Reflect.apply(r6, r2, [r9]);
        if (r6) {
          r6 = r5[6];
          r7 = r6.jsx;
          r5 = r5[4];
          r6 = r5.Circle;
          r5 = {cx: null, cy: null, r: 2.2, fill: null};
          r8 = r4[2];
          r8 = r8[r11];
          r5.cx = r8;
          r8 = env.p;
          r10 = r8[22];
          if (!(typeof r10 === "function")) {
            r15 = "Trying to call a non-function";
            r10 = H.invalid(r15);
          }
          r10 = r8[13];
          r3 = r8[17];
          if (!(r10)) {
            r1 = r3;
          } else {
            r12 = r8[20];
            r10 = r9 - r12;
            r9 = r8[21];
            r9 = r9 - r12;
            if (!(r9)) {
              r9 = 1;
            }
            r9 = r10 / r9;
            r8 = r8[19];
            r8 = r9 * r8;
            r1 = r3 - r8;
          }
          r5.cy = r1;
          r8 = r4[0];
          r8 = r8.color;
          r5.fill = r8;
          r10 = r4[1];
          r4 = globalThis;
          r4 = H.globalValue("HermesInternal");
          r9 = r4.concat;
          r8 = "-";
          r4 = "dot-";
          r4 = Reflect.apply(r9, r4, [r10, r8, r11]);
          r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
          return r4;
        }
      }
      r2 = null;
      return r2;
    }, env);
  }

  // F32880
  function make32880(env) {
    return H.capture(function fn32880(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r7 = H.scope(env);
      r3 = arg1;
      r11 = arg2;
      r7[0] = r11;
      r4 = env.p.p;
      r5 = r4[6];
      r6 = r5.jsx;
      r5 = r4[30];
      r4 = {param: null, value: null, onChange: null};
      r4.param = r3;
      r8 = env.p;
      r8 = r8[14];
      r9 = env;
      r10 = r9[0];
      r9 = r8[r10];
      r1 = null;
      r2 = r9 == r1;
      r0 = void 0;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9[r11];
      }
      if (!(!(r8 == r1))) {
        r8 = r3.initial;
      }
      r4.value = r8;
      r7 = make37048(r7);
      r4.onChange = r7;
      r14 = r3.name;
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r8 = r3.concat;
      r7 = "-";
      r17 = "";
      r16 = r10;
      r15 = r7;
      r13 = r7;
      r12 = r11;
      r3 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F37047
  function make37047(env) {
    return H.capture(function fn37047(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_params = arg1.params;
      const get_map = get_params.map;
      const value = make38456(scope);
      return Reflect.apply(get_map, get_params, [value]);
    }, env);
  }

  // F37048 · onChange
  function make37048(env) {
    return H.capture(function onChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r3 = env.p.p;
      r4 = r3[8];
      if (r4) {
        r4 = r3[9];
        r1 = false;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
      }
      r3 = r3[7];
      r0 = void 0;
      r2 = make38457(r2);
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F38456
  function make38456(env) {
    return H.capture(function fn38456(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arg1;
      r6 = r7.animateTo;
      r3 = void 0;
      if (!(r6 === r3)) {
        r8 = r7.animateTo;
        r6 = r7.initial;
        r8 = r8 - r6;
        r6 = env.p;
        r9 = r6[0];
        r6 = r7.durationMs;
        r9 = r9 / r6;
        r6 = r7.loop;
        r0 = 2;
        if (!(r6)) {
          r6 = globalThis;
          r10 = H.globalValue("Math");
          r6 = r10.min;
          r6 = Reflect.apply(r6, r10, [r9, r0]);
        } else {
          r6 = r9 % r0;
        }
        r2 = 1;
        r11 = r6;
        if (!(r11 <= r2)) {
          r11 = r0 - r6;
        }
        r6 = env.p.p.p;
        r9 = r6[0];
        r6 = r6[1];
        r10 = r6[10];
        r10 = Reflect.apply(r9, r3, [r10]);
        r10 = r10.clamp;
        r1 = 0;
        r11 = Reflect.apply(r10, r3, [r11, r1, r2]);
        r10 = r11 * r11;
        r1 = r0 * r11;
        r0 = 3;
        r0 = r0 - r1;
        r0 = r10 * r0;
        r6 = r6[10];
        r6 = Reflect.apply(r9, r3, [r6]);
        r10 = r6.clamp;
        r6 = r7.initial;
        r0 = r8 * r0;
        r9 = r6 + r0;
        r8 = r7.min;
        r6 = r7.max;
        r6 = Reflect.apply(r10, r3, [r9, r8, r6]);
        return r6;
      }
      r6 = env;
      r8 = env.p.p;
      r8 = r8[5];
      r6 = r6[0];
      r9 = r8[r6];
      r4 = null;
      r5 = r9 == r4;
      r6 = void 0;
      if (!(r5)) {
        r8 = arg2;
        r6 = r9[r8];
      }
      if (!(!(r6 == r4))) {
        r6 = r7.initial;
      }
      return r6;
    }, env);
  }

  // F38457
  function make38457(env) {
    return H.capture(function fn38457(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env.p.p.p;
      const value2 = value[4];
      const get_map = value2.map;
      const value3 = make38981(scope);
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F38981
  function make38981(env) {
    return H.capture(function fn38981(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_params = arg1.params;
      const get_map = get_params.map;
      const value = make39217(scope);
      return Reflect.apply(get_map, get_params, [value]);
    }, env);
  }

  // F39217
  function make39217(env) {
    return H.capture(function fn39217(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg2;
            r2 = env;
            r3 = r2[0];
            r2 = env.p.p.p.p;
            r2 = r2[0];
            if (!(r3 === r2)) { block = 32; continue; }
            r2 = env.p.p.p;
            r2 = r2[0];
            if (r4 === r2) { block = 73; continue; }
          case 32:
            r2 = env.p;
            r2 = r2[0];
            r3 = r2[r3];
            r0 = null;
            r1 = r3 == r0;
            r2 = void 0;
            if (r1) { block = 58; continue; }
            r2 = r3[r4];
          case 58:
            if (!(r2 == r0)) { block = 71; continue; }
            r3 = arg1;
            r2 = r3.initial;
          case 71:
            block = 80; continue;
          case 73:
            r3 = env.p.p;
            r2 = r3[0];
          case 80:
            return r2;
        }
      }
    }, env);
  }

  return make1993(void 0);
};
