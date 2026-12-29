// Metro 2827 · SendKey
module.exports = function(H) {
  // F2828
  function make2828(env) {
    return H.capture(function module2827(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18441(scope);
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
      const value13 = {top: 7, bottom: 7, left: 4, right: 7};
      scope[7] = value13;
      const value14 = {code: "(function SendKeyTsx1(){let[shake]=this.__closure;return{transform:[{translateX:shake.value*3}]};})"};
      scope[8] = value14;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {sendSlot: null, sendBtn: null, sendBtnDisabled: null};
      const value16 = {width: 38, height: 34, justifyContent: "center", alignItems: "flex-end", transform: null};
      const value17 = [];
      const value18 = {translateY: -2};
      value17[0] = value18;
      value16.transform = value17;
      value15.sendSlot = value16;
      const value19 = {width: 34, height: 34, borderRadius: 17, marginLeft: 4, alignItems: "center", justifyContent: "center"};
      value15.sendBtn = value19;
      const value20 = {opacity: 0.4};
      value15.sendBtnDisabled = value20;
      const value21 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[9] = value21;
      return void 0;
    }, env);
  }

  // F18441 · SendKey
  function make18441(env) {
    return H.capture(function SendKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r6 = H.scope(env);
            r8 = arg1;
            r20 = r14[0];
            r5 = r14[1];
            r7 = r5[7];
            r1 = void 0;
            r7 = Reflect.apply(r20, r1, [r7]);
            r7 = r7.c;
            r0 = 48;
            r7 = Reflect.apply(r7, r1, [r0]);
            r21 = r8.running;
            r6[0] = r21;
            r10 = r8.sending;
            r6[1] = r10;
            r22 = r8.hasDraft;
            r6[2] = r22;
            r9 = r8.canSend;
            r28 = r8.directSendWhileRunning;
            r6[3] = r28;
            r16 = r8.menuOpen;
            r26 = r8.onSendNow;
            r6[4] = r26;
            r25 = r8.onStop;
            r6[5] = r25;
            r27 = r8.onDismissKeyboard;
            r6[6] = r27;
            r24 = r8.onToggleMenu;
            r6[7] = r24;
            r23 = r8.queueSend;
            r6[8] = r23;
            r8 = r5[8];
            r8 = Reflect.apply(r20, r1, [r8]);
            r8 = r8.useT;
            r8 = Reflect.apply(r8, r1, []);
            r11 = r5[9];
            r11 = Reflect.apply(r20, r1, [r11]);
            r11 = r11.useTheme;
            r11 = Reflect.apply(r11, r1, []);
            r13 = r11.colors;
            if (r21) { block = 191; continue; }
            r18 = !r9;
            block = 214; continue;
          case 191:
            if (r22) { block = 199; continue; }
            r9 = !r25;
            block = 211; continue;
          case 199:
            r11 = r28;
            if (!r11) { block = 208; continue; }
            r11 = r10;
          case 208:
            r9 = r11;
          case 211:
            r18 = r9;
          case 214:
            r6[9] = r18;
            r9 = "send";
            r19 = r9;
            if (!r21) { block = 238; continue; }
            r19 = r9;
            if (r22) { block = 238; continue; }
            r19 = "stop";
          case 238:
            if (r21) { block = 244; continue; }
            if (r10) { block = 259; continue; }
          case 244:
            r17 = false;
            if (!r21) { block = 263; continue; }
            r17 = false;
            if (!r22) { block = 263; continue; }
            r17 = false;
            if (r28) { block = 263; continue; }
          case 259:
            r17 = "tick";
          case 263:
            r6[10] = r17;
            r9 = r5[10];
            r9 = Reflect.apply(r20, r1, [r9]);
            r9 = r9.useComposerHint;
            r9 = Reflect.apply(r9, r1, []);
            r3 = null;
            r2 = r9 == r3;
            r29 = void 0;
            if (r2) { block = 302; continue; }
            r29 = r9.id;
          case 302:
            if (!(r29 == r3)) { block = 308; continue; }
            r29 = 0;
          case 308:
            r6[11] = r29;
            r9 = r5[11];
            r9 = Reflect.apply(r20, r1, [r9]);
            r9 = r9.useReduceMotionPreference;
            r33 = Reflect.apply(r9, r1, []);
            r6[12] = r33;
            r12 = r14[4];
            r9 = r12.useSharedValue;
            r0 = 0;
            r9 = Reflect.apply(r9, r1, [r0]);
            r6[13] = r9;
            r11 = r14[2];
            r15 = r11.useRef;
            r15 = Reflect.apply(r15, r1, [r29]);
            r6[14] = r15;
            r15 = r7[0];
            r32 = r29;
            if (!(r15 === r33)) { block = 410; continue; }
            r15 = r7[1];
            if (!(r15 === r32)) { block = 410; continue; }
            r15 = r7[2];
            if (!(r15 === r9)) { block = 410; continue; }
            r29 = r7[3];
            r15 = r7[4];
            block = 469; continue;
          case 410:
            r30 = make29229(r6);
            r31 = [];
            r31[0] = r32;
            r31[1] = r33;
            r31[2] = r9;
            r7[r0] = r33;
            r0 = 1;
            r7[r0] = r32;
            r0 = 2;
            r7[r0] = r9;
            r0 = 3;
            r7[r0] = r30;
            r0 = 4;
            r7[r0] = r31;
            r15 = r31;
            r29 = r30;
          case 469:
            r11 = r11.useEffect;
            r11 = Reflect.apply(r11, r1, [r29, r15]);
            r11 = r12.useAnimatedStyle;
            r29 = r14[8];
            r15 = [];
            r15[0] = r29;
            r15[1] = r9;
            r9 = H.scope(null);
            r9[0] = r1;
            r31 = r15;
            r29 = H.begin(r31);
            r15 = r31;
            step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
            r15 = r29;
            r2 = r15 === r1;
            r15 = void 0;
            if (r2) { block = 540; continue; }
            r15 = r30;
          case 540:
            r30 = void 0;
            if (r2) { block = 570; continue; }
            step = H.next(r29); if (step) { r31 = step.value; } else { r29 = r31 = void 0; };
            r32 = r29;
            r4 = r32 === r1;
            r30 = void 0;
            r2 = r4;
            if (r4) { block = 570; continue; }
            r30 = r31;
            r2 = r4;
          case 570:
            r9[0] = r30;
            if (r2) { block = 580; continue; }
            H.close(r29, false);
          case 580:
            r9 = make35188(r9);
            r29 = [];
            r29[0] = r30;
            r9.__closure = r29;
            r0 = 16212541544987.0;
            r9.__workletHash = r0;
            r9.__initData = r15;
            r9 = Reflect.apply(r11, r1, [r9]);
            r15 = r7[5];
            r11 = r13.accentButton;
            if (!(r15 === r11)) { block = 646; continue; }
            r29 = r7[6];
            block = 685; continue;
          case 646:
            r11 = {backgroundColor: null};
            r15 = r13.accentButton;
            r11.backgroundColor = r15;
            r13 = r13.accentButton;
            r0 = 5;
            r7[r0] = r13;
            r0 = 6;
            r7[r0] = r11;
            r29 = r11;
          case 685:
            r13 = null;
            if (!r18) { block = 705; continue; }
            r13 = null;
            if (r21) { block = 705; continue; }
            r11 = r14[9];
            r13 = r11.sendBtnDisabled;
          case 705:
            r11 = r7[7];
            if (!(r11 === r29)) { block = 727; continue; }
            r11 = r7[8];
            if (!(r11 === r13)) { block = 727; continue; }
            r15 = r7[9];
            block = 777; continue;
          case 727:
            r11 = r14[9];
            r30 = r11.sendBtn;
            r11 = [];
            r11[0] = r30;
            r11[1] = r29;
            r11[2] = r13;
            r0 = 7;
            r7[r0] = r29;
            r0 = 8;
            r7[r0] = r13;
            r0 = 9;
            r7[r0] = r11;
            r15 = r11;
          case 777:
            r11 = r7[10];
            if (!(r11 === r22)) { block = 815; continue; }
            r11 = r7[11];
            if (!(r11 === r21)) { block = 815; continue; }
            r11 = r7[12];
            if (!(r11 === r18)) { block = 815; continue; }
            r11 = r7[13];
            if (!(r11 === r17)) { block = 815; continue; }
            r13 = r7[14];
            block = 858; continue;
          case 815:
            r11 = make29230(r6);
            r0 = 10;
            r7[r0] = r22;
            r0 = 11;
            r7[r0] = r21;
            r0 = 12;
            r7[r0] = r18;
            r0 = 13;
            r7[r0] = r17;
            r0 = 14;
            r7[r0] = r11;
            r13 = r11;
          case 858:
            r11 = r7[15];
            if (!(r11 === r28)) { block = 936; continue; }
            r11 = r7[16];
            if (!(r11 === r22)) { block = 936; continue; }
            r11 = r7[17];
            if (!(r11 === r27)) { block = 936; continue; }
            r11 = r7[18];
            if (!(r11 === r26)) { block = 936; continue; }
            r11 = r7[19];
            if (!(r11 === r25)) { block = 936; continue; }
            r11 = r7[20];
            if (!(r11 === r24)) { block = 936; continue; }
            r11 = r7[21];
            if (!(r11 === r23)) { block = 936; continue; }
            r11 = r7[22];
            if (!(r11 === r21)) { block = 936; continue; }
            r11 = r7[23];
            if (!(r11 === r10)) { block = 936; continue; }
            r11 = r7[24];
            block = 1014; continue;
          case 936:
            r6 = make29231(r6);
            r0 = 15;
            r7[r0] = r28;
            r0 = 16;
            r7[r0] = r22;
            r0 = 17;
            r7[r0] = r27;
            r0 = 18;
            r7[r0] = r26;
            r0 = 19;
            r7[r0] = r25;
            r0 = 20;
            r7[r0] = r24;
            r0 = 21;
            r7[r0] = r23;
            r0 = 22;
            r7[r0] = r21;
            r0 = 23;
            r7[r0] = r10;
            r0 = 24;
            r7[r0] = r6;
            r11 = r6;
          case 1014:
            r6 = r7[25];
            if (!(r6 === r22)) { block = 1044; continue; }
            r6 = r7[26];
            if (!(r6 === r21)) { block = 1044; continue; }
            r6 = r7[27];
            if (!(r6 === r8)) { block = 1044; continue; }
            r10 = r7[28];
            block = 1101; continue;
          case 1044:
            if (!r21) { block = 1061; continue; }
            if (r22) { block = 1061; continue; }
            r6 = "chat.composer.stop";
            r6 = Reflect.apply(r8, r1, [r6]);
            block = 1070; continue;
          case 1061:
            r23 = "chat.composer.send";
            r6 = Reflect.apply(r8, r1, [r23]);
          case 1070:
            r0 = 25;
            r7[r0] = r22;
            r0 = 26;
            r7[r0] = r21;
            r0 = 27;
            r7[r0] = r8;
            r0 = 28;
            r7[r0] = r6;
            r10 = r6;
          case 1101:
            r6 = r7[29];
            if (!(r6 === r16)) { block = 1115; continue; }
            r6 = r7[30];
            block = 1142; continue;
          case 1115:
            r8 = {expanded: null};
            r8.expanded = r16;
            r0 = 29;
            r7[r0] = r16;
            r0 = 30;
            r7[r0] = r8;
            r6 = r8;
          case 1142:
            r8 = r7[31];
            if (!(r8 === r19)) { block = 1159; continue; }
            r8 = r7[32];
            block = 1314; continue;
          case 1159:
            r16 = "stop";
            if (r19 === r16) { block = 1233; continue; }
            r16 = r14[6];
            r22 = r16.jsx;
            r16 = r5[13];
            r16 = Reflect.apply(r20, r1, [r16]);
            r21 = r16.IconSendArrow;
            r16 = {size: 16, color: null};
            r23 = r5[14];
            r23 = Reflect.apply(r20, r1, [r23]);
            r23 = r23.colors;
            r23 = r23.white;
            r16.color = r23;
            r16 = Reflect.apply(r22, r1, [r21, r16]);
            block = 1297; continue;
          case 1233:
            r21 = r14[6];
            r23 = r21.jsx;
            r21 = r5[13];
            r21 = Reflect.apply(r20, r1, [r21]);
            r22 = r21.IconStopSquare;
            r21 = {size: 16, color: null};
            r24 = r5[14];
            r24 = Reflect.apply(r20, r1, [r24]);
            r24 = r24.colors;
            r24 = r24.white;
            r21.color = r24;
            r16 = Reflect.apply(r23, r1, [r22, r21]);
          case 1297:
            r0 = 31;
            r7[r0] = r19;
            r0 = 32;
            r7[r0] = r16;
            r8 = r16;
          case 1314:
            r16 = r7[33];
            if (!(r16 === r19)) { block = 1336; continue; }
            r16 = r7[34];
            if (!(r16 === r8)) { block = 1336; continue; }
            r16 = r7[35];
            block = 1404; continue;
          case 1336:
            r21 = r14[6];
            r21 = r21.jsx;
            r5 = r5[15];
            r5 = Reflect.apply(r20, r1, [r5]);
            r20 = r5.SpringSwap;
            r5 = {token: null, children: null};
            r5.token = r19;
            r5.children = r8;
            r5 = Reflect.apply(r21, r1, [r20, r5]);
            r0 = 33;
            r7[r0] = r19;
            r0 = 34;
            r7[r0] = r8;
            r0 = 35;
            r7[r0] = r5;
            r16 = r5;
          case 1404:
            r5 = r7[36];
            if (!(r5 === r18)) { block = 1477; continue; }
            r5 = r7[37];
            if (!(r5 === r17)) { block = 1477; continue; }
            r5 = r7[38];
            if (!(r5 === r16)) { block = 1477; continue; }
            r5 = r7[39];
            if (!(r5 === r15)) { block = 1477; continue; }
            r5 = r7[40];
            if (!(r5 === r13)) { block = 1477; continue; }
            r5 = r7[41];
            if (!(r5 === r11)) { block = 1477; continue; }
            r5 = r7[42];
            if (!(r5 === r10)) { block = 1477; continue; }
            r5 = r7[43];
            if (!(r5 === r6)) { block = 1477; continue; }
            r8 = r7[44];
            block = 1617; continue;
          case 1477:
            r5 = r14[6];
            r20 = r5.jsx;
            r5 = r14[5];
            r19 = r5.default;
            r5 = {style: null, disabled: null, hitSlop: null, activeOpacity: 0.7, haptic: null, onPressIn: null, onPress: null, accessibilityLabel: null, accessibilityState: null, children: null};
            r5.style = r15;
            r5.disabled = r18;
            r21 = r14[7];
            r5.hitSlop = r21;
            r5.haptic = r17;
            r5.onPressIn = r13;
            r5.onPress = r11;
            r5.accessibilityLabel = r10;
            r5.accessibilityState = r6;
            r5.children = r16;
            r5 = Reflect.apply(r20, r1, [r19, r5]);
            r0 = 36;
            r7[r0] = r18;
            r0 = 37;
            r7[r0] = r17;
            r0 = 38;
            r7[r0] = r16;
            r0 = 39;
            r7[r0] = r15;
            r0 = 40;
            r7[r0] = r13;
            r0 = 41;
            r7[r0] = r11;
            r0 = 42;
            r7[r0] = r10;
            r0 = 43;
            r7[r0] = r6;
            r0 = 44;
            r7[r0] = r5;
            r8 = r5;
          case 1617:
            r5 = r7[45];
            if (!(r5 === r9)) { block = 1639; continue; }
            r5 = r7[46];
            if (!(r5 === r8)) { block = 1639; continue; }
            r5 = r7[47];
            block = 1746; continue;
          case 1639:
            r13 = r14[6];
            r11 = r13.jsx;
            r6 = r14[3];
            r10 = r6.View;
            r6 = {style: null, children: null};
            r14 = r14[9];
            r14 = r14.sendSlot;
            r6.style = r14;
            r14 = r13.jsx;
            r12 = r12.default;
            r13 = r12.View;
            r12 = {style: null, children: null};
            r12.style = r9;
            r12.children = r8;
            r12 = Reflect.apply(r14, r1, [r13, r12]);
            r6.children = r12;
            r6 = Reflect.apply(r11, r1, [r10, r6]);
            r0 = 45;
            r7[r0] = r9;
            r0 = 46;
            r7[r0] = r8;
            r0 = 47;
            r7[r0] = r6;
            r5 = r6;
          case 1746:
            return r5;
        }
      }
    }, env);
  }

  // F29229 · t1
  function make29229(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r4 = r2[11];
      r3 = r2[14];
      r5 = r3.current;
      if (!(r4 === r5)) {
        r3.current = r4;
        r3 = r2[12];
        r1 = false;
        if (!(!(r3 === r1))) {
          r3 = r2[13];
          r2 = env.p;
          r2 = r2[4];
          r6 = r2.withSequence;
          r5 = r2.withTiming;
          r0 = 1;
          r1 = void 0;
          r4 = {duration: 55};
          r5 = Reflect.apply(r5, r1, [r0, r4]);
          r7 = r2.withTiming;
          r0 = -1;
          r4 = {duration: 55};
          r4 = Reflect.apply(r7, r1, [r0, r4]);
          r7 = r2.withTiming;
          r0 = 0;
          r2 = {duration: 55};
          r2 = Reflect.apply(r7, r1, [r0, r2]);
          r2 = Reflect.apply(r6, r1, [r5, r4, r2]);
          r3.value = r2;
          return r1;
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29230 · t6
  function make29230(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[9];
      if (!(r1)) {
        r1 = r3[10];
        r0 = false;
        if (!(!(r1 === r0))) {
          r1 = env.p;
          r2 = r1[0];
          r1 = r1[1];
          r1 = r1[12];
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r1]);
          r2 = r1.prepareHaptic;
          r5 = r3[0];
          r4 = "send";
          r1 = r4;
          if (r5) {
            r3 = r3[2];
            r1 = r4;
            if (!(r3)) {
              r1 = "stop";
            }
          }
          r1 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29231 · t7
  function make29231(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      if (!(r3)) {
        r4 = r2[1];
        if (r4) {
          r4 = r2[8];
          r0 = void 0;
          r4 = Reflect.apply(r4, r0, []);
          return r0;
        }
      }
      if (!(r3)) {
        r3 = r2[4];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
        return r0;
      }
      r3 = r2[2];
      if (!(r3)) {
        r3 = r2[6];
        r1 = null;
        if (!(!(r3 == r1))) {
          r4 = env.p;
          r4 = r4[3];
          r4 = r4.Keyboard;
          r3 = r4.dismiss;
        }
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
        r3 = r2[5];
        if (!(r3 == r1)) {
          r3 = Reflect.apply(r3, r0, []);
        }
        return r0;
      }
      r3 = r2[3];
      if (!(r3)) {
        r3 = r2[7];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
        return r0;
      }
      r2 = r2[4];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F35188 · SendKeyTsx1
  function make35188(env) {
    return H.capture(function SendKeyTsx1() {
      const value = {transform: null};
      const value2 = {translateX: null};
      const value3 = env[0];
      const get_value = value3.value;
      const value4 = get_value * 3;
      value2.translateX = value4;
      const value5 = [];
      value5[0] = value2;
      value.transform = value5;
      return value;
    }, env);
  }

  return make2828(void 0);
};
