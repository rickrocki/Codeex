// Metro 1186 · AppButton
module.exports = function(H) {
  // F1187
  function make1187(env) {
    return H.capture(function module1186(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make8976(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[4];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[5];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[6];
      const imported8 = metroRequire(value11);
      scope[5] = imported8;
      const value12 = {code: "(function AppButtonTsx1(){let[press]=this.__closure;return{transform:[{scale:1-0.035*press.value}]};})"};
      scope[6] = value12;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {container: null, base: null, text: null, compact: null, textOnly: null, compactText: null, disabled: null};
      const value14 = {flexShrink: 1, minWidth: 0, maxWidth: "100%"};
      value13.container = value14;
      const value15 = {alignSelf: "stretch", borderRadius: 12, borderCurve: "continuous", paddingVertical: 14, alignItems: "center", paddingHorizontal: 16};
      value13.base = value15;
      const value16 = {fontSize: 16, fontWeight: "600", minWidth: 0, maxWidth: "100%", textAlign: "center"};
      value13.text = value16;
      const value17 = {alignSelf: "center", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999};
      value13.compact = value17;
      const value18 = {paddingHorizontal: 2};
      value13.textOnly = value18;
      const value19 = {fontSize: 13};
      value13.compactText = value19;
      const value20 = {opacity: 0.5};
      value13.disabled = value20;
      const value21 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[7] = value21;
      return void 0;
    }, env);
  }

  // F8976 · AppButton
  function make8976(env) {
    return H.capture(function AppButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r8 = arg1;
            r7 = r9[0];
            r5 = r9[1];
            r4 = r5[7];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.c;
            r0 = 43;
            r6 = Reflect.apply(r4, r1, [r0]);
            r18 = r8.title;
            r4 = r8.accessibilityLabel;
            r12 = r8.variant;
            r16 = r8.onPress;
            r17 = r8.disabled;
            r20 = r8.loading;
            r19 = r8.loadingTitle;
            r10 = r8.compact;
            r13 = r8.style;
            if (!(r4 === r1)) { block = 94; continue; }
            r4 = r18;
          case 94:
            r11 = "primary";
            r8 = r11;
            if (r12 === r1) { block = 108; continue; }
            r8 = r12;
          case 108:
            r22 = false;
            if (r10 === r1) { block = 117; continue; }
            r22 = r10;
          case 117:
            r10 = r5[8];
            r10 = Reflect.apply(r7, r1, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r1, []);
            r23 = r10.colors;
            r10 = r6[0];
            if (!(r10 === r23)) { block = 165; continue; }
            r10 = r6[1];
            if (!(r10 === r8)) { block = 165; continue; }
            r10 = r6[2];
            block = 319; continue;
          case 165:
            if (r11 === r8) { block = 268; continue; }
            r11 = "danger";
            if (r11 === r8) { block = 243; continue; }
            r11 = "text";
            if (r11 === r8) { block = 219; continue; }
            r11 = "ghost";
            if (!(r11 === r8)) { block = 193; continue; }
          case 193:
            r11 = {bg: null, fg: null};
            r12 = r23.surface;
            r11.bg = r12;
            r12 = r23.text;
            r11.fg = r12;
            block = 296; continue;
          case 219:
            r12 = {bg: "transparent", fg: null};
            r14 = r23.primary;
            r12.fg = r14;
            r11 = r12;
            block = 296; continue;
          case 243:
            r12 = {bg: "transparent", fg: null};
            r14 = r23.danger;
            r12.fg = r14;
            r11 = r12;
            block = 296; continue;
          case 268:
            r12 = {bg: null, fg: null};
            r14 = r23.primary;
            r12.bg = r14;
            r14 = r23.white;
            r12.fg = r14;
            r11 = r12;
          case 296:
            r0 = 0;
            r6[r0] = r23;
            r0 = 1;
            r6[r0] = r8;
            r0 = 2;
            r6[r0] = r11;
            r10 = r11;
          case 319:
            r12 = r10.bg;
            r21 = r10.fg;
            if (r17) { block = 337; continue; }
            r17 = r20;
          case 337:
            r10 = H.scope(env);
            r5 = r5[9];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.useReduceMotionPreference;
            r11 = Reflect.apply(r5, r1, []);
            r10[0] = r11;
            r5 = r9[3];
            r7 = r5.useSharedValue;
            r0 = 0;
            r15 = Reflect.apply(r7, r1, [r0]);
            r10[1] = r15;
            r14 = r5.useAnimatedStyle;
            r7 = r9[6];
            r24 = [];
            r24[0] = r7;
            r24[1] = r15;
            r7 = H.scope(null);
            r7[0] = r1;
            r27 = r24;
            r25 = H.begin(r27);
            r24 = r27;
            step = H.next(r25); if (step) { r26 = step.value; } else { r25 = r26 = void 0; };
            r24 = r25;
            r2 = r24 === r1;
            r24 = void 0;
            if (r2) { block = 443; continue; }
            r24 = r26;
          case 443:
            r26 = void 0;
            if (r2) { block = 473; continue; }
            step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
            r28 = r25;
            r3 = r28 === r1;
            r26 = void 0;
            r2 = r3;
            if (r3) { block = 473; continue; }
            r26 = r27;
            r2 = r3;
          case 473:
            r7[0] = r26;
            if (r2) { block = 483; continue; }
            H.close(r25, false);
          case 483:
            r7 = make31265(r7);
            r25 = [];
            r25[0] = r26;
            r7.__closure = r25;
            r0 = 16944364181734.0;
            r7.__workletHash = r0;
            r7.__initData = r24;
            r14 = Reflect.apply(r14, r1, [r7]);
            r7 = r6[3];
            if (!(r7 === r15)) { block = 551; continue; }
            r7 = r6[4];
            if (!(r7 === r11)) { block = 551; continue; }
            r24 = r6[5];
            block = 580; continue;
          case 551:
            r7 = make21704(r10);
            r0 = 3;
            r6[r0] = r15;
            r0 = 4;
            r6[r0] = r11;
            r0 = 5;
            r6[r0] = r7;
            r24 = r7;
          case 580:
            r10[2] = r24;
            r7 = r6[6];
            if (!(r7 === r14)) { block = 606; continue; }
            r7 = r6[7];
            if (!(r7 === r13)) { block = 606; continue; }
            r7 = r6[8];
            block = 656; continue;
          case 606:
            r11 = r9[7];
            r15 = r11.container;
            r11 = [];
            r11[0] = r15;
            r11[1] = r14;
            r11[2] = r13;
            r0 = 6;
            r6[r0] = r14;
            r0 = 7;
            r6[r0] = r13;
            r0 = 8;
            r6[r0] = r11;
            r7 = r11;
          case 656:
            r14 = r22;
            if (!r22) { block = 672; continue; }
            r11 = r9[7];
            r14 = r11.compact;
          case 672:
            r11 = r6[9];
            if (!(r11 === r12)) { block = 694; continue; }
            r11 = r6[10];
            if (!(r11 === r8)) { block = 694; continue; }
            r13 = r6[11];
            block = 753; continue;
          case 694:
            r11 = "danger";
            r11 = r8 !== r11;
            if (!r11) { block = 713; continue; }
            r15 = "text";
            r11 = r8 !== r15;
          case 713:
            if (!r11) { block = 729; continue; }
            r15 = {backgroundColor: null};
            r15.backgroundColor = r12;
            r11 = r15;
          case 729:
            r0 = 9;
            r6[r0] = r12;
            r0 = 10;
            r6[r0] = r8;
            r0 = 11;
            r6[r0] = r11;
            r13 = r11;
          case 753:
            r11 = "text";
            r12 = r8 === r11;
            if (!r12) { block = 774; continue; }
            r11 = r9[7];
            r12 = r11.textOnly;
          case 774:
            r25 = r17;
            if (!r25) { block = 789; continue; }
            r11 = r9[7];
            r25 = r11.disabled;
          case 789:
            r11 = r6[12];
            if (!(r11 === r25)) { block = 827; continue; }
            r11 = r6[13];
            if (!(r11 === r14)) { block = 827; continue; }
            r11 = r6[14];
            if (!(r11 === r13)) { block = 827; continue; }
            r11 = r6[15];
            if (!(r11 === r12)) { block = 827; continue; }
            r15 = r6[16];
            block = 898; continue;
          case 827:
            r11 = r9[7];
            r26 = r11.base;
            r11 = [];
            r11[0] = r26;
            r11[1] = r14;
            r11[2] = r13;
            r11[3] = r12;
            r11[4] = r25;
            r0 = 12;
            r6[r0] = r25;
            r0 = 13;
            r6[r0] = r14;
            r0 = 14;
            r6[r0] = r13;
            r0 = 15;
            r6[r0] = r12;
            r0 = 16;
            r6[r0] = r11;
            r15 = r11;
          case 898:
            r14 = r4;
            if (!r20) { block = 913; continue; }
            r14 = r4;
            if (!r19) { block = 913; continue; }
            r14 = r19;
          case 913:
            r4 = globalThis;
            r11 = H.globalValue("Boolean");
            r12 = Reflect.apply(r11, r1, [r17]);
            r4 = H.globalValue("Boolean");
            r11 = Reflect.apply(r4, r1, [r20]);
            r4 = r6[17];
            if (!(r4 === r12)) { block = 959; continue; }
            r4 = r6[18];
            if (!(r4 === r11)) { block = 959; continue; }
            r13 = r6[19];
            block = 997; continue;
          case 959:
            r4 = {disabled: null, busy: null};
            r4.disabled = r12;
            r4.busy = r11;
            r0 = 17;
            r6[r0] = r12;
            r0 = 18;
            r6[r0] = r11;
            r0 = 19;
            r6[r0] = r4;
            r13 = r4;
          case 997:
            r4 = r6[20];
            if (!(r4 === r24)) { block = 1015; continue; }
            r12 = r6[21];
            r11 = r6[22];
            block = 1052; continue;
          case 1015:
            r4 = make21705(r10);
            r10 = make21706(r10);
            r0 = 20;
            r6[r0] = r24;
            r0 = 21;
            r6[r0] = r4;
            r0 = 22;
            r6[r0] = r10;
            r11 = r10;
            r12 = r4;
          case 1052:
            r4 = r6[23];
            if (!(r4 === r23)) { block = 1117; continue; }
            r4 = r6[24];
            if (!(r4 === r22)) { block = 1117; continue; }
            r4 = r6[25];
            if (!(r4 === r21)) { block = 1117; continue; }
            r4 = r6[26];
            if (!(r4 === r20)) { block = 1117; continue; }
            r4 = r6[27];
            if (!(r4 === r19)) { block = 1117; continue; }
            r4 = r6[28];
            if (!(r4 === r18)) { block = 1117; continue; }
            r4 = r6[29];
            if (!(r4 === r8)) { block = 1117; continue; }
            r10 = r6[30];
            block = 1334; continue;
          case 1117:
            if (!r20) { block = 1177; continue; }
            if (r19) { block = 1177; continue; }
            r4 = r9[5];
            r25 = r4.jsx;
            r4 = r9[2];
            r24 = r4.ActivityIndicator;
            r4 = "danger";
            r26 = r21;
            if (!(r8 === r4)) { block = 1159; continue; }
            r26 = r23.danger;
          case 1159:
            r4 = {color: null};
            r4.color = r26;
            r4 = Reflect.apply(r25, r1, [r24, r4]);
            block = 1275; continue;
          case 1177:
            r24 = r9[5];
            r26 = r24.jsx;
            r24 = r9[4];
            r25 = r24.default;
            r24 = r9[7];
            r28 = r24.text;
            r27 = [];
            r27[0] = r28;
            r28 = r22;
            if (!r28) { block = 1224; continue; }
            r28 = r24.compactText;
          case 1224:
            r24 = {style: null, numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.85, ellipsizeMode: "tail", children: null};
            r27[1] = r28;
            r28 = {color: null};
            r28.color = r21;
            r27[2] = r28;
            r24.style = r27;
            r27 = r18;
            if (!r20) { block = 1265; continue; }
            r27 = r19;
          case 1265:
            r24.children = r27;
            r4 = Reflect.apply(r26, r1, [r25, r24]);
          case 1275:
            r0 = 23;
            r6[r0] = r23;
            r0 = 24;
            r6[r0] = r22;
            r0 = 25;
            r6[r0] = r21;
            r0 = 26;
            r6[r0] = r20;
            r0 = 27;
            r6[r0] = r19;
            r0 = 28;
            r6[r0] = r18;
            r0 = 29;
            r6[r0] = r8;
            r0 = 30;
            r6[r0] = r4;
            r10 = r4;
          case 1334:
            r4 = r6[31];
            if (!(r4 === r17)) { block = 1407; continue; }
            r4 = r6[32];
            if (!(r4 === r16)) { block = 1407; continue; }
            r4 = r6[33];
            if (!(r4 === r15)) { block = 1407; continue; }
            r4 = r6[34];
            if (!(r4 === r14)) { block = 1407; continue; }
            r4 = r6[35];
            if (!(r4 === r13)) { block = 1407; continue; }
            r4 = r6[36];
            if (!(r4 === r12)) { block = 1407; continue; }
            r4 = r6[37];
            if (!(r4 === r11)) { block = 1407; continue; }
            r4 = r6[38];
            if (!(r4 === r10)) { block = 1407; continue; }
            r8 = r6[39];
            block = 1540; continue;
          case 1407:
            r4 = r9[5];
            r19 = r4.jsx;
            r4 = r9[2];
            r18 = r4.TouchableOpacity;
            r4 = {style: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, activeOpacity: 0.7, onPressIn: null, onPressOut: null, onPress: null, children: null};
            r4.style = r15;
            r4.disabled = r17;
            r4.accessibilityLabel = r14;
            r4.accessibilityState = r13;
            r4.onPressIn = r12;
            r4.onPressOut = r11;
            r4.onPress = r16;
            r4.children = r10;
            r4 = Reflect.apply(r19, r1, [r18, r4]);
            r0 = 31;
            r6[r0] = r17;
            r0 = 32;
            r6[r0] = r16;
            r0 = 33;
            r6[r0] = r15;
            r0 = 34;
            r6[r0] = r14;
            r0 = 35;
            r6[r0] = r13;
            r0 = 36;
            r6[r0] = r12;
            r0 = 37;
            r6[r0] = r11;
            r0 = 38;
            r6[r0] = r10;
            r0 = 39;
            r6[r0] = r4;
            r8 = r4;
          case 1540:
            r4 = r6[40];
            if (!(r4 === r8)) { block = 1562; continue; }
            r4 = r6[41];
            if (!(r4 === r7)) { block = 1562; continue; }
            r4 = r6[42];
            block = 1625; continue;
          case 1562:
            r9 = r9[5];
            r10 = r9.jsx;
            r5 = r5.default;
            r9 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r7;
            r5.children = r8;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 40;
            r6[r0] = r8;
            r0 = 41;
            r6[r0] = r7;
            r0 = 42;
            r6[r0] = r5;
            r4 = r5;
          case 1625:
            return r4;
        }
      }
    }, env);
  }

  // F21704 · t5
  function make21704(env) {
    return H.capture(function t5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r7 = arg1;
      r4 = r3[1];
      r3 = r3[0];
      r2 = false;
      if (!(r3 === r2)) {
        r3 = 0;
        if (r7) {
          r3 = 1;
        }
      } else {
        r5 = env.p;
        r6 = r5[3];
        r6 = r6.withSpring;
        r0 = 0;
        if (r7) {
          r0 = 1;
        }
        r7 = r5[0];
        r5 = r5[1];
        r5 = r5[10];
        r2 = void 0;
        r5 = Reflect.apply(r7, r2, [r5]);
        r5 = r5.SPRING;
        r5 = r5.control;
        r3 = Reflect.apply(r6, r2, [r0, r5]);
      }
      r4.value = r3;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F21705 · t16
  function make21705(env) {
    return H.capture(function t16() {
      const value = env[2];
      return value(true);
    }, env);
  }

  // F21706 · t17
  function make21706(env) {
    return H.capture(function t17() {
      const value = env[2];
      return value(false);
    }, env);
  }

  // F31265 · AppButtonTsx1
  function make31265(env) {
    return H.capture(function AppButtonTsx1() {
      const value = {transform: null};
      const value2 = {scale: null};
      const value3 = env[0];
      const get_value = value3.value;
      const get_035 = 0.035;
      const value4 = get_035 * get_value;
      const value5 = 1 - value4;
      value2.scale = value5;
      const value6 = [];
      value6[0] = value2;
      value.transform = value6;
      return value;
    }, env);
  }

  return make1187(void 0);
};
