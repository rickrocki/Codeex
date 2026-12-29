// Metro 1207 · PressFeedbackControl
module.exports = function(H) {
  // F1208
  function make1208(env) {
    return H.capture(function module1207(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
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
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[4] = imported6;
      const get_default3 = value8.default;
      const get_createAnimatedComponent = get_default3.createAnimatedComponent;
      const get_Pressable = imported3.Pressable;
      const value10 = Reflect.apply(get_createAnimatedComponent, get_default3, [get_Pressable]);
      scope[5] = value10;
      const get_forwardRef = value4.forwardRef;
      const fn_PressFeedbackControl = make9238(scope);
      const value11 = get_forwardRef(fn_PressFeedbackControl);
      exports.default = value11;
      return void 0;
    }, env);
  }

  // F9238 · PressFeedbackControl
  function make9238(env) {
    return H.capture(function PressFeedbackControl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r20 = H.scope(null);
            r38 = arg1;
            r22 = r6[0];
            r13 = r6[1];
            r5 = r13[6];
            r1 = void 0;
            r5 = Reflect.apply(r22, r1, [r5]);
            r5 = r5.c;
            r0 = 75;
            r7 = Reflect.apply(r5, r1, [r0]);
            r5 = r7[0];
            if (!(r5 === r38)) { block = 141; continue; }
            r12 = r7[1];
            r17 = r7[2];
            r16 = r7[3];
            r20[0] = r16;
            r24 = r7[4];
            r20[1] = r24;
            r9 = r7[5];
            r20[2] = r9;
            r18 = r7[6];
            r20[3] = r18;
            r10 = r7[7];
            r20[4] = r10;
            r11 = r7[8];
            r20[5] = r11;
            r28 = r7[9];
            r15 = r7[10];
            r8 = r7[11];
            r20[6] = r8;
            r23 = r7[12];
            r14 = r7[13];
            r5 = r7[14];
            block = 411; continue;
          case 141:
            r35 = r38.style;
            r21 = r38.children;
            r25 = r38.disabled;
            r20[0] = r25;
            r36 = r38.feedbackDisabled;
            r26 = r38.feedbackActive;
            r20[1] = r26;
            r37 = r38.haptic;
            r32 = r38.pressDuration;
            r34 = r38.releaseDuration;
            r20[6] = r34;
            r19 = r38.activeOpacity;
            r30 = r38.onPressIn;
            r20[4] = r30;
            r31 = r38.onPressOut;
            r20[5] = r31;
            r29 = r38.onPress;
            r20[3] = r29;
            r27 = r38.onLongPress;
            r20[2] = r27;
            r42 = {};
            r2 = null;
            r40 = Object.setPrototypeOf({style: 0, children: 0, disabled: 0, feedbackDisabled: 0, feedbackActive: 0, haptic: 0, pressDuration: 0, releaseDuration: 0, activeOpacity: 0, onPressIn: 0, onPressOut: 0, onPress: 0, onLongPress: 0}, r2);
            r41 = r38;
            r33 = H.spread(r42, r41, r40);
            r0 = 0;
            r7[r0] = r38;
            r0 = 1;
            r7[r0] = r19;
            r0 = 2;
            r7[r0] = r21;
            r0 = 3;
            r7[r0] = r25;
            r0 = 4;
            r7[r0] = r26;
            r0 = 5;
            r7[r0] = r27;
            r0 = 6;
            r7[r0] = r29;
            r0 = 7;
            r7[r0] = r30;
            r0 = 8;
            r7[r0] = r31;
            r0 = 9;
            r7[r0] = r32;
            r0 = 10;
            r7[r0] = r33;
            r0 = 11;
            r7[r0] = r34;
            r0 = 12;
            r7[r0] = r35;
            r0 = 13;
            r7[r0] = r36;
            r0 = 14;
            r7[r0] = r37;
            r5 = r37;
            r14 = r36;
            r23 = r35;
            r8 = r34;
            r15 = r33;
            r28 = r32;
            r11 = r31;
            r10 = r30;
            r18 = r29;
            r9 = r27;
            r24 = r26;
            r16 = r25;
            r17 = r21;
            r12 = r19;
          case 411:
            r2 = false;
            r26 = false;
            if (r14 === r1) { block = 422; continue; }
            r26 = r14;
          case 422:
            r20[7] = r26;
            r29 = "tick";
            if (r5 === r1) { block = 437; continue; }
            r29 = r5;
          case 437:
            r5 = r6[2];
            r14 = r5.useState;
            r14 = Reflect.apply(r14, r1, [r2]);
            r25 = r14;
            r19 = H.begin(r25);
            r14 = r25;
            step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
            r14 = r19;
            r3 = r14 === r1;
            r14 = void 0;
            if (r3) { block = 479; continue; }
            r14 = r21;
          case 479:
            r20[8] = r14;
            r21 = void 0;
            if (r3) { block = 513; continue; }
            step = H.next(r19); if (step) { r25 = step.value; } else { r19 = r25 = void 0; };
            r27 = r19;
            r4 = r27 === r1;
            r21 = void 0;
            r3 = r4;
            if (r4) { block = 513; continue; }
            r21 = r25;
            r3 = r4;
          case 513:
            r20[9] = r21;
            if (r3) { block = 523; continue; }
            H.close(r19, false);
          case 523:
            r19 = r5.useRef;
            r19 = Reflect.apply(r19, r1, [r2]);
            r20[10] = r19;
            r19 = r7[15];
            if (!(r19 === r14)) { block = 559; continue; }
            r19 = r7[16];
            if (!(r19 === r23)) { block = 559; continue; }
            r21 = r7[17];
            block = 609; continue;
          case 559:
            r19 = r23;
            if (!(typeof r19 === "function")) { block = 585; continue; }
            r25 = {pressed: null};
            r25.pressed = r14;
            r19 = Reflect.apply(r23, r1, [r25]);
          case 585:
            r0 = 15;
            r7[r0] = r14;
            r0 = 16;
            r7[r0] = r23;
            r0 = 17;
            r7[r0] = r19;
            r21 = r19;
          case 609:
            r19 = globalThis;
            r19 = H.globalValue("Boolean");
            r27 = Reflect.apply(r19, r1, [r16]);
            if (r27) { block = 628; continue; }
            r27 = r26;
          case 628:
            r19 = r7[18];
            if (!(r19 === r21)) { block = 642; continue; }
            r25 = r7[19];
            block = 695; continue;
          case 642:
            r19 = r6[3];
            r23 = r19.StyleSheet;
            r19 = r23.flatten;
            r23 = Reflect.apply(r19, r23, [r21]);
            r2 = null;
            r2 = r23 == r2;
            r19 = void 0;
            if (r2) { block = 678; continue; }
            r19 = r23.transform;
          case 678:
            r0 = 18;
            r7[r0] = r21;
            r0 = 19;
            r7[r0] = r19;
            r25 = r19;
          case 695:
            r19 = r7[20];
            if (!(r19 === r29)) { block = 741; continue; }
            r19 = r7[21];
            if (!(r19 === r28)) { block = 741; continue; }
            r19 = r7[22];
            if (!(r19 === r8)) { block = 741; continue; }
            r19 = r7[23];
            if (!(r19 === r27)) { block = 741; continue; }
            r19 = r7[24];
            if (!(r19 === r25)) { block = 741; continue; }
            r19 = r7[25];
            block = 816; continue;
          case 741:
            r23 = {disabled: null, haptic: null, pressDuration: null, releaseDuration: null, transform: null};
            r23.disabled = r27;
            r23.haptic = r29;
            r23.pressDuration = r28;
            r23.releaseDuration = r8;
            r23.transform = r25;
            r0 = 20;
            r7[r0] = r29;
            r0 = 21;
            r7[r0] = r28;
            r0 = 22;
            r7[r0] = r8;
            r0 = 23;
            r7[r0] = r27;
            r0 = 24;
            r7[r0] = r25;
            r0 = 25;
            r7[r0] = r23;
            r19 = r23;
          case 816:
            r13 = r13[7];
            r13 = Reflect.apply(r22, r1, [r13]);
            r13 = r13.usePressFeedback;
            r19 = Reflect.apply(r13, r1, [r19]);
            r20[11] = r19;
            r13 = r7[26];
            if (!(r13 === r16)) { block = 866; continue; }
            r13 = r7[27];
            if (!(r13 === r26)) { block = 866; continue; }
            r23 = r7[28];
            r22 = r7[29];
            block = 917; continue;
          case 866:
            r13 = make21900(r20);
            r25 = [];
            r25[0] = r16;
            r25[1] = r26;
            r0 = 26;
            r7[r0] = r16;
            r0 = 27;
            r7[r0] = r26;
            r0 = 28;
            r7[r0] = r13;
            r0 = 29;
            r7[r0] = r25;
            r22 = r25;
            r23 = r13;
          case 917:
            r13 = r5.useEffect;
            r13 = Reflect.apply(r13, r1, [r23, r22]);
            r13 = r7[30];
            if (!(r13 === r19)) { block = 958; continue; }
            r13 = r7[31];
            if (!(r13 === r24)) { block = 958; continue; }
            r13 = r7[32];
            if (!(r13 === r14)) { block = 958; continue; }
            r22 = r7[33];
            block = 994; continue;
          case 958:
            r13 = make21901(r20);
            r0 = 30;
            r7[r0] = r19;
            r0 = 31;
            r7[r0] = r24;
            r0 = 32;
            r7[r0] = r14;
            r0 = 33;
            r7[r0] = r13;
            r22 = r13;
          case 994:
            r23 = r7[34];
            r13 = r19.cancel;
            if (!(r23 === r13)) { block = 1030; continue; }
            r13 = r7[35];
            if (!(r13 === r24)) { block = 1030; continue; }
            r13 = r7[36];
            if (!(r13 === r14)) { block = 1030; continue; }
            r13 = r7[37];
            block = 1089; continue;
          case 1030:
            r25 = r19.cancel;
            r23 = [];
            r23[0] = r25;
            r23[1] = r24;
            r23[2] = r14;
            r25 = r19.cancel;
            r0 = 34;
            r7[r0] = r25;
            r0 = 35;
            r7[r0] = r24;
            r0 = 36;
            r7[r0] = r14;
            r0 = 37;
            r7[r0] = r23;
            r13 = r23;
          case 1089:
            r5 = r5.useEffect;
            r5 = Reflect.apply(r5, r1, [r22, r13]);
            r5 = r7[38];
            if (!(r5 === r19)) { block = 1130; continue; }
            r5 = r7[39];
            if (!(r5 === r11)) { block = 1130; continue; }
            r5 = r7[40];
            if (!(r5 === r8)) { block = 1130; continue; }
            r13 = r7[41];
            block = 1166; continue;
          case 1130:
            r5 = make21902(r20);
            r0 = 38;
            r7[r0] = r19;
            r0 = 39;
            r7[r0] = r11;
            r0 = 40;
            r7[r0] = r8;
            r0 = 41;
            r7[r0] = r5;
            r13 = r5;
          case 1166:
            r20[12] = r13;
            r5 = r7[42];
            if (!(r5 === r12)) { block = 1192; continue; }
            r5 = r7[43];
            if (!(r5 === r14)) { block = 1192; continue; }
            r11 = r7[44];
            block = 1240; continue;
          case 1192:
            r5 = null;
            if (!r14) { block = 1216; continue; }
            r5 = null;
            if (r12 === r1) { block = 1216; continue; }
            r22 = {opacity: null};
            r22.opacity = r12;
            r5 = r22;
          case 1216:
            r0 = 42;
            r7[r0] = r12;
            r0 = 43;
            r7[r0] = r14;
            r0 = 44;
            r7[r0] = r5;
            r11 = r5;
          case 1240:
            r12 = r7[45];
            r5 = r19.animatedStyle;
            if (!(r12 === r5)) { block = 1276; continue; }
            r5 = r7[46];
            if (!(r5 === r21)) { block = 1276; continue; }
            r5 = r7[47];
            if (!(r5 === r11)) { block = 1276; continue; }
            r12 = r7[48];
            block = 1335; continue;
          case 1276:
            r5 = [];
            r5[0] = r21;
            r22 = r19.animatedStyle;
            r5[1] = r22;
            r5[2] = r11;
            r22 = r19.animatedStyle;
            r0 = 45;
            r7[r0] = r22;
            r0 = 46;
            r7[r0] = r21;
            r0 = 47;
            r7[r0] = r11;
            r0 = 48;
            r7[r0] = r5;
            r12 = r5;
          case 1335:
            r5 = r7[49];
            if (!(r5 === r16)) { block = 1365; continue; }
            r5 = r7[50];
            if (!(r5 === r19)) { block = 1365; continue; }
            r5 = r7[51];
            if (!(r5 === r10)) { block = 1365; continue; }
            r11 = r7[52];
            block = 1401; continue;
          case 1365:
            r5 = make21903(r20);
            r0 = 49;
            r7[r0] = r16;
            r0 = 50;
            r7[r0] = r19;
            r0 = 51;
            r7[r0] = r10;
            r0 = 52;
            r7[r0] = r5;
            r11 = r5;
          case 1401:
            r5 = r7[53];
            if (!(r5 === r19)) { block = 1423; continue; }
            r5 = r7[54];
            if (!(r5 === r9)) { block = 1423; continue; }
            r10 = r7[55];
            block = 1457; continue;
          case 1423:
            r5 = void 0;
            if (!r9) { block = 1433; continue; }
            r5 = make21904(r20);
          case 1433:
            r0 = 53;
            r7[r0] = r19;
            r0 = 54;
            r7[r0] = r9;
            r0 = 55;
            r7[r0] = r5;
            r10 = r5;
          case 1457:
            r5 = r7[56];
            if (!(r5 === r16)) { block = 1503; continue; }
            r5 = r7[57];
            if (!(r5 === r19)) { block = 1503; continue; }
            r5 = r7[58];
            if (!(r5 === r18)) { block = 1503; continue; }
            r5 = r7[59];
            if (!(r5 === r8)) { block = 1503; continue; }
            r5 = r7[60];
            if (!(r5 === r13)) { block = 1503; continue; }
            r9 = r7[61];
            block = 1558; continue;
          case 1503:
            r5 = void 0;
            if (!r18) { block = 1513; continue; }
            r5 = make21905(r20);
          case 1513:
            r0 = 56;
            r7[r0] = r16;
            r0 = 57;
            r7[r0] = r19;
            r0 = 58;
            r7[r0] = r18;
            r0 = 59;
            r7[r0] = r8;
            r0 = 60;
            r7[r0] = r13;
            r0 = 61;
            r7[r0] = r5;
            r9 = r5;
          case 1558:
            r5 = r7[62];
            if (!(r5 === r17)) { block = 1580; continue; }
            r5 = r7[63];
            if (!(r5 === r14)) { block = 1580; continue; }
            r8 = r7[64];
            block = 1630; continue;
          case 1580:
            r5 = r17;
            if (!(typeof r5 === "function")) { block = 1606; continue; }
            r18 = {pressed: null};
            r18.pressed = r14;
            r5 = Reflect.apply(r17, r1, [r18]);
          case 1606:
            r0 = 62;
            r7[r0] = r17;
            r0 = 63;
            r7[r0] = r14;
            r0 = 64;
            r7[r0] = r5;
            r8 = r5;
          case 1630:
            r14 = arg2;
            r5 = r7[65];
            if (!(r5 === r16)) { block = 1714; continue; }
            r5 = r7[66];
            if (!(r5 === r15)) { block = 1714; continue; }
            r5 = r7[67];
            if (!(r5 === r14)) { block = 1714; continue; }
            r5 = r7[68];
            if (!(r5 === r13)) { block = 1714; continue; }
            r5 = r7[69];
            if (!(r5 === r12)) { block = 1714; continue; }
            r5 = r7[70];
            if (!(r5 === r11)) { block = 1714; continue; }
            r5 = r7[71];
            if (!(r5 === r10)) { block = 1714; continue; }
            r5 = r7[72];
            if (!(r5 === r9)) { block = 1714; continue; }
            r5 = r7[73];
            if (!(r5 === r8)) { block = 1714; continue; }
            r5 = r7[74];
            block = 1866; continue;
          case 1714:
            r17 = r6[4];
            r18 = r17.jsx;
            r17 = r6[5];
            r6 = {};
            r42 = r6;
            r41 = r15;
            r19 = H.spread(r42, r41);
            H.own(r6, "ref", r14);
            H.own(r6, "disabled", r16);
            H.own(r6, "style", r12);
            H.own(r6, "onPressIn", r11);
            H.own(r6, "onPressOut", r13);
            H.own(r6, "onLongPress", r10);
            H.own(r6, "onPress", r9);
            H.own(r6, "children", r8);
            r6 = Reflect.apply(r18, r1, [r17, r6]);
            r0 = 65;
            r7[r0] = r16;
            r0 = 66;
            r7[r0] = r15;
            r0 = 67;
            r7[r0] = r14;
            r0 = 68;
            r7[r0] = r13;
            r0 = 69;
            r7[r0] = r12;
            r0 = 70;
            r7[r0] = r11;
            r0 = 71;
            r7[r0] = r10;
            r0 = 72;
            r7[r0] = r9;
            r0 = 73;
            r7[r0] = r8;
            r0 = 74;
            r7[r0] = r6;
            r5 = r6;
          case 1866:
            return r5;
        }
      }
    }, env);
  }

  // F21900 · t7
  function make21900(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            if (r3) { block = 17; continue; }
            r3 = r2[7];
            if (!r3) { block = 40; continue; }
          case 17:
            r3 = r2[10];
            r1 = false;
            r3.current = r1;
            r2 = r2[9];
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
          case 40:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F21901 · t9
  function make21901(env) {
    return H.capture(function t9() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[1];
      r1 = false;
      if (!(!(r3 === r1))) {
        r3 = r2[8];
        if (r3) {
          r3 = r2[10];
          r3.current = r1;
          r3 = r2[9];
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, [r1]);
          r3 = r2[11];
          r2 = r3.cancel;
          r2 = Reflect.apply(r2, r3, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21902 · t11
  function make21902(env) {
    return H.capture(function t11(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[6];
      r1 = void 0;
      if (!(r3 === r1)) {
        r3 = r2[10];
        r3 = r3.current;
        if (!(r3)) {
          return r1;
        }
      }
      r3 = r2[10];
      r0 = false;
      r3.current = r0;
      r3 = r2[9];
      r3 = Reflect.apply(r3, r1, [r0]);
      r4 = r2[11];
      r3 = r4.onPressOut;
      r3 = Reflect.apply(r3, r4, []);
      r3 = r2[5];
      r0 = null;
      if (!(r3 == r0)) {
        r2 = arg1;
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      return r1;
    }, env);
  }

  // F21903 · t14
  function make21903(env) {
    return H.capture(function t14(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r1 = void 0;
      if (!(r3)) {
        r3 = r2[10];
        r0 = true;
        r3.current = r0;
        r3 = r2[9];
        r3 = Reflect.apply(r3, r1, [r0]);
        r4 = r2[11];
        r3 = r4.onPressIn;
        r3 = Reflect.apply(r3, r4, []);
        r3 = r2[4];
        r0 = null;
        if (!(r3 == r0)) {
          r2 = arg1;
          r2 = Reflect.apply(r3, r1, [r2]);
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F21904
  function make21904(env) {
    return H.capture(function fn21904(arg1) {
      const value = env[11];
      const get_onPress = value.onPress;
      Reflect.apply(get_onPress, value, []);
      const get_onLongPress = value.onLongPress;
      Reflect.apply(get_onLongPress, value, []);
      const value2 = env[2];
      value2(arg1);
      return void 0;
    }, env);
  }

  // F21905
  function make21905(env) {
    return H.capture(function fn21905(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[0];
      r0 = void 0;
      if (!(r2)) {
        r2 = arg1;
        r3 = r1[6];
        if (!(r3 === r0)) {
          r3 = r1[12];
          r3 = Reflect.apply(r3, r0, [r2]);
        }
        r4 = r1[11];
        r3 = r4.onPress;
        r3 = Reflect.apply(r3, r4, []);
        r1 = r1[3];
        r1 = Reflect.apply(r1, r0, [r2]);
        return r0;
      }
      return r0;
    }, env);
  }

  return make1208(void 0);
};
