// Metro 2016 · GenuiEchart
module.exports = function(H) {
  // F2017
  function make2017(env) {
    return H.capture(function module2016(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[18] = make14258(void 0);
      scope[19] = make14259(scope);
      const fn_normalizeEchartSeries = make14260(scope);
      scope[20] = fn_normalizeEchartSeries;
      const fn_funnelWidths = make14261(scope);
      scope[21] = fn_funnelWidths;
      scope[22] = make14264(scope);
      scope[23] = make14265(void 0);
      scope[24] = make14266(scope);
      scope[25] = make14267(scope);
      scope[26] = make14268(scope);
      scope[27] = make14269(void 0);
      scope[28] = make14270(scope);
      scope[29] = make14271(void 0);
      scope[30] = make14272(void 0);
      scope[31] = make14273(scope);
      scope[32] = make14274(void 0);
      scope[33] = make14275(void 0);
      scope[34] = make14276(scope);
      scope[35] = make14277(void 0);
      scope[36] = make14278(void 0);
      scope[37] = make14279(scope);
      scope[38] = make14280(scope);
      scope[39] = make14281(scope);
      scope[40] = make14282(void 0);
      scope[41] = make14283(scope);
      scope[42] = make14284(void 0);
      scope[43] = make14285(scope);
      scope[44] = make14286(void 0);
      scope[45] = make14288(void 0);
      scope[46] = make14289(void 0);
      scope[47] = make14290(scope);
      scope[48] = make14291(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiEchart = make14292(scope);
      exports.funnelWidths = fn_funnelWidths;
      exports.gaugeAngle = make14263(scope);
      exports.normalizeEchartSeries = fn_normalizeEchartSeries;
      exports.radarPoint = make14262(void 0);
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
      scope[7] = 160;
      scope[8] = 420;
      scope[9] = 300;
      scope[10] = 220;
      scope[11] = 10;
      scope[12] = 60;
      scope[13] = 6;
      scope[14] = 12;
      scope[15] = 8;
      scope[16] = 8;
      const value13 = ["bar", "line", "area", "pie", "scatter", "radar", "gauge", "funnel"];
      scope[17] = value13;
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      const fn_GenuiEchartInner = make14287(scope);
      const value14 = Reflect.apply(get_memo, get_default4, [fn_GenuiEchartInner]);
      scope[49] = value14;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {card: null, canvas: null, title: null, note: null, empty: null, legend: null, legendItem: null, legendDot: null, legendLabel: null, legendValue: null, fallback: null, toggle: null, source: null};
      const value16 = {width: "100%"};
      value15.card = value16;
      const value17 = {width: "100%"};
      value15.canvas = value17;
      const value18 = {fontSize: 13, fontWeight: "600", marginBottom: 6};
      value15.title = value18;
      const value19 = {fontSize: 12, marginBottom: 6};
      value15.note = value19;
      const value20 = {fontSize: 12, paddingVertical: 18, textAlign: "center"};
      value15.empty = value20;
      const value21 = {flexDirection: "row", flexWrap: "wrap", marginTop: 6};
      value15.legend = value21;
      const value22 = {flexDirection: "row", alignItems: "center", marginRight: 14, marginBottom: 4, maxWidth: "100%"};
      value15.legendItem = value22;
      const value23 = {width: 8, height: 8, borderRadius: 4, marginRight: 5};
      value15.legendDot = value23;
      const value24 = {fontSize: 11, maxWidth: 120};
      value15.legendLabel = value24;
      const value25 = {fontSize: 11, marginLeft: 5, fontVariant: null};
      const value26 = ["tabular-nums"];
      value25.fontVariant = value26;
      value15.legendValue = value25;
      const value27 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 12, paddingVertical: 10, rowGap: 6};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value27.borderWidth = get_hairlineWidth;
      value15.fallback = value27;
      const value28 = {fontSize: 12};
      value15.toggle = value28;
      const value29 = {fontSize: 11, lineHeight: 16};
      value15.source = value29;
      const value30 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[50] = value30;
      return void 0;
    }, env);
  }

  // F14258 · pickColor
  function make14258(env) {
    return H.capture(function pickColor(arg1, arg2, arg3) {
      var r0, r1, r2, r3;
      r0 = arg1;
      if (!(r0)) {
        r3 = arg2;
        r2 = arg3;
        r1 = r2.length;
        r1 = r3 % r1;
        r1 = r2[r1];
        return r1;
      }
      return r0;
    }, env);
  }

  // F14259 · normalizePoints
  function make14259(env) {
    return H.capture(function normalizePoints(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r6 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = [];
              r2 = r10[0];
              r12 = r2;
              r1 = r10[1];
              r11 = r1;
              r1 = r1[9];
              r1 = Reflect.apply(r2, r6, [r1]);
              r2 = r1.asArray;
              r1 = arg1;
              r1 = Reflect.apply(r2, r6, [r1]);
              r5 = r1;
              r2 = H.begin(r5);
              r4 = globalThis;
              r3 = 1;
              r1 = null;
            case 65:
              handler = -1;
              r13 = r5;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r6) { block = 471; continue; }
              handler = 464;
              r9 = r13;
              r14 = r0.length;
              r13 = r10[12];
              if (r14 >= r13) { block = 456; continue; }
              r13 = r9;
              if (typeof r13 === "number") { block = 382; continue; }
              r13 = r9;
              if (!(typeof r13 === "object")) { block = 377; continue; }
              r13 = r9;
              if (r13 === r1) { block = 377; continue; }
              r13 = r9;
              r8 = r13;
              r15 = r10[0];
              r12 = r15;
              r14 = r10[1];
              r11 = r14;
              r14 = r14[9];
              r14 = Reflect.apply(r15, r6, [r14]);
              r14 = r14.asNumber;
              r13 = r13.value;
              r13 = Reflect.apply(r14, r6, [r13]);
              r7 = r13;
              if (r13 === r6) { block = 372; continue; }
              r14 = r12;
              r13 = r11;
              r13 = r13[9];
              r13 = Reflect.apply(r14, r6, [r13]);
              r14 = r13.asString;
              r13 = r8;
              r13 = r13.label;
              r14 = Reflect.apply(r14, r6, [r13]);
              if (!(r14 == r1)) { block = 258; continue; }
              r15 = r12;
              r13 = r11;
              r13 = r13[9];
              r13 = Reflect.apply(r15, r6, [r13]);
              r15 = r13.asString;
              r13 = r8;
              r13 = r13.name;
              r14 = Reflect.apply(r15, r6, [r13]);
            case 258:
              handler = 464;
              r13 = r14 == r1;
              r15 = void 0;
              if (r13) { block = 276; continue; }
              r13 = r14.trim;
              r15 = Reflect.apply(r13, r14, []);
            case 276:
              handler = 464;
              r14 = r0.push;
              if (r15) { block = 304; continue; }
              r16 = H.globalValue("String");
              r13 = r0.length;
              r13 = r13 + r3;
              r15 = Reflect.apply(r16, r6, [r13]);
            case 304:
              handler = 464;
              r13 = {label: null, value: null, color: null};
              r13.label = r15;
              r15 = r7;
              r13.value = r15;
              r16 = r12;
              r15 = r11;
              r15 = r15[9];
              r15 = Reflect.apply(r16, r6, [r15]);
              r16 = r15.asString;
              r15 = r8;
              r15 = r15.color;
              r15 = Reflect.apply(r16, r6, [r15]);
              r13.color = r15;
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 65; continue;
            case 372:
              handler = 464;
              block = 65; continue;
            case 377:
              handler = 464;
              block = 65; continue;
            case 382:
              handler = 464;
              r15 = H.globalValue("Number");
              r14 = r15.isFinite;
              r13 = r9;
              r13 = Reflect.apply(r14, r15, [r13]);
              if (!r13) { block = 451; continue; }
              r14 = r0.push;
              r13 = {label: null, value: null};
              r16 = H.globalValue("String");
              r15 = r0.length;
              r15 = r15 + r3;
              r15 = Reflect.apply(r16, r6, [r15]);
              r13.label = r15;
              r15 = r9;
              r13.value = r15;
              r13 = Reflect.apply(r14, r0, [r13]);
            case 451:
              handler = 464;
              block = 65; continue;
            case 456:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 471; continue;
            case 464:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 471:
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

  // F14260 · normalizeEchartSeries
  function make14260(env) {
    return H.capture(function normalizeEchartSeries(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = arg1;
              r4 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r0 = [];
              r5 = r2[0];
              r13 = r5;
              r3 = r2[1];
              r12 = r3;
              r3 = r3[9];
              r3 = Reflect.apply(r5, r4, [r3]);
              r5 = r3.asArray;
              r3 = r1.series;
              r3 = Reflect.apply(r5, r4, [r3]);
              r8 = r3;
              r6 = H.begin(r8);
              r7 = "";
              r5 = null;
              r3 = 0;
            case 72:
              handler = -1;
              r14 = r8;
              step = H.next(r6); if (step) { r14 = step.value; } else { r6 = r14 = void 0; };
              r15 = r6;
              if (r15 === r4) { block = 365; continue; }
              handler = 358;
              r11 = r14;
              r15 = r0.length;
              r14 = r2[13];
              if (r15 >= r14) { block = 350; continue; }
              r14 = r11;
              if (!(typeof r14 === "object")) { block = 345; continue; }
              r14 = r11;
              if (r14 === r5) { block = 345; continue; }
              r14 = r11;
              r10 = r14;
              r15 = r2[19];
              r14 = r14.data;
              r14 = Reflect.apply(r15, r4, [r14]);
              r9 = r14;
              r14 = r14.length;
              if (r14 === r3) { block = 340; continue; }
              r15 = r2[0];
              r13 = r15;
              r14 = r2[1];
              r12 = r14;
              r14 = r14[9];
              r14 = Reflect.apply(r15, r4, [r14]);
              r15 = r14.asString;
              r14 = r10;
              r14 = r14.label;
              r15 = Reflect.apply(r15, r4, [r14]);
              if (!(r15 == r5)) { block = 242; continue; }
              r16 = r13;
              r14 = r12;
              r14 = r14[9];
              r14 = Reflect.apply(r16, r4, [r14]);
              r16 = r14.asString;
              r14 = r10;
              r14 = r14.name;
              r15 = Reflect.apply(r16, r4, [r14]);
            case 242:
              handler = 358;
              r14 = r15 == r5;
              r16 = void 0;
              if (r14) { block = 260; continue; }
              r14 = r15.trim;
              r16 = Reflect.apply(r14, r15, []);
            case 260:
              handler = 358;
              if (!(r16 == r5)) { block = 267; continue; }
              r16 = r7;
            case 267:
              handler = 358;
              r15 = r0.push;
              r14 = {label: null, color: null, points: null};
              r14.label = r16;
              r17 = r13;
              r16 = r12;
              r16 = r16[9];
              r16 = Reflect.apply(r17, r4, [r16]);
              r17 = r16.asString;
              r16 = r10;
              r16 = r16.color;
              r16 = Reflect.apply(r17, r4, [r16]);
              r14.color = r16;
              r16 = r9;
              r14.points = r16;
              r14 = Reflect.apply(r15, r0, [r14]);
              block = 72; continue;
            case 340:
              handler = 358;
              block = 72; continue;
            case 345:
              handler = 358;
              block = 72; continue;
            case 350:
              handler = -1;
              r5 = r6;
              H.close(r5, false);
              block = 365; continue;
            case 358:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 365:
              handler = -1;
              r5 = r0.length;
              if (r5 > r3) { block = 430; continue; }
              r2 = r2[19];
              r1 = r1.data;
              r2 = Reflect.apply(r2, r4, [r1]);
              r1 = r2.length;
              if (r1 > r3) { block = 403; continue; }
              r1 = [];
              block = 428; continue;
            case 403:
              handler = -1;
              r3 = {label: "", points: null};
              r3.points = r2;
              r2 = [];
              r2[0] = r3;
              r1 = r2;
            case 428:
              handler = -1;
              return r1;
            case 430:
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

  // F14261 · funnelWidths
  function make14261(env) {
    return H.capture(function funnelWidths(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(env);
              r2 = arg1;
              r1 = arg2;
              r0[0] = r1;
              r1 = arg3;
              r0[1] = r1;
              r5 = void 0;
              r6 = void 0;
              r1 = 0;
              r7 = 0;
              r0[2] = r1;
              r4 = r2;
              r3 = H.begin(r4);
              r1 = globalThis;
            case 40:
              handler = -1;
              r8 = r4;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r8 = r3;
              if (r8 === r5) { block = 105; continue; }
              handler = 98;
              r6 = r10;
              r9 = H.globalValue("Number");
              r8 = r9.isFinite;
              r8 = Reflect.apply(r8, r9, [r10]);
              if (!r8) { block = 96; continue; }
              r9 = r6;
              r8 = r7;
              if (!(r9 > r8)) { block = 96; continue; }
              r8 = r6;
              r7 = r8;
              r0[2] = r8;
            case 96:
              handler = 98;
              block = 40; continue;
            case 98:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 105:
              handler = -1;
              r1 = r2.map;
              r0 = make25033(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F14262 · radarPoint
  function make14262(env) {
    return H.capture(function radarPoint(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r3 = arg2;
      r2 = arg5;
      r0 = 0;
      if (!(r2 <= r0)) {
        r6 = arg3;
        r5 = arg4;
        r0 = 360;
        r0 = r0 * r5;
        r1 = r0 / r2;
        r5 = globalThis;
        r2 = H.globalValue("Math");
        r2 = r2.PI;
        r0 = -90;
        r0 = r0 + r1;
        r1 = r0 * r2;
        r0 = 180;
        r0 = r1 / r0;
        r2 = {x: null, y: null};
        r8 = H.globalValue("Math");
        r7 = r8.cos;
        r7 = Reflect.apply(r7, r8, [r0]);
        r7 = r6 * r7;
        r7 = r4 + r7;
        r2.x = r7;
        r7 = H.globalValue("Math");
        r5 = r7.sin;
        r5 = Reflect.apply(r5, r7, [r0]);
        r5 = r6 * r5;
        r5 = r3 + r5;
        r2.y = r5;
        return r2;
      }
      r2 = {x: null, y: null};
      r2.x = r4;
      r2.y = r3;
      return r2;
    }, env);
  }

  // F14263 · gaugeAngle
  function make14263(env) {
    return H.capture(function gaugeAngle(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_clamp = value4.clamp;
      const value5 = get_clamp(arg1, 0, 1);
      const value6 = value5 * 180;
      return 180 + value6;
    }, env);
  }

  // F14264 · EchartLegend
  function make14264(env) {
    return H.capture(function EchartLegend(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
            r0 = 7;
            r5 = Reflect.apply(r4, r2, [r0]);
            r4 = r6.items;
            r7 = r6.colors;
            r3[0] = r7;
            r6 = r4.length;
            r0 = 0;
            if (r6 === r0) { block = 239; continue; }
            r6 = r5[0];
            if (!(r6 === r7)) { block = 91; continue; }
            r6 = r5[1];
            if (!(r6 === r4)) { block = 91; continue; }
            r6 = r5[2];
            block = 158; continue;
          case 91:
            r8 = r5[3];
            if (!(r8 === r7)) { block = 105; continue; }
            r8 = r5[4];
            block = 127; continue;
          case 105:
            r3 = make25034(r3);
            r1 = 3;
            r5[r1] = r7;
            r1 = 4;
            r5[r1] = r3;
            r8 = r3;
          case 127:
            r3 = r4.map;
            r3 = Reflect.apply(r3, r4, [r8]);
            r5[r0] = r7;
            r0 = 1;
            r5[r0] = r4;
            r0 = 2;
            r5[r0] = r3;
            r6 = r3;
          case 158:
            r3 = r5[5];
            if (!(r3 === r6)) { block = 172; continue; }
            r3 = r5[6];
            block = 237; continue;
          case 172:
            r4 = r9[6];
            r8 = r4.jsx;
            r4 = r9[3];
            r7 = r4.View;
            r4 = {style: null, children: null};
            r9 = r9[50];
            r9 = r9.legend;
            r4.style = r9;
            r4.children = r6;
            r4 = Reflect.apply(r8, r2, [r7, r4]);
            r0 = 5;
            r5[r0] = r6;
            r0 = 6;
            r5[r0] = r4;
            r3 = r4;
          case 237:
            return r3;
          case 239:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F14265 · plotFrame
  function make14265(env) {
    return H.capture(function plotFrame(arg1, arg2) {
      const value = arg1 - 8;
      const value2 = arg2 - 22;
      const value3 = {left: 38, right: null, top: 12, bottom: null, width: null, height: null};
      value3.right = value;
      value3.bottom = value2;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value4 = value - 38;
      const value5 = Reflect.apply(get_max, global_Math, [20, value4]);
      value3.width = value5;
      const global_Math2 = H.globalValue("Math");
      const get_max2 = global_Math2.max;
      const value6 = value2 - 12;
      const value7 = Reflect.apply(get_max2, global_Math2, [20, value6]);
      value3.height = value7;
      return value3;
    }, env);
  }

  // F14266 · YAxis
  function make14266(env) {
    return H.capture(function YAxis(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r5 = arg1;
            r6 = r3[0];
            r4 = r3[1];
            r4 = r4[7];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 13;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r5.ticks;
            r2[0] = r7;
            r8 = r5.frame;
            r2[1] = r8;
            r6 = r5.yFor;
            r2[2] = r6;
            r9 = r5.colors;
            r2[3] = r9;
            r5 = r4[0];
            if (!(r5 === r9)) { block = 141; continue; }
            r5 = r4[1];
            if (!(r5 === r8)) { block = 141; continue; }
            r10 = r4[2];
            r5 = r7.step;
            if (!(r10 === r5)) { block = 141; continue; }
            r10 = r4[3];
            r5 = r7.ticks;
            if (!(r10 === r5)) { block = 141; continue; }
            r5 = r4[4];
            if (!(r5 === r6)) { block = 141; continue; }
            r5 = r4[5];
            block = 306; continue;
          case 141:
            r10 = r4[6];
            if (!(r10 === r9)) { block = 185; continue; }
            r10 = r4[7];
            if (!(r10 === r8)) { block = 185; continue; }
            r11 = r4[8];
            r10 = r7.step;
            if (!(r11 === r10)) { block = 185; continue; }
            r10 = r4[9];
            if (!(r10 === r6)) { block = 185; continue; }
            r11 = r4[10];
            block = 234; continue;
          case 185:
            r2 = make25035(r2);
            r0 = 6;
            r4[r0] = r9;
            r0 = 7;
            r4[r0] = r8;
            r10 = r7.step;
            r0 = 8;
            r4[r0] = r10;
            r0 = 9;
            r4[r0] = r6;
            r0 = 10;
            r4[r0] = r2;
            r11 = r2;
          case 234:
            r10 = r7.ticks;
            r2 = r10.map;
            r2 = Reflect.apply(r2, r10, [r11]);
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r8;
            r8 = r7.step;
            r0 = 2;
            r4[r0] = r8;
            r7 = r7.ticks;
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r6;
            r0 = 5;
            r4[r0] = r2;
            r5 = r2;
          case 306:
            r2 = r4[11];
            if (!(r2 === r5)) { block = 320; continue; }
            r2 = r4[12];
            block = 367; continue;
          case 320:
            r3 = r3[6];
            r7 = r3.jsx;
            r6 = r3.Fragment;
            r3 = {children: null};
            r3.children = r5;
            r3 = Reflect.apply(r7, r1, [r6, r3]);
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r3;
            r2 = r3;
          case 367:
            return r2;
        }
      }
    }, env);
  }

  // F14267 · XLabels
  function make14267(env) {
    return H.capture(function XLabels(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = H.scope(env);
            r11 = arg1;
            r10 = r6[0];
            r8 = r6[1];
            r7 = r8[7];
            r3 = void 0;
            r7 = Reflect.apply(r10, r3, [r7]);
            r7 = r7.c;
            r0 = 15;
            r7 = Reflect.apply(r7, r3, [r0]);
            r12 = r11.labels;
            r13 = r11.frame;
            r5[0] = r13;
            r9 = r11.xFor;
            r5[1] = r9;
            r15 = r11.spacing;
            r14 = r11.colors;
            r5[2] = r14;
            r8 = r8[11];
            r8 = Reflect.apply(r10, r3, [r8]);
            r10 = r8.labelStride;
            r8 = r13.width;
            r4 = r6[11];
            r10 = Reflect.apply(r10, r3, [r12, r8, r4]);
            r5[3] = r10;
            r4 = null;
            if (!(r15 == r4)) { block = 159; continue; }
            r11 = r13.width;
            r8 = globalThis;
            r17 = H.globalValue("Math");
            r16 = r17.max;
            r8 = r12.length;
            r0 = 1;
            r8 = Reflect.apply(r16, r17, [r0, r8]);
            r15 = r11 / r8;
          case 159:
            r8 = globalThis;
            r11 = H.globalValue("Math");
            r8 = r11.max;
            r15 = r15 * r10;
            r0 = 4;
            r1 = r15 - r0;
            r2 = 12;
            r11 = Reflect.apply(r8, r11, [r2, r1]);
            r5[4] = r11;
            r8 = r7[0];
            if (!(r8 === r14)) { block = 258; continue; }
            r15 = r7[1];
            r8 = r13.bottom;
            if (!(r15 === r8)) { block = 258; continue; }
            r8 = r7[2];
            if (!(r8 === r12)) { block = 258; continue; }
            r8 = r7[3];
            if (!(r8 === r11)) { block = 258; continue; }
            r8 = r7[4];
            if (!(r8 === r10)) { block = 258; continue; }
            r8 = r7[5];
            if (!(r8 === r9)) { block = 258; continue; }
            r8 = r7[6];
            block = 424; continue;
          case 258:
            r15 = r7[7];
            if (!(r15 === r14)) { block = 309; continue; }
            r16 = r7[8];
            r15 = r13.bottom;
            if (!(r16 === r15)) { block = 309; continue; }
            r15 = r7[9];
            if (!(r15 === r11)) { block = 309; continue; }
            r15 = r7[10];
            if (!(r15 === r10)) { block = 309; continue; }
            r15 = r7[11];
            if (!(r15 === r9)) { block = 309; continue; }
            r15 = r7[12];
            block = 361; continue;
          case 309:
            r5 = make25036(r5);
            r1 = 7;
            r7[r1] = r14;
            r16 = r13.bottom;
            r1 = 8;
            r7[r1] = r16;
            r1 = 9;
            r7[r1] = r11;
            r1 = 10;
            r7[r1] = r10;
            r1 = 11;
            r7[r1] = r9;
            r7[r2] = r5;
            r15 = r5;
          case 361:
            r5 = r12.map;
            r5 = Reflect.apply(r5, r12, [r15]);
            r2 = 0;
            r7[r2] = r14;
            r13 = r13.bottom;
            r2 = 1;
            r7[r2] = r13;
            r2 = 2;
            r7[r2] = r12;
            r2 = 3;
            r7[r2] = r11;
            r7[r0] = r10;
            r0 = 5;
            r7[r0] = r9;
            r0 = 6;
            r7[r0] = r5;
            r8 = r5;
          case 424:
            r5 = r7[13];
            if (!(r5 === r8)) { block = 438; continue; }
            r5 = r7[14];
            block = 485; continue;
          case 438:
            r6 = r6[6];
            r10 = r6.jsx;
            r9 = r6.Fragment;
            r6 = {children: null};
            r6.children = r8;
            r6 = Reflect.apply(r10, r3, [r9, r6]);
            r0 = 13;
            r7[r0] = r8;
            r0 = 14;
            r7[r0] = r6;
            r5 = r6;
          case 485:
            return r5;
        }
      }
    }, env);
  }

  // F14268 · BarChartBody
  function make14268(env) {
    return H.capture(function BarChartBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r22 = H.scope(env);
              r0 = arg1;
              r17 = r1[0];
              r16 = r1[1];
              r2 = r16[7];
              r12 = void 0;
              r2 = Reflect.apply(r17, r12, [r2]);
              r3 = r2.c;
              r2 = 75;
              r3 = Reflect.apply(r3, r12, [r2]);
              r24 = r0.series;
              r22[0] = r24;
              r25 = r0.palette;
              r22[1] = r25;
              r10 = r0.width;
              r15 = r0.height;
              r14 = r0.colors;
              r22[2] = r14;
              r0 = r1[2];
              r0 = r0.useId;
              r4 = Reflect.apply(r0, r12, []);
              r0 = r3[0];
              if (!(r0 === r4)) { block = 108; continue; }
              r23 = r3[1];
              block = 199; continue;
            case 108:
              handler = -1;
              r2 = r3[2];
              r0 = globalThis;
              r6 = H.globalValue("Symbol");
              r5 = r6.for;
              r0 = "react.memo_cache_sentinel";
              r0 = Reflect.apply(r5, r6, [r0]);
              if (r2 === r0) { block = 144; continue; }
              r5 = r3[2];
              block = 168; continue;
            case 144:
              handler = -1;
              r0 = new RegExp("[^a-zA-Z0-9_-]", "g");
              r2 = 2;
              r3[r2] = r0;
              r5 = r0;
            case 168:
              handler = -1;
              r2 = r4.replace;
              r0 = "";
              r0 = Reflect.apply(r2, r4, [r5, r0]);
              r2 = 0;
              r3[r2] = r4;
              r2 = 1;
              r3[r2] = r0;
              r23 = r0;
            case 199:
              handler = -1;
              r22[3] = r23;
              r0 = r3[3];
              if (!(r0 === r15)) { block = 225; continue; }
              r0 = r3[4];
              if (!(r0 === r10)) { block = 225; continue; }
              r2 = r3[5];
              block = 259; continue;
            case 225:
              handler = -1;
              r0 = r1[23];
              r0 = Reflect.apply(r0, r12, [r10, r15]);
              r4 = 3;
              r3[r4] = r15;
              r4 = 4;
              r3[r4] = r10;
              r4 = 5;
              r3[r4] = r0;
              r2 = r0;
            case 259:
              handler = -1;
              r22[4] = r2;
              r0 = r3[6];
              if (!(r0 === r14)) { block = 360; continue; }
              r0 = r3[7];
              if (!(r0 === r2)) { block = 360; continue; }
              r0 = r3[8];
              if (!(r0 === r15)) { block = 360; continue; }
              r0 = r3[9];
              if (!(r0 === r25)) { block = 360; continue; }
              r0 = r3[10];
              if (!(r0 === r24)) { block = 360; continue; }
              r0 = r3[11];
              if (!(r0 === r23)) { block = 360; continue; }
              r0 = r3[12];
              if (!(r0 === r10)) { block = 360; continue; }
              r11 = r3[13];
              r9 = r3[14];
              r8 = r3[15];
              r7 = r3[16];
              r6 = r3[17];
              r5 = r3[18];
              r4 = r3[19];
              r13 = r3[20];
              r22[5] = r13;
              block = 1807; continue;
            case 360:
              handler = -1;
              r19 = r24.reduce;
              r18 = r1[27];
              r0 = 0;
              r28 = Reflect.apply(r19, r24, [r18, r0]);
              r19 = r3[21];
              r20 = r24[0];
              r27 = null;
              r21 = r20 == r27;
              r18 = void 0;
              if (r21) { block = 403; continue; }
              r18 = r20.points;
            case 403:
              handler = -1;
              if (!(r19 === r18)) { block = 413; continue; }
              r26 = r3[22];
              block = 454; continue;
            case 413:
              handler = -1;
              r18 = r24[0];
              r19 = r18 == r27;
              r20 = void 0;
              if (r19) { block = 432; continue; }
              r20 = r18.points;
            case 432:
              handler = -1;
              r18 = make25037(r22);
              r19 = 21;
              r3[r19] = r20;
              r19 = 22;
              r3[r19] = r18;
              r26 = r18;
            case 454:
              handler = -1;
              r19 = globalThis;
              r21 = H.globalValue("Array");
              r20 = r21.from;
              r18 = {length: null};
              r18.length = r28;
              r35 = Reflect.apply(r20, r21, [r18, r26]);
              r18 = r3[23];
              if (!(r18 === r24)) { block = 500; continue; }
              r18 = r3[24];
              block = 648; continue;
            case 500:
              handler = -1;
              r29 = [];
              r20 = r24;
              r21 = H.begin(r20);
            case 510:
              handler = -1;
              r26 = r20;
              step = H.next(r21); if (step) { r26 = step.value; } else { r21 = r26 = void 0; };
              r30 = r21;
              if (r30 === r12) { block = 583; continue; }
              handler = 576;
              r31 = r26.points;
              r26 = r31;
              r30 = H.begin(r26);
            case 536:
              handler = 576;
              r31 = r26;
              step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
              r32 = r30;
              if (r32 === r12) { block = 574; continue; }
              handler = 567;
              r32 = r29.push;
              r31 = r31.value;
              r31 = Reflect.apply(r32, r29, [r31]);
              block = 536; continue;
            case 567:
              handler = 576;
              r26 = caught;
              H.close(r30, true);
              throw r26;
            case 574:
              handler = 576;
              block = 510; continue;
            case 576:
              handler = -1;
              r20 = caught;
              H.close(r21, true);
              throw r20;
            case 583:
              handler = -1;
              r20 = r1[0];
              r21 = r1[1];
              r26 = r21[10];
              r26 = Reflect.apply(r20, r12, [r26]);
              r26 = r26.valueRange;
              r26 = Reflect.apply(r26, r12, [r29]);
              if (!(r26 == r27)) { block = 625; continue; }
              r26 = {min: 0, max: 1};
            case 625:
              handler = -1;
              r27 = 23;
              r3[r27] = r24;
              r27 = 24;
              r3[r27] = r26;
              r18 = r26;
              r16 = r21;
              r17 = r20;
            case 648:
              handler = -1;
              r26 = H.globalValue("Math");
              r21 = r26.min;
              r20 = r18.min;
              r20 = Reflect.apply(r21, r26, [r0, r20]);
              r26 = H.globalValue("Math");
              r21 = r26.max;
              r18 = r18.max;
              r18 = Reflect.apply(r21, r26, [r0, r18]);
              r21 = r3[25];
              if (!(r21 === r20)) { block = 714; continue; }
              r21 = r3[26];
              if (!(r21 === r18)) { block = 714; continue; }
              r27 = r3[27];
              block = 763; continue;
            case 714:
              handler = -1;
              r16 = r16[10];
              r16 = Reflect.apply(r17, r12, [r16]);
              r17 = r16.axisTicks;
              r16 = 4;
              r16 = Reflect.apply(r17, r12, [r20, r18, r16]);
              r17 = 25;
              r3[r17] = r20;
              r17 = 26;
              r3[r17] = r18;
              r17 = 27;
              r3[r17] = r16;
              r27 = r16;
            case 763:
              handler = -1;
              r22[6] = r27;
              r17 = r3[28];
              r16 = r2.bottom;
              if (!(r17 === r16)) { block = 825; continue; }
              r17 = r3[29];
              r16 = r2.height;
              if (!(r17 === r16)) { block = 825; continue; }
              r17 = r3[30];
              r16 = r27.max;
              if (!(r17 === r16)) { block = 825; continue; }
              r17 = r3[31];
              r16 = r27.min;
              if (!(r17 === r16)) { block = 825; continue; }
              r18 = r3[32];
              block = 888; continue;
            case 825:
              handler = -1;
              r16 = make25038(r22);
              r20 = r2.bottom;
              r17 = 28;
              r3[r17] = r20;
              r20 = r2.height;
              r17 = 29;
              r3[r17] = r20;
              r20 = r27.max;
              r17 = 30;
              r3[r17] = r20;
              r20 = r27.min;
              r17 = 31;
              r3[r17] = r20;
              r17 = 32;
              r3[r17] = r16;
              r18 = r16;
            case 888:
              handler = -1;
              r22[7] = r18;
              r20 = Reflect.apply(r18, r12, [r0]);
              r22[5] = r20;
              r16 = r2.width;
              r17 = H.globalValue("Math");
              r0 = r17.max;
              r29 = 1;
              r0 = Reflect.apply(r0, r17, [r29, r28]);
              r30 = r16 / r0;
              r22[8] = r30;
              r0 = 0.72;
              r32 = r30 * r0;
              r22[9] = r32;
              r21 = H.globalValue("Math");
              r17 = r21.max;
              r26 = H.globalValue("Math");
              r16 = r26.max;
              r0 = r24.length;
              r0 = Reflect.apply(r16, r26, [r29, r0]);
              r26 = r32 / r0;
              r16 = 2;
              r0 = 0.82;
              r0 = r26 * r0;
              r33 = Reflect.apply(r17, r21, [r16, r0]);
              r22[10] = r33;
              r0 = r24.length;
              r0 = r0 * r28;
              r21 = 14;
              r31 = r0 <= r21;
              r22[11] = r31;
              r17 = r1[4];
              r0 = r17.default;
              r16 = r3[33];
              r29 = r18;
              if (!(r16 === r25)) { block = 1078; continue; }
              r16 = r3[34];
              if (!(r16 === r24)) { block = 1078; continue; }
              r16 = r3[35];
              if (!(r16 === r23)) { block = 1078; continue; }
              r26 = r3[36];
              block = 1170; continue;
            case 1078:
              handler = -1;
              r16 = r3[37];
              if (!(r16 === r25)) { block = 1100; continue; }
              r16 = r3[38];
              if (!(r16 === r23)) { block = 1100; continue; }
              r18 = r3[39];
              block = 1129; continue;
            case 1100:
              handler = -1;
              r16 = make25039(r22);
              r34 = 37;
              r3[r34] = r25;
              r34 = 38;
              r3[r34] = r23;
              r34 = 39;
              r3[r34] = r16;
              r18 = r16;
            case 1129:
              handler = -1;
              r16 = r24.map;
              r16 = Reflect.apply(r16, r24, [r18]);
              r18 = 33;
              r3[r18] = r25;
              r18 = 34;
              r3[r18] = r24;
              r18 = 35;
              r3[r18] = r23;
              r18 = 36;
              r3[r18] = r16;
              r26 = r16;
            case 1170:
              handler = -1;
              r16 = r3[40];
              if (!(r16 === r26)) { block = 1184; continue; }
              r16 = r3[41];
              block = 1232; continue;
            case 1184:
              handler = -1;
              r18 = r1[6];
              r34 = r18.jsx;
              r18 = r17.Defs;
              r17 = {children: null};
              r17.children = r26;
              r17 = Reflect.apply(r34, r12, [r18, r17]);
              r18 = 40;
              r3[r18] = r26;
              r18 = 41;
              r3[r18] = r17;
              r16 = r17;
            case 1232:
              handler = -1;
              r17 = r3[42];
              if (!(r17 === r14)) { block = 1270; continue; }
              r17 = r3[43];
              if (!(r17 === r2)) { block = 1270; continue; }
              r17 = r3[44];
              if (!(r17 === r27)) { block = 1270; continue; }
              r17 = r3[45];
              if (!(r17 === r29)) { block = 1270; continue; }
              r17 = r3[46];
              block = 1353; continue;
            case 1270:
              handler = -1;
              r18 = r1[6];
              r34 = r18.jsx;
              r26 = r1[24];
              r18 = {ticks: null, frame: null, yFor: null, colors: null};
              r18.ticks = r27;
              r18.frame = r2;
              r18.yFor = r29;
              r18.colors = r14;
              r18 = Reflect.apply(r34, r12, [r26, r18]);
              r26 = 42;
              r3[r26] = r14;
              r26 = 43;
              r3[r26] = r2;
              r26 = 44;
              r3[r26] = r27;
              r26 = 45;
              r3[r26] = r29;
              r26 = 46;
              r3[r26] = r18;
              r17 = r18;
            case 1353:
              handler = -1;
              r26 = r3[47];
              r18 = r2.left;
              if (!(r26 === r18)) { block = 1380; continue; }
              r18 = r3[48];
              if (!(r18 === r30)) { block = 1380; continue; }
              r34 = r3[49];
              block = 1414; continue;
            case 1380:
              handler = -1;
              r18 = make25040(r22);
              r27 = r2.left;
              r26 = 47;
              r3[r26] = r27;
              r26 = 48;
              r3[r26] = r30;
              r26 = 49;
              r3[r26] = r18;
              r34 = r18;
            case 1414:
              handler = -1;
              r18 = r1[6];
              r27 = r18.jsx;
              r26 = r1[25];
              r18 = {labels: null, frame: null, spacing: null, xFor: null, colors: null};
              r18.labels = r35;
              r18.frame = r2;
              r18.spacing = r30;
              r18.xFor = r34;
              r18.colors = r14;
              r18 = Reflect.apply(r27, r12, [r26, r18]);
              r26 = r3[50];
              if (!(r26 === r33)) { block = 1559; continue; }
              r27 = r3[51];
              r26 = r14.textSecondary;
              if (!(r27 === r26)) { block = 1559; continue; }
              r27 = r3[52];
              r26 = r2.left;
              if (!(r27 === r26)) { block = 1559; continue; }
              r26 = r3[53];
              if (!(r26 === r32)) { block = 1559; continue; }
              r26 = r3[54];
              if (!(r26 === r24)) { block = 1559; continue; }
              r26 = r3[55];
              if (!(r26 === r31)) { block = 1559; continue; }
              r26 = r3[56];
              if (!(r26 === r30)) { block = 1559; continue; }
              r26 = r3[57];
              if (!(r26 === r23)) { block = 1559; continue; }
              r26 = r3[58];
              if (!(r26 === r29)) { block = 1559; continue; }
              r26 = r3[59];
              if (!(r26 === r20)) { block = 1559; continue; }
              r27 = r3[60];
              block = 1654; continue;
            case 1559:
              handler = -1;
              r22 = make25041(r22);
              r26 = 50;
              r3[r26] = r33;
              r33 = r14.textSecondary;
              r26 = 51;
              r3[r26] = r33;
              r33 = r2.left;
              r26 = 52;
              r3[r26] = r33;
              r26 = 53;
              r3[r26] = r32;
              r26 = 54;
              r3[r26] = r24;
              r26 = 55;
              r3[r26] = r31;
              r26 = 56;
              r3[r26] = r30;
              r26 = 57;
              r3[r26] = r23;
              r26 = 58;
              r3[r26] = r29;
              r26 = 59;
              r3[r26] = r20;
              r26 = 60;
              r3[r26] = r22;
              r27 = r22;
            case 1654:
              handler = -1;
              r26 = H.globalValue("Array");
              r22 = r26.from;
              r19 = {length: null};
              r19.length = r28;
              r19 = Reflect.apply(r22, r26, [r19, r27]);
              r22 = 6;
              r3[r22] = r14;
              r22 = 7;
              r3[r22] = r2;
              r22 = 8;
              r3[r22] = r15;
              r22 = 9;
              r3[r22] = r25;
              r22 = 10;
              r3[r22] = r24;
              r22 = 11;
              r3[r22] = r23;
              r22 = 12;
              r3[r22] = r10;
              r22 = 13;
              r3[r22] = r0;
              r3[r21] = r10;
              r21 = 15;
              r3[r21] = r15;
              r21 = 16;
              r3[r21] = r16;
              r21 = 17;
              r3[r21] = r17;
              r21 = 18;
              r3[r21] = r18;
              r21 = 19;
              r3[r21] = r19;
              r21 = 20;
              r3[r21] = r20;
              r13 = r20;
              r4 = r19;
              r5 = r18;
              r6 = r17;
              r7 = r16;
              r8 = r15;
              r9 = r10;
              r11 = r0;
            case 1807:
              handler = -1;
              r10 = r3[61];
              r0 = r14.textMuted;
              if (!(r10 === r0)) { block = 1863; continue; }
              r10 = r3[62];
              r0 = r2.left;
              if (!(r10 === r0)) { block = 1863; continue; }
              r10 = r3[63];
              r0 = r2.right;
              if (!(r10 === r0)) { block = 1863; continue; }
              r0 = r3[64];
              if (!(r0 === r13)) { block = 1863; continue; }
              r10 = r3[65];
              block = 1986; continue;
            case 1863:
              handler = -1;
              r0 = r1[6];
              r16 = r0.jsx;
              r0 = r1[4];
              r15 = r0.Line;
              r0 = {x1: null, y1: null, x2: null, y2: null, stroke: null, strokeWidth: 1};
              r17 = r2.left;
              r0.x1 = r17;
              r0.y1 = r13;
              r17 = r2.right;
              r0.x2 = r17;
              r0.y2 = r13;
              r17 = r14.textMuted;
              r0.stroke = r17;
              r0 = Reflect.apply(r16, r12, [r15, r0]);
              r15 = r14.textMuted;
              r14 = 61;
              r3[r14] = r15;
              r15 = r2.left;
              r14 = 62;
              r3[r14] = r15;
              r14 = r2.right;
              r2 = 63;
              r3[r2] = r14;
              r2 = 64;
              r3[r2] = r13;
              r2 = 65;
              r3[r2] = r0;
              r10 = r0;
            case 1986:
              handler = -1;
              r0 = r3[66];
              if (!(r0 === r11)) { block = 2059; continue; }
              r0 = r3[67];
              if (!(r0 === r10)) { block = 2059; continue; }
              r0 = r3[68];
              if (!(r0 === r9)) { block = 2059; continue; }
              r0 = r3[69];
              if (!(r0 === r8)) { block = 2059; continue; }
              r0 = r3[70];
              if (!(r0 === r7)) { block = 2059; continue; }
              r0 = r3[71];
              if (!(r0 === r6)) { block = 2059; continue; }
              r0 = r3[72];
              if (!(r0 === r5)) { block = 2059; continue; }
              r0 = r3[73];
              if (!(r0 === r4)) { block = 2059; continue; }
              r0 = r3[74];
              block = 2186; continue;
            case 2059:
              handler = -1;
              r1 = r1[6];
              r2 = r1.jsxs;
              r1 = {width: null, height: null, children: null};
              r1.width = r9;
              r1.height = r8;
              r13 = [];
              r13[0] = r7;
              r13[1] = r6;
              r13[2] = r5;
              r13[3] = r4;
              r13[4] = r10;
              r1.children = r13;
              r1 = Reflect.apply(r2, r12, [r11, r1]);
              r2 = 66;
              r3[r2] = r11;
              r2 = 67;
              r3[r2] = r10;
              r2 = 68;
              r3[r2] = r9;
              r2 = 69;
              r3[r2] = r8;
              r2 = 70;
              r3[r2] = r7;
              r2 = 71;
              r3[r2] = r6;
              r2 = 72;
              r3[r2] = r5;
              r2 = 73;
              r3[r2] = r4;
              r2 = 74;
              r3[r2] = r1;
              r0 = r1;
            case 2186:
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

  // F14269 · _temp
  function make14269(env) {
    return H.capture(function _temp(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_points = arg2.points;
      const get_length = get_points.length;
      return Reflect.apply(get_max, global_Math, [arg1, get_length]);
    }, env);
  }

  // F14270 · LineChartBody
  function make14270(env) {
    return H.capture(function LineChartBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r24 = H.scope(env);
              r0 = arg1;
              r3 = r1[0];
              r2 = r1[1];
              r2 = r2[7];
              r12 = void 0;
              r2 = Reflect.apply(r3, r12, [r2]);
              r3 = r2.c;
              r2 = 69;
              r3 = Reflect.apply(r3, r12, [r2]);
              r26 = r0.series;
              r27 = r0.palette;
              r24[0] = r27;
              r18 = r0.width;
              r19 = r0.height;
              r29 = r0.area;
              r24[1] = r29;
              r15 = r0.colors;
              r24[2] = r15;
              r0 = r1[2];
              r0 = r0.useId;
              r4 = Reflect.apply(r0, r12, []);
              r0 = r3[0];
              if (!(r0 === r4)) { block = 114; continue; }
              r25 = r3[1];
              block = 205; continue;
            case 114:
              handler = -1;
              r2 = r3[2];
              r0 = globalThis;
              r6 = H.globalValue("Symbol");
              r5 = r6.for;
              r0 = "react.memo_cache_sentinel";
              r0 = Reflect.apply(r5, r6, [r0]);
              if (r2 === r0) { block = 150; continue; }
              r5 = r3[2];
              block = 174; continue;
            case 150:
              handler = -1;
              r0 = new RegExp("[^a-zA-Z0-9_-]", "g");
              r2 = 2;
              r3[r2] = r0;
              r5 = r0;
            case 174:
              handler = -1;
              r2 = r4.replace;
              r0 = "";
              r0 = Reflect.apply(r2, r4, [r5, r0]);
              r2 = 0;
              r3[r2] = r4;
              r2 = 1;
              r3[r2] = r0;
              r25 = r0;
            case 205:
              handler = -1;
              r24[3] = r25;
              r0 = r3[3];
              if (!(r0 === r19)) { block = 231; continue; }
              r0 = r3[4];
              if (!(r0 === r18)) { block = 231; continue; }
              r13 = r3[5];
              block = 265; continue;
            case 231:
              handler = -1;
              r0 = r1[23];
              r0 = Reflect.apply(r0, r12, [r18, r19]);
              r2 = 3;
              r3[r2] = r19;
              r2 = 4;
              r3[r2] = r18;
              r2 = 5;
              r3[r2] = r0;
              r13 = r0;
            case 265:
              handler = -1;
              r24[4] = r13;
              r2 = r3[6];
              r4 = r26[0];
              r17 = null;
              r5 = r4 == r17;
              r0 = void 0;
              if (r5) { block = 294; continue; }
              r0 = r4.points;
            case 294:
              handler = -1;
              if (!(r2 === r0)) { block = 304; continue; }
              r28 = r3[7];
              block = 381; continue;
            case 304:
              handler = -1;
              r2 = r26[0];
              r4 = r2 == r17;
              r0 = void 0;
              if (r4) { block = 337; continue; }
              r5 = r2.points;
              r4 = r5.map;
              r2 = r1[30];
              r0 = Reflect.apply(r4, r5, [r2]);
            case 337:
              handler = -1;
              if (!(r0 == r17)) { block = 345; continue; }
              r0 = [];
            case 345:
              handler = -1;
              r2 = r26[0];
              r5 = r2 == r17;
              r4 = void 0;
              if (r5) { block = 364; continue; }
              r4 = r2.points;
            case 364:
              handler = -1;
              r2 = 6;
              r3[r2] = r4;
              r2 = 7;
              r3[r2] = r0;
              r28 = r0;
            case 381:
              handler = -1;
              r24[5] = r28;
              r0 = r3[8];
              if (!(r0 === r29)) { block = 506; continue; }
              r0 = r3[9];
              if (!(r0 === r15)) { block = 506; continue; }
              r0 = r3[10];
              if (!(r0 === r13)) { block = 506; continue; }
              r0 = r3[11];
              if (!(r0 === r19)) { block = 506; continue; }
              r0 = r3[12];
              if (!(r0 === r28)) { block = 506; continue; }
              r0 = r3[13];
              if (!(r0 === r27)) { block = 506; continue; }
              r0 = r3[14];
              if (!(r0 === r26)) { block = 506; continue; }
              r0 = r3[15];
              if (!(r0 === r25)) { block = 506; continue; }
              r0 = r3[16];
              if (!(r0 === r18)) { block = 506; continue; }
              r11 = r3[17];
              r16 = r3[18];
              r24[6] = r16;
              r10 = r3[19];
              r8 = r3[20];
              r7 = r3[21];
              r6 = r3[22];
              r5 = r3[23];
              r4 = r3[24];
              r2 = r3[25];
              r24[7] = r2;
              block = 1598; continue;
            case 506:
              handler = -1;
              r20 = [];
              r0 = r26;
              r9 = H.begin(r0);
            case 516:
              handler = -1;
              r14 = r0;
              step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
              r21 = r9;
              if (r21 === r12) { block = 589; continue; }
              handler = 582;
              r22 = r14.points;
              r14 = r22;
              r21 = H.begin(r14);
            case 542:
              handler = 582;
              r22 = r14;
              step = H.next(r21); if (step) { r22 = step.value; } else { r21 = r22 = void 0; };
              r23 = r21;
              if (r23 === r12) { block = 580; continue; }
              handler = 573;
              r23 = r20.push;
              r22 = r22.value;
              r22 = Reflect.apply(r23, r20, [r22]);
              block = 542; continue;
            case 573:
              handler = 582;
              r14 = caught;
              H.close(r21, true);
              throw r14;
            case 580:
              handler = 582;
              block = 516; continue;
            case 582:
              handler = -1;
              r0 = caught;
              H.close(r9, true);
              throw r0;
            case 589:
              handler = -1;
              r14 = r1[0];
              r9 = r1[1];
              r0 = r9[10];
              r0 = Reflect.apply(r14, r12, [r0]);
              r0 = r0.valueRange;
              r0 = Reflect.apply(r0, r12, [r20]);
              if (!(r0 == r17)) { block = 631; continue; }
              r0 = {min: 0, max: 1};
            case 631:
              handler = -1;
              r20 = r9[10];
              r20 = Reflect.apply(r14, r12, [r20]);
              r22 = r20.padRange;
              r21 = r0.min;
              r20 = r0.max;
              r0 = 0.08;
              r0 = Reflect.apply(r22, r12, [r21, r20, r0]);
              r9 = r9[10];
              r9 = Reflect.apply(r14, r12, [r9]);
              r20 = r9.axisTicks;
              r14 = r0.min;
              r9 = r0.max;
              r0 = 4;
              r23 = Reflect.apply(r20, r12, [r14, r9, r0]);
              r24[7] = r23;
              r31 = make25042(r24);
              r24[8] = r31;
              r0 = r23.min;
              r14 = 0;
              if (!(r0 <= r14)) { block = 746; continue; }
              r0 = r23.max;
              r9 = r0 >= r14;
              r0 = 0;
              if (r9) { block = 770; continue; }
            case 746:
              handler = -1;
              r9 = r23.min;
              if (r9 > r14) { block = 762; continue; }
              r9 = r23.max;
              block = 767; continue;
            case 762:
              handler = -1;
              r9 = r23.min;
            case 767:
              handler = -1;
              r0 = r9;
            case 770:
              handler = -1;
              r9 = Reflect.apply(r31, r12, [r0]);
              r24[6] = r9;
              r14 = r3[26];
              r0 = r13.left;
              if (!(r14 === r0)) { block = 811; continue; }
              r14 = r3[27];
              r0 = r13.width;
              if (!(r14 === r0)) { block = 811; continue; }
              r32 = r3[28];
              block = 850; continue;
            case 811:
              handler = -1;
              r0 = make25043(r24);
              r20 = r13.left;
              r14 = 26;
              r3[r14] = r20;
              r20 = r13.width;
              r14 = 27;
              r3[r14] = r20;
              r14 = 28;
              r3[r14] = r0;
              r32 = r0;
            case 850:
              handler = -1;
              r24[9] = r32;
              r21 = r1[4];
              r0 = r21.default;
              r14 = r3[29];
              if (!(r14 === r29)) { block = 901; continue; }
              r14 = r3[30];
              if (!(r14 === r27)) { block = 901; continue; }
              r14 = r3[31];
              if (!(r14 === r26)) { block = 901; continue; }
              r14 = r3[32];
              if (!(r14 === r25)) { block = 901; continue; }
              r20 = r3[33];
              block = 990; continue;
            case 901:
              handler = -1;
              r14 = null;
              if (!r29) { block = 952; continue; }
              r22 = r1[6];
              r30 = r22.jsx;
              r22 = r21.Defs;
              r21 = {children: null};
              r34 = r26.map;
              r33 = make25044(r24);
              r33 = Reflect.apply(r34, r26, [r33]);
              r21.children = r33;
              r14 = Reflect.apply(r30, r12, [r22, r21]);
            case 952:
              handler = -1;
              r21 = 29;
              r3[r21] = r29;
              r21 = 30;
              r3[r21] = r27;
              r21 = 31;
              r3[r21] = r26;
              r21 = 32;
              r3[r21] = r25;
              r21 = 33;
              r3[r21] = r14;
              r20 = r14;
            case 990:
              handler = -1;
              r14 = r1[6];
              r30 = r14.jsx;
              r22 = r1[24];
              r21 = {ticks: null, frame: null, yFor: null, colors: null};
              r21.ticks = r23;
              r21.frame = r13;
              r21.yFor = r31;
              r21.colors = r15;
              r21 = Reflect.apply(r30, r12, [r22, r21]);
              r22 = r28.length;
              r33 = 1;
              if (r22 > r33) { block = 1054; continue; }
              r34 = r13.width;
              block = 1072; continue;
            case 1054:
              handler = -1;
              r30 = r13.width;
              r22 = r28.length;
              r22 = r22 - r33;
              r34 = r30 / r22;
            case 1072:
              handler = -1;
              r30 = r3[34];
              r22 = r28.length;
              if (!(r30 === r22)) { block = 1099; continue; }
              r22 = r3[35];
              if (!(r22 === r32)) { block = 1099; continue; }
              r33 = r3[36];
              block = 1133; continue;
            case 1099:
              handler = -1;
              r22 = make25045(r24);
              r35 = r28.length;
              r30 = 34;
              r3[r30] = r35;
              r30 = 35;
              r3[r30] = r32;
              r30 = 36;
              r3[r30] = r22;
              r33 = r22;
            case 1133:
              handler = -1;
              r22 = r3[37];
              if (!(r22 === r15)) { block = 1179; continue; }
              r22 = r3[38];
              if (!(r22 === r13)) { block = 1179; continue; }
              r22 = r3[39];
              if (!(r22 === r28)) { block = 1179; continue; }
              r22 = r3[40];
              if (!(r22 === r34)) { block = 1179; continue; }
              r22 = r3[41];
              if (!(r22 === r33)) { block = 1179; continue; }
              r22 = r3[42];
              block = 1269; continue;
            case 1179:
              handler = -1;
              r35 = r14.jsx;
              r30 = r1[25];
              r14 = {labels: null, frame: null, spacing: null, xFor: null, colors: null};
              r14.labels = r28;
              r14.frame = r13;
              r14.spacing = r34;
              r14.xFor = r33;
              r14.colors = r15;
              r14 = Reflect.apply(r35, r12, [r30, r14]);
              r30 = 37;
              r3[r30] = r15;
              r30 = 38;
              r3[r30] = r13;
              r30 = 39;
              r3[r30] = r28;
              r30 = 40;
              r3[r30] = r34;
              r30 = 41;
              r3[r30] = r33;
              r30 = 42;
              r3[r30] = r14;
              r22 = r14;
            case 1269:
              handler = -1;
              r14 = r3[43];
              if (!(r14 === r29)) { block = 1352; continue; }
              r14 = r3[44];
              if (!(r14 === r9)) { block = 1352; continue; }
              r14 = r3[45];
              if (!(r14 === r15)) { block = 1352; continue; }
              r30 = r3[46];
              r14 = r13.right;
              if (!(r30 === r14)) { block = 1352; continue; }
              r14 = r3[47];
              if (!(r14 === r27)) { block = 1352; continue; }
              r14 = r3[48];
              if (!(r14 === r26)) { block = 1352; continue; }
              r14 = r3[49];
              if (!(r14 === r25)) { block = 1352; continue; }
              r14 = r3[50];
              if (!(r14 === r32)) { block = 1352; continue; }
              r14 = r3[51];
              if (!(r14 === r31)) { block = 1352; continue; }
              r14 = r3[52];
              block = 1445; continue;
            case 1352:
              handler = -1;
              r30 = r26.map;
              r24 = make25046(r24);
              r24 = Reflect.apply(r30, r26, [r24]);
              r30 = 43;
              r3[r30] = r29;
              r30 = 44;
              r3[r30] = r9;
              r30 = 45;
              r3[r30] = r15;
              r33 = r13.right;
              r30 = 46;
              r3[r30] = r33;
              r30 = 47;
              r3[r30] = r27;
              r30 = 48;
              r3[r30] = r26;
              r30 = 49;
              r3[r30] = r25;
              r30 = 50;
              r3[r30] = r32;
              r30 = 51;
              r3[r30] = r31;
              r30 = 52;
              r3[r30] = r24;
              r14 = r24;
            case 1445:
              handler = -1;
              r24 = 8;
              r3[r24] = r29;
              r24 = 9;
              r3[r24] = r15;
              r24 = 10;
              r3[r24] = r13;
              r24 = 11;
              r3[r24] = r19;
              r24 = 12;
              r3[r24] = r28;
              r24 = 13;
              r3[r24] = r27;
              r24 = 14;
              r3[r24] = r26;
              r24 = 15;
              r3[r24] = r25;
              r24 = 16;
              r3[r24] = r18;
              r24 = 17;
              r3[r24] = r0;
              r24 = 18;
              r3[r24] = r9;
              r24 = 19;
              r3[r24] = r14;
              r24 = 20;
              r3[r24] = r18;
              r24 = 21;
              r3[r24] = r19;
              r24 = 22;
              r3[r24] = r20;
              r24 = 23;
              r3[r24] = r21;
              r24 = 24;
              r3[r24] = r22;
              r24 = 25;
              r3[r24] = r23;
              r10 = r14;
              r2 = r23;
              r4 = r22;
              r5 = r21;
              r6 = r20;
              r7 = r19;
              r8 = r18;
              r16 = r9;
              r11 = r0;
            case 1598:
              handler = -1;
              r0 = r3[53];
              if (!(r0 === r16)) { block = 1675; continue; }
              r0 = r3[54];
              if (!(r0 === r15)) { block = 1675; continue; }
              r9 = r3[55];
              r0 = r13.left;
              if (!(r9 === r0)) { block = 1675; continue; }
              r9 = r3[56];
              r0 = r13.right;
              if (!(r9 === r0)) { block = 1675; continue; }
              r9 = r3[57];
              r0 = r2.max;
              if (!(r9 === r0)) { block = 1675; continue; }
              r9 = r3[58];
              r0 = r2.min;
              if (!(r9 === r0)) { block = 1675; continue; }
              r9 = r3[59];
              block = 1847; continue;
            case 1675:
              handler = -1;
              r0 = r2.min;
              r18 = 0;
              r14 = r0 <= r18;
              r0 = null;
              if (!r14) { block = 1775; continue; }
              r14 = r2.max;
              r14 = r14 >= r18;
              r0 = null;
              if (!r14) { block = 1775; continue; }
              r14 = r1[6];
              r18 = r14.jsx;
              r14 = r1[4];
              r17 = r14.Line;
              r14 = {x1: null, y1: null, x2: null, y2: null, stroke: null, strokeWidth: 1};
              r19 = r13.left;
              r14.x1 = r19;
              r14.y1 = r16;
              r19 = r13.right;
              r14.x2 = r19;
              r14.y2 = r16;
              r19 = r15.textMuted;
              r14.stroke = r19;
              r0 = Reflect.apply(r18, r12, [r17, r14]);
            case 1775:
              handler = -1;
              r14 = 53;
              r3[r14] = r16;
              r14 = 54;
              r3[r14] = r15;
              r15 = r13.left;
              r14 = 55;
              r3[r14] = r15;
              r14 = r13.right;
              r13 = 56;
              r3[r13] = r14;
              r14 = r2.max;
              r13 = 57;
              r3[r13] = r14;
              r13 = r2.min;
              r2 = 58;
              r3[r2] = r13;
              r2 = 59;
              r3[r2] = r0;
              r9 = r0;
            case 1847:
              handler = -1;
              r0 = r3[60];
              if (!(r0 === r11)) { block = 1920; continue; }
              r0 = r3[61];
              if (!(r0 === r10)) { block = 1920; continue; }
              r0 = r3[62];
              if (!(r0 === r9)) { block = 1920; continue; }
              r0 = r3[63];
              if (!(r0 === r8)) { block = 1920; continue; }
              r0 = r3[64];
              if (!(r0 === r7)) { block = 1920; continue; }
              r0 = r3[65];
              if (!(r0 === r6)) { block = 1920; continue; }
              r0 = r3[66];
              if (!(r0 === r5)) { block = 1920; continue; }
              r0 = r3[67];
              if (!(r0 === r4)) { block = 1920; continue; }
              r0 = r3[68];
              block = 2047; continue;
            case 1920:
              handler = -1;
              r1 = r1[6];
              r2 = r1.jsxs;
              r1 = {width: null, height: null, children: null};
              r1.width = r8;
              r1.height = r7;
              r13 = [];
              r13[0] = r6;
              r13[1] = r5;
              r13[2] = r4;
              r13[3] = r10;
              r13[4] = r9;
              r1.children = r13;
              r1 = Reflect.apply(r2, r12, [r11, r1]);
              r2 = 60;
              r3[r2] = r11;
              r2 = 61;
              r3[r2] = r10;
              r2 = 62;
              r3[r2] = r9;
              r2 = 63;
              r3[r2] = r8;
              r2 = 64;
              r3[r2] = r7;
              r2 = 65;
              r3[r2] = r6;
              r2 = 66;
              r3[r2] = r5;
              r2 = 67;
              r3[r2] = r4;
              r2 = 68;
              r3[r2] = r1;
              r0 = r1;
            case 2047:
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

  // F14271 · _temp3
  function make14271(env) {
    return H.capture(function _temp3(arg1) {
      return arg1.value;
    }, env);
  }

  // F14272 · _temp2
  function make14272(env) {
    return H.capture(function _temp2(arg1) {
      return arg1.label;
    }, env);
  }

  // F14273 · ScatterChartBody
  function make14273(env) {
    return H.capture(function ScatterChartBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = H.scope(env);
              r2 = arg1;
              r4 = r1[0];
              r3 = r1[1];
              r3 = r3[7];
              r10 = void 0;
              r3 = Reflect.apply(r4, r10, [r3]);
              r4 = r3.c;
              r3 = 45;
              r3 = Reflect.apply(r4, r10, [r3]);
              r13 = r2.series;
              r14 = r2.palette;
              r0[0] = r14;
              r4 = r2.width;
              r8 = r2.height;
              r15 = r2.colors;
              r0[1] = r15;
              r2 = r3[0];
              if (!(r2 === r8)) { block = 98; continue; }
              r2 = r3[1];
              if (!(r2 === r4)) { block = 98; continue; }
              r18 = r3[2];
              block = 131; continue;
            case 98:
              handler = -1;
              r2 = r1[23];
              r2 = Reflect.apply(r2, r10, [r4, r8]);
              r5 = 0;
              r3[r5] = r8;
              r5 = 1;
              r3[r5] = r4;
              r5 = 2;
              r3[r5] = r2;
              r18 = r2;
            case 131:
              handler = -1;
              r0[2] = r18;
              r5 = r3[3];
              r6 = r13[0];
              r9 = null;
              r7 = r6 == r9;
              r2 = void 0;
              if (r7) { block = 160; continue; }
              r2 = r6.points;
            case 160:
              handler = -1;
              if (!(r5 === r2)) { block = 170; continue; }
              r17 = r3[4];
              block = 247; continue;
            case 170:
              handler = -1;
              r5 = r13[0];
              r6 = r5 == r9;
              r2 = void 0;
              if (r6) { block = 203; continue; }
              r7 = r5.points;
              r6 = r7.map;
              r5 = r1[33];
              r2 = Reflect.apply(r6, r7, [r5]);
            case 203:
              handler = -1;
              if (!(r2 == r9)) { block = 211; continue; }
              r2 = [];
            case 211:
              handler = -1;
              r5 = r13[0];
              r7 = r5 == r9;
              r6 = void 0;
              if (r7) { block = 230; continue; }
              r6 = r5.points;
            case 230:
              handler = -1;
              r5 = 3;
              r3[r5] = r6;
              r5 = 4;
              r3[r5] = r2;
              r17 = r2;
            case 247:
              handler = -1;
              r2 = r3[5];
              if (!(r2 === r13)) { block = 264; continue; }
              r6 = r3[6];
              block = 483; continue;
            case 264:
              handler = -1;
              r11 = [];
              r2 = r13;
              r5 = H.begin(r2);
            case 274:
              handler = -1;
              r7 = r2;
              step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
              r12 = r5;
              if (r12 === r10) { block = 347; continue; }
              handler = 340;
              r16 = r7.points;
              r7 = r16;
              r12 = H.begin(r7);
            case 300:
              handler = 340;
              r16 = r7;
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r19 = r12;
              if (r19 === r10) { block = 338; continue; }
              handler = 331;
              r19 = r11.push;
              r16 = r16.value;
              r16 = Reflect.apply(r19, r11, [r16]);
              block = 300; continue;
            case 331:
              handler = 340;
              r7 = caught;
              H.close(r12, true);
              throw r7;
            case 338:
              handler = 340;
              block = 274; continue;
            case 340:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 347:
              handler = -1;
              r7 = r1[0];
              r5 = r1[1];
              r2 = r5[10];
              r2 = Reflect.apply(r7, r10, [r2]);
              r2 = r2.valueRange;
              r2 = Reflect.apply(r2, r10, [r11]);
              if (!(r2 == r9)) { block = 389; continue; }
              r2 = {min: 0, max: 1};
            case 389:
              handler = -1;
              r9 = r5[10];
              r9 = Reflect.apply(r7, r10, [r9]);
              r12 = r9.padRange;
              r11 = r2.min;
              r9 = r2.max;
              r2 = 0.12;
              r2 = Reflect.apply(r12, r10, [r11, r9, r2]);
              r5 = r5[10];
              r5 = Reflect.apply(r7, r10, [r5]);
              r9 = r5.axisTicks;
              r7 = r2.min;
              r5 = r2.max;
              r2 = 4;
              r2 = Reflect.apply(r9, r10, [r7, r5, r2]);
              r5 = 5;
              r3[r5] = r13;
              r5 = 6;
              r3[r5] = r2;
              r6 = r2;
            case 483:
              handler = -1;
              r0[3] = r6;
              r5 = r3[7];
              r2 = r18.bottom;
              if (!(r5 === r2)) { block = 545; continue; }
              r5 = r3[8];
              r2 = r18.height;
              if (!(r5 === r2)) { block = 545; continue; }
              r5 = r3[9];
              r2 = r6.max;
              if (!(r5 === r2)) { block = 545; continue; }
              r5 = r3[10];
              r2 = r6.min;
              if (!(r5 === r2)) { block = 545; continue; }
              r9 = r3[11];
              block = 608; continue;
            case 545:
              handler = -1;
              r2 = make25047(r0);
              r7 = r18.bottom;
              r5 = 7;
              r3[r5] = r7;
              r7 = r18.height;
              r5 = 8;
              r3[r5] = r7;
              r7 = r6.max;
              r5 = 9;
              r3[r5] = r7;
              r7 = r6.min;
              r5 = 10;
              r3[r5] = r7;
              r5 = 11;
              r3[r5] = r2;
              r9 = r2;
            case 608:
              handler = -1;
              r0[4] = r9;
              r2 = globalThis;
              r11 = H.globalValue("Math");
              r7 = r11.max;
              r5 = r17.length;
              r2 = 1;
              r5 = Reflect.apply(r7, r11, [r2, r5]);
              r2 = r18.width;
              r16 = r2 / r5;
              r0[5] = r16;
              r5 = r3[12];
              r2 = r18.left;
              if (!(r5 === r2)) { block = 679; continue; }
              r2 = r3[13];
              if (!(r2 === r16)) { block = 679; continue; }
              r11 = r3[14];
              block = 713; continue;
            case 679:
              handler = -1;
              r2 = make25048(r0);
              r7 = r18.left;
              r5 = 12;
              r3[r5] = r7;
              r5 = 13;
              r3[r5] = r16;
              r5 = 14;
              r3[r5] = r2;
              r11 = r2;
            case 713:
              handler = -1;
              r0[6] = r11;
              r7 = r13.reduce;
              r5 = r1[32];
              r2 = 0;
              r5 = Reflect.apply(r7, r13, [r5, r2]);
              r2 = 14;
              r12 = r5 <= r2;
              r0[7] = r12;
              r2 = r3[15];
              if (!(r2 === r15)) { block = 784; continue; }
              r2 = r3[16];
              if (!(r2 === r18)) { block = 784; continue; }
              r2 = r3[17];
              if (!(r2 === r6)) { block = 784; continue; }
              r2 = r3[18];
              if (!(r2 === r9)) { block = 784; continue; }
              r7 = r3[19];
              block = 867; continue;
            case 784:
              handler = -1;
              r2 = r1[6];
              r19 = r2.jsx;
              r5 = r1[24];
              r2 = {ticks: null, frame: null, yFor: null, colors: null};
              r2.ticks = r6;
              r2.frame = r18;
              r2.yFor = r9;
              r2.colors = r15;
              r2 = Reflect.apply(r19, r10, [r5, r2]);
              r5 = 15;
              r3[r5] = r15;
              r5 = 16;
              r3[r5] = r18;
              r5 = 17;
              r3[r5] = r6;
              r5 = 18;
              r3[r5] = r9;
              r5 = 19;
              r3[r5] = r2;
              r7 = r2;
            case 867:
              handler = -1;
              r2 = r3[20];
              if (!(r2 === r15)) { block = 913; continue; }
              r2 = r3[21];
              if (!(r2 === r18)) { block = 913; continue; }
              r2 = r3[22];
              if (!(r2 === r17)) { block = 913; continue; }
              r2 = r3[23];
              if (!(r2 === r16)) { block = 913; continue; }
              r2 = r3[24];
              if (!(r2 === r11)) { block = 913; continue; }
              r6 = r3[25];
              block = 1007; continue;
            case 913:
              handler = -1;
              r2 = r1[6];
              r19 = r2.jsx;
              r5 = r1[25];
              r2 = {labels: null, frame: null, spacing: null, xFor: null, colors: null};
              r2.labels = r17;
              r2.frame = r18;
              r2.spacing = r16;
              r2.xFor = r11;
              r2.colors = r15;
              r2 = Reflect.apply(r19, r10, [r5, r2]);
              r5 = 20;
              r3[r5] = r15;
              r5 = 21;
              r3[r5] = r18;
              r5 = 22;
              r3[r5] = r17;
              r5 = 23;
              r3[r5] = r16;
              r5 = 24;
              r3[r5] = r11;
              r5 = 25;
              r3[r5] = r2;
              r6 = r2;
            case 1007:
              handler = -1;
              r2 = r3[26];
              if (!(r2 === r15)) { block = 1064; continue; }
              r2 = r3[27];
              if (!(r2 === r14)) { block = 1064; continue; }
              r2 = r3[28];
              if (!(r2 === r13)) { block = 1064; continue; }
              r2 = r3[29];
              if (!(r2 === r12)) { block = 1064; continue; }
              r2 = r3[30];
              if (!(r2 === r11)) { block = 1064; continue; }
              r2 = r3[31];
              if (!(r2 === r9)) { block = 1064; continue; }
              r5 = r3[32];
              block = 1222; continue;
            case 1064:
              handler = -1;
              r2 = r3[33];
              if (!(r2 === r15)) { block = 1110; continue; }
              r2 = r3[34];
              if (!(r2 === r14)) { block = 1110; continue; }
              r2 = r3[35];
              if (!(r2 === r12)) { block = 1110; continue; }
              r2 = r3[36];
              if (!(r2 === r11)) { block = 1110; continue; }
              r2 = r3[37];
              if (!(r2 === r9)) { block = 1110; continue; }
              r2 = r3[38];
              block = 1160; continue;
            case 1110:
              handler = -1;
              r0 = make25049(r0);
              r16 = 33;
              r3[r16] = r15;
              r16 = 34;
              r3[r16] = r14;
              r16 = 35;
              r3[r16] = r12;
              r16 = 36;
              r3[r16] = r11;
              r16 = 37;
              r3[r16] = r9;
              r16 = 38;
              r3[r16] = r0;
              r2 = r0;
            case 1160:
              handler = -1;
              r0 = r13.map;
              r0 = Reflect.apply(r0, r13, [r2]);
              r2 = 26;
              r3[r2] = r15;
              r2 = 27;
              r3[r2] = r14;
              r2 = 28;
              r3[r2] = r13;
              r2 = 29;
              r3[r2] = r12;
              r2 = 30;
              r3[r2] = r11;
              r2 = 31;
              r3[r2] = r9;
              r2 = 32;
              r3[r2] = r0;
              r5 = r0;
            case 1222:
              handler = -1;
              r0 = r3[39];
              if (!(r0 === r8)) { block = 1268; continue; }
              r0 = r3[40];
              if (!(r0 === r7)) { block = 1268; continue; }
              r0 = r3[41];
              if (!(r0 === r6)) { block = 1268; continue; }
              r0 = r3[42];
              if (!(r0 === r5)) { block = 1268; continue; }
              r0 = r3[43];
              if (!(r0 === r4)) { block = 1268; continue; }
              r0 = r3[44];
              block = 1375; continue;
            case 1268:
              handler = -1;
              r2 = r1[6];
              r9 = r2.jsxs;
              r1 = r1[4];
              r2 = r1.default;
              r1 = {width: null, height: null, children: null};
              r1.width = r4;
              r1.height = r8;
              r11 = [];
              r11[0] = r7;
              r11[1] = r6;
              r11[2] = r5;
              r1.children = r11;
              r1 = Reflect.apply(r9, r10, [r2, r1]);
              r2 = 39;
              r3[r2] = r8;
              r2 = 40;
              r3[r2] = r7;
              r2 = 41;
              r3[r2] = r6;
              r2 = 42;
              r3[r2] = r5;
              r2 = 43;
              r3[r2] = r4;
              r2 = 44;
              r3[r2] = r1;
              r0 = r1;
            case 1375:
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

  // F14274 · _temp5
  function make14274(env) {
    return H.capture(function _temp5(arg1, arg2) {
      const get_points = arg2.points;
      const get_length = get_points.length;
      return arg1 + get_length;
    }, env);
  }

  // F14275 · _temp4
  function make14275(env) {
    return H.capture(function _temp4(arg1) {
      return arg1.label;
    }, env);
  }

  // F14276 · PieChartBody
  function make14276(env) {
    return H.capture(function PieChartBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r27 = H.scope(env);
            r9 = arg1;
            r12 = r11[0];
            r10 = r11[1];
            r10 = r10[7];
            r6 = void 0;
            r10 = Reflect.apply(r12, r6, [r10]);
            r10 = r10.c;
            r0 = 15;
            r12 = Reflect.apply(r10, r6, [r0]);
            r22 = r9.points;
            r23 = r9.palette;
            r27[0] = r23;
            r21 = r9.width;
            r24 = r9.height;
            r25 = r9.colors;
            r27[1] = r25;
            r9 = r12[0];
            if (!(r9 === r25)) { block = 141; continue; }
            r9 = r12[1];
            if (!(r9 === r24)) { block = 141; continue; }
            r9 = r12[2];
            if (!(r9 === r23)) { block = 141; continue; }
            r9 = r12[3];
            if (!(r9 === r22)) { block = 141; continue; }
            r9 = r12[4];
            if (!(r9 === r21)) { block = 141; continue; }
            r16 = r12[5];
            r15 = r12[6];
            r14 = r12[7];
            r13 = r12[8];
            r9 = r12[9];
            block = 546; continue;
          case 141:
            r30 = globalThis;
            r18 = H.globalValue("Symbol");
            r17 = r18.for;
            r10 = "react.early_return_sentinel";
            r28 = Reflect.apply(r17, r18, [r10]);
            r17 = r22.filter;
            r10 = r11[36];
            r17 = Reflect.apply(r17, r22, [r10]);
            r10 = r17.slice;
            r8 = r11[14];
            r0 = 0;
            r32 = Reflect.apply(r10, r17, [r0, r8]);
            r17 = r32.reduce;
            r10 = r11[35];
            r26 = Reflect.apply(r17, r32, [r10, r0]);
            r27[2] = r26;
            r29 = r32.length;
            r20 = null;
            r19 = void 0;
            r18 = void 0;
            r17 = void 0;
            r10 = void 0;
            if (r29 === r0) { block = 464; continue; }
            r8 = r26 <= r0;
            r20 = null;
            r19 = void 0;
            r18 = void 0;
            r17 = void 0;
            r10 = void 0;
            if (r8) { block = 464; continue; }
            r1 = 2;
            r5 = r21 / r1;
            r27[3] = r5;
            r2 = r24 / r1;
            r27[4] = r2;
            r29 = H.globalValue("Math");
            r26 = r29.max;
            r31 = H.globalValue("Math");
            r30 = r31.min;
            r30 = Reflect.apply(r30, r31, [r21, r24]);
            r3 = r30 / r1;
            r4 = 24;
            r1 = 12;
            r1 = r3 - r1;
            r33 = Reflect.apply(r26, r29, [r4, r1]);
            r27[5] = r33;
            r1 = -90;
            r27[6] = r1;
            r29 = r11[4];
            r26 = r29.default;
            r30 = r32.length;
            r1 = 1;
            if (r30 === r1) { block = 377; continue; }
            r30 = r32.map;
            r27 = make25050(r27);
            r27 = Reflect.apply(r30, r32, [r27]);
            block = 449; continue;
          case 377:
            r30 = r11[6];
            r31 = r30.jsx;
            r30 = r29.Circle;
            r29 = {cx: null, cy: null, r: null, fill: null};
            r29.cx = r5;
            r29.cy = r2;
            r29.r = r33;
            r32 = r32[0];
            r32 = r32.color;
            if (r32) { block = 439; continue; }
            r33 = r23.length;
            r2 = r0 % r33;
            r32 = r23[r2];
          case 439:
            r29.fill = r32;
            r27 = Reflect.apply(r31, r6, [r30, r29]);
          case 449:
            r19 = r27;
            r20 = r28;
            r18 = r24;
            r17 = r21;
            r10 = r26;
          case 464:
            r12[r0] = r25;
            r0 = 1;
            r12[r0] = r24;
            r0 = 2;
            r12[r0] = r23;
            r0 = 3;
            r12[r0] = r22;
            r0 = 4;
            r12[r0] = r21;
            r0 = 5;
            r12[r0] = r10;
            r0 = 6;
            r12[r0] = r17;
            r0 = 7;
            r12[r0] = r18;
            r0 = 8;
            r12[r0] = r19;
            r0 = 9;
            r12[r0] = r20;
            r9 = r20;
            r13 = r19;
            r14 = r18;
            r15 = r17;
            r16 = r10;
          case 546:
            r10 = globalThis;
            r18 = H.globalValue("Symbol");
            r17 = r18.for;
            r10 = "react.early_return_sentinel";
            r10 = Reflect.apply(r17, r18, [r10]);
            if (!(r9 === r10)) { block = 689; continue; }
            r10 = r12[10];
            if (!(r10 === r16)) { block = 612; continue; }
            r10 = r12[11];
            if (!(r10 === r15)) { block = 612; continue; }
            r10 = r12[12];
            if (!(r10 === r14)) { block = 612; continue; }
            r10 = r12[13];
            if (!(r10 === r13)) { block = 612; continue; }
            r10 = r12[14];
            block = 687; continue;
          case 612:
            r11 = r11[6];
            r17 = r11.jsx;
            r11 = {width: null, height: null, children: null};
            r11.width = r15;
            r11.height = r14;
            r11.children = r13;
            r11 = Reflect.apply(r17, r6, [r16, r11]);
            r0 = 10;
            r12[r0] = r16;
            r0 = 11;
            r12[r0] = r15;
            r0 = 12;
            r12[r0] = r14;
            r0 = 13;
            r12[r0] = r13;
            r0 = 14;
            r12[r0] = r11;
            r10 = r11;
          case 687:
            return r10;
          case 689:
            return r9;
        }
      }
    }, env);
  }

  // F14277 · _temp7
  function make14277(env) {
    return H.capture(function _temp7(arg1, arg2) {
      const get_value = arg2.value;
      return arg1 + get_value;
    }, env);
  }

  // F14278 · _temp6
  function make14278(env) {
    return H.capture(function _temp6(arg1) {
      const get_value = arg1.value;
      return get_value > 0;
    }, env);
  }

  // F14279 · RadarChartBody
  function make14279(env) {
    return H.capture(function RadarChartBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = H.scope(env);
              r0 = arg1;
              r7 = r0.series;
              r1 = r0.palette;
              r5[0] = r1;
              r6 = r0.width;
              r4 = r0.height;
              r0 = r0.colors;
              r5[1] = r0;
              r3 = void 0;
              r5[2] = r3;
              r5[3] = r3;
              r5[4] = r3;
              r5[5] = r3;
              r5[6] = r3;
              r5[7] = r3;
              r5[8] = r3;
              r5[9] = r3;
              r1 = r7[0];
              r0 = null;
              r2 = r1 == r0;
              r9 = void 0;
              if (r2) { block = 111; continue; }
              r8 = r1.points;
              r2 = r8.map;
              r1 = make25051(r3);
              r9 = Reflect.apply(r2, r8, [r1]);
            case 111:
              handler = -1;
              if (!(r9 == r0)) { block = 119; continue; }
              r9 = [];
            case 119:
              handler = -1;
              r0 = r9.length;
              r5[2] = r0;
              r12 = [];
              r0 = r7;
              r1 = H.begin(r0);
            case 138:
              handler = -1;
              r2 = r0;
              step = H.next(r1); if (step) { r2 = step.value; } else { r1 = r2 = void 0; };
              r8 = r1;
              if (r8 === r3) { block = 211; continue; }
              handler = 204;
              r10 = r2.points;
              r2 = r10;
              r8 = H.begin(r2);
            case 164:
              handler = 204;
              r10 = r2;
              step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
              r11 = r8;
              if (r11 === r3) { block = 202; continue; }
              handler = 195;
              r11 = r12.push;
              r10 = r10.value;
              r10 = Reflect.apply(r11, r12, [r10]);
              block = 164; continue;
            case 195:
              handler = 204;
              r2 = caught;
              H.close(r8, true);
              throw r2;
            case 202:
              handler = 204;
              block = 138; continue;
            case 204:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 211:
              handler = -1;
              r0 = env;
              r8 = globalThis;
              r10 = H.globalValue("Math");
              r2 = r10.max;
              r11 = r12.filter;
              r1 = make25052(r3);
              r17 = Reflect.apply(r11, r12, [r1]);
              r1 = [1];
              r16 = 1;
              r18 = r1;
              r11 = H.append(r18, r17, r16);
              r18 = r2;
              r17 = r1;
              r16 = r10;
              r1 = Reflect.apply(r18, r16, r17);
              r5[3] = r1;
              r1 = 2;
              r12 = r6 / r1;
              r5[4] = r12;
              r2 = r4 / r1;
              r5[5] = r2;
              r11 = H.globalValue("Math");
              r10 = r11.max;
              r14 = H.globalValue("Math");
              r13 = r14.min;
              r15 = r6 / r1;
              r2 = r4 / r1;
              r1 = 22;
              r2 = r2 - r1;
              r1 = 50;
              r1 = r15 - r1;
              r2 = Reflect.apply(r13, r14, [r1, r2]);
              r1 = 20;
              r2 = Reflect.apply(r10, r11, [r1, r2]);
              r5[6] = r2;
              r1 = 8;
              r5[7] = r1;
              r10 = H.globalValue("Math");
              r8 = r10.max;
              r1 = r2 + r1;
              r2 = 24;
              r11 = 4;
              r1 = r12 - r1;
              r1 = r1 - r11;
              r1 = Reflect.apply(r8, r10, [r2, r1]);
              r5[8] = r1;
              r8 = [0.25, 0.5, 0.75, 1];
              r1 = make25053(r5);
              r5[9] = r1;
              r1 = r0[6];
              r2 = r1.jsxs;
              r0 = r0[4];
              r1 = r0.default;
              r0 = {width: null, height: null, children: null};
              r0.width = r6;
              r0.height = r4;
              r6 = r8.map;
              r4 = make25054(r5);
              r6 = Reflect.apply(r6, r8, [r4]);
              r4 = [];
              r4[0] = r6;
              r8 = r9.map;
              r6 = make25055(r5);
              r6 = Reflect.apply(r8, r9, [r6]);
              r4[1] = r6;
              r6 = r7.map;
              r5 = make25056(r5);
              r5 = Reflect.apply(r6, r7, [r5]);
              r4[2] = r5;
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

  // F14280 · gaugeMax
  function make14280(env) {
    return H.capture(function gaugeMax(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = void 0;
              r6 = void 0;
              r2 = 0;
              r1 = 0;
              r0 = arg1;
              r4 = H.begin(r0);
              r3 = globalThis;
            case 16:
              handler = -1;
              r7 = r0;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r7 = r4;
              if (r7 === r5) { block = 74; continue; }
              handler = 67;
              r6 = r9;
              r8 = H.globalValue("Number");
              r7 = r8.isFinite;
              r7 = Reflect.apply(r7, r8, [r9]);
              if (!r7) { block = 65; continue; }
              r8 = r6;
              r7 = r1;
              if (!(r8 > r7)) { block = 65; continue; }
              r1 = r6;
            case 65:
              handler = 67;
              block = 16; continue;
            case 67:
              handler = -1;
              r0 = caught;
              H.close(r4, true);
              throw r0;
            case 74:
              handler = -1;
              r0 = r1;
              if (r0 <= r2) { block = 155; continue; }
              r2 = r1;
              r0 = 100;
              if (r2 <= r0) { block = 153; continue; }
              r2 = env;
              r4 = r2[0];
              r2 = r2[1];
              r2 = r2[10];
              r2 = Reflect.apply(r4, r5, [r2]);
              r4 = r2.niceTickStep;
              r2 = 4;
              r2 = Reflect.apply(r4, r5, [r1, r2]);
              r4 = H.globalValue("Math");
              r3 = r4.ceil;
              r1 = r1 / r2;
              r1 = Reflect.apply(r3, r4, [r1]);
              r1 = r1 * r2;
              return r1;
            case 153:
              handler = -1;
              return r0;
            case 155:
              handler = -1;
              r0 = 100;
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

  // F14281 · GaugeChartBody
  function make14281(env) {
    return H.capture(function GaugeChartBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r19 = H.scope(env);
            r10 = arg1;
            r13 = r11[0];
            r12 = r11[1];
            r12 = r12[7];
            r8 = void 0;
            r12 = Reflect.apply(r13, r8, [r12]);
            r12 = r12.c;
            r0 = 23;
            r12 = Reflect.apply(r12, r8, [r0]);
            r20 = r10.points;
            r21 = r10.palette;
            r19[0] = r21;
            r17 = r10.width;
            r22 = r10.height;
            r23 = r10.colors;
            r19[1] = r23;
            r10 = r12[0];
            if (!(r10 === r23)) { block = 137; continue; }
            r10 = r12[1];
            if (!(r10 === r22)) { block = 137; continue; }
            r10 = r12[2];
            if (!(r10 === r21)) { block = 137; continue; }
            r10 = r12[3];
            if (!(r10 === r20)) { block = 137; continue; }
            r10 = r12[4];
            if (!(r10 === r17)) { block = 137; continue; }
            r16 = r12[5];
            r15 = r12[6];
            r14 = r12[7];
            r13 = r12[8];
            block = 724; continue;
          case 137:
            r10 = r20.slice;
            r9 = r11[15];
            r7 = 0;
            r25 = Reflect.apply(r10, r20, [r7, r9]);
            r18 = r11[38];
            r24 = r25.map;
            r10 = r11[40];
            r10 = Reflect.apply(r24, r25, [r10]);
            r28 = Reflect.apply(r18, r8, [r10]);
            r19[2] = r28;
            r10 = globalThis;
            r26 = H.globalValue("Math");
            r24 = r26.max;
            r30 = H.globalValue("Math");
            r29 = r30.min;
            r27 = r25.length;
            r31 = H.globalValue("Math");
            r18 = r31.floor;
            r0 = 108;
            r0 = r17 / r0;
            r18 = Reflect.apply(r18, r31, [r0]);
            r18 = Reflect.apply(r29, r30, [r27, r18]);
            r6 = 1;
            r29 = Reflect.apply(r24, r26, [r6, r18]);
            r19[3] = r29;
            r26 = H.globalValue("Math");
            r24 = r26.max;
            r30 = H.globalValue("Math");
            r27 = r30.ceil;
            r18 = r25.length;
            r18 = r18 / r29;
            r18 = Reflect.apply(r27, r30, [r18]);
            r24 = Reflect.apply(r24, r26, [r6, r18]);
            r30 = r17 / r29;
            r19[4] = r30;
            r27 = H.globalValue("Math");
            r26 = r27.max;
            r31 = H.globalValue("Math");
            r18 = r31.min;
            r0 = 0.42;
            r1 = r30 * r0;
            r0 = 70;
            r18 = Reflect.apply(r18, r31, [r1, r0]);
            r2 = 14;
            r33 = Reflect.apply(r26, r27, [r2, r18]);
            r26 = H.globalValue("Math");
            r18 = r26.min;
            r3 = 2;
            r1 = r33 * r3;
            r0 = 36;
            r0 = r1 + r0;
            r0 = r24 * r0;
            r18 = Reflect.apply(r18, r26, [r22, r0]);
            r31 = r18 / r24;
            r19[5] = r31;
            r27 = H.globalValue("Math");
            r26 = r27.max;
            r32 = H.globalValue("Math");
            r24 = r32.min;
            r1 = r31 / r3;
            r0 = 18;
            r0 = r1 - r0;
            r24 = Reflect.apply(r24, r32, [r33, r0]);
            r5 = 12;
            r27 = Reflect.apply(r26, r27, [r5, r24]);
            r19[6] = r27;
            r26 = H.globalValue("Math");
            r24 = r26.max;
            r32 = H.globalValue("Math");
            r10 = r32.min;
            r0 = 0.22;
            r1 = r27 * r0;
            r0 = 8;
            r10 = Reflect.apply(r10, r32, [r0, r1]);
            r1 = 5;
            r26 = Reflect.apply(r24, r26, [r1, r10]);
            r19[7] = r26;
            r10 = r11[4];
            r10 = r10.default;
            r24 = r12[9];
            if (!(r24 === r31)) { block = 589; continue; }
            r24 = r12[10];
            if (!(r24 === r30)) { block = 589; continue; }
            r24 = r12[11];
            if (!(r24 === r23)) { block = 589; continue; }
            r24 = r12[12];
            if (!(r24 === r29)) { block = 589; continue; }
            r24 = r12[13];
            if (!(r24 === r28)) { block = 589; continue; }
            r24 = r12[14];
            if (!(r24 === r21)) { block = 589; continue; }
            r24 = r12[15];
            if (!(r24 === r27)) { block = 589; continue; }
            r24 = r12[16];
            if (!(r24 === r26)) { block = 589; continue; }
            r24 = r12[17];
            block = 654; continue;
          case 589:
            r19 = make25057(r19);
            r4 = 9;
            r12[r4] = r31;
            r4 = 10;
            r12[r4] = r30;
            r4 = 11;
            r12[r4] = r23;
            r12[r5] = r29;
            r5 = 13;
            r12[r5] = r28;
            r12[r2] = r21;
            r2 = 15;
            r12[r2] = r27;
            r2 = 16;
            r12[r2] = r26;
            r2 = 17;
            r12[r2] = r19;
            r24 = r19;
          case 654:
            r19 = r25.map;
            r19 = Reflect.apply(r19, r25, [r24]);
            r12[r7] = r23;
            r12[r6] = r22;
            r12[r3] = r21;
            r3 = 3;
            r12[r3] = r20;
            r3 = 4;
            r12[r3] = r17;
            r12[r1] = r10;
            r1 = 6;
            r12[r1] = r17;
            r1 = 7;
            r12[r1] = r18;
            r12[r0] = r19;
            r13 = r19;
            r14 = r18;
            r15 = r17;
            r16 = r10;
          case 724:
            r10 = r12[18];
            if (!(r10 === r16)) { block = 762; continue; }
            r10 = r12[19];
            if (!(r10 === r15)) { block = 762; continue; }
            r10 = r12[20];
            if (!(r10 === r14)) { block = 762; continue; }
            r10 = r12[21];
            if (!(r10 === r13)) { block = 762; continue; }
            r10 = r12[22];
            block = 837; continue;
          case 762:
            r11 = r11[6];
            r17 = r11.jsx;
            r11 = {width: null, height: null, children: null};
            r11.width = r15;
            r11.height = r14;
            r11.children = r13;
            r11 = Reflect.apply(r17, r8, [r16, r11]);
            r0 = 18;
            r12[r0] = r16;
            r0 = 19;
            r12[r0] = r15;
            r0 = 20;
            r12[r0] = r14;
            r0 = 21;
            r12[r0] = r13;
            r0 = 22;
            r12[r0] = r11;
            r10 = r11;
          case 837:
            return r10;
        }
      }
    }, env);
  }

  // F14282 · _temp0
  function make14282(env) {
    return H.capture(function _temp0(arg1) {
      return arg1.value;
    }, env);
  }

  // F14283 · FunnelChartBody
  function make14283(env) {
    return H.capture(function FunnelChartBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r16 = H.scope(env);
            r7 = arg1;
            r10 = r8[0];
            r9 = r8[1];
            r9 = r9[7];
            r5 = void 0;
            r9 = Reflect.apply(r10, r5, [r9]);
            r9 = r9.c;
            r0 = 14;
            r9 = Reflect.apply(r9, r5, [r0]);
            r17 = r7.points;
            r18 = r7.palette;
            r16[0] = r18;
            r14 = r7.width;
            r16[1] = r14;
            r15 = r7.height;
            r19 = r7.colors;
            r16[2] = r19;
            r7 = r9[0];
            if (!(r7 === r19)) { block = 141; continue; }
            r7 = r9[1];
            if (!(r7 === r15)) { block = 141; continue; }
            r7 = r9[2];
            if (!(r7 === r18)) { block = 141; continue; }
            r7 = r9[3];
            if (!(r7 === r17)) { block = 141; continue; }
            r7 = r9[4];
            if (!(r7 === r14)) { block = 141; continue; }
            r13 = r9[5];
            r12 = r9[6];
            r11 = r9[7];
            r10 = r9[8];
            block = 422; continue;
          case 141:
            r7 = r17.slice;
            r6 = r8[16];
            r4 = 0;
            r21 = Reflect.apply(r7, r17, [r4, r6]);
            r20 = r21.map;
            r7 = r8[42];
            r24 = Reflect.apply(r20, r21, [r7]);
            r22 = globalThis;
            r20 = H.globalValue("Math");
            r7 = r20.max;
            r0 = 0.72;
            r1 = r14 * r0;
            r0 = 80;
            r23 = Reflect.apply(r7, r20, [r0, r1]);
            r20 = H.globalValue("Math");
            r7 = r20.max;
            r0 = 0.22;
            r1 = r23 * r0;
            r0 = 24;
            r20 = Reflect.apply(r7, r20, [r0, r1]);
            r16[3] = r20;
            r7 = r8[21];
            r7 = Reflect.apply(r7, r5, [r24, r23, r20]);
            r16[4] = r7;
            r0 = 2;
            r1 = r14 / r0;
            r16[5] = r1;
            r20 = H.globalValue("Math");
            r7 = r20.max;
            r1 = 12;
            r2 = r15 - r1;
            r24 = H.globalValue("Math");
            r23 = r24.max;
            r22 = r21.length;
            r1 = 1;
            r22 = Reflect.apply(r23, r24, [r1, r22]);
            r3 = r2 / r22;
            r2 = 18;
            r7 = Reflect.apply(r7, r20, [r2, r3]);
            r16[6] = r7;
            r7 = r8[4];
            r7 = r7.default;
            r20 = r21.map;
            r16 = make25058(r16);
            r16 = Reflect.apply(r20, r21, [r16]);
            r9[r4] = r19;
            r9[r1] = r15;
            r9[r0] = r18;
            r0 = 3;
            r9[r0] = r17;
            r0 = 4;
            r9[r0] = r14;
            r0 = 5;
            r9[r0] = r7;
            r0 = 6;
            r9[r0] = r14;
            r0 = 7;
            r9[r0] = r15;
            r0 = 8;
            r9[r0] = r16;
            r10 = r16;
            r11 = r15;
            r12 = r14;
            r13 = r7;
          case 422:
            r7 = r9[9];
            if (!(r7 === r13)) { block = 460; continue; }
            r7 = r9[10];
            if (!(r7 === r12)) { block = 460; continue; }
            r7 = r9[11];
            if (!(r7 === r11)) { block = 460; continue; }
            r7 = r9[12];
            if (!(r7 === r10)) { block = 460; continue; }
            r7 = r9[13];
            block = 535; continue;
          case 460:
            r8 = r8[6];
            r14 = r8.jsx;
            r8 = {width: null, height: null, children: null};
            r8.width = r12;
            r8.height = r11;
            r8.children = r10;
            r8 = Reflect.apply(r14, r5, [r13, r8]);
            r0 = 9;
            r9[r0] = r13;
            r0 = 10;
            r9[r0] = r12;
            r0 = 11;
            r9[r0] = r11;
            r0 = 12;
            r9[r0] = r10;
            r0 = 13;
            r9[r0] = r8;
            r7 = r8;
          case 535:
            return r7;
        }
      }
    }, env);
  }

  // F14284 · _temp1
  function make14284(env) {
    return H.capture(function _temp1(arg1) {
      return arg1.value;
    }, env);
  }

  // F14285 · OptionOnlyCard
  function make14285(env) {
    return H.capture(function OptionOnlyCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r9 = arg1;
            r8 = r6[0];
            r5 = r6[1];
            r7 = r5[7];
            r2 = void 0;
            r7 = Reflect.apply(r8, r2, [r7]);
            r7 = r7.c;
            r0 = 32;
            r7 = Reflect.apply(r7, r2, [r0]);
            r11 = r9.title;
            r13 = r9.source;
            r15 = r9.colors;
            r5 = r5[12];
            r5 = Reflect.apply(r8, r2, [r5]);
            r5 = r5.useT;
            r8 = Reflect.apply(r5, r2, []);
            r5 = r6[2];
            r5 = r5.useState;
            r3 = false;
            r10 = Reflect.apply(r5, r2, [r3]);
            r5 = r10;
            r9 = H.begin(r5);
            r10 = r5;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r12 = r9;
            r3 = r12 === r2;
            r14 = void 0;
            if (r3) { block = 115; continue; }
            r14 = r10;
          case 115:
            r10 = void 0;
            if (r3) { block = 145; continue; }
            step = H.next(r9); if (step) { r5 = step.value; } else { r9 = r5 = void 0; };
            r12 = r9;
            r4 = r12 === r2;
            r10 = void 0;
            r3 = r4;
            if (r4) { block = 145; continue; }
            r10 = r5;
            r3 = r4;
          case 145:
            r5 = H.scope(env);
            r5[0] = r10;
            if (r3) { block = 158; continue; }
            H.close(r9, false);
          case 158:
            r10 = r7[0];
            r9 = r15.border;
            if (!(r10 === r9)) { block = 191; continue; }
            r10 = r7[1];
            r9 = r15.sunkenBg;
            if (!(r10 === r9)) { block = 191; continue; }
            r12 = r7[2];
            block = 281; continue;
          case 191:
            r10 = r6[50];
            r16 = r10.card;
            r9 = [];
            r9[0] = r16;
            r10 = r10.fallback;
            r9[1] = r10;
            r10 = {borderColor: null, backgroundColor: null};
            r16 = r15.border;
            r10.borderColor = r16;
            r16 = r15.sunkenBg;
            r10.backgroundColor = r16;
            r9[2] = r10;
            r10 = r15.border;
            r0 = 0;
            r7[r0] = r10;
            r10 = r15.sunkenBg;
            r0 = 1;
            r7[r0] = r10;
            r0 = 2;
            r7[r0] = r9;
            r12 = r9;
          case 281:
            r10 = r7[3];
            r9 = r15.text;
            if (!(r10 === r9)) { block = 308; continue; }
            r9 = r7[4];
            if (!(r9 === r11)) { block = 308; continue; }
            r10 = r7[5];
            block = 416; continue;
          case 308:
            r9 = null;
            if (!r11) { block = 387; continue; }
            r16 = r6[6];
            r18 = r16.jsx;
            r16 = r6[5];
            r17 = r16.default;
            r16 = {style: null, children: null};
            r19 = r6[50];
            r20 = r19.title;
            r19 = [];
            r19[0] = r20;
            r20 = {color: null};
            r21 = r15.text;
            r20.color = r21;
            r19[1] = r20;
            r16.style = r19;
            r16.children = r11;
            r9 = Reflect.apply(r18, r2, [r17, r16]);
          case 387:
            r16 = r15.text;
            r0 = 3;
            r7[r0] = r16;
            r0 = 4;
            r7[r0] = r11;
            r0 = 5;
            r7[r0] = r9;
            r10 = r9;
          case 416:
            r11 = r7[6];
            r9 = r15.textSecondary;
            if (!(r11 === r9)) { block = 435; continue; }
            r17 = r7[7];
            block = 494; continue;
          case 435:
            r9 = r6[50];
            r11 = r9.note;
            r9 = [];
            r9[0] = r11;
            r11 = {color: null};
            r16 = r15.textSecondary;
            r11.color = r16;
            r9[1] = r11;
            r11 = r15.textSecondary;
            r0 = 6;
            r7[r0] = r11;
            r0 = 7;
            r7[r0] = r9;
            r17 = r9;
          case 494:
            r9 = r7[8];
            if (!(r9 === r8)) { block = 508; continue; }
            r16 = r7[9];
            block = 534; continue;
          case 508:
            r9 = "genui.engineNote";
            r9 = Reflect.apply(r8, r2, [r9]);
            r0 = 8;
            r7[r0] = r8;
            r0 = 9;
            r7[r0] = r9;
            r16 = r9;
          case 534:
            r9 = r7[10];
            if (!(r9 === r17)) { block = 556; continue; }
            r9 = r7[11];
            if (!(r9 === r16)) { block = 556; continue; }
            r9 = r7[12];
            block = 618; continue;
          case 556:
            r11 = r6[6];
            r19 = r11.jsx;
            r11 = r6[5];
            r18 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r17;
            r11.children = r16;
            r11 = Reflect.apply(r19, r2, [r18, r11]);
            r0 = 10;
            r7[r0] = r17;
            r0 = 11;
            r7[r0] = r16;
            r0 = 12;
            r7[r0] = r11;
            r9 = r11;
          case 618:
            r16 = r7[13];
            r20 = globalThis;
            r18 = H.globalValue("Symbol");
            r17 = r18.for;
            r11 = "react.memo_cache_sentinel";
            r11 = Reflect.apply(r17, r18, [r11]);
            if (r16 === r11) { block = 654; continue; }
            r19 = r7[13];
            block = 669; continue;
          case 654:
            r5 = make25059(r5);
            r0 = 13;
            r7[r0] = r5;
            r19 = r5;
          case 669:
            r11 = r7[14];
            r5 = r15.accent;
            if (!(r11 === r5)) { block = 688; continue; }
            r16 = r7[15];
            block = 747; continue;
          case 688:
            r5 = r6[50];
            r11 = r5.toggle;
            r5 = [];
            r5[0] = r11;
            r11 = {color: null};
            r17 = r15.accent;
            r11.color = r17;
            r5[1] = r11;
            r11 = r15.accent;
            r0 = 14;
            r7[r0] = r11;
            r0 = 15;
            r7[r0] = r5;
            r16 = r5;
          case 747:
            r5 = r7[16];
            if (!(r5 === r14)) { block = 769; continue; }
            r5 = r7[17];
            if (!(r5 === r8)) { block = 769; continue; }
            r11 = r7[18];
            block = 816; continue;
          case 769:
            if (r14) { block = 783; continue; }
            r5 = "genui.showSource";
            r5 = Reflect.apply(r8, r2, [r5]);
            block = 792; continue;
          case 783:
            r17 = "genui.hideSource";
            r5 = Reflect.apply(r8, r2, [r17]);
          case 792:
            r0 = 16;
            r7[r0] = r14;
            r0 = 17;
            r7[r0] = r8;
            r0 = 18;
            r7[r0] = r5;
            r11 = r5;
          case 816:
            r5 = r7[19];
            if (!(r5 === r16)) { block = 838; continue; }
            r5 = r7[20];
            if (!(r5 === r11)) { block = 838; continue; }
            r8 = r7[21];
            block = 908; continue;
          case 838:
            r5 = r6[6];
            r18 = r5.jsx;
            r5 = r6[5];
            r17 = r5.default;
            r5 = {onPress: null, style: null, children: null};
            r5.onPress = r19;
            r5.style = r16;
            r5.children = r11;
            r5 = Reflect.apply(r18, r2, [r17, r5]);
            r0 = 19;
            r7[r0] = r16;
            r0 = 20;
            r7[r0] = r11;
            r0 = 21;
            r7[r0] = r5;
            r8 = r5;
          case 908:
            r11 = r7[22];
            r5 = r15.text;
            if (!(r11 === r5)) { block = 946; continue; }
            r5 = r7[23];
            if (!(r5 === r14)) { block = 946; continue; }
            r5 = r7[24];
            if (!(r5 === r13)) { block = 946; continue; }
            r11 = r7[25];
            block = 1122; continue;
          case 946:
            r5 = null;
            if (!r14) { block = 1086; continue; }
            r16 = r6[6];
            r18 = r16.jsx;
            r16 = r6[5];
            r17 = r16.default;
            r16 = {selectable: true, style: null, children: null};
            r19 = r6[50];
            r21 = r19.source;
            r19 = [];
            r19[0] = r21;
            r21 = {color: null};
            r22 = r15.text;
            r21.color = r22;
            r19[1] = r21;
            r16.style = r19;
            r21 = r13.length;
            r1 = 4000;
            r19 = r13;
            if (!(r21 > r1)) { block = 1076; continue; }
            r21 = r13.slice;
            r0 = 0;
            r23 = Reflect.apply(r21, r13, [r0, r1]);
            r20 = H.globalValue("HermesInternal");
            r22 = r20.concat;
            r21 = "…";
            r20 = "";
            r19 = Reflect.apply(r22, r20, [r23, r21]);
          case 1076:
            r16.children = r19;
            r5 = Reflect.apply(r18, r2, [r17, r16]);
          case 1086:
            r15 = r15.text;
            r0 = 22;
            r7[r0] = r15;
            r0 = 23;
            r7[r0] = r14;
            r0 = 24;
            r7[r0] = r13;
            r0 = 25;
            r7[r0] = r5;
            r11 = r5;
          case 1122:
            r5 = r7[26];
            if (!(r5 === r12)) { block = 1168; continue; }
            r5 = r7[27];
            if (!(r5 === r11)) { block = 1168; continue; }
            r5 = r7[28];
            if (!(r5 === r10)) { block = 1168; continue; }
            r5 = r7[29];
            if (!(r5 === r9)) { block = 1168; continue; }
            r5 = r7[30];
            if (!(r5 === r8)) { block = 1168; continue; }
            r5 = r7[31];
            block = 1271; continue;
          case 1168:
            r13 = r6[6];
            r14 = r13.jsxs;
            r6 = r6[3];
            r13 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r12;
            r15 = [];
            r15[0] = r10;
            r15[1] = r9;
            r15[2] = r8;
            r15[3] = r11;
            r6.children = r15;
            r6 = Reflect.apply(r14, r2, [r13, r6]);
            r0 = 26;
            r7[r0] = r12;
            r0 = 27;
            r7[r0] = r11;
            r0 = 28;
            r7[r0] = r10;
            r0 = 29;
            r7[r0] = r9;
            r0 = 30;
            r7[r0] = r8;
            r0 = 31;
            r7[r0] = r6;
            r5 = r6;
          case 1271:
            return r5;
        }
      }
    }, env);
  }

  // F14286 · _temp10
  function make14286(env) {
    return H.capture(function _temp10(arg1) {
      return !arg1;
    }, env);
  }

  // F14287 · GenuiEchartInner
  function make14287(env) {
    return H.capture(function GenuiEchartInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r16 = H.scope(env);
            r25 = r9[0];
            r22 = r9[1];
            r8 = r22[7];
            r3 = void 0;
            r8 = Reflect.apply(r25, r3, [r8]);
            r8 = r8.c;
            r0 = 58;
            r10 = Reflect.apply(r8, r3, [r0]);
            r8 = arg1;
            r11 = r8.node;
            r8 = r22[12];
            r8 = Reflect.apply(r25, r3, [r8]);
            r8 = r8.useT;
            r19 = Reflect.apply(r8, r3, []);
            r16[0] = r19;
            r8 = r22[8];
            r8 = Reflect.apply(r25, r3, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r3, []);
            r14 = r8.colors;
            r8 = r22[7];
            r8 = Reflect.apply(r25, r3, [r8]);
            r8 = r8.c;
            r2 = 11;
            r12 = Reflect.apply(r8, r3, [r2]);
            r8 = r22[8];
            r8 = Reflect.apply(r25, r3, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r3, []);
            r13 = r8.colors;
            r15 = r12[0];
            r8 = r13.accent;
            if (!(r15 === r8)) { block = 284; continue; }
            r15 = r12[1];
            r8 = r13.brandDot;
            if (!(r15 === r8)) { block = 284; continue; }
            r15 = r12[2];
            r8 = r13.danger;
            if (!(r15 === r8)) { block = 284; continue; }
            r15 = r12[3];
            r8 = r13.deepDiving;
            if (!(r15 === r8)) { block = 284; continue; }
            r15 = r12[4];
            r8 = r13.primary;
            if (!(r15 === r8)) { block = 284; continue; }
            r15 = r12[5];
            r8 = r13.reasoningEffortTextMax;
            if (!(r15 === r8)) { block = 284; continue; }
            r15 = r12[6];
            r8 = r13.success;
            if (!(r15 === r8)) { block = 284; continue; }
            r15 = r12[7];
            r8 = r13.textMuted;
            if (!(r15 === r8)) { block = 284; continue; }
            r15 = r12[8];
            r8 = r13.textSecondary;
            if (!(r15 === r8)) { block = 284; continue; }
            r15 = r12[9];
            r8 = r13.warn;
            if (!(r15 === r8)) { block = 284; continue; }
            r21 = r12[10];
            block = 519; continue;
          case 284:
            r15 = r13.primary;
            r8 = [];
            r8[0] = r15;
            r15 = r13.accent;
            r8[1] = r15;
            r15 = r13.success;
            r8[2] = r15;
            r15 = r13.warn;
            r8[3] = r15;
            r15 = r13.danger;
            r8[4] = r15;
            r15 = r13.reasoningEffortTextMax;
            r8[5] = r15;
            r15 = r13.brandDot;
            r8[6] = r15;
            r15 = r13.deepDiving;
            r8[7] = r15;
            r15 = r13.textSecondary;
            r8[8] = r15;
            r15 = r13.textMuted;
            r8[9] = r15;
            r15 = r13.accent;
            r0 = 0;
            r12[r0] = r15;
            r15 = r13.brandDot;
            r0 = 1;
            r12[r0] = r15;
            r15 = r13.danger;
            r0 = 2;
            r12[r0] = r15;
            r15 = r13.deepDiving;
            r0 = 3;
            r12[r0] = r15;
            r15 = r13.primary;
            r0 = 4;
            r12[r0] = r15;
            r15 = r13.reasoningEffortTextMax;
            r0 = 5;
            r12[r0] = r15;
            r15 = r13.success;
            r0 = 6;
            r12[r0] = r15;
            r15 = r13.textMuted;
            r0 = 7;
            r12[r0] = r15;
            r15 = r13.textSecondary;
            r0 = 8;
            r12[r0] = r15;
            r13 = r13.warn;
            r0 = 9;
            r12[r0] = r13;
            r0 = 10;
            r12[r0] = r8;
            r21 = r8;
          case 519:
            r8 = r22[13];
            r8 = Reflect.apply(r25, r3, [r8]);
            r8 = r8.useWindowSize;
            r8 = Reflect.apply(r8, r3, []);
            r13 = r8.width;
            r8 = r10[0];
            if (!(r8 === r13)) { block = 557; continue; }
            r12 = r10[1];
            block = 593; continue;
          case 557:
            r8 = r22[14];
            r8 = Reflect.apply(r25, r3, [r8]);
            r8 = r8.windowFallbackWidth;
            r8 = Reflect.apply(r8, r3, [r13]);
            r0 = 0;
            r10[r0] = r13;
            r0 = 1;
            r10[r0] = r8;
            r12 = r8;
          case 593:
            r8 = r22[14];
            r8 = Reflect.apply(r25, r3, [r8]);
            r8 = r8.useAdaptiveWidth;
            r12 = Reflect.apply(r8, r3, [r12]);
            r13 = r12;
            r8 = H.begin(r13);
            r12 = r13;
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r15 = r8;
            r5 = r15 === r3;
            r15 = void 0;
            if (r5) { block = 641; continue; }
            r15 = r12;
          case 641:
            r12 = void 0;
            if (r5) { block = 671; continue; }
            step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
            r17 = r8;
            r4 = r17 === r3;
            r12 = void 0;
            r5 = r4;
            if (r4) { block = 671; continue; }
            r12 = r13;
            r5 = r4;
          case 671:
            if (r5) { block = 677; continue; }
            H.close(r8, false);
          case 677:
            r8 = r10[2];
            if (!(r8 === r11)) { block = 694; continue; }
            r13 = r10[3];
            block = 1195; continue;
          case 694:
            r17 = r11.props;
            r8 = r22[9];
            r8 = Reflect.apply(r25, r3, [r8]);
            r18 = r8.asString;
            r8 = r17.preset;
            r18 = Reflect.apply(r18, r3, [r8]);
            r6 = null;
            r5 = r18 == r6;
            r27 = void 0;
            if (r5) { block = 753; continue; }
            r8 = r18.trim;
            r18 = Reflect.apply(r8, r18, []);
            r8 = r18.toLowerCase;
            r27 = Reflect.apply(r8, r18, []);
          case 753:
            if (!(r27 == r6)) { block = 761; continue; }
            r27 = "";
          case 761:
            r8 = r22[9];
            r8 = Reflect.apply(r25, r3, [r8]);
            r18 = r8.asString;
            r8 = r17.title;
            r18 = Reflect.apply(r18, r3, [r8]);
            r5 = r18 == r6;
            r24 = void 0;
            if (r5) { block = 803; continue; }
            r8 = r18.trim;
            r24 = Reflect.apply(r8, r18, []);
          case 803:
            if (!(r24 == r6)) { block = 811; continue; }
            r24 = "";
          case 811:
            r23 = H.scope(env);
            r8 = r22[9];
            r8 = Reflect.apply(r25, r3, [r8]);
            r18 = r8.asNumber;
            r8 = r17.height;
            r8 = Reflect.apply(r18, r3, [r8]);
            r18 = r9[20];
            r20 = Reflect.apply(r18, r3, [r17]);
            r18 = r22[9];
            r18 = Reflect.apply(r25, r3, [r18]);
            r26 = r18.asArray;
            r18 = r17.palette;
            r28 = Reflect.apply(r26, r3, [r18]);
            r26 = r28.map;
            r18 = make25060(r9);
            r28 = Reflect.apply(r26, r28, [r18]);
            r26 = r28.filter;
            r18 = make25061(r3);
            r18 = Reflect.apply(r26, r28, [r18]);
            r28 = r17.option;
            r23[0] = r28;
            r4 = typeof r28 === "object";
            if (!(typeof r28 === "object")) { block = 931; continue; }
            r4 = r28 !== r6;
          case 931:
            if (!r4) { block = 955; continue; }
            r17 = globalThis;
            r26 = H.globalValue("Array");
            r17 = r26.isArray;
            r17 = Reflect.apply(r17, r26, [r28]);
            r4 = !r17;
          case 955:
            if (!r4) { block = 987; continue; }
            r17 = globalThis;
            r26 = H.globalValue("Object");
            r17 = r26.keys;
            r17 = Reflect.apply(r17, r26, [r28]);
            r17 = r17.length;
            r0 = 0;
            r4 = r17 > r0;
          case 987:
            r5 = !r27;
            if (r27) { block = 1004; continue; }
            r17 = r20.length;
            r0 = 0;
            r5 = r17 === r0;
          case 1004:
            if (!r5) { block = 1010; continue; }
            r5 = r4;
          case 1010:
            r17 = "";
            if (!r4) { block = 1026; continue; }
            r23 = make25062(r23);
            r17 = Reflect.apply(r23, r3, []);
          case 1026:
            r26 = r9[17];
            r23 = r26.includes;
            r26 = Reflect.apply(r23, r26, [r27]);
            r4 = false;
            r23 = r27;
            if (r26) { block = 1065; continue; }
            r26 = "bar";
            r4 = false;
            r23 = r26;
            if (!r27) { block = 1065; continue; }
            r4 = true;
            r23 = r26;
          case 1065:
            r22 = r22[10];
            r22 = Reflect.apply(r25, r3, [r22]);
            r22 = r22.clamp;
            r25 = globalThis;
            r26 = H.globalValue("Math");
            r25 = r26.round;
            if (!(r8 == r6)) { block = 1120; continue; }
            r27 = "pie";
            if (r23 === r27) { block = 1113; continue; }
            r6 = r9[9];
            block = 1117; continue;
          case 1113:
            r6 = r9[10];
          case 1117:
            r8 = r6;
          case 1120:
            r8 = Reflect.apply(r25, r26, [r8]);
            r7 = r9[7];
            r6 = r9[8];
            r22 = Reflect.apply(r22, r3, [r8, r7, r6]);
            r8 = {title: null, preset: null, substituted: null, optionOnly: null, height: null, series: null, customPalette: null, optionSource: null};
            r8.title = r24;
            r8.preset = r23;
            r8.substituted = r4;
            r8.optionOnly = r5;
            r8.height = r22;
            r8.series = r20;
            r8.customPalette = r18;
            r8.optionSource = r17;
            r0 = 2;
            r10[r0] = r11;
            r0 = 3;
            r10[r0] = r8;
            r13 = r8;
          case 1195:
            r8 = r13.customPalette;
            r8 = r8.length;
            r0 = 0;
            if (!(r8 > r0)) { block = 1218; continue; }
            r21 = r13.customPalette;
          case 1218:
            r16[1] = r21;
            r11 = r13.preset;
            r8 = "radar";
            if (!(r11 === r8)) { block = 1290; continue; }
            r11 = r13.series;
            r17 = r11[0];
            r5 = null;
            r4 = r17 == r5;
            r11 = void 0;
            if (r4) { block = 1270; continue; }
            r17 = r17.points;
            r11 = r17.length;
          case 1270:
            if (!(r11 == r5)) { block = 1276; continue; }
            r11 = 0;
          case 1276:
            r1 = 3;
            r5 = r11 < r1;
            r20 = "bar";
            if (r5) { block = 1296; continue; }
          case 1290:
            r20 = r13.preset;
          case 1296:
            r11 = r13.series;
            r11 = r11.length;
            if (r11 === r0) { block = 2062; continue; }
            r11 = "pie";
            if (r20 === r11) { block = 1813; continue; }
            r11 = "gauge";
            if (r20 === r11) { block = 1758; continue; }
            r11 = "funnel";
            if (r20 === r11) { block = 1758; continue; }
            if (r20 === r8) { block = 1610; continue; }
            r8 = r13.series;
            r8 = r8.length;
            r1 = 1;
            if (!(r8 <= r1)) { block = 1462; continue; }
            r8 = r13.series;
            r11 = r8[0];
            r5 = null;
            r5 = r11 == r5;
            r8 = void 0;
            if (r5) { block = 1404; continue; }
            r8 = r11.label;
          case 1404:
            if (r8) { block = 1462; continue; }
            r11 = r10[19];
            r8 = globalThis;
            r18 = H.globalValue("Symbol");
            r17 = r18.for;
            r8 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r17, r18, [r8]);
            if (r11 === r8) { block = 1443; continue; }
            r11 = r10[19];
            block = 1457; continue;
          case 1443:
            r8 = [];
            r1 = 19;
            r10[r1] = r8;
            r11 = r8;
          case 1457:
            block = 2115; continue;
          case 1462:
            r17 = r10[20];
            r8 = r13.series;
            if (!(r17 === r8)) { block = 1498; continue; }
            r8 = r10[21];
            if (!(r8 === r21)) { block = 1498; continue; }
            r8 = r10[22];
            if (!(r8 === r19)) { block = 1498; continue; }
            r8 = r10[23];
            block = 1602; continue;
          case 1498:
            r17 = r10[24];
            if (!(r17 === r21)) { block = 1520; continue; }
            r17 = r10[25];
            if (!(r17 === r19)) { block = 1520; continue; }
            r22 = r10[26];
            block = 1549; continue;
          case 1520:
            r17 = make25065(r16);
            r1 = 24;
            r10[r1] = r21;
            r1 = 25;
            r10[r1] = r19;
            r1 = 26;
            r10[r1] = r17;
            r22 = r17;
          case 1549:
            r18 = r13.series;
            r17 = r18.map;
            r17 = Reflect.apply(r17, r18, [r22]);
            r18 = r13.series;
            r1 = 20;
            r10[r1] = r18;
            r1 = 21;
            r10[r1] = r21;
            r1 = 22;
            r10[r1] = r19;
            r1 = 23;
            r10[r1] = r17;
            r8 = r17;
          case 1602:
            r11 = r8;
            block = 2115; continue;
          case 1610:
            r17 = r10[12];
            r8 = r13.series;
            if (!(r17 === r8)) { block = 1646; continue; }
            r8 = r10[13];
            if (!(r8 === r21)) { block = 1646; continue; }
            r8 = r10[14];
            if (!(r8 === r19)) { block = 1646; continue; }
            r8 = r10[15];
            block = 1750; continue;
          case 1646:
            r17 = r10[16];
            if (!(r17 === r21)) { block = 1668; continue; }
            r17 = r10[17];
            if (!(r17 === r19)) { block = 1668; continue; }
            r22 = r10[18];
            block = 1697; continue;
          case 1668:
            r17 = make25064(r16);
            r1 = 16;
            r10[r1] = r21;
            r1 = 17;
            r10[r1] = r19;
            r1 = 18;
            r10[r1] = r17;
            r22 = r17;
          case 1697:
            r18 = r13.series;
            r17 = r18.map;
            r17 = Reflect.apply(r17, r18, [r22]);
            r18 = r13.series;
            r1 = 12;
            r10[r1] = r18;
            r1 = 13;
            r10[r1] = r21;
            r1 = 14;
            r10[r1] = r19;
            r1 = 15;
            r10[r1] = r17;
            r8 = r17;
          case 1750:
            r11 = r8;
            block = 2115; continue;
          case 1758:
            r17 = r10[11];
            r8 = globalThis;
            r22 = H.globalValue("Symbol");
            r18 = r22.for;
            r8 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r18, r22, [r8]);
            if (r17 === r8) { block = 1794; continue; }
            r8 = r10[11];
            block = 1805; continue;
          case 1794:
            r17 = [];
            r10[r2] = r17;
            r8 = r17;
          case 1805:
            r11 = r8;
            block = 2115; continue;
          case 1813:
            r17 = r10[5];
            r8 = r13.series;
            r18 = r8[0];
            r5 = null;
            r4 = r18 == r5;
            r8 = void 0;
            if (r4) { block = 1844; continue; }
            r8 = r18.points;
          case 1844:
            if (!(r17 === r8)) { block = 1865; continue; }
            r8 = r10[6];
            if (!(r8 === r21)) { block = 1865; continue; }
            r8 = r10[7];
            block = 2057; continue;
          case 1865:
            r17 = r13.series;
            r17 = r17[0];
            r4 = r17 == r5;
            r22 = void 0;
            if (r4) { block = 1890; continue; }
            r22 = r17.points;
          case 1890:
            if (!(r22 == r5)) { block = 1898; continue; }
            r22 = [];
          case 1898:
            r18 = r22.filter;
            r17 = r9[46];
            r18 = Reflect.apply(r18, r22, [r17]);
            r17 = r18.slice;
            r4 = r9[14];
            r18 = Reflect.apply(r17, r18, [r0, r4]);
            r22 = r18.reduce;
            r17 = r9[45];
            r22 = Reflect.apply(r22, r18, [r17, r0]);
            r16[2] = r22;
            r17 = r10[8];
            if (!(r17 === r21)) { block = 1969; continue; }
            r17 = r10[9];
            if (!(r17 === r22)) { block = 1969; continue; }
            r17 = r10[10];
            block = 1998; continue;
          case 1969:
            r16 = make25063(r16);
            r2 = 8;
            r10[r2] = r21;
            r2 = 9;
            r10[r2] = r22;
            r2 = 10;
            r10[r2] = r16;
            r17 = r16;
          case 1998:
            r16 = r18.map;
            r16 = Reflect.apply(r16, r18, [r17]);
            r17 = r13.series;
            r18 = r17[0];
            r5 = r18 == r5;
            r17 = void 0;
            if (r5) { block = 2033; continue; }
            r17 = r18.points;
          case 2033:
            r2 = 5;
            r10[r2] = r17;
            r2 = 6;
            r10[r2] = r21;
            r2 = 7;
            r10[r2] = r16;
            r8 = r16;
          case 2057:
            r11 = r8;
            block = 2115; continue;
          case 2062:
            r16 = r10[4];
            r8 = globalThis;
            r18 = H.globalValue("Symbol");
            r17 = r18.for;
            r8 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r17, r18, [r8]);
            if (r16 === r8) { block = 2098; continue; }
            r8 = r10[4];
            block = 2112; continue;
          case 2098:
            r16 = [];
            r2 = 4;
            r10[r2] = r16;
            r8 = r16;
          case 2112:
            r11 = r8;
          case 2115:
            r8 = r13.optionOnly;
            if (r8) { block = 3045; continue; }
            r8 = r10[34];
            if (!(r8 === r14)) { block = 2154; continue; }
            r16 = r10[35];
            r8 = r13.title;
            if (!(r16 === r8)) { block = 2154; continue; }
            r18 = r10[36];
            block = 2272; continue;
          case 2154:
            r16 = r13.title;
            r8 = null;
            if (!r16) { block = 2243; continue; }
            r16 = r9[6];
            r22 = r16.jsx;
            r16 = r9[5];
            r17 = r16.default;
            r16 = {style: null, children: null};
            r23 = r9[50];
            r24 = r23.title;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r14.text;
            r24.color = r25;
            r23[1] = r24;
            r16.style = r23;
            r23 = r13.title;
            r16.children = r23;
            r8 = Reflect.apply(r22, r3, [r17, r16]);
          case 2243:
            r2 = 34;
            r10[r2] = r14;
            r16 = r13.title;
            r2 = 35;
            r10[r2] = r16;
            r2 = 36;
            r10[r2] = r8;
            r18 = r8;
          case 2272:
            r8 = r10[37];
            if (!(r8 === r14)) { block = 2311; continue; }
            r16 = r10[38];
            r8 = r13.substituted;
            if (!(r16 === r8)) { block = 2311; continue; }
            r8 = r10[39];
            if (!(r8 === r19)) { block = 2311; continue; }
            r17 = r10[40];
            block = 2443; continue;
          case 2311:
            r16 = r13.substituted;
            r8 = null;
            if (!r16) { block = 2406; continue; }
            r16 = r9[6];
            r23 = r16.jsx;
            r16 = r9[5];
            r22 = r16.default;
            r16 = {style: null, children: null};
            r24 = r9[50];
            r25 = r24.note;
            r24 = [];
            r24[0] = r25;
            r25 = {color: null};
            r26 = r14.textMuted;
            r25.color = r26;
            r24[1] = r25;
            r16.style = r24;
            r24 = "genui.engineNote";
            r24 = Reflect.apply(r19, r3, [r24]);
            r16.children = r24;
            r8 = Reflect.apply(r23, r3, [r22, r16]);
          case 2406:
            r2 = 37;
            r10[r2] = r14;
            r16 = r13.substituted;
            r2 = 38;
            r10[r2] = r16;
            r2 = 39;
            r10[r2] = r19;
            r2 = 40;
            r10[r2] = r8;
            r17 = r8;
          case 2443:
            r8 = r10[41];
            if (!(r8 === r14)) { block = 2519; continue; }
            r16 = r10[42];
            r8 = r13.height;
            if (!(r16 === r8)) { block = 2519; continue; }
            r16 = r10[43];
            r8 = r13.series;
            if (!(r16 === r8)) { block = 2519; continue; }
            r8 = r10[44];
            if (!(r8 === r21)) { block = 2519; continue; }
            r8 = r10[45];
            if (!(r8 === r20)) { block = 2519; continue; }
            r8 = r10[46];
            if (!(r8 === r19)) { block = 2519; continue; }
            r8 = r10[47];
            if (!(r8 === r15)) { block = 2519; continue; }
            r16 = r10[48];
            block = 2798; continue;
          case 2519:
            r8 = r13.series;
            r8 = r8.length;
            if (r8 === r0) { block = 2644; continue; }
            r24 = r9[6];
            r23 = r24.jsx;
            r8 = r9[3];
            r22 = r8.View;
            r8 = {style: null, children: null};
            r25 = r9[50];
            r25 = r25.canvas;
            r8.style = r25;
            r26 = r24.jsx;
            r25 = r9[47];
            r24 = {preset: null, series: null, palette: null, width: null, height: null, colors: null};
            r24.preset = r20;
            r27 = r13.series;
            r24.series = r27;
            r24.palette = r21;
            r24.width = r15;
            r27 = r13.height;
            r24.height = r27;
            r24.colors = r14;
            r24 = Reflect.apply(r26, r3, [r25, r24]);
            r8.children = r24;
            r8 = Reflect.apply(r23, r3, [r22, r8]);
            block = 2728; continue;
          case 2644:
            r22 = r9[6];
            r24 = r22.jsx;
            r22 = r9[5];
            r23 = r22.default;
            r22 = {style: null, children: null};
            r25 = r9[50];
            r26 = r25.empty;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r14.textMuted;
            r26.color = r27;
            r25[1] = r26;
            r22.style = r25;
            r25 = "genui.chartEmpty";
            r25 = Reflect.apply(r19, r3, [r25]);
            r22.children = r25;
            r8 = Reflect.apply(r24, r3, [r23, r22]);
          case 2728:
            r0 = 41;
            r10[r0] = r14;
            r22 = r13.height;
            r0 = 42;
            r10[r0] = r22;
            r22 = r13.series;
            r0 = 43;
            r10[r0] = r22;
            r0 = 44;
            r10[r0] = r21;
            r0 = 45;
            r10[r0] = r20;
            r0 = 46;
            r10[r0] = r19;
            r0 = 47;
            r10[r0] = r15;
            r0 = 48;
            r10[r0] = r8;
            r16 = r8;
          case 2798:
            r8 = r10[49];
            if (!(r8 === r14)) { block = 2820; continue; }
            r8 = r10[50];
            if (!(r8 === r11)) { block = 2820; continue; }
            r15 = r10[51];
            block = 2877; continue;
          case 2820:
            r8 = r9[6];
            r20 = r8.jsx;
            r19 = r9[22];
            r8 = {items: null, colors: null};
            r8.items = r11;
            r8.colors = r14;
            r8 = Reflect.apply(r20, r3, [r19, r8]);
            r0 = 49;
            r10[r0] = r14;
            r0 = 50;
            r10[r0] = r11;
            r0 = 51;
            r10[r0] = r8;
            r15 = r8;
          case 2877:
            r8 = r10[52];
            if (!(r8 === r12)) { block = 2923; continue; }
            r8 = r10[53];
            if (!(r8 === r18)) { block = 2923; continue; }
            r8 = r10[54];
            if (!(r8 === r17)) { block = 2923; continue; }
            r8 = r10[55];
            if (!(r8 === r16)) { block = 2923; continue; }
            r8 = r10[56];
            if (!(r8 === r15)) { block = 2923; continue; }
            r8 = r10[57];
            block = 3043; continue;
          case 2923:
            r11 = r9[6];
            r20 = r11.jsxs;
            r11 = r9[3];
            r19 = r11.View;
            r11 = {style: null, onLayout: null, children: null};
            r21 = r9[50];
            r21 = r21.card;
            r11.style = r21;
            r11.onLayout = r12;
            r21 = [];
            r21[0] = r18;
            r21[1] = r17;
            r21[2] = r16;
            r21[3] = r15;
            r11.children = r21;
            r11 = Reflect.apply(r20, r3, [r19, r11]);
            r0 = 52;
            r10[r0] = r12;
            r0 = 53;
            r10[r0] = r18;
            r0 = 54;
            r10[r0] = r17;
            r0 = 55;
            r10[r0] = r16;
            r0 = 56;
            r10[r0] = r15;
            r0 = 57;
            r10[r0] = r11;
            r8 = r11;
          case 3043:
            return r8;
          case 3045:
            r8 = r10[27];
            if (!(r8 === r14)) { block = 3086; continue; }
            r11 = r10[28];
            r8 = r13.optionSource;
            if (!(r11 === r8)) { block = 3086; continue; }
            r11 = r10[29];
            r8 = r13.title;
            if (!(r11 === r8)) { block = 3086; continue; }
            r11 = r10[30];
            block = 3180; continue;
          case 3086:
            r8 = r9[6];
            r16 = r8.jsx;
            r15 = r9[43];
            r8 = {title: null, source: null, colors: null};
            r17 = r13.title;
            r8.title = r17;
            r17 = r13.optionSource;
            r8.source = r17;
            r8.colors = r14;
            r8 = Reflect.apply(r16, r3, [r15, r8]);
            r0 = 27;
            r10[r0] = r14;
            r14 = r13.optionSource;
            r0 = 28;
            r10[r0] = r14;
            r13 = r13.title;
            r0 = 29;
            r10[r0] = r13;
            r0 = 30;
            r10[r0] = r8;
            r11 = r8;
          case 3180:
            r8 = r10[31];
            if (!(r8 === r12)) { block = 3202; continue; }
            r8 = r10[32];
            if (!(r8 === r11)) { block = 3202; continue; }
            r8 = r10[33];
            block = 3264; continue;
          case 3202:
            r13 = r9[6];
            r14 = r13.jsx;
            r9 = r9[3];
            r13 = r9.View;
            r9 = {onLayout: null, children: null};
            r9.onLayout = r12;
            r9.children = r11;
            r9 = Reflect.apply(r14, r3, [r13, r9]);
            r0 = 31;
            r10[r0] = r12;
            r0 = 32;
            r10[r0] = r11;
            r0 = 33;
            r10[r0] = r9;
            r8 = r9;
          case 3264:
            return r8;
        }
      }
    }, env);
  }

  // F14288 · _temp12
  function make14288(env) {
    return H.capture(function _temp12(arg1, arg2) {
      const get_value = arg2.value;
      return arg1 + get_value;
    }, env);
  }

  // F14289 · _temp11
  function make14289(env) {
    return H.capture(function _temp11(arg1) {
      const get_value = arg1.value;
      return get_value > 0;
    }, env);
  }

  // F14290 · EchartBody
  function make14290(env) {
    return H.capture(function EchartBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = arg1;
            r7 = r5[0];
            r6 = r5[1];
            r6 = r6[7];
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.c;
            r0 = 49;
            r6 = Reflect.apply(r6, r1, [r0]);
            r8 = r4.preset;
            r12 = r4.series;
            r9 = r4.palette;
            r7 = r4.width;
            r10 = r4.height;
            r11 = r4.colors;
            r4 = "pie";
            if (r4 === r8) { block = 1189; continue; }
            r4 = "radar";
            if (r4 === r8) { block = 1047; continue; }
            r4 = "gauge";
            if (r4 === r8) { block = 859; continue; }
            r4 = "funnel";
            if (r4 === r8) { block = 619; continue; }
            r4 = "line";
            if (r4 === r8) { block = 450; continue; }
            r4 = "area";
            if (r4 === r8) { block = 450; continue; }
            r4 = "scatter";
            if (r4 === r8) { block = 308; continue; }
            r4 = "bar";
            if (!(r4 === r8)) { block = 166; continue; }
          case 166:
            r4 = r6[43];
            if (!(r4 === r11)) { block = 212; continue; }
            r4 = r6[44];
            if (!(r4 === r10)) { block = 212; continue; }
            r4 = r6[45];
            if (!(r4 === r9)) { block = 212; continue; }
            r4 = r6[46];
            if (!(r4 === r12)) { block = 212; continue; }
            r4 = r6[47];
            if (!(r4 === r7)) { block = 212; continue; }
            r4 = r6[48];
            block = 306; continue;
          case 212:
            r13 = r5[6];
            r15 = r13.jsx;
            r14 = r5[26];
            r13 = {series: null, palette: null, width: null, height: null, colors: null};
            r13.series = r12;
            r13.palette = r9;
            r13.width = r7;
            r13.height = r10;
            r13.colors = r11;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r0 = 43;
            r6[r0] = r11;
            r0 = 44;
            r6[r0] = r10;
            r0 = 45;
            r6[r0] = r9;
            r0 = 46;
            r6[r0] = r12;
            r0 = 47;
            r6[r0] = r7;
            r0 = 48;
            r6[r0] = r13;
            r4 = r13;
          case 306:
            return r4;
          case 308:
            r4 = r6[37];
            if (!(r4 === r11)) { block = 354; continue; }
            r4 = r6[38];
            if (!(r4 === r10)) { block = 354; continue; }
            r4 = r6[39];
            if (!(r4 === r9)) { block = 354; continue; }
            r4 = r6[40];
            if (!(r4 === r12)) { block = 354; continue; }
            r4 = r6[41];
            if (!(r4 === r7)) { block = 354; continue; }
            r4 = r6[42];
            block = 448; continue;
          case 354:
            r13 = r5[6];
            r15 = r13.jsx;
            r14 = r5[31];
            r13 = {series: null, palette: null, width: null, height: null, colors: null};
            r13.series = r12;
            r13.palette = r9;
            r13.width = r7;
            r13.height = r10;
            r13.colors = r11;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r0 = 37;
            r6[r0] = r11;
            r0 = 38;
            r6[r0] = r10;
            r0 = 39;
            r6[r0] = r9;
            r0 = 40;
            r6[r0] = r12;
            r0 = 41;
            r6[r0] = r7;
            r0 = 42;
            r6[r0] = r13;
            r4 = r13;
          case 448:
            return r4;
          case 450:
            r4 = "area";
            r2 = r8 === r4;
            r4 = r6[30];
            if (!(r4 === r11)) { block = 512; continue; }
            r4 = r6[31];
            if (!(r4 === r10)) { block = 512; continue; }
            r4 = r6[32];
            if (!(r4 === r9)) { block = 512; continue; }
            r4 = r6[33];
            if (!(r4 === r12)) { block = 512; continue; }
            r4 = r6[34];
            if (!(r4 === r2)) { block = 512; continue; }
            r4 = r6[35];
            if (!(r4 === r7)) { block = 512; continue; }
            r4 = r6[36];
            block = 617; continue;
          case 512:
            r8 = r5[6];
            r14 = r8.jsx;
            r13 = r5[28];
            r8 = {series: null, palette: null, width: null, height: null, area: null, colors: null};
            r8.series = r12;
            r8.palette = r9;
            r8.width = r7;
            r8.height = r10;
            r8.area = r2;
            r8.colors = r11;
            r8 = Reflect.apply(r14, r1, [r13, r8]);
            r0 = 30;
            r6[r0] = r11;
            r0 = 31;
            r6[r0] = r10;
            r0 = 32;
            r6[r0] = r9;
            r0 = 33;
            r6[r0] = r12;
            r0 = 34;
            r6[r0] = r2;
            r0 = 35;
            r6[r0] = r7;
            r0 = 36;
            r6[r0] = r8;
            r4 = r8;
          case 617:
            return r4;
          case 619:
            r8 = r6[22];
            r13 = r12[0];
            r2 = null;
            r3 = r13 == r2;
            r4 = void 0;
            if (r3) { block = 644; continue; }
            r4 = r13.points;
          case 644:
            if (!(r8 === r4)) { block = 654; continue; }
            r13 = r6[23];
            block = 717; continue;
          case 654:
            r8 = r12[0];
            r3 = r8 == r2;
            r4 = void 0;
            if (r3) { block = 673; continue; }
            r4 = r8.points;
          case 673:
            if (!(r4 == r2)) { block = 681; continue; }
            r4 = [];
          case 681:
            r14 = r12[0];
            r2 = r14 == r2;
            r8 = void 0;
            if (r2) { block = 700; continue; }
            r8 = r14.points;
          case 700:
            r0 = 22;
            r6[r0] = r8;
            r0 = 23;
            r6[r0] = r4;
            r13 = r4;
          case 717:
            r4 = r6[24];
            if (!(r4 === r11)) { block = 763; continue; }
            r4 = r6[25];
            if (!(r4 === r10)) { block = 763; continue; }
            r4 = r6[26];
            if (!(r4 === r9)) { block = 763; continue; }
            r4 = r6[27];
            if (!(r4 === r13)) { block = 763; continue; }
            r4 = r6[28];
            if (!(r4 === r7)) { block = 763; continue; }
            r4 = r6[29];
            block = 857; continue;
          case 763:
            r8 = r5[6];
            r15 = r8.jsx;
            r14 = r5[41];
            r8 = {points: null, palette: null, width: null, height: null, colors: null};
            r8.points = r13;
            r8.palette = r9;
            r8.width = r7;
            r8.height = r10;
            r8.colors = r11;
            r8 = Reflect.apply(r15, r1, [r14, r8]);
            r0 = 24;
            r6[r0] = r11;
            r0 = 25;
            r6[r0] = r10;
            r0 = 26;
            r6[r0] = r9;
            r0 = 27;
            r6[r0] = r13;
            r0 = 28;
            r6[r0] = r7;
            r0 = 29;
            r6[r0] = r8;
            r4 = r8;
          case 857:
            return r4;
          case 859:
            r4 = r6[14];
            if (!(r4 === r12)) { block = 873; continue; }
            r13 = r6[15];
            block = 905; continue;
          case 873:
            r8 = r12.flatMap;
            r4 = r5[48];
            r4 = Reflect.apply(r8, r12, [r4]);
            r0 = 14;
            r6[r0] = r12;
            r0 = 15;
            r6[r0] = r4;
            r13 = r4;
          case 905:
            r4 = r6[16];
            if (!(r4 === r11)) { block = 951; continue; }
            r4 = r6[17];
            if (!(r4 === r10)) { block = 951; continue; }
            r4 = r6[18];
            if (!(r4 === r9)) { block = 951; continue; }
            r4 = r6[19];
            if (!(r4 === r13)) { block = 951; continue; }
            r4 = r6[20];
            if (!(r4 === r7)) { block = 951; continue; }
            r4 = r6[21];
            block = 1045; continue;
          case 951:
            r8 = r5[6];
            r15 = r8.jsx;
            r14 = r5[39];
            r8 = {points: null, palette: null, width: null, height: null, colors: null};
            r8.points = r13;
            r8.palette = r9;
            r8.width = r7;
            r8.height = r10;
            r8.colors = r11;
            r8 = Reflect.apply(r15, r1, [r14, r8]);
            r0 = 16;
            r6[r0] = r11;
            r0 = 17;
            r6[r0] = r10;
            r0 = 18;
            r6[r0] = r9;
            r0 = 19;
            r6[r0] = r13;
            r0 = 20;
            r6[r0] = r7;
            r0 = 21;
            r6[r0] = r8;
            r4 = r8;
          case 1045:
            return r4;
          case 1047:
            r4 = r6[8];
            if (!(r4 === r11)) { block = 1093; continue; }
            r4 = r6[9];
            if (!(r4 === r10)) { block = 1093; continue; }
            r4 = r6[10];
            if (!(r4 === r9)) { block = 1093; continue; }
            r4 = r6[11];
            if (!(r4 === r12)) { block = 1093; continue; }
            r4 = r6[12];
            if (!(r4 === r7)) { block = 1093; continue; }
            r4 = r6[13];
            block = 1187; continue;
          case 1093:
            r8 = r5[6];
            r14 = r8.jsx;
            r13 = r5[37];
            r8 = {series: null, palette: null, width: null, height: null, colors: null};
            r8.series = r12;
            r8.palette = r9;
            r8.width = r7;
            r8.height = r10;
            r8.colors = r11;
            r8 = Reflect.apply(r14, r1, [r13, r8]);
            r0 = 8;
            r6[r0] = r11;
            r0 = 9;
            r6[r0] = r10;
            r0 = 10;
            r6[r0] = r9;
            r0 = 11;
            r6[r0] = r12;
            r0 = 12;
            r6[r0] = r7;
            r0 = 13;
            r6[r0] = r8;
            r4 = r8;
          case 1187:
            return r4;
          case 1189:
            r8 = r6[0];
            r13 = r12[0];
            r2 = null;
            r3 = r13 == r2;
            r4 = void 0;
            if (r3) { block = 1214; continue; }
            r4 = r13.points;
          case 1214:
            if (!(r8 === r4)) { block = 1224; continue; }
            r8 = r6[1];
            block = 1286; continue;
          case 1224:
            r13 = r12[0];
            r3 = r13 == r2;
            r4 = void 0;
            if (r3) { block = 1243; continue; }
            r4 = r13.points;
          case 1243:
            if (!(r4 == r2)) { block = 1251; continue; }
            r4 = [];
          case 1251:
            r13 = r12[0];
            r2 = r13 == r2;
            r12 = void 0;
            if (r2) { block = 1270; continue; }
            r12 = r13.points;
          case 1270:
            r0 = 0;
            r6[r0] = r12;
            r0 = 1;
            r6[r0] = r4;
            r8 = r4;
          case 1286:
            r4 = r6[2];
            if (!(r4 === r11)) { block = 1332; continue; }
            r4 = r6[3];
            if (!(r4 === r10)) { block = 1332; continue; }
            r4 = r6[4];
            if (!(r4 === r9)) { block = 1332; continue; }
            r4 = r6[5];
            if (!(r4 === r8)) { block = 1332; continue; }
            r4 = r6[6];
            if (!(r4 === r7)) { block = 1332; continue; }
            r4 = r6[7];
            block = 1426; continue;
          case 1332:
            r12 = r5[6];
            r13 = r12.jsx;
            r12 = r5[34];
            r5 = {points: null, palette: null, width: null, height: null, colors: null};
            r5.points = r8;
            r5.palette = r9;
            r5.width = r7;
            r5.height = r10;
            r5.colors = r11;
            r5 = Reflect.apply(r13, r1, [r12, r5]);
            r0 = 2;
            r6[r0] = r11;
            r0 = 3;
            r6[r0] = r10;
            r0 = 4;
            r6[r0] = r9;
            r0 = 5;
            r6[r0] = r8;
            r0 = 6;
            r6[r0] = r7;
            r0 = 7;
            r6[r0] = r5;
            r4 = r5;
          case 1426:
            return r4;
        }
      }
    }, env);
  }

  // F14291 · _temp13
  function make14291(env) {
    return H.capture(function _temp13(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_points = arg1.points;
      const get_map = get_points.map;
      const value = make25066(scope);
      return Reflect.apply(get_map, get_points, [value]);
    }, env);
  }

  // F14292 · GenuiEchart
  function make14292(env) {
    return H.capture(function GenuiEchart(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = r8[0];
            r4 = r8[1];
            r3 = r4[7];
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.c;
            r0 = 4;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r6 = r3.node;
            r3 = r6.props;
            r3 = r3.option;
            if (r3 === r1) { block = 64; continue; }
            r2 = null;
            if (!(r3 === r2)) { block = 126; continue; }
          case 64:
            r3 = r5[2];
            if (!(r3 === r6)) { block = 78; continue; }
            r3 = r5[3];
            block = 124; continue;
          case 78:
            r9 = r8[6];
            r11 = r9.jsx;
            r10 = r8[49];
            r9 = {node: null};
            r9.node = r6;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r0 = 2;
            r5[r0] = r6;
            r0 = 3;
            r5[r0] = r9;
            r3 = r9;
          case 124:
            return r3;
          case 126:
            r3 = r5[0];
            if (!(r3 === r6)) { block = 140; continue; }
            r3 = r5[1];
            block = 196; continue;
          case 140:
            r8 = r8[6];
            r8 = r8.jsx;
            r4 = r4[15];
            r4 = Reflect.apply(r7, r1, [r4]);
            r7 = r4.GenuiEchartOption;
            r4 = {node: null};
            r4.node = r6;
            r4 = Reflect.apply(r8, r1, [r7, r4]);
            r0 = 0;
            r5[r0] = r6;
            r0 = 1;
            r5[r0] = r4;
            r3 = r4;
          case 196:
            return r3;
        }
      }
    }, env);
  }

  // F25033
  function make25033(env) {
    return H.capture(function fn25033(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[2];
      r0 = 0;
      if (!(!(r4 > r0))) {
        r3 = arg1;
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r3]);
        if (r5) {
          if (!(r3 <= r0)) {
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[10];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.clamp;
            r3 = r3 / r4;
            r5 = r2[0];
            r4 = r3 * r5;
            r3 = r2[1];
            r3 = Reflect.apply(r6, r1, [r4, r3, r5]);
            return r3;
          }
        }
      }
      r2 = r2[1];
      return r2;
    }, env);
  }

  // F25034 · _t
  function make25034(env) {
    return H.capture(function _t(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r1 = arg1;
      r6 = env.p;
      r8 = r6[6];
      r4 = r8.jsxs;
      r5 = r6[3];
      r3 = r5.View;
      r2 = {style: null, children: null};
      r10 = r6[50];
      r7 = r10.legendItem;
      r2.style = r7;
      r9 = r8.jsx;
      r7 = r5.View;
      r5 = {style: null};
      r12 = r10.legendDot;
      r11 = [];
      r11[0] = r12;
      r12 = {backgroundColor: null};
      r13 = r1.color;
      r12.backgroundColor = r13;
      r11[1] = r12;
      r5.style = r11;
      r0 = void 0;
      r7 = Reflect.apply(r9, r0, [r7, r5]);
      r5 = [];
      r5[0] = r7;
      r11 = r8.jsx;
      r7 = r6[5];
      r9 = r7.default;
      r6 = {style: null, numberOfLines: 1, children: null};
      r12 = r10.legendLabel;
      r13 = [];
      r13[0] = r12;
      r14 = {color: null};
      r12 = env;
      r12 = r12[0];
      r15 = r12.textSecondary;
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
        r12 = r12.text;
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

  // F25035 · _t2
  function make25035(env) {
    return H.capture(function _t2(arg1) {
      const value = env[2];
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
      const value7 = {x1: null, y1: null, x2: null, y2: null, stroke: null, strokeWidth: 1};
      const value8 = env[1];
      const get_left = value8.left;
      value7.x1 = get_left;
      value7.y1 = value2;
      const get_right = value8.right;
      value7.x2 = get_right;
      value7.y2 = value2;
      const value9 = env[3];
      const get_border = value9.border;
      value7.stroke = get_border;
      const value10 = get_jsx(get_Line, value7);
      const value11 = [];
      value11[0] = value10;
      const get_jsx2 = value3.jsx;
      const get_Text = value6.Text;
      const value12 = {x: null, y: null, fill: null, fontSize: null, textAnchor: "end", children: null};
      const get_left2 = value8.left;
      const value13 = get_left2 - 6;
      value12.x = value13;
      const get_5 = 3.5;
      const value14 = value2 + get_5;
      value12.y = value14;
      const get_textMuted = value9.textMuted;
      value12.fill = get_textMuted;
      const value15 = get_p[11];
      value12.fontSize = value15;
      const value16 = get_p[0];
      const value17 = get_p[1];
      const value18 = value17[10];
      const value19 = value16(value18);
      const get_formatTickValue = value19.formatTickValue;
      const value20 = env[0];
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

  // F25036 · _t3
  function make25036(env) {
    return H.capture(function _t3(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r8 = arg2;
      r4 = r3[3];
      r4 = r8 % r4;
      r0 = 0;
      if (!(!(r4 === r0))) {
        r9 = arg1;
        r7 = env.p;
        r4 = r7[6];
        r6 = r4.jsx;
        r4 = r7[4];
        r5 = r4.Text;
        r4 = {x: null, y: null, fill: null, fontSize: null, textAnchor: "middle", children: null};
        r10 = r3[1];
        r1 = void 0;
        r10 = Reflect.apply(r10, r1, [r8]);
        r4.x = r10;
        r10 = r3[0];
        r10 = r10.bottom;
        r2 = r7[11];
        r10 = r10 + r2;
        r0 = 7;
        r10 = r10 + r0;
        r4.y = r10;
        r10 = r3[2];
        r10 = r10.textMuted;
        r4.fill = r10;
        r4.fontSize = r2;
        r10 = r7[0];
        r7 = r7[1];
        r7 = r7[11];
        r7 = Reflect.apply(r10, r1, [r7]);
        r7 = r7.fitLabel;
        r3 = r3[4];
        r3 = Reflect.apply(r7, r1, [r9, r3, r2]);
        r4.children = r3;
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r7 = r3.concat;
        r3 = "x-";
        r3 = Reflect.apply(r7, r3, [r8]);
        r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
        return r3;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F25037 · _t5
  function make25037(env) {
    return H.capture(function _t5(arg1, arg2) {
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

  // F25038 · t15
  function make25038(env) {
    return H.capture(function t15(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r1 = r3[4];
      r2 = r1.bottom;
      r3 = r3[6];
      r5 = r3.min;
      r4 = arg1;
      r4 = r4 - r5;
      r5 = r3.max;
      r3 = r3.min;
      r3 = r5 - r3;
      if (!(r3)) {
        r3 = 1;
      }
      r3 = r4 / r3;
      r1 = r1.height;
      r1 = r3 * r1;
      r1 = r2 - r1;
      return r1;
    }, env);
  }

  // F25039 · _t7
  function make25039(env) {
    return H.capture(function _t7(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r1 = env;
      r6 = arg2;
      r2 = arg1;
      r10 = r2.color;
      r3 = r1[1];
      if (!(r10)) {
        r2 = r3.length;
        r2 = r6 % r2;
        r10 = r3[r2];
      }
      r2 = env.p;
      r8 = r2[6];
      r4 = r8.jsxs;
      r7 = r2[4];
      r3 = r7.LinearGradient;
      r2 = {id: null, x1: "0", y1: "0", x2: "0", y2: "1", children: null};
      r12 = r1[3];
      r1 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r11 = r5.concat;
      r9 = "-";
      r5 = "ec-bar-";
      r5 = Reflect.apply(r11, r5, [r12, r9, r6]);
      r2.id = r5;
      r11 = r8.jsx;
      r9 = r7.Stop;
      r5 = {offset: "0", stopColor: null, stopOpacity: 1};
      r5.stopColor = r10;
      r0 = void 0;
      r9 = Reflect.apply(r11, r0, [r9, r5]);
      r5 = [];
      r5[0] = r9;
      r9 = r8.jsx;
      r8 = r7.Stop;
      r7 = {offset: "1", stopColor: null, stopOpacity: 0.55};
      r7.stopColor = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r5[1] = r7;
      r2.children = r5;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "bar-";
      r1 = Reflect.apply(r5, r1, [r6]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F25040 · t17
  function make25040(env) {
    return H.capture(function t17(arg1) {
      const value = env[4];
      const get_left = value.left;
      const value2 = env[8];
      const value3 = value2 * arg1;
      const value4 = get_left + value3;
      const value5 = value2 / 2;
      return value4 + value5;
    }, env);
  }

  // F25041 · t18
  function make25041(env) {
    return H.capture(function t18(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const value = env[4];
      const get_left = value.left;
      const value2 = env[8];
      const value3 = value2 * arg2;
      const value4 = get_left + value3;
      const value5 = value2 / 2;
      const value6 = value4 + value5;
      scope[1] = value6;
      const value7 = env[0];
      const get_map = value7.map;
      const value8 = make32978(scope);
      return Reflect.apply(get_map, value7, [value8]);
    }, env);
  }

  // F25042 · yFor
  function make25042(env) {
    return H.capture(function yFor(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r1 = r3[4];
      r2 = r1.bottom;
      r3 = r3[7];
      r5 = r3.min;
      r4 = arg1;
      r4 = r4 - r5;
      r5 = r3.max;
      r3 = r3.min;
      r3 = r5 - r3;
      if (!(r3)) {
        r3 = 1;
      }
      r3 = r4 / r3;
      r1 = r1.height;
      r1 = r3 * r1;
      r1 = r2 - r1;
      return r1;
    }, env);
  }

  // F25043 · _t9
  function make25043(env) {
    return H.capture(function _t9(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r4 = arg2;
      r0 = 1;
      if (!(r4 <= r0)) {
        r5 = arg1;
        r3 = r2[4];
        r1 = r3.left;
        r3 = r3.width;
        r3 = r3 * r5;
        r0 = r4 - r0;
        r0 = r3 / r0;
        r1 = r1 + r0;
      } else {
        r3 = r2[4];
        r2 = r3.left;
        r3 = r3.width;
        r0 = 2;
        r0 = r3 / r0;
        r1 = r2 + r0;
      }
      return r1;
    }, env);
  }

  // F25044
  function make25044(env) {
    return H.capture(function fn25044(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r1 = env;
      r6 = arg2;
      r2 = arg1;
      r10 = r2.color;
      r3 = r1[0];
      if (!(r10)) {
        r2 = r3.length;
        r2 = r6 % r2;
        r10 = r3[r2];
      }
      r2 = env.p;
      r8 = r2[6];
      r4 = r8.jsxs;
      r7 = r2[4];
      r3 = r7.LinearGradient;
      r2 = {id: null, x1: "0", y1: "0", x2: "0", y2: "1", children: null};
      r12 = r1[3];
      r1 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r11 = r5.concat;
      r9 = "-";
      r5 = "ec-area-";
      r5 = Reflect.apply(r11, r5, [r12, r9, r6]);
      r2.id = r5;
      r11 = r8.jsx;
      r9 = r7.Stop;
      r5 = {offset: "0", stopColor: null, stopOpacity: 0.28};
      r5.stopColor = r10;
      r0 = void 0;
      r9 = Reflect.apply(r11, r0, [r9, r5]);
      r5 = [];
      r5[0] = r9;
      r9 = r8.jsx;
      r8 = r7.Stop;
      r7 = {offset: "1", stopColor: null, stopOpacity: 0.01};
      r7.stopColor = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r5[1] = r7;
      r2.children = r5;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "area-";
      r1 = Reflect.apply(r5, r1, [r6]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F25045 · t13
  function make25045(env) {
    return H.capture(function t13(arg1) {
      const value = env[9];
      const value2 = env[5];
      const get_length = value2.length;
      return value(arg1, get_length);
    }, env);
  }

  // F25046
  function make25046(env) {
    return H.capture(function fn25046(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r16 = env;
              r12 = H.scope(env);
              r14 = arg1;
              r12[0] = r14;
              r6 = arg2;
              r12[1] = r6;
              r11 = env.p;
              r2 = r11[18];
              r1 = r14.color;
              r0 = r16[0];
              r4 = void 0;
              r20 = Reflect.apply(r2, r4, [r1, r6, r0]);
              r12[2] = r20;
              r2 = r14.points;
              r1 = r2.map;
              r0 = make32979(r12);
              r15 = Reflect.apply(r1, r2, [r0]);
              r12[3] = r15;
              r2 = r14.points;
              r1 = r2.map;
              r0 = r11[29];
              r9 = Reflect.apply(r1, r2, [r0]);
              r0 = "";
              r12[4] = r0;
              r12[5] = r0;
              r8 = [];
              r0 = r9.length;
              r5 = 0;
              r1 = r5 < r0;
              r2 = 1;
              r0 = globalThis;
              r3 = null;
              if (!r1) { block = 281; continue; }
            case 134:
              handler = -1;
              r13 = H.globalValue("Number");
              r10 = r13.isFinite;
              r1 = r9[r5];
              r13 = Reflect.apply(r10, r13, [r1]);
              r1 = r5;
              r10 = r3;
              if (r13) { block = 182; continue; }
              r13 = null;
              if (!r10) { block = 262; continue; }
              r17 = r8.push;
              r17 = Reflect.apply(r17, r8, [r10]);
              r13 = null;
              block = 262; continue;
            case 182:
              handler = -1;
              if (r10) { block = 220; continue; }
              r17 = {xs: null, values: null};
              r18 = [];
              r17.xs = r18;
              r18 = [];
              r17.values = r18;
              r18 = r8.push;
              r18 = Reflect.apply(r18, r8, [r17]);
              r10 = r17;
            case 220:
              handler = -1;
              r19 = r10.xs;
              r18 = r19.push;
              r17 = r15[r1];
              r17 = Reflect.apply(r18, r19, [r17]);
              r19 = r10.values;
              r18 = r19.push;
              r17 = r9[r1];
              r17 = Reflect.apply(r18, r19, [r17]);
              r13 = r10;
            case 262:
              handler = -1;
              r5 = r1 + r2;
              r1 = r9.length;
              r3 = r13;
              if (r5 < r1) { block = 134; continue; }
            case 281:
              handler = -1;
              r5 = make32980(r12);
              r1 = r8;
              r3 = H.begin(r1);
            case 292:
              handler = -1;
              r8 = r1;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r9 = r3;
              if (r9 === r4) { block = 320; continue; }
              handler = 313;
              r8 = Reflect.apply(r5, r4, [r8]);
              block = 292; continue;
            case 313:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 320:
              handler = -1;
              r1 = r14.points;
              r1 = r1.length;
              r13 = r1 - r2;
              r1 = r14.points;
              r10 = r1[r13];
              r1 = r14.points;
              r2 = r1.length;
              r1 = 16;
              r17 = r2 <= r1;
              r8 = r11[6];
              r3 = r8.jsxs;
              r1 = r11[2];
              r1 = r1.default;
              r2 = r1.Fragment;
              r5 = r12[5];
              r1 = null;
              if (!r5) { block = 471; continue; }
              r18 = r8.jsx;
              r5 = r11[4];
              r9 = r5.Path;
              r5 = {d: null, fill: null};
              r19 = r12[5];
              r5.d = r19;
              r28 = r16[3];
              r19 = H.globalValue("HermesInternal");
              r23 = r19.concat;
              r25 = ")";
              r27 = "-";
              r29 = "url(#ec-area-";
              r26 = r6;
              r19 = Reflect.apply(r23, r29, [r28, r27, r26, r25]);
              r5.fill = r19;
              r1 = Reflect.apply(r18, r4, [r9, r5]);
            case 471:
              handler = -1;
              r5 = [];
              r5[0] = r1;
              r19 = r8.jsx;
              r1 = r11[4];
              r18 = r1.Path;
              r9 = {d: null, fill: "none", stroke: null, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round"};
              r21 = r12[4];
              r9.d = r21;
              r9.stroke = r20;
              r9 = Reflect.apply(r19, r4, [r18, r9]);
              r5[1] = r9;
              r9 = null;
              if (!r17) { block = 551; continue; }
              r17 = r14.points;
              r14 = r17.map;
              r12 = make32981(r12);
              r9 = Reflect.apply(r14, r17, [r12]);
            case 551:
              handler = -1;
              r5[2] = r9;
              r7 = null;
              if (!r10) { block = 745; continue; }
              r9 = r8.jsx;
              r8 = r1.Text;
              r19 = r15[r13];
              r17 = r15[r13];
              r12 = r16[4];
              r1 = r12.right;
              r14 = 24;
              r1 = r1 - r14;
              r1 = r17 > r1;
              r18 = 6;
              r17 = r18;
              if (!r1) { block = 617; continue; }
              r17 = -6;
            case 617:
              handler = -1;
              r1 = {x: null, y: null, fill: null, fontSize: 9, textAnchor: null, children: null};
              r17 = r19 + r17;
              r1.x = r17;
              r19 = r16[8];
              r17 = r10.value;
              r17 = Reflect.apply(r19, r4, [r17]);
              r17 = r17 - r18;
              r1.y = r17;
              r16 = r16[2];
              r16 = r16.textSecondary;
              r1.fill = r16;
              r13 = r15[r13];
              r12 = r12.right;
              r12 = r12 - r14;
              r13 = r13 > r12;
              r12 = "start";
              if (!r13) { block = 698; continue; }
              r12 = "end";
            case 698:
              handler = -1;
              r1.textAnchor = r12;
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[10];
              r11 = Reflect.apply(r12, r4, [r11]);
              r11 = r11.formatCompact;
              r10 = r10.value;
              r10 = Reflect.apply(r11, r4, [r10]);
              r1.children = r10;
              r7 = Reflect.apply(r9, r4, [r8, r1]);
            case 745:
              handler = -1;
              r1 = {children: null};
              r5[3] = r7;
              r1.children = r5;
              r0 = H.globalValue("HermesInternal");
              r5 = r0.concat;
              r0 = "series-";
              r0 = Reflect.apply(r5, r0, [r6]);
              r0 = Reflect.apply(r3, r4, [r2, r1, r0]);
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

  // F25047 · t4
  function make25047(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r1 = r3[2];
      r2 = r1.bottom;
      r3 = r3[3];
      r5 = r3.min;
      r4 = arg1;
      r4 = r4 - r5;
      r5 = r3.max;
      r3 = r3.min;
      r3 = r5 - r3;
      if (!(r3)) {
        r3 = 1;
      }
      r3 = r4 / r3;
      r1 = r1.height;
      r1 = r3 * r1;
      r1 = r2 - r1;
      return r1;
    }, env);
  }

  // F25048 · t5
  function make25048(env) {
    return H.capture(function t5(arg1) {
      const value = env[2];
      const get_left = value.left;
      const value2 = env[5];
      const value3 = value2 * arg1;
      const value4 = get_left + value3;
      const value5 = value2 / 2;
      return value4 + value5;
    }, env);
  }

  // F25049 · _t1
  function make25049(env) {
    return H.capture(function _t1(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = H.scope(env);
      r1 = arg1;
      r5 = arg2;
      r0[0] = r5;
      r2 = r1.color;
      r3 = env;
      r4 = r3[0];
      if (!(r2)) {
        r3 = r4.length;
        r3 = r5 % r3;
        r2 = r4[r3];
      }
      r0[1] = r2;
      r2 = r1.points;
      r1 = r2.map;
      r0 = make32982(r0);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F25050
  function make25050(env) {
    return H.capture(function fn25050(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53;
      r15 = env;
      r11 = arg1;
      r16 = arg2;
      r13 = r11.value;
      r12 = r15[2];
      r12 = r13 / r12;
      r2 = 360;
      r2 = r12 * r2;
      r17 = r11.color;
      r12 = r15[0];
      if (!(r17)) {
        r11 = r12.length;
        r11 = r16 % r11;
        r17 = r12[r11];
      }
      r10 = r15[3];
      r8 = r15[4];
      r27 = r15[5];
      r9 = r15[6];
      r1 = r9 + r2;
      r11 = globalThis;
      r12 = H.globalValue("Math");
      r12 = r12.PI;
      r0 = r9 * r12;
      r3 = 180;
      r0 = r0 / r3;
      r13 = H.globalValue("Math");
      r12 = r13.cos;
      r12 = Reflect.apply(r12, r13, [r0]);
      r12 = r27 * r12;
      r4 = r10 + r12;
      r13 = H.globalValue("Math");
      r12 = r13.sin;
      r12 = Reflect.apply(r12, r13, [r0]);
      r12 = r27 * r12;
      r5 = r8 + r12;
      r12 = H.globalValue("Math");
      r12 = r12.PI;
      r0 = r1 * r12;
      r0 = r0 / r3;
      r13 = H.globalValue("Math");
      r12 = r13.cos;
      r12 = Reflect.apply(r12, r13, [r0]);
      r12 = r27 * r12;
      r6 = r10 + r12;
      r13 = H.globalValue("Math");
      r12 = r13.sin;
      r12 = Reflect.apply(r12, r13, [r0]);
      r12 = r27 * r12;
      r7 = r8 + r12;
      r0 = r1 - r9;
      r1 = 0;
      if (!(!(r3 < r0))) {
        r1 = 1;
      }
      r12 = r4.toFixed;
      r0 = 2;
      r41 = Reflect.apply(r12, r4, [r0]);
      r12 = r5.toFixed;
      r39 = Reflect.apply(r12, r5, [r0]);
      r12 = r6.toFixed;
      r31 = Reflect.apply(r12, r6, [r0]);
      r12 = r7.toFixed;
      r29 = Reflect.apply(r12, r7, [r0]);
      r12 = H.globalValue("HermesInternal");
      r22 = r12.concat;
      r28 = "Z";
      r20 = " ";
      r32 = " 1 ";
      r34 = " 0 ";
      r38 = " A";
      r42 = " L";
      r46 = "M";
      r45 = r10;
      r44 = r20;
      r43 = r8;
      r40 = r20;
      r37 = r27;
      r36 = r20;
      r35 = r27;
      r33 = r1;
      r30 = r20;
      r18 = Reflect.apply(r22, r46, [r45, r44, r43, r42, r41, r40, r39, r38, r37, r36, r35, r34, r33, r32, r31, r30, r29, r28]);
      r8 = r15[6];
      r2 = r8 + r2;
      r15[6] = r2;
      r12 = env.p;
      r13 = r12[6];
      r14 = r13.jsx;
      r12 = r12[4];
      r13 = r12.Path;
      r12 = {d: null, fill: null, stroke: null, strokeWidth: 1};
      r12.d = r18;
      r12.fill = r17;
      r15 = r15[1];
      r15 = r15.background;
      r12.stroke = r15;
      r11 = H.globalValue("HermesInternal");
      r15 = r11.concat;
      r11 = "slice-";
      r11 = Reflect.apply(r15, r11, [r16]);
      r8 = void 0;
      r11 = Reflect.apply(r14, r8, [r13, r12, r11]);
      return r11;
    }, env);
  }

  // F25051
  function make25051(env) {
    return H.capture(function fn25051(arg1) {
      return arg1.label;
    }, env);
  }

  // F25052
  function make25052(env) {
    return H.capture(function fn25052(arg1) {
      const global_Number = H.globalValue("Number");
      const get_isFinite = global_Number.isFinite;
      return Reflect.apply(get_isFinite, global_Number, [arg1]);
    }, env);
  }

  // F25053 · ringPath
  function make25053(env) {
    return H.capture(function ringPath(arg1) {
    }, env);
  }

  // F25054
  function make25054(env) {
    return H.capture(function fn25054(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env;
      r1 = env.p;
      r2 = r1[6];
      r4 = r2.jsx;
      r1 = r1[4];
      r3 = r1.Polygon;
      r1 = r5[9];
      if (!(typeof r1 === "function")) {
        r14 = "Trying to call a non-function";
        r1 = H.invalid(r14);
      }
      r6 = arg1;
      r2 = {points: null, fill: "none", stroke: null, strokeWidth: 1};
      r7 = H.scope(env);
      r7[0] = r6;
      r1 = globalThis;
      r10 = H.globalValue("Array");
      r9 = r10.from;
      r8 = {length: null};
      r11 = r5[2];
      r8.length = r11;
      r7 = make32983(r7);
      r9 = Reflect.apply(r9, r10, [r8, r7]);
      r8 = r9.join;
      r7 = " ";
      r7 = Reflect.apply(r8, r9, [r7]);
      r2.points = r7;
      r5 = r5[1];
      r5 = r5.border;
      r2.stroke = r5;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "ring-";
      r1 = Reflect.apply(r5, r1, [r6]);
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F25055
  function make25055(env) {
    return H.capture(function fn25055(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r15 = env;
      r11 = arg2;
      r3 = r15[4];
      r4 = r15[5];
      r7 = r15[6];
      r6 = r15[2];
      r2 = 0;
      if (!(r6 <= r2)) {
        r0 = 360;
        r0 = r0 * r11;
        r1 = r0 / r6;
        r8 = globalThis;
        r9 = H.globalValue("Math");
        r9 = r9.PI;
        r0 = -90;
        r0 = r0 + r1;
        r1 = r0 * r9;
        r0 = 180;
        r0 = r1 / r0;
        r19 = {x: null, y: null};
        r10 = H.globalValue("Math");
        r9 = r10.cos;
        r9 = Reflect.apply(r9, r10, [r0]);
        r9 = r7 * r9;
        r1 = r3 + r9;
        r19.x = r1;
        r9 = H.globalValue("Math");
        r8 = r9.sin;
        r8 = Reflect.apply(r8, r9, [r0]);
        r8 = r7 * r8;
        r0 = r4 + r8;
        r19.y = r0;
      } else {
        r8 = {x: null, y: null};
        r8.x = r3;
        r8.y = r4;
        r19 = r8;
      }
      r5 = r15[7];
      r8 = r7 + r5;
      if (!(r6 <= r2)) {
        r0 = 360;
        r0 = r0 * r11;
        r1 = r0 / r6;
        r6 = globalThis;
        r7 = H.globalValue("Math");
        r7 = r7.PI;
        r0 = -90;
        r0 = r0 + r1;
        r1 = r0 * r7;
        r0 = 180;
        r0 = r1 / r0;
        r7 = {x: null, y: null};
        r10 = H.globalValue("Math");
        r9 = r10.cos;
        r9 = Reflect.apply(r9, r10, [r0]);
        r1 = r8 * r9;
        r1 = r3 + r1;
        r7.x = r1;
        r9 = H.globalValue("Math");
        r6 = r9.sin;
        r6 = Reflect.apply(r6, r9, [r0]);
        r0 = r8 * r6;
        r0 = r4 + r0;
        r7.y = r0;
      } else {
        r6 = {x: null, y: null};
        r6.x = r3;
        r6.y = r4;
        r7 = r6;
      }
      r6 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.abs;
      r10 = r7.x;
      r0 = r10 - r3;
      r8 = Reflect.apply(r8, r9, [r0]);
      r0 = 4;
      r5 = r8 < r0;
      r18 = "middle";
      if (!(r5)) {
        r8 = r7.x;
        r5 = r8 < r3;
        r8 = "start";
        if (r5) {
          r8 = "end";
        }
        r18 = r8;
      }
      r16 = env.p;
      r13 = r16[6];
      r9 = r13.jsxs;
      r8 = r16[2];
      r8 = r8.default;
      r8 = r8.Fragment;
      r17 = r13.jsx;
      r12 = r16[4];
      r14 = r12.Line;
      r10 = {x1: null, y1: null, x2: null, y2: null, stroke: null, strokeWidth: 1};
      r10.x1 = r3;
      r10.y1 = r4;
      r20 = r19.x;
      r10.x2 = r20;
      r19 = r19.y;
      r10.y2 = r19;
      r19 = r15[1];
      r20 = r19.border;
      r10.stroke = r20;
      r3 = void 0;
      r14 = Reflect.apply(r17, r3, [r14, r10]);
      r10 = [];
      r10[0] = r14;
      r14 = r13.jsx;
      r13 = r12.Text;
      r12 = {x: null, y: null, fill: null, fontSize: 9, textAnchor: null, children: null};
      r17 = r7.x;
      r12.x = r17;
      r20 = r7.y;
      r17 = r7.y;
      r1 = r4 - r0;
      r5 = r17 < r1;
      r2 = 0;
      if (!(r5)) {
        r7 = r7.y;
        r0 = r4 + r0;
        r4 = r7 > r0;
        r0 = 3;
        if (r4) {
          r0 = 8;
        }
        r2 = r0;
      }
      r17 = arg1;
      r7 = {children: null};
      r20 = r20 + r2;
      r12.y = r20;
      r19 = r19.textMuted;
      r12.fill = r19;
      r12.textAnchor = r18;
      r18 = r16[0];
      r16 = r16[1];
      r16 = r16[11];
      r16 = Reflect.apply(r18, r3, [r16]);
      r16 = r16.fitLabel;
      r15 = r15[8];
      r2 = 9;
      r15 = Reflect.apply(r16, r3, [r17, r15, r2]);
      r12.children = r15;
      r12 = Reflect.apply(r14, r3, [r13, r12]);
      r10[1] = r12;
      r7.children = r10;
      r6 = H.globalValue("HermesInternal");
      r10 = r6.concat;
      r6 = "axis-";
      r6 = Reflect.apply(r10, r6, [r11]);
      r6 = Reflect.apply(r9, r3, [r8, r7, r6]);
      return r6;
    }, env);
  }

  // F25056
  function make25056(env) {
    return H.capture(function fn25056(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env;
      r7 = H.scope(env);
      r8 = arg1;
      r7[0] = r8;
      r6 = arg2;
      r7[1] = r6;
      r11 = r8.color;
      r3 = r2[0];
      if (!(r11)) {
        r1 = r3.length;
        r1 = r6 % r1;
        r11 = r3[r1];
      }
      r7[2] = r11;
      r1 = globalThis;
      r5 = H.globalValue("Array");
      r4 = r5.from;
      r3 = {length: null};
      r2 = r2[2];
      r3.length = r2;
      r2 = make32984(r7);
      r4 = Reflect.apply(r4, r5, [r3, r2]);
      r3 = r4.join;
      r2 = " ";
      r12 = Reflect.apply(r3, r4, [r2]);
      r5 = env.p;
      r9 = r5[6];
      r4 = r9.jsxs;
      r2 = r5[2];
      r2 = r2.default;
      r3 = r2.Fragment;
      r2 = {children: null};
      r10 = r9.jsx;
      r5 = r5[4];
      r9 = r5.Polygon;
      r5 = {points: null, fill: null, fillOpacity: 0.16, stroke: null, strokeWidth: 2};
      r5.points = r12;
      r5.fill = r11;
      r5.stroke = r11;
      r0 = void 0;
      r9 = Reflect.apply(r10, r0, [r9, r5]);
      r5 = [];
      r5[0] = r9;
      r9 = r8.points;
      r8 = r9.map;
      r7 = make32985(r7);
      r7 = Reflect.apply(r8, r9, [r7]);
      r5[1] = r7;
      r2.children = r5;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "radar-";
      r1 = Reflect.apply(r5, r1, [r6]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F25057 · _t10
  function make25057(env) {
    return H.capture(function _t10(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61;
      r27 = env;
      r22 = arg1;
      r18 = arg2;
      r14 = r27[3];
      r15 = r18 % r14;
      r13 = globalThis;
      r17 = H.globalValue("Math");
      r16 = r17.floor;
      r14 = r18 / r14;
      r14 = Reflect.apply(r16, r17, [r14]);
      r24 = r27[4];
      r15 = r15 * r24;
      r3 = 2;
      r0 = r24 / r3;
      r9 = r15 + r0;
      r15 = r27[5];
      r14 = r14 * r15;
      r0 = r15 / r3;
      r5 = r14 + r0;
      r29 = r22.color;
      r15 = r27[0];
      if (!(r29)) {
        r14 = r15.length;
        r14 = r18 % r14;
        r29 = r15[r14];
      }
      r17 = r27[2];
      r0 = 0;
      r14 = 0;
      if (!(!(r17 > r0))) {
        r15 = env.p;
        r16 = r15[0];
        r15 = r15[1];
        r15 = r15[10];
        r11 = void 0;
        r15 = Reflect.apply(r16, r11, [r15]);
        r16 = r15.clamp;
        r15 = r22.value;
        r15 = r15 / r17;
        r2 = 1;
        r14 = Reflect.apply(r16, r11, [r15, r0, r2]);
      }
      r23 = env.p;
      r16 = r23[0];
      r15 = r23[1];
      r15 = r15[10];
      r11 = void 0;
      r15 = Reflect.apply(r16, r11, [r15]);
      r15 = r15.clamp;
      r10 = 1;
      r15 = Reflect.apply(r15, r11, [r14, r0, r10]);
      r4 = 180;
      r2 = r15 * r4;
      r20 = r23[6];
      r16 = r20.jsxs;
      r15 = r23[2];
      r15 = r15.default;
      r15 = r15.Fragment;
      r26 = r20.jsx;
      r19 = r23[4];
      r21 = r19.Path;
      r32 = r27[6];
      r17 = H.globalValue("Math");
      r17 = r17.PI;
      r1 = r4 * r17;
      r1 = r1 / r4;
      r25 = H.globalValue("Math");
      r17 = r25.cos;
      r17 = Reflect.apply(r17, r25, [r1]);
      r17 = r32 * r17;
      r6 = r9 + r17;
      r25 = H.globalValue("Math");
      r17 = r25.sin;
      r17 = Reflect.apply(r17, r25, [r1]);
      r17 = r32 * r17;
      r7 = r5 + r17;
      r17 = H.globalValue("Math");
      r17 = r17.PI;
      r1 = 360;
      r1 = r1 * r17;
      r1 = r1 / r4;
      r25 = H.globalValue("Math");
      r17 = r25.cos;
      r17 = Reflect.apply(r17, r25, [r1]);
      r17 = r32 * r17;
      r8 = r9 + r17;
      r25 = H.globalValue("Math");
      r17 = r25.sin;
      r17 = Reflect.apply(r17, r25, [r1]);
      r17 = r32 * r17;
      r1 = r5 + r17;
      r17 = {d: null, fill: "none", stroke: null, strokeWidth: null, strokeLinecap: "round"};
      r25 = r6.toFixed;
      r33 = Reflect.apply(r25, r6, [r3]);
      r25 = r7.toFixed;
      r51 = Reflect.apply(r25, r7, [r3]);
      r25 = r8.toFixed;
      r43 = Reflect.apply(r25, r8, [r3]);
      r25 = r1.toFixed;
      r41 = Reflect.apply(r25, r1, [r3]);
      r25 = H.globalValue("HermesInternal");
      r25 = r25.concat;
      r40 = " ";
      r39 = " 1 ";
      r38 = " 0 ";
      r37 = " A";
      r36 = "M";
      r54 = r36;
      r53 = r33;
      r52 = r40;
      r50 = r37;
      r49 = r32;
      r48 = r40;
      r47 = r32;
      r46 = r38;
      r45 = 0;
      r44 = r39;
      r42 = r40;
      r25 = Reflect.apply(r25, r54, [r53, r52, r51, r50, r49, r48, r47, r46, r45, r44, r43, r42, r41]);
      r17.d = r25;
      r25 = r27[1];
      r28 = r25.border;
      r17.stroke = r28;
      r28 = r27[7];
      r17.strokeWidth = r28;
      r21 = Reflect.apply(r26, r11, [r21, r17]);
      r17 = [];
      r17[0] = r21;
      r12 = r14 > r0;
      r21 = null;
      if (r12) {
        r6 = r4 + r2;
        r27 = r20.jsx;
        r26 = r19.Path;
        r14 = H.globalValue("Math");
        r14 = r14.PI;
        r2 = r4 * r14;
        r2 = r2 / r4;
        r30 = H.globalValue("Math");
        r14 = r30.cos;
        r14 = Reflect.apply(r14, r30, [r2]);
        r14 = r32 * r14;
        r7 = r9 + r14;
        r30 = H.globalValue("Math");
        r14 = r30.sin;
        r14 = Reflect.apply(r14, r30, [r2]);
        r14 = r32 * r14;
        r8 = r5 + r14;
        r14 = H.globalValue("Math");
        r14 = r14.PI;
        r2 = r6 * r14;
        r2 = r2 / r4;
        r30 = H.globalValue("Math");
        r14 = r30.cos;
        r14 = Reflect.apply(r14, r30, [r2]);
        r14 = r32 * r14;
        r1 = r9 + r14;
        r30 = H.globalValue("Math");
        r14 = r30.sin;
        r14 = Reflect.apply(r14, r30, [r2]);
        r14 = r32 * r14;
        r2 = r5 + r14;
        r6 = r6 - r4;
        r0 = 0;
        if (!(!(r4 < r6))) {
          r0 = r10;
        }
        r14 = {d: null, fill: "none", stroke: null, strokeWidth: null, strokeLinecap: "round"};
        r30 = r7.toFixed;
        r35 = Reflect.apply(r30, r7, [r3]);
        r30 = r8.toFixed;
        r51 = Reflect.apply(r30, r8, [r3]);
        r30 = r1.toFixed;
        r43 = Reflect.apply(r30, r1, [r3]);
        r30 = r2.toFixed;
        r41 = Reflect.apply(r30, r2, [r3]);
        r30 = H.globalValue("HermesInternal");
        r30 = r30.concat;
        r54 = r36;
        r53 = r35;
        r52 = r40;
        r50 = r37;
        r49 = r32;
        r48 = r40;
        r47 = r32;
        r46 = r38;
        r45 = r0;
        r44 = r39;
        r42 = r40;
        r30 = Reflect.apply(r30, r54, [r53, r52, r51, r50, r49, r48, r47, r46, r45, r44, r43, r42, r41]);
        r14.d = r30;
        r14.stroke = r29;
        r14.strokeWidth = r28;
        r21 = Reflect.apply(r27, r11, [r26, r14]);
      }
      r14 = {children: null};
      r17[1] = r21;
      r27 = r20.jsx;
      r26 = r19.Text;
      r21 = {x: null, y: null, fill: null, fontSize: null, fontWeight: "600", textAnchor: "middle", children: null};
      r21.x = r9;
      r0 = 0.18;
      r0 = r32 * r0;
      r0 = r5 - r0;
      r21.y = r0;
      r28 = r25.text;
      r21.fill = r28;
      r30 = H.globalValue("Math");
      r29 = r30.max;
      r31 = H.globalValue("Math");
      r28 = r31.round;
      r0 = 0.5;
      r0 = r32 * r0;
      r28 = Reflect.apply(r28, r31, [r0]);
      r0 = 12;
      r28 = Reflect.apply(r29, r30, [r0, r28]);
      r21.fontSize = r28;
      r29 = r23[0];
      r28 = r23[1];
      r28 = r28[10];
      r28 = Reflect.apply(r29, r11, [r28]);
      r29 = r28.formatCompact;
      r28 = r22.value;
      r28 = Reflect.apply(r29, r11, [r28]);
      r21.children = r28;
      r21 = Reflect.apply(r27, r11, [r26, r21]);
      r17[2] = r21;
      r21 = r20.jsx;
      r20 = r19.Text;
      r19 = {x: null, y: null, fill: null, fontSize: 9, textAnchor: "middle", children: null};
      r19.x = r9;
      r5 = r5 + r0;
      r19.y = r5;
      r25 = r25.textSecondary;
      r19.fill = r25;
      r25 = r23[0];
      r23 = r23[1];
      r23 = r23[11];
      r23 = Reflect.apply(r25, r11, [r23]);
      r23 = r23.fitLabel;
      r22 = r22.label;
      r5 = r24 - r0;
      r0 = 9;
      r22 = Reflect.apply(r23, r11, [r22, r5, r0]);
      r19.children = r22;
      r19 = Reflect.apply(r21, r11, [r20, r19]);
      r17[3] = r19;
      r14.children = r17;
      r13 = H.globalValue("HermesInternal");
      r17 = r13.concat;
      r13 = "gauge-";
      r13 = Reflect.apply(r17, r13, [r18]);
      r13 = Reflect.apply(r16, r11, [r15, r14, r13]);
      return r13;
    }, env);
  }

  // F25058
  function make25058(env) {
    return H.capture(function fn25058(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r23 = env;
      r11 = arg2;
      r6 = r23[6];
      r7 = r11 * r6;
      r0 = 6;
      r3 = r0 + r7;
      r6 = r3 + r6;
      r10 = r23[4];
      r8 = r10[r11];
      r0 = 1;
      r9 = r11 + r0;
      r7 = r10.length;
      if (!(r9 < r7)) {
        r7 = globalThis;
        r12 = H.globalValue("Math");
        r9 = r12.max;
        r7 = r23[3];
        r13 = r10[r11];
        r2 = 0.72;
        r2 = r13 * r2;
        r7 = Reflect.apply(r9, r12, [r7, r2]);
      } else {
        r9 = r11 + r0;
        r7 = r10[r9];
      }
      r15 = arg1;
      r0 = 3;
      r2 = r6 - r0;
      r5 = r23[5];
      r0 = 2;
      r1 = r8 / r0;
      r1 = r5 - r1;
      r6 = r1.toFixed;
      r14 = Reflect.apply(r6, r1, [r0]);
      r6 = r3.toFixed;
      r10 = Reflect.apply(r6, r3, [r0]);
      r6 = globalThis;
      r9 = H.globalValue("HermesInternal");
      r9 = r9.concat;
      r13 = ",";
      r12 = "";
      r10 = Reflect.apply(r9, r12, [r14, r13, r10]);
      r9 = [];
      r9[0] = r10;
      r1 = r8 / r0;
      r1 = r5 + r1;
      r8 = r1.toFixed;
      r14 = Reflect.apply(r8, r1, [r0]);
      r8 = r3.toFixed;
      r10 = Reflect.apply(r8, r3, [r0]);
      r8 = H.globalValue("HermesInternal");
      r8 = r8.concat;
      r8 = Reflect.apply(r8, r12, [r14, r13, r10]);
      r9[1] = r8;
      r1 = r7 / r0;
      r1 = r5 + r1;
      r8 = r1.toFixed;
      r14 = Reflect.apply(r8, r1, [r0]);
      r8 = r2.toFixed;
      r10 = Reflect.apply(r8, r2, [r0]);
      r8 = H.globalValue("HermesInternal");
      r8 = r8.concat;
      r8 = Reflect.apply(r8, r12, [r14, r13, r10]);
      r9[2] = r8;
      r1 = r7 / r0;
      r1 = r5 - r1;
      r7 = r1.toFixed;
      r10 = Reflect.apply(r7, r1, [r0]);
      r7 = r2.toFixed;
      r8 = Reflect.apply(r7, r2, [r0]);
      r7 = H.globalValue("HermesInternal");
      r7 = r7.concat;
      r7 = Reflect.apply(r7, r12, [r10, r13, r8]);
      r9[3] = r7;
      r8 = r9.join;
      r7 = " ";
      r19 = Reflect.apply(r8, r9, [r7]);
      r18 = r15.color;
      r8 = r23[0];
      if (!(r18)) {
        r7 = r8.length;
        r7 = r11 % r7;
        r18 = r8[r7];
      }
      r2 = r3 + r2;
      r2 = r2 / r0;
      r16 = env.p;
      r13 = r16[6];
      r9 = r13.jsxs;
      r7 = r16[2];
      r7 = r7.default;
      r8 = r7.Fragment;
      r7 = {children: null};
      r17 = r13.jsx;
      r12 = r16[4];
      r14 = r12.Polygon;
      r10 = {points: null, fill: null};
      r10.points = r19;
      r10.fill = r18;
      r4 = void 0;
      r14 = Reflect.apply(r17, r4, [r14, r10]);
      r10 = [];
      r10[0] = r14;
      r20 = r13.jsx;
      r19 = r12.Text;
      r14 = {x: null, y: null, fill: null, fontSize: 11, fontWeight: "600", textAnchor: "middle", children: null};
      r14.x = r5;
      r0 = r2 - r0;
      r14.y = r0;
      r18 = r23[2];
      r17 = r18.white;
      r14.fill = r17;
      r17 = r16[0];
      r16 = r16[1];
      r21 = r16[11];
      r21 = Reflect.apply(r17, r4, [r21]);
      r22 = r21.fitLabel;
      r21 = r15.label;
      r23 = r23[1];
      r0 = 24;
      r3 = r23 - r0;
      r0 = 11;
      r21 = Reflect.apply(r22, r4, [r21, r3, r0]);
      r14.children = r21;
      r14 = Reflect.apply(r20, r4, [r19, r14]);
      r10[1] = r14;
      r14 = r13.jsx;
      r13 = r12.Text;
      r12 = {x: null, y: null, fill: null, fontSize: 9, textAnchor: "middle", children: null};
      r12.x = r5;
      r0 = r2 + r0;
      r12.y = r0;
      r18 = r18.white;
      r12.fill = r18;
      r16 = r16[10];
      r16 = Reflect.apply(r17, r4, [r16]);
      r16 = r16.formatCompact;
      r15 = r15.value;
      r15 = Reflect.apply(r16, r4, [r15]);
      r12.children = r15;
      r12 = Reflect.apply(r14, r4, [r13, r12]);
      r10[2] = r12;
      r7.children = r10;
      r6 = H.globalValue("HermesInternal");
      r10 = r6.concat;
      r6 = "funnel-";
      r6 = Reflect.apply(r10, r6, [r11]);
      r6 = Reflect.apply(r9, r4, [r8, r7, r6]);
      return r6;
    }, env);
  }

  // F25059 · t6
  function make25059(env) {
    return H.capture(function t6() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[44];
      return value(value2);
    }, env);
  }

  // F25060
  function make25060(env) {
    return H.capture(function fn25060(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_asString = value4.asString;
      return get_asString(arg1);
    }, env);
  }

  // F25061
  function make25061(env) {
    return H.capture(function fn25061(arg1) {
      const global_Boolean = H.globalValue("Boolean");
      return global_Boolean(arg1);
    }, env);
  }

  // F25062
  function make25062(env) {
    return H.capture(function fn25062() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 34;
              r0 = env;
              r1 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.stringify;
              r2 = r0[0];
              r1 = 2;
              r0 = null;
              r0 = Reflect.apply(r3, r4, [r2, r0, r1]);
              handler = -1;
              return r0;
            case 34:
              handler = -1;
              r0 = caught;
              r0 = "";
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

  // F25063 · _t13
  function make25063(env) {
    return H.capture(function _t13(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r6 = arg1;
      r3 = {label: null, color: null, detail: null};
      r5 = r6.label;
      r3.label = r5;
      r5 = r6.color;
      r8 = r4[1];
      if (!(r5)) {
        r9 = arg2;
        r7 = r8.length;
        r7 = r9 % r7;
        r5 = r8[r7];
      }
      r3.color = r5;
      r5 = env.p;
      r7 = r5[0];
      r5 = r5[1];
      r5 = r5[10];
      r2 = void 0;
      r5 = Reflect.apply(r7, r2, [r5]);
      r5 = r5.trimZeros;
      r6 = r6.value;
      r4 = r4[2];
      r4 = r6 / r4;
      r0 = 100;
      r1 = r4 * r0;
      r4 = r1.toFixed;
      r0 = 1;
      r4 = Reflect.apply(r4, r1, [r0]);
      r7 = Reflect.apply(r5, r2, [r4]);
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r6 = r4.concat;
      r5 = "%";
      r4 = "";
      r4 = Reflect.apply(r6, r4, [r7, r5]);
      r3.detail = r4;
      return r3;
    }, env);
  }

  // F25064 · _t16
  function make25064(env) {
    return H.capture(function _t16(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r3 = arg1;
      r6 = arg2;
      r5 = r3.label;
      if (!(r5)) {
        r8 = r4[0];
        r7 = {index: null};
        r0 = 1;
        r2 = r6 + r0;
        r7.index = r2;
        r2 = "genui.chartSeries";
        r1 = void 0;
        r5 = Reflect.apply(r8, r1, [r2, r7]);
      }
      r2 = {label: null, color: null};
      r2.label = r5;
      r3 = r3.color;
      r5 = r4[1];
      if (!(r3)) {
        r4 = r5.length;
        r4 = r6 % r4;
        r3 = r5[r4];
      }
      r2.color = r3;
      return r2;
    }, env);
  }

  // F25065 · _t19
  function make25065(env) {
    return H.capture(function _t19(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r3 = arg1;
      r6 = arg2;
      r5 = r3.label;
      if (!(r5)) {
        r8 = r4[0];
        r7 = {index: null};
        r0 = 1;
        r2 = r6 + r0;
        r7.index = r2;
        r2 = "genui.chartSeries";
        r1 = void 0;
        r5 = Reflect.apply(r8, r1, [r2, r7]);
      }
      r2 = {label: null, color: null};
      r2.label = r5;
      r3 = r3.color;
      r5 = r4[1];
      if (!(r3)) {
        r4 = r5.length;
        r4 = r6 % r4;
        r3 = r5[r4];
      }
      r2.color = r3;
      return r2;
    }, env);
  }

  // F25066
  function make25066(env) {
    return H.capture(function fn25066(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = {};
      r5 = r1;
      r4 = r2;
      r3 = H.spread(r5, r4);
      r2 = r2.color;
      r0 = null;
      if (!(!(r2 == r0))) {
        r3 = env;
        r3 = r3[0];
        r2 = r3.color;
      }
      H.own(r1, "color", r2);
      return r1;
    }, env);
  }

  // F32978
  function make32978(env) {
    return H.capture(function fn32978(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      r6 = env;
      r7 = arg1;
      r7 = r7.points;
      r13 = r6[0];
      r17 = r7[r13];
      if (!(r17)) {
        r3 = null;
        return r3;
      }
      r12 = arg2;
      r6 = r6[1];
      r19 = env.p;
      r4 = r19[9];
      r22 = r19[0];
      r7 = r22.length;
      r0 = r4 / r7;
      r1 = r12 * r0;
      r2 = 2;
      r0 = r4 / r2;
      r0 = r6 - r0;
      r1 = r0 + r1;
      r7 = r19[7];
      r6 = r17.value;
      r3 = void 0;
      r14 = Reflect.apply(r7, r3, [r6]);
      r6 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.min;
      r7 = r19[5];
      r21 = Reflect.apply(r8, r9, [r7, r14]);
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r11 = H.globalValue("Math");
      r10 = r11.abs;
      r7 = r7 - r14;
      r7 = Reflect.apply(r10, r11, [r7]);
      r0 = 1;
      r20 = Reflect.apply(r8, r9, [r0, r7]);
      r18 = env.p.p;
      r15 = r18[6];
      r9 = r15.jsxs;
      r7 = r18[2];
      r7 = r7.default;
      r8 = r7.Fragment;
      r16 = r15.jsx;
      r7 = r18[4];
      r14 = r7.Rect;
      r10 = {x: null, y: null, width: null, height: null, fill: null, rx: 2};
      r11 = r22.length;
      r0 = r4 / r11;
      r11 = r19[10];
      r0 = r0 - r11;
      r0 = r0 / r2;
      r0 = r1 + r0;
      r10.x = r0;
      r10.y = r21;
      r10.width = r11;
      r10.height = r20;
      r30 = r19[3];
      r11 = H.globalValue("HermesInternal");
      r25 = r11.concat;
      r27 = ")";
      r11 = "-";
      r31 = "url(#ec-bar-";
      r29 = r11;
      r28 = r12;
      r23 = Reflect.apply(r25, r31, [r30, r29, r28, r27]);
      r10.fill = r23;
      r14 = Reflect.apply(r16, r3, [r14, r10]);
      r10 = [];
      r10[0] = r14;
      r5 = r19[11];
      r14 = null;
      if (r5) {
        r16 = r15.jsx;
        r15 = r7.Text;
        r7 = {x: null, y: null, fill: null, fontSize: 9, textAnchor: "middle", children: null};
        r22 = r22.length;
        r0 = r4 / r22;
        r0 = r0 / r2;
        r0 = r1 + r0;
        r7.x = r0;
        r22 = r17.value;
        r0 = 0;
        if (!(r22 >= r0)) {
          r20 = r21 + r20;
          r4 = r18[11];
          r20 = r20 + r4;
        } else {
          r0 = 3;
          r20 = r21 - r0;
        }
        r7.y = r20;
        r19 = r19[2];
        r19 = r19.textSecondary;
        r7.fill = r19;
        r19 = r18[0];
        r18 = r18[1];
        r18 = r18[10];
        r18 = Reflect.apply(r19, r3, [r18]);
        r18 = r18.formatCompact;
        r17 = r17.value;
        r17 = Reflect.apply(r18, r3, [r17]);
        r7.children = r17;
        r14 = Reflect.apply(r16, r3, [r15, r7]);
      }
      r7 = {children: null};
      r10[1] = r14;
      r7.children = r10;
      r6 = H.globalValue("HermesInternal");
      r10 = r6.concat;
      r6 = "bar-";
      r6 = Reflect.apply(r10, r6, [r12, r11, r13]);
      r6 = Reflect.apply(r9, r3, [r8, r7, r6]);
      return r6;
    }, env);
  }

  // F32979
  function make32979(env) {
    return H.capture(function fn32979(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[9];
      const value2 = env[0];
      const get_points = value2.points;
      const get_length = get_points.length;
      return value(arg2, get_length);
    }, env);
  }

  // F32980 · _loop
  function make32980(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(env);
            r8 = arg1;
            r5[0] = r8;
            r7 = r8.xs;
            r6 = r7.forEach;
            r5 = make37057(r5);
            r5 = Reflect.apply(r6, r7, [r5]);
            r7 = env.p;
            r5 = r7[1];
            if (!r5) { block = 589; continue; }
            r5 = r8.xs;
            r5 = r5.length;
            r1 = 0;
            if (!(r5 > r1)) { block = 589; continue; }
            r6 = env;
            r10 = r6[5];
            r5 = r8.xs;
            r9 = r5[0];
            r5 = r9.toFixed;
            r1 = 2;
            r14 = Reflect.apply(r5, r9, [r1]);
            r5 = r7[8];
            r9 = r8.values;
            r13 = r9[0];
            if (typeof r5 === "function") { block = 126; continue; }
            r21 = "Trying to call a non-function";
            r5 = H.invalid(r21);
          case 126:
            r5 = r7[4];
            r9 = r5.bottom;
            r11 = r7[7];
            r12 = r11.min;
            r12 = r13 - r12;
            r13 = r11.max;
            r11 = r11.min;
            r11 = r13 - r11;
            if (r11) { block = 168; continue; }
            r11 = 1;
          case 168:
            r11 = r12 / r11;
            r5 = r5.height;
            r5 = r11 * r5;
            r9 = r9 - r5;
            r5 = r9.toFixed;
            r13 = Reflect.apply(r5, r9, [r1]);
            r5 = globalThis;
            r9 = H.globalValue("HermesInternal");
            r11 = r9.concat;
            r12 = " ";
            r9 = "M";
            r9 = Reflect.apply(r11, r9, [r14, r12, r13]);
            r9 = r10 + r9;
            r6[5] = r9;
            r9 = r8.xs;
            r9 = r9.length;
            r2 = 1;
            r4 = r2 < r9;
            r11 = "L";
            r0 = r2;
            if (!r4) { block = 440; continue; }
          case 263:
            r10 = r6[5];
            r9 = r8.xs;
            r13 = r9[r0];
            r9 = r13.toFixed;
            r14 = Reflect.apply(r9, r13, [r1]);
            r9 = r7[8];
            r13 = r8.values;
            r17 = r13[r0];
            r3 = r0;
            if (typeof r9 === "function") { block = 322; continue; }
            r21 = "Trying to call a non-function";
            r9 = H.invalid(r21);
          case 322:
            r9 = r7[4];
            r13 = r9.bottom;
            r15 = r7[7];
            r16 = r15.min;
            r16 = r17 - r16;
            r17 = r15.max;
            r15 = r15.min;
            r15 = r17 - r15;
            if (r15) { block = 364; continue; }
            r15 = r2;
          case 364:
            r15 = r16 / r15;
            r9 = r9.height;
            r9 = r15 * r9;
            r13 = r13 - r9;
            r9 = r13.toFixed;
            r13 = Reflect.apply(r9, r13, [r1]);
            r9 = H.globalValue("HermesInternal");
            r9 = r9.concat;
            r9 = Reflect.apply(r9, r11, [r14, r12, r13]);
            r9 = r10 + r9;
            r6[5] = r9;
            r0 = r3 + r2;
            r9 = r8.xs;
            r9 = r9.length;
            if (r0 < r9) { block = 263; continue; }
          case 440:
            r10 = r6[5];
            r9 = r8.xs;
            r13 = r8.xs;
            r13 = r13.length;
            r2 = r13 - r2;
            r13 = r9[r2];
            r9 = r13.toFixed;
            r14 = Reflect.apply(r9, r13, [r1]);
            r9 = r7[6];
            r7 = r9.toFixed;
            r13 = Reflect.apply(r7, r9, [r1]);
            r7 = H.globalValue("HermesInternal");
            r7 = r7.concat;
            r7 = Reflect.apply(r7, r11, [r14, r12, r13]);
            r7 = r10 + r7;
            r6[5] = r7;
            r8 = r8.xs;
            r10 = r8[0];
            r8 = r10.toFixed;
            r10 = Reflect.apply(r8, r10, [r1]);
            r8 = r9.toFixed;
            r19 = Reflect.apply(r8, r9, [r1]);
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r18 = "Z";
            r22 = r11;
            r21 = r10;
            r20 = r12;
            r5 = Reflect.apply(r8, r22, [r21, r20, r19, r18]);
            r5 = r7 + r5;
            r6[5] = r5;
          case 589:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F32981
  function make32981(env) {
    return H.capture(function fn32981(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r9 = arg2;
      r3 = env.p.p;
      r4 = r3[6];
      r5 = r4.jsx;
      r3 = r3[4];
      r4 = r3.Circle;
      r3 = {cx: null, cy: null, r: 2.5, fill: null};
      r6 = r2[3];
      r6 = r6[r9];
      r3.cx = r6;
      r8 = env.p;
      r6 = r8[8];
      r7 = arg1;
      r11 = r7.value;
      if (!(typeof r6 === "function")) {
        r14 = "Trying to call a non-function";
        r6 = H.invalid(r14);
      }
      r6 = r8[4];
      r7 = r6.bottom;
      r8 = r8[7];
      r10 = r8.min;
      r10 = r11 - r10;
      r11 = r8.max;
      r8 = r8.min;
      r8 = r11 - r8;
      if (!(r8)) {
        r8 = 1;
      }
      r8 = r10 / r8;
      r6 = r6.height;
      r6 = r8 * r6;
      r6 = r7 - r6;
      r3.cy = r6;
      r6 = r2[2];
      r3.fill = r6;
      r8 = r2[1];
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r7 = r2.concat;
      r6 = "-";
      r2 = "dot-";
      r2 = Reflect.apply(r7, r2, [r8, r6, r9]);
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F32982
  function make32982(env) {
    return H.capture(function fn32982(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r3 = env;
      r12 = arg1;
      r10 = arg2;
      r13 = env.p.p;
      r9 = r13[6];
      r6 = r9.jsxs;
      r4 = r13[2];
      r4 = r4.default;
      r5 = r4.Fragment;
      r11 = r9.jsx;
      r4 = r13[4];
      r8 = r4.Circle;
      r7 = {cx: null, cy: null, r: 4, fill: null, fillOpacity: 0.85};
      r14 = env.p;
      r15 = r14[6];
      r1 = void 0;
      r16 = Reflect.apply(r15, r1, [r10]);
      r7.cx = r16;
      r16 = r14[4];
      r17 = r12.value;
      r17 = Reflect.apply(r16, r1, [r17]);
      r7.cy = r17;
      r17 = r3[1];
      r7.fill = r17;
      r8 = Reflect.apply(r11, r1, [r8, r7]);
      r7 = [];
      r7[0] = r8;
      r2 = r14[7];
      r8 = null;
      if (r2) {
        r11 = r9.jsx;
        r9 = r4.Text;
        r4 = {x: null, y: null, fill: null, fontSize: 9, textAnchor: "middle", children: null};
        r15 = Reflect.apply(r15, r1, [r10]);
        r4.x = r15;
        r15 = r12.value;
        r15 = Reflect.apply(r16, r1, [r15]);
        r0 = 7;
        r0 = r15 - r0;
        r4.y = r0;
        r14 = r14[1];
        r14 = r14.textSecondary;
        r4.fill = r14;
        r14 = r13[0];
        r13 = r13[1];
        r13 = r13[10];
        r13 = Reflect.apply(r14, r1, [r13]);
        r13 = r13.formatCompact;
        r12 = r12.value;
        r12 = Reflect.apply(r13, r1, [r12]);
        r4.children = r12;
        r8 = Reflect.apply(r11, r1, [r9, r4]);
      }
      r4 = {children: null};
      r7[1] = r8;
      r4.children = r7;
      r9 = r3[0];
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r8 = r3.concat;
      r7 = "-";
      r3 = "dot-";
      r3 = Reflect.apply(r8, r3, [r9, r7, r10]);
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F32983
  function make32983(env) {
    return H.capture(function fn32983(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env.p;
      r2 = r4[4];
      r3 = r4[5];
      r6 = r4[6];
      r5 = env;
      r5 = r5[0];
      r6 = r6 * r5;
      r4 = r4[2];
      r0 = 0;
      if (!(r4 <= r0)) {
        r5 = arg2;
        r0 = 360;
        r0 = r0 * r5;
        r1 = r0 / r4;
        r5 = globalThis;
        r4 = H.globalValue("Math");
        r4 = r4.PI;
        r0 = -90;
        r0 = r0 + r1;
        r1 = r0 * r4;
        r0 = 180;
        r0 = r1 / r0;
        r4 = {x: null, y: null};
        r8 = H.globalValue("Math");
        r7 = r8.cos;
        r7 = Reflect.apply(r7, r8, [r0]);
        r7 = r6 * r7;
        r1 = r2 + r7;
        r4.x = r1;
        r7 = H.globalValue("Math");
        r5 = r7.sin;
        r5 = Reflect.apply(r5, r7, [r0]);
        r5 = r6 * r5;
        r0 = r3 + r5;
        r4.y = r0;
      } else {
        r5 = {x: null, y: null};
        r5.x = r2;
        r5.y = r3;
        r4 = r5;
      }
      r6 = r4.x;
      r5 = r6.toFixed;
      r0 = 2;
      r8 = Reflect.apply(r5, r6, [r0]);
      r5 = r4.y;
      r4 = r5.toFixed;
      r7 = Reflect.apply(r4, r5, [r0]);
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r6 = r4.concat;
      r5 = ",";
      r4 = "";
      r4 = Reflect.apply(r6, r4, [r8, r5, r7]);
      return r4;
    }, env);
  }

  // F32984
  function make32984(env) {
    return H.capture(function fn32984(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = arg2;
      r5 = env;
      r5 = r5[0];
      r5 = r5.points;
      r5 = r5[r6];
      r0 = 0;
      r10 = 0;
      if (r5) {
        r7 = globalThis;
        r9 = H.globalValue("Number");
        r8 = r9.isFinite;
        r7 = r5.value;
        r7 = Reflect.apply(r8, r9, [r7]);
        r10 = 0;
        if (r7) {
          r10 = r5.value;
        }
      }
      r5 = env.p;
      r3 = r5[4];
      r4 = r5[5];
      r8 = r5[6];
      r7 = env.p.p;
      r9 = r7[0];
      r7 = r7[1];
      r7 = r7[10];
      r2 = void 0;
      r7 = Reflect.apply(r9, r2, [r7]);
      r9 = r7.clamp;
      r7 = r5[3];
      r7 = r10 / r7;
      r1 = 1;
      r7 = Reflect.apply(r9, r2, [r7, r0, r1]);
      r7 = r8 * r7;
      r5 = r5[2];
      if (!(r5 <= r0)) {
        r0 = 360;
        r0 = r0 * r6;
        r1 = r0 / r5;
        r6 = globalThis;
        r5 = H.globalValue("Math");
        r5 = r5.PI;
        r0 = -90;
        r0 = r0 + r1;
        r1 = r0 * r5;
        r0 = 180;
        r0 = r1 / r0;
        r5 = {x: null, y: null};
        r9 = H.globalValue("Math");
        r8 = r9.cos;
        r8 = Reflect.apply(r8, r9, [r0]);
        r8 = r7 * r8;
        r1 = r3 + r8;
        r5.x = r1;
        r8 = H.globalValue("Math");
        r6 = r8.sin;
        r6 = Reflect.apply(r6, r8, [r0]);
        r6 = r7 * r6;
        r0 = r4 + r6;
        r5.y = r0;
      } else {
        r6 = {x: null, y: null};
        r6.x = r3;
        r6.y = r4;
        r5 = r6;
      }
      r7 = r5.x;
      r6 = r7.toFixed;
      r0 = 2;
      r9 = Reflect.apply(r6, r7, [r0]);
      r6 = r5.y;
      r5 = r6.toFixed;
      r8 = Reflect.apply(r5, r6, [r0]);
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r7 = r5.concat;
      r6 = ",";
      r5 = "";
      r5 = Reflect.apply(r7, r5, [r9, r6, r8]);
      return r5;
    }, env);
  }

  // F32985
  function make32985(env) {
    return H.capture(function fn32985(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = arg1;
      r5 = globalThis;
      r9 = H.globalValue("Number");
      r8 = r9.isFinite;
      r7 = r6.value;
      r7 = Reflect.apply(r8, r9, [r7]);
      r0 = 0;
      r11 = 0;
      if (r7) {
        r11 = r6.value;
      }
      r12 = arg2;
      r7 = env.p;
      r3 = r7[4];
      r4 = r7[5];
      r9 = r7[6];
      r6 = env.p.p;
      r10 = r6[0];
      r8 = r6[1];
      r8 = r8[10];
      r2 = void 0;
      r8 = Reflect.apply(r10, r2, [r8]);
      r10 = r8.clamp;
      r8 = r7[3];
      r8 = r11 / r8;
      r1 = 1;
      r8 = Reflect.apply(r10, r2, [r8, r0, r1]);
      r8 = r9 * r8;
      r7 = r7[2];
      if (!(r7 <= r0)) {
        r0 = 360;
        r0 = r0 * r12;
        r1 = r0 / r7;
        r7 = H.globalValue("Math");
        r7 = r7.PI;
        r0 = -90;
        r0 = r0 + r1;
        r1 = r0 * r7;
        r0 = 180;
        r0 = r1 / r0;
        r10 = {x: null, y: null};
        r9 = H.globalValue("Math");
        r7 = r9.cos;
        r7 = Reflect.apply(r7, r9, [r0]);
        r7 = r8 * r7;
        r1 = r3 + r7;
        r10.x = r1;
        r9 = H.globalValue("Math");
        r7 = r9.sin;
        r7 = Reflect.apply(r7, r9, [r0]);
        r7 = r8 * r7;
        r0 = r4 + r7;
        r10.y = r0;
      } else {
        r7 = {x: null, y: null};
        r7.x = r3;
        r7.y = r4;
        r10 = r7;
      }
      r9 = env;
      r7 = r6[6];
      r8 = r7.jsx;
      r6 = r6[4];
      r7 = r6.Circle;
      r6 = {cx: null, cy: null, r: 2.5, fill: null};
      r11 = r10.x;
      r6.cx = r11;
      r10 = r10.y;
      r6.cy = r10;
      r10 = r9[2];
      r6.fill = r10;
      r11 = r9[1];
      r5 = H.globalValue("HermesInternal");
      r10 = r5.concat;
      r9 = "-";
      r5 = "node-";
      r5 = Reflect.apply(r10, r5, [r11, r9, r12]);
      r5 = Reflect.apply(r8, r2, [r7, r6, r5]);
      return r5;
    }, env);
  }

  // F37057
  function make37057(env) {
    return H.capture(function fn37057(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = arg2;
      r5 = env.p.p;
      r3 = r5[8];
      r4 = env;
      r4 = r4[0];
      r4 = r4.values;
      r7 = r4[r2];
      if (!(typeof r3 === "function")) {
        r13 = "Trying to call a non-function";
        r3 = H.invalid(r13);
      }
      r3 = r5[4];
      r4 = r3.bottom;
      r5 = r5[7];
      r6 = r5.min;
      r6 = r7 - r6;
      r7 = r5.max;
      r5 = r5.min;
      r5 = r7 - r5;
      if (!(r5)) {
        r5 = 1;
      }
      r5 = r6 / r5;
      r3 = r3.height;
      r3 = r5 * r3;
      r5 = r4 - r3;
      r3 = env.p;
      r4 = r3[4];
      r9 = "L";
      r0 = 0;
      if (!(!(r2 === r0))) {
        r9 = "M";
      }
      r6 = arg1;
      r2 = r6.toFixed;
      r0 = 2;
      r12 = Reflect.apply(r2, r6, [r0]);
      r2 = r5.toFixed;
      r10 = Reflect.apply(r2, r5, [r0]);
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r6 = r2.concat;
      r11 = " ";
      r14 = "";
      r13 = r9;
      r2 = Reflect.apply(r6, r14, [r13, r12, r11, r10]);
      r2 = r4 + r2;
      r3[4] = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2017(void 0);
};
