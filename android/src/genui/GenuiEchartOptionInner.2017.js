// Metro 2017 · GenuiEchartOptionInner
module.exports = function(H) {
  // F2018
  function make2018(env) {
    return H.capture(function module2017(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make14293(scope);
      scope[12] = make14295(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiEchartOption = void 0;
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
      const value9 = dependencies[3];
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
      scope[10] = 4000;
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      const value13 = make14296(void 0);
      const fn_GenuiEchartOptionInner = make14294(scope);
      const value14 = Reflect.apply(get_memo, get_default4, [fn_GenuiEchartOptionInner, value13]);
      exports.GenuiEchartOption = value14;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {card: null, title: null, image: null, placeholder: null, placeholderText: null, fallback: null, note: null, toggle: null, source: null};
      const value16 = {width: "100%"};
      value15.card = value16;
      const value17 = {fontSize: 13, fontWeight: "600", marginBottom: 6};
      value15.title = value17;
      const value18 = {width: "100%", borderRadius: 10};
      value15.image = value18;
      const value19 = {width: "100%", borderRadius: 10, alignItems: "center", justifyContent: "center"};
      value15.placeholder = value19;
      const value20 = {fontSize: 12};
      value15.placeholderText = value20;
      const value21 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 12, paddingVertical: 10, rowGap: 6};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value21.borderWidth = get_hairlineWidth;
      value15.fallback = value21;
      const value22 = {fontSize: 12};
      value15.note = value22;
      const value23 = {fontSize: 12};
      value15.toggle = value23;
      const value24 = {fontSize: 11, lineHeight: 16};
      value15.source = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[13] = value25;
      return void 0;
    }, env);
  }

  // F14293 · sourceOf
  function make14293(env) {
    return H.capture(function sourceOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = void 0;
              handler = 99;
              r3 = env;
              r7 = arg1;
              r1 = globalThis;
              r6 = H.globalValue("JSON");
              r5 = r6.stringify;
              r4 = 2;
              r0 = null;
              r0 = Reflect.apply(r5, r6, [r7, r0, r4]);
              r2 = r0;
              r0 = r0.length;
              r5 = r3[10];
              if (r0 > r5) { block = 54; continue; }
              r0 = r2;
              block = 97; continue;
            case 54:
              handler = 99;
              r4 = r2;
              r3 = r4.slice;
              r2 = 0;
              r4 = Reflect.apply(r3, r4, [r2, r5]);
              r1 = H.globalValue("HermesInternal");
              r3 = r1.concat;
              r2 = "…";
              r1 = "";
              r0 = Reflect.apply(r3, r1, [r4, r2]);
            case 97:
              handler = -1;
              return r0;
            case 99:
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

  // F14294 · GenuiEchartOptionInner
  function make14294(env) {
    return H.capture(function GenuiEchartOptionInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r19 = r15[0];
            r17 = r15[1];
            r7 = r17[7];
            r2 = void 0;
            r7 = Reflect.apply(r19, r2, [r7]);
            r7 = r7.c;
            r0 = 38;
            r9 = Reflect.apply(r7, r2, [r0]);
            r7 = arg1;
            r22 = r7.node;
            r7 = r17[8];
            r7 = Reflect.apply(r19, r2, [r7]);
            r7 = r7.useT;
            r13 = Reflect.apply(r7, r2, []);
            r7 = r17[9];
            r7 = Reflect.apply(r19, r2, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r2, []);
            r20 = r7.colors;
            r21 = r7.mode;
            r7 = r17[10];
            r7 = Reflect.apply(r19, r2, [r7]);
            r7 = r7.useAdaptiveWidth;
            r0 = 0;
            r10 = Reflect.apply(r7, r2, [r0]);
            r8 = r10;
            r7 = H.begin(r8);
            r10 = r8;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r11 = r7;
            r3 = r11 === r2;
            r24 = void 0;
            if (r3) { block = 139; continue; }
            r24 = r10;
          case 139:
            r31 = H.scope(env);
            r31[0] = r24;
            r12 = void 0;
            if (r3) { block = 176; continue; }
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r10 = r7;
            r5 = r10 === r2;
            r12 = void 0;
            r3 = r5;
            if (r5) { block = 176; continue; }
            r12 = r8;
            r3 = r5;
          case 176:
            if (r3) { block = 182; continue; }
            H.close(r7, false);
          case 182:
            r10 = r15[2];
            r7 = r10.useState;
            r5 = false;
            r8 = Reflect.apply(r7, r2, [r5]);
            r11 = r8;
            r7 = H.begin(r11);
            r8 = r11;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r14 = r7;
            r3 = r14 === r2;
            r16 = void 0;
            if (r3) { block = 226; continue; }
            r16 = r8;
          case 226:
            r8 = void 0;
            if (r3) { block = 256; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r14 = r7;
            r4 = r14 === r2;
            r8 = void 0;
            r3 = r4;
            if (r4) { block = 256; continue; }
            r8 = r11;
            r3 = r4;
          case 256:
            r31[1] = r8;
            if (r3) { block = 266; continue; }
            H.close(r7, false);
          case 266:
            r7 = r22.props;
            r14 = r7.option;
            r31[2] = r14;
            r7 = r9[0];
            if (!(r7 === r14)) { block = 295; continue; }
            r7 = r9[1];
            block = 382; continue;
          case 295:
            r3 = typeof r14 === "object";
            if (!(typeof r14 === "object")) { block = 314; continue; }
            r4 = null;
            r3 = r14 !== r4;
          case 314:
            if (!r3) { block = 338; continue; }
            r8 = globalThis;
            r11 = H.globalValue("Array");
            r8 = r11.isArray;
            r8 = Reflect.apply(r8, r11, [r14]);
            r3 = !r8;
          case 338:
            if (!r3) { block = 368; continue; }
            r8 = globalThis;
            r11 = H.globalValue("Object");
            r8 = r11.keys;
            r8 = Reflect.apply(r8, r11, [r14]);
            r8 = r8.length;
            r3 = r8 > r0;
          case 368:
            r9[r0] = r14;
            r1 = 1;
            r9[r1] = r3;
            r7 = r3;
          case 382:
            r11 = r9[2];
            r8 = r22.props;
            r8 = r8.height;
            if (!(r11 === r8)) { block = 406; continue; }
            r18 = r9[3];
            block = 513; continue;
          case 406:
            r8 = globalThis;
            r23 = H.globalValue("Math");
            r11 = r23.round;
            r8 = r17[11];
            r8 = Reflect.apply(r19, r2, [r8]);
            r25 = r8.asNumber;
            r8 = r22.props;
            r8 = r8.height;
            r8 = Reflect.apply(r25, r2, [r8]);
            r3 = null;
            if (!(r8 == r3)) { block = 459; continue; }
            r8 = r15[9];
          case 459:
            r11 = Reflect.apply(r11, r23, [r8]);
            r8 = r15[7];
            r3 = r15[8];
            if (r11 < r8) { block = 486; continue; }
            if (!(r11 > r3)) { block = 483; continue; }
            r11 = r3;
          case 483:
            r8 = r11;
          case 486:
            r11 = r22.props;
            r11 = r11.height;
            r1 = 2;
            r9[r1] = r11;
            r1 = 3;
            r9[r1] = r8;
            r18 = r8;
          case 513:
            r31[3] = r18;
            r11 = r9[4];
            r8 = r22.props;
            r8 = r8.title;
            if (!(r11 === r8)) { block = 541; continue; }
            r8 = r9[5];
            block = 625; continue;
          case 541:
            r11 = r17[11];
            r11 = Reflect.apply(r19, r2, [r11]);
            r23 = r11.asString;
            r11 = r22.props;
            r11 = r11.title;
            r25 = Reflect.apply(r23, r2, [r11]);
            r3 = null;
            r4 = r25 == r3;
            r11 = void 0;
            if (r4) { block = 590; continue; }
            r23 = r25.trim;
            r11 = Reflect.apply(r23, r25, []);
          case 590:
            if (!(r11 == r3)) { block = 598; continue; }
            r11 = "";
          case 598:
            r22 = r22.props;
            r22 = r22.title;
            r1 = 4;
            r9[r1] = r22;
            r1 = 5;
            r9[r1] = r11;
            r8 = r11;
          case 625:
            r11 = r9[6];
            if (!(r11 === r20)) { block = 647; continue; }
            r11 = r9[7];
            if (!(r11 === r21)) { block = 647; continue; }
            r25 = r9[8];
            block = 692; continue;
          case 647:
            r11 = r17[12];
            r11 = Reflect.apply(r19, r2, [r11]);
            r11 = r11.chartThemeOf;
            r11 = Reflect.apply(r11, r2, [r21, r20]);
            r1 = 6;
            r9[r1] = r20;
            r1 = 7;
            r9[r1] = r21;
            r1 = 8;
            r9[r1] = r11;
            r25 = r11;
          case 692:
            r31[4] = r25;
            r11 = r9[9];
            if (!(r11 === r18)) { block = 747; continue; }
            r11 = r9[10];
            if (!(r11 === r14)) { block = 747; continue; }
            r21 = r9[11];
            r11 = r25.mode;
            if (!(r21 === r11)) { block = 747; continue; }
            r11 = r9[12];
            if (!(r11 === r7)) { block = 747; continue; }
            r11 = r9[13];
            if (!(r11 === r24)) { block = 747; continue; }
            r26 = r9[14];
            block = 858; continue;
          case 747:
            r21 = "";
            r11 = r21;
            if (!r7) { block = 808; continue; }
            r3 = r24 > r0;
            r11 = r21;
            if (!r3) { block = 808; continue; }
            r17 = r17[13];
            r17 = Reflect.apply(r19, r2, [r17]);
            r21 = r17.chartKey;
            r19 = r25.mode;
            r17 = {width: null, height: null};
            r17.width = r24;
            r17.height = r18;
            r11 = Reflect.apply(r21, r2, [r14, r19, r17]);
          case 808:
            r0 = 9;
            r9[r0] = r18;
            r0 = 10;
            r9[r0] = r14;
            r17 = r25.mode;
            r0 = 11;
            r9[r0] = r17;
            r0 = 12;
            r9[r0] = r7;
            r0 = 13;
            r9[r0] = r24;
            r0 = 14;
            r9[r0] = r11;
            r26 = r11;
          case 858:
            r31[5] = r26;
            r11 = r10.useState;
            r3 = null;
            r17 = Reflect.apply(r11, r2, [r3]);
            r21 = r17;
            r11 = H.begin(r21);
            r17 = r21;
            step = H.next(r11); if (step) { r19 = step.value; } else { r11 = r19 = void 0; };
            r17 = r11;
            r4 = r17 === r2;
            r17 = void 0;
            if (r4) { block = 902; continue; }
            r17 = r19;
          case 902:
            r19 = void 0;
            if (r4) { block = 932; continue; }
            step = H.next(r11); if (step) { r21 = step.value; } else { r11 = r21 = void 0; };
            r22 = r11;
            r6 = r22 === r2;
            r19 = void 0;
            r4 = r6;
            if (r6) { block = 932; continue; }
            r19 = r21;
            r4 = r6;
          case 932:
            r31[6] = r19;
            if (r4) { block = 942; continue; }
            H.close(r11, false);
          case 942:
            r11 = r10.useState;
            r19 = Reflect.apply(r11, r2, [r5]);
            r22 = r19;
            r11 = H.begin(r22);
            r19 = r22;
            step = H.next(r11); if (step) { r21 = step.value; } else { r11 = r21 = void 0; };
            r19 = r11;
            r5 = r19 === r2;
            r19 = void 0;
            if (r5) { block = 980; continue; }
            r19 = r21;
          case 980:
            r21 = void 0;
            if (r5) { block = 1010; continue; }
            step = H.next(r11); if (step) { r22 = step.value; } else { r11 = r22 = void 0; };
            r23 = r11;
            r4 = r23 === r2;
            r21 = void 0;
            r5 = r4;
            if (r4) { block = 1010; continue; }
            r21 = r22;
            r5 = r4;
          case 1010:
            r31[7] = r21;
            if (r5) { block = 1020; continue; }
            H.close(r11, false);
          case 1020:
            r11 = r10.useRef;
            r11 = Reflect.apply(r11, r2, [r3]);
            r31[8] = r11;
            r11 = r9[15];
            if (!(r11 === r18)) { block = 1084; continue; }
            r11 = r9[16];
            if (!(r11 === r26)) { block = 1084; continue; }
            r11 = r9[17];
            if (!(r11 === r14)) { block = 1084; continue; }
            r11 = r9[18];
            if (!(r11 === r25)) { block = 1084; continue; }
            r11 = r9[19];
            if (!(r11 === r24)) { block = 1084; continue; }
            r21 = r9[20];
            r11 = r9[21];
            block = 1168; continue;
          case 1084:
            r22 = make25067(r31);
            r23 = [];
            r23[0] = r26;
            r23[1] = r14;
            r23[2] = r25;
            r23[3] = r24;
            r23[4] = r18;
            r0 = 15;
            r9[r0] = r18;
            r0 = 16;
            r9[r0] = r26;
            r0 = 17;
            r9[r0] = r14;
            r0 = 18;
            r9[r0] = r25;
            r0 = 19;
            r9[r0] = r24;
            r0 = 20;
            r9[r0] = r22;
            r0 = 21;
            r9[r0] = r23;
            r11 = r23;
            r21 = r22;
          case 1168:
            r10 = r10.useEffect;
            r10 = Reflect.apply(r10, r2, [r21, r11]);
            if (r7) { block = 1184; continue; }
            return r3;
          case 1184:
            r7 = r9[22];
            if (!(r7 === r20)) { block = 1206; continue; }
            r7 = r9[23];
            if (!(r7 === r8)) { block = 1206; continue; }
            r11 = r9[24];
            block = 1309; continue;
          case 1206:
            r7 = null;
            if (!r8) { block = 1285; continue; }
            r10 = r15[6];
            r22 = r10.jsx;
            r10 = r15[4];
            r21 = r10.default;
            r10 = {style: null, children: null};
            r23 = r15[13];
            r24 = r23.title;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r20.text;
            r24.color = r25;
            r23[1] = r24;
            r10.style = r23;
            r10.children = r8;
            r7 = Reflect.apply(r22, r2, [r21, r10]);
          case 1285:
            r0 = 22;
            r9[r0] = r20;
            r0 = 23;
            r9[r0] = r8;
            r0 = 24;
            r9[r0] = r7;
            r11 = r7;
          case 1309:
            r7 = r9[25];
            if (!(r7 === r20)) { block = 1382; continue; }
            r7 = r9[26];
            if (!(r7 === r19)) { block = 1382; continue; }
            r7 = r9[27];
            if (!(r7 === r18)) { block = 1382; continue; }
            r7 = r9[28];
            if (!(r7 === r17)) { block = 1382; continue; }
            r7 = r9[29];
            if (!(r7 === r16)) { block = 1382; continue; }
            r7 = r9[30];
            if (!(r7 === r14)) { block = 1382; continue; }
            r7 = r9[31];
            if (!(r7 === r13)) { block = 1382; continue; }
            r7 = r9[32];
            if (!(r7 === r8)) { block = 1382; continue; }
            r10 = r9[33];
            block = 2066; continue;
          case 1382:
            r21 = r15[6];
            if (r17) { block = 1912; continue; }
            if (r19) { block = 1554; continue; }
            r23 = r21.jsx;
            r7 = r15[3];
            r22 = r7.View;
            r7 = {style: null, children: null};
            r27 = r15[13];
            r25 = r27.placeholder;
            r24 = [];
            r24[0] = r25;
            r25 = {height: null, backgroundColor: null};
            r25.height = r18;
            r26 = r20.sunkenBg;
            r25.backgroundColor = r26;
            r24[1] = r25;
            r7.style = r24;
            r26 = r21.jsx;
            r24 = r15[4];
            r25 = r24.default;
            r24 = {style: null, children: null};
            r28 = r27.placeholderText;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r29 = r20.textMuted;
            r28.color = r29;
            r27[1] = r28;
            r24.style = r27;
            r27 = "genui.streamingPlaceholder";
            r27 = Reflect.apply(r13, r2, [r27]);
            r24.children = r27;
            r24 = Reflect.apply(r26, r2, [r25, r24]);
            r7.children = r24;
            r7 = Reflect.apply(r23, r2, [r22, r7]);
            block = 1910; continue;
          case 1554:
            r24 = r21.jsxs;
            r22 = r15[3];
            r23 = r22.View;
            r22 = {style: null, children: null};
            r30 = r15[13];
            r26 = r30.fallback;
            r25 = [];
            r25[0] = r26;
            r26 = {minHeight: null, borderColor: null, backgroundColor: null};
            r26.minHeight = r18;
            r27 = r20.border;
            r26.borderColor = r27;
            r27 = r20.sunkenBg;
            r26.backgroundColor = r27;
            r25[1] = r26;
            r22.style = r25;
            r28 = r21.jsx;
            r27 = r15[4];
            r26 = r27.default;
            r25 = {style: null, children: null};
            r32 = r30.note;
            r29 = [];
            r29[0] = r32;
            r32 = {color: null};
            r33 = r20.textSecondary;
            r32.color = r33;
            r29[1] = r32;
            r25.style = r29;
            r29 = "genui.engineNote";
            r29 = Reflect.apply(r13, r2, [r29]);
            r25.children = r29;
            r26 = Reflect.apply(r28, r2, [r26, r25]);
            r25 = [];
            r25[0] = r26;
            r29 = r21.jsx;
            r28 = r27.default;
            r26 = {onPress: null, style: null, children: null};
            r31 = make25068(r31);
            r26.onPress = r31;
            r32 = r30.toggle;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r33 = r20.accent;
            r32.color = r33;
            r31[1] = r32;
            r26.style = r31;
            if (r16) { block = 1797; continue; }
            r31 = "genui.showSource";
            r31 = Reflect.apply(r13, r2, [r31]);
            block = 1806; continue;
          case 1797:
            r32 = "genui.hideSource";
            r31 = Reflect.apply(r13, r2, [r32]);
          case 1806:
            r26.children = r31;
            r26 = Reflect.apply(r29, r2, [r28, r26]);
            r25[1] = r26;
            r26 = null;
            if (!r16) { block = 1896; continue; }
            r29 = r21.jsx;
            r28 = r27.default;
            r27 = {selectable: true, style: null, children: null};
            r31 = r30.source;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r20.text;
            r31.color = r32;
            r30[1] = r31;
            r27.style = r30;
            r30 = r15[11];
            r30 = Reflect.apply(r30, r2, [r14]);
            r27.children = r30;
            r26 = Reflect.apply(r29, r2, [r28, r27]);
          case 1896:
            r25[2] = r26;
            r22.children = r25;
            r7 = Reflect.apply(r24, r2, [r23, r22]);
          case 1910:
            block = 2000; continue;
          case 1912:
            r23 = r21.jsx;
            r21 = r15[5];
            r22 = r21.default;
            r21 = {uri: null, resizeMode: "contain", accessibilityLabel: null, style: null};
            r24 = r17.dataUrl;
            r21.uri = r24;
            r24 = r8;
            if (r24) { block = 1954; continue; }
            r24 = void 0;
          case 1954:
            r21.accessibilityLabel = r24;
            r24 = r15[13];
            r25 = r24.image;
            r24 = [];
            r24[0] = r25;
            r25 = {height: null};
            r25.height = r18;
            r24[1] = r25;
            r21.style = r24;
            r7 = Reflect.apply(r23, r2, [r22, r21]);
          case 2000:
            r0 = 25;
            r9[r0] = r20;
            r0 = 26;
            r9[r0] = r19;
            r0 = 27;
            r9[r0] = r18;
            r0 = 28;
            r9[r0] = r17;
            r0 = 29;
            r9[r0] = r16;
            r0 = 30;
            r9[r0] = r14;
            r0 = 31;
            r9[r0] = r13;
            r0 = 32;
            r9[r0] = r8;
            r0 = 33;
            r9[r0] = r7;
            r10 = r7;
          case 2066:
            r7 = r9[34];
            if (!(r7 === r12)) { block = 2096; continue; }
            r7 = r9[35];
            if (!(r7 === r11)) { block = 2096; continue; }
            r7 = r9[36];
            if (!(r7 === r10)) { block = 2096; continue; }
            r7 = r9[37];
            block = 2194; continue;
          case 2096:
            r8 = r15[6];
            r14 = r8.jsxs;
            r8 = r15[3];
            r13 = r8.View;
            r8 = {style: null, onLayout: null, children: null};
            r15 = r15[13];
            r15 = r15.card;
            r8.style = r15;
            r8.onLayout = r12;
            r15 = [];
            r15[0] = r11;
            r15[1] = r10;
            r8.children = r15;
            r8 = Reflect.apply(r14, r2, [r13, r8]);
            r0 = 34;
            r9[r0] = r12;
            r0 = 35;
            r9[r0] = r11;
            r0 = 36;
            r9[r0] = r10;
            r0 = 37;
            r9[r0] = r8;
            r7 = r8;
          case 2194:
            return r7;
        }
      }
    }, env);
  }

  // F14295 · _temp
  function make14295(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F14296
  function make14296(env) {
    return H.capture(function fn14296(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = arg2;
      r5 = r3.node;
      r4 = r2.node;
      r0 = r5 === r4;
      if (!(r0)) {
        r3 = r3.node;
        r3 = r3.props;
        r2 = r2.node;
        r2 = r2.props;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F25067 · t6
  function make25067(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r7 = r4[8];
      r5 = r7.current;
      r6 = {option: null, height: null};
      r10 = r4[2];
      r6.option = r10;
      r11 = r4[3];
      r6.height = r11;
      r7.current = r6;
      r2 = null;
      r1 = r5 !== r2;
      if (r1) {
        r6 = r5.option;
        r0 = r6 !== r10;
        if (!(r0)) {
          r5 = r5.height;
          r0 = r5 !== r11;
        }
        r1 = r0;
      }
      r12 = r4[5];
      if (!(r12)) {
        if (r1) {
          r5 = r4[6];
          r3 = void 0;
          r5 = Reflect.apply(r5, r3, [r2]);
          r5 = r4[7];
          r0 = false;
          r5 = Reflect.apply(r5, r3, [r0]);
        }
        r0 = void 0;
        return r0;
      }
      r5 = env.p;
      r8 = r5[0];
      r7 = r5[1];
      r5 = r7[13];
      r0 = void 0;
      r5 = Reflect.apply(r8, r0, [r5]);
      r5 = r5.peekChartImage;
      r6 = Reflect.apply(r5, r0, [r12]);
      if (!(r6)) {
        if (r1) {
          r5 = r4[6];
          r5 = Reflect.apply(r5, r0, [r2]);
        }
        r5 = r4[7];
        r2 = false;
        r5 = Reflect.apply(r5, r0, [r2]);
        r5 = r7[13];
        r5 = Reflect.apply(r8, r0, [r5]);
        r9 = r5.subscribeChartImage;
        r5 = make32986(r4);
        r5 = Reflect.apply(r9, r0, [r12, r5]);
        r7 = r7[13];
        r7 = Reflect.apply(r8, r0, [r7]);
        r9 = r7.requestChart;
        r8 = r4[4];
        r7 = {width: null, height: null};
        r12 = r4[0];
        r7.width = r12;
        r7.height = r11;
        r7 = Reflect.apply(r9, r0, [r10, r8, r7]);
        return r5;
      }
      r5 = r4[6];
      r5 = Reflect.apply(r5, r0, [r6]);
      r4 = r4[7];
      r2 = false;
      r4 = Reflect.apply(r4, r0, [r2]);
      return r0;
    }, env);
  }

  // F25068 · onPress
  function make25068(env) {
    return H.capture(function onPress() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[12];
      return value(value2);
    }, env);
  }

  // F32986
  function make32986(env) {
    return H.capture(function fn32986() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = env.p;
      r7 = r3[0];
      r3 = r3[1];
      r4 = r3[13];
      r0 = void 0;
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = r4.peekChartImage;
      r6 = r2[5];
      r4 = Reflect.apply(r4, r0, [r6]);
      if (!(r4)) {
        r5 = r2[7];
        r3 = r3[13];
        r3 = Reflect.apply(r7, r0, [r3]);
        r3 = r3.peekChartError;
        r3 = Reflect.apply(r3, r0, [r6]);
        r3 = Reflect.apply(r5, r0, [r3]);
        return r0;
      }
      r3 = r2[6];
      r3 = Reflect.apply(r3, r0, [r4]);
      r2 = r2[7];
      r1 = false;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  return make2018(void 0);
};
