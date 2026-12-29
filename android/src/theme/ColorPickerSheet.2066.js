// Metro 2066 · ColorPickerSheet
module.exports = function(H) {
  // F2067
  function make2067(env) {
    return H.capture(function module2066(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make14484(scope);
      scope[8] = make14486(void 0);
      scope[9] = make14487(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14485(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {backdrop: null, card: null, title: null, preview: null, body: null, sliderWrap: null, sliderLabel: null, track: null, hueRow: null, hueSegment: null, plainTrack: null, knob: null, fieldLabel: null, hexInput: null, note: null, actions: null, button: null, buttonText: null};
      const value14 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: null};
      const value15 = dependencies[11];
      const imported9 = metroRequire(value15);
      const get_overlay = imported9.overlay;
      const get_dim = get_overlay.dim;
      value14.backgroundColor = get_dim;
      value13.backdrop = value14;
      const value16 = {width: "100%", maxWidth: 420, borderRadius: 18, borderCurve: "continuous", padding: 18, maxHeight: "85%"};
      value13.card = value16;
      const value17 = {fontSize: 17, fontWeight: "700", marginBottom: 12};
      value13.title = value17;
      const value18 = {height: 44, borderRadius: 12, borderCurve: "continuous", marginBottom: 12};
      value13.preview = value18;
      const value19 = {flexGrow: 0};
      value13.body = value19;
      const value20 = {marginBottom: 14};
      value13.sliderWrap = value20;
      const value21 = {fontSize: 12, fontWeight: "600", marginBottom: 8};
      value13.sliderLabel = value21;
      const value22 = {height: 22, justifyContent: "center", borderRadius: 11, overflow: "visible"};
      value13.track = value22;
      const value23 = {position: "absolute", left: 0, right: 0, height: 12, flexDirection: "row", borderRadius: 6, overflow: "hidden"};
      value13.hueRow = value23;
      const value24 = {flex: 1};
      value13.hueSegment = value24;
      const value25 = {position: "absolute", left: 0, right: 0, height: 12, borderRadius: 6};
      value13.plainTrack = value25;
      const value26 = {position: "absolute", top: 1, width: 20, height: 20, borderRadius: 10, borderWidth: 3, borderColor: null};
      const value27 = dependencies[11];
      const imported10 = metroRequire(value27);
      const get_colors = imported10.colors;
      const get_white = get_colors.white;
      value26.borderColor = get_white;
      value13.knob = value26;
      const value28 = {fontSize: 12, fontWeight: "600", marginBottom: 6};
      value13.fieldLabel = value28;
      const value29 = {height: 42, borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, fontSize: 15};
      value13.hexInput = value29;
      const value30 = {fontSize: 11, lineHeight: 16, marginTop: 10};
      value13.note = value30;
      const value31 = {flexDirection: "row", gap: 10, marginTop: 18};
      value13.actions = value31;
      const value32 = {flex: 1, minHeight: 42, borderRadius: 10, alignItems: "center", justifyContent: "center"};
      value13.button = value32;
      const value33 = {fontSize: 14, fontWeight: "600"};
      value13.buttonText = value33;
      const value34 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[10] = value34;
      return void 0;
    }, env);
  }

  // F14484 · ColorSlider
  function make14484(env) {
    return H.capture(function ColorSlider(arg1) {
      const scope = H.scope(env);
      const get_value = arg1.value;
      const get_max = arg1.max;
      scope[0] = get_max;
      const get_track = arg1.track;
      const get_label = arg1.label;
      const get_knobColor = arg1.knobColor;
      const get_onChange = arg1.onChange;
      scope[1] = get_onChange;
      scope[2] = void 0;
      scope[3] = void 0;
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = get_useRef(0);
      scope[2] = value2;
      const get_default = value.default;
      const get_useCallback = get_default.useCallback;
      const value3 = [];
      value3[0] = get_max;
      value3[1] = get_onChange;
      const value4 = make25228(scope);
      const value5 = Reflect.apply(get_useCallback, get_default, [value4, value3]);
      scope[3] = value5;
      const get_useMemo = value.useMemo;
      const value6 = [];
      value6[0] = value5;
      const value7 = make25229(scope);
      const value8 = get_useMemo(value7, value6);
      const value9 = env[6];
      const get_jsxs = value9.jsxs;
      const value10 = env[3];
      const get_View = value10.View;
      const value11 = {style: null, children: null};
      const value12 = env[10];
      const get_sliderWrap = value12.sliderWrap;
      value11.style = get_sliderWrap;
      const get_jsx = value9.jsx;
      const value13 = env[4];
      const get_default2 = value13.default;
      const value14 = {style: null, children: null};
      const get_sliderLabel = value12.sliderLabel;
      value14.style = get_sliderLabel;
      value14.children = get_label;
      const value15 = get_jsx(get_default2, value14);
      const value16 = [];
      value16[0] = value15;
      const get_jsxs2 = value9.jsxs;
      const get_View2 = value10.View;
      const value17 = {style: null, onLayout: null, accessibilityRole: "adjustable", accessibilityLabel: null, accessibilityValue: null};
      const get_track2 = value12.track;
      value17.style = get_track2;
      value17.onLayout = make25230(scope);
      value17.accessibilityLabel = get_label;
      const value18 = {now: null, min: 0, max: null};
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value19 = Reflect.apply(get_round, global_Math, [get_value]);
      value18.now = value19;
      const global_Math2 = H.globalValue("Math");
      const get_round2 = global_Math2.round;
      const value20 = Reflect.apply(get_round2, global_Math2, [get_max]);
      value18.max = value20;
      value17.accessibilityValue = value18;
      const get_panHandlers = value8.panHandlers;
      H.spread(value17, get_panHandlers);
      const value21 = [];
      value21[0] = get_track;
      const get_jsx2 = value9.jsx;
      const get_View3 = value10.View;
      const value22 = {pointerEvents: "none", style: null};
      const get_knob = value12.knob;
      const value23 = [];
      value23[0] = get_knob;
      const value24 = {left: null, borderColor: null};
      const value25 = get_value / get_max;
      const value26 = value25 * 100;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value27 = Reflect.apply(get_concat, "", [value26, "%"]);
      value24.left = value27;
      value24.borderColor = get_knobColor;
      value23[1] = value24;
      value22.style = value23;
      const value28 = get_jsx2(get_View3, value22);
      value21[1] = value28;
      H.own(value17, "children", value21);
      const value29 = get_jsxs2(get_View2, value17);
      value16[1] = value29;
      value11.children = value16;
      return get_jsxs(get_View, value11);
    }, env);
  }

  // F14485 · ColorPickerSheet
  function make14485(env) {
    return H.capture(function ColorPickerSheet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = H.scope(env);
            r8 = arg1;
            r17 = r5[0];
            r12 = r5[1];
            r6 = r12[7];
            r1 = void 0;
            r6 = Reflect.apply(r17, r1, [r6]);
            r6 = r6.c;
            r0 = 146;
            r6 = Reflect.apply(r6, r1, [r0]);
            r7 = r8.visible;
            r4[0] = r7;
            r18 = r8.initialHex;
            r4[1] = r18;
            r19 = r8.onPick;
            r4[2] = r19;
            r9 = r8.onClose;
            r4[3] = r9;
            r8 = r12[8];
            r8 = Reflect.apply(r17, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r10 = r8.colors;
            r8 = r12[9];
            r8 = Reflect.apply(r17, r1, [r8]);
            r8 = r8.useT;
            r11 = Reflect.apply(r8, r1, []);
            r8 = r6[0];
            if (!(r8 === r18)) { block = 135; continue; }
            r14 = r6[1];
            block = 156; continue;
          case 135:
            r8 = make25231(r4);
            r0 = 0;
            r6[r0] = r18;
            r0 = 1;
            r6[r0] = r8;
            r14 = r8;
          case 156:
            r8 = r5[2];
            r13 = r8.useState;
            r14 = Reflect.apply(r13, r1, [r14]);
            r15 = r14;
            r13 = H.begin(r15);
            r14 = r15;
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r16 = r13;
            r2 = r16 === r1;
            r21 = void 0;
            if (r2) { block = 198; continue; }
            r21 = r14;
          case 198:
            r4[4] = r21;
            r14 = void 0;
            if (r2) { block = 232; continue; }
            step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
            r16 = r13;
            r3 = r16 === r1;
            r14 = void 0;
            r2 = r3;
            if (r3) { block = 232; continue; }
            r14 = r15;
            r2 = r3;
          case 232:
            r4[5] = r14;
            if (r2) { block = 242; continue; }
            H.close(r13, false);
          case 242:
            r14 = r8.useState;
            r13 = "";
            r15 = Reflect.apply(r14, r1, [r13]);
            r14 = r15;
            r13 = H.begin(r14);
            r15 = r14;
            step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
            r16 = r13;
            r2 = r16 === r1;
            r25 = void 0;
            if (r2) { block = 284; continue; }
            r25 = r15;
          case 284:
            r4[6] = r25;
            r29 = void 0;
            if (r2) { block = 318; continue; }
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r15 = r13;
            r3 = r15 === r1;
            r29 = void 0;
            r2 = r3;
            if (r3) { block = 318; continue; }
            r29 = r14;
            r2 = r3;
          case 318:
            r4[7] = r29;
            if (r2) { block = 328; continue; }
            H.close(r13, false);
          case 328:
            r13 = r6[2];
            if (!(r13 === r18)) { block = 354; continue; }
            r13 = r6[3];
            if (!(r13 === r7)) { block = 354; continue; }
            r14 = r6[4];
            r13 = r6[5];
            block = 405; continue;
          case 354:
            r15 = make25232(r4);
            r16 = [];
            r16[0] = r7;
            r16[1] = r18;
            r0 = 2;
            r6[r0] = r18;
            r0 = 3;
            r6[r0] = r7;
            r0 = 4;
            r6[r0] = r15;
            r0 = 5;
            r6[r0] = r16;
            r13 = r16;
            r14 = r15;
          case 405:
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r1, [r14, r13]);
            r13 = r6[6];
            r8 = r21.h;
            if (!(r13 === r8)) { block = 463; continue; }
            r13 = r6[7];
            r8 = r21.s;
            if (!(r13 === r8)) { block = 463; continue; }
            r13 = r6[8];
            r8 = r21.v;
            if (!(r13 === r8)) { block = 463; continue; }
            r20 = r6[9];
            block = 550; continue;
          case 463:
            r8 = r12[10];
            r8 = Reflect.apply(r17, r1, [r8]);
            r15 = r8.hsvToHex;
            r14 = r21.h;
            r13 = r21.s;
            r8 = r21.v;
            r8 = Reflect.apply(r15, r1, [r14, r13, r8]);
            r13 = r21.h;
            r0 = 6;
            r6[r0] = r13;
            r13 = r21.s;
            r0 = 7;
            r6[r0] = r13;
            r13 = r21.v;
            r0 = 8;
            r6[r0] = r13;
            r0 = 9;
            r6[r0] = r8;
            r20 = r8;
          case 550:
            r4[8] = r20;
            r13 = r6[10];
            r16 = globalThis;
            r14 = H.globalValue("Symbol");
            r8 = r14.for;
            r27 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r8, r14, [r27]);
            if (r13 === r8) { block = 590; continue; }
            r24 = r6[10];
            block = 627; continue;
          case 590:
            r15 = H.globalValue("Array");
            r14 = r15.from;
            r13 = r5[9];
            r8 = {length: 12};
            r8 = Reflect.apply(r14, r15, [r8, r13]);
            r0 = 10;
            r6[r0] = r8;
            r24 = r8;
          case 627:
            r8 = r6[11];
            if (!(r8 === r20)) { block = 649; continue; }
            r8 = r6[12];
            if (!(r8 === r25)) { block = 649; continue; }
            r26 = r6[13];
            block = 678; continue;
          case 649:
            r8 = make25233(r4);
            r0 = 11;
            r6[r0] = r20;
            r0 = 12;
            r6[r0] = r25;
            r0 = 13;
            r6[r0] = r8;
            r26 = r8;
          case 678:
            r13 = r6[14];
            r14 = H.globalValue("Symbol");
            r8 = r14.for;
            r8 = Reflect.apply(r8, r14, [r27]);
            if (r13 === r8) { block = 708; continue; }
            r13 = r6[14];
            block = 771; continue;
          case 708:
            r8 = r5[10];
            r14 = r8.backdrop;
            r8 = [];
            r8[0] = r14;
            r14 = {backgroundColor: null};
            r15 = r12[11];
            r15 = Reflect.apply(r17, r1, [r15]);
            r15 = r15.overlay;
            r15 = r15.dim;
            r14.backgroundColor = r15;
            r8[1] = r14;
            r0 = 14;
            r6[r0] = r8;
            r13 = r8;
          case 771:
            r14 = r6[15];
            r8 = r10.cardBg;
            if (!(r14 === r8)) { block = 790; continue; }
            r8 = r6[16];
            block = 848; continue;
          case 790:
            r14 = r5[10];
            r15 = r14.card;
            r14 = [];
            r14[0] = r15;
            r15 = {backgroundColor: null};
            r18 = r10.cardBg;
            r15.backgroundColor = r18;
            r14[1] = r15;
            r15 = r10.cardBg;
            r0 = 15;
            r6[r0] = r15;
            r0 = 16;
            r6[r0] = r14;
            r8 = r14;
          case 848:
            r15 = r6[17];
            r14 = r10.text;
            if (!(r15 === r14)) { block = 867; continue; }
            r18 = r6[18];
            block = 925; continue;
          case 867:
            r14 = r5[10];
            r15 = r14.title;
            r14 = [];
            r14[0] = r15;
            r15 = {color: null};
            r22 = r10.text;
            r15.color = r22;
            r14[1] = r15;
            r15 = r10.text;
            r0 = 17;
            r6[r0] = r15;
            r0 = 18;
            r6[r0] = r14;
            r18 = r14;
          case 925:
            r14 = r6[19];
            if (!(r14 === r11)) { block = 939; continue; }
            r22 = r6[20];
            block = 965; continue;
          case 939:
            r14 = "settings.brand.answer.color.pickerTitle";
            r14 = Reflect.apply(r11, r1, [r14]);
            r0 = 19;
            r6[r0] = r11;
            r0 = 20;
            r6[r0] = r14;
            r22 = r14;
          case 965:
            r14 = r6[21];
            if (!(r14 === r22)) { block = 987; continue; }
            r14 = r6[22];
            if (!(r14 === r18)) { block = 987; continue; }
            r15 = r6[23];
            block = 1049; continue;
          case 987:
            r14 = r5[6];
            r28 = r14.jsx;
            r14 = r5[4];
            r23 = r14.default;
            r14 = {style: null, children: null};
            r14.style = r18;
            r14.children = r22;
            r14 = Reflect.apply(r28, r1, [r23, r14]);
            r0 = 21;
            r6[r0] = r22;
            r0 = 22;
            r6[r0] = r18;
            r0 = 23;
            r6[r0] = r14;
            r15 = r14;
          case 1049:
            r14 = r6[24];
            if (!(r14 === r20)) { block = 1063; continue; }
            r14 = r6[25];
            block = 1146; continue;
          case 1063:
            r18 = r5[6];
            r23 = r18.jsx;
            r18 = r5[3];
            r22 = r18.View;
            r18 = {style: null};
            r28 = r5[10];
            r30 = r28.preview;
            r28 = [];
            r28[0] = r30;
            r30 = {backgroundColor: null};
            r30.backgroundColor = r20;
            r28[1] = r30;
            r18.style = r28;
            r18 = Reflect.apply(r23, r1, [r22, r18]);
            r0 = 24;
            r6[r0] = r20;
            r0 = 25;
            r6[r0] = r18;
            r14 = r18;
          case 1146:
            r18 = r6[26];
            if (!(r18 === r11)) { block = 1160; continue; }
            r22 = r6[27];
            block = 1186; continue;
          case 1160:
            r18 = "settings.brand.answer.color.hue";
            r18 = Reflect.apply(r11, r1, [r18]);
            r0 = 26;
            r6[r0] = r11;
            r0 = 27;
            r6[r0] = r18;
            r22 = r18;
          case 1186:
            r18 = r6[28];
            r23 = H.globalValue("Symbol");
            r16 = r23.for;
            r16 = Reflect.apply(r16, r23, [r27]);
            if (r18 === r16) { block = 1216; continue; }
            r28 = r6[28];
            block = 1274; continue;
          case 1216:
            r16 = r5[6];
            r23 = r16.jsx;
            r16 = r5[3];
            r18 = r16.View;
            r16 = {style: null, children: null};
            r27 = r5[10];
            r27 = r27.hueRow;
            r16.style = r27;
            r16.children = r24;
            r16 = Reflect.apply(r23, r1, [r18, r16]);
            r0 = 28;
            r6[r0] = r16;
            r28 = r16;
          case 1274:
            r18 = r6[29];
            r16 = r21.s;
            if (!(r18 === r16)) { block = 1307; continue; }
            r18 = r6[30];
            r16 = r21.v;
            if (!(r18 === r16)) { block = 1307; continue; }
            r18 = r6[31];
            block = 1347; continue;
          case 1307:
            r16 = make25234(r4);
            r23 = r21.s;
            r0 = 29;
            r6[r0] = r23;
            r23 = r21.v;
            r0 = 30;
            r6[r0] = r23;
            r0 = 31;
            r6[r0] = r16;
            r18 = r16;
          case 1347:
            r23 = r6[32];
            r16 = r10.white;
            if (!(r23 === r16)) { block = 1397; continue; }
            r23 = r6[33];
            r16 = r21.h;
            if (!(r23 === r16)) { block = 1397; continue; }
            r16 = r6[34];
            if (!(r16 === r22)) { block = 1397; continue; }
            r16 = r6[35];
            if (!(r16 === r18)) { block = 1397; continue; }
            r24 = r6[36];
            block = 1508; continue;
          case 1397:
            r16 = r5[6];
            r27 = r16.jsx;
            r23 = r5[7];
            r16 = {label: null, value: null, max: 360, knobColor: null, track: null, onChange: null};
            r16.label = r22;
            r30 = r21.h;
            r16.value = r30;
            r30 = r10.white;
            r16.knobColor = r30;
            r16.track = r28;
            r16.onChange = r18;
            r16 = Reflect.apply(r27, r1, [r23, r16]);
            r23 = r10.white;
            r0 = 32;
            r6[r0] = r23;
            r23 = r21.h;
            r0 = 33;
            r6[r0] = r23;
            r0 = 34;
            r6[r0] = r22;
            r0 = 35;
            r6[r0] = r18;
            r0 = 36;
            r6[r0] = r16;
            r24 = r16;
          case 1508:
            r16 = r6[37];
            if (!(r16 === r11)) { block = 1522; continue; }
            r27 = r6[38];
            block = 1548; continue;
          case 1522:
            r16 = "settings.brand.answer.color.saturation";
            r16 = Reflect.apply(r11, r1, [r16]);
            r0 = 37;
            r6[r0] = r11;
            r0 = 38;
            r6[r0] = r16;
            r27 = r16;
          case 1548:
            r32 = r21.s;
            r31 = r10.white;
            r18 = r6[39];
            r16 = r21.h;
            if (!(r18 === r16)) { block = 1579; continue; }
            r18 = r6[40];
            block = 1633; continue;
          case 1579:
            r16 = r12[10];
            r16 = Reflect.apply(r17, r1, [r16]);
            r22 = r16.hsvToHex;
            r16 = r21.h;
            r0 = 1;
            r16 = Reflect.apply(r22, r1, [r16, r0, r0]);
            r22 = r21.h;
            r0 = 39;
            r6[r0] = r22;
            r0 = 40;
            r6[r0] = r16;
            r18 = r16;
          case 1633:
            r16 = r6[41];
            if (!(r16 === r18)) { block = 1647; continue; }
            r22 = r6[42];
            block = 1730; continue;
          case 1647:
            r16 = r5[6];
            r28 = r16.jsx;
            r16 = r5[3];
            r23 = r16.View;
            r16 = {style: null};
            r30 = r5[10];
            r33 = r30.plainTrack;
            r30 = [];
            r30[0] = r33;
            r33 = {backgroundColor: null};
            r33.backgroundColor = r18;
            r30[1] = r33;
            r16.style = r30;
            r16 = Reflect.apply(r28, r1, [r23, r16]);
            r0 = 41;
            r6[r0] = r18;
            r0 = 42;
            r6[r0] = r16;
            r22 = r16;
          case 1730:
            r18 = r6[43];
            r16 = r21.h;
            if (!(r18 === r16)) { block = 1764; continue; }
            r18 = r6[44];
            r16 = r21.v;
            if (!(r18 === r16)) { block = 1764; continue; }
            r18 = r6[45];
            block = 1805; continue;
          case 1764:
            r16 = make25235(r4);
            r23 = r21.h;
            r0 = 43;
            r6[r0] = r23;
            r23 = r21.v;
            r0 = 44;
            r6[r0] = r23;
            r0 = 45;
            r6[r0] = r16;
            r18 = r16;
          case 1805:
            r23 = r6[46];
            r16 = r10.white;
            if (!(r23 === r16)) { block = 1862; continue; }
            r23 = r6[47];
            r16 = r21.s;
            if (!(r23 === r16)) { block = 1862; continue; }
            r16 = r6[48];
            if (!(r16 === r27)) { block = 1862; continue; }
            r16 = r6[49];
            if (!(r16 === r22)) { block = 1862; continue; }
            r16 = r6[50];
            if (!(r16 === r18)) { block = 1862; continue; }
            r23 = r6[51];
            block = 1967; continue;
          case 1862:
            r16 = r5[6];
            r30 = r16.jsx;
            r28 = r5[7];
            r16 = {label: null, value: null, max: 1, knobColor: null, track: null, onChange: null};
            r16.label = r27;
            r16.value = r32;
            r16.knobColor = r31;
            r16.track = r22;
            r16.onChange = r18;
            r16 = Reflect.apply(r30, r1, [r28, r16]);
            r28 = r10.white;
            r0 = 46;
            r6[r0] = r28;
            r28 = r21.s;
            r0 = 47;
            r6[r0] = r28;
            r0 = 48;
            r6[r0] = r27;
            r0 = 49;
            r6[r0] = r22;
            r0 = 50;
            r6[r0] = r18;
            r0 = 51;
            r6[r0] = r16;
            r23 = r16;
          case 1967:
            r16 = r6[52];
            if (!(r16 === r11)) { block = 1981; continue; }
            r18 = r6[53];
            block = 2007; continue;
          case 1981:
            r16 = "settings.brand.answer.color.brightness";
            r16 = Reflect.apply(r11, r1, [r16]);
            r0 = 52;
            r6[r0] = r11;
            r0 = 53;
            r6[r0] = r16;
            r18 = r16;
          case 2007:
            r31 = r21.v;
            r30 = r10.white;
            r22 = r6[54];
            r16 = r21.h;
            if (!(r22 === r16)) { block = 2052; continue; }
            r22 = r6[55];
            r16 = r21.s;
            if (!(r22 === r16)) { block = 2052; continue; }
            r16 = r6[56];
            block = 2123; continue;
          case 2052:
            r12 = r12[10];
            r12 = Reflect.apply(r17, r1, [r12]);
            r22 = r12.hsvToHex;
            r17 = r21.h;
            r12 = r21.s;
            r0 = 1;
            r12 = Reflect.apply(r22, r1, [r17, r12, r0]);
            r17 = r21.h;
            r0 = 54;
            r6[r0] = r17;
            r17 = r21.s;
            r0 = 55;
            r6[r0] = r17;
            r0 = 56;
            r6[r0] = r12;
            r16 = r12;
          case 2123:
            r12 = r6[57];
            if (!(r12 === r16)) { block = 2137; continue; }
            r17 = r6[58];
            block = 2220; continue;
          case 2137:
            r12 = r5[6];
            r27 = r12.jsx;
            r12 = r5[3];
            r22 = r12.View;
            r12 = {style: null};
            r28 = r5[10];
            r32 = r28.plainTrack;
            r28 = [];
            r28[0] = r32;
            r32 = {backgroundColor: null};
            r32.backgroundColor = r16;
            r28[1] = r32;
            r12.style = r28;
            r12 = Reflect.apply(r27, r1, [r22, r12]);
            r0 = 57;
            r6[r0] = r16;
            r0 = 58;
            r6[r0] = r12;
            r17 = r12;
          case 2220:
            r16 = r6[59];
            r12 = r21.h;
            if (!(r16 === r12)) { block = 2253; continue; }
            r16 = r6[60];
            r12 = r21.s;
            if (!(r16 === r12)) { block = 2253; continue; }
            r16 = r6[61];
            block = 2293; continue;
          case 2253:
            r12 = make25236(r4);
            r22 = r21.h;
            r0 = 59;
            r6[r0] = r22;
            r22 = r21.s;
            r0 = 60;
            r6[r0] = r22;
            r0 = 61;
            r6[r0] = r12;
            r16 = r12;
          case 2293:
            r22 = r6[62];
            r12 = r10.white;
            if (!(r22 === r12)) { block = 2351; continue; }
            r22 = r6[63];
            r12 = r21.v;
            if (!(r22 === r12)) { block = 2351; continue; }
            r12 = r6[64];
            if (!(r12 === r18)) { block = 2351; continue; }
            r12 = r6[65];
            if (!(r12 === r17)) { block = 2351; continue; }
            r12 = r6[66];
            if (!(r12 === r16)) { block = 2351; continue; }
            r22 = r6[67];
            block = 2457; continue;
          case 2351:
            r12 = r5[6];
            r28 = r12.jsx;
            r27 = r5[7];
            r12 = {label: null, value: null, max: 1, knobColor: null, track: null, onChange: null};
            r12.label = r18;
            r12.value = r31;
            r12.knobColor = r30;
            r12.track = r17;
            r12.onChange = r16;
            r12 = Reflect.apply(r28, r1, [r27, r12]);
            r27 = r10.white;
            r0 = 62;
            r6[r0] = r27;
            r21 = r21.v;
            r0 = 63;
            r6[r0] = r21;
            r0 = 64;
            r6[r0] = r18;
            r0 = 65;
            r6[r0] = r17;
            r0 = 66;
            r6[r0] = r16;
            r0 = 67;
            r6[r0] = r12;
            r22 = r12;
          case 2457:
            r16 = r6[68];
            r12 = r10.textMuted;
            if (!(r16 === r12)) { block = 2476; continue; }
            r17 = r6[69];
            block = 2535; continue;
          case 2476:
            r12 = r5[10];
            r16 = r12.fieldLabel;
            r12 = [];
            r12[0] = r16;
            r16 = {color: null};
            r18 = r10.textMuted;
            r16.color = r18;
            r12[1] = r16;
            r16 = r10.textMuted;
            r0 = 68;
            r6[r0] = r16;
            r0 = 69;
            r6[r0] = r12;
            r17 = r12;
          case 2535:
            r12 = r6[70];
            if (!(r12 === r11)) { block = 2549; continue; }
            r16 = r6[71];
            block = 2575; continue;
          case 2549:
            r12 = "settings.brand.answer.color.hex";
            r12 = Reflect.apply(r11, r1, [r12]);
            r0 = 70;
            r6[r0] = r11;
            r0 = 71;
            r6[r0] = r12;
            r16 = r12;
          case 2575:
            r12 = r6[72];
            if (!(r12 === r17)) { block = 2597; continue; }
            r12 = r6[73];
            if (!(r12 === r16)) { block = 2597; continue; }
            r21 = r6[74];
            block = 2659; continue;
          case 2597:
            r12 = r5[6];
            r27 = r12.jsx;
            r12 = r5[4];
            r18 = r12.default;
            r12 = {style: null, children: null};
            r12.style = r17;
            r12.children = r16;
            r12 = Reflect.apply(r27, r1, [r18, r12]);
            r0 = 72;
            r6[r0] = r17;
            r0 = 73;
            r6[r0] = r16;
            r0 = 74;
            r6[r0] = r12;
            r21 = r12;
          case 2659:
            r16 = r6[75];
            r12 = r10.border;
            if (!(r16 === r12)) { block = 2705; continue; }
            r16 = r6[76];
            r12 = r10.sunkenBg;
            if (!(r16 === r12)) { block = 2705; continue; }
            r16 = r6[77];
            r12 = r10.text;
            if (!(r16 === r12)) { block = 2705; continue; }
            r17 = r6[78];
            block = 2812; continue;
          case 2705:
            r12 = r5[10];
            r16 = r12.hexInput;
            r12 = [];
            r12[0] = r16;
            r16 = {color: null, backgroundColor: null, borderColor: null};
            r18 = r10.text;
            r16.color = r18;
            r18 = r10.sunkenBg;
            r16.backgroundColor = r18;
            r18 = r10.border;
            r16.borderColor = r18;
            r12[1] = r16;
            r16 = r10.border;
            r0 = 75;
            r6[r0] = r16;
            r16 = r10.sunkenBg;
            r0 = 76;
            r6[r0] = r16;
            r16 = r10.text;
            r0 = 77;
            r6[r0] = r16;
            r0 = 78;
            r6[r0] = r12;
            r17 = r12;
          case 2812:
            r12 = r6[79];
            if (!(r12 === r11)) { block = 2826; continue; }
            r16 = r6[80];
            block = 2852; continue;
          case 2826:
            r12 = "settings.brand.answer.color.hex";
            r12 = Reflect.apply(r11, r1, [r12]);
            r0 = 79;
            r6[r0] = r11;
            r0 = 80;
            r6[r0] = r12;
            r16 = r12;
          case 2852:
            r12 = r6[81];
            if (!(r12 === r26)) { block = 2890; continue; }
            r12 = r6[82];
            if (!(r12 === r25)) { block = 2890; continue; }
            r12 = r6[83];
            if (!(r12 === r17)) { block = 2890; continue; }
            r12 = r6[84];
            if (!(r12 === r16)) { block = 2890; continue; }
            r18 = r6[85];
            block = 2982; continue;
          case 2890:
            r12 = r5[6];
            r28 = r12.jsx;
            r12 = r5[5];
            r27 = r12.default;
            r12 = {style: null, value: null, onChangeText: null, onEndEditing: null, autoCapitalize: "none", autoCorrect: false, accessibilityLabel: null};
            r12.style = r17;
            r12.value = r25;
            r12.onChangeText = r29;
            r12.onEndEditing = r26;
            r12.accessibilityLabel = r16;
            r12 = Reflect.apply(r28, r1, [r27, r12]);
            r0 = 81;
            r6[r0] = r26;
            r0 = 82;
            r6[r0] = r25;
            r0 = 83;
            r6[r0] = r17;
            r0 = 84;
            r6[r0] = r16;
            r0 = 85;
            r6[r0] = r12;
            r18 = r12;
          case 2982:
            r16 = r6[86];
            r12 = r10.textMuted;
            if (!(r16 === r12)) { block = 3001; continue; }
            r25 = r6[87];
            block = 3060; continue;
          case 3001:
            r12 = r5[10];
            r16 = r12.note;
            r12 = [];
            r12[0] = r16;
            r16 = {color: null};
            r17 = r10.textMuted;
            r16.color = r17;
            r12[1] = r16;
            r16 = r10.textMuted;
            r0 = 86;
            r6[r0] = r16;
            r0 = 87;
            r6[r0] = r12;
            r25 = r12;
          case 3060:
            r12 = r6[88];
            if (!(r12 === r11)) { block = 3074; continue; }
            r16 = r6[89];
            block = 3100; continue;
          case 3074:
            r12 = "settings.brand.answer.color.note";
            r12 = Reflect.apply(r11, r1, [r12]);
            r0 = 88;
            r6[r0] = r11;
            r0 = 89;
            r6[r0] = r12;
            r16 = r12;
          case 3100:
            r12 = r6[90];
            if (!(r12 === r25)) { block = 3122; continue; }
            r12 = r6[91];
            if (!(r12 === r16)) { block = 3122; continue; }
            r17 = r6[92];
            block = 3184; continue;
          case 3122:
            r12 = r5[6];
            r27 = r12.jsx;
            r12 = r5[4];
            r26 = r12.default;
            r12 = {style: null, children: null};
            r12.style = r25;
            r12.children = r16;
            r12 = Reflect.apply(r27, r1, [r26, r12]);
            r0 = 90;
            r6[r0] = r25;
            r0 = 91;
            r6[r0] = r16;
            r0 = 92;
            r6[r0] = r12;
            r17 = r12;
          case 3184:
            r12 = r6[93];
            if (!(r12 === r24)) { block = 3241; continue; }
            r12 = r6[94];
            if (!(r12 === r23)) { block = 3241; continue; }
            r12 = r6[95];
            if (!(r12 === r22)) { block = 3241; continue; }
            r12 = r6[96];
            if (!(r12 === r21)) { block = 3241; continue; }
            r12 = r6[97];
            if (!(r12 === r18)) { block = 3241; continue; }
            r12 = r6[98];
            if (!(r12 === r17)) { block = 3241; continue; }
            r12 = r6[99];
            block = 3373; continue;
          case 3241:
            r16 = r5[6];
            r26 = r16.jsxs;
            r16 = r5[3];
            r25 = r16.ScrollView;
            r16 = {style: null, showsVerticalScrollIndicator: false, children: null};
            r27 = r5[10];
            r27 = r27.body;
            r16.style = r27;
            r27 = [];
            r27[0] = r24;
            r27[1] = r23;
            r27[2] = r22;
            r27[3] = r21;
            r27[4] = r18;
            r27[5] = r17;
            r16.children = r27;
            r16 = Reflect.apply(r26, r1, [r25, r16]);
            r0 = 93;
            r6[r0] = r24;
            r0 = 94;
            r6[r0] = r23;
            r0 = 95;
            r6[r0] = r22;
            r0 = 96;
            r6[r0] = r21;
            r0 = 97;
            r6[r0] = r18;
            r0 = 98;
            r6[r0] = r17;
            r0 = 99;
            r6[r0] = r16;
            r12 = r16;
          case 3373:
            r17 = r6[100];
            r16 = r10.sunkenBg;
            if (!(r17 === r16)) { block = 3393; continue; }
            r21 = r6[101];
            block = 3454; continue;
          case 3393:
            r16 = r5[10];
            r17 = r16.button;
            r16 = [];
            r16[0] = r17;
            r17 = {backgroundColor: null};
            r18 = r10.sunkenBg;
            r17.backgroundColor = r18;
            r16[1] = r17;
            r17 = r10.sunkenBg;
            r0 = 100;
            r6[r0] = r17;
            r0 = 101;
            r6[r0] = r16;
            r21 = r16;
          case 3454:
            r17 = r6[102];
            r16 = r10.text;
            if (!(r17 === r16)) { block = 3473; continue; }
            r22 = r6[103];
            block = 3532; continue;
          case 3473:
            r16 = r5[10];
            r17 = r16.buttonText;
            r16 = [];
            r16[0] = r17;
            r17 = {color: null};
            r18 = r10.text;
            r17.color = r18;
            r16[1] = r17;
            r17 = r10.text;
            r0 = 102;
            r6[r0] = r17;
            r0 = 103;
            r6[r0] = r16;
            r22 = r16;
          case 3532:
            r16 = r6[104];
            if (!(r16 === r11)) { block = 3546; continue; }
            r17 = r6[105];
            block = 3572; continue;
          case 3546:
            r16 = "common.cancel";
            r16 = Reflect.apply(r11, r1, [r16]);
            r0 = 104;
            r6[r0] = r11;
            r0 = 105;
            r6[r0] = r16;
            r17 = r16;
          case 3572:
            r16 = r6[106];
            if (!(r16 === r22)) { block = 3594; continue; }
            r16 = r6[107];
            if (!(r16 === r17)) { block = 3594; continue; }
            r18 = r6[108];
            block = 3656; continue;
          case 3594:
            r16 = r5[6];
            r24 = r16.jsx;
            r16 = r5[4];
            r23 = r16.default;
            r16 = {style: null, children: null};
            r16.style = r22;
            r16.children = r17;
            r16 = Reflect.apply(r24, r1, [r23, r16]);
            r0 = 106;
            r6[r0] = r22;
            r0 = 107;
            r6[r0] = r17;
            r0 = 108;
            r6[r0] = r16;
            r18 = r16;
          case 3656:
            r16 = r6[109];
            if (!(r16 === r9)) { block = 3686; continue; }
            r16 = r6[110];
            if (!(r16 === r21)) { block = 3686; continue; }
            r16 = r6[111];
            if (!(r16 === r18)) { block = 3686; continue; }
            r16 = r6[112];
            block = 3763; continue;
          case 3686:
            r17 = r5[6];
            r23 = r17.jsx;
            r17 = r5[3];
            r22 = r17.Pressable;
            r17 = {style: null, onPress: null, children: null};
            r17.style = r21;
            r17.onPress = r9;
            r17.children = r18;
            r17 = Reflect.apply(r23, r1, [r22, r17]);
            r0 = 109;
            r6[r0] = r9;
            r0 = 110;
            r6[r0] = r21;
            r0 = 111;
            r6[r0] = r18;
            r0 = 112;
            r6[r0] = r17;
            r16 = r17;
          case 3763:
            r18 = r6[113];
            r17 = r10.primary;
            if (!(r18 === r17)) { block = 3782; continue; }
            r18 = r6[114];
            block = 3841; continue;
          case 3782:
            r17 = r5[10];
            r21 = r17.button;
            r17 = [];
            r17[0] = r21;
            r21 = {backgroundColor: null};
            r22 = r10.primary;
            r21.backgroundColor = r22;
            r17[1] = r21;
            r21 = r10.primary;
            r0 = 113;
            r6[r0] = r21;
            r0 = 114;
            r6[r0] = r17;
            r18 = r17;
          case 3841:
            r17 = r6[115];
            if (!(r17 === r20)) { block = 3871; continue; }
            r17 = r6[116];
            if (!(r17 === r9)) { block = 3871; continue; }
            r17 = r6[117];
            if (!(r17 === r19)) { block = 3871; continue; }
            r17 = r6[118];
            block = 3907; continue;
          case 3871:
            r4 = make25237(r4);
            r0 = 115;
            r6[r0] = r20;
            r0 = 116;
            r6[r0] = r9;
            r0 = 117;
            r6[r0] = r19;
            r0 = 118;
            r6[r0] = r4;
            r17 = r4;
          case 3907:
            r19 = r6[119];
            r4 = r10.white;
            if (!(r19 === r4)) { block = 3927; continue; }
            r19 = r6[120];
            block = 3988; continue;
          case 3927:
            r4 = r5[10];
            r20 = r4.buttonText;
            r4 = [];
            r4[0] = r20;
            r20 = {color: null};
            r21 = r10.white;
            r20.color = r21;
            r4[1] = r20;
            r10 = r10.white;
            r0 = 119;
            r6[r0] = r10;
            r0 = 120;
            r6[r0] = r4;
            r19 = r4;
          case 3988:
            r4 = r6[121];
            if (!(r4 === r11)) { block = 4002; continue; }
            r10 = r6[122];
            block = 4028; continue;
          case 4002:
            r4 = "common.confirm";
            r4 = Reflect.apply(r11, r1, [r4]);
            r0 = 121;
            r6[r0] = r11;
            r0 = 122;
            r6[r0] = r4;
            r10 = r4;
          case 4028:
            r4 = r6[123];
            if (!(r4 === r19)) { block = 4050; continue; }
            r4 = r6[124];
            if (!(r4 === r10)) { block = 4050; continue; }
            r11 = r6[125];
            block = 4112; continue;
          case 4050:
            r4 = r5[6];
            r21 = r4.jsx;
            r4 = r5[4];
            r20 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r19;
            r4.children = r10;
            r4 = Reflect.apply(r21, r1, [r20, r4]);
            r0 = 123;
            r6[r0] = r19;
            r0 = 124;
            r6[r0] = r10;
            r0 = 125;
            r6[r0] = r4;
            r11 = r4;
          case 4112:
            r4 = r6[126];
            if (!(r4 === r18)) { block = 4142; continue; }
            r4 = r6[127];
            if (!(r4 === r17)) { block = 4142; continue; }
            r4 = r6[128];
            if (!(r4 === r11)) { block = 4142; continue; }
            r10 = r6[129];
            block = 4219; continue;
          case 4142:
            r4 = r5[6];
            r20 = r4.jsx;
            r4 = r5[3];
            r19 = r4.Pressable;
            r4 = {style: null, onPress: null, children: null};
            r4.style = r18;
            r4.onPress = r17;
            r4.children = r11;
            r4 = Reflect.apply(r20, r1, [r19, r4]);
            r0 = 126;
            r6[r0] = r18;
            r0 = 127;
            r6[r0] = r17;
            r0 = 128;
            r6[r0] = r11;
            r0 = 129;
            r6[r0] = r4;
            r10 = r4;
          case 4219:
            r4 = r6[130];
            if (!(r4 === r16)) { block = 4241; continue; }
            r4 = r6[131];
            if (!(r4 === r10)) { block = 4241; continue; }
            r11 = r6[132];
            block = 4325; continue;
          case 4241:
            r4 = r5[6];
            r18 = r4.jsxs;
            r4 = r5[3];
            r17 = r4.View;
            r4 = {style: null, children: null};
            r19 = r5[10];
            r19 = r19.actions;
            r4.style = r19;
            r19 = [];
            r19[0] = r16;
            r19[1] = r10;
            r4.children = r19;
            r4 = Reflect.apply(r18, r1, [r17, r4]);
            r0 = 130;
            r6[r0] = r16;
            r0 = 131;
            r6[r0] = r10;
            r0 = 132;
            r6[r0] = r4;
            r11 = r4;
          case 4325:
            r4 = r6[133];
            if (!(r4 === r15)) { block = 4371; continue; }
            r4 = r6[134];
            if (!(r4 === r14)) { block = 4371; continue; }
            r4 = r6[135];
            if (!(r4 === r12)) { block = 4371; continue; }
            r4 = r6[136];
            if (!(r4 === r11)) { block = 4371; continue; }
            r4 = r6[137];
            if (!(r4 === r8)) { block = 4371; continue; }
            r10 = r6[138];
            block = 4486; continue;
          case 4371:
            r4 = r5[6];
            r17 = r4.jsxs;
            r4 = r5[3];
            r16 = r4.Pressable;
            r4 = {style: null, onPress: null, children: null};
            r4.style = r8;
            r18 = r5[8];
            r4.onPress = r18;
            r18 = [];
            r18[0] = r15;
            r18[1] = r14;
            r18[2] = r12;
            r18[3] = r11;
            r4.children = r18;
            r4 = Reflect.apply(r17, r1, [r16, r4]);
            r0 = 133;
            r6[r0] = r15;
            r0 = 134;
            r6[r0] = r14;
            r0 = 135;
            r6[r0] = r12;
            r0 = 136;
            r6[r0] = r11;
            r0 = 137;
            r6[r0] = r8;
            r0 = 138;
            r6[r0] = r4;
            r10 = r4;
          case 4486:
            r4 = r6[139];
            if (!(r4 === r9)) { block = 4508; continue; }
            r4 = r6[140];
            if (!(r4 === r10)) { block = 4508; continue; }
            r8 = r6[141];
            block = 4578; continue;
          case 4508:
            r4 = r5[6];
            r12 = r4.jsx;
            r4 = r5[3];
            r11 = r4.Pressable;
            r4 = {style: null, onPress: null, children: null};
            r4.style = r13;
            r4.onPress = r9;
            r4.children = r10;
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r0 = 139;
            r6[r0] = r9;
            r0 = 140;
            r6[r0] = r10;
            r0 = 141;
            r6[r0] = r4;
            r8 = r4;
          case 4578:
            r4 = r6[142];
            if (!(r4 === r9)) { block = 4608; continue; }
            r4 = r6[143];
            if (!(r4 === r8)) { block = 4608; continue; }
            r4 = r6[144];
            if (!(r4 === r7)) { block = 4608; continue; }
            r4 = r6[145];
            block = 4686; continue;
          case 4608:
            r10 = r5[6];
            r11 = r10.jsx;
            r5 = r5[3];
            r10 = r5.Modal;
            r5 = {visible: null, transparent: true, animationType: "fade", onRequestClose: null, children: null};
            r5.visible = r7;
            r5.onRequestClose = r9;
            r5.children = r8;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 142;
            r6[r0] = r9;
            r0 = 143;
            r6[r0] = r8;
            r0 = 144;
            r6[r0] = r7;
            r0 = 145;
            r6[r0] = r5;
            r4 = r5;
          case 4686:
            return r4;
        }
      }
    }, env);
  }

  // F14486 · _temp2
  function make14486(env) {
    return H.capture(function _temp2() {
      return void 0;
    }, env);
  }

  // F14487 · _temp
  function make14487(env) {
    return H.capture(function _temp(arg1, arg2) {
      const value = env[6];
      const get_jsx = value.jsx;
      const value2 = env[3];
      const get_View = value2.View;
      const value3 = {style: null};
      const value4 = env[10];
      const get_hueSegment = value4.hueSegment;
      const value5 = [];
      value5[0] = get_hueSegment;
      const value6 = {backgroundColor: null};
      const value7 = env[0];
      const value8 = env[1];
      const value9 = value8[10];
      const value10 = value7(value9);
      const get_hsvToHex = value10.hsvToHex;
      const value11 = arg2 * 30;
      const value12 = get_hsvToHex(value11, 1, 1);
      value6.backgroundColor = value12;
      value5[1] = value6;
      value3.style = value5;
      return get_jsx(get_View, value3, arg2);
    }, env);
  }

  // F25228
  function make25228(env) {
    return H.capture(function fn25228(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r4 = globalThis;
      r7 = H.globalValue("Math");
      r5 = r7.min;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r3 = r6[2];
      r10 = r3.current;
      if (!(r10)) {
        r10 = 1;
      }
      r3 = arg1;
      r3 = r3 / r10;
      r0 = 0;
      r3 = Reflect.apply(r8, r9, [r0, r3]);
      r0 = 1;
      r7 = Reflect.apply(r5, r7, [r0, r3]);
      r3 = r6[1];
      r5 = H.globalValue("Math");
      r4 = r5.round;
      r6 = r6[0];
      r6 = r7 * r6;
      r0 = 100;
      r1 = r6 * r0;
      r4 = Reflect.apply(r4, r5, [r1]);
      r0 = r4 / r0;
      r2 = void 0;
      r3 = Reflect.apply(r3, r2, [r0]);
      return r2;
    }, env);
  }

  // F25229
  function make25229(env) {
    return H.capture(function fn25229() {
      const get_p = env.p;
      const value = get_p[3];
      const get_PanResponder = value.PanResponder;
      const get_create = get_PanResponder.create;
      const value2 = {onStartShouldSetPanResponder: null, onMoveShouldSetPanResponder: null, onPanResponderGrant: null, onPanResponderMove: null};
      value2.onStartShouldSetPanResponder = make33060(void 0);
      value2.onMoveShouldSetPanResponder = make33061(void 0);
      value2.onPanResponderGrant = make33062(env);
      value2.onPanResponderMove = make33063(env);
      return Reflect.apply(get_create, get_PanResponder, [value2]);
    }, env);
  }

  // F25230 · onLayout
  function make25230(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[2];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      value.current = get_width;
      return void 0;
    }, env);
  }

  // F25231 · t1
  function make25231(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env.p;
      r8 = r5[0];
      r7 = r5[1];
      r5 = r7[10];
      r3 = void 0;
      r5 = Reflect.apply(r8, r3, [r5]);
      r6 = r5.hexToHsv;
      r5 = env;
      r5 = r5[1];
      r4 = null;
      if (!(!(r5 == r4))) {
        r7 = r7[10];
        r7 = Reflect.apply(r8, r3, [r7]);
        r7 = r7.hsvToHex;
        r0 = 0.9;
        r1 = 0.6;
        r2 = 210;
        r5 = Reflect.apply(r7, r3, [r2, r1, r0]);
      }
      r5 = Reflect.apply(r6, r3, [r5]);
      return r5;
    }, env);
  }

  // F25232 · t2
  function make25232(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r6 = r5[0];
      r3 = void 0;
      if (!(r6)) {
        return r3;
      }
      r6 = env.p;
      r8 = r6[0];
      r7 = r6[1];
      r6 = r7[10];
      r6 = Reflect.apply(r8, r3, [r6]);
      r9 = r6.normalizeHex;
      r6 = r5[1];
      r6 = Reflect.apply(r9, r3, [r6]);
      r4 = null;
      if (!(!(r6 == r4))) {
        r9 = r7[10];
        r9 = Reflect.apply(r8, r3, [r9]);
        r9 = r9.hsvToHex;
        r0 = 0.9;
        r1 = 0.6;
        r2 = 210;
        r6 = Reflect.apply(r9, r3, [r2, r1, r0]);
      }
      r7 = r7[10];
      r7 = Reflect.apply(r8, r3, [r7]);
      r7 = r7.hexToHsv;
      r8 = Reflect.apply(r7, r3, [r6]);
      r7 = r5[5];
      r7 = Reflect.apply(r7, r3, [r8]);
      r5 = r5[7];
      r5 = Reflect.apply(r5, r3, [r6]);
      return r3;
    }, env);
  }

  // F25233 · t6
  function make25233(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = env.p;
      r5 = r2[0];
      r3 = r2[1];
      r2 = r3[10];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r4 = r2.normalizeHex;
      r2 = r1[6];
      r2 = Reflect.apply(r4, r0, [r2]);
      if (!(r2)) {
        r6 = r1[7];
        r4 = r1[8];
        r4 = Reflect.apply(r6, r0, [r4]);
      } else {
        r4 = r1[5];
        r3 = r3[10];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.hexToHsv;
        r3 = Reflect.apply(r3, r0, [r2]);
        r3 = Reflect.apply(r4, r0, [r3]);
        r1 = r1[7];
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F25234 · t15
  function make25234(env) {
    return H.capture(function t15(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[5];
      const value2 = make33064(scope);
      value(value2);
      const value3 = env[7];
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[10];
      const value7 = value4(value6);
      const get_hsvToHex = value7.hsvToHex;
      const value8 = env[4];
      const get_s = value8.s;
      const get_v = value8.v;
      const value9 = get_hsvToHex(arg1, get_s, get_v);
      value3(value9);
      return void 0;
    }, env);
  }

  // F25235 · t22
  function make25235(env) {
    return H.capture(function t22(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[5];
      const value2 = make33065(scope);
      value(value2);
      const value3 = env[7];
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[10];
      const value7 = value4(value6);
      const get_hsvToHex = value7.hsvToHex;
      const value8 = env[4];
      const get_h = value8.h;
      const get_v = value8.v;
      const value9 = get_hsvToHex(get_h, arg1, get_v);
      value3(value9);
      return void 0;
    }, env);
  }

  // F25236 · t29
  function make25236(env) {
    return H.capture(function t29(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[5];
      const value2 = make33066(scope);
      value(value2);
      const value3 = env[7];
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[10];
      const value7 = value4(value6);
      const get_hsvToHex = value7.hsvToHex;
      const value8 = env[4];
      const get_h = value8.h;
      const get_s = value8.s;
      const value9 = get_hsvToHex(get_h, get_s, arg1);
      value3(value9);
      return void 0;
    }, env);
  }

  // F25237 · t47
  function make25237(env) {
    return H.capture(function t47() {
      const value = env[2];
      const value2 = env[8];
      value(value2);
      const value3 = env[3];
      value3();
      return void 0;
    }, env);
  }

  // F33060 · onStartShouldSetPanResponder
  function make33060(env) {
    return H.capture(function onStartShouldSetPanResponder() {
      return true;
    }, env);
  }

  // F33061 · onMoveShouldSetPanResponder
  function make33061(env) {
    return H.capture(function onMoveShouldSetPanResponder() {
      return true;
    }, env);
  }

  // F33062 · onPanResponderGrant
  function make33062(env) {
    return H.capture(function onPanResponderGrant(arg1) {
      const value = env[3];
      const get_nativeEvent = arg1.nativeEvent;
      const get_locationX = get_nativeEvent.locationX;
      return value(get_locationX);
    }, env);
  }

  // F33063 · onPanResponderMove
  function make33063(env) {
    return H.capture(function onPanResponderMove(arg1) {
      const value = env[3];
      const get_nativeEvent = arg1.nativeEvent;
      const get_locationX = get_nativeEvent.locationX;
      return value(get_locationX);
    }, env);
  }

  // F33064
  function make33064(env) {
    return H.capture(function fn33064(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      H.own(value, "h", value2);
      return value;
    }, env);
  }

  // F33065
  function make33065(env) {
    return H.capture(function fn33065(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      H.own(value, "s", value2);
      return value;
    }, env);
  }

  // F33066
  function make33066(env) {
    return H.capture(function fn33066(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      H.own(value, "v", value2);
      return value;
    }, env);
  }

  return make2067(void 0);
};
