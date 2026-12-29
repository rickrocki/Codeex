// Metro 2971 · DrawerDimLayerMemo
module.exports = function(H) {
  // F2972
  function make2972(env) {
    return H.capture(function module2971(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r5 = H.scope(env);
      r7 = metroRequire;
      r5[0] = r7;
      r9 = exports;
      r4 = dependencies;
      r5[1] = r4;
      r6 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r8 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r10, r11, [r9, r8, r6]);
      r1 = void 0;
      r9.default = r1;
      r6 = r4[0];
      r10 = Reflect.apply(r7, r1, [r6]);
      r8 = r10.default;
      r6 = r4[1];
      r6 = Reflect.apply(r7, r1, [r6]);
      r8 = Reflect.apply(r8, r10, [r6]);
      r5[2] = r8;
      r6 = r4[2];
      r6 = Reflect.apply(r7, r1, [r6]);
      r5[3] = r6;
      r10 = r4[0];
      r12 = Reflect.apply(r7, r1, [r10]);
      r11 = r12.default;
      r10 = r4[3];
      r10 = Reflect.apply(r7, r1, [r10]);
      r10 = Reflect.apply(r11, r12, [r10]);
      r5[4] = r10;
      r10 = r4[4];
      r10 = Reflect.apply(r7, r1, [r10]);
      r5[5] = r10;
      r10 = {code: "(function DrawerDimLayerTsx1(){let[showMenu,progress,rightProgress,interpolate,Extrapolation]=this.__closure;if(!showMenu){return{opacity:0};}const open=Math.max(progress.value,rightProgress.value);return{opacity:interpolate(open,[0,1],[0,0.35],Extrapolation.CLAMP)};})"};
      r5[6] = r10;
      r10 = {code: "(function DrawerDimLayerTsx2(){let[progress,rightProgress]=this.__closure;return progress.value-rightProgress.value;})"};
      r5[7] = r10;
      r10 = {code: "(function DrawerDimLayerTsx3(){let[showMenu,leftOpen,rightOpen]=this.__closure;return showMenu&&(leftOpen.value===1||rightOpen.value===1);})"};
      r5[8] = r10;
      r10 = {code: "(function DrawerDimLayerTsx4(open_0,wasOpen){let[runOnJS,setActive]=this.__closure;if(open_0!==wasOpen){runOnJS(setActive)(open_0);}})"};
      r5[9] = r10;
      r11 = r8.default;
      r10 = r11.memo;
      r8 = make19032(r5);
      r8 = Reflect.apply(r10, r11, [r8]);
      r9.default = r8;
      r9 = r6.StyleSheet;
      r8 = r9.create;
      r6 = {dimOverlay: null};
      r10 = {backgroundColor: "#000000"};
      r6.dimOverlay = r10;
      r6 = Reflect.apply(r8, r9, [r6]);
      r5[10] = r6;
      r6 = [];
      r8 = {code: "(function _temp_DrawerDimLayerTsx5(shift,was){let[drawerCardShift]=this.__closure;if(shift!==was){drawerCardShift.value=shift;}})"};
      r6[0] = r8;
      r4 = r4[7];
      r4 = Reflect.apply(r7, r1, [r4]);
      r4 = r4.drawerCardShift;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r1;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r1;
        r8 = void 0;
        r2 = r3;
        if (!(r3)) {
          r8 = r9;
          r2 = r3;
        }
      }
      r4[0] = r8;
      if (!(r2)) {
        H.close(r7, false);
      }
      r4 = make29959(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 52219493395.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5[11] = r4;
      return r1;
    }, env);
  }

  // F19032 · DrawerDimLayerMemo
  function make19032(env) {
    return H.capture(function DrawerDimLayerMemo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r4 = arg1;
            r7 = r10[0];
            r5 = r10[1];
            r6 = r5[5];
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = r6.c;
            r0 = 11;
            r6 = Reflect.apply(r6, r2, [r0]);
            r18 = r4.progress;
            r15 = r4.rightProgress;
            r16 = r4.leftOpen;
            r9 = r4.rightOpen;
            r13 = r4.showMenu;
            r12 = r4.onPress;
            r4 = r10[2];
            r4 = r4.useState;
            r1 = false;
            r4 = Reflect.apply(r4, r2, [r1]);
            r14 = r4;
            r11 = H.begin(r14);
            r4 = r14;
            step = H.next(r11); if (step) { r8 = step.value; } else { r11 = r8 = void 0; };
            r4 = r11;
            r1 = r4 === r2;
            r4 = void 0;
            if (r1) { block = 117; continue; }
            r4 = r8;
          case 117:
            r8 = void 0;
            if (r1) { block = 147; continue; }
            step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
            r17 = r11;
            r3 = r17 === r2;
            r8 = void 0;
            r1 = r3;
            if (r3) { block = 147; continue; }
            r8 = r14;
            r1 = r3;
          case 147:
            if (r1) { block = 153; continue; }
            H.close(r11, false);
          case 153:
            r5 = r5[6];
            r5 = Reflect.apply(r7, r2, [r5]);
            r5 = r5.useT;
            r7 = Reflect.apply(r5, r2, []);
            r5 = r10[4];
            r14 = r5.useAnimatedStyle;
            r11 = r10[6];
            r17 = [];
            r17[0] = r11;
            r17[1] = r13;
            r17[2] = r18;
            r17[3] = r15;
            r11 = r5.interpolate;
            r17[4] = r11;
            r11 = r5.Extrapolation;
            r17[5] = r11;
            r11 = H.scope(null);
            r11[0] = r2;
            r11[1] = r2;
            r11[2] = r2;
            r11[3] = r2;
            r11[4] = r2;
            r25 = r17;
            r19 = H.begin(r25);
            r17 = r25;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r17 = r19;
            r1 = r17 === r2;
            r17 = void 0;
            if (r1) { block = 279; continue; }
            r17 = r20;
          case 279:
            r24 = void 0;
            if (r1) { block = 312; continue; }
            r20 = r25;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r21 = r19;
            r3 = r21 === r2;
            r24 = void 0;
            r1 = r3;
            if (r3) { block = 312; continue; }
            r24 = r20;
            r1 = r3;
          case 312:
            r11[0] = r24;
            r23 = void 0;
            if (r1) { block = 349; continue; }
            r20 = r25;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r21 = r19;
            r3 = r21 === r2;
            r23 = void 0;
            r1 = r3;
            if (r3) { block = 349; continue; }
            r23 = r20;
            r1 = r3;
          case 349:
            r11[1] = r23;
            r22 = void 0;
            if (r1) { block = 386; continue; }
            r20 = r25;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r21 = r19;
            r3 = r21 === r2;
            r22 = void 0;
            r1 = r3;
            if (r3) { block = 386; continue; }
            r22 = r20;
            r1 = r3;
          case 386:
            r11[2] = r22;
            r21 = void 0;
            if (r1) { block = 423; continue; }
            r20 = r25;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r26 = r19;
            r3 = r26 === r2;
            r21 = void 0;
            r1 = r3;
            if (r3) { block = 423; continue; }
            r21 = r20;
            r1 = r3;
          case 423:
            r11[3] = r21;
            r20 = void 0;
            if (r1) { block = 457; continue; }
            step = H.next(r19); if (step) { r25 = step.value; } else { r19 = r25 = void 0; };
            r26 = r19;
            r3 = r26 === r2;
            r20 = void 0;
            r1 = r3;
            if (r3) { block = 457; continue; }
            r20 = r25;
            r1 = r3;
          case 457:
            r11[4] = r20;
            if (r1) { block = 467; continue; }
            H.close(r19, false);
          case 467:
            r11 = make35638(r11);
            r19 = [];
            r19[0] = r24;
            r19[1] = r23;
            r19[2] = r22;
            r19[3] = r21;
            r19[4] = r20;
            r11.__closure = r19;
            r0 = 10955743797689.0;
            r11.__workletHash = r0;
            r11.__initData = r17;
            r11 = Reflect.apply(r14, r2, [r11]);
            r17 = r5.useAnimatedReaction;
            r19 = r10[7];
            r14 = [];
            r14[0] = r19;
            r14[1] = r18;
            r14[2] = r15;
            r15 = H.scope(null);
            r15[0] = r2;
            r15[1] = r2;
            r21 = r14;
            r18 = H.begin(r21);
            r14 = r21;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r14 = r18;
            r1 = r14 === r2;
            r14 = void 0;
            if (r1) { block = 597; continue; }
            r14 = r19;
          case 597:
            r20 = void 0;
            if (r1) { block = 630; continue; }
            r19 = r21;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r22 = r18;
            r3 = r22 === r2;
            r20 = void 0;
            r1 = r3;
            if (r3) { block = 630; continue; }
            r20 = r19;
            r1 = r3;
          case 630:
            r15[0] = r20;
            r19 = void 0;
            if (r1) { block = 664; continue; }
            step = H.next(r18); if (step) { r21 = step.value; } else { r18 = r21 = void 0; };
            r22 = r18;
            r3 = r22 === r2;
            r19 = void 0;
            r1 = r3;
            if (r3) { block = 664; continue; }
            r19 = r21;
            r1 = r3;
          case 664:
            r15[1] = r19;
            if (r1) { block = 674; continue; }
            H.close(r18, false);
          case 674:
            r15 = make35639(r15);
            r18 = [];
            r18[0] = r20;
            r18[1] = r19;
            r15.__closure = r18;
            r0 = 14212935029550.0;
            r15.__workletHash = r0;
            r15.__initData = r14;
            r14 = r10[11];
            r14 = Reflect.apply(r17, r2, [r15, r14]);
            r14 = r5.useAnimatedReaction;
            r17 = r10[8];
            r15 = [];
            r15[0] = r17;
            r15[1] = r13;
            r15[2] = r16;
            r15[3] = r9;
            r9 = H.scope(null);
            r9[0] = r2;
            r9[1] = r2;
            r9[2] = r2;
            r20 = r15;
            r16 = H.begin(r20);
            r15 = r20;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r15 = r16;
            r1 = r15 === r2;
            r15 = void 0;
            if (r1) { block = 805; continue; }
            r15 = r17;
          case 805:
            r19 = void 0;
            if (r1) { block = 838; continue; }
            r17 = r20;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r3 = r18 === r2;
            r19 = void 0;
            r1 = r3;
            if (r3) { block = 838; continue; }
            r19 = r17;
            r1 = r3;
          case 838:
            r9[0] = r19;
            r18 = void 0;
            if (r1) { block = 875; continue; }
            r17 = r20;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r21 = r16;
            r3 = r21 === r2;
            r18 = void 0;
            r1 = r3;
            if (r3) { block = 875; continue; }
            r18 = r17;
            r1 = r3;
          case 875:
            r9[1] = r18;
            r17 = void 0;
            if (r1) { block = 909; continue; }
            step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
            r21 = r16;
            r3 = r21 === r2;
            r17 = void 0;
            r1 = r3;
            if (r3) { block = 909; continue; }
            r17 = r20;
            r1 = r3;
          case 909:
            r9[2] = r17;
            if (r1) { block = 919; continue; }
            H.close(r16, false);
          case 919:
            r9 = make35640(r9);
            r16 = [];
            r16[0] = r19;
            r16[1] = r18;
            r16[2] = r17;
            r9.__closure = r16;
            r0 = 9130787997295.0;
            r9.__workletHash = r0;
            r9.__initData = r15;
            r16 = r10[9];
            r15 = [];
            r15[0] = r16;
            r16 = r5.runOnJS;
            r15[1] = r16;
            r15[2] = r8;
            r8 = H.scope(null);
            r8[0] = r2;
            r8[1] = r2;
            r19 = r15;
            r16 = H.begin(r19);
            r15 = r19;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r15 = r16;
            r1 = r15 === r2;
            r15 = void 0;
            if (r1) { block = 1036; continue; }
            r15 = r17;
          case 1036:
            r18 = void 0;
            if (r1) { block = 1069; continue; }
            r17 = r19;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r20 = r16;
            r3 = r20 === r2;
            r18 = void 0;
            r1 = r3;
            if (r3) { block = 1069; continue; }
            r18 = r17;
            r1 = r3;
          case 1069:
            r8[0] = r18;
            r17 = void 0;
            if (r1) { block = 1103; continue; }
            step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
            r20 = r16;
            r3 = r20 === r2;
            r17 = void 0;
            r1 = r3;
            if (r3) { block = 1103; continue; }
            r17 = r19;
            r1 = r3;
          case 1103:
            r8[1] = r17;
            if (r1) { block = 1113; continue; }
            H.close(r16, false);
          case 1113:
            r8 = make35641(r8);
            r16 = [];
            r16[0] = r18;
            r16[1] = r17;
            r8.__closure = r16;
            r0 = 1093354308113.0;
            r8.__workletHash = r0;
            r8.__initData = r15;
            r8 = Reflect.apply(r14, r2, [r9, r8]);
            r8 = r6[0];
            if (!(r8 === r11)) { block = 1178; continue; }
            r9 = r6[1];
            block = 1235; continue;
          case 1178:
            r8 = r10[3];
            r8 = r8.StyleSheet;
            r14 = r8.absoluteFill;
            r8 = [];
            r8[0] = r14;
            r14 = r10[10];
            r14 = r14.dimOverlay;
            r8[1] = r14;
            r8[2] = r11;
            r0 = 0;
            r6[r0] = r11;
            r0 = 1;
            r6[r0] = r8;
            r9 = r8;
          case 1235:
            r11 = "none";
            r8 = r11;
            if (!r13) { block = 1255; continue; }
            r8 = r11;
            if (!r4) { block = 1255; continue; }
            r8 = "auto";
          case 1255:
            r4 = r6[2];
            if (!(r4 === r7)) { block = 1269; continue; }
            r11 = r6[3];
            block = 1295; continue;
          case 1269:
            r4 = "common.close";
            r4 = Reflect.apply(r7, r2, [r4]);
            r0 = 2;
            r6[r0] = r7;
            r0 = 3;
            r6[r0] = r4;
            r11 = r4;
          case 1295:
            r4 = r6[4];
            if (!(r4 === r12)) { block = 1317; continue; }
            r4 = r6[5];
            if (!(r4 === r11)) { block = 1317; continue; }
            r7 = r6[6];
            block = 1398; continue;
          case 1317:
            r4 = r10[5];
            r14 = r4.jsx;
            r15 = r10[3];
            r13 = r15.Pressable;
            r4 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null};
            r15 = r15.StyleSheet;
            r15 = r15.absoluteFill;
            r4.style = r15;
            r4.onPress = r12;
            r4.accessibilityLabel = r11;
            r4 = Reflect.apply(r14, r2, [r13, r4]);
            r0 = 4;
            r6[r0] = r12;
            r0 = 5;
            r6[r0] = r11;
            r0 = 6;
            r6[r0] = r4;
            r7 = r4;
          case 1398:
            r4 = r6[7];
            if (!(r4 === r9)) { block = 1428; continue; }
            r4 = r6[8];
            if (!(r4 === r8)) { block = 1428; continue; }
            r4 = r6[9];
            if (!(r4 === r7)) { block = 1428; continue; }
            r4 = r6[10];
            block = 1506; continue;
          case 1428:
            r10 = r10[5];
            r11 = r10.jsx;
            r5 = r5.default;
            r10 = r5.View;
            r5 = {style: null, pointerEvents: null, children: null};
            r5.style = r9;
            r5.pointerEvents = r8;
            r5.children = r7;
            r5 = Reflect.apply(r11, r2, [r10, r5]);
            r0 = 7;
            r6[r0] = r9;
            r0 = 8;
            r6[r0] = r8;
            r0 = 9;
            r6[r0] = r7;
            r0 = 10;
            r6[r0] = r5;
            r4 = r5;
          case 1506:
            return r4;
        }
      }
    }, env);
  }

  // F29959 · _temp
  function make29959(env) {
    return H.capture(function _temp(arg1, arg2) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = arg2;
      if (!(r2 === r1)) {
        r1 = env;
        r1 = r1[0];
        r1.value = r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35638 · DrawerDimLayerTsx1
  function make35638(env) {
    return H.capture(function DrawerDimLayerTsx1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r1 = r2[0];
      if (!(r1)) {
        r1 = {opacity: 0};
        return r1;
      }
      r1 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r1 = r2[1];
      r3 = r1.value;
      r1 = r2[2];
      r1 = r1.value;
      r10 = Reflect.apply(r4, r5, [r3, r1]);
      r1 = {opacity: null};
      r5 = r2[3];
      r2 = r2[4];
      r7 = r2.CLAMP;
      r11 = void 0;
      r8 = [0, 0.35];
      r9 = [0, 1];
      r2 = Reflect.apply(r5, r11, [r10, r9, r8, r7]);
      r1.opacity = r2;
      return r1;
    }, env);
  }

  // F35639 · DrawerDimLayerTsx2
  function make35639(env) {
    return H.capture(function DrawerDimLayerTsx2() {
      const value = env[0];
      const get_value = value.value;
      const value2 = env[1];
      const get_value2 = value2.value;
      return get_value - get_value2;
    }, env);
  }

  // F35640 · DrawerDimLayerTsx3
  function make35640(env) {
    return H.capture(function DrawerDimLayerTsx3() {
      var r0, r1, r2, r3, r4, r5;
      r4 = env;
      r3 = r4[0];
      if (r3) {
        r5 = r4[1];
        r5 = r5.value;
        r0 = 1;
        r1 = r5 === r0;
        if (!(r1)) {
          r4 = r4[2];
          r4 = r4.value;
          r1 = r4 === r0;
        }
        r3 = r1;
      }
      return r3;
    }, env);
  }

  // F35641 · DrawerDimLayerTsx4
  function make35641(env) {
    return H.capture(function DrawerDimLayerTsx4(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = arg2;
      if (!(r2 === r1)) {
        r1 = env;
        r3 = r1[0];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2972(void 0);
};
