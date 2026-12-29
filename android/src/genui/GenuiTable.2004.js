// Metro 2004 · GenuiTable
module.exports = function(H) {
  // F2005
  function make2005(env) {
    return H.capture(function module2004(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_parseCellNumber = make14102(scope);
      scope[14] = fn_parseCellNumber;
      const fn_cellText = make14103(scope);
      scope[15] = fn_cellText;
      const fn_columnIsNumeric = make14106(scope);
      scope[16] = fn_columnIsNumeric;
      const fn_sumColumn = make14107(scope);
      scope[17] = fn_sumColumn;
      const fn_formatTotalValue = make14108(void 0);
      scope[18] = fn_formatTotalValue;
      const fn_csvField = make14109(void 0);
      scope[19] = fn_csvField;
      const fn_buildCsv = make14110(scope);
      scope[20] = fn_buildCsv;
      const fn_markdownCell = make14111(void 0);
      scope[21] = fn_markdownCell;
      const fn_buildMarkdownTable = make14112(scope);
      scope[22] = fn_buildMarkdownTable;
      const fn_barValue = make14113(scope);
      scope[23] = fn_barValue;
      const fn_barScaleOf = make14114(scope);
      scope[24] = fn_barScaleOf;
      scope[25] = make14117(scope);
      scope[27] = make14118(scope);
      scope[28] = make14119(scope);
      scope[29] = make14120(scope);
      scope[30] = make14121(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiTable = make14122(scope);
      exports.barPercent = make14115(scope);
      exports.barScaleOf = fn_barScaleOf;
      exports.barValue = fn_barValue;
      exports.buildCsv = fn_buildCsv;
      exports.buildMarkdownTable = fn_buildMarkdownTable;
      exports.cellText = fn_cellText;
      exports.columnIsNumeric = fn_columnIsNumeric;
      exports.compareCellValues = make14104(scope);
      exports.csvField = fn_csvField;
      exports.formatTotalValue = fn_formatTotalValue;
      exports.markdownCell = fn_markdownCell;
      exports.nextSortDirection = make14105(void 0);
      exports.parseCellNumber = fn_parseCellNumber;
      exports.parseSparkSeries = make14116(scope);
      exports.sumColumn = fn_sumColumn;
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
      scope[7] = 13;
      scope[8] = 120;
      scope[9] = 64;
      scope[10] = 1600;
      scope[11] = 40;
      const value13 = new RegExp("[$¥€£₩₹￥]", "g");
      scope[12] = value13;
      const value14 = new RegExp("(万亿|千|万|亿|[kmbg])$", "i");
      scope[13] = value14;
      const value15 = new RegExp("[\\u1100-\\u115f\\u2e80-\\ua4cf\\uac00-\\ud7a3\\uf900-\\ufaff\\ufe30-\\ufe4f\\uff00-\\uff60\\uffe0-\\uffe6]", "u");
      scope[26] = value15;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {root: null, headerRow: null, headerCell: null, headerText: null, sortMark: null, row: null, cell: null, chevronCell: null, cellBody: null, cellBodyRight: null, numeric: null, textRight: null, muted: null, cellFill: null, pinnedCell: null, sortMarkLayer: null, semibold: null, totalRow: null, groupRow: null, groupText: null, emptyRow: null, detail: null, toolbar: null, exportButton: null, exportText: null, moreRows: null, badge: null, badgeText: null, barTrack: null, barFill: null, barValue: null, ringRow: null};
      const value17 = {borderRadius: 12, borderWidth: null, overflow: "hidden"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value17.borderWidth = get_hairlineWidth;
      value16.root = value17;
      const value18 = {flexDirection: "row"};
      value16.headerRow = value18;
      const value19 = {flexDirection: "row", alignItems: "center", columnGap: 2, paddingHorizontal: 10, paddingVertical: 7};
      value16.headerCell = value19;
      const value20 = {fontSize: 13, lineHeight: 18, fontWeight: "600", flexGrow: 1, flexShrink: 1};
      value16.headerText = value20;
      const value21 = {fontSize: 10, lineHeight: 14, fontWeight: "700"};
      value16.sortMark = value21;
      const value22 = {flexDirection: "row", borderTopWidth: null};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value22.borderTopWidth = get_hairlineWidth2;
      value16.row = value22;
      const value23 = {flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 8};
      value16.cell = value23;
      const value24 = {columnGap: 4};
      value16.chevronCell = value24;
      const value25 = {flexShrink: 1, flexGrow: 1, minWidth: 0};
      value16.cellBody = value25;
      const value26 = {alignItems: "flex-end"};
      value16.cellBodyRight = value26;
      const value27 = {fontVariant: null};
      const value28 = ["tabular-nums"];
      value27.fontVariant = value28;
      value16.numeric = value27;
      const value29 = {textAlign: "right"};
      value16.textRight = value29;
      const value30 = {fontSize: 12};
      value16.muted = value30;
      const value31 = {flex: 1};
      value16.cellFill = value31;
      const value32 = {position: "absolute", top: 0, bottom: 0, left: 0, zIndex: 2, borderRightWidth: null};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value32.borderRightWidth = get_hairlineWidth3;
      value16.pinnedCell = value32;
      const value33 = {position: "absolute", right: 2, top: 0, bottom: 0, justifyContent: "center"};
      value16.sortMarkLayer = value33;
      const value34 = {fontWeight: "600"};
      value16.semibold = value34;
      const value35 = {borderTopWidth: 1};
      value16.totalRow = value35;
      const value36 = {borderTopWidth: null, paddingHorizontal: 10, paddingTop: 10, paddingBottom: 4};
      const get_StyleSheet5 = imported3.StyleSheet;
      const get_hairlineWidth4 = get_StyleSheet5.hairlineWidth;
      value36.borderTopWidth = get_hairlineWidth4;
      value16.groupRow = value36;
      const value37 = {fontSize: 12, lineHeight: 17, fontWeight: "600", letterSpacing: 0.3};
      value16.groupText = value37;
      const value38 = {borderTopWidth: null, paddingHorizontal: 10, paddingVertical: 12};
      const get_StyleSheet6 = imported3.StyleSheet;
      const get_hairlineWidth5 = get_StyleSheet6.hairlineWidth;
      value38.borderTopWidth = get_hairlineWidth5;
      value16.emptyRow = value38;
      const value39 = {borderTopWidth: null, paddingHorizontal: 10, paddingVertical: 10, rowGap: 8};
      const get_StyleSheet7 = imported3.StyleSheet;
      const get_hairlineWidth6 = get_StyleSheet7.hairlineWidth;
      value39.borderTopWidth = get_hairlineWidth6;
      value16.detail = value39;
      const value40 = {flexDirection: "row", justifyContent: "flex-end", columnGap: 8, marginBottom: 6};
      value16.toolbar = value40;
      const value41 = {borderWidth: null, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5};
      const get_StyleSheet8 = imported3.StyleSheet;
      const get_hairlineWidth7 = get_StyleSheet8.hairlineWidth;
      value41.borderWidth = get_hairlineWidth7;
      value16.exportButton = value41;
      const value42 = {fontSize: 11, lineHeight: 15};
      value16.exportText = value42;
      const value43 = {borderTopWidth: null, paddingHorizontal: 10, paddingVertical: 10, alignItems: "center"};
      const get_StyleSheet9 = imported3.StyleSheet;
      const get_hairlineWidth8 = get_StyleSheet9.hairlineWidth;
      value43.borderTopWidth = get_hairlineWidth8;
      value16.moreRows = value43;
      const value44 = {borderWidth: null, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 1, maxWidth: "100%"};
      const get_StyleSheet10 = imported3.StyleSheet;
      const get_hairlineWidth9 = get_StyleSheet10.hairlineWidth;
      value44.borderWidth = get_hairlineWidth9;
      value16.badge = value44;
      const value45 = {fontSize: 11, lineHeight: 16};
      value16.badgeText = value45;
      const value46 = {alignSelf: "stretch", height: 6, borderRadius: 3, overflow: "hidden"};
      value16.barTrack = value46;
      const value47 = {height: 6, borderRadius: 3};
      value16.barFill = value47;
      const value48 = {fontSize: 11, lineHeight: 15, fontVariant: null};
      const value49 = ["tabular-nums"];
      value48.fontVariant = value49;
      value16.barValue = value48;
      const value50 = {flexDirection: "row", alignItems: "center", columnGap: 4};
      value16.ringRow = value50;
      const value51 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[31] = value51;
      return void 0;
    }, env);
  }

  // F14102 · parseCellNumber
  function make14102(env) {
    return H.capture(function parseCellNumber(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r14 = arg1;
      r11 = null;
      if (!(r14 === r11)) {
        r9 = void 0;
        if (!(r14 === r9)) {
          r13 = globalThis;
          r12 = H.globalValue("String");
          r15 = Reflect.apply(r12, r9, [r14]);
          r14 = r15.replace;
          r17 = "";
          r12 = new RegExp("[\\s\\u00a0\\u2009\\u202f]", "g");
          r14 = Reflect.apply(r14, r15, [r12, r17]);
          if (!(r14)) {
            return r11;
          }
          r12 = r14.length;
          r0 = 2;
          r10 = r12 > r0;
          r8 = false;
          r16 = r14;
          if (r10) {
            r15 = r14.startsWith;
            r12 = "(";
            r12 = Reflect.apply(r15, r14, [r12]);
            r8 = false;
            r16 = r14;
            if (r12) {
              r15 = r14.endsWith;
              r12 = ")";
              r12 = Reflect.apply(r15, r14, [r12]);
              r8 = false;
              r16 = r14;
              if (r12) {
                r12 = r14.slice;
                r1 = -1;
                r0 = 1;
                r16 = Reflect.apply(r12, r14, [r0, r1]);
                r8 = true;
              }
            }
          }
          r12 = env;
          r15 = r16.replace;
          r14 = r12[12];
          r16 = Reflect.apply(r15, r16, [r14, r17]);
          if (!(r16)) {
            return r11;
          }
          r15 = r16.replace;
          r14 = new RegExp("[，,]", "g");
          r16 = Reflect.apply(r15, r16, [r14, r17]);
          r15 = r16.endsWith;
          r14 = "%";
          r15 = Reflect.apply(r15, r16, [r14]);
          r7 = false;
          r14 = r16;
          if (r15) {
            r15 = r16.slice;
            r1 = -1;
            r0 = 0;
            r14 = Reflect.apply(r15, r16, [r0, r1]);
            r7 = true;
          }
          r15 = r12[13];
          r12 = r15.exec;
          r12 = Reflect.apply(r12, r15, [r14]);
          r0 = 1;
          r16 = r14;
          r14 = r16;
          if (r12) {
            r17 = r12[1];
            r15 = r17.toLowerCase;
            r17 = Reflect.apply(r15, r17, []);
            r1 = 1000000000000.0;
            r15 = "万亿";
            if (!(r17 === r15)) {
              r3 = 1000;
              r15 = "千";
              r2 = r3;
              if (!(r17 === r15)) {
                r15 = "k";
                r2 = r3;
                if (!(r17 === r15)) {
                  r3 = 10000;
                  r15 = "万";
                  if (!(r17 === r15)) {
                    r5 = 100000000;
                    r15 = "亿";
                    if (!(r17 === r15)) {
                      r4 = 1000000000;
                      r15 = "m";
                      if (!(!(r17 === r15))) {
                        r4 = 1000000;
                      }
                      r5 = r4;
                    }
                    r3 = r5;
                  }
                  r2 = r3;
                }
              }
              r1 = r2;
            }
            r15 = r16.slice;
            r12 = r12[1];
            r12 = r12.length;
            r12 = -r12;
            r2 = 0;
            r14 = Reflect.apply(r15, r16, [r2, r12]);
            r0 = r1;
          }
          r15 = new RegExp("^[+-]?(\\d+(\\.\\d*)?|\\.\\d+)([eE][+-]?\\d+)?$", "");
          r12 = r15.test;
          r12 = Reflect.apply(r12, r15, [r14]);
          if (!(r12)) {
            return r11;
          }
          r12 = H.globalValue("Number");
          r12 = Reflect.apply(r12, r9, [r14]);
          r14 = H.globalValue("Number");
          r13 = r14.isFinite;
          r13 = Reflect.apply(r13, r14, [r12]);
          if (!(r13)) {
            return r11;
          }
          r2 = r12 * r0;
          r1 = r2;
          if (r7) {
            r0 = 100;
            r1 = r2 / r0;
          }
          r0 = r1;
          if (r8) {
            r0 = -r1;
          }
          return r0;
        }
      }
      return r11;
    }, env);
  }

  // F14103 · cellText
  function make14103(env) {
    return H.capture(function cellText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = null;
      if (!(r4 === r1)) {
        r0 = void 0;
        if (!(r4 === r0)) {
          if (!(typeof r4 === "number")) {
            if (!(typeof r4 === "boolean")) {
              r2 = env;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[7];
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = r2.asString;
              r2 = Reflect.apply(r2, r0, [r4]);
              if (!(!(r2 == r1))) {
                r2 = "";
              }
              return r2;
            }
            r2 = "—";
            if (r4) {
              r2 = "✓";
            }
            return r2;
          }
          r3 = globalThis;
          r5 = H.globalValue("Number");
          r2 = r5.isFinite;
          r5 = Reflect.apply(r2, r5, [r4]);
          r2 = "";
          if (r5) {
            r3 = H.globalValue("String");
            r2 = Reflect.apply(r3, r0, [r4]);
          }
          return r2;
        }
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F14104 · compareCellValues
  function make14104(env) {
    return H.capture(function compareCellValues(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r7 = arg2;
            r9 = env;
            r9 = r9[14];
            r4 = void 0;
            r5 = Reflect.apply(r9, r4, [r8]);
            r4 = Reflect.apply(r9, r4, [r7]);
            r3 = null;
            r6 = r5 !== r3;
            if (!r6) { block = 38; continue; }
            if (!(r4 === r3)) { block = 88; continue; }
          case 38:
            if (r6) { block = 80; continue; }
            if (!(r4 === r3)) { block = 75; continue; }
            r3 = r8 < r7;
            r0 = -1;
            if (r3) { block = 73; continue; }
            r3 = r8 > r7;
            r1 = 0;
            if (!r3) { block = 70; continue; }
            r1 = 1;
          case 70:
            r0 = r1;
          case 73:
            return r0;
          case 75:
            r0 = 1;
            return r0;
          case 80:
            r0 = -1;
            return r0;
          case 88:
            r0 = 0;
            if (r5 === r4) { block = 110; continue; }
            r1 = 1;
            if (!(r5 < r4)) { block = 107; continue; }
            r1 = -1;
          case 107:
            r0 = r1;
          case 110:
            return r0;
        }
      }
    }, env);
  }

  // F14105 · nextSortDirection
  function make14105(env) {
    return H.capture(function nextSortDirection(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = null;
      if (!(r2 === r0)) {
        r1 = "asc";
        r0 = null;
        if (!(!(r2 === r1))) {
          r0 = "desc";
        }
        return r0;
      }
      r0 = "asc";
      return r0;
    }, env);
  }

  // F14106 · columnIsNumeric
  function make14106(env) {
    return H.capture(function columnIsNumeric(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r7 = arg2;
              r6 = void 0;
              r8 = void 0;
              r1 = 0;
              r0 = 0;
              r5 = arg1;
              r3 = H.begin(r5);
              r4 = 1;
              r2 = null;
            case 25:
              handler = -1;
              r10 = r5;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r11 = r3;
              if (r11 === r6) { block = 111; continue; }
              handler = 104;
              r11 = r9[15];
              r10 = r10[r7];
              r11 = Reflect.apply(r11, r6, [r10]);
              r10 = r11.trim;
              r10 = Reflect.apply(r10, r11, []);
              r8 = r10;
              if (r10) { block = 69; continue; }
              block = 25; continue;
            case 69:
              handler = 104;
              r11 = r9[14];
              r10 = r8;
              r10 = Reflect.apply(r11, r6, [r10]);
              if (r10 === r2) { block = 94; continue; }
              r10 = r0;
              r0 = r10 + r4;
              block = 25; continue;
            case 94:
              handler = -1;
              r2 = r3;
              H.close(r2, false);
              r2 = false;
              return r2;
            case 104:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 111:
              handler = -1;
              r0 = r0 > r1;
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

  // F14107 · sumColumn
  function make14107(env) {
    return H.capture(function sumColumn(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r8 = arg2;
              r7 = void 0;
              r9 = void 0;
              r3 = 0;
              r1 = 0;
              r2 = 0;
              r6 = arg1;
              r5 = H.begin(r6);
              r4 = 1;
              r0 = null;
            case 27:
              handler = -1;
              r11 = r6;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r12 = r5;
              if (r12 === r7) { block = 98; continue; }
              handler = 91;
              r12 = r10[14];
              r13 = r10[15];
              r11 = r11[r8];
              r11 = Reflect.apply(r13, r7, [r11]);
              r11 = Reflect.apply(r12, r7, [r11]);
              r9 = r11;
              if (r11 === r0) { block = 89; continue; }
              r12 = r1;
              r11 = r9;
              r1 = r12 + r11;
              r11 = r2;
              r2 = r11 + r4;
              block = 27; continue;
            case 89:
              handler = 91;
              block = 27; continue;
            case 91:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 98:
              handler = -1;
              r0 = null;
              if (!(r3 < r2)) { block = 107; continue; }
              r0 = r1;
            case 107:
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

  // F14108 · formatTotalValue
  function make14108(env) {
    return H.capture(function formatTotalValue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r8 = arg2;
      r7 = r8.map;
      r4 = void 0;
      r6 = make24787(r4);
      r8 = Reflect.apply(r7, r8, [r6]);
      r7 = r8.filter;
      r6 = make24788(r4);
      r6 = Reflect.apply(r7, r8, [r6]);
      r7 = r6.length;
      r2 = 0;
      if (!(r7 === r2)) {
        r8 = r6.every;
        r7 = make24789(r4);
        r11 = Reflect.apply(r8, r6, [r7]);
        r8 = new RegExp("^[$¥€£₩₹￥]", "");
        r7 = r8.exec;
        r6 = r6[0];
        r6 = Reflect.apply(r7, r8, [r6]);
        r3 = null;
        r5 = r6 == r3;
        r10 = void 0;
        if (!(r5)) {
          r10 = r6[0];
        }
        if (!(!(r10 == r3))) {
          r10 = "";
        }
        r6 = arg1;
        r9 = r6;
        if (r11) {
          r0 = 100;
          r9 = r6 * r0;
        }
        r6 = globalThis;
        r8 = H.globalValue("Math");
        r7 = r8.round;
        r0 = 100;
        r1 = r9 * r0;
        r7 = Reflect.apply(r7, r8, [r1]);
        r0 = r7 / r0;
        r8 = H.globalValue("String");
        r9 = H.globalValue("Math");
        r7 = r9.abs;
        r7 = Reflect.apply(r7, r9, [r0]);
        r8 = Reflect.apply(r8, r4, [r7]);
        r7 = r8.split;
        r15 = ".";
        r9 = Reflect.apply(r7, r8, [r15]);
        r8 = r9;
        r7 = H.begin(r8);
        r9 = r8;
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r12 = r7;
        r3 = r12 === r4;
        r12 = void 0;
        if (!(r3)) {
          r12 = r9;
        }
        r14 = void 0;
        if (!(r3)) {
          step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
          r9 = r7;
          r5 = r9 === r4;
          r14 = void 0;
          r3 = r5;
          if (!(r5)) {
            r14 = r8;
            r3 = r5;
          }
        }
        if (!(r3)) {
          H.close(r7, false);
        }
        r9 = r12.replace;
        r8 = ",";
        r7 = new RegExp("\\B(?=(\\d{3})+(?!\\d))", "g");
        r13 = Reflect.apply(r9, r12, [r7, r8]);
        r9 = "";
        r12 = r9;
        if (!(!(r0 < r2))) {
          r12 = "-";
        }
        r8 = r9;
        if (r14) {
          r7 = H.globalValue("HermesInternal");
          r7 = r7.concat;
          r8 = Reflect.apply(r7, r15, [r14]);
        }
        r7 = H.globalValue("HermesInternal");
        r7 = r7.concat;
        r8 = Reflect.apply(r7, r9, [r12, r13, r8]);
        r7 = r9;
        if (r11) {
          r7 = "%";
        }
        r6 = H.globalValue("HermesInternal");
        r6 = r6.concat;
        r6 = Reflect.apply(r6, r9, [r10, r8, r7]);
        return r6;
      }
      r6 = "";
      return r6;
    }, env);
  }

  // F14109 · csvField
  function make14109(env) {
    return H.capture(function csvField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = r2.includes;
      r0 = ",";
      r1 = Reflect.apply(r1, r2, [r0]);
      if (!(r1)) {
        r3 = r2.includes;
        r0 = "\"";
        r1 = Reflect.apply(r3, r2, [r0]);
      }
      if (!(r1)) {
        r3 = r2.includes;
        r0 = "\n";
        r1 = Reflect.apply(r3, r2, [r0]);
      }
      if (!(r1)) {
        r3 = r2.includes;
        r0 = "\r";
        r1 = Reflect.apply(r3, r2, [r0]);
      }
      r0 = r2;
      if (r1) {
        r1 = r2.split;
        r3 = "\"";
        r4 = Reflect.apply(r1, r2, [r3]);
        r2 = r4.join;
        r1 = "\"\"";
        r2 = Reflect.apply(r2, r4, [r1]);
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r1 = r1.concat;
        r0 = Reflect.apply(r1, r3, [r2, r3]);
      }
      return r0;
    }, env);
  }

  // F14110 · buildCsv
  function make14110(env) {
    return H.capture(function buildCsv(arg1, arg2) {
      const value = [];
      value[0] = arg1;
      H.append(value, arg2, 1);
      const get_map = value.map;
      const value2 = make24790(env);
      const value3 = Reflect.apply(get_map, value, [value2]);
      const get_join = value3.join;
      return Reflect.apply(get_join, value3, ["\r\n"]);
    }, env);
  }

  // F14111 · markdownCell
  function make14111(env) {
    return H.capture(function markdownCell(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("\\|", "g");
      const value2 = Reflect.apply(get_replace, arg1, [value, "\\|"]);
      const get_replace2 = value2.replace;
      const value3 = new RegExp("\\r?\\n", "g");
      return Reflect.apply(get_replace2, value2, [value3, "<br>"]);
    }, env);
  }

  // F14112 · buildMarkdownTable
  function make14112(env) {
    return H.capture(function buildMarkdownTable(arg1, arg2) {
      const get_map = arg1.map;
      const value = env[21];
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const get_join = value2.join;
      const value3 = Reflect.apply(get_join, value2, [" | "]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value4 = Reflect.apply(get_concat, "| ", [value3, " |"]);
      const value5 = [];
      value5[0] = value4;
      const get_map2 = arg1.map;
      const value6 = make24792(void 0);
      const value7 = Reflect.apply(get_map2, arg1, [value6]);
      const get_join2 = value7.join;
      const value8 = Reflect.apply(get_join2, value7, [" | "]);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value9 = Reflect.apply(get_concat2, "| ", [value8, " |"]);
      value5[1] = value9;
      const get_map3 = arg2.map;
      const fn_line = make24791(env);
      const value10 = Reflect.apply(get_map3, arg2, [fn_line]);
      H.append(value5, value10, 2);
      const get_join3 = value5.join;
      return Reflect.apply(get_join3, value5, ["\n"]);
    }, env);
  }

  // F14113 · barValue
  function make14113(env) {
    return H.capture(function barValue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r4 = env;
      r4 = r4[14];
      r3 = void 0;
      r2 = Reflect.apply(r4, r3, [r5]);
      r3 = null;
      if (!(r2 === r3)) {
        r4 = r5.trim;
        r6 = Reflect.apply(r4, r5, []);
        r5 = r6.endsWith;
        r4 = "%";
        r4 = Reflect.apply(r5, r6, [r4]);
        r1 = r2;
        if (r4) {
          r0 = 100;
          r1 = r2 * r0;
        }
        return r1;
      }
      return r3;
    }, env);
  }

  // F14114 · barScaleOf
  function make14114(env) {
    return H.capture(function barScaleOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r4 = void 0;
              r5 = void 0;
              r1 = 0;
              r3 = arg1;
              r2 = H.begin(r3);
              r0 = null;
            case 17:
              handler = -1;
              r7 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 69; continue; }
              handler = 62;
              r7 = r6[23];
              r7 = Reflect.apply(r7, r4, [r8]);
              r5 = r7;
              if (r7 === r0) { block = 60; continue; }
              r8 = r5;
              r7 = r1;
              if (!(r8 > r7)) { block = 60; continue; }
              r1 = r5;
            case 60:
              handler = 62;
              block = 17; continue;
            case 62:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 69:
              handler = -1;
              r2 = r1;
              r0 = 100;
              if (!(r2 > r0)) { block = 82; continue; }
              r0 = r1;
            case 82:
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

  // F14115 · barPercent
  function make14115(env) {
    return H.capture(function barPercent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg1;
      r5 = env;
      r5 = r5[14];
      r3 = void 0;
      r4 = Reflect.apply(r5, r3, [r6]);
      r3 = null;
      r1 = null;
      if (!(r4 === r1)) {
        r5 = r6.trim;
        r7 = Reflect.apply(r5, r6, []);
        r6 = r7.endsWith;
        r5 = "%";
        r5 = Reflect.apply(r6, r7, [r5]);
        r2 = r4;
        if (r5) {
          r0 = 100;
          r2 = r4 * r0;
        }
        r1 = r2;
      }
      if (!(r1 === r3)) {
        r5 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r8 = H.globalValue("Math");
        r5 = r8.min;
        r0 = 100;
        r5 = Reflect.apply(r5, r8, [r0, r1]);
        r0 = 0;
        r5 = Reflect.apply(r6, r7, [r0, r5]);
        return r5;
      }
      return r3;
    }, env);
  }

  // F14116 · parseSparkSeries
  function make14116(env) {
    return H.capture(function parseSparkSeries(arg1) {
      const get_split = arg1.split;
      const value = new RegExp("[,\\s，]+", "");
      const value2 = Reflect.apply(get_split, arg1, [value]);
      const get_map = value2.map;
      const value3 = make24793(env);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      const get_filter = value4.filter;
      const value5 = make24794(void 0);
      return Reflect.apply(get_filter, value4, [value5]);
    }, env);
  }

  // F14117 · parseDetailNodes
  function make14117(env) {
    return H.capture(function parseDetailNodes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r3 = void 0;
              r1 = void 0;
              r0 = null;
              if (r4 === r0) { block = 170; continue; }
              if (r4 === r3) { block = 170; continue; }
              r0 = globalThis;
              r5 = H.globalValue("Array");
              r2 = r5.isArray;
              r2 = Reflect.apply(r2, r5, [r4]);
              r6 = r4;
              if (r2) { block = 58; continue; }
              r2 = [];
              r2[0] = r4;
              r6 = r2;
            case 58:
              handler = -1;
              r4 = r6.length;
              r2 = 0;
              if (r4 === r2) { block = 164; continue; }
              handler = 156;
              r2 = env;
              r4 = r2[0];
              r2 = r2[1];
              r2 = r2[7];
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2.parseGenuiSpec;
              r5 = H.globalValue("JSON");
              r4 = r5.stringify;
              r0 = {items: null};
              r0.items = r6;
              r0 = Reflect.apply(r4, r5, [r0]);
              r0 = Reflect.apply(r2, r3, [r0]);
              r1 = r0;
              r0 = r0.ok;
              if (r0) { block = 143; continue; }
              r0 = [];
              block = 154; continue;
            case 143:
              handler = 156;
              r1 = r1.spec;
              r0 = r1.items;
            case 154:
              handler = -1;
              return r0;
            case 156:
              handler = -1;
              r0 = caught;
              r0 = [];
              return r0;
            case 164:
              handler = -1;
              r0 = [];
              return r0;
            case 170:
              handler = -1;
              r0 = [];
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

  // F14118 · displayWidth
  function make14118(env) {
    return H.capture(function displayWidth(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r0 = 0;
              r5 = arg1;
              r2 = H.begin(r5);
              r4 = 2;
              r3 = 1;
              r1 = void 0;
            case 19:
              handler = -1;
              r7 = r5;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r7 = r2;
              if (r7 === r1) { block = 72; continue; }
              handler = 65;
              r8 = r0;
              r9 = r6[26];
              r7 = r9.test;
              r9 = Reflect.apply(r7, r9, [r10]);
              r7 = r3;
              if (!r9) { block = 59; continue; }
              r7 = r4;
            case 59:
              handler = 65;
              r0 = r8 + r7;
              block = 19; continue;
            case 65:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 72:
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

  // F14119 · columnWidths
  function make14119(env) {
    return H.capture(function columnWidths(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = H.scope(env);
            r9 = arg1;
            r10[0] = r9;
            r14 = arg2;
            r10[1] = r14;
            r13 = globalThis;
            r15 = H.globalValue("Array");
            r12 = r15.from;
            r11 = {length: null};
            r9 = r9.columns;
            r11.length = r9;
            r9 = make24808(r10);
            r9 = Reflect.apply(r12, r15, [r11, r9]);
            r12 = r9.reduce;
            r4 = 0;
            r7 = void 0;
            r11 = make24809(r7);
            r12 = Reflect.apply(r12, r9, [r11, r4]);
            r10[2] = r12;
            if (r14 <= r4) { block = 282; continue; }
            if (r12 <= r4) { block = 282; continue; }
            if (r12 <= r14) { block = 265; continue; }
            r11 = r9.slice;
            r11 = Reflect.apply(r11, r9, []);
            r12 = r12 - r14;
            r1 = 1;
            r5 = 3;
            r2 = 0;
            if (!(r12 > r4)) { block = 263; continue; }
          case 131:
            r15 = r11.map;
            r14 = make24811(r10);
            r18 = Reflect.apply(r15, r11, [r14]);
            r15 = r18.reduce;
            r14 = make24812(r7);
            r17 = Reflect.apply(r15, r18, [r14, r4]);
            r3 = r2;
            r15 = r12;
            if (r17 <= r4) { block = 263; continue; }
            r16 = H.globalValue("Math");
            r14 = r16.min;
            r14 = Reflect.apply(r14, r16, [r15, r17]);
            r16 = r11.length;
            r8 = r4 < r16;
            r0 = 0;
            if (!r8) { block = 241; continue; }
          case 204:
            r19 = r11[r0];
            r16 = r18[r0];
            r16 = r16 / r17;
            r16 = r14 * r16;
            r16 = r19 - r16;
            r11[r0] = r16;
            r0 = r0 + r1;
            r16 = r11.length;
            if (r0 < r16) { block = 204; continue; }
          case 241:
            r14 = r15 - r14;
            r3 = r3 + r1;
            if (!(r3 < r5)) { block = 263; continue; }
            r2 = r3;
            r12 = r14;
            if (r12 > r4) { block = 131; continue; }
          case 263:
            return r11;
          case 265:
            r11 = r9.map;
            r10 = make24810(r10);
            r10 = Reflect.apply(r11, r9, [r10]);
            return r10;
          case 282:
            return r9;
        }
      }
    }, env);
  }

  // F14120 · MiniRing
  function make14120(env) {
    return H.capture(function MiniRing(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r8 = r6[0];
            r7 = r6[1];
            r7 = r7[9];
            r4 = void 0;
            r7 = Reflect.apply(r8, r4, [r7]);
            r7 = r7.c;
            r2 = 8;
            r7 = Reflect.apply(r7, r4, [r2]);
            r14 = r5.percent;
            r11 = r5.color;
            r10 = r5.track;
            r5 = globalThis;
            r8 = H.globalValue("Math");
            r8 = r8.PI;
            r3 = 2;
            r1 = r3 * r8;
            r12 = H.globalValue("Math");
            r9 = r12.max;
            r13 = H.globalValue("Math");
            r8 = r13.min;
            r0 = 100;
            r8 = Reflect.apply(r8, r13, [r0, r14]);
            r2 = 0;
            r8 = Reflect.apply(r9, r12, [r2, r8]);
            r0 = r8 / r0;
            r8 = r7[0];
            if (!(r8 === r10)) { block = 133; continue; }
            r9 = r7[1];
            block = 186; continue;
          case 133:
            r8 = r6[6];
            r13 = r8.jsx;
            r8 = r6[4];
            r12 = r8.Circle;
            r8 = {cx: 10, cy: 10, r: 7, stroke: null, strokeWidth: 3, fill: "none"};
            r8.stroke = r10;
            r8 = Reflect.apply(r13, r4, [r12, r8]);
            r7[r2] = r10;
            r2 = 1;
            r7[r2] = r8;
            r9 = r8;
          case 186:
            r2 = 7;
            r1 = r1 * r2;
            r0 = r0 * r1;
            r5 = H.globalValue("HermesInternal");
            r10 = r5.concat;
            r8 = " ";
            r5 = "";
            r1 = r1 - r0;
            r10 = Reflect.apply(r10, r5, [r0, r8, r1]);
            r5 = r7[2];
            if (!(r5 === r11)) { block = 249; continue; }
            r5 = r7[3];
            if (!(r5 === r10)) { block = 249; continue; }
            r8 = r7[4];
            block = 313; continue;
          case 249:
            r5 = r6[6];
            r13 = r5.jsx;
            r5 = r6[4];
            r12 = r5.Circle;
            r5 = {cx: 10, cy: 10, r: 7, stroke: null, strokeWidth: 3, fill: "none", strokeLinecap: "round", strokeDasharray: null, transform: "rotate(-90 10 10)"};
            r5.stroke = r11;
            r5.strokeDasharray = r10;
            r5 = Reflect.apply(r13, r4, [r12, r5]);
            r7[r3] = r11;
            r3 = 3;
            r7[r3] = r10;
            r3 = 4;
            r7[r3] = r5;
            r8 = r5;
          case 313:
            r5 = r7[5];
            if (!(r5 === r9)) { block = 335; continue; }
            r5 = r7[6];
            if (!(r5 === r8)) { block = 335; continue; }
            r5 = r7[7];
            block = 406; continue;
          case 335:
            r10 = r6[6];
            r11 = r10.jsxs;
            r6 = r6[4];
            r10 = r6.default;
            r6 = {width: 20, height: 20, viewBox: "0 0 20 20", children: null};
            r12 = [];
            r12[0] = r9;
            r12[1] = r8;
            r6.children = r12;
            r6 = Reflect.apply(r11, r4, [r10, r6]);
            r3 = 5;
            r7[r3] = r9;
            r3 = 6;
            r7[r3] = r8;
            r7[r2] = r6;
            r5 = r6;
          case 406:
            return r5;
        }
      }
    }, env);
  }

  // F14121 · RowDetail
  function make14121(env) {
    return H.capture(function RowDetail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r6 = r3[0];
            r5 = r3[1];
            r4 = r5[9];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 9;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = arg1;
            r8 = r7.detail;
            r5 = r5[10];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useRenderNode;
            r6 = Reflect.apply(r5, r1, []);
            r2[0] = r6;
            r5 = r4[0];
            if (!(r5 === r8)) { block = 83; continue; }
            r7 = r4[1];
            block = 108; continue;
          case 83:
            r5 = r3[25];
            r5 = Reflect.apply(r5, r1, [r8]);
            r0 = 0;
            r4[r0] = r8;
            r0 = 1;
            r4[r0] = r5;
            r7 = r5;
          case 108:
            r5 = r7.length;
            r0 = 0;
            if (r5 === r0) { block = 277; continue; }
            r5 = r4[2];
            if (!(r5 === r7)) { block = 144; continue; }
            r5 = r4[3];
            if (!(r5 === r6)) { block = 144; continue; }
            r5 = r4[4];
            block = 214; continue;
          case 144:
            r8 = r4[5];
            if (!(r8 === r6)) { block = 158; continue; }
            r8 = r4[6];
            block = 180; continue;
          case 158:
            r2 = make24813(r2);
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r2;
            r8 = r2;
          case 180:
            r2 = r7.map;
            r2 = Reflect.apply(r2, r7, [r8]);
            r0 = 2;
            r4[r0] = r7;
            r0 = 3;
            r4[r0] = r6;
            r0 = 4;
            r4[r0] = r2;
            r5 = r2;
          case 214:
            r2 = r4[7];
            if (!(r2 === r5)) { block = 228; continue; }
            r2 = r4[8];
            block = 275; continue;
          case 228:
            r3 = r3[6];
            r7 = r3.jsx;
            r6 = r3.Fragment;
            r3 = {children: null};
            r3.children = r5;
            r3 = Reflect.apply(r7, r1, [r6, r3]);
            r0 = 7;
            r4[r0] = r5;
            r0 = 8;
            r4[r0] = r3;
            r2 = r3;
          case 275:
            return r2;
          case 277:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F14122 · GenuiTable
  function make14122(env) {
    return H.capture(function GenuiTable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r21 = H.scope(env);
            r7 = arg1;
            r9 = r7.node;
            r21[0] = r9;
            r1 = void 0;
            r21[1] = r1;
            r21[2] = r1;
            r21[3] = r1;
            r21[4] = r1;
            r21[5] = r1;
            r21[6] = r1;
            r21[7] = r1;
            r21[8] = r1;
            r21[9] = r1;
            r21[10] = r1;
            r21[11] = r1;
            r21[12] = r1;
            r21[13] = r1;
            r21[14] = r1;
            r21[15] = r1;
            r21[16] = r1;
            r21[17] = r1;
            r21[18] = r1;
            r21[19] = r1;
            r21[20] = r1;
            r21[21] = r1;
            r21[22] = r1;
            r21[23] = r1;
            r21[24] = r1;
            r21[25] = r1;
            r21[26] = r1;
            r21[27] = r1;
            r21[28] = r1;
            r21[29] = r1;
            r21[30] = r1;
            r21[31] = r1;
            r21[32] = r1;
            r21[33] = r1;
            r21[34] = r1;
            r21[35] = r1;
            r21[36] = r1;
            r21[37] = r1;
            r21[38] = r1;
            r21[39] = r1;
            r21[40] = r1;
            r21[41] = r1;
            r21[42] = r1;
            r21[43] = r1;
            r14 = r19[0];
            r13 = r19[1];
            r7 = r13[11];
            r7 = Reflect.apply(r14, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r27 = r7.colors;
            r21[1] = r27;
            r7 = r13[12];
            r7 = Reflect.apply(r14, r1, [r7]);
            r7 = r7.useT;
            r24 = Reflect.apply(r7, r1, []);
            r21[2] = r24;
            r7 = r13[13];
            r7 = Reflect.apply(r14, r1, [r7]);
            r7 = r7.useGenuiFields;
            r7 = Reflect.apply(r7, r1, []);
            r21[3] = r7;
            r8 = r13[14];
            r8 = Reflect.apply(r14, r1, [r8]);
            r8 = r8.useGenuiComputedValues;
            r15 = Reflect.apply(r8, r1, []);
            r21[4] = r15;
            r8 = r13[14];
            r8 = Reflect.apply(r14, r1, [r8]);
            r8 = r8.useGenuiComputedFormats;
            r10 = Reflect.apply(r8, r1, []);
            r21[5] = r10;
            r8 = r19[2];
            r12 = r8.useMemo;
            r11 = [];
            r11[0] = r9;
            r11[1] = r15;
            r11[2] = r10;
            r10 = make24814(r21);
            r34 = Reflect.apply(r12, r1, [r10, r11]);
            r21[6] = r34;
            r10 = r13[7];
            r10 = Reflect.apply(r14, r1, [r10]);
            r11 = r10.asBool;
            r10 = r9.props;
            r10 = r10.wrap;
            r10 = Reflect.apply(r11, r1, [r10]);
            r5 = true;
            r2 = r10 === r5;
            r21[7] = r2;
            r10 = r13[7];
            r10 = Reflect.apply(r14, r1, [r10]);
            r11 = r10.asBool;
            r10 = r9.props;
            r10 = r10.total;
            r10 = Reflect.apply(r11, r1, [r10]);
            r2 = r10 === r5;
            r21[8] = r2;
            r10 = r13[7];
            r10 = Reflect.apply(r14, r1, [r10]);
            r11 = r10.asBool;
            r10 = r9.props;
            r10 = r10.export;
            r10 = Reflect.apply(r11, r1, [r10]);
            r11 = r13[15];
            r11 = Reflect.apply(r14, r1, [r11]);
            r11 = r11.useSettledMeasured;
            r0 = 0;
            r11 = Reflect.apply(r11, r1, [r0]);
            r21[9] = r11;
            r15 = r11.value;
            r21[10] = r15;
            r16 = r8.useCallback;
            r12 = [];
            r12[0] = r11;
            r11 = make24815(r21);
            r11 = Reflect.apply(r16, r1, [r11, r12]);
            r17 = r8.useMemo;
            r16 = [];
            r16[0] = r34;
            r16[1] = r15;
            r12 = make24816(r21);
            r44 = Reflect.apply(r17, r1, [r12, r16]);
            r21[11] = r44;
            r17 = r8.useMemo;
            r16 = [];
            r16[0] = r34;
            r12 = make24817(r21);
            r12 = Reflect.apply(r17, r1, [r12, r16]);
            r4 = r15 > r0;
            if (!r4) { block = 594; continue; }
            r4 = r12 > r15;
          case 594:
            r21[12] = r4;
            r12 = make24818(r21);
            r21[13] = r12;
            r15 = r44.reduce;
            r12 = make24819(r1);
            r31 = Reflect.apply(r15, r44, [r12, r0]);
            r21[14] = r31;
            r15 = r8.useRef;
            r16 = r19[3];
            r12 = r16.Animated;
            r12 = r12.Value;
            r17 = void 0;
            r50 = r17;
            r49 = 0;
            r12 = Reflect.construct(r12, [r49]);
            r12 = H.isObject(r12) ? r12 : r17;
            r12 = Reflect.apply(r15, r1, [r12]);
            r43 = r12.current;
            r21[15] = r43;
            r17 = r8.useMemo;
            r15 = [];
            r15[0] = r34;
            r12 = make24820(r21);
            r12 = Reflect.apply(r17, r1, [r12, r15]);
            r21[16] = r12;
            r17 = r8.useMemo;
            r15 = [];
            r15[0] = r34;
            r12 = make24821(r21);
            r12 = Reflect.apply(r17, r1, [r12, r15]);
            r21[17] = r12;
            r12 = r13[7];
            r12 = Reflect.apply(r14, r1, [r12]);
            r15 = r12.asString;
            r12 = r9.props;
            r12 = r12.filter;
            r17 = Reflect.apply(r15, r1, [r12]);
            r4 = null;
            r3 = r17 == r4;
            r12 = void 0;
            if (r3) { block = 785; continue; }
            r15 = r17.trim;
            r12 = Reflect.apply(r15, r17, []);
          case 785:
            r13 = r13[7];
            r13 = Reflect.apply(r14, r1, [r13]);
            r13 = r13.asString;
            r9 = r9.props;
            r9 = r9.sortField;
            r14 = Reflect.apply(r13, r1, [r9]);
            r3 = r14 == r4;
            r13 = void 0;
            if (r3) { block = 835; continue; }
            r9 = r14.trim;
            r13 = Reflect.apply(r9, r14, []);
          case 835:
            r21[18] = r13;
            r18 = "";
            r14 = r18;
            if (!r12) { block = 927; continue; }
            r9 = r7.get;
            r15 = Reflect.apply(r9, r7, [r12]);
            if (typeof r15 === "string") { block = 915; continue; }
            r9 = r18;
            if (!(typeof r15 === "number")) { block = 924; continue; }
            r12 = globalThis;
            r20 = H.globalValue("Number");
            r17 = r20.isFinite;
            r17 = Reflect.apply(r17, r20, [r15]);
            r9 = r18;
            if (!r17) { block = 924; continue; }
            r12 = H.globalValue("String");
            r9 = Reflect.apply(r12, r1, [r15]);
            block = 924; continue;
          case 915:
            r12 = r15.trim;
            r9 = Reflect.apply(r12, r15, []);
          case 924:
            r14 = r9;
          case 927:
            r21[19] = r14;
            r12 = r8.useMemo;
            r9 = [];
            r9[0] = r13;
            r13 = r34.header;
            r9[1] = r13;
            r9[2] = r7;
            r7 = make24822(r21);
            r7 = Reflect.apply(r12, r1, [r7, r9]);
            r21[20] = r7;
            r9 = r8.useState;
            r9 = Reflect.apply(r9, r1, [r1]);
            r15 = r9;
            r12 = H.begin(r15);
            r9 = r15;
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r9 = r12;
            r3 = r9 === r1;
            r9 = void 0;
            if (r3) { block = 1011; continue; }
            r9 = r13;
          case 1011:
            r13 = void 0;
            if (r3) { block = 1041; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r17 = r12;
            r6 = r17 === r1;
            r13 = void 0;
            r3 = r6;
            if (r6) { block = 1041; continue; }
            r13 = r15;
            r3 = r6;
          case 1041:
            r21[21] = r13;
            if (r3) { block = 1051; continue; }
            H.close(r12, false);
          case 1051:
            if (!(r9 === r1)) { block = 1058; continue; }
            r9 = r7;
          case 1058:
            r21[22] = r9;
            r13 = r8.useMemo;
            r15 = r34.rows;
            r12 = [];
            r12[0] = r15;
            r15 = r34.numbers;
            r12[1] = r15;
            r12[2] = r14;
            r12[3] = r9;
            r9 = make24823(r21);
            r22 = Reflect.apply(r13, r1, [r9, r12]);
            r21[23] = r22;
            r13 = r8.useMemo;
            r12 = [];
            r12[0] = r2;
            r12[1] = r34;
            r12[2] = r22;
            r12[3] = r24;
            r9 = make24824(r21);
            r39 = Reflect.apply(r13, r1, [r9, r12]);
            r21[24] = r39;
            r13 = r8.useMemo;
            r12 = [];
            r12[0] = r22;
            r9 = make24825(r21);
            r9 = Reflect.apply(r13, r1, [r9, r12]);
            r21[25] = r9;
            r9 = r8.useState;
            r2 = false;
            r12 = Reflect.apply(r9, r1, [r2]);
            r13 = r12;
            r9 = H.begin(r13);
            r12 = r13;
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r14 = r9;
            r2 = r14 === r1;
            r23 = void 0;
            if (r2) { block = 1222; continue; }
            r23 = r12;
          case 1222:
            r21[26] = r23;
            r12 = void 0;
            if (r2) { block = 1256; continue; }
            step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
            r14 = r9;
            r3 = r14 === r1;
            r12 = void 0;
            r2 = r3;
            if (r3) { block = 1256; continue; }
            r12 = r13;
            r2 = r3;
          case 1256:
            r21[27] = r12;
            if (r2) { block = 1266; continue; }
            H.close(r9, false);
          case 1266:
            r13 = r8.useMemo;
            r12 = [];
            r12[0] = r23;
            r12[1] = r22;
            r9 = make24826(r21);
            r33 = Reflect.apply(r13, r1, [r9, r12]);
            r12 = r8.useState;
            r9 = {};
            r12 = Reflect.apply(r12, r1, [r9]);
            r13 = r12;
            r9 = H.begin(r13);
            r12 = r13;
            step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
            r12 = r9;
            r2 = r12 === r1;
            r12 = void 0;
            if (r2) { block = 1334; continue; }
            r12 = r14;
          case 1334:
            r21[28] = r12;
            r12 = void 0;
            if (r2) { block = 1368; continue; }
            step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
            r14 = r9;
            r3 = r14 === r1;
            r12 = void 0;
            r2 = r3;
            if (r3) { block = 1368; continue; }
            r12 = r13;
            r2 = r3;
          case 1368:
            r21[29] = r12;
            if (r2) { block = 1378; continue; }
            H.close(r9, false);
          case 1378:
            r13 = r8.useCallback;
            r12 = [];
            r9 = make24827(r21);
            r9 = Reflect.apply(r13, r1, [r9, r12]);
            r21[30] = r9;
            r9 = r8.useState;
            r12 = Reflect.apply(r9, r1, [r4]);
            r13 = r12;
            r9 = H.begin(r13);
            r12 = r13;
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r14 = r9;
            r2 = r14 === r1;
            r32 = void 0;
            if (r2) { block = 1440; continue; }
            r32 = r12;
          case 1440:
            r12 = void 0;
            if (r2) { block = 1470; continue; }
            step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
            r14 = r9;
            r3 = r14 === r1;
            r12 = void 0;
            r2 = r3;
            if (r3) { block = 1470; continue; }
            r12 = r13;
            r2 = r3;
          case 1470:
            r21[31] = r12;
            if (r2) { block = 1480; continue; }
            H.close(r9, false);
          case 1480:
            r9 = r8.useRef;
            r9 = Reflect.apply(r9, r1, [r4]);
            r21[32] = r9;
            r13 = r8.useEffect;
            r12 = [];
            r9 = make24828(r21);
            r9 = Reflect.apply(r13, r1, [r9, r12]);
            r13 = r8.useCallback;
            r9 = r34.header;
            r12 = [];
            r12[0] = r9;
            r12[1] = r22;
            r12[2] = r39;
            r9 = make24829(r21);
            r9 = Reflect.apply(r13, r1, [r9, r12]);
            r21[33] = r9;
            r9 = r8.useCallback;
            r8 = [];
            r8[0] = r7;
            r7 = make24830(r21);
            r7 = Reflect.apply(r9, r1, [r7, r8]);
            r21[34] = r7;
            r7 = {fontSize: null, lineHeight: 19, color: null};
            r2 = r19[7];
            r7.fontSize = r2;
            r8 = r27.text;
            r7.color = r8;
            r21[35] = r7;
            r7 = make24831(r21);
            r21[36] = r7;
            r7 = make24832(r21);
            r21[37] = r7;
            r7 = make24833(r21);
            r21[38] = r7;
            r7 = make24834(r21);
            r21[39] = r7;
            r35 = make24835(r21);
            r21[40] = r35;
            r40 = make24836(r21);
            r21[41] = r40;
            r7 = make24837(r21);
            r21[42] = r7;
            r7 = make24838(r21);
            r21[43] = r7;
            r20 = r19[6];
            r9 = r20.jsxs;
            r8 = r16.View;
            r7 = {onLayout: null, children: null};
            r7.onLayout = r11;
            r11 = null;
            if (!(r10 === r5)) { block = 2102; continue; }
            r13 = r20.jsxs;
            r12 = r16.View;
            r10 = {style: null, children: null};
            r25 = r19[31];
            r14 = r25.toolbar;
            r10.style = r14;
            r17 = r20.jsx;
            r15 = r16.Pressable;
            r14 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r18 = make24839(r21);
            r14.onPress = r18;
            r30 = "genui.copyMarkdown";
            r18 = Reflect.apply(r24, r1, [r30]);
            r14.accessibilityLabel = r18;
            r18 = make24840(r21);
            r14.style = r18;
            r29 = r20.jsx;
            r26 = r19[5];
            r28 = r26.default;
            r18 = r25.exportText;
            r36 = [];
            r36[0] = r18;
            r18 = "md";
            r2 = r32 === r18;
            if (r2) { block = 1847; continue; }
            r38 = r27.textSecondary;
            block = 1853; continue;
          case 1847:
            r38 = r27.success;
          case 1853:
            r18 = {style: null, children: null};
            r37 = {color: null};
            r37.color = r38;
            r36[1] = r37;
            r18.style = r36;
            if (r2) { block = 1887; continue; }
            r30 = Reflect.apply(r24, r1, [r30]);
            block = 1896; continue;
          case 1887:
            r36 = "common.copied";
            r30 = Reflect.apply(r24, r1, [r36]);
          case 1896:
            r18.children = r30;
            r18 = Reflect.apply(r29, r1, [r28, r18]);
            r14.children = r18;
            r15 = Reflect.apply(r17, r1, [r15, r14]);
            r14 = [];
            r14[0] = r15;
            r18 = r20.jsx;
            r17 = r16.Pressable;
            r15 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r28 = make24841(r21);
            r15.onPress = r28;
            r29 = "genui.copyCsv";
            r28 = Reflect.apply(r24, r1, [r29]);
            r15.accessibilityLabel = r28;
            r28 = make24842(r21);
            r15.style = r28;
            r28 = r20.jsx;
            r26 = r26.default;
            r25 = r25.exportText;
            r30 = [];
            r30[0] = r25;
            r25 = "csv";
            r2 = r32 === r25;
            if (r2) { block = 2019; continue; }
            r36 = r27.textSecondary;
            block = 2025; continue;
          case 2019:
            r36 = r27.success;
          case 2025:
            r25 = {style: null, children: null};
            r32 = {color: null};
            r32.color = r36;
            r30[1] = r32;
            r25.style = r30;
            if (r2) { block = 2059; continue; }
            r29 = Reflect.apply(r24, r1, [r29]);
            block = 2068; continue;
          case 2059:
            r30 = "common.copied";
            r29 = Reflect.apply(r24, r1, [r30]);
          case 2068:
            r25.children = r29;
            r25 = Reflect.apply(r28, r1, [r26, r25]);
            r15.children = r25;
            r15 = Reflect.apply(r18, r1, [r17, r15]);
            r14[1] = r15;
            r10.children = r14;
            r11 = Reflect.apply(r13, r1, [r12, r10]);
          case 2102:
            r10 = [];
            r10[0] = r11;
            r13 = r20.jsxs;
            r12 = r16.View;
            r11 = {style: null, children: null};
            r25 = r19[31];
            r15 = r25.root;
            r14 = [];
            r14[0] = r15;
            r15 = {borderColor: null, backgroundColor: null};
            r17 = r27.border;
            r15.borderColor = r17;
            r17 = r27.cardBg;
            r15.backgroundColor = r17;
            r14[1] = r15;
            r11.style = r14;
            r17 = r20.jsx;
            r15 = r16.View;
            r14 = {style: null};
            r18 = {height: null, backgroundColor: null};
            r26 = r16.StyleSheet;
            r26 = r26.hairlineWidth;
            r18.height = r26;
            r26 = r27.border;
            r18.backgroundColor = r26;
            r14.style = r18;
            r15 = Reflect.apply(r17, r1, [r15, r14]);
            r14 = [];
            r14[0] = r15;
            r18 = r20.jsx;
            r15 = r16.Animated;
            r17 = r15.ScrollView;
            r15 = {horizontal: true, showsHorizontalScrollIndicator: false, bounces: false, scrollEventThrottle: 16, onScroll: null, contentContainerStyle: null, children: null};
            r30 = r16.Animated;
            r29 = r30.event;
            r26 = {nativeEvent: null};
            r28 = {contentOffset: null};
            r32 = {x: null};
            r32.x = r43;
            r28.contentOffset = r32;
            r26.nativeEvent = r28;
            r28 = [];
            r28[0] = r26;
            r26 = {useNativeDriver: true};
            r26 = Reflect.apply(r29, r30, [r28, r26]);
            r15.onScroll = r26;
            r26 = {minWidth: null};
            r26.minWidth = r31;
            r15.contentContainerStyle = r26;
            r29 = r20.jsxs;
            r28 = r16.View;
            r26 = {style: null, children: null};
            r30 = {width: null};
            r30.width = r31;
            r26.style = r30;
            r32 = r20.jsxs;
            r31 = r16.View;
            r30 = {style: null, children: null};
            r37 = r25.headerRow;
            r36 = [];
            r36[0] = r37;
            r37 = {backgroundColor: null};
            r38 = r27.innerBlockBg;
            r37.backgroundColor = r38;
            r36[1] = r37;
            r30.style = r36;
            r37 = r34.header;
            r36 = r37.map;
            r34 = make24843(r21);
            r36 = Reflect.apply(r36, r37, [r34]);
            r34 = [];
            r34[0] = r36;
            r38 = r20.jsx;
            r36 = r16.Animated;
            r37 = r36.View;
            r36 = {style: null, children: null};
            r42 = r25.pinnedCell;
            r41 = [];
            r41[0] = r42;
            r42 = {width: null, backgroundColor: null, borderRightColor: null, transform: null};
            r45 = r44[0];
            r42.width = r45;
            r45 = r27.innerBlockBg;
            r42.backgroundColor = r45;
            r45 = r27.border;
            r42.borderRightColor = r45;
            r46 = {translateX: null};
            r46.translateX = r43;
            r45 = [];
            r45[0] = r46;
            r42.transform = r45;
            r41[1] = r42;
            r36.style = r41;
            r35 = Reflect.apply(r35, r1, [r0, r5]);
            r36.children = r35;
            r35 = "header-pinned";
            r35 = Reflect.apply(r38, r1, [r37, r36, r35]);
            r34[1] = r35;
            r30.children = r34;
            r31 = Reflect.apply(r32, r1, [r31, r30]);
            r30 = [];
            r30[0] = r31;
            r32 = r22.length;
            r31 = null;
            if (!(r32 === r0)) { block = 2764; continue; }
            r35 = r20.jsx;
            r34 = r16.View;
            r32 = {style: null, children: null};
            r37 = r25.emptyRow;
            r36 = [];
            r36[0] = r37;
            r37 = {borderTopColor: null};
            r38 = r27.border;
            r37.borderTopColor = r38;
            r36[1] = r37;
            r32.style = r36;
            r38 = r20.jsx;
            r36 = r19[5];
            r37 = r36.default;
            r36 = {style: null, children: null};
            r42 = r25.muted;
            r41 = [];
            r41[0] = r42;
            r42 = {color: null};
            r45 = r27.textMuted;
            r42.color = r45;
            r41[1] = r42;
            r36.style = r41;
            r41 = "genui.chartEmpty";
            r41 = Reflect.apply(r24, r1, [r41]);
            r36.children = r41;
            r36 = Reflect.apply(r38, r1, [r37, r36]);
            r32.children = r36;
            r31 = Reflect.apply(r35, r1, [r34, r32]);
          case 2764:
            r30[1] = r31;
            r32 = r33.map;
            r31 = make24844(r21);
            r31 = Reflect.apply(r32, r33, [r31]);
            r30[2] = r31;
            r31 = null;
            if (!r39) { block = 3029; continue; }
            r34 = r20.jsxs;
            r33 = r16.View;
            r32 = {style: null, children: null};
            r36 = r25.row;
            r35 = [];
            r35[0] = r36;
            r36 = r25.totalRow;
            r35[1] = r36;
            r36 = {borderTopColor: null};
            r37 = r27.border;
            r36.borderTopColor = r37;
            r35[2] = r36;
            r32.style = r35;
            r37 = r39.cells;
            r36 = r37.map;
            r35 = make24845(r21);
            r36 = Reflect.apply(r36, r37, [r35]);
            r35 = [];
            r35[0] = r36;
            r38 = r20.jsx;
            r36 = r16.Animated;
            r37 = r36.View;
            r36 = {style: null, children: null};
            r42 = r25.pinnedCell;
            r41 = [];
            r41[0] = r42;
            r42 = {width: null, backgroundColor: null, borderRightColor: null, transform: null};
            r44 = r44[0];
            r42.width = r44;
            r44 = r27.cardBg;
            r42.backgroundColor = r44;
            r44 = r27.border;
            r42.borderRightColor = r44;
            r44 = {translateX: null};
            r44.translateX = r43;
            r43 = [];
            r43[0] = r44;
            r42.transform = r43;
            r41[1] = r42;
            r36.style = r41;
            r39 = r39.cells;
            r39 = r39[0];
            r39 = Reflect.apply(r40, r1, [r39, r0, r5]);
            r36.children = r39;
            r36 = Reflect.apply(r38, r1, [r37, r36]);
            r35[1] = r36;
            r32.children = r35;
            r31 = Reflect.apply(r34, r1, [r33, r32]);
          case 3029:
            r30[3] = r31;
            r26.children = r30;
            r26 = Reflect.apply(r29, r1, [r28, r26]);
            r15.children = r26;
            r15 = Reflect.apply(r18, r1, [r17, r15]);
            r14[1] = r15;
            r15 = r22.length;
            r5 = r19[11];
            r2 = r15 > r5;
            r15 = null;
            if (!r2) { block = 3287; continue; }
            r18 = r20.jsx;
            r17 = r16.Pressable;
            r16 = {onPress: null, accessibilityRole: "button", accessibilityState: null, style: null, children: null};
            r21 = make24846(r21);
            r16.onPress = r21;
            r21 = {expanded: null};
            r21.expanded = r23;
            r16.accessibilityState = r21;
            r26 = r25.moreRows;
            r21 = [];
            r21[0] = r26;
            r26 = {borderTopColor: null};
            r28 = r27.border;
            r26.borderTopColor = r28;
            r21[1] = r26;
            r16.style = r21;
            r21 = r20.jsx;
            r19 = r19[5];
            r20 = r19.default;
            r19 = {style: null, children: null};
            r26 = r25.exportText;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r27.accent;
            r26.color = r27;
            r25[1] = r26;
            r19.style = r25;
            if (r23) { block = 3258; continue; }
            r23 = {count: null, total: null};
            r25 = r22.length;
            r0 = r25 - r5;
            r23.count = r0;
            r22 = r22.length;
            r23.total = r22;
            r22 = "genui.tableMoreRows";
            r22 = Reflect.apply(r24, r1, [r22, r23]);
            block = 3267; continue;
          case 3258:
            r23 = "genui.collapse";
            r22 = Reflect.apply(r24, r1, [r23]);
          case 3267:
            r19.children = r22;
            r19 = Reflect.apply(r21, r1, [r20, r19]);
            r16.children = r19;
            r15 = Reflect.apply(r18, r1, [r17, r16]);
          case 3287:
            r14[2] = r15;
            r11.children = r14;
            r11 = Reflect.apply(r13, r1, [r12, r11]);
            r10[1] = r11;
            r7.children = r10;
            r7 = Reflect.apply(r9, r1, [r8, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F24787
  function make24787(env) {
    return H.capture(function fn24787(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F24788
  function make24788(env) {
    return H.capture(function fn24788(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F24789
  function make24789(env) {
    return H.capture(function fn24789(arg1) {
      const get_endsWith = arg1.endsWith;
      return Reflect.apply(get_endsWith, arg1, ["%"]);
    }, env);
  }

  // F24790
  function make24790(env) {
    return H.capture(function fn24790(arg1) {
      const get_map = arg1.map;
      const value = env[19];
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const get_join = value2.join;
      return Reflect.apply(get_join, value2, [","]);
    }, env);
  }

  // F24791 · line
  function make24791(env) {
    return H.capture(function line(arg1) {
      const get_map = arg1.map;
      const value = env[21];
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const get_join = value2.join;
      const value3 = Reflect.apply(get_join, value2, [" | "]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "| ", [value3, " |"]);
    }, env);
  }

  // F24792
  function make24792(env) {
    return H.capture(function fn24792() {
      var r0;
      r0 = "---";
      return r0;
    }, env);
  }

  // F24793
  function make24793(env) {
    return H.capture(function fn24793(arg1) {
      const value = env[14];
      return value(arg1);
    }, env);
  }

  // F24794
  function make24794(env) {
    return H.capture(function fn24794(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F24795
  function make24795(env) {
    return H.capture(function fn24795(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r0 = globalThis;
      r2 = H.globalValue("Array");
      r0 = r2.isArray;
      r2 = Reflect.apply(r0, r2, [r1]);
      r0 = 0;
      if (r2) {
        r0 = r1.length;
      }
      return r0;
    }, env);
  }

  // F24796
  function make24796(env) {
    return H.capture(function fn24796(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg2;
            r3 = env;
            r3 = r3[2];
            r5 = r3[r6];
            if (!(typeof r5 === "string")) { block = 37; continue; }
            r3 = r5.trim;
            r3 = Reflect.apply(r3, r5, []);
            if (r3) { block = 277; continue; }
          case 37:
            if (!(typeof r5 === "number")) { block = 69; continue; }
            r4 = globalThis;
            r7 = H.globalValue("Number");
            r3 = r7.isFinite;
            r3 = Reflect.apply(r3, r7, [r5]);
            if (r3) { block = 262; continue; }
          case 69:
            if (!r5) { block = 229; continue; }
            if (!(typeof r5 === "object")) { block = 229; continue; }
            r3 = globalThis;
            r7 = H.globalValue("Array");
            r3 = r7.isArray;
            r3 = Reflect.apply(r3, r7, [r5]);
            if (r3) { block = 229; continue; }
            r3 = env.p;
            r8 = r3[0];
            r3 = r3[1];
            r7 = r3[7];
            r1 = void 0;
            r7 = Reflect.apply(r8, r1, [r7]);
            r9 = r7.asString;
            r7 = r5.label;
            r7 = Reflect.apply(r9, r1, [r7]);
            r2 = null;
            if (!(r7 == r2)) { block = 174; continue; }
            r9 = r3[7];
            r9 = Reflect.apply(r8, r1, [r9]);
            r10 = r9.asString;
            r9 = r5.title;
            r7 = Reflect.apply(r10, r1, [r9]);
          case 174:
            if (!(r7 == r2)) { block = 203; continue; }
            r3 = r3[7];
            r3 = Reflect.apply(r8, r1, [r3]);
            r8 = r3.asString;
            r3 = r5.field;
            r7 = Reflect.apply(r8, r1, [r3]);
          case 203:
            if (!r7) { block = 229; continue; }
            r3 = r7.trim;
            r3 = Reflect.apply(r3, r7, []);
            if (!r3) { block = 229; continue; }
            r3 = r7.trim;
            r3 = Reflect.apply(r3, r7, []);
            block = 286; continue;
          case 229:
            r0 = 1;
            r8 = r6 + r0;
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r7 = r6.concat;
            r6 = "#";
            r3 = Reflect.apply(r7, r6, [r8]);
            block = 286; continue;
          case 262:
            r4 = H.globalValue("String");
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r5]);
            block = 286; continue;
          case 277:
            r4 = r5.trim;
            r3 = Reflect.apply(r4, r5, []);
          case 286:
            return r3;
        }
      }
    }, env);
  }

  // F24797
  function make24797(env) {
    return H.capture(function fn24797(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[7];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.asString;
      r1 = env;
      r3 = r1[3];
      r1 = arg2;
      r1 = r3[r1];
      r2 = Reflect.apply(r2, r0, [r1]);
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r1 = r2.trim;
      r2 = Reflect.apply(r1, r2, []);
      r1 = r2.toLowerCase;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F24798
  function make24798(env) {
    return H.capture(function fn24798(arg1) {
      return arg1.cells;
    }, env);
  }

  // F24799 · compare
  function make24799(env) {
    return H.capture(function compare(arg1, arg2) {
    }, env);
  }

  // F24800
  function make24800(env) {
    return H.capture(function fn24800(arg1) {
      const value = {row: null};
      value.row = arg1;
      return value;
    }, env);
  }

  // F24801
  function make24801(env) {
    return H.capture(function fn24801(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r12 = arg1;
            r10 = arg2;
            r13 = r11[3];
            r15 = r12.row;
            r17 = r10.row;
            if (typeof r13 === "function") { block = 41; continue; }
            r19 = "Trying to call a non-function";
            r13 = H.invalid(r19);
          case 41:
            r18 = r11[1];
            r7 = null;
            r8 = r18 == r7;
            r6 = void 0;
            r14 = void 0;
            if (r8) { block = 90; continue; }
            r13 = r15.source;
            r16 = r18[r13];
            r8 = r16 == r7;
            r14 = void 0;
            if (r8) { block = 90; continue; }
            r13 = r11[0];
            r13 = r13.column;
            r14 = r16[r13];
          case 90:
            r8 = r18 == r7;
            r13 = void 0;
            if (r8) { block = 131; continue; }
            r16 = r17.source;
            r18 = r18[r16];
            r8 = r18 == r7;
            r13 = void 0;
            if (r8) { block = 131; continue; }
            r16 = r11[0];
            r16 = r16.column;
            r13 = r18[r16];
          case 131:
            r8 = r14 !== r6;
            if (!r8) { block = 145; continue; }
            if (!(r13 === r6)) { block = 320; continue; }
          case 145:
            r5 = -1;
            r2 = r5;
            if (r8) { block = 348; continue; }
            r3 = 1;
            r2 = r3;
            if (!(r13 === r6)) { block = 348; continue; }
            r18 = r15.cells;
            r15 = r11[0];
            r16 = r15.column;
            r16 = r18[r16];
            if (!(r16 == r7)) { block = 201; continue; }
            r16 = "";
          case 201:
            r17 = r17.cells;
            r15 = r15.column;
            r15 = r17[r15];
            if (!(r15 == r7)) { block = 225; continue; }
            r15 = "";
          case 225:
            r17 = env.p;
            r17 = r17[14];
            r8 = Reflect.apply(r17, r6, [r16]);
            r6 = Reflect.apply(r17, r6, [r15]);
            r9 = r8 !== r7;
            if (!r9) { block = 253; continue; }
            if (!(r6 === r7)) { block = 296; continue; }
          case 253:
            r1 = r5;
            if (r9) { block = 315; continue; }
            r1 = r3;
            if (!(r6 === r7)) { block = 315; continue; }
            r7 = r16 < r15;
            r0 = r5;
            if (r7) { block = 291; continue; }
            r7 = r16 > r15;
            r4 = 0;
            if (!r7) { block = 288; continue; }
            r4 = r3;
          case 288:
            r0 = r4;
          case 291:
            r1 = r0;
            block = 315; continue;
          case 296:
            r0 = 0;
            if (r8 === r6) { block = 312; continue; }
            if (!(r8 < r6)) { block = 309; continue; }
            r3 = r5;
          case 309:
            r0 = r3;
          case 312:
            r1 = r0;
          case 315:
            r2 = r1;
            block = 348; continue;
          case 320:
            r1 = 0;
            if (r14 === r13) { block = 345; continue; }
            r6 = r14 < r13;
            r0 = 1;
            if (!r6) { block = 342; continue; }
            r0 = -1;
          case 342:
            r1 = r0;
          case 345:
            r2 = r1;
          case 348:
            r1 = 0;
            if (!(r2 === r1)) { block = 380; continue; }
            r12 = r12.row;
            r12 = r12.source;
            r10 = r10.row;
            r10 = r10.source;
            r10 = r12 - r10;
            block = 388; continue;
          case 380:
            r6 = r11[2];
            r10 = r2 * r6;
          case 388:
            return r10;
        }
      }
    }, env);
  }

  // F24802
  function make24802(env) {
    return H.capture(function fn24802(arg1) {
      return arg1.row;
    }, env);
  }

  // F24803
  function make24803(env) {
    return H.capture(function fn24803(arg1) {
      return arg1.cells;
    }, env);
  }

  // F24804
  function make24804(env) {
    return H.capture(function fn24804(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = env;
      r5 = H.scope(env);
      r9 = arg2;
      r5[0] = r9;
      r4 = r8[0];
      r4 = r4.types;
      r7 = r4[r9];
      r4 = "";
      r1 = r7 === r4;
      if (!(r1)) {
        r6 = "num";
        r1 = r7 === r6;
      }
      if (!(r1)) {
        r6 = "delta";
        r1 = r7 === r6;
      }
      if (!(r1)) {
        return r4;
      }
      r6 = r8[1];
      r10 = r6.map;
      r7 = make32897(r5);
      r11 = Reflect.apply(r10, r6, [r7]);
      r10 = r11.filter;
      r1 = void 0;
      r7 = make32898(r1);
      r10 = Reflect.apply(r10, r11, [r7]);
      r7 = r10.length;
      r6 = r6.length;
      r2 = r7 === r6;
      if (!(r2)) {
        r6 = env.p;
        r7 = r6[16];
        r6 = r8[2];
        r3 = Reflect.apply(r7, r1, [r6, r9]);
        if (!(r3)) {
          return r4;
        }
      }
      if (!(r2)) {
        r6 = env.p;
        r7 = r6[17];
        r6 = r8[2];
        r7 = Reflect.apply(r7, r1, [r6, r9]);
      } else {
        r9 = r10.reduce;
        r0 = 0;
        r6 = make32899(r1);
        r7 = Reflect.apply(r9, r10, [r6, r0]);
      }
      r2 = null;
      if (!(r7 === r2)) {
        r6 = env.p;
        r6 = r6[18];
        r9 = r8[2];
        r8 = r9.map;
        r5 = make32900(r5);
        r5 = Reflect.apply(r8, r9, [r5]);
        r5 = Reflect.apply(r6, r1, [r7, r5]);
        return r5;
      }
      return r4;
    }, env);
  }

  // F24805
  function make24805(env) {
    return H.capture(function fn24805(arg1, arg2) {
      return arg2;
    }, env);
  }

  // F24806
  function make24806(env) {
    return H.capture(function fn24806(arg1) {
      const value = env[3];
      const value2 = value[arg1];
      return value2 === "";
    }, env);
  }

  // F24807
  function make24807(env) {
    return H.capture(function fn24807(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      const get_toLowerCase = value.toLowerCase;
      const value2 = Reflect.apply(get_toLowerCase, value, []);
      const value3 = env[0];
      return value2 === value3;
    }, env);
  }

  // F24808
  function make24808(env) {
    return H.capture(function fn24808(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env.p;
            r4 = H.scope(r9);
            r8 = arg2;
            r4[0] = r8;
            r6 = r9[27];
            r5 = env;
            r7 = r5[0];
            r5 = r7.header;
            r5 = r5[r8];
            r2 = void 0;
            r0 = Reflect.apply(r6, r2, [r5]);
            r6 = r7.rows;
            r5 = r6.reduce;
            r4 = make32901(r4);
            r4 = Reflect.apply(r5, r6, [r4, r0]);
            r0 = 7;
            r1 = r4 * r0;
            r4 = globalThis;
            r6 = H.globalValue("Math");
            r5 = r6.max;
            r7 = r7.types;
            r8 = r7[r8];
            r7 = "bar";
            if (r7 === r8) { block = 187; continue; }
            r7 = "spark";
            if (r7 === r8) { block = 182; continue; }
            r7 = "ring";
            if (r7 === r8) { block = 177; continue; }
            r7 = "badge";
            if (r7 === r8) { block = 172; continue; }
            r7 = "num";
            if (r7 === r8) { block = 167; continue; }
            r7 = "delta";
            if (r7 === r8) { block = 167; continue; }
            r2 = 40;
            r7 = "index";
            if (r7 === r8) { block = 190; continue; }
            r2 = r9[9];
            block = 190; continue;
          case 167:
            r2 = 56;
            block = 190; continue;
          case 172:
            r2 = 60;
            block = 190; continue;
          case 177:
            r2 = 64;
            block = 190; continue;
          case 182:
            r2 = 80;
            block = 190; continue;
          case 187:
            r2 = 100;
          case 190:
            r0 = 20;
            r0 = r1 + r0;
            r8 = H.globalValue("Math");
            r7 = r8.min;
            r3 = r9[8];
            r9 = H.globalValue("Math");
            r4 = r9.round;
            r4 = Reflect.apply(r4, r9, [r0]);
            r4 = Reflect.apply(r7, r8, [r3, r4]);
            r4 = Reflect.apply(r5, r6, [r2, r4]);
            return r4;
        }
      }
    }, env);
  }

  // F24809
  function make24809(env) {
    return H.capture(function fn24809(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F24810
  function make24810(env) {
    return H.capture(function fn24810(arg1) {
      const value = env[1];
      const value2 = env[2];
      const value3 = value / value2;
      return arg1 * value3;
    }, env);
  }

  // F24811
  function make24811(env) {
    return H.capture(function fn24811(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r4 = r4[0];
      r5 = r4.types;
      r4 = arg2;
      r5 = r5[r4];
      r4 = "";
      r2 = r5 === r4;
      if (!(r2)) {
        r4 = "text";
        r2 = r5 === r4;
      }
      r0 = 0;
      r4 = 0;
      if (r2) {
        r7 = arg1;
        r5 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.max;
        r8 = env.p;
        r2 = r8[9];
        r1 = r7 - r2;
        r4 = Reflect.apply(r5, r6, [r0, r1]);
      }
      return r4;
    }, env);
  }

  // F24812
  function make24812(env) {
    return H.capture(function fn24812(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F24813 · _t
  function make24813(env) {
    return H.capture(function _t(arg1) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[2];
      const get_default = value2.default;
      const get_Fragment = get_default.Fragment;
      const value3 = {children: null};
      const value4 = env[0];
      const value5 = value4(arg1);
      value3.children = value5;
      const get_key = arg1.key;
      return get_jsx(get_Fragment, value3, get_key);
    }, env);
  }

  // F24814
  function make24814(env) {
    return H.capture(function fn24814() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = env.p;
            r7 = r6[0];
            r8 = r6[4];
            r6 = r6[5];
            r14 = H.scope(r5);
            r14[0] = r8;
            r14[1] = r6;
            r18 = r5[0];
            r5 = r5[1];
            r6 = r5[7];
            r4 = void 0;
            r6 = Reflect.apply(r18, r4, [r6]);
            r8 = r6.asArray;
            r6 = r7.props;
            r6 = r6.columns;
            r6 = Reflect.apply(r8, r4, [r6]);
            r14[2] = r6;
            r8 = r5[7];
            r8 = Reflect.apply(r18, r4, [r8]);
            r9 = r8.asArray;
            r8 = r7.props;
            r8 = r8.types;
            r10 = Reflect.apply(r9, r4, [r8]);
            r14[3] = r10;
            r8 = r5[7];
            r8 = Reflect.apply(r18, r4, [r8]);
            r9 = r8.asArray;
            r8 = r7.props;
            r8 = r8.rows;
            r13 = Reflect.apply(r9, r4, [r8]);
            r8 = r5[7];
            r8 = Reflect.apply(r18, r4, [r8]);
            r8 = r8.asArray;
            r7 = r7.props;
            r7 = r7.details;
            r8 = Reflect.apply(r8, r4, [r7]);
            r12 = globalThis;
            r9 = H.globalValue("Math");
            r7 = r9.max;
            r11 = r6.length;
            r6 = [];
            r6[0] = r11;
            r10 = r10.length;
            r6[1] = r10;
            r11 = r13.map;
            r10 = make24795(r4);
            r21 = Reflect.apply(r11, r13, [r10]);
            r20 = 2;
            r22 = r6;
            r0 = H.append(r22, r21, r20);
            r1 = 0;
            H.own(r6, r0, r1, true);
            r22 = r7;
            r21 = r6;
            r20 = r9;
            r15 = Reflect.apply(r22, r20, r21);
            r9 = H.globalValue("Math");
            r7 = r9.max;
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r6 = r5[7];
            r6 = Reflect.apply(r18, r4, [r6]);
            r6 = r6.GENUI_LIMITS;
            r6 = r6.maxTableColumns;
            r6 = Reflect.apply(r10, r11, [r15, r6]);
            r2 = 1;
            r7 = Reflect.apply(r7, r9, [r2, r6]);
            r11 = H.globalValue("Array");
            r10 = r11.from;
            r9 = {length: null};
            r9.length = r7;
            r6 = make24796(r14);
            r11 = Reflect.apply(r10, r11, [r9, r6]);
            r15 = H.globalValue("Array");
            r10 = r15.from;
            r9 = {length: null};
            r9.length = r7;
            r6 = make24797(r14);
            r10 = Reflect.apply(r10, r15, [r9, r6]);
            r9 = [];
            r6 = [];
            r17 = H.globalValue("Math");
            r16 = r17.min;
            r15 = r13.length;
            r5 = r5[7];
            r5 = Reflect.apply(r18, r4, [r5]);
            r5 = r5.GENUI_LIMITS;
            r5 = r5.maxTableRows;
            r5 = Reflect.apply(r16, r17, [r15, r5]);
            r4 = r1 < r5;
            r0 = 0;
            if (!r4) { block = 562; continue; }
          case 440:
            r15 = H.scope(r14);
            r16 = r13[r0];
            r15[0] = r16;
            r18 = H.globalValue("Array");
            r17 = r18.from;
            r16 = {length: null};
            r16.length = r7;
            r15 = make32894(r15);
            r18 = Reflect.apply(r17, r18, [r16, r15]);
            r16 = r9.push;
            r15 = {cells: null, source: null};
            r19 = r18.map;
            r17 = make32895(r14);
            r17 = Reflect.apply(r19, r18, [r17]);
            r15.cells = r17;
            r15.source = r0;
            r15 = Reflect.apply(r16, r9, [r15]);
            r16 = r6.push;
            r17 = r18.map;
            r15 = make32896(r14);
            r15 = Reflect.apply(r17, r18, [r15]);
            r15 = Reflect.apply(r16, r6, [r15]);
            r0 = r1 + r2;
            r1 = r0;
            if (r1 < r5) { block = 440; continue; }
          case 562:
            r5 = {header: null, types: null, rows: null, details: null, columns: null, numbers: null};
            r5.header = r11;
            r5.types = r10;
            r5.rows = r9;
            r5.details = r8;
            r5.columns = r7;
            r5.numbers = r6;
            return r5;
        }
      }
    }, env);
  }

  // F24815
  function make24815(env) {
    return H.capture(function fn24815(arg1) {
      const value = env[9];
      const get_report = value.report;
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      const value2 = Reflect.apply(get_round, global_Math, [get_width]);
      Reflect.apply(get_report, value, [value2]);
      return void 0;
    }, env);
  }

  // F24816
  function make24816(env) {
    return H.capture(function fn24816() {
      const get_p = env.p;
      const value = get_p[28];
      const value2 = env[6];
      const value3 = env[10];
      return value(value2, value3);
    }, env);
  }

  // F24817
  function make24817(env) {
    return H.capture(function fn24817() {
      const get_p = env.p;
      const value = get_p[28];
      const value2 = env[6];
      const value3 = value(value2, 0);
      const get_reduce = value3.reduce;
      const value4 = make32902(void 0);
      return Reflect.apply(get_reduce, value3, [value4, 0]);
    }, env);
  }

  // F24818 · cellLines
  function make24818(env) {
    return H.capture(function cellLines(arg1) {
    }, env);
  }

  // F24819
  function make24819(env) {
    return H.capture(function fn24819(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F24820
  function make24820(env) {
    return H.capture(function fn24820() {
      const value = env[6];
      const get_types = value.types;
      const get_map = get_types.map;
      const value2 = make32903(env);
      return Reflect.apply(get_map, get_types, [value2]);
    }, env);
  }

  // F24821
  function make24821(env) {
    return H.capture(function fn24821() {
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = {length: null};
      const value2 = env[6];
      const get_columns = value2.columns;
      value.length = get_columns;
      const value3 = make32904(env);
      return Reflect.apply(get_from, global_Array, [value, value3]);
    }, env);
  }

  // F24822
  function make24822(env) {
    return H.capture(function fn24822() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = r4[18];
            r3 = null;
            if (!r7) { block = 217; continue; }
            r6 = r4[3];
            r5 = r6.get;
            r8 = Reflect.apply(r5, r6, [r7]);
            r4 = r4[6];
            r5 = r4.header;
            r6 = H.scope(null);
            r2 = void 0;
            r6[0] = r2;
            r4 = null;
            if (!(typeof r8 === "string")) { block = 214; continue; }
            r7 = r8.trim;
            r8 = Reflect.apply(r7, r8, []);
            r7 = r8.toLowerCase;
            r8 = Reflect.apply(r7, r8, []);
            r6[0] = r8;
            r4 = null;
            if (!r8) { block = 214; continue; }
            r7 = r5.findIndex;
            r6 = make24807(r6);
            r6 = Reflect.apply(r7, r5, [r6]);
            r0 = 0;
            if (r6 >= r0) { block = 197; continue; }
            r9 = new RegExp("^\\d+$", "");
            r7 = r9.test;
            r7 = Reflect.apply(r7, r9, [r8]);
            r4 = null;
            if (!r7) { block = 214; continue; }
            r7 = globalThis;
            r7 = H.globalValue("Number");
            r7 = Reflect.apply(r7, r2, [r8]);
            r2 = r7 >= r0;
            r4 = null;
            if (!r2) { block = 214; continue; }
            r5 = r5.length;
            r2 = r7 < r5;
            r4 = null;
            if (!r2) { block = 214; continue; }
            r5 = {column: null, direction: "asc"};
            r5.column = r7;
            r4 = r5;
            block = 214; continue;
          case 197:
            r5 = {column: null, direction: "asc"};
            r5.column = r6;
            r4 = r5;
          case 214:
            r3 = r4;
          case 217:
            return r3;
        }
      }
    }, env);
  }

  // F24823
  function make24823(env) {
    return H.capture(function fn24823() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = r3[6];
      r8 = r4.rows;
      r9 = r3[19];
      r7 = r8;
      if (r9) {
        r5 = H.scope(null);
        r6 = r9.toLowerCase;
        r6 = Reflect.apply(r6, r9, []);
        r5[0] = r6;
        r6 = r8.filter;
        r5 = make32905(r5);
        r7 = Reflect.apply(r6, r8, [r5]);
      }
      r5 = r3[22];
      r3 = r7;
      if (r5) {
        r6 = r4.numbers;
        r4 = env.p;
        r4 = H.scope(r4);
        r4[0] = r5;
        r4[1] = r6;
        r2 = void 0;
        r4[2] = r2;
        r4[3] = r2;
        r6 = r5.direction;
        r0 = -1;
        r5 = "asc";
        if (!(!(r6 === r5))) {
          r0 = 1;
        }
        r4[2] = r0;
        r5 = make24799(r4);
        r4[3] = r5;
        r6 = r7.map;
        r5 = make24800(r2);
        r6 = Reflect.apply(r6, r7, [r5]);
        r5 = r6.sort;
        r4 = make24801(r4);
        r6 = Reflect.apply(r5, r6, [r4]);
        r5 = r6.map;
        r4 = make24802(r2);
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      return r3;
    }, env);
  }

  // F24824
  function make24824(env) {
    return H.capture(function fn24824() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r1 = r4[8];
      r2 = null;
      r3 = null;
      if (r1) {
        r8 = r4[6];
        r10 = r4[23];
        r5 = r4[2];
        r4 = "genui.tableTotal";
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, [r4]);
        r4 = env.p;
        r6 = H.scope(r4);
        r6[0] = r8;
        r6[1] = r10;
        r6[2] = r1;
        r6[3] = r1;
        r7 = r10.length;
        r0 = 0;
        r4 = null;
        if (!(r7 === r0)) {
          r9 = r10.map;
          r7 = make24803(r1);
          r7 = Reflect.apply(r9, r10, [r7]);
          r6[2] = r7;
          r9 = globalThis;
          r12 = H.globalValue("Array");
          r11 = r12.from;
          r10 = {length: null};
          r7 = r8.columns;
          r10.length = r7;
          r7 = make24804(r6);
          r7 = Reflect.apply(r11, r12, [r10, r7]);
          r6[3] = r7;
          r11 = H.globalValue("Array");
          r10 = r11.from;
          r9 = {length: null};
          r8 = r8.columns;
          r9.length = r8;
          r8 = make24805(r1);
          r9 = Reflect.apply(r10, r11, [r9, r8]);
          r8 = r9.find;
          r6 = make24806(r6);
          r6 = Reflect.apply(r8, r9, [r6]);
          if (!(r6 === r1)) {
            r7[r6] = r5;
          }
          r5 = {cells: null, labelIndex: null};
          r5.cells = r7;
          if (!(!(r6 == r2))) {
            r6 = -1;
          }
          r5.labelIndex = r6;
          r4 = r5;
        }
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F24825
  function make24825(env) {
    return H.capture(function fn24825() {
      const scope = H.scope(null);
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const value3 = env[23];
      const get_forEach = value3.forEach;
      const value4 = make32906(scope);
      Reflect.apply(get_forEach, value3, [value4]);
      return value2;
    }, env);
  }

  // F24826
  function make24826(env) {
    return H.capture(function fn24826() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[26];
      r3 = r3[23];
      if (!(r2)) {
        r2 = r3.slice;
        r4 = env.p;
        r1 = r4[11];
        r0 = 0;
        r2 = Reflect.apply(r2, r3, [r0, r1]);
      } else {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F24827
  function make24827(env) {
    return H.capture(function fn24827(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[29];
      const value2 = make32907(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F24828
  function make24828(env) {
    return H.capture(function fn24828() {
      return make32908(env);
    }, env);
  }

  // F24829
  function make24829(env) {
    return H.capture(function fn24829(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r6 = r0.header;
              r4 = r1[23];
              r3 = r4.map;
              r0 = void 0;
              r2 = make32909(r0);
              r7 = Reflect.apply(r3, r4, [r2]);
              r3 = r1[24];
              r4 = r7;
              if (!r3) { block = 74; continue; }
              r2 = [];
              r8 = 0;
              r10 = r2;
              r9 = r7;
              r5 = H.append(r10, r9, r8);
              r3 = r3.cells;
              H.own(r2, r5, r3, true);
              r4 = r2;
            case 74:
              handler = -1;
              r3 = arg1;
              r2 = "md";
              if (r3 === r2) { block = 100; continue; }
              r2 = env.p;
              r2 = r2[20];
              r5 = Reflect.apply(r2, r0, [r6, r4]);
              block = 113; continue;
            case 100:
              handler = -1;
              r2 = env.p;
              r2 = r2[22];
              r5 = Reflect.apply(r2, r0, [r6, r4]);
            case 113:
              handler = 139;
              r2 = env.p;
              r2 = r2[3];
              r4 = r2.Clipboard;
              r2 = r4.setString;
              r2 = Reflect.apply(r2, r4, [r5]);
              block = 141; continue;
            case 139:
              handler = -1;
              r2 = caught;
            case 141:
              handler = -1;
              r2 = r1[31];
              r2 = Reflect.apply(r2, r0, [r3]);
              r2 = r1[32];
              r3 = r2.current;
              if (!r3) { block = 180; continue; }
              r3 = globalThis;
              r4 = H.globalValue("clearTimeout");
              r3 = r2.current;
              r3 = Reflect.apply(r4, r0, [r3]);
            case 180:
              handler = -1;
              r3 = globalThis;
              r4 = H.globalValue("setTimeout");
              r3 = env.p;
              r3 = r3[10];
              r1 = make32910(r1);
              r1 = Reflect.apply(r4, r0, [r1, r3]);
              r2.current = r1;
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

  // F24830
  function make24830(env) {
    return H.capture(function fn24830(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[21];
      const value2 = make32911(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F24831 · renderCellBody
  function make24831(env) {
    return H.capture(function renderCellBody(arg1, arg2) {
    }, env);
  }

  // F24832 · chevronOf
  function make24832(env) {
    return H.capture(function chevronOf(arg1) {
    }, env);
  }

  // F24833 · renderCell
  function make24833(env) {
    return H.capture(function renderCell(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arguments[2];
            r3 = void 0;
            if (!(r12 === r3)) { block = 11; continue; }
            r12 = false;
          case 11:
            r8 = arguments[3];
            if (!(r8 === r3)) { block = 20; continue; }
            r8 = false;
          case 20:
            r15 = arg2;
            r18 = env.p;
            r19 = r18[6];
            r11 = r19.jsxs;
            r20 = r18[3];
            r10 = r20.View;
            r5 = !r8;
            if (r8) { block = 56; continue; }
            r0 = 0;
            r5 = r15 === r0;
          case 56:
            r9 = {accessibilityElementsHidden: null, importantForAccessibility: null, style: null, children: null};
            r9.accessibilityElementsHidden = r5;
            r14 = "auto";
            r13 = r14;
            if (r8) { block = 95; continue; }
            r0 = 0;
            r13 = r14;
            if (!(r15 === r0)) { block = 95; continue; }
            r13 = "no-hide-descendants";
          case 95:
            r21 = env;
            r9.importantForAccessibility = r13;
            r23 = r18[31];
            r14 = r23.cell;
            r13 = [];
            r13[0] = r14;
            if (r8) { block = 143; continue; }
            r8 = {width: null};
            r14 = r21[11];
            r14 = r14[r15];
            r8.width = r14;
            block = 149; continue;
          case 143:
            r8 = r23.cellFill;
          case 149:
            r13[1] = r8;
            r5 = null;
            r14 = null;
            if (!r12) { block = 166; continue; }
            r14 = r23.chevronCell;
          case 166:
            r8 = arg1;
            r13[2] = r14;
            r9.style = r13;
            r13 = null;
            if (!r12) { block = 321; continue; }
            r12 = r21[37];
            r24 = r8.source;
            if (typeof r12 === "function") { block = 212; continue; }
            r39 = "Trying to call a non-function";
            r12 = H.invalid(r39);
          case 212:
            r16 = r19.jsx;
            r22 = r18[0];
            r17 = r18[1];
            r12 = r17[17];
            r12 = Reflect.apply(r22, r3, [r12]);
            r14 = r12.SpringRotate;
            r12 = r21[28];
            r12 = r12[r24];
            r0 = 0;
            if (!r12) { block = 256; continue; }
            r0 = 90;
          case 256:
            r12 = {degrees: null, children: null};
            r12.degrees = r0;
            r24 = r19.jsx;
            r17 = r17[18];
            r17 = Reflect.apply(r22, r3, [r17]);
            r22 = r17.IconChevronRightOutline14;
            r17 = {size: 12, color: null};
            r25 = r21[1];
            r25 = r25.textMuted;
            r17.color = r25;
            r17 = Reflect.apply(r24, r3, [r22, r17]);
            r12.children = r17;
            r13 = Reflect.apply(r16, r3, [r14, r12]);
          case 321:
            r12 = [];
            r12[0] = r13;
            r16 = r19.jsx;
            r14 = r20.View;
            r13 = r23.cellBody;
            r22 = [];
            r22[0] = r13;
            r17 = r21[17];
            r13 = r17[r15];
            r24 = null;
            if (!r13) { block = 372; continue; }
            r24 = r23.cellBodyRight;
          case 372:
            r13 = {style: null, children: null};
            r22[1] = r24;
            r13.style = r22;
            r22 = r21[36];
            if (typeof r22 === "function") { block = 408; continue; }
            r39 = "Trying to call a non-function";
            r22 = H.invalid(r39);
          case 408:
            r22 = r8.cells;
            r28 = r22[r15];
            r26 = r21[6];
            r22 = r26.types;
            r24 = r22[r15];
            r31 = r17[r15];
            r17 = "index";
            if (r24 === r17) { block = 2076; continue; }
            r17 = "badge";
            if (r24 === r17) { block = 1906; continue; }
            r17 = "bar";
            if (r24 === r17) { block = 1530; continue; }
            r17 = "ring";
            if (r24 === r17) { block = 1151; continue; }
            r17 = "spark";
            if (r24 === r17) { block = 941; continue; }
            r17 = null;
            if (!r28) { block = 2200; continue; }
            r22 = "delta";
            if (r24 === r22) { block = 581; continue; }
            r22 = r28.trim;
            r27 = Reflect.apply(r22, r28, []);
            r22 = null;
            if (!r27) { block = 579; continue; }
            r25 = r27.startsWith;
            r24 = "+";
            r24 = Reflect.apply(r25, r27, [r24]);
            r22 = "up";
            if (r24) { block = 579; continue; }
            r25 = new RegExp("^[-−]\\d", "");
            r24 = r25.test;
            r24 = Reflect.apply(r24, r25, [r27]);
            r22 = null;
            if (!r24) { block = 579; continue; }
            r22 = "down";
          case 579:
            block = 689; continue;
          case 581:
            r24 = r18[14];
            r6 = Reflect.apply(r24, r3, [r28]);
            if (!(r6 === r5)) { block = 666; continue; }
            r24 = r28.trim;
            r29 = Reflect.apply(r24, r28, []);
            r24 = null;
            if (!r29) { block = 664; continue; }
            r27 = r29.startsWith;
            r25 = "+";
            r25 = Reflect.apply(r27, r29, [r25]);
            r24 = "up";
            if (r25) { block = 664; continue; }
            r27 = new RegExp("^[-−]\\d", "");
            r25 = r27.test;
            r25 = Reflect.apply(r25, r27, [r29]);
            r24 = null;
            if (!r25) { block = 664; continue; }
            r24 = "down";
          case 664:
            block = 686; continue;
          case 666:
            r24 = "up";
            r0 = 0;
            if (r6 > r0) { block = 686; continue; }
            r24 = null;
            if (!(r6 < r0)) { block = 686; continue; }
            r24 = "down";
          case 686:
            r22 = r24;
          case 689:
            r24 = "up";
            if (r22 === r24) { block = 728; continue; }
            r24 = "down";
            if (r22 === r24) { block = 716; continue; }
            r24 = r21[35];
            r30 = r24.color;
            block = 726; continue;
          case 716:
            r24 = r21[1];
            r30 = r24.danger;
          case 726:
            block = 738; continue;
          case 728:
            r24 = r21[1];
            r30 = r24.success;
          case 738:
            r25 = r19.jsx;
            r24 = r18[5];
            r24 = r24.default;
            r29 = r21[35];
            r27 = [];
            r27[0] = r29;
            r29 = null;
            if (!r31) { block = 775; continue; }
            r29 = r23.numeric;
          case 775:
            r27[1] = r29;
            r29 = null;
            if (!r31) { block = 790; continue; }
            r29 = r23.textRight;
          case 790:
            r27[2] = r29;
            r29 = null;
            if (!r22) { block = 805; continue; }
            r29 = r23.semibold;
          case 805:
            r22 = {style: null, numberOfLines: null, ellipsizeMode: "tail", children: null};
            r27[3] = r29;
            r29 = {color: null};
            r29.color = r30;
            r27[4] = r29;
            r22.style = r27;
            r27 = r21[13];
            if (typeof r27 === "function") { block = 859; continue; }
            r39 = "Trying to call a non-function";
            r27 = H.invalid(r39);
          case 859:
            r4 = r21[7];
            r6 = void 0;
            if (r4) { block = 922; continue; }
            r4 = r21[12];
            r1 = 1;
            r0 = r1;
            if (!r4) { block = 919; continue; }
            r26 = r26.types;
            r27 = r26[r15];
            r26 = "";
            r4 = r27 === r26;
            if (r4) { block = 910; continue; }
            r26 = "text";
            r4 = r27 === r26;
          case 910:
            r0 = r1;
            if (!r4) { block = 919; continue; }
            r0 = 2;
          case 919:
            r6 = r0;
          case 922:
            r22.numberOfLines = r6;
            r22.children = r28;
            r17 = Reflect.apply(r25, r3, [r24, r22]);
            block = 2200; continue;
          case 941:
            r24 = r28.split;
            r22 = new RegExp("[,\\s，]+", "");
            r25 = Reflect.apply(r24, r28, [r22]);
            r24 = r25.map;
            r22 = make24793(r18);
            r25 = Reflect.apply(r24, r25, [r22]);
            r24 = r25.filter;
            r22 = make24794(r3);
            r26 = Reflect.apply(r24, r25, [r22]);
            r22 = r26.length;
            r0 = 2;
            if (r22 < r0) { block = 1073; continue; }
            r25 = r19.jsx;
            r24 = r18[0];
            r22 = r18[1];
            r22 = r22[16];
            r22 = Reflect.apply(r24, r3, [r22]);
            r24 = r22.GenuiSparkline;
            r22 = {data: null, color: null, width: 72, height: 22};
            r22.data = r26;
            r26 = r21[1];
            r26 = r26.accent;
            r22.color = r26;
            r17 = Reflect.apply(r25, r3, [r24, r22]);
            block = 2200; continue;
          case 1073:
            r25 = r19.jsx;
            r22 = r18[5];
            r24 = r22.default;
            r22 = {style: null, numberOfLines: 1, children: null};
            r27 = r21[35];
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r29 = r21[1];
            r29 = r29.textSecondary;
            r27.color = r29;
            r26[1] = r27;
            r22.style = r26;
            r22.children = r28;
            r17 = Reflect.apply(r25, r3, [r24, r22]);
            block = 2200; continue;
          case 1151:
            r22 = r18[14];
            r7 = Reflect.apply(r22, r3, [r28]);
            r6 = null;
            if (r7 === r5) { block = 1208; continue; }
            r22 = r28.trim;
            r25 = Reflect.apply(r22, r28, []);
            r24 = r25.endsWith;
            r22 = "%";
            r22 = Reflect.apply(r24, r25, [r22]);
            r4 = r7;
            if (!r22) { block = 1205; continue; }
            r0 = 100;
            r4 = r7 * r0;
          case 1205:
            r6 = r4;
          case 1208:
            r33 = null;
            if (r6 === r5) { block = 1255; continue; }
            r22 = globalThis;
            r25 = H.globalValue("Math");
            r24 = r25.max;
            r26 = H.globalValue("Math");
            r22 = r26.min;
            r0 = 100;
            r22 = Reflect.apply(r22, r26, [r0, r6]);
            r0 = 0;
            r33 = Reflect.apply(r24, r25, [r0, r22]);
          case 1255:
            if (r33 === r5) { block = 1452; continue; }
            r25 = r19.jsxs;
            r24 = r20.View;
            r22 = {style: null, children: null};
            r26 = r23.ringRow;
            r22.style = r26;
            r29 = r19.jsx;
            r27 = r18[29];
            r26 = {percent: null, color: null, track: null};
            r26.percent = r33;
            r34 = r21[1];
            r30 = r34.accent;
            r26.color = r30;
            r30 = r34.innerBlockBg;
            r26.track = r30;
            r27 = Reflect.apply(r29, r3, [r27, r26]);
            r26 = [];
            r26[0] = r27;
            r30 = r19.jsx;
            r27 = r18[5];
            r29 = r27.default;
            r27 = {style: null, children: null};
            r32 = r23.barValue;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r34 = r34.textSecondary;
            r32.color = r34;
            r31[1] = r32;
            r27.style = r31;
            r31 = globalThis;
            r32 = H.globalValue("Math");
            r31 = r32.round;
            r31 = Reflect.apply(r31, r32, [r33]);
            r27.children = r31;
            r27 = Reflect.apply(r30, r3, [r29, r27]);
            r26[1] = r27;
            r22.children = r26;
            r17 = Reflect.apply(r25, r3, [r24, r22]);
            block = 2200; continue;
          case 1452:
            r25 = r19.jsx;
            r22 = r18[5];
            r24 = r22.default;
            r22 = {style: null, numberOfLines: 1, children: null};
            r27 = r21[35];
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r29 = r21[1];
            r29 = r29.textSecondary;
            r27.color = r29;
            r26[1] = r27;
            r22.style = r26;
            r22.children = r28;
            r17 = Reflect.apply(r25, r3, [r24, r22]);
            block = 2200; continue;
          case 1530:
            r22 = r18[14];
            r7 = Reflect.apply(r22, r3, [r28]);
            r6 = null;
            if (r7 === r5) { block = 1587; continue; }
            r22 = r28.trim;
            r25 = Reflect.apply(r22, r28, []);
            r24 = r25.endsWith;
            r22 = "%";
            r22 = Reflect.apply(r24, r25, [r22]);
            r4 = r7;
            if (!r22) { block = 1584; continue; }
            r0 = 100;
            r4 = r7 * r0;
          case 1584:
            r6 = r4;
          case 1587:
            if (r6 === r5) { block = 1828; continue; }
            r22 = r21[16];
            r24 = r22[r15];
            r0 = 0;
            r4 = r24 > r0;
            r2 = 100;
            r27 = r2;
            if (!r4) { block = 1621; continue; }
            r27 = r22[r15];
          case 1621:
            r33 = globalThis;
            r25 = H.globalValue("Math");
            r24 = r25.max;
            r26 = H.globalValue("Math");
            r22 = r26.min;
            r1 = r6 / r27;
            r1 = r1 * r2;
            r22 = Reflect.apply(r22, r26, [r2, r1]);
            r36 = Reflect.apply(r24, r25, [r0, r22]);
            r25 = r19.jsx;
            r24 = r20.View;
            r22 = {style: null, children: null};
            r27 = r23.barTrack;
            r26 = [];
            r26[0] = r27;
            r27 = {backgroundColor: null};
            r32 = r21[1];
            r29 = r32.innerBlockBg;
            r27.backgroundColor = r29;
            r26[1] = r27;
            r22.style = r26;
            r29 = r19.jsx;
            r27 = r20.View;
            r26 = {style: null};
            r31 = r23.barFill;
            r30 = [];
            r30[0] = r31;
            r31 = {width: null, backgroundColor: null};
            r33 = H.globalValue("HermesInternal");
            r35 = r33.concat;
            r34 = "%";
            r33 = "";
            r33 = Reflect.apply(r35, r33, [r36, r34]);
            r31.width = r33;
            r32 = r32.accent;
            r31.backgroundColor = r32;
            r30[1] = r31;
            r26.style = r30;
            r26 = Reflect.apply(r29, r3, [r27, r26]);
            r22.children = r26;
            r17 = Reflect.apply(r25, r3, [r24, r22]);
            block = 2200; continue;
          case 1828:
            r25 = r19.jsx;
            r22 = r18[5];
            r24 = r22.default;
            r22 = {style: null, numberOfLines: 1, children: null};
            r27 = r21[35];
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r29 = r21[1];
            r29 = r29.textSecondary;
            r27.color = r29;
            r26[1] = r27;
            r22.style = r26;
            r22.children = r28;
            r17 = Reflect.apply(r25, r3, [r24, r22]);
            block = 2200; continue;
          case 1906:
            r22 = r28.trim;
            r22 = Reflect.apply(r22, r28, []);
            r17 = null;
            if (!r22) { block = 2200; continue; }
            r24 = r19.jsx;
            r22 = r20.View;
            r20 = {style: null, children: null};
            r26 = r23.badge;
            r25 = [];
            r25[0] = r26;
            r26 = {backgroundColor: null, borderColor: null};
            r31 = r21[1];
            r27 = r31.innerBlockBg;
            r26.backgroundColor = r27;
            r27 = r31.border;
            r26.borderColor = r27;
            r25[1] = r26;
            r20.style = r25;
            r27 = r19.jsx;
            r25 = r18[5];
            r26 = r25.default;
            r25 = {style: null, numberOfLines: 1, children: null};
            r30 = r23.badgeText;
            r29 = [];
            r29[0] = r30;
            r30 = {color: null};
            r31 = r31.textSecondary;
            r30.color = r31;
            r29[1] = r30;
            r25.style = r29;
            r25.children = r28;
            r25 = Reflect.apply(r27, r3, [r26, r25]);
            r20.children = r25;
            r17 = Reflect.apply(r24, r3, [r22, r20]);
            block = 2200; continue;
          case 2076:
            r20 = r19.jsx;
            r18 = r18[5];
            r19 = r18.default;
            r18 = {style: null, children: null};
            r24 = r21[35];
            r22 = [];
            r22[0] = r24;
            r24 = r23.numeric;
            r22[1] = r24;
            r23 = r23.muted;
            r22[2] = r23;
            r23 = {color: null};
            r24 = r21[1];
            r24 = r24.textMuted;
            r23.color = r24;
            r22[3] = r23;
            r18.style = r22;
            r23 = r21[25];
            r22 = r23.get;
            r21 = r8.source;
            r21 = Reflect.apply(r22, r23, [r21]);
            if (!(r21 == r5)) { block = 2190; continue; }
            r22 = r8.source;
            r0 = 1;
            r21 = r22 + r0;
          case 2190:
            r18.children = r21;
            r17 = Reflect.apply(r20, r3, [r19, r18]);
          case 2200:
            r13.children = r17;
            r13 = Reflect.apply(r16, r3, [r14, r13]);
            r12[1] = r13;
            r9.children = r12;
            r14 = r8.source;
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r13 = r8.concat;
            r12 = "-";
            r8 = "c-";
            r8 = Reflect.apply(r13, r8, [r14, r12, r15]);
            r8 = Reflect.apply(r11, r3, [r10, r9, r8]);
            return r8;
        }
      }
    }, env);
  }

  // F24834 · pinnedRowCell
  function make24834(env) {
    return H.capture(function pinnedRowCell(arg1, arg2) {
    }, env);
  }

  // F24835 · renderHeaderCell
  function make24835(env) {
    return H.capture(function renderHeaderCell(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r12 = H.scope(env);
      r9 = arg1;
      r12[0] = r9;
      r13 = arguments[1];
      r2 = void 0;
      if (!(!(r13 === r2))) {
        r13 = false;
      }
      r4 = env;
      r5 = r4[6];
      r5 = r5.header;
      r15 = r5[r9];
      r5 = r4[22];
      r18 = null;
      if (r5) {
        r6 = r5.column;
        r18 = null;
        if (!(!(r6 === r9))) {
          r18 = r5.direction;
        }
      }
      r11 = env.p;
      r14 = r11[6];
      r7 = r14.jsxs;
      r10 = r11[3];
      r6 = r10.Pressable;
      r5 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityElementsHidden: null, importantForAccessibility: null, style: null, children: null};
      r12 = make32912(r12);
      r5.onPress = r12;
      r5.accessibilityLabel = r15;
      r1 = !r13;
      if (!(r13)) {
        r0 = 0;
        r1 = r9 === r0;
      }
      r5.accessibilityElementsHidden = r1;
      r16 = "auto";
      r12 = r16;
      if (!(r13)) {
        r0 = 0;
        r12 = r16;
        if (!(!(r9 === r0))) {
          r12 = "no-hide-descendants";
        }
      }
      r5.importantForAccessibility = r12;
      r16 = r11[31];
      r17 = r16.headerCell;
      r12 = [];
      r12[0] = r17;
      if (!(r13)) {
        r13 = {width: null};
        r17 = r4[11];
        r17 = r17[r9];
        r13.width = r17;
      } else {
        r13 = r16.cellFill;
      }
      r12[1] = r13;
      r5.style = r12;
      r12 = r14.jsx;
      r13 = r11[5];
      r11 = r13.default;
      r19 = r16.headerText;
      r17 = [];
      r17[0] = r19;
      r19 = r4[17];
      r21 = r19[r9];
      r20 = null;
      if (r21) {
        r20 = r16.numeric;
      }
      r17[1] = r20;
      r20 = r19[r9];
      r19 = null;
      if (r20) {
        r19 = r16.textRight;
      }
      r17[2] = r19;
      r20 = r4[1];
      if (!(r18)) {
        r21 = r20.textSecondary;
        r19 = r20;
      } else {
        r21 = r20.text;
        r19 = r20;
      }
      r4 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
      r20 = {color: null};
      r20.color = r21;
      r17[3] = r20;
      r4.style = r17;
      r4.children = r15;
      r11 = Reflect.apply(r12, r2, [r11, r4]);
      r4 = [];
      r4[0] = r11;
      r8 = null;
      if (r18) {
        r12 = r14.jsx;
        r11 = r10.View;
        r10 = {pointerEvents: "none", style: null, children: null};
        r15 = r16.sortMarkLayer;
        r10.style = r15;
        r15 = r14.jsx;
        r14 = r13.default;
        r13 = {style: null, children: null};
        r17 = r16.sortMark;
        r16 = [];
        r16[0] = r17;
        r17 = {color: null};
        r19 = r19.accent;
        r17.color = r19;
        r16[1] = r17;
        r13.style = r16;
        r16 = "↓";
        r17 = "asc";
        if (!(!(r18 === r17))) {
          r16 = "↑";
        }
        r13.children = r16;
        r13 = Reflect.apply(r15, r2, [r14, r13]);
        r10.children = r13;
        r8 = Reflect.apply(r12, r2, [r11, r10]);
      }
      r4[1] = r8;
      r5.children = r4;
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r4 = "h-";
      r4 = Reflect.apply(r8, r4, [r9]);
      r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F24836 · renderTotalCell
  function make24836(env) {
    return H.capture(function renderTotalCell(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      r10 = arguments[2];
      r2 = void 0;
      if (!(!(r10 === r2))) {
        r10 = false;
      }
      r16 = env;
      r4 = r16[24];
      r19 = null;
      r1 = r4 == r19;
      r18 = void 0;
      if (!(r1)) {
        r18 = r4.labelIndex;
      }
      r9 = arg2;
      r13 = env.p;
      r14 = r13[6];
      r7 = r14.jsx;
      r4 = r13[3];
      r6 = r4.View;
      r1 = !r10;
      if (!(r10)) {
        r0 = 0;
        r1 = r9 === r0;
      }
      r5 = {accessibilityElementsHidden: null, importantForAccessibility: null, style: null, children: null};
      r5.accessibilityElementsHidden = r1;
      r11 = "auto";
      r8 = r11;
      if (!(r10)) {
        r0 = 0;
        r8 = r11;
        if (!(!(r9 === r0))) {
          r8 = "no-hide-descendants";
        }
      }
      r5.importantForAccessibility = r8;
      r12 = r13[31];
      r11 = r12.cell;
      r8 = [];
      r8[0] = r11;
      if (!(r10)) {
        r10 = {width: null};
        r11 = r16[11];
        r11 = r11[r9];
        r10.width = r11;
      } else {
        r10 = r12.cellFill;
      }
      r8[1] = r10;
      r5.style = r8;
      r10 = r14.jsx;
      r8 = r4.View;
      r4 = r12.cellBody;
      r11 = [];
      r11[0] = r4;
      r20 = r16[17];
      r4 = r20[r9];
      r17 = null;
      if (r4) {
        r17 = r12.cellBodyRight;
      }
      r15 = arg1;
      r4 = {style: null, children: null};
      r11[1] = r17;
      r4.style = r11;
      r11 = null;
      if (r15) {
        r14 = r14.jsx;
        r13 = r13[5];
        r13 = r13.default;
        r21 = r16[35];
        r17 = [];
        r17[0] = r21;
        r22 = r20[r9];
        r21 = null;
        if (r22) {
          r21 = r12.numeric;
        }
        r17[1] = r21;
        r20 = r20[r9];
        r19 = null;
        if (r20) {
          r19 = r12.textRight;
        }
        r17[2] = r19;
        if (!(r9 === r18)) {
          r18 = r12.semibold;
        } else {
          r12 = {color: null};
          r19 = r16[1];
          r19 = r19.textMuted;
          r12.color = r19;
          r18 = r12;
        }
        r12 = {style: null, numberOfLines: null, children: null};
        r17[3] = r18;
        r12.style = r17;
        r3 = r16[7];
        r1 = 1;
        if (r3) {
          r1 = void 0;
        }
        r12.numberOfLines = r1;
        r12.children = r15;
        r11 = Reflect.apply(r14, r2, [r13, r12]);
      }
      r4.children = r11;
      r4 = Reflect.apply(r10, r2, [r8, r4]);
      r5.children = r4;
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r4 = "t-";
      r4 = Reflect.apply(r8, r4, [r9]);
      r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F24837 · renderRow
  function make24837(env) {
    return H.capture(function renderRow(arg1) {
    }, env);
  }

  // F24838 · isGroupRow
  function make24838(env) {
    return H.capture(function isGroupRow(arg1) {
    }, env);
  }

  // F24839 · onPress
  function make24839(env) {
    return H.capture(function onPress() {
      const value = env[33];
      return value("md");
    }, env);
  }

  // F24840 · style
  function make24840(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r2 = r0.pressed;
      r0 = env.p;
      r0 = r0[31];
      r1 = r0.exportButton;
      r0 = [];
      r0[0] = r1;
      r1 = {borderColor: null};
      r3 = env;
      r3 = r3[1];
      r4 = r3.border;
      r1.borderColor = r4;
      r0[1] = r1;
      r1 = null;
      if (r2) {
        r2 = {backgroundColor: null};
        r3 = r3.innerBlockBg;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F24841 · onPress
  function make24841(env) {
    return H.capture(function onPress() {
      const value = env[33];
      return value("csv");
    }, env);
  }

  // F24842 · style
  function make24842(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r2 = r0.pressed;
      r0 = env.p;
      r0 = r0[31];
      r1 = r0.exportButton;
      r0 = [];
      r0[0] = r1;
      r1 = {borderColor: null};
      r3 = env;
      r3 = r3[1];
      r4 = r3.border;
      r1.borderColor = r4;
      r0[1] = r1;
      r1 = null;
      if (r2) {
        r2 = {backgroundColor: null};
        r3 = r3.innerBlockBg;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F24843
  function make24843(env) {
    return H.capture(function fn24843(arg1, arg2) {
      const value = env[40];
      return value(arg2);
    }, env);
  }

  // F24844
  function make24844(env) {
    return H.capture(function fn24844(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      r13 = env;
      r5 = r13[43];
      if (!(typeof r5 === "function")) {
        r31 = "Trying to call a non-function";
        r5 = H.invalid(r31);
      }
      r6 = arg1;
      r5 = r13[6];
      r7 = r5.types;
      r8 = r7[0];
      r7 = "group";
      r7 = r8 === r7;
      if (r7) {
        r8 = r6.cells;
        r9 = r8[0];
        r8 = r9.trim;
        r9 = Reflect.apply(r8, r9, []);
        r8 = "";
        r7 = r9 !== r8;
      }
      if (r7) {
        r9 = r6.cells;
        r8 = r9.slice;
        r0 = 1;
        r10 = Reflect.apply(r8, r9, [r0]);
        r9 = r10.every;
        r2 = void 0;
        r8 = make32917(r2);
        r7 = Reflect.apply(r9, r10, [r8]);
      }
      if (!(r7)) {
        r7 = r13[42];
        if (!(typeof r7 === "function")) {
          r31 = "Trying to call a non-function";
          r7 = H.invalid(r31);
        }
        r12 = H.scope(env);
        r12[0] = r6;
        r7 = r5.details;
        r5 = r6.source;
        r18 = r7[r5];
        r5 = globalThis;
        r8 = H.globalValue("Array");
        r7 = r8.isArray;
        r7 = Reflect.apply(r7, r8, [r18]);
        if (!(r7)) {
          r2 = null;
          r1 = r18 !== r2;
          if (r1) {
            r2 = void 0;
            r1 = r18 !== r2;
          }
          if (r1) {
            r1 = typeof r18 === "object";
          }
        } else {
          r7 = r18.length;
          r0 = 0;
          r1 = r7 > r0;
        }
        r2 = r1;
        if (r2) {
          r8 = r13[28];
          r7 = r6.source;
          r7 = r8[r7];
          r3 = true;
          r2 = r7 === r3;
        }
        r15 = env.p;
        r7 = r15[6];
        r9 = r7.jsxs;
        r7 = r15[3];
        r8 = r7.View;
        r7 = r15[6];
        r17 = r7.jsxs;
        r10 = r15[3];
        if (!(r1)) {
          r14 = r10.View;
          r11 = {style: null, children: null};
          r7 = r15[31];
          r7 = r7.row;
          r16 = [];
          r16[0] = r7;
          r19 = {borderTopColor: null};
          r7 = r13[1];
          r20 = r7.border;
          r19.borderTopColor = r20;
          r16[1] = r19;
          r11.style = r16;
          r20 = r6.cells;
          r19 = r20.map;
          r16 = make32916(r12);
          r19 = Reflect.apply(r19, r20, [r16]);
          r16 = [];
          r16[0] = r19;
          r19 = r13[39];
          if (!(typeof r19 === "function")) {
            r31 = "Trying to call a non-function";
            r19 = H.invalid(r31);
          }
          r19 = r15[6];
          r23 = r19.jsx;
          r19 = r15[3];
          r19 = r19.Animated;
          r22 = r19.View;
          r21 = {style: null, children: null};
          r19 = r15[31];
          r19 = r19.pinnedCell;
          r20 = [];
          r20[0] = r19;
          r24 = {width: null, backgroundColor: null, borderRightColor: null, transform: null};
          r19 = r13[11];
          r19 = r19[0];
          r24.width = r19;
          r19 = r7.cardBg;
          r24.backgroundColor = r19;
          r19 = r7.border;
          r24.borderRightColor = r19;
          r26 = {translateX: null};
          r19 = r13[15];
          r26.translateX = r19;
          r25 = [];
          r25[0] = r26;
          r24.transform = r25;
          r20[1] = r24;
          r21.style = r20;
          r20 = r13[38];
          r28 = true;
          r29 = false;
          r30 = 0;
          r1 = void 0;
          r32 = void 0;
          r31 = r6;
          r20 = Reflect.apply(r20, r32, [r31, r30, r29, r28]);
          r21.children = r20;
          r25 = r6.source;
          r20 = H.globalValue("HermesInternal");
          r24 = r20.concat;
          r20 = "p-";
          r20 = Reflect.apply(r24, r20, [r25]);
          r20 = Reflect.apply(r23, r1, [r22, r21, r20]);
          r16[1] = r20;
          r11.children = r16;
          r11 = Reflect.apply(r17, r1, [r14, r11]);
        } else {
          r16 = r10.Pressable;
          r10 = {onPress: null, accessibilityRole: "button", accessibilityState: null, style: null, children: null};
          r14 = make32913(r12);
          r10.onPress = r14;
          r14 = {expanded: null};
          r14.expanded = r2;
          r10.accessibilityState = r14;
          r14 = make32914(r13);
          r10.style = r14;
          r20 = r6.cells;
          r14 = r20.map;
          r12 = make32915(r12);
          r12 = Reflect.apply(r14, r20, [r12]);
          r20 = [];
          r20[0] = r12;
          r12 = r13[39];
          if (!(typeof r12 === "function")) {
            r31 = "Trying to call a non-function";
            r12 = H.invalid(r31);
          }
          r12 = r15[6];
          r24 = r12.jsx;
          r12 = r15[3];
          r12 = r12.Animated;
          r23 = r12.View;
          r22 = {style: null, children: null};
          r12 = r15[31];
          r12 = r12.pinnedCell;
          r21 = [];
          r21[0] = r12;
          r25 = {width: null, backgroundColor: null, borderRightColor: null, transform: null};
          r12 = r13[11];
          r12 = r12[0];
          r25.width = r12;
          r12 = r13[1];
          r14 = r12.cardBg;
          r25.backgroundColor = r14;
          r14 = r12.border;
          r25.borderRightColor = r14;
          r27 = {translateX: null};
          r14 = r13[15];
          r27.translateX = r14;
          r26 = [];
          r26[0] = r27;
          r25.transform = r26;
          r21[1] = r25;
          r22.style = r21;
          r21 = r13[38];
          r30 = 0;
          r1 = void 0;
          r32 = void 0;
          r31 = r6;
          r29 = true;
          r28 = true;
          r21 = Reflect.apply(r21, r32, [r31, r30, r29, r28]);
          r22.children = r21;
          r26 = r6.source;
          r21 = H.globalValue("HermesInternal");
          r25 = r21.concat;
          r21 = "p-";
          r21 = Reflect.apply(r25, r21, [r26]);
          r21 = Reflect.apply(r24, r1, [r23, r22, r21]);
          r20[1] = r21;
          r10.children = r20;
          r11 = Reflect.apply(r17, r1, [r16, r10]);
          r19 = r14;
          r7 = r12;
        }
        r10 = [];
        r10[0] = r11;
        r11 = null;
        if (r2) {
          r12 = r15[6];
          r14 = r12.jsx;
          r12 = r15[3];
          r12 = r12.Animated;
          r12 = r12.View;
          r16 = r15[31];
          r17 = r16.detail;
          r16 = [];
          r16[0] = r17;
          r17 = {backgroundColor: null, borderTopColor: null, width: null, transform: null};
          r20 = r7.sunkenBg;
          r17.backgroundColor = r20;
          r7 = r7.border;
          r17.borderTopColor = r7;
          r20 = r13[10];
          r0 = 0;
          if (!(r20 > r0)) {
            r20 = r13[14];
          }
          r7 = {style: null, children: null};
          r17.width = r20;
          r20 = {translateX: null};
          r20.translateX = r19;
          r19 = [];
          r19[0] = r20;
          r17.transform = r19;
          r16[1] = r17;
          r7.style = r16;
          r16 = r15[6];
          r17 = r16.jsx;
          r16 = r15[30];
          r15 = {detail: null};
          r15.detail = r18;
          r2 = void 0;
          r15 = Reflect.apply(r17, r2, [r16, r15]);
          r7.children = r15;
          r11 = Reflect.apply(r14, r2, [r12, r7]);
        }
        r7 = {children: null};
        r10[1] = r11;
        r7.children = r10;
        r11 = r6.source;
        r5 = H.globalValue("HermesInternal");
        r10 = r5.concat;
        r5 = "row-";
        r5 = Reflect.apply(r10, r5, [r11]);
        r2 = void 0;
        r5 = Reflect.apply(r9, r2, [r8, r7, r5]);
      } else {
        r14 = env.p;
        r7 = r14[6];
        r9 = r7.jsx;
        r7 = r14[3];
        r8 = r7.View;
        r7 = {style: null, children: null};
        r10 = r14[31];
        r11 = r10.groupRow;
        r10 = [];
        r10[0] = r11;
        r11 = {borderTopColor: null};
        r16 = r13[1];
        r12 = r16.border;
        r11.borderTopColor = r12;
        r10[1] = r11;
        r7.style = r10;
        r10 = r14[6];
        r12 = r10.jsx;
        r10 = r14[5];
        r11 = r10.default;
        r10 = {style: null, numberOfLines: null, children: null};
        r14 = r14[31];
        r15 = r14.groupText;
        r14 = [];
        r14[0] = r15;
        r15 = {color: null};
        r16 = r16.textSecondary;
        r15.color = r16;
        r14[1] = r15;
        r10.style = r14;
        r1 = r13[7];
        r2 = 1;
        if (r1) {
          r2 = void 0;
        }
        r10.numberOfLines = r2;
        r13 = r6.cells;
        r13 = r13[0];
        r10.children = r13;
        r2 = void 0;
        r10 = Reflect.apply(r12, r2, [r11, r10]);
        r7.children = r10;
        r11 = r6.source;
        r6 = globalThis;
        r6 = H.globalValue("HermesInternal");
        r10 = r6.concat;
        r6 = "group-";
        r6 = Reflect.apply(r10, r6, [r11]);
        r5 = Reflect.apply(r9, r2, [r8, r7, r6]);
      }
      return r5;
    }, env);
  }

  // F24845
  function make24845(env) {
    return H.capture(function fn24845(arg1, arg2) {
      const value = env[41];
      return value(arg1, arg2);
    }, env);
  }

  // F24846 · onPress
  function make24846(env) {
    return H.capture(function onPress() {
      const value = env[27];
      const value2 = make32918(void 0);
      return value(value2);
    }, env);
  }

  // F32894
  function make32894(env) {
    return H.capture(function fn32894(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = globalThis;
      r1 = H.globalValue("Array");
      r0 = r1.isArray;
      r2 = env;
      r2 = r2[0];
      r1 = Reflect.apply(r0, r1, [r2]);
      r0 = r2;
      if (r1) {
        r1 = arg2;
        r0 = r2[r1];
      }
      return r0;
    }, env);
  }

  // F32895
  function make32895(env) {
    return H.capture(function fn32895(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_displayCellText = value4.displayCellText;
      const value5 = env[0];
      const value6 = env[1];
      return get_displayCellText(arg1, value5, value6);
    }, env);
  }

  // F32896
  function make32896(env) {
    return H.capture(function fn32896(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_displayCellNumber = value4.displayCellNumber;
      const value5 = env[0];
      return get_displayCellNumber(arg1, value5);
    }, env);
  }

  // F32897
  function make32897(env) {
    return H.capture(function fn32897(arg1) {
      var r0, r1, r2, r3;
      r1 = env.p;
      r1 = r1[0];
      r2 = r1.numbers;
      r1 = arg1;
      r1 = r1.source;
      r3 = r2[r1];
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = env;
        r2 = r2[0];
        r1 = r3[r2];
      }
      return r1;
    }, env);
  }

  // F32898
  function make32898(env) {
    return H.capture(function fn32898(arg1) {
      return arg1 !== void 0;
    }, env);
  }

  // F32899
  function make32899(env) {
    return H.capture(function fn32899(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F32900
  function make32900(env) {
    return H.capture(function fn32900(arg1) {
      const value = env[0];
      return arg1[value];
    }, env);
  }

  // F32901
  function make32901(env) {
    return H.capture(function fn32901(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_p = env.p;
      const value = get_p[27];
      const get_cells = arg2.cells;
      const value2 = env[0];
      const value3 = get_cells[value2];
      const value4 = value(value3);
      return Reflect.apply(get_max, global_Math, [arg1, value4]);
    }, env);
  }

  // F32902
  function make32902(env) {
    return H.capture(function fn32902(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F32903
  function make32903(env) {
    return H.capture(function fn32903(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r3 = arg2;
      r2[0] = r3;
      r0 = 100;
      r4 = "bar";
      r3 = arg1;
      if (!(!(r3 === r4))) {
        r4 = env;
        r3 = env.p;
        r3 = r3[24];
        r4 = r4[6];
        r5 = r4.rows;
        r4 = r5.map;
        r2 = make37050(r2);
        r2 = Reflect.apply(r4, r5, [r2]);
        r1 = void 0;
        r0 = Reflect.apply(r3, r1, [r2]);
      }
      return r0;
    }, env);
  }

  // F32904
  function make32904(env) {
    return H.capture(function fn32904(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg2;
      r2 = env;
      r2 = r2[6];
      r3 = r2.types;
      r5 = r3[r4];
      r3 = "num";
      r0 = true;
      if (!(r5 === r3)) {
        r3 = "delta";
        r0 = true;
        if (!(r5 === r3)) {
          r3 = "bar";
          r0 = true;
          if (!(r5 === r3)) {
            r3 = "ring";
            r0 = true;
            if (!(r5 === r3)) {
              r3 = env.p;
              r3 = r3[16];
              r6 = r2.rows;
              r5 = r6.map;
              r1 = void 0;
              r2 = make24798(r1);
              r2 = Reflect.apply(r5, r6, [r2]);
              r0 = Reflect.apply(r3, r1, [r2, r4]);
            }
          }
        }
      }
      return r0;
    }, env);
  }

  // F32905
  function make32905(env) {
    return H.capture(function fn32905(arg1) {
      const get_cells = arg1.cells;
      const get_some = get_cells.some;
      const value = make37051(env);
      return Reflect.apply(get_some, get_cells, [value]);
    }, env);
  }

  // F32906
  function make32906(env) {
    return H.capture(function fn32906(arg1, arg2) {
      const value = env[0];
      const get_set = value.set;
      const get_source = arg1.source;
      const value2 = arg2 + 1;
      return Reflect.apply(get_set, value, [get_source, value2]);
    }, env);
  }

  // F32907
  function make32907(env) {
    return H.capture(function fn32907(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const value3 = arg1[value2];
      const value4 = !value3;
      H.own(value, value2, value4, true);
      return value;
    }, env);
  }

  // F32908
  function make32908(env) {
    return H.capture(function fn32908() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[32];
      r2 = r1.current;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1.current;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32909
  function make32909(env) {
    return H.capture(function fn32909(arg1) {
      return arg1.cells;
    }, env);
  }

  // F32910
  function make32910(env) {
    return H.capture(function fn32910() {
      const value = env[31];
      return value(null);
    }, env);
  }

  // F32911
  function make32911(env) {
    return H.capture(function fn32911(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r1 = arg1;
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r2 = env.p;
        r1 = r2[20];
      }
      r2 = env;
      if (r1) {
        r3 = r1.column;
        r5 = r2[0];
        if (!(!(r3 === r5))) {
          r7 = r1.direction;
          r6 = "asc";
          r1 = null;
          r4 = r6;
          if (!(r7 === r1)) {
            r3 = null;
            if (!(!(r7 === r6))) {
              r3 = "desc";
            }
            r4 = r3;
          }
          r1 = null;
          if (!(r4 === r1)) {
            r3 = {column: null, direction: null};
            r3.column = r5;
            r3.direction = r4;
            r1 = r3;
          }
          return r1;
        }
      }
      r1 = {column: null, direction: "asc"};
      r2 = r2[0];
      r1.column = r2;
      return r1;
    }, env);
  }

  // F32912 · onPress
  function make32912(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[34];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F32913 · onPress
  function make32913(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[30];
      const value2 = env[0];
      const get_source = value2.source;
      return value(get_source);
    }, env);
  }

  // F32914 · style
  function make32914(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r2 = r0.pressed;
      r0 = env.p;
      r0 = r0[31];
      r1 = r0.row;
      r0 = [];
      r0[0] = r1;
      r1 = {borderTopColor: null};
      r3 = env;
      r3 = r3[1];
      r4 = r3.border;
      r1.borderTopColor = r4;
      r0[1] = r1;
      r1 = null;
      if (r2) {
        r2 = {backgroundColor: null};
        r3 = r3.innerBlockBg;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F32915
  function make32915(env) {
    return H.capture(function fn32915(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[38];
      const value2 = env[0];
      const value3 = arg2 === 0;
      return value(value2, arg2, value3);
    }, env);
  }

  // F32916
  function make32916(env) {
    return H.capture(function fn32916(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[38];
      const value2 = env[0];
      return value(value2, arg2);
    }, env);
  }

  // F32917
  function make32917(env) {
    return H.capture(function fn32917(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      return value === "";
    }, env);
  }

  // F32918
  function make32918(env) {
    return H.capture(function fn32918(arg1) {
      return !arg1;
    }, env);
  }

  // F37050
  function make37050(env) {
    return H.capture(function fn37050(arg1) {
      const get_cells = arg1.cells;
      const value = env[0];
      return get_cells[value];
    }, env);
  }

  // F37051
  function make37051(env) {
    return H.capture(function fn37051(arg1) {
      const get_toLowerCase = arg1.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg1, []);
      const get_includes = value.includes;
      const value2 = env[0];
      return Reflect.apply(get_includes, value, [value2]);
    }, env);
  }

  return make2005(void 0);
};
