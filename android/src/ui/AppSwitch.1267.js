// Metro 1267 · AppSwitch
module.exports = function(H) {
  // F1268
  function make1268(env) {
    return H.capture(function module1267(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make9766(scope);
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
      scope[5] = imported6;
      scope[6] = 18;
      scope[7] = 16;
      scope[8] = 300;
      const value10 = {elevation: 2, shadowOpacity: 0.2, shadowRadius: 4};
      scope[9] = value10;
      const value11 = {code: "(function AppSwitchTsx1(){let[interpolateColor,tint,ink]=this.__closure;return{backgroundColor:interpolateColor(tint.value,[0,1],[ink.switchOff,ink.switchOn])};})"};
      scope[10] = value11;
      const value12 = {code: "(function AppSwitchTsx2(){let[knob,compact,COMPACT_KNOB_TRAVEL,KNOB_TRAVEL]=this.__closure;return{transform:[{translateX:knob.value*(compact?COMPACT_KNOB_TRAVEL:KNOB_TRAVEL)}]};})"};
      scope[11] = value12;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {hit: null, hitCompact: null, track: null, trackCompact: null, trackDisabled: null, knob: null, knobCompact: null};
      const value14 = {width: 44, height: 26, justifyContent: "center"};
      value13.hit = value14;
      const value15 = {width: 38, height: 22};
      value13.hitCompact = value15;
      const value16 = {width: 44, height: 26, borderRadius: 13, justifyContent: "center"};
      value13.track = value16;
      const value17 = {width: 38, height: 22, borderRadius: 11};
      value13.trackCompact = value17;
      const value18 = {opacity: 0.45};
      value13.trackDisabled = value18;
      const value19 = {width: 18, height: 18, marginLeft: 4, borderRadius: 9, backgroundColor: null, shadowColor: null, shadowOffset: null};
      const value20 = dependencies[9];
      const imported7 = metroRequire(value20);
      const get_ink = imported7.ink;
      const get_switchKnob = get_ink.switchKnob;
      value19.backgroundColor = get_switchKnob;
      const value21 = dependencies[9];
      const imported8 = metroRequire(value21);
      const get_ink2 = imported8.ink;
      const get_shadow = get_ink2.shadow;
      value19.shadowColor = get_shadow;
      const value22 = {width: 0, height: 2};
      value19.shadowOffset = value22;
      H.spread(value19, value10);
      value13.knob = value19;
      const value23 = {width: 16, height: 16, marginLeft: 3, borderRadius: 8};
      value13.knobCompact = value23;
      const value24 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[12] = value24;
      return void 0;
    }, env);
  }

  // F9766 · AppSwitch
  function make9766(env) {
    return H.capture(function AppSwitch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r11 = H.scope(env);
            r6 = arg1;
            r19 = r7[0];
            r10 = r7[1];
            r8 = r10[5];
            r4 = void 0;
            r8 = Reflect.apply(r19, r4, [r8]);
            r8 = r8.c;
            r0 = 35;
            r8 = Reflect.apply(r8, r4, [r0]);
            r16 = r6.value;
            r11[0] = r16;
            r12 = r6.onValueChange;
            r11[1] = r12;
            r15 = r6.disabled;
            r14 = r6.accessibilityLabel;
            r22 = r6.style;
            r9 = r6.compact;
            r6 = r6.hideKnob;
            r3 = false;
            r13 = false;
            if (r15 === r4) { block = 98; continue; }
            r13 = r15;
          case 98:
            r21 = false;
            if (r9 === r4) { block = 107; continue; }
            r21 = r9;
          case 107:
            r20 = false;
            if (r6 === r4) { block = 116; continue; }
            r20 = r6;
          case 116:
            r6 = r10[6];
            r6 = Reflect.apply(r19, r4, [r6]);
            r6 = r6.useReduceMotionPreference;
            r27 = Reflect.apply(r6, r4, []);
            r11[2] = r27;
            r6 = r10[7];
            r6 = Reflect.apply(r19, r4, [r6]);
            r9 = r6.useScreenFadeShadowOff;
            r6 = r7[9];
            r18 = Reflect.apply(r9, r4, [r6]);
            r6 = r7[4];
            r9 = r6.useSharedValue;
            r0 = 0;
            r1 = 0;
            if (!r16) { block = 182; continue; }
            r1 = 1;
          case 182:
            r9 = Reflect.apply(r9, r4, [r1]);
            r11[3] = r9;
            r15 = r6.useSharedValue;
            r1 = 0;
            if (!r16) { block = 204; continue; }
            r1 = 1;
          case 204:
            r23 = Reflect.apply(r15, r4, [r1]);
            r11[4] = r23;
            r15 = r7[2];
            r17 = r15.useRef;
            r17 = Reflect.apply(r17, r4, [r3]);
            r11[5] = r17;
            r17 = r8[0];
            if (!(r17 === r9)) { block = 273; continue; }
            r17 = r8[1];
            if (!(r17 === r27)) { block = 273; continue; }
            r17 = r8[2];
            if (!(r17 === r23)) { block = 273; continue; }
            r17 = r8[3];
            if (!(r17 === r16)) { block = 273; continue; }
            r24 = r8[4];
            r17 = r8[5];
            block = 343; continue;
          case 273:
            r25 = make22184(r11);
            r26 = [];
            r26[0] = r16;
            r26[1] = r27;
            r26[2] = r9;
            r26[3] = r23;
            r8[r0] = r9;
            r0 = 1;
            r8[r0] = r27;
            r0 = 2;
            r8[r0] = r23;
            r0 = 3;
            r8[r0] = r16;
            r0 = 4;
            r8[r0] = r25;
            r0 = 5;
            r8[r0] = r26;
            r17 = r26;
            r24 = r25;
          case 343:
            r15 = r15.useEffect;
            r15 = Reflect.apply(r15, r4, [r24, r17]);
            r15 = r6.useAnimatedStyle;
            r24 = r7[10];
            r17 = [];
            r17[0] = r24;
            r24 = r6.interpolateColor;
            r17[1] = r24;
            r17[2] = r23;
            r10 = r10[9];
            r10 = Reflect.apply(r19, r4, [r10]);
            r10 = r10.ink;
            r17[3] = r10;
            r10 = H.scope(null);
            r10[0] = r4;
            r10[1] = r4;
            r10[2] = r4;
            r26 = r17;
            r19 = H.begin(r26);
            r17 = r26;
            step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
            r17 = r19;
            r3 = r17 === r4;
            r17 = void 0;
            if (r3) { block = 451; continue; }
            r17 = r23;
          case 451:
            r25 = void 0;
            if (r3) { block = 484; continue; }
            r23 = r26;
            step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
            r24 = r19;
            r5 = r24 === r4;
            r25 = void 0;
            r3 = r5;
            if (r5) { block = 484; continue; }
            r25 = r23;
            r3 = r5;
          case 484:
            r10[0] = r25;
            r24 = void 0;
            if (r3) { block = 521; continue; }
            r23 = r26;
            step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
            r27 = r19;
            r5 = r27 === r4;
            r24 = void 0;
            r3 = r5;
            if (r5) { block = 521; continue; }
            r24 = r23;
            r3 = r5;
          case 521:
            r10[1] = r24;
            r23 = void 0;
            if (r3) { block = 555; continue; }
            step = H.next(r19); if (step) { r26 = step.value; } else { r19 = r26 = void 0; };
            r27 = r19;
            r5 = r27 === r4;
            r23 = void 0;
            r3 = r5;
            if (r5) { block = 555; continue; }
            r23 = r26;
            r3 = r5;
          case 555:
            r10[2] = r23;
            if (r3) { block = 565; continue; }
            H.close(r19, false);
          case 565:
            r10 = make31551(r10);
            r19 = [];
            r19[0] = r25;
            r19[1] = r24;
            r19[2] = r23;
            r10.__closure = r19;
            r0 = 16871852428131.0;
            r10.__workletHash = r0;
            r10.__initData = r17;
            r15 = Reflect.apply(r15, r4, [r10]);
            r10 = r6.useAnimatedStyle;
            r19 = r7[11];
            r17 = [];
            r17[0] = r19;
            r17[1] = r9;
            r17[2] = r21;
            r3 = r7[7];
            r17[3] = r3;
            r3 = r7[6];
            r17[4] = r3;
            r9 = H.scope(null);
            r9[0] = r4;
            r9[1] = r4;
            r9[2] = r4;
            r9[3] = r4;
            r27 = r17;
            r19 = H.begin(r27);
            r17 = r27;
            step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
            r17 = r19;
            r3 = r17 === r4;
            r17 = void 0;
            if (r3) { block = 711; continue; }
            r17 = r23;
          case 711:
            r26 = void 0;
            if (r3) { block = 744; continue; }
            r23 = r27;
            step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
            r24 = r19;
            r5 = r24 === r4;
            r26 = void 0;
            r3 = r5;
            if (r5) { block = 744; continue; }
            r26 = r23;
            r3 = r5;
          case 744:
            r9[0] = r26;
            r25 = void 0;
            if (r3) { block = 781; continue; }
            r23 = r27;
            step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
            r24 = r19;
            r5 = r24 === r4;
            r25 = void 0;
            r3 = r5;
            if (r5) { block = 781; continue; }
            r25 = r23;
            r3 = r5;
          case 781:
            r9[1] = r25;
            r24 = void 0;
            if (r3) { block = 818; continue; }
            r23 = r27;
            step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
            r28 = r19;
            r5 = r28 === r4;
            r24 = void 0;
            r3 = r5;
            if (r5) { block = 818; continue; }
            r24 = r23;
            r3 = r5;
          case 818:
            r9[2] = r24;
            r23 = void 0;
            if (r3) { block = 852; continue; }
            step = H.next(r19); if (step) { r27 = step.value; } else { r19 = r27 = void 0; };
            r28 = r19;
            r5 = r28 === r4;
            r23 = void 0;
            r3 = r5;
            if (r5) { block = 852; continue; }
            r23 = r27;
            r3 = r5;
          case 852:
            r9[3] = r23;
            if (r3) { block = 862; continue; }
            H.close(r19, false);
          case 862:
            r9 = make31552(r9);
            r19 = [];
            r19[0] = r26;
            r19[1] = r25;
            r19[2] = r24;
            r19[3] = r23;
            r9.__closure = r19;
            r0 = 3330542851867.0;
            r9.__workletHash = r0;
            r9.__initData = r17;
            r19 = Reflect.apply(r10, r4, [r9]);
            r17 = r21;
            if (!r21) { block = 936; continue; }
            r9 = r7[12];
            r17 = r9.hitCompact;
          case 936:
            r9 = r8[6];
            if (!(r9 === r22)) { block = 958; continue; }
            r9 = r8[7];
            if (!(r9 === r17)) { block = 958; continue; }
            r10 = r8[8];
            block = 1008; continue;
          case 958:
            r9 = r7[12];
            r23 = r9.hit;
            r9 = [];
            r9[0] = r23;
            r9[1] = r17;
            r9[2] = r22;
            r0 = 6;
            r8[r0] = r22;
            r0 = 7;
            r8[r0] = r17;
            r0 = 8;
            r8[r0] = r9;
            r10 = r9;
          case 1008:
            r9 = r8[9];
            if (!(r9 === r12)) { block = 1030; continue; }
            r9 = r8[10];
            if (!(r9 === r16)) { block = 1030; continue; }
            r9 = r8[11];
            block = 1059; continue;
          case 1030:
            r11 = make22185(r11);
            r0 = 9;
            r8[r0] = r12;
            r0 = 10;
            r8[r0] = r16;
            r0 = 11;
            r8[r0] = r11;
            r9 = r11;
          case 1059:
            r12 = r8[12];
            r11 = globalThis;
            r22 = H.globalValue("Symbol");
            r17 = r22.for;
            r11 = "react.memo_cache_sentinel";
            r11 = Reflect.apply(r17, r22, [r11]);
            if (r12 === r11) { block = 1095; continue; }
            r17 = r8[12];
            block = 1115; continue;
          case 1095:
            r11 = {top: 8, bottom: 8, left: 8, right: 8};
            r0 = 12;
            r8[r0] = r11;
            r17 = r11;
          case 1115:
            r11 = r8[13];
            if (!(r11 === r13)) { block = 1137; continue; }
            r11 = r8[14];
            if (!(r11 === r16)) { block = 1137; continue; }
            r12 = r8[15];
            block = 1175; continue;
          case 1137:
            r11 = {checked: null, disabled: null};
            r11.checked = r16;
            r11.disabled = r13;
            r0 = 13;
            r8[r0] = r13;
            r0 = 14;
            r8[r0] = r16;
            r0 = 15;
            r8[r0] = r11;
            r12 = r11;
          case 1175:
            r23 = r21;
            if (!r21) { block = 1191; continue; }
            r11 = r7[12];
            r23 = r11.trackCompact;
          case 1191:
            r22 = r13;
            if (!r22) { block = 1207; continue; }
            r11 = r7[12];
            r22 = r11.trackDisabled;
          case 1207:
            r11 = r8[16];
            if (!(r11 === r23)) { block = 1237; continue; }
            r11 = r8[17];
            if (!(r11 === r22)) { block = 1237; continue; }
            r11 = r8[18];
            if (!(r11 === r15)) { block = 1237; continue; }
            r16 = r8[19];
            block = 1298; continue;
          case 1237:
            r11 = r7[12];
            r24 = r11.track;
            r11 = [];
            r11[0] = r24;
            r11[1] = r23;
            r11[2] = r22;
            r11[3] = r15;
            r0 = 16;
            r8[r0] = r23;
            r0 = 17;
            r8[r0] = r22;
            r0 = 18;
            r8[r0] = r15;
            r0 = 19;
            r8[r0] = r11;
            r16 = r11;
          case 1298:
            r11 = r8[20];
            if (!(r11 === r21)) { block = 1336; continue; }
            r11 = r8[21];
            if (!(r11 === r20)) { block = 1336; continue; }
            r11 = r8[22];
            if (!(r11 === r19)) { block = 1336; continue; }
            r11 = r8[23];
            if (!(r11 === r18)) { block = 1336; continue; }
            r15 = r8[24];
            block = 1456; continue;
          case 1336:
            r11 = null;
            if (r20) { block = 1418; continue; }
            r22 = r7[5];
            r24 = r22.jsx;
            r22 = r6.default;
            r23 = r22.View;
            r22 = r7[12];
            r26 = r22.knob;
            r25 = [];
            r25[0] = r26;
            r26 = r21;
            if (!r26) { block = 1390; continue; }
            r26 = r22.knobCompact;
          case 1390:
            r22 = {style: null};
            r25[1] = r26;
            r25[2] = r19;
            r25[3] = r18;
            r22.style = r25;
            r11 = Reflect.apply(r24, r4, [r23, r22]);
          case 1418:
            r0 = 20;
            r8[r0] = r21;
            r0 = 21;
            r8[r0] = r20;
            r0 = 22;
            r8[r0] = r19;
            r0 = 23;
            r8[r0] = r18;
            r0 = 24;
            r8[r0] = r11;
            r15 = r11;
          case 1456:
            r11 = r8[25];
            if (!(r11 === r16)) { block = 1478; continue; }
            r11 = r8[26];
            if (!(r11 === r15)) { block = 1478; continue; }
            r11 = r8[27];
            block = 1541; continue;
          case 1478:
            r18 = r7[5];
            r19 = r18.jsx;
            r6 = r6.default;
            r18 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r16;
            r6.children = r15;
            r6 = Reflect.apply(r19, r4, [r18, r6]);
            r0 = 25;
            r8[r0] = r16;
            r0 = 26;
            r8[r0] = r15;
            r0 = 27;
            r8[r0] = r6;
            r11 = r6;
          case 1541:
            r6 = r8[28];
            if (!(r6 === r14)) { block = 1595; continue; }
            r6 = r8[29];
            if (!(r6 === r13)) { block = 1595; continue; }
            r6 = r8[30];
            if (!(r6 === r12)) { block = 1595; continue; }
            r6 = r8[31];
            if (!(r6 === r11)) { block = 1595; continue; }
            r6 = r8[32];
            if (!(r6 === r10)) { block = 1595; continue; }
            r6 = r8[33];
            if (!(r6 === r9)) { block = 1595; continue; }
            r6 = r8[34];
            block = 1709; continue;
          case 1595:
            r15 = r7[5];
            r16 = r15.jsx;
            r7 = r7[3];
            r15 = r7.Pressable;
            r7 = {style: null, disabled: null, onPress: null, hitSlop: null, accessibilityRole: "switch", accessibilityState: null, accessibilityLabel: null, children: null};
            r7.style = r10;
            r7.disabled = r13;
            r7.onPress = r9;
            r7.hitSlop = r17;
            r7.accessibilityState = r12;
            r7.accessibilityLabel = r14;
            r7.children = r11;
            r7 = Reflect.apply(r16, r4, [r15, r7]);
            r0 = 28;
            r8[r0] = r14;
            r0 = 29;
            r8[r0] = r13;
            r0 = 30;
            r8[r0] = r12;
            r0 = 31;
            r8[r0] = r11;
            r0 = 32;
            r8[r0] = r10;
            r0 = 33;
            r8[r0] = r9;
            r0 = 34;
            r8[r0] = r7;
            r6 = r7;
          case 1709:
            return r6;
        }
      }
    }, env);
  }

  // F22184 · t4
  function make22184(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r4 = r5[0];
      r0 = 0;
      if (r4) {
        r0 = 1;
      }
      r4 = r5[5];
      r6 = r4.current;
      if (!(r6)) {
        r2 = true;
        r4.current = r2;
        r4 = r5[3];
        r4.value = r0;
        r4 = r5[4];
        r4.value = r0;
        r2 = void 0;
        return r2;
      }
      r4 = r5[2];
      r2 = false;
      if (!(r4 === r2)) {
        r4 = r5[3];
        r4.value = r0;
        r4 = r5[4];
        r4.value = r0;
      } else {
        r8 = r5[3];
        r7 = env.p;
        r4 = r7[4];
        r9 = r4.withSpring;
        r10 = r7[0];
        r6 = r7[1];
        r6 = r6[8];
        r2 = void 0;
        r6 = Reflect.apply(r10, r2, [r6]);
        r6 = r6.SPRING;
        r6 = r6.control;
        r6 = Reflect.apply(r9, r2, [r0, r6]);
        r8.value = r6;
        r5 = r5[4];
        r6 = r4.withTiming;
        r4 = {duration: null};
        r3 = r7[8];
        r4.duration = r3;
        r4 = Reflect.apply(r6, r2, [r0, r4]);
        r5.value = r4;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F22185 · t8
  function make22185(env) {
    return H.capture(function t8() {
      const value = env[1];
      const value2 = env[0];
      const value3 = !value2;
      return value(value3);
    }, env);
  }

  // F31551 · AppSwitchTsx1
  function make31551(env) {
    return H.capture(function AppSwitchTsx1() {
      const value = {backgroundColor: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = env[2];
      const get_switchOff = value4.switchOff;
      const value5 = [];
      value5[0] = get_switchOff;
      const get_switchOn = value4.switchOn;
      value5[1] = get_switchOn;
      const value6 = [0, 1];
      const value7 = value2(get_value, value6, value5);
      value.backgroundColor = value7;
      return value;
    }, env);
  }

  // F31552 · AppSwitchTsx2
  function make31552(env) {
    return H.capture(function AppSwitchTsx2() {
      var r0, r1, r2, r3;
      r0 = env;
      r1 = r0[0];
      r3 = r1.value;
      r1 = r0[1];
      if (!(r1)) {
        r1 = r0[3];
      } else {
        r1 = r0[2];
      }
      r0 = {transform: null};
      r2 = {translateX: null};
      r1 = r3 * r1;
      r2.translateX = r1;
      r1 = [];
      r1[0] = r2;
      r0.transform = r1;
      return r0;
    }, env);
  }

  return make1268(void 0);
};
