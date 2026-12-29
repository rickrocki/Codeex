// Metro 3007 · TransferLedgerCard
module.exports = function(H) {
  // F3008
  function make3008(env) {
    return H.capture(function module3007(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[14] = make19167(scope);
      scope[15] = make19168(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make19169(scope);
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
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      scope[8] = 96;
      scope[9] = 16;
      scope[10] = 40;
      const global_Math = H.globalValue("Math");
      const get_PI = global_Math.PI;
      const value16 = 2 * get_PI;
      const value17 = value16 * 40;
      scope[11] = value17;
      const value18 = {circumference: null, stroke: 16, gap: 12};
      value18.circumference = value17;
      scope[12] = value18;
      const value19 = ["primary", "accent", "warn", "textMuted"];
      scope[13] = value19;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value20 = {card: null, titleRow: null, cardTitle: null, clearAction: null, ringWrap: null, ringCenter: null, ringTotal: null, ringRow: null, legend: null, legendRow: null, dot: null, legendName: null, legendValue: null, lineRow: null, detailBlock: null, detailGroup: null, detailGroupTitle: null, detailRow: null, detailName: null, detailTrack: null, detailFill: null, detailValue: null, dayBlock: null, note: null};
      const value21 = {paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, gap: 10};
      value20.card = value21;
      const value22 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between"};
      value20.titleRow = value22;
      const value23 = {fontSize: 15, fontWeight: "600"};
      value20.cardTitle = value23;
      const value24 = {fontSize: 13};
      value20.clearAction = value24;
      const value25 = {width: 96, height: 96, alignItems: "center", justifyContent: "center"};
      value20.ringWrap = value25;
      const value26 = {position: "absolute", alignItems: "center", justifyContent: "center"};
      value20.ringCenter = value26;
      const value27 = {fontSize: 14, fontWeight: "600"};
      value20.ringTotal = value27;
      const value28 = {flexDirection: "row", alignItems: "center", gap: 14};
      value20.ringRow = value28;
      const value29 = {flex: 1, gap: 4};
      value20.legend = value29;
      const value30 = {flexDirection: "row", alignItems: "center", gap: 6};
      value20.legendRow = value30;
      const value31 = {width: 9, height: 9, borderRadius: 5};
      value20.dot = value31;
      const value32 = {flex: 1, fontSize: 13};
      value20.legendName = value32;
      const value33 = {fontSize: 13, fontVariant: null};
      const value34 = ["tabular-nums"];
      value33.fontVariant = value34;
      value20.legendValue = value33;
      const value35 = {fontSize: 11};
      value20.lineRow = value35;
      const value36 = {gap: 5, marginTop: 4};
      value20.detailBlock = value36;
      const value37 = {gap: 5};
      value20.detailGroup = value37;
      const value38 = {fontSize: 11, marginTop: 4};
      value20.detailGroupTitle = value38;
      const value39 = {flexDirection: "row", alignItems: "center", gap: 8};
      value20.detailRow = value39;
      const value40 = {width: 96, fontSize: 12};
      value20.detailName = value40;
      const value41 = {flex: 1, height: 8, borderRadius: 4, overflow: "hidden"};
      value20.detailTrack = value41;
      const value42 = {height: 8, borderRadius: 4};
      value20.detailFill = value42;
      const value43 = {width: 60, fontSize: 12, textAlign: "right", fontVariant: null};
      const value44 = ["tabular-nums"];
      value43.fontVariant = value44;
      value20.detailValue = value43;
      const value45 = {gap: 5, marginTop: 6};
      value20.dayBlock = value45;
      const value46 = {fontSize: 11};
      value20.note = value46;
      const value47 = Reflect.apply(get_create, get_StyleSheet, [value20]);
      scope[16] = value47;
      return void 0;
    }, env);
  }

  // F19167 · SliceRing
  function make19167(env) {
    return H.capture(function SliceRing(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r22 = H.scope(env);
            r7 = arg1;
            r13 = r5[0];
            r4 = r5[1];
            r6 = r4[8];
            r1 = void 0;
            r6 = Reflect.apply(r13, r1, [r6]);
            r6 = r6.c;
            r0 = 35;
            r6 = Reflect.apply(r6, r1, [r0]);
            r24 = r7.slices;
            r22[0] = r24;
            r9 = r7.total;
            r14 = r7.colors;
            r22[1] = r14;
            r7 = r6[0];
            if (!(r7 === r14)) { block = 126; continue; }
            r7 = r6[1];
            if (!(r7 === r24)) { block = 126; continue; }
            r7 = r6[2];
            if (!(r7 === r9)) { block = 126; continue; }
            r19 = r6[3];
            r10 = r6[4];
            r18 = r6[5];
            r17 = r6[6];
            r16 = r6[7];
            r15 = r6[8];
            r12 = r6[9];
            r8 = r6[10];
            block = 486; continue;
          case 126:
            r7 = r4[9];
            r7 = Reflect.apply(r13, r1, [r7]);
            r20 = r7.ringArcs;
            r11 = r24.map;
            r7 = r5[15];
            r11 = Reflect.apply(r11, r24, [r7]);
            r7 = r5[12];
            r26 = Reflect.apply(r20, r1, [r11, r9, r7]);
            r7 = r5[4];
            r11 = r7.View;
            r7 = r5[16];
            r23 = r7.ringWrap;
            r25 = r5[5];
            r7 = r25.default;
            r2 = r5[8];
            r20 = globalThis;
            r20 = H.globalValue("HermesInternal");
            r27 = r20.concat;
            r21 = " ";
            r20 = "0 0 ";
            r20 = Reflect.apply(r27, r20, [r2, r21, r2]);
            r27 = r6[11];
            r21 = r14.border;
            if (!(r27 === r21)) { block = 247; continue; }
            r21 = r6[12];
            block = 325; continue;
          case 247:
            r27 = r5[7];
            r28 = r27.jsx;
            r27 = r25.Circle;
            r25 = {cx: 48, cy: 48, r: null, stroke: null, strokeWidth: null, fill: "none"};
            r3 = r5[10];
            r25.r = r3;
            r29 = r14.border;
            r25.stroke = r29;
            r3 = r5[9];
            r25.strokeWidth = r3;
            r25 = Reflect.apply(r28, r1, [r27, r25]);
            r27 = r14.border;
            r0 = 11;
            r6[r0] = r27;
            r0 = 12;
            r6[r0] = r25;
            r21 = r25;
          case 325:
            r25 = r6[13];
            if (!(r25 === r14)) { block = 347; continue; }
            r25 = r6[14];
            if (!(r25 === r24)) { block = 347; continue; }
            r25 = r6[15];
            block = 376; continue;
          case 347:
            r22 = make30297(r22);
            r0 = 13;
            r6[r0] = r14;
            r0 = 14;
            r6[r0] = r24;
            r0 = 15;
            r6[r0] = r22;
            r25 = r22;
          case 376:
            r22 = r26.map;
            r22 = Reflect.apply(r22, r26, [r25]);
            r0 = 0;
            r6[r0] = r14;
            r0 = 1;
            r6[r0] = r24;
            r0 = 2;
            r6[r0] = r9;
            r0 = 3;
            r6[r0] = r7;
            r0 = 4;
            r6[r0] = r11;
            r0 = 5;
            r6[r0] = r2;
            r0 = 6;
            r6[r0] = r2;
            r0 = 7;
            r6[r0] = r20;
            r0 = 8;
            r6[r0] = r21;
            r0 = 9;
            r6[r0] = r22;
            r0 = 10;
            r6[r0] = r23;
            r8 = r23;
            r12 = r22;
            r15 = r21;
            r16 = r20;
            r17 = r2;
            r18 = r17;
            r10 = r11;
            r19 = r7;
          case 486:
            r7 = r6[16];
            if (!(r7 === r19)) { block = 540; continue; }
            r7 = r6[17];
            if (!(r7 === r18)) { block = 540; continue; }
            r7 = r6[18];
            if (!(r7 === r17)) { block = 540; continue; }
            r7 = r6[19];
            if (!(r7 === r16)) { block = 540; continue; }
            r7 = r6[20];
            if (!(r7 === r15)) { block = 540; continue; }
            r7 = r6[21];
            if (!(r7 === r12)) { block = 540; continue; }
            r7 = r6[22];
            block = 645; continue;
          case 540:
            r11 = r5[7];
            r20 = r11.jsxs;
            r11 = {width: null, height: null, viewBox: null, children: null};
            r11.width = r18;
            r11.height = r17;
            r11.viewBox = r16;
            r21 = [];
            r21[0] = r15;
            r21[1] = r12;
            r11.children = r21;
            r11 = Reflect.apply(r20, r1, [r19, r11]);
            r0 = 16;
            r6[r0] = r19;
            r0 = 17;
            r6[r0] = r18;
            r0 = 18;
            r6[r0] = r17;
            r0 = 19;
            r6[r0] = r16;
            r0 = 20;
            r6[r0] = r15;
            r0 = 21;
            r6[r0] = r12;
            r0 = 22;
            r6[r0] = r11;
            r7 = r11;
          case 645:
            r12 = r6[23];
            r11 = r14.text;
            if (!(r12 === r11)) { block = 664; continue; }
            r12 = r6[24];
            block = 723; continue;
          case 664:
            r11 = r5[16];
            r15 = r11.ringTotal;
            r11 = [];
            r11[0] = r15;
            r15 = {color: null};
            r16 = r14.text;
            r15.color = r16;
            r11[1] = r15;
            r14 = r14.text;
            r0 = 23;
            r6[r0] = r14;
            r0 = 24;
            r6[r0] = r11;
            r12 = r11;
          case 723:
            r11 = r6[25];
            if (!(r11 === r9)) { block = 737; continue; }
            r11 = r6[26];
            block = 774; continue;
          case 737:
            r4 = r4[10];
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.formatBytesMB;
            r4 = Reflect.apply(r4, r1, [r9]);
            r0 = 25;
            r6[r0] = r9;
            r0 = 26;
            r6[r0] = r4;
            r11 = r4;
          case 774:
            r4 = r6[27];
            if (!(r4 === r12)) { block = 796; continue; }
            r4 = r6[28];
            if (!(r4 === r11)) { block = 796; continue; }
            r9 = r6[29];
            block = 910; continue;
          case 796:
            r15 = r5[7];
            r14 = r15.jsx;
            r4 = r5[4];
            r13 = r4.View;
            r4 = {style: null, pointerEvents: "none", children: null};
            r16 = r5[16];
            r16 = r16.ringCenter;
            r4.style = r16;
            r17 = r15.jsx;
            r15 = r5[6];
            r16 = r15.default;
            r15 = {style: null, scaleFont: false, children: null};
            r15.style = r12;
            r15.children = r11;
            r15 = Reflect.apply(r17, r1, [r16, r15]);
            r4.children = r15;
            r4 = Reflect.apply(r14, r1, [r13, r4]);
            r0 = 27;
            r6[r0] = r12;
            r0 = 28;
            r6[r0] = r11;
            r0 = 29;
            r6[r0] = r4;
            r9 = r4;
          case 910:
            r4 = r6[30];
            if (!(r4 === r10)) { block = 948; continue; }
            r4 = r6[31];
            if (!(r4 === r9)) { block = 948; continue; }
            r4 = r6[32];
            if (!(r4 === r8)) { block = 948; continue; }
            r4 = r6[33];
            if (!(r4 === r7)) { block = 948; continue; }
            r4 = r6[34];
            block = 1027; continue;
          case 948:
            r5 = r5[7];
            r11 = r5.jsxs;
            r5 = {style: null, children: null};
            r5.style = r8;
            r12 = [];
            r12[0] = r7;
            r12[1] = r9;
            r5.children = r12;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 30;
            r6[r0] = r10;
            r0 = 31;
            r6[r0] = r9;
            r0 = 32;
            r6[r0] = r8;
            r0 = 33;
            r6[r0] = r7;
            r0 = 34;
            r6[r0] = r5;
            r4 = r5;
          case 1027:
            return r4;
        }
      }
    }, env);
  }

  // F19168 · _temp
  function make19168(env) {
    return H.capture(function _temp(arg1) {
      return arg1.bytes;
    }, env);
  }

  // F19169 · TransferLedgerCard
  function make19169(env) {
    return H.capture(function TransferLedgerCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, step;
      r23 = env;
      r21 = H.scope(env);
      r4 = arg1;
      r6 = r4.deviceId;
      r21[0] = r6;
      r4 = r4.days;
      r21[1] = r4;
      r1 = void 0;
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
      r5 = make30298(r21);
      r21[12] = r5;
      r5 = make30299(r21);
      r21[13] = r5;
      r25 = r23[0];
      r24 = r23[1];
      r5 = r24[11];
      r5 = Reflect.apply(r25, r1, [r5]);
      r5 = r5.useT;
      r12 = Reflect.apply(r5, r1, []);
      r21[2] = r12;
      r5 = r24[12];
      r5 = Reflect.apply(r25, r1, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r1, []);
      r14 = r5.colors;
      r21[3] = r14;
      r5 = r24[13];
      r5 = Reflect.apply(r25, r1, [r5]);
      r5 = r5.useDialog;
      r5 = Reflect.apply(r5, r1, []);
      r5 = r5.confirm;
      r21[4] = r5;
      r5 = r23[3];
      r8 = r5.useState;
      r7 = r24[14];
      r7 = Reflect.apply(r25, r1, [r7]);
      r7 = r7.emptyTransferLedger;
      r7 = Reflect.apply(r7, r1, []);
      r7 = Reflect.apply(r8, r1, [r7]);
      r10 = r7;
      r8 = H.begin(r10);
      r7 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r9;
      }
      r21[5] = r7;
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r1;
        r9 = void 0;
        r2 = r3;
        if (!(r3)) {
          r9 = r10;
          r2 = r3;
        }
      }
      r21[6] = r9;
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = r5.useState;
      r2 = false;
      r9 = Reflect.apply(r8, r1, [r2]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r2 = r11 === r1;
      r26 = void 0;
      if (!(r2)) {
        r26 = r9;
      }
      r21[7] = r26;
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r1;
        r9 = void 0;
        r2 = r3;
        if (!(r3)) {
          r9 = r10;
          r2 = r3;
        }
      }
      r21[8] = r9;
      if (!(r2)) {
        H.close(r8, false);
      }
      r9 = r5.useEffect;
      r8 = [];
      r8[0] = r6;
      r6 = make30300(r21);
      r6 = Reflect.apply(r9, r1, [r6, r8]);
      r6 = r5.useMemo;
      r5 = [];
      r5[0] = r7;
      r5[1] = r4;
      r4 = make30301(r21);
      r22 = Reflect.apply(r6, r1, [r4, r5]);
      r21[9] = r22;
      r4 = r22.totalBytes;
      r0 = 0;
      r2 = r4 > r0;
      r4 = make30302(r21);
      r21[10] = r4;
      r6 = r22.daily;
      r5 = r6.reduce;
      r4 = make30303(r1);
      r4 = Reflect.apply(r5, r6, [r4, r0]);
      r21[11] = r4;
      r9 = r23[7];
      r6 = r9.jsxs;
      r18 = r23[4];
      r5 = r18.View;
      r4 = {style: null, children: null};
      r11 = r23[16];
      r7 = r11.card;
      r4.style = r7;
      r13 = r9.jsxs;
      r10 = r18.View;
      r7 = {style: null, children: null};
      r8 = r11.titleRow;
      r7.style = r8;
      r17 = r9.jsx;
      r8 = r23[6];
      r16 = r8.default;
      r15 = {style: null, children: null};
      r20 = r11.cardTitle;
      r19 = [];
      r19[0] = r20;
      r20 = {color: null};
      r27 = r14.text;
      r20.color = r27;
      r19[1] = r20;
      r15.style = r19;
      r19 = "netdiag.transfer.title";
      r19 = Reflect.apply(r12, r1, [r19]);
      r15.children = r19;
      r16 = Reflect.apply(r17, r1, [r16, r15]);
      r15 = [];
      r15[0] = r16;
      r16 = null;
      if (r2) {
        r20 = r9.jsx;
        r19 = r18.Pressable;
        r17 = {onPress: null, disabled: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, children: null};
        r27 = make30304(r21);
        r17.onPress = r27;
        r17.disabled = r26;
        r29 = "netdiag.transfer.clear";
        r26 = Reflect.apply(r12, r1, [r29]);
        r17.accessibilityLabel = r26;
        r28 = r9.jsx;
        r27 = r8.default;
        r26 = {style: null, children: null};
        r31 = r11.clearAction;
        r30 = [];
        r30[0] = r31;
        r31 = {color: null};
        r32 = r14.primary;
        r31.color = r32;
        r30[1] = r31;
        r26.style = r30;
        r29 = Reflect.apply(r12, r1, [r29]);
        r26.children = r29;
        r26 = Reflect.apply(r28, r1, [r27, r26]);
        r17.children = r26;
        r16 = Reflect.apply(r20, r1, [r19, r17]);
      }
      r15[1] = r16;
      r7.children = r15;
      r10 = Reflect.apply(r13, r1, [r10, r7]);
      r7 = [];
      r7[0] = r10;
      if (!(r2)) {
        r15 = r9.jsx;
        r13 = r8.default;
        r10 = {style: null, children: null};
        r17 = r11.note;
        r16 = [];
        r16[0] = r17;
        r17 = {color: null};
        r19 = r14.textMuted;
        r17.color = r19;
        r16[1] = r17;
        r10.style = r16;
        r16 = "netdiag.transfer.empty";
        r16 = Reflect.apply(r12, r1, [r16]);
        r10.children = r16;
        r10 = Reflect.apply(r15, r1, [r13, r10]);
      } else {
        r16 = r9.jsxs;
        r15 = r9.Fragment;
        r13 = {children: null};
        r20 = r9.jsxs;
        r19 = r18.View;
        r17 = {style: null, children: null};
        r26 = r11.ringRow;
        r17.style = r26;
        r27 = r9.jsx;
        r26 = r23[14];
        r23 = {slices: null, total: null, colors: null};
        r28 = r22.categories;
        r23.slices = r28;
        r28 = r22.totalBytes;
        r23.total = r28;
        r23.colors = r14;
        r26 = Reflect.apply(r27, r1, [r26, r23]);
        r23 = [];
        r23[0] = r26;
        r28 = r9.jsxs;
        r27 = r18.View;
        r26 = {style: null, children: null};
        r29 = r11.legend;
        r26.style = r29;
        r31 = r22.categories;
        r30 = r31.map;
        r29 = make30305(r21);
        r30 = Reflect.apply(r30, r31, [r29]);
        r29 = [];
        r29[0] = r30;
        r32 = r22.lines;
        r31 = r32.map;
        r30 = make30306(r21);
        r30 = Reflect.apply(r31, r32, [r30]);
        r29[1] = r30;
        r32 = r22.nets;
        r31 = r32.map;
        r30 = make30307(r21);
        r30 = Reflect.apply(r31, r32, [r30]);
        r29[2] = r30;
        r26.children = r29;
        r26 = Reflect.apply(r28, r1, [r27, r26]);
        r23[1] = r26;
        r17.children = r23;
        r19 = Reflect.apply(r20, r1, [r19, r17]);
        r17 = [];
        r17[0] = r19;
        r23 = r9.jsx;
        r20 = r18.View;
        r19 = {style: null, children: null};
        r26 = r11.detailBlock;
        r19.style = r26;
        r24 = r24[14];
        r24 = Reflect.apply(r25, r1, [r24]);
        r26 = r24.TRANSFER_CATEGORIES;
        r25 = r26.map;
        r24 = make30308(r21);
        r24 = Reflect.apply(r25, r26, [r24]);
        r19.children = r24;
        r19 = Reflect.apply(r23, r1, [r20, r19]);
        r17[1] = r19;
        r20 = r9.jsx;
        r19 = r18.View;
        r18 = {style: null, children: null};
        r23 = r11.dayBlock;
        r18.style = r23;
        r23 = r22.daily;
        r22 = r23.map;
        r21 = make30309(r21);
        r21 = Reflect.apply(r22, r23, [r21]);
        r18.children = r21;
        r18 = Reflect.apply(r20, r1, [r19, r18]);
        r17[2] = r18;
        r13.children = r17;
        r10 = Reflect.apply(r16, r1, [r15, r13]);
      }
      r7[1] = r10;
      r15 = r9.jsx;
      r13 = r8.default;
      r10 = {style: null, children: null};
      r17 = r11.note;
      r16 = [];
      r16[0] = r17;
      r17 = {color: null};
      r18 = r14.textMuted;
      r17.color = r18;
      r16[1] = r17;
      r10.style = r16;
      r16 = "netdiag.transfer.detailNote";
      r16 = Reflect.apply(r12, r1, [r16]);
      r10.children = r16;
      r10 = Reflect.apply(r15, r1, [r13, r10]);
      r7[2] = r10;
      r10 = r9.jsx;
      r9 = r8.default;
      r8 = {style: null, children: null};
      r13 = r11.note;
      r11 = [];
      r11[0] = r13;
      r13 = {color: null};
      r14 = r14.textMuted;
      r13.color = r14;
      r11[1] = r13;
      r8.style = r11;
      r11 = "netdiag.transfer.privacy";
      r11 = Reflect.apply(r12, r1, [r11]);
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[3] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F30297 · _t
  function make30297(env) {
    return H.capture(function _t(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r8 = arg1;
      r3 = r8.visible;
      r2 = null;
      if (r3) {
        r3 = env;
        r7 = arg2;
        r10 = env.p;
        r4 = r10[7];
        r6 = r4.jsx;
        r4 = r10[5];
        r5 = r4.Circle;
        r4 = {cx: 48, cy: 48, r: null, stroke: null, strokeWidth: null, strokeDasharray: null, strokeDashoffset: null, fill: "none"};
        r1 = r10[10];
        r4.r = r1;
        r11 = r3[1];
        r12 = r10[13];
        r9 = r12.length;
        r9 = r7 % r9;
        r9 = r12[r9];
        r9 = r11[r9];
        r4.stroke = r9;
        r9 = r8.strokeWidth;
        r4.strokeWidth = r9;
        r11 = r8.length;
        r9 = [];
        r9[0] = r11;
        r1 = r10[11];
        r10 = r8.length;
        r0 = r1 - r10;
        r9[1] = r0;
        r4.strokeDasharray = r9;
        r8 = r8.offset;
        r4.strokeDashoffset = r8;
        r3 = r3[0];
        r3 = r3[r7];
        r3 = r3.key;
        r1 = void 0;
        r2 = Reflect.apply(r6, r1, [r5, r4, r3]);
      }
      return r2;
    }, env);
  }

  // F30298 · onClear
  function make30298(env) {
    return H.capture(function onClear() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F30299 · _onClear
  function make30299(env) {
    return H.capture(function _onClear() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make35808(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F30300
  function make30300(env) {
    return H.capture(function fn30300() {
      const scope = H.scope(env);
      scope[0] = true;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_readDeviceTransferLedger = value4.readDeviceTransferLedger;
      const value5 = env[0];
      const value6 = get_readDeviceTransferLedger(value5);
      const get_then = value6.then;
      const value7 = make35809(scope);
      Reflect.apply(get_then, value6, [value7]);
      return make35810(scope);
    }, env);
  }

  // F30301
  function make30301(env) {
    return H.capture(function fn30301() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_buildTransferReport = value4.buildTransferReport;
      const value5 = env[5];
      const value6 = env[1];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value7 = Reflect.apply(get_now, global_Date, []);
      return get_buildTransferReport(value5, value6, value7);
    }, env);
  }

  // F30302 · detailName
  function make30302(env) {
    return H.capture(function detailName(arg1) {
    }, env);
  }

  // F30303
  function make30303(env) {
    return H.capture(function fn30303(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_bytes = arg2.bytes;
      return Reflect.apply(get_max, global_Math, [arg1, get_bytes]);
    }, env);
  }

  // F30304 · onPress
  function make30304(env) {
    return H.capture(function onPress() {
      const value = env[12];
      value();
      return void 0;
    }, env);
  }

  // F30305
  function make30305(env) {
    return H.capture(function fn30305(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_View = value2.View;
      const value3 = {style: null, accessibilityRole: "text", children: null};
      const value4 = get_p[16];
      const get_legendRow = value4.legendRow;
      value3.style = get_legendRow;
      const get_jsx = value.jsx;
      const get_View2 = value2.View;
      const value5 = {style: null};
      const get_dot = value4.dot;
      const value6 = [];
      value6[0] = get_dot;
      const value7 = {backgroundColor: null};
      const value8 = env[3];
      const value9 = get_p[13];
      const get_length = value9.length;
      const value10 = arg2 % get_length;
      const value11 = value9[value10];
      const value12 = value8[value11];
      value7.backgroundColor = value12;
      value6[1] = value7;
      value5.style = value6;
      const value13 = get_jsx(get_View2, value5);
      const value14 = [];
      value14[0] = value13;
      const get_jsx2 = value.jsx;
      const value15 = get_p[6];
      const get_default = value15.default;
      const value16 = {style: null, numberOfLines: 1, children: null};
      const get_legendName = value4.legendName;
      const value17 = [];
      value17[0] = get_legendName;
      const value18 = {color: null};
      const get_textSecondary = value8.textSecondary;
      value18.color = get_textSecondary;
      value17[1] = value18;
      value16.style = value17;
      const value19 = env[2];
      const get_key = arg1.key;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value20 = Reflect.apply(get_concat, "netdiag.transfer.cat.", [get_key]);
      const value21 = value19(value20);
      value16.children = value21;
      const value22 = get_jsx2(get_default, value16);
      value14[1] = value22;
      const get_jsx3 = value.jsx;
      const get_default2 = value15.default;
      const value23 = {style: null, scaleFont: false, children: null};
      const get_legendValue = value4.legendValue;
      const value24 = [];
      value24[0] = get_legendValue;
      const value25 = {color: null};
      const get_text = value8.text;
      value25.color = get_text;
      value24[1] = value25;
      value23.style = value24;
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const get_share = arg1.share;
      const value26 = get_share * 100;
      const value27 = Reflect.apply(get_round, global_Math, [value26]);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value28 = Reflect.apply(get_concat2, "", [value27, "%"]);
      value23.children = value28;
      const value29 = get_jsx3(get_default2, value23);
      value14[2] = value29;
      value3.children = value14;
      const get_key2 = arg1.key;
      return get_jsxs(get_View, value3, get_key2);
    }, env);
  }

  // F30306
  function make30306(env) {
    return H.capture(function fn30306(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[6];
      const get_default = value2.default;
      const value3 = {style: null, scaleFont: false, children: null};
      const value4 = get_p[16];
      const get_lineRow = value4.lineRow;
      const value5 = [];
      value5[0] = get_lineRow;
      const value6 = {color: null};
      const value7 = env[3];
      const get_textMuted = value7.textMuted;
      value6.color = get_textMuted;
      value5[1] = value6;
      value3.style = value5;
      const value8 = env[2];
      const get_key = arg1.key;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "netdiag.transfer.line.", [get_key]);
      const value10 = value8(value9);
      const value11 = get_p[0];
      const value12 = get_p[1];
      const value13 = value12[10];
      const value14 = value11(value13);
      const get_formatBytesMB = value14.formatBytesMB;
      const get_bytes = arg1.bytes;
      const value15 = get_formatBytesMB(get_bytes);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value16 = Reflect.apply(get_concat2, "", [value10, " ", value15]);
      value3.children = value16;
      const get_key2 = arg1.key;
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      const value17 = Reflect.apply(get_concat3, "line-", [get_key2]);
      return get_jsx(get_default, value3, value17);
    }, env);
  }

  // F30307
  function make30307(env) {
    return H.capture(function fn30307(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[6];
      const get_default = value2.default;
      const value3 = {style: null, scaleFont: false, children: null};
      const value4 = get_p[16];
      const get_lineRow = value4.lineRow;
      const value5 = [];
      value5[0] = get_lineRow;
      const value6 = {color: null};
      const value7 = env[3];
      const get_textMuted = value7.textMuted;
      value6.color = get_textMuted;
      value5[1] = value6;
      value3.style = value5;
      const value8 = env[2];
      const get_key = arg1.key;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "netdiag.transfer.net.", [get_key]);
      const value10 = value8(value9);
      const value11 = get_p[0];
      const value12 = get_p[1];
      const value13 = value12[10];
      const value14 = value11(value13);
      const get_formatBytesMB = value14.formatBytesMB;
      const get_bytes = arg1.bytes;
      const value15 = get_formatBytesMB(get_bytes);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value16 = Reflect.apply(get_concat2, "", [value10, " ", value15]);
      value3.children = value16;
      const get_key2 = arg1.key;
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      const value17 = Reflect.apply(get_concat3, "net-", [get_key2]);
      return get_jsx(get_default, value3, value17);
    }, env);
  }

  // F30308
  function make30308(env) {
    return H.capture(function fn30308(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r7 = env;
      r2 = H.scope(env);
      r5 = arg1;
      r2[0] = r5;
      r3 = r7[9];
      r4 = r3.details;
      r3 = r4.filter;
      r2 = make35811(r2);
      r9 = Reflect.apply(r3, r4, [r2]);
      r2 = r9.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r6 = env.p;
        r8 = r6[7];
        r4 = r8.jsxs;
        r2 = r6[4];
        r3 = r2.View;
        r2 = {style: null, children: null};
        r11 = r6[16];
        r10 = r11.detailGroup;
        r2.style = r10;
        r10 = r8.jsx;
        r6 = r6[6];
        r8 = r6.default;
        r6 = {style: null, children: null};
        r12 = r11.detailGroupTitle;
        r11 = [];
        r11[0] = r12;
        r12 = {color: null};
        r13 = r7[3];
        r13 = r13.textMuted;
        r12.color = r13;
        r11[1] = r12;
        r6.style = r11;
        r12 = r7[2];
        r11 = globalThis;
        r11 = H.globalValue("HermesInternal");
        r13 = r11.concat;
        r11 = "netdiag.transfer.cat.";
        r11 = Reflect.apply(r13, r11, [r5]);
        r1 = void 0;
        r11 = Reflect.apply(r12, r1, [r11]);
        r6.children = r11;
        r8 = Reflect.apply(r10, r1, [r8, r6]);
        r6 = [];
        r6[0] = r8;
        r8 = r9.map;
        r7 = make35812(r7);
        r7 = Reflect.apply(r8, r9, [r7]);
        r6[1] = r7;
        r2.children = r6;
        r2 = Reflect.apply(r4, r1, [r3, r2, r5]);
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F30309
  function make30309(env) {
    return H.capture(function fn30309(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      r17 = env;
      r4 = arg1;
      r12 = env.p;
      r10 = r12[7];
      r7 = r10.jsxs;
      r18 = r12[4];
      r6 = r18.View;
      r5 = {style: null, children: null};
      r13 = r12[16];
      r8 = r13.detailRow;
      r5.style = r8;
      r14 = r10.jsx;
      r9 = r12[6];
      r11 = r9.default;
      r8 = {style: null, scaleFont: false, children: null};
      r15 = r13.detailName;
      r16 = [];
      r16[0] = r15;
      r19 = {color: null};
      r15 = r17[3];
      r20 = r15.textSecondary;
      r19.color = r20;
      r16[1] = r19;
      r8.style = r16;
      r22 = globalThis;
      r20 = H.globalValue("Date");
      r27 = r4.day;
      r19 = void 0;
      r28 = r19;
      r16 = Reflect.construct(r20, [r27]);
      r19 = H.isObject(r16) ? r16 : r19;
      r16 = r19.getMonth;
      r16 = Reflect.apply(r16, r19, []);
      r0 = 1;
      r21 = r16 + r0;
      r20 = H.globalValue("Date");
      r27 = r4.day;
      r19 = void 0;
      r28 = r19;
      r16 = Reflect.construct(r20, [r27]);
      r19 = H.isObject(r16) ? r16 : r19;
      r16 = r19.getDate;
      r20 = Reflect.apply(r16, r19, []);
      r16 = H.globalValue("HermesInternal");
      r19 = r16.concat;
      r16 = "/";
      r24 = "";
      r16 = Reflect.apply(r19, r24, [r21, r16, r20]);
      r8.children = r16;
      r2 = void 0;
      r11 = Reflect.apply(r14, r2, [r11, r8]);
      r8 = [];
      r8[0] = r11;
      r16 = r10.jsx;
      r14 = r18.View;
      r11 = {style: null, children: null};
      r20 = r13.detailTrack;
      r19 = [];
      r19[0] = r20;
      r20 = {backgroundColor: null};
      r21 = r15.border;
      r20.backgroundColor = r21;
      r19[1] = r20;
      r11.style = r19;
      r19 = r10.jsx;
      r18 = r18.View;
      r21 = r13.detailFill;
      r20 = [];
      r20[0] = r21;
      r21 = {backgroundColor: null, width: null};
      r23 = r15.accent;
      r21.backgroundColor = r23;
      r23 = r17[11];
      r0 = 0;
      r3 = r23 > r0;
      if (r3) {
        r17 = r4.bytes;
        r17 = r17 / r23;
        r1 = 100;
        r0 = r17 * r1;
      }
      r17 = {style: null};
      r22 = H.globalValue("HermesInternal");
      r23 = r22.concat;
      r22 = "%";
      r22 = Reflect.apply(r23, r24, [r0, r22]);
      r21.width = r22;
      r20[1] = r21;
      r17.style = r20;
      r17 = Reflect.apply(r19, r2, [r18, r17]);
      r11.children = r17;
      r11 = Reflect.apply(r16, r2, [r14, r11]);
      r8[1] = r11;
      r11 = r10.jsx;
      r10 = r9.default;
      r9 = {style: null, scaleFont: false, children: null};
      r14 = r13.detailValue;
      r13 = [];
      r13[0] = r14;
      r14 = {color: null};
      r15 = r15.text;
      r14.color = r15;
      r13[1] = r14;
      r9.style = r13;
      r13 = r12[0];
      r12 = r12[1];
      r12 = r12[10];
      r12 = Reflect.apply(r13, r2, [r12]);
      r13 = r12.formatBytesMB;
      r12 = r4.bytes;
      r12 = Reflect.apply(r13, r2, [r12]);
      r9.children = r12;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      r8[2] = r9;
      r5.children = r8;
      r4 = r4.day;
      r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F35808
  function make35808(env) {
    return H.capture(function fn35808() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38032(scope));
    }, env);
  }

  // F35809
  function make35809(env) {
    return H.capture(function fn35809(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r2 = arg1;
        r1 = env.p;
        r1 = r1[6];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35810
  function make35810(env) {
    return H.capture(function fn35810() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F35811
  function make35811(env) {
    return H.capture(function fn35811(arg1) {
      const get_category = arg1.category;
      const value = env[0];
      return get_category === value;
    }, env);
  }

  // F35812
  function make35812(env) {
    return H.capture(function fn35812(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      r17 = env;
      r4 = arg1;
      r12 = env.p;
      r10 = r12[7];
      r7 = r10.jsxs;
      r18 = r12[4];
      r6 = r18.View;
      r5 = {style: null, children: null};
      r13 = r12[16];
      r8 = r13.detailRow;
      r5.style = r8;
      r14 = r10.jsx;
      r9 = r12[6];
      r11 = r9.default;
      r8 = {style: null, numberOfLines: 1, children: null};
      r15 = r13.detailName;
      r16 = [];
      r16[0] = r15;
      r19 = {color: null};
      r15 = r17[3];
      r20 = r15.textSecondary;
      r19.color = r20;
      r16[1] = r19;
      r8.style = r16;
      r16 = r17[10];
      r21 = r4.key;
      if (!(typeof r16 === "function")) {
        r27 = "Trying to call a non-function";
        r16 = H.invalid(r27);
      }
      r19 = r17[2];
      r22 = globalThis;
      r16 = H.globalValue("HermesInternal");
      r20 = r16.concat;
      r16 = "netdiag.transfer.item.";
      r16 = Reflect.apply(r20, r16, [r21]);
      r2 = void 0;
      r16 = Reflect.apply(r19, r2, [r16]);
      r8.children = r16;
      r11 = Reflect.apply(r14, r2, [r11, r8]);
      r8 = [];
      r8[0] = r11;
      r16 = r10.jsx;
      r14 = r18.View;
      r11 = {style: null, children: null};
      r20 = r13.detailTrack;
      r19 = [];
      r19[0] = r20;
      r20 = {backgroundColor: null};
      r21 = r15.border;
      r20.backgroundColor = r21;
      r19[1] = r20;
      r11.style = r19;
      r19 = r10.jsx;
      r18 = r18.View;
      r21 = r13.detailFill;
      r20 = [];
      r20[0] = r21;
      r21 = {backgroundColor: null, width: null};
      r23 = r15.primary;
      r21.backgroundColor = r23;
      r17 = r17[9];
      r23 = r17.totalBytes;
      r0 = 0;
      r3 = r23 > r0;
      if (r3) {
        r23 = r4.bytes;
        r17 = r17.totalBytes;
        r17 = r23 / r17;
        r1 = 100;
        r0 = r17 * r1;
      }
      r17 = {style: null};
      r22 = H.globalValue("HermesInternal");
      r24 = r22.concat;
      r23 = "%";
      r22 = "";
      r22 = Reflect.apply(r24, r22, [r0, r23]);
      r21.width = r22;
      r20[1] = r21;
      r17.style = r20;
      r17 = Reflect.apply(r19, r2, [r18, r17]);
      r11.children = r17;
      r11 = Reflect.apply(r16, r2, [r14, r11]);
      r8[1] = r11;
      r11 = r10.jsx;
      r10 = r9.default;
      r9 = {style: null, scaleFont: false, children: null};
      r14 = r13.detailValue;
      r13 = [];
      r13[0] = r14;
      r14 = {color: null};
      r15 = r15.text;
      r14.color = r15;
      r13[1] = r14;
      r9.style = r13;
      r13 = r12[0];
      r12 = r12[1];
      r12 = r12[10];
      r12 = Reflect.apply(r13, r2, [r12]);
      r13 = r12.formatBytesMB;
      r12 = r4.bytes;
      r12 = Reflect.apply(r13, r2, [r12]);
      r9.children = r12;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      r8[2] = r9;
      r5.children = r8;
      r4 = r4.key;
      r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F38032 · ?anon_0_
  function make38032(env) {
    return H.capture(function fn38032() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 575; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = true;
              r13 = void 0;
              r12 = "netdiag.transfer.clearTitle";
              r11 = "netdiag.transfer.clearNote";
              r10 = "netdiag.transfer.clear";
              r9 = env.p;
              r8 = false;
              if (r16 === r7) { block = 541; continue; }
            case 65:
              handler = 506;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 330; continue; }
              if (r5 === r16) { block = 304; continue; }
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 259; continue; }
              r16 = r1[0];
              r16[0] = r0;
              r16 = r16[0];
              if (r16) { block = 155; continue; }
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16[8];
              r16 = Reflect.apply(r16, r13, [r8]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 155:
              handler = 506;
              r17 = r1[1];
              r16 = r17.p;
              r18 = r16[0];
              r16 = r16[1];
              r19 = r16[15];
              r19 = Reflect.apply(r18, r13, [r19]);
              r20 = r19.clearTransferLedger;
              r19 = r17[0];
              r19 = Reflect.apply(r20, r13, [r19]);
              r17 = r17[6];
              r16 = r16[14];
              r16 = Reflect.apply(r18, r13, [r16]);
              r16 = r16.emptyTransferLedger;
              r16 = Reflect.apply(r16, r13, []);
              r16 = Reflect.apply(r17, r13, [r16]);
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16[8];
              r16 = Reflect.apply(r16, r13, [r8]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 259:
              handler = 506;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16[8];
              r16 = Reflect.apply(r16, r13, [r8]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 295:
              handler = 506;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 304:
              handler = 506;
              r17 = r1[1];
              r16 = r1[2];
              r6 = r16;
              r1[3] = r15;
              r17 = r17[8];
              r17 = Reflect.apply(r17, r13, [r8]);
              throw r16;
            case 330:
              handler = 506;
              if (r3 === r5) { block = 497; continue; }
              if (r3 === r4) { block = 478; continue; }
              r1[1] = r9;
              r16 = H.scope(null);
              r1[0] = r16;
              r16[0] = r13;
              r16 = r9[7];
              if (r16) { block = 459; continue; }
              r16 = r9[8];
              r16 = Reflect.apply(r16, r13, [r14]);
              r1[3] = r5;
              r17 = r9[4];
              r16 = {title: null, message: null, confirmText: null, destructive: true};
              r18 = r9[2];
              r19 = Reflect.apply(r18, r13, [r12]);
              r16.title = r19;
              r19 = Reflect.apply(r18, r13, [r11]);
              r16.message = r19;
              r18 = Reflect.apply(r18, r13, [r10]);
              r16.confirmText = r18;
              r17 = Reflect.apply(r17, r13, [r16]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 459:
              handler = 506;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 478:
              handler = 506;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 497:
              handler = 506;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 506:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 532; continue; }
              r1[4] = r5;
              block = 65; continue;
            case 532:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 541:
              handler = -1;
              if (r3 === r5) { block = 573; continue; }
              if (r3 === r4) { block = 561; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 561:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 573:
              handler = -1;
              throw r0;
            case 575:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make3008(void 0);
};
