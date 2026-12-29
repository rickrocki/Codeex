// Metro 2722 · FileBrowserRow
module.exports = function(H) {
  // F2723
  function make2723(env) {
    return H.capture(function module2722(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FileBrowserRow = make18114(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      scope[4] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value9 = {icon: null, content: null};
      const value10 = {width: 22, minHeight: 32, alignItems: "center", justifyContent: "center"};
      value9.icon = value10;
      const value11 = {flex: 1, minWidth: 0, minHeight: 32, flexDirection: "row", gap: 5, alignItems: "center"};
      value9.content = value11;
      const value12 = Reflect.apply(get_create, get_StyleSheet, [value9]);
      scope[5] = value12;
      return void 0;
    }, env);
  }

  // F18114 · FileBrowserRow
  function make18114(env) {
    return H.capture(function FileBrowserRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r7 = H.scope(env);
            r4 = arg1;
            r20 = r5[0];
            r12 = r5[1];
            r6 = r12[5];
            r2 = void 0;
            r6 = Reflect.apply(r20, r2, [r6]);
            r6 = r6.c;
            r0 = 60;
            r6 = Reflect.apply(r6, r2, [r0]);
            r15 = r4.name;
            r25 = r4.referenceKey;
            r19 = r4.referenceText;
            r18 = r4.onReference;
            r7[0] = r18;
            r14 = r4.onPress;
            r7[1] = r14;
            r9 = r4.onMenu;
            r7[2] = r9;
            r8 = r4.selecting;
            r7[3] = r8;
            r17 = r4.selected;
            r11 = r4.canPress;
            r7[4] = r11;
            r22 = r4.icon;
            r16 = r4.children;
            r26 = r4.style;
            r4 = r12[6];
            r4 = Reflect.apply(r20, r2, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r2, []);
            r29 = r4.colors;
            r4 = r12[7];
            r4 = Reflect.apply(r20, r2, [r4]);
            r4 = r4.useT;
            r24 = Reflect.apply(r4, r2, []);
            r4 = r12[8];
            r4 = Reflect.apply(r20, r2, [r4]);
            r10 = r4.useFileReferenceDrag;
            r4 = "";
            if (r8) { block = 193; continue; }
            r4 = r25;
          case 193:
            r4 = Reflect.apply(r10, r2, [r4, r19]);
            r23 = r4.sourceRef;
            r13 = r4.nativeDrag;
            r4 = r6[0];
            if (!(r4 === r18)) { block = 225; continue; }
            r10 = r6[1];
            block = 246; continue;
          case 225:
            r4 = make28674(r7);
            r0 = 0;
            r6[r0] = r18;
            r0 = 1;
            r6[r0] = r4;
            r10 = r4;
          case 246:
            r4 = r12[9];
            r4 = Reflect.apply(r20, r2, [r4]);
            r4 = r4.useDirectoryDrag;
            r1 = !r25;
            r1 = !r1;
            if (!r1) { block = 276; continue; }
            r3 = !r19;
            r1 = !r3;
          case 276:
            if (!r1) { block = 285; continue; }
            r3 = !r18;
            r1 = !r3;
          case 285:
            if (!r1) { block = 291; continue; }
            r1 = !r13;
          case 291:
            if (!r1) { block = 297; continue; }
            r1 = !r8;
          case 297:
            r38 = void 0;
            r37 = r25;
            r36 = r1;
            r35 = r15;
            r34 = r10;
            r4 = Reflect.apply(r4, r38, [r37, r36, r35, r34]);
            r19 = r4.gesture;
            r10 = r4.dragging;
            r7[5] = r10;
            r4 = r6[2];
            if (!(r4 === r11)) { block = 361; continue; }
            r4 = r6[3];
            if (!(r4 === r10)) { block = 361; continue; }
            r4 = r6[4];
            if (!(r4 === r9)) { block = 361; continue; }
            r4 = r6[5];
            block = 397; continue;
          case 361:
            r18 = make28675(r7);
            r0 = 2;
            r6[r0] = r11;
            r0 = 3;
            r6[r0] = r10;
            r0 = 4;
            r6[r0] = r9;
            r0 = 5;
            r6[r0] = r18;
            r4 = r18;
          case 397:
            if (r8) { block = 411; continue; }
            r18 = r5[2];
            r28 = r18.Pressable;
            block = 420; continue;
          case 411:
            r18 = r5[3];
            r28 = r18.default;
          case 420:
            r18 = r6[6];
            if (!(r18 === r11)) { block = 458; continue; }
            r18 = r6[7];
            if (!(r18 === r10)) { block = 458; continue; }
            r18 = r6[8];
            if (!(r18 === r14)) { block = 458; continue; }
            r18 = r6[9];
            if (!(r18 === r8)) { block = 458; continue; }
            r27 = r6[10];
            block = 501; continue;
          case 458:
            r7 = make28676(r7);
            r0 = 6;
            r6[r0] = r11;
            r0 = 7;
            r6[r0] = r10;
            r0 = 8;
            r6[r0] = r14;
            r0 = 9;
            r6[r0] = r8;
            r0 = 10;
            r6[r0] = r7;
            r27 = r7;
          case 501:
            r7 = r6[11];
            if (!(r7 === r29)) { block = 531; continue; }
            r7 = r6[12];
            if (!(r7 === r10)) { block = 531; continue; }
            r7 = r6[13];
            if (!(r7 === r17)) { block = 531; continue; }
            r21 = r6[14];
            block = 592; continue;
          case 531:
            r7 = r17;
            if (r7) { block = 540; continue; }
            r7 = r10;
          case 540:
            if (!r7) { block = 561; continue; }
            r18 = {backgroundColor: null};
            r30 = r29.surface;
            r18.backgroundColor = r30;
            r7 = r18;
          case 561:
            r0 = 11;
            r6[r0] = r29;
            r0 = 12;
            r6[r0] = r10;
            r0 = 13;
            r6[r0] = r17;
            r0 = 14;
            r6[r0] = r7;
            r21 = r7;
          case 592:
            r7 = r6[15];
            if (!(r7 === r26)) { block = 614; continue; }
            r7 = r6[16];
            if (!(r7 === r21)) { block = 614; continue; }
            r7 = r6[17];
            block = 650; continue;
          case 614:
            r18 = [];
            r18[0] = r26;
            r18[1] = r21;
            r0 = 15;
            r6[r0] = r26;
            r0 = 16;
            r6[r0] = r21;
            r0 = 17;
            r6[r0] = r18;
            r7 = r18;
          case 650:
            r18 = r6[18];
            if (!(r18 === r25)) { block = 680; continue; }
            r18 = r6[19];
            if (!(r18 === r8)) { block = 680; continue; }
            r18 = r6[20];
            if (!(r18 === r24)) { block = 680; continue; }
            r21 = r6[21];
            block = 730; continue;
          case 680:
            r18 = void 0;
            if (!r25) { block = 699; continue; }
            r18 = void 0;
            if (r8) { block = 699; continue; }
            r26 = "misc.files.dragHint";
            r18 = Reflect.apply(r24, r2, [r26]);
          case 699:
            r0 = 18;
            r6[r0] = r25;
            r0 = 19;
            r6[r0] = r8;
            r0 = 20;
            r6[r0] = r24;
            r0 = 21;
            r6[r0] = r18;
            r21 = r18;
          case 730:
            r25 = void 0;
            if (r8) { block = 743; continue; }
            r25 = void 0;
            if (r13) { block = 743; continue; }
            r25 = r9;
          case 743:
            r13 = "button";
            r24 = r13;
            if (!r8) { block = 757; continue; }
            r24 = "checkbox";
          case 757:
            r9 = r6[22];
            if (!(r9 === r17)) { block = 779; continue; }
            r9 = r6[23];
            if (!(r9 === r8)) { block = 779; continue; }
            r18 = r6[24];
            block = 821; continue;
          case 779:
            r9 = void 0;
            if (!r8) { block = 797; continue; }
            r26 = {checked: null};
            r26.checked = r17;
            r9 = r26;
          case 797:
            r0 = 22;
            r6[r0] = r17;
            r0 = 23;
            r6[r0] = r8;
            r0 = 24;
            r6[r0] = r9;
            r18 = r9;
          case 821:
            r9 = r6[25];
            if (!(r9 === r29)) { block = 859; continue; }
            r9 = r6[26];
            if (!(r9 === r22)) { block = 859; continue; }
            r9 = r6[27];
            if (!(r9 === r17)) { block = 859; continue; }
            r9 = r6[28];
            if (!(r9 === r8)) { block = 859; continue; }
            r26 = r6[29];
            block = 958; continue;
          case 859:
            r9 = r22;
            if (!r8) { block = 920; continue; }
            r9 = r22;
            if (!r17) { block = 920; continue; }
            r30 = r5[4];
            r32 = r30.jsx;
            r30 = r12[11];
            r30 = Reflect.apply(r20, r2, [r30]);
            r31 = r30.IconCheckOutline16;
            r30 = {size: 16, color: null};
            r33 = r29.primary;
            r30.color = r33;
            r9 = Reflect.apply(r32, r2, [r31, r30]);
          case 920:
            r0 = 25;
            r6[r0] = r29;
            r0 = 26;
            r6[r0] = r22;
            r0 = 27;
            r6[r0] = r17;
            r0 = 28;
            r6[r0] = r8;
            r0 = 29;
            r6[r0] = r9;
            r26 = r9;
          case 958:
            r9 = r6[30];
            if (!(r9 === r28)) { block = 1020; continue; }
            r9 = r6[31];
            if (!(r9 === r15)) { block = 1020; continue; }
            r9 = r6[32];
            if (!(r9 === r27)) { block = 1020; continue; }
            r9 = r6[33];
            if (!(r9 === r26)) { block = 1020; continue; }
            r9 = r6[34];
            if (!(r9 === r25)) { block = 1020; continue; }
            r9 = r6[35];
            if (!(r9 === r24)) { block = 1020; continue; }
            r9 = r6[36];
            if (!(r9 === r18)) { block = 1020; continue; }
            r22 = r6[37];
            block = 1141; continue;
          case 1020:
            r9 = r5[4];
            r29 = r9.jsx;
            r9 = {style: null, onPress: null, onLongPress: null, delayLongPress: 400, accessibilityRole: null, accessibilityState: null, accessibilityLabel: null, children: null};
            r30 = r5[5];
            r30 = r30.icon;
            r9.style = r30;
            r9.onPress = r27;
            r9.onLongPress = r25;
            r9.accessibilityRole = r24;
            r9.accessibilityState = r18;
            r9.accessibilityLabel = r15;
            r9.children = r26;
            r9 = Reflect.apply(r29, r2, [r28, r9]);
            r0 = 30;
            r6[r0] = r28;
            r0 = 31;
            r6[r0] = r15;
            r0 = 32;
            r6[r0] = r27;
            r0 = 33;
            r6[r0] = r26;
            r0 = 34;
            r6[r0] = r25;
            r0 = 35;
            r6[r0] = r24;
            r0 = 36;
            r6[r0] = r18;
            r0 = 37;
            r6[r0] = r9;
            r22 = r9;
          case 1141:
            r9 = r6[38];
            if (!(r9 === r23)) { block = 1171; continue; }
            r9 = r6[39];
            if (!(r9 === r22)) { block = 1171; continue; }
            r9 = r6[40];
            if (!(r9 === r21)) { block = 1171; continue; }
            r18 = r6[41];
            block = 1261; continue;
          case 1171:
            r9 = r5[4];
            r25 = r9.jsx;
            r9 = r5[2];
            r24 = r9.View;
            r9 = {ref: null, collapsable: false, style: null, accessibilityHint: null, children: null};
            r9.ref = r23;
            r26 = r5[5];
            r26 = r26.icon;
            r9.style = r26;
            r9.accessibilityHint = r21;
            r9.children = r22;
            r9 = Reflect.apply(r25, r2, [r24, r9]);
            r0 = 38;
            r6[r0] = r23;
            r0 = 39;
            r6[r0] = r22;
            r0 = 40;
            r6[r0] = r21;
            r0 = 41;
            r6[r0] = r9;
            r18 = r9;
          case 1261:
            r9 = r6[42];
            if (!(r9 === r19)) { block = 1283; continue; }
            r9 = r6[43];
            if (!(r9 === r18)) { block = 1283; continue; }
            r9 = r6[44];
            block = 1351; continue;
          case 1283:
            r21 = r5[4];
            r21 = r21.jsx;
            r12 = r12[12];
            r12 = Reflect.apply(r20, r2, [r12]);
            r20 = r12.GestureDetector;
            r12 = {gesture: null, children: null};
            r12.gesture = r19;
            r12.children = r18;
            r12 = Reflect.apply(r21, r2, [r20, r12]);
            r0 = 42;
            r6[r0] = r19;
            r0 = 43;
            r6[r0] = r18;
            r0 = 44;
            r6[r0] = r12;
            r9 = r12;
          case 1351:
            if (!r8) { block = 1358; continue; }
            r13 = "checkbox";
          case 1358:
            r12 = !r11;
            if (!r11) { block = 1367; continue; }
            r12 = r10;
          case 1367:
            r10 = r6[45];
            if (!(r10 === r17)) { block = 1389; continue; }
            r10 = r6[46];
            if (!(r10 === r8)) { block = 1389; continue; }
            r11 = r6[47];
            block = 1431; continue;
          case 1389:
            r10 = void 0;
            if (!r8) { block = 1407; continue; }
            r18 = {checked: null};
            r18.checked = r17;
            r10 = r18;
          case 1407:
            r0 = 45;
            r6[r0] = r17;
            r0 = 46;
            r6[r0] = r8;
            r0 = 47;
            r6[r0] = r10;
            r11 = r10;
          case 1431:
            r10 = void 0;
            if (r8) { block = 1439; continue; }
            r10 = r4;
          case 1439:
            r4 = r6[48];
            if (!(r4 === r16)) { block = 1504; continue; }
            r4 = r6[49];
            if (!(r4 === r15)) { block = 1504; continue; }
            r4 = r6[50];
            if (!(r4 === r14)) { block = 1504; continue; }
            r4 = r6[51];
            if (!(r4 === r13)) { block = 1504; continue; }
            r4 = r6[52];
            if (!(r4 === r12)) { block = 1504; continue; }
            r4 = r6[53];
            if (!(r4 === r11)) { block = 1504; continue; }
            r4 = r6[54];
            if (!(r4 === r10)) { block = 1504; continue; }
            r8 = r6[55];
            block = 1638; continue;
          case 1504:
            r4 = r5[4];
            r18 = r4.jsx;
            r4 = r5[3];
            r17 = r4.default;
            r4 = {style: null, accessibilityRole: null, feedbackDisabled: null, accessibilityState: null, accessibilityLabel: null, onPress: null, onLongPress: null, delayLongPress: 400, children: null};
            r19 = r5[5];
            r19 = r19.content;
            r4.style = r19;
            r4.accessibilityRole = r13;
            r4.feedbackDisabled = r12;
            r4.accessibilityState = r11;
            r4.accessibilityLabel = r15;
            r4.onPress = r14;
            r4.onLongPress = r10;
            r4.children = r16;
            r4 = Reflect.apply(r18, r2, [r17, r4]);
            r0 = 48;
            r6[r0] = r16;
            r0 = 49;
            r6[r0] = r15;
            r0 = 50;
            r6[r0] = r14;
            r0 = 51;
            r6[r0] = r13;
            r0 = 52;
            r6[r0] = r12;
            r0 = 53;
            r6[r0] = r11;
            r0 = 54;
            r6[r0] = r10;
            r0 = 55;
            r6[r0] = r4;
            r8 = r4;
          case 1638:
            r4 = r6[56];
            if (!(r4 === r9)) { block = 1668; continue; }
            r4 = r6[57];
            if (!(r4 === r8)) { block = 1668; continue; }
            r4 = r6[58];
            if (!(r4 === r7)) { block = 1668; continue; }
            r4 = r6[59];
            block = 1749; continue;
          case 1668:
            r10 = r5[4];
            r11 = r10.jsxs;
            r5 = r5[2];
            r10 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r7;
            r12 = [];
            r12[0] = r9;
            r12[1] = r8;
            r5.children = r12;
            r5 = Reflect.apply(r11, r2, [r10, r5]);
            r0 = 56;
            r6[r0] = r9;
            r0 = 57;
            r6[r0] = r8;
            r0 = 58;
            r6[r0] = r7;
            r0 = 59;
            r6[r0] = r5;
            r4 = r5;
          case 1749:
            return r4;
        }
      }
    }, env);
  }

  // F28674 · t1
  function make28674(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r3 = r2[0];
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = Reflect.apply(r3, r0, []);
      }
      return r2;
    }, env);
  }

  // F28675 · t2
  function make28675(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[5];
      if (!(r2)) {
        r2 = r1[4];
        if (!(r2)) {
          r2 = env.p;
          r3 = r2[0];
          r2 = r2[1];
          r2 = r2[10];
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
          r3 = r2.playHaptic;
          r2 = "tick";
          r2 = Reflect.apply(r3, r0, [r2]);
        }
        r1 = r1[2];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28676 · t3
  function make28676(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[5];
      if (!(r2)) {
        r2 = r1[3];
        if (!(r2)) {
          r2 = r1[4];
          if (r2) {
            r2 = env.p;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[10];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.playHaptic;
            r2 = "tick";
            r2 = Reflect.apply(r3, r0, [r2]);
          }
        }
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2723(void 0);
};
