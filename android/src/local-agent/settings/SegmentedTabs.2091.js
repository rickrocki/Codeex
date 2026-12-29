// Metro 2091 · SegmentedTabs
module.exports = function(H) {
  // F2092
  function make2092(env) {
    return H.capture(function module2091(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make14672(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14671(scope);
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
      scope[7] = 220;
      const value13 = {code: "(function SegmentedTabsTsx1(){let[indicatorX,indicatorWidth]=this.__closure;return{left:indicatorX.value,width:indicatorWidth.value};})"};
      scope[8] = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {track: null, row: null, indicator: null, segment: null, label: null, pressedDim: null};
      const value15 = {flexShrink: 1, minWidth: 0, alignSelf: "flex-start", justifyContent: "center", borderRadius: 999, borderWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value15.borderWidth = get_hairlineWidth;
      value14.track = value15;
      const value16 = {flexDirection: "row", gap: 2, margin: 3, flexShrink: 1, minWidth: 0};
      value14.row = value16;
      const value17 = {position: "absolute", top: 0, bottom: 0, borderRadius: 999, shadowOffset: null, shadowOpacity: 0.1, shadowRadius: 3, elevation: 2};
      const value18 = {width: 0, height: 1};
      value17.shadowOffset = value18;
      value14.indicator = value17;
      const value19 = {minWidth: 0, alignItems: "center", justifyContent: "center", paddingHorizontal: 14, paddingVertical: 6, borderRadius: 999};
      value14.segment = value19;
      const value20 = {flexShrink: 1, fontSize: 13, fontWeight: "600"};
      value14.label = value20;
      const value21 = {opacity: 0.7};
      value14.pressedDim = value21;
      const value22 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[10] = value22;
      return void 0;
    }, env);
  }

  // F14671 · SegmentedTabs
  function make14671(env) {
    return H.capture(function SegmentedTabs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = H.scope(env);
            r10 = arg1;
            r19 = r7[0];
            r18 = r7[1];
            r8 = r18[7];
            r1 = void 0;
            r8 = Reflect.apply(r19, r1, [r8]);
            r8 = r8.c;
            r0 = 34;
            r8 = Reflect.apply(r8, r1, [r0]);
            r14 = r10.items;
            r9 = r10.value;
            r6[0] = r9;
            r13 = r10.onChange;
            r6[1] = r13;
            r10 = r18[8];
            r10 = Reflect.apply(r19, r1, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r1, []);
            r15 = r10.colors;
            r6[2] = r15;
            r10 = r18[9];
            r10 = Reflect.apply(r19, r1, [r10]);
            r10 = r10.useReduceMotionPreference;
            r10 = Reflect.apply(r10, r1, []);
            r4 = false;
            r2 = r10 !== r4;
            r6[3] = r2;
            r11 = r8[0];
            r16 = globalThis;
            r12 = H.globalValue("Symbol");
            r10 = r12.for;
            r22 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r10, r12, [r22]);
            if (r11 === r10) { block = 157; continue; }
            r11 = r8[0];
            block = 168; continue;
          case 157:
            r10 = {};
            r0 = 0;
            r8[r0] = r10;
            r11 = r10;
          case 168:
            r12 = r7[2];
            r10 = r12.useState;
            r11 = Reflect.apply(r10, r1, [r11]);
            r17 = r11;
            r10 = H.begin(r17);
            r11 = r17;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r20 = r10;
            r3 = r20 === r1;
            r23 = void 0;
            if (r3) { block = 210; continue; }
            r23 = r11;
          case 210:
            r6[4] = r23;
            r11 = void 0;
            if (r3) { block = 244; continue; }
            step = H.next(r10); if (step) { r17 = step.value; } else { r10 = r17 = void 0; };
            r20 = r10;
            r5 = r20 === r1;
            r11 = void 0;
            r3 = r5;
            if (r5) { block = 244; continue; }
            r11 = r17;
            r3 = r5;
          case 244:
            r6[5] = r11;
            if (r3) { block = 254; continue; }
            H.close(r10, false);
          case 254:
            r11 = r7[4];
            r10 = r11.useSharedValue;
            r0 = 0;
            r17 = Reflect.apply(r10, r1, [r0]);
            r6[6] = r17;
            r10 = r11.useSharedValue;
            r10 = Reflect.apply(r10, r1, [r0]);
            r6[7] = r10;
            r20 = r12.useRef;
            r20 = Reflect.apply(r20, r1, [r4]);
            r6[8] = r20;
            r20 = r12.useRef;
            r20 = Reflect.apply(r20, r1, [r9]);
            r6[9] = r20;
            r20 = r8[1];
            r21 = H.globalValue("Symbol");
            r16 = r21.for;
            r16 = Reflect.apply(r16, r21, [r22]);
            if (r20 === r16) { block = 346; continue; }
            r16 = r8[1];
            block = 361; continue;
          case 346:
            r20 = make25412(r6);
            r0 = 1;
            r8[r0] = r20;
            r16 = r20;
          case 361:
            r6[10] = r16;
            r16 = r8[2];
            if (!(r16 === r23)) { block = 415; continue; }
            r16 = r8[3];
            if (!(r16 === r10)) { block = 415; continue; }
            r16 = r8[4];
            if (!(r16 === r17)) { block = 415; continue; }
            r16 = r8[5];
            if (!(r16 === r2)) { block = 415; continue; }
            r16 = r8[6];
            if (!(r16 === r9)) { block = 415; continue; }
            r20 = r8[7];
            r16 = r8[8];
            block = 499; continue;
          case 415:
            r21 = make25413(r6);
            r22 = [];
            r22[0] = r9;
            r22[1] = r23;
            r22[2] = r2;
            r22[3] = r17;
            r22[4] = r10;
            r0 = 2;
            r8[r0] = r23;
            r0 = 3;
            r8[r0] = r10;
            r0 = 4;
            r8[r0] = r17;
            r0 = 5;
            r8[r0] = r2;
            r0 = 6;
            r8[r0] = r9;
            r0 = 7;
            r8[r0] = r21;
            r0 = 8;
            r8[r0] = r22;
            r16 = r22;
            r20 = r21;
          case 499:
            r12 = r12.useEffect;
            r12 = Reflect.apply(r12, r1, [r20, r16]);
            r12 = r11.useAnimatedStyle;
            r20 = r7[8];
            r16 = [];
            r16[0] = r20;
            r16[1] = r17;
            r16[2] = r10;
            r10 = H.scope(null);
            r10[0] = r1;
            r10[1] = r1;
            r22 = r16;
            r17 = H.begin(r22);
            r16 = r22;
            step = H.next(r17); if (step) { r20 = step.value; } else { r17 = r20 = void 0; };
            r16 = r17;
            r2 = r16 === r1;
            r16 = void 0;
            if (r2) { block = 578; continue; }
            r16 = r20;
          case 578:
            r21 = void 0;
            if (r2) { block = 611; continue; }
            r20 = r22;
            step = H.next(r17); if (step) { r20 = step.value; } else { r17 = r20 = void 0; };
            r23 = r17;
            r4 = r23 === r1;
            r21 = void 0;
            r2 = r4;
            if (r4) { block = 611; continue; }
            r21 = r20;
            r2 = r4;
          case 611:
            r10[0] = r21;
            r20 = void 0;
            if (r2) { block = 645; continue; }
            step = H.next(r17); if (step) { r22 = step.value; } else { r17 = r22 = void 0; };
            r23 = r17;
            r4 = r23 === r1;
            r20 = void 0;
            r2 = r4;
            if (r4) { block = 645; continue; }
            r20 = r22;
            r2 = r4;
          case 645:
            r10[1] = r20;
            if (r2) { block = 655; continue; }
            H.close(r17, false);
          case 655:
            r10 = make33155(r10);
            r17 = [];
            r17[0] = r21;
            r17[1] = r20;
            r10.__closure = r17;
            r0 = 4170854126533.0;
            r10.__workletHash = r0;
            r10.__initData = r16;
            r17 = Reflect.apply(r12, r1, [r10]);
            r12 = r8[9];
            r10 = r15.border;
            if (!(r12 === r10)) { block = 738; continue; }
            r12 = r8[10];
            r10 = r15.sunkenBg;
            if (!(r12 === r10)) { block = 738; continue; }
            r10 = r8[11];
            block = 820; continue;
          case 738:
            r12 = r7[10];
            r16 = r12.track;
            r12 = [];
            r12[0] = r16;
            r16 = {backgroundColor: null, borderColor: null};
            r20 = r15.sunkenBg;
            r16.backgroundColor = r20;
            r20 = r15.border;
            r16.borderColor = r20;
            r12[1] = r16;
            r16 = r15.border;
            r0 = 9;
            r8[r0] = r16;
            r16 = r15.sunkenBg;
            r0 = 10;
            r8[r0] = r16;
            r0 = 11;
            r8[r0] = r12;
            r10 = r12;
          case 820:
            r16 = r8[12];
            r12 = r15.cardBg;
            if (!(r16 === r12)) { block = 839; continue; }
            r16 = r8[13];
            block = 901; continue;
          case 839:
            r12 = {backgroundColor: null, shadowColor: null};
            r20 = r15.cardBg;
            r12.backgroundColor = r20;
            r18 = r18[10];
            r18 = Reflect.apply(r19, r1, [r18]);
            r18 = r18.ink;
            r18 = r18.shadow;
            r12.shadowColor = r18;
            r18 = r15.cardBg;
            r0 = 12;
            r8[r0] = r18;
            r0 = 13;
            r8[r0] = r12;
            r16 = r12;
          case 901:
            r12 = r8[14];
            if (!(r12 === r17)) { block = 923; continue; }
            r12 = r8[15];
            if (!(r12 === r16)) { block = 923; continue; }
            r12 = r8[16];
            block = 1012; continue;
          case 923:
            r18 = r7[6];
            r19 = r18.jsx;
            r11 = r11.default;
            r18 = r11.View;
            r11 = {pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no", style: null};
            r20 = r7[10];
            r21 = r20.indicator;
            r20 = [];
            r20[0] = r21;
            r20[1] = r16;
            r20[2] = r17;
            r11.style = r20;
            r11 = Reflect.apply(r19, r1, [r18, r11]);
            r0 = 14;
            r8[r0] = r17;
            r0 = 15;
            r8[r0] = r16;
            r0 = 16;
            r8[r0] = r11;
            r12 = r11;
          case 1012:
            r16 = r8[17];
            r11 = r15.text;
            if (!(r16 === r11)) { block = 1071; continue; }
            r16 = r8[18];
            r11 = r15.textMuted;
            if (!(r16 === r11)) { block = 1071; continue; }
            r11 = r8[19];
            if (!(r11 === r14)) { block = 1071; continue; }
            r11 = r8[20];
            if (!(r11 === r13)) { block = 1071; continue; }
            r11 = r8[21];
            if (!(r11 === r9)) { block = 1071; continue; }
            r11 = r8[22];
            block = 1237; continue;
          case 1071:
            r17 = r8[23];
            r16 = r15.text;
            if (!(r17 === r16)) { block = 1119; continue; }
            r17 = r8[24];
            r16 = r15.textMuted;
            if (!(r17 === r16)) { block = 1119; continue; }
            r16 = r8[25];
            if (!(r16 === r13)) { block = 1119; continue; }
            r16 = r8[26];
            if (!(r16 === r9)) { block = 1119; continue; }
            r16 = r8[27];
            block = 1172; continue;
          case 1119:
            r6 = make25414(r6);
            r17 = r15.text;
            r0 = 23;
            r8[r0] = r17;
            r17 = r15.textMuted;
            r0 = 24;
            r8[r0] = r17;
            r0 = 25;
            r8[r0] = r13;
            r0 = 26;
            r8[r0] = r9;
            r0 = 27;
            r8[r0] = r6;
            r16 = r6;
          case 1172:
            r6 = r14.map;
            r6 = Reflect.apply(r6, r14, [r16]);
            r16 = r15.text;
            r0 = 17;
            r8[r0] = r16;
            r15 = r15.textMuted;
            r0 = 18;
            r8[r0] = r15;
            r0 = 19;
            r8[r0] = r14;
            r0 = 20;
            r8[r0] = r13;
            r0 = 21;
            r8[r0] = r9;
            r0 = 22;
            r8[r0] = r6;
            r11 = r6;
          case 1237:
            r6 = r8[28];
            if (!(r6 === r12)) { block = 1259; continue; }
            r6 = r8[29];
            if (!(r6 === r11)) { block = 1259; continue; }
            r9 = r8[30];
            block = 1342; continue;
          case 1259:
            r6 = r7[6];
            r14 = r6.jsxs;
            r6 = r7[3];
            r13 = r6.View;
            r6 = {style: null, children: null};
            r15 = r7[10];
            r15 = r15.row;
            r6.style = r15;
            r15 = [];
            r15[0] = r12;
            r15[1] = r11;
            r6.children = r15;
            r6 = Reflect.apply(r14, r1, [r13, r6]);
            r0 = 28;
            r8[r0] = r12;
            r0 = 29;
            r8[r0] = r11;
            r0 = 30;
            r8[r0] = r6;
            r9 = r6;
          case 1342:
            r6 = r8[31];
            if (!(r6 === r10)) { block = 1364; continue; }
            r6 = r8[32];
            if (!(r6 === r9)) { block = 1364; continue; }
            r6 = r8[33];
            block = 1430; continue;
          case 1364:
            r11 = r7[6];
            r12 = r11.jsx;
            r7 = r7[3];
            r11 = r7.View;
            r7 = {style: null, accessibilityRole: "tablist", children: null};
            r7.style = r10;
            r7.children = r9;
            r7 = Reflect.apply(r12, r1, [r11, r7]);
            r0 = 31;
            r8[r0] = r10;
            r0 = 32;
            r8[r0] = r9;
            r0 = 33;
            r8[r0] = r7;
            r6 = r7;
          case 1430:
            return r6;
        }
      }
    }, env);
  }

  // F14672 · _temp
  function make14672(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[10];
      r3 = r2.segment;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.pressedDim;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F25412 · t2
  function make25412(env) {
    return H.capture(function t2(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      return make33154(scope);
    }, env);
  }

  // F25413 · t3
  function make25413(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r2 = r3[4];
      r7 = r3[0];
      r2 = r2[r7];
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r1 = r3[3];
      r0 = 0;
      if (!(r1)) {
        r4 = env.p;
        r0 = r4[7];
      }
      r5 = r3[8];
      r4 = r5.current;
      if (r4) {
        r6 = r3[9];
        r6 = r6.current;
        r4 = r6 !== r7;
      }
      r6 = r3[9];
      r6.current = r7;
      r6 = r5.current;
      if (!(r6)) {
        r1 = true;
        r5.current = r1;
        r6 = r3[6];
        r5 = r2.x;
        r6.value = r5;
        r6 = r3[7];
        r5 = r2.width;
        r6.value = r5;
        r1 = void 0;
        return r1;
      }
      r5 = r3[6];
      if (!(r4)) {
        r4 = r2.x;
        r5.value = r4;
        r6 = r3[7];
        r4 = r2.width;
        r6.value = r4;
      } else {
        r4 = env.p;
        r6 = r4[4];
        r8 = r6.withTiming;
        r7 = r2.x;
        r4 = {duration: null, easing: null};
        r4.duration = r0;
        r11 = r6.Easing;
        r10 = r11.out;
        r9 = r6.Easing;
        r9 = r9.cubic;
        r9 = Reflect.apply(r10, r11, [r9]);
        r4.easing = r9;
        r1 = void 0;
        r4 = Reflect.apply(r8, r1, [r7, r4]);
        r5.value = r4;
        r3 = r3[7];
        r5 = r6.withTiming;
        r4 = r2.width;
        r2 = {duration: null, easing: null};
        r2.duration = r0;
        r8 = r6.Easing;
        r7 = r8.out;
        r6 = r6.Easing;
        r6 = r6.cubic;
        r6 = Reflect.apply(r7, r8, [r6]);
        r2.easing = r6;
        r2 = Reflect.apply(r5, r1, [r4, r2]);
        r3.value = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25414 · _t
  function make25414(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = env;
      r8 = H.scope(env);
      r2 = arg1;
      r8[0] = r2;
      r4 = r2.value;
      r3 = r6[0];
      r1 = r4 === r3;
      r8[1] = r1;
      r9 = env.p;
      r7 = r9[6];
      r5 = r7.jsx;
      r3 = r9[3];
      r4 = r3.Pressable;
      r3 = {onLayout: null, onPress: null, style: null, accessibilityRole: "tab", accessibilityState: null, accessibilityLabel: null, children: null};
      r11 = r6[10];
      r10 = r2.value;
      r0 = void 0;
      r10 = Reflect.apply(r11, r0, [r10]);
      r3.onLayout = r10;
      r8 = make33156(r8);
      r3.onPress = r8;
      r8 = r9[9];
      r3.style = r8;
      r8 = {selected: null};
      r8.selected = r1;
      r3.accessibilityState = r8;
      r8 = r2.label;
      r3.accessibilityLabel = r8;
      r8 = r7.jsx;
      r7 = r9[5];
      r7 = r7.default;
      r9 = r9[10];
      r10 = r9.label;
      r9 = [];
      r9[0] = r10;
      r6 = r6[2];
      if (!(r1)) {
        r11 = r6.textMuted;
      } else {
        r11 = r6.text;
      }
      r6 = {numberOfLines: 1, style: null, children: null};
      r10 = {color: null};
      r10.color = r11;
      r9[1] = r10;
      r6.style = r9;
      r9 = r2.label;
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r3.children = r6;
      r2 = r2.value;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F33154
  function make33154(env) {
    return H.capture(function fn33154(arg1) {
      const scope = H.scope(env);
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_x = get_layout.x;
      scope[0] = get_x;
      const get_width = get_layout.width;
      scope[1] = get_width;
      const get_p = env.p;
      const value = get_p[5];
      const value2 = make37107(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F33155 · SegmentedTabsTsx1
  function make33155(env) {
    return H.capture(function SegmentedTabsTsx1() {
      const value = {left: null, width: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.left = get_value;
      const value3 = env[1];
      const get_value2 = value3.value;
      value.width = get_value2;
      return value;
    }, env);
  }

  // F33156 · onPress
  function make33156(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[1];
      if (!(r0)) {
        r2 = env.p;
        r2 = r2[1];
        r1 = r1[0];
        r1 = r1.value;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37107
  function make37107(env) {
    return H.capture(function fn37107(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r0 = arg1;
            r1 = env.p;
            r3 = r1[0];
            r1 = r0[r3];
            if (!r1) { block = 46; continue; }
            r5 = r1.x;
            r2 = r4[0];
            if (!(r5 === r2)) { block = 46; continue; }
            r2 = r1.width;
            r1 = r4[1];
            if (r2 === r1) { block = 87; continue; }
          case 46:
            r1 = {};
            r7 = r1;
            r6 = r0;
            r2 = H.spread(r7, r6);
            r2 = {x: null, width: null};
            r5 = r4[0];
            r2.x = r5;
            r4 = r4[1];
            r2.width = r4;
            H.own(r1, r3, r2, true);
            return r1;
          case 87:
            return r0;
        }
      }
    }, env);
  }

  return make2092(void 0);
};
