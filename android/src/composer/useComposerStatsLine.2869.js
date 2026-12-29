// Metro 2869 · useComposerStatsLine
module.exports = function(H) {
  // F2870
  function make2870(env) {
    return H.capture(function module2869(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ComposerStatsBar = make18595(scope);
      exports.composerStatsReservedHeight = make18593(scope);
      exports.useComposerStatsLine = make18594(scope);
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
      scope[7] = 16;
      scope[8] = 6;
      scope[9] = 11;
      scope[10] = 14;
      scope[11] = 12;
      scope[12] = 4;
      const get_36363636363636365 = 0.36363636363636365;
      scope[13] = get_36363636363636365;
      scope[14] = 1;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {row: null, content: null, contentVisible: null, contentHidden: null, pressable: null, measure: null, group: null, text: null};
      const value14 = {alignItems: "center", justifyContent: "flex-start", overflow: "hidden", paddingTop: 6};
      value13.row = value14;
      const value15 = {flexDirection: "row", alignItems: "center"};
      value13.content = value15;
      const value16 = {opacity: 1};
      value13.contentVisible = value16;
      const value17 = {opacity: 0};
      value13.contentHidden = value17;
      const value18 = {flexDirection: "row", alignItems: "center"};
      value13.pressable = value18;
      const value19 = {position: "absolute", left: 0, top: 0, flexDirection: "row", alignItems: "center", opacity: 0};
      value13.measure = value19;
      const value20 = {flexDirection: "row", alignItems: "center"};
      value13.group = value20;
      const value21 = {fontVariant: null};
      const value22 = ["tabular-nums"];
      value21.fontVariant = value22;
      value13.text = value21;
      const value23 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[15] = value23;
      return void 0;
    }, env);
  }

  // F18593 · composerStatsReservedHeight
  function make18593(env) {
    return H.capture(function composerStatsReservedHeight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = r4[0];
      r3 = r4[1];
      r3 = r3[7];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r5 = r3.scaleFontMetric;
      r2 = r4[7];
      r3 = arg1;
      r3 = Reflect.apply(r5, r1, [r2, r3]);
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = r2;
      }
      r2 = r4[8];
      r1 = r4[14];
      r0 = r3 * r1;
      r0 = r2 + r0;
      return r0;
    }, env);
  }

  // F18594 · useComposerStatsLine
  function make18594(env) {
    return H.capture(function useComposerStatsLine(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r6 = arg1;
            r7 = r2[0];
            r3 = r2[1];
            r2 = r3[8];
            r1 = void 0;
            r2 = Reflect.apply(r7, r1, [r2]);
            r2 = r2.c;
            r0 = 3;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = r3[9];
            r2 = Reflect.apply(r7, r1, [r2]);
            r2 = r2.useT;
            r5 = Reflect.apply(r2, r1, []);
            r2 = r4[0];
            if (!(r2 === r6)) { block = 78; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 78; continue; }
            r2 = r4[2];
            block = 132; continue;
          case 78:
            r3 = r3[10];
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.buildComposerStatsLine;
            r3 = Reflect.apply(r3, r1, [r6, r5]);
            r1 = null;
            if (!(r3 == r1)) { block = 109; continue; }
            r3 = "";
          case 109:
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 132:
            return r2;
        }
      }
    }, env);
  }

  // F18595 · ComposerStatsBar
  function make18595(env) {
    return H.capture(function ComposerStatsBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r23 = H.scope(env);
            r21 = r10[0];
            r16 = r10[1];
            r9 = r16[8];
            r4 = void 0;
            r9 = Reflect.apply(r21, r4, [r9]);
            r9 = r9.c;
            r0 = 55;
            r11 = Reflect.apply(r9, r4, [r0]);
            r9 = arg1;
            r19 = r9.stats;
            r23[0] = r19;
            r9 = r16[11];
            r9 = Reflect.apply(r21, r4, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r4, []);
            r28 = r9.colors;
            r23[1] = r28;
            r9 = r16[12];
            r9 = Reflect.apply(r21, r4, [r9]);
            r9 = r9.useTextScale;
            r9 = Reflect.apply(r9, r4, []);
            r12 = r16[9];
            r12 = Reflect.apply(r21, r4, [r12]);
            r12 = r12.useT;
            r24 = Reflect.apply(r12, r4, []);
            r23[2] = r24;
            r12 = r11[0];
            if (!(r12 === r19)) { block = 141; continue; }
            r12 = r11[1];
            if (!(r12 === r24)) { block = 141; continue; }
            r27 = r11[2];
            block = 185; continue;
          case 141:
            r12 = r16[10];
            r12 = Reflect.apply(r21, r4, [r12]);
            r12 = r12.buildComposerStatsGroups;
            r12 = Reflect.apply(r12, r4, [r19, r24]);
            r0 = 0;
            r11[r0] = r19;
            r0 = 1;
            r11[r0] = r24;
            r0 = 2;
            r11[r0] = r12;
            r27 = r12;
          case 185:
            r23[3] = r27;
            r6 = null;
            r5 = r19 == r6;
            r13 = void 0;
            if (r5) { block = 206; continue; }
            r13 = r19.contextPressure;
          case 206:
            r12 = r11[3];
            if (!(r12 === r13)) { block = 220; continue; }
            r26 = r11[4];
            block = 257; continue;
          case 220:
            r12 = r16[10];
            r12 = Reflect.apply(r21, r4, [r12]);
            r12 = r12.contextOccupancy;
            r12 = Reflect.apply(r12, r4, [r13]);
            r0 = 3;
            r11[r0] = r13;
            r0 = 4;
            r11[r0] = r12;
            r26 = r12;
          case 257:
            r23[4] = r26;
            r12 = r16[13];
            r12 = Reflect.apply(r21, r4, [r12]);
            r12 = r12.useSettledMeasured;
            r0 = 0;
            r14 = Reflect.apply(r12, r4, [r0]);
            r23[5] = r14;
            r12 = r16[13];
            r12 = Reflect.apply(r21, r4, [r12]);
            r12 = r12.useSettledMeasured;
            r12 = Reflect.apply(r12, r4, [r0]);
            r23[6] = r12;
            r13 = r10[2];
            r15 = r13.useState;
            r17 = Reflect.apply(r15, r4, [r6]);
            r20 = r17;
            r15 = H.begin(r20);
            r17 = r20;
            step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
            r18 = r15;
            r5 = r18 === r4;
            r18 = void 0;
            if (r5) { block = 353; continue; }
            r18 = r17;
          case 353:
            r17 = void 0;
            if (r5) { block = 383; continue; }
            step = H.next(r15); if (step) { r20 = step.value; } else { r15 = r20 = void 0; };
            r22 = r15;
            r7 = r22 === r4;
            r17 = void 0;
            r5 = r7;
            if (r7) { block = 383; continue; }
            r17 = r20;
            r5 = r7;
          case 383:
            r23[7] = r17;
            if (r5) { block = 393; continue; }
            H.close(r15, false);
          case 393:
            r15 = r16[14];
            r15 = Reflect.apply(r21, r4, [r15]);
            r15 = r15.useComposerMenuAnchor;
            r22 = Reflect.apply(r15, r4, [r17]);
            r23[8] = r22;
            r17 = r22.ref;
            r15 = r11[5];
            if (!(r15 === r22)) { block = 436; continue; }
            r25 = r11[6];
            block = 458; continue;
          case 436:
            r15 = make29390(r23);
            r1 = 5;
            r11[r1] = r22;
            r1 = 6;
            r11[r1] = r15;
            r25 = r15;
          case 458:
            r23[9] = r25;
            r20 = r11[7];
            r5 = r19 == r6;
            r15 = void 0;
            if (r5) { block = 481; continue; }
            r15 = r19.tokenUsage;
          case 481:
            if (!(r20 === r15)) { block = 491; continue; }
            r20 = r11[8];
            block = 528; continue;
          case 491:
            r5 = r19 == r6;
            r29 = void 0;
            if (r5) { block = 506; continue; }
            r29 = r19.tokenUsage;
          case 506:
            r15 = make29391(r23);
            r1 = 7;
            r11[r1] = r29;
            r1 = 8;
            r11[r1] = r15;
            r20 = r15;
          case 528:
            r5 = r19 == r6;
            r30 = void 0;
            if (r5) { block = 543; continue; }
            r30 = r19.tokenUsage;
          case 543:
            r15 = r11[9];
            if (!(r15 === r30)) { block = 557; continue; }
            r15 = r11[10];
            block = 582; continue;
          case 557:
            r29 = [];
            r29[0] = r30;
            r1 = 9;
            r11[r1] = r30;
            r1 = 10;
            r11[r1] = r29;
            r15 = r29;
          case 582:
            r13 = r13.useEffect;
            r13 = Reflect.apply(r13, r4, [r20, r15]);
            if (r19 === r4) { block = 1882; continue; }
            r13 = r12.value;
            r5 = r13 > r0;
            r2 = 0;
            if (!r5) { block = 627; continue; }
            r13 = r12.value;
            r5 = r10[13];
            r2 = r13 / r5;
          case 627:
            r13 = r14.value;
            r5 = r13 > r0;
            r1 = 1;
            r20 = r1;
            if (!r5) { block = 712; continue; }
            r13 = r14.value;
            r5 = r2 > r13;
            r20 = r1;
            if (!r5) { block = 712; continue; }
            r13 = globalThis;
            r15 = H.globalValue("Math");
            r13 = r15.max;
            r29 = r14.value;
            r1 = 0.995;
            r1 = r29 * r1;
            r3 = 0.1;
            r1 = r1 / r2;
            r20 = Reflect.apply(r13, r15, [r3, r1]);
          case 712:
            r13 = r12.value;
            r5 = r13 > r0;
            if (!r5) { block = 733; continue; }
            r13 = r14.value;
            r5 = r13 > r0;
          case 733:
            r13 = r11[11];
            if (!(r13 === r28)) { block = 813; continue; }
            r13 = r11[12];
            if (!(r13 === r27)) { block = 813; continue; }
            r13 = r11[13];
            if (!(r13 === r26)) { block = 813; continue; }
            r13 = r11[14];
            if (!(r13 === r25)) { block = 813; continue; }
            r13 = r11[15];
            if (!(r13 === r19)) { block = 813; continue; }
            r13 = r11[16];
            if (!(r13 === r24)) { block = 813; continue; }
            r15 = r11[17];
            r13 = r22.onLayout;
            if (!(r15 === r13)) { block = 813; continue; }
            r15 = r11[18];
            r13 = r22.ref;
            if (!(r15 === r13)) { block = 813; continue; }
            r13 = r11[19];
            block = 894; continue;
          case 813:
            r15 = make29392(r23);
            r0 = 11;
            r11[r0] = r28;
            r0 = 12;
            r11[r0] = r27;
            r0 = 13;
            r11[r0] = r26;
            r0 = 14;
            r11[r0] = r25;
            r0 = 15;
            r11[r0] = r19;
            r0 = 16;
            r11[r0] = r24;
            r24 = r22.onLayout;
            r0 = 17;
            r11[r0] = r24;
            r22 = r22.ref;
            r0 = 18;
            r11[r0] = r22;
            r0 = 19;
            r11[r0] = r15;
            r13 = r15;
          case 894:
            r15 = r11[20];
            if (!(r15 === r9)) { block = 908; continue; }
            r15 = r11[21];
            block = 973; continue;
          case 908:
            r16 = r16[7];
            r16 = Reflect.apply(r21, r4, [r16]);
            r16 = r16.scaleFontMetric;
            r7 = r10[7];
            r16 = Reflect.apply(r16, r4, [r7, r9]);
            if (!(r16 == r6)) { block = 940; continue; }
            r16 = r7;
          case 940:
            r7 = r10[8];
            r8 = r10[14];
            r0 = r16 * r8;
            r0 = r7 + r0;
            r1 = 20;
            r11[r1] = r9;
            r1 = 21;
            r11[r1] = r0;
            r15 = r0;
          case 973:
            r9 = r11[22];
            if (!(r9 === r15)) { block = 987; continue; }
            r16 = r11[23];
            block = 1035; continue;
          case 987:
            r9 = r10[15];
            r21 = r9.row;
            r9 = [];
            r9[0] = r21;
            r21 = {minHeight: null};
            r21.minHeight = r15;
            r9[1] = r21;
            r0 = 22;
            r11[r0] = r15;
            r0 = 23;
            r11[r0] = r9;
            r16 = r9;
          case 1035:
            r9 = r11[24];
            if (!(r9 === r14)) { block = 1049; continue; }
            r15 = r11[25];
            block = 1071; continue;
          case 1049:
            r9 = make29393(r23);
            r0 = 24;
            r11[r0] = r14;
            r0 = 25;
            r11[r0] = r9;
            r15 = r9;
          case 1071:
            r21 = r10[15];
            if (r5) { block = 1089; continue; }
            r24 = r21.contentHidden;
            r9 = r21;
            block = 1098; continue;
          case 1089:
            r24 = r21.contentVisible;
            r9 = r21;
          case 1098:
            r5 = r10[11];
            r1 = r5 * r20;
            r14 = r11[26];
            if (!(r14 === r1)) { block = 1120; continue; }
            r21 = r11[27];
            block = 1147; continue;
          case 1120:
            r14 = {gap: null};
            r14.gap = r1;
            r0 = 26;
            r11[r0] = r1;
            r0 = 27;
            r11[r0] = r14;
            r21 = r14;
          case 1147:
            r14 = r11[28];
            if (!(r14 === r24)) { block = 1169; continue; }
            r14 = r11[29];
            if (!(r14 === r21)) { block = 1169; continue; }
            r22 = r11[30];
            block = 1214; continue;
          case 1169:
            r25 = r9.content;
            r14 = [];
            r14[0] = r25;
            r14[1] = r24;
            r14[2] = r21;
            r0 = 28;
            r11[r0] = r24;
            r0 = 29;
            r11[r0] = r21;
            r0 = 30;
            r11[r0] = r14;
            r22 = r14;
          case 1214:
            r14 = r11[31];
            if (!(r14 === r13)) { block = 1236; continue; }
            r14 = r11[32];
            if (!(r14 === r20)) { block = 1236; continue; }
            r21 = r11[33];
            block = 1268; continue;
          case 1236:
            r5 = true;
            r14 = Reflect.apply(r13, r4, [r20, r5]);
            r0 = 31;
            r11[r0] = r13;
            r0 = 32;
            r11[r0] = r20;
            r0 = 33;
            r11[r0] = r14;
            r21 = r14;
          case 1268:
            r14 = r11[34];
            if (!(r14 === r22)) { block = 1290; continue; }
            r14 = r11[35];
            if (!(r14 === r21)) { block = 1290; continue; }
            r14 = r11[36];
            block = 1352; continue;
          case 1290:
            r20 = r10[6];
            r25 = r20.jsx;
            r20 = r10[3];
            r24 = r20.View;
            r20 = {style: null, pointerEvents: "box-none", children: null};
            r20.style = r22;
            r20.children = r21;
            r20 = Reflect.apply(r25, r4, [r24, r20]);
            r0 = 34;
            r11[r0] = r22;
            r0 = 35;
            r11[r0] = r21;
            r0 = 36;
            r11[r0] = r20;
            r14 = r20;
          case 1352:
            r21 = r11[37];
            r20 = globalThis;
            r24 = H.globalValue("Symbol");
            r22 = r24.for;
            r20 = "react.memo_cache_sentinel";
            r20 = Reflect.apply(r22, r24, [r20]);
            if (r21 === r20) { block = 1388; continue; }
            r24 = r11[37];
            block = 1426; continue;
          case 1388:
            r20 = r9.measure;
            r9 = [];
            r9[0] = r20;
            r20 = {gap: 4.363636363636363};
            r9[1] = r20;
            r0 = 37;
            r11[r0] = r9;
            r24 = r9;
          case 1426:
            r9 = r11[38];
            if (!(r9 === r12)) { block = 1440; continue; }
            r20 = r11[39];
            block = 1462; continue;
          case 1440:
            r9 = make29394(r23);
            r0 = 38;
            r11[r0] = r12;
            r0 = 39;
            r11[r0] = r9;
            r20 = r9;
          case 1462:
            r9 = r11[40];
            if (!(r9 === r13)) { block = 1476; continue; }
            r12 = r11[41];
            block = 1502; continue;
          case 1476:
            r5 = r10[13];
            r9 = Reflect.apply(r13, r4, [r5]);
            r0 = 40;
            r11[r0] = r13;
            r0 = 41;
            r11[r0] = r9;
            r12 = r9;
          case 1502:
            r9 = r11[42];
            if (!(r9 === r20)) { block = 1524; continue; }
            r9 = r11[43];
            if (!(r9 === r12)) { block = 1524; continue; }
            r13 = r11[44];
            block = 1594; continue;
          case 1524:
            r9 = r10[6];
            r22 = r9.jsx;
            r9 = r10[3];
            r21 = r9.View;
            r9 = {style: null, onLayout: null, pointerEvents: "none", accessible: false, importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: null};
            r9.style = r24;
            r9.onLayout = r20;
            r9.children = r12;
            r9 = Reflect.apply(r22, r4, [r21, r9]);
            r0 = 42;
            r11[r0] = r20;
            r0 = 43;
            r11[r0] = r12;
            r0 = 44;
            r11[r0] = r9;
            r13 = r9;
          case 1594:
            r9 = r11[45];
            if (!(r9 === r19)) { block = 1624; continue; }
            r9 = r11[46];
            if (!(r9 === r18)) { block = 1624; continue; }
            r9 = r11[47];
            if (!(r9 === r17)) { block = 1624; continue; }
            r12 = r11[48];
            block = 1731; continue;
          case 1624:
            r9 = null;
            if (!r18) { block = 1700; continue; }
            r5 = r19 == r6;
            r20 = void 0;
            if (r5) { block = 1644; continue; }
            r20 = r19.tokenUsage;
          case 1644:
            r9 = null;
            if (!r20) { block = 1700; continue; }
            r20 = r10[6];
            r22 = r20.jsx;
            r20 = r10[4];
            r21 = r20.default;
            r20 = {visible: true, anchor: null, stats: null, onClose: null};
            r20.anchor = r17;
            r20.stats = r19;
            r23 = make29395(r23);
            r20.onClose = r23;
            r9 = Reflect.apply(r22, r4, [r21, r20]);
          case 1700:
            r0 = 45;
            r11[r0] = r19;
            r0 = 46;
            r11[r0] = r18;
            r0 = 47;
            r11[r0] = r17;
            r0 = 48;
            r11[r0] = r9;
            r12 = r9;
          case 1731:
            r9 = r11[49];
            if (!(r9 === r16)) { block = 1777; continue; }
            r9 = r11[50];
            if (!(r9 === r15)) { block = 1777; continue; }
            r9 = r11[51];
            if (!(r9 === r14)) { block = 1777; continue; }
            r9 = r11[52];
            if (!(r9 === r13)) { block = 1777; continue; }
            r9 = r11[53];
            if (!(r9 === r12)) { block = 1777; continue; }
            r9 = r11[54];
            block = 1880; continue;
          case 1777:
            r17 = r10[6];
            r18 = r17.jsxs;
            r10 = r10[3];
            r17 = r10.View;
            r10 = {style: null, onLayout: null, pointerEvents: "box-none", children: null};
            r10.style = r16;
            r10.onLayout = r15;
            r19 = [];
            r19[0] = r14;
            r19[1] = r13;
            r19[2] = r12;
            r10.children = r19;
            r10 = Reflect.apply(r18, r4, [r17, r10]);
            r0 = 49;
            r11[r0] = r16;
            r0 = 50;
            r11[r0] = r15;
            r0 = 51;
            r11[r0] = r14;
            r0 = 52;
            r11[r0] = r13;
            r0 = 53;
            r11[r0] = r12;
            r0 = 54;
            r11[r0] = r10;
            r9 = r10;
          case 1880:
            return r9;
          case 1882:
            return r6;
        }
      }
    }, env);
  }

  // F29390 · t4
  function make29390(env) {
    return H.capture(function t4() {
      const value = env[8];
      const get_onPress = value.onPress;
      Reflect.apply(get_onPress, value, []);
      return void 0;
    }, env);
  }

  // F29391 · t5
  function make29391(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = r3[0];
      r0 = null;
      r2 = r5 == r0;
      r1 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5.tokenUsage;
      }
      if (!(r4)) {
        r3 = r3[7];
        r3 = Reflect.apply(r3, r1, [r0]);
      }
      return r1;
    }, env);
  }

  // F29392 · t8
  function make29392(env) {
    return H.capture(function t8(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r3 = H.scope(env);
      r18 = arg1;
      r3[0] = r18;
      r5 = arg2;
      r1 = void 0;
      r4 = false;
      if (!(r5 === r1)) {
        r4 = r5;
      }
      r16 = env;
      r3[1] = r4;
      r19 = env.p;
      r11 = r19[6];
      r5 = r11.jsxs;
      r4 = r11.Fragment;
      r7 = r16[3];
      r6 = r7.map;
      r3 = make35258(r3);
      r3 = Reflect.apply(r6, r7, [r3]);
      r6 = [];
      r6[0] = r3;
      r14 = r16[4];
      r7 = null;
      if (r14) {
        r9 = r11.jsxs;
        r3 = r19[3];
        r8 = r3.View;
        r3 = {style: null, accessible: true, accessibilityLabel: null, children: null};
        r15 = r19[15];
        r12 = r15.group;
        r10 = [];
        r10[0] = r12;
        r12 = {gap: null};
        r2 = r19[12];
        r0 = r2 * r18;
        r12.gap = r0;
        r10[1] = r12;
        r3.style = r10;
        r20 = r16[2];
        r17 = {percent: null, used: null, window: null};
        r10 = r14.percent;
        r17.percent = r10;
        r12 = r19[0];
        r10 = r19[1];
        r13 = r10[16];
        r13 = Reflect.apply(r12, r1, [r13]);
        r21 = r13.formatTokens;
        r13 = r14.usedTokens;
        r13 = Reflect.apply(r21, r1, [r13]);
        r17.used = r13;
        r13 = r10[16];
        r13 = Reflect.apply(r12, r1, [r13]);
        r21 = r13.formatTokens;
        r13 = r14.contextWindow;
        r13 = Reflect.apply(r21, r1, [r13]);
        r17.window = r13;
        r13 = "chat.stats.context";
        r13 = Reflect.apply(r20, r1, [r13, r17]);
        r3.accessibilityLabel = r13;
        r13 = r11.jsx;
        r10 = r10[18];
        r10 = Reflect.apply(r12, r1, [r10]);
        r12 = r10.EdgeRailRing;
        r10 = {progress: null, color: null, size: null, strokeWidth: null};
        r17 = r14.percent;
        r0 = 100;
        r0 = r17 / r0;
        r10.progress = r0;
        r17 = r16[1];
        r16 = r17.textSecondary;
        r10.color = r16;
        r2 = r19[10];
        r0 = r2 * r18;
        r10.size = r0;
        r0 = 2;
        r0 = r0 * r18;
        r10.strokeWidth = r0;
        r12 = Reflect.apply(r13, r1, [r12, r10]);
        r10 = [];
        r10[0] = r12;
        r13 = r11.jsxs;
        r11 = r19[5];
        r12 = r11.default;
        r11 = {style: null, children: null};
        r16 = r15.text;
        r15 = [];
        r15[0] = r16;
        r16 = {fontSize: null, lineHeight: null, color: null};
        r2 = r19[9];
        r0 = r2 * r18;
        r16.fontSize = r0;
        r2 = r19[7];
        r0 = r2 * r18;
        r16.lineHeight = r0;
        r17 = r17.textMuted;
        r16.color = r17;
        r15[1] = r16;
        r11.style = r15;
        r15 = r14.percent;
        r14 = [];
        r14[0] = r15;
        r15 = "%";
        r14[1] = r15;
        r11.children = r14;
        r11 = Reflect.apply(r13, r1, [r12, r11]);
        r10[1] = r11;
        r3.children = r10;
        r7 = Reflect.apply(r9, r1, [r8, r3]);
      }
      r3 = {children: null};
      r6[1] = r7;
      r3.children = r6;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F29393 · t11
  function make29393(env) {
    return H.capture(function t11(arg1) {
      const value = env[5];
      const get_report = value.report;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      return Reflect.apply(get_report, value, [get_width]);
    }, env);
  }

  // F29394 · t19
  function make29394(env) {
    return H.capture(function t19(arg1) {
      const value = env[6];
      const get_report = value.report;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      return Reflect.apply(get_report, value, [get_width]);
    }, env);
  }

  // F29395 · onClose
  function make29395(env) {
    return H.capture(function onClose() {
      const value = env[7];
      return value(null);
    }, env);
  }

  // F35258
  function make35258(env) {
    return H.capture(function fn35258(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = env.p.p;
            r8 = r4[6];
            r10 = r8.jsxs;
            r9 = r8.Fragment;
            r14 = r8.jsx;
            r17 = r4[0];
            r16 = r4[1];
            r5 = r16[15];
            r1 = void 0;
            r5 = Reflect.apply(r17, r1, [r5]);
            r12 = r5.GenuiIconGlyph;
            r6 = r3.key;
            r7 = "Storage";
            r5 = "perf";
            if (!(r6 === r5)) { block = 71; continue; }
            r7 = "Speed";
          case 71:
            r5 = env;
            r6 = {children: null};
            r11 = {name: null, size: null, color: null};
            r11.name = r7;
            r2 = r4[10];
            r7 = r5[0];
            r0 = r2 * r7;
            r11.size = r0;
            r13 = env.p;
            r21 = r13[1];
            r15 = r21.textMuted;
            r11.color = r15;
            r11 = Reflect.apply(r14, r1, [r12, r11]);
            r12 = [];
            r12[0] = r11;
            r18 = r8.jsx;
            r11 = r4[5];
            r15 = r11.default;
            r14 = {style: null, numberOfLines: 1, children: null};
            r11 = r4[15];
            r20 = r11.text;
            r19 = [];
            r19[0] = r20;
            r20 = {fontSize: null, lineHeight: null, color: null};
            r2 = r4[9];
            r0 = r2 * r7;
            r20.fontSize = r0;
            r2 = r4[7];
            r0 = r2 * r7;
            r20.lineHeight = r0;
            r21 = r21.textMuted;
            r20.color = r21;
            r19[1] = r20;
            r14.style = r19;
            r19 = r3.text;
            r14.children = r19;
            r14 = Reflect.apply(r18, r1, [r15, r14]);
            r12[1] = r14;
            r6.children = r12;
            r10 = Reflect.apply(r10, r1, [r9, r6]);
            r6 = r11.group;
            r9 = [];
            r9[0] = r6;
            r6 = {gap: null};
            r2 = r4[12];
            r0 = r2 * r7;
            r6.gap = r0;
            r9[1] = r6;
            r5 = r5[1];
            if (!r5) { block = 341; continue; }
            r6 = r3.key;
            r5 = "usage";
            if (!(r6 === r5)) { block = 341; continue; }
            r12 = r13[0];
            r2 = null;
            r2 = r12 == r2;
            r5 = void 0;
            if (r2) { block = 338; continue; }
            r5 = r12.tokenUsage;
          case 338:
            if (r5) { block = 383; continue; }
          case 341:
            r14 = r8.jsx;
            r5 = r4[3];
            r7 = r5.View;
            r6 = {style: null, children: null};
            r6.style = r9;
            r6.children = r10;
            r5 = r3.key;
            r5 = Reflect.apply(r14, r1, [r7, r6, r5]);
            return r5;
          case 383:
            r6 = r8.jsx;
            r7 = r4[3];
            r5 = r7.View;
            r4 = {ref: null, onLayout: null, collapsable: false, style: null, children: null};
            r14 = r13[8];
            r15 = r14.ref;
            r4.ref = r15;
            r14 = r14.onLayout;
            r4.onLayout = r14;
            r4.style = r9;
            r9 = r8.jsx;
            r8 = r7.Pressable;
            r7 = {onPress: null, hitSlop: 4, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r14 = r13[9];
            r7.onPress = r14;
            r14 = r13[2];
            r13 = {tokens: null};
            r15 = r16[16];
            r15 = Reflect.apply(r17, r1, [r15]);
            r15 = r15.formatTokens;
            r16 = r16[17];
            r16 = Reflect.apply(r17, r1, [r16]);
            r17 = r16.billedInputTokens;
            r16 = r12.tokenUsage;
            r16 = Reflect.apply(r17, r1, [r16]);
            r12 = r12.tokenUsage;
            r12 = r12.outputTokens;
            r12 = r16 + r12;
            r12 = Reflect.apply(r15, r1, [r12]);
            r13.tokens = r12;
            r12 = "chat.stats.usageTokens";
            r12 = Reflect.apply(r14, r1, [r12, r13]);
            r7.accessibilityLabel = r12;
            r11 = r11.pressable;
            r7.style = r11;
            r7.children = r10;
            r7 = Reflect.apply(r9, r1, [r8, r7]);
            r4.children = r7;
            r3 = r3.key;
            r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
            return r3;
        }
      }
    }, env);
  }

  return make2870(void 0);
};
