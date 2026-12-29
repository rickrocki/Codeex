// Metro 1184 · StartupContent
module.exports = function(H) {
  // F1185
  function make1185(env) {
    return H.capture(function module1184(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make8973(scope);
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
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {container: null};
      const value11 = {flex: 1, alignItems: "center", justifyContent: "center"};
      value10.container = value11;
      const value12 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[6] = value12;
      return void 0;
    }, env);
  }

  // F8973 · StartupContent
  function make8973(env) {
    return H.capture(function StartupContent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r18 = H.scope(env);
            r10 = arg1;
            r19 = r7[0];
            r6 = r7[1];
            r8 = r6[6];
            r2 = void 0;
            r8 = Reflect.apply(r19, r2, [r8]);
            r8 = r8.c;
            r0 = 58;
            r8 = Reflect.apply(r8, r2, [r0]);
            r9 = r10.failed;
            r18[0] = r9;
            r24 = r10.onRetry;
            r25 = r10.onManageDevices;
            r22 = r10.onReset;
            r10 = r6[7];
            r10 = Reflect.apply(r19, r2, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r2, []);
            r11 = r10.colors;
            r10 = r6[8];
            r10 = Reflect.apply(r19, r2, [r10]);
            r10 = r10.useT;
            r21 = Reflect.apply(r10, r2, []);
            r18[1] = r21;
            r10 = r7[2];
            r12 = r10.useState;
            r5 = null;
            r13 = Reflect.apply(r12, r2, [r5]);
            r14 = r13;
            r12 = H.begin(r14);
            r13 = r14;
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r15 = r12;
            r3 = r15 === r2;
            r17 = void 0;
            if (r3) { block = 158; continue; }
            r17 = r13;
          case 158:
            r13 = void 0;
            if (r3) { block = 188; continue; }
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r15 = r12;
            r4 = r15 === r2;
            r13 = void 0;
            r3 = r4;
            if (r4) { block = 188; continue; }
            r13 = r14;
            r3 = r4;
          case 188:
            r18[2] = r13;
            if (r3) { block = 198; continue; }
            H.close(r12, false);
          case 198:
            r12 = r6[9];
            r12 = Reflect.apply(r19, r2, [r12]);
            r12 = r12.useUpdateCheck;
            r12 = Reflect.apply(r12, r2, []);
            r13 = r12.info;
            r18[3] = r13;
            r26 = r12.checking;
            r16 = r12.check;
            r18[4] = r16;
            r14 = r12.clear;
            r18[5] = r14;
            r12 = r10.useState;
            r3 = false;
            r12 = Reflect.apply(r12, r2, [r3]);
            r23 = r12;
            r15 = H.begin(r23);
            r12 = r23;
            step = H.next(r15); if (step) { r20 = step.value; } else { r15 = r20 = void 0; };
            r12 = r15;
            r3 = r12 === r2;
            r12 = void 0;
            if (r3) { block = 293; continue; }
            r12 = r20;
          case 293:
            r20 = void 0;
            if (r3) { block = 323; continue; }
            step = H.next(r15); if (step) { r23 = step.value; } else { r15 = r23 = void 0; };
            r27 = r15;
            r4 = r27 === r2;
            r20 = void 0;
            r3 = r4;
            if (r4) { block = 323; continue; }
            r20 = r23;
            r3 = r4;
          case 323:
            r18[6] = r20;
            if (r3) { block = 333; continue; }
            H.close(r15, false);
          case 333:
            r15 = r8[0];
            if (!(r15 === r9)) { block = 359; continue; }
            r15 = r8[1];
            if (!(r15 === r21)) { block = 359; continue; }
            r23 = r8[2];
            r20 = r8[3];
            block = 409; continue;
          case 359:
            r15 = make21676(r18);
            r27 = [];
            r27[0] = r9;
            r27[1] = r21;
            r0 = 0;
            r8[r0] = r9;
            r0 = 1;
            r8[r0] = r21;
            r0 = 2;
            r8[r0] = r15;
            r0 = 3;
            r8[r0] = r27;
            r20 = r27;
            r23 = r15;
          case 409:
            r15 = r10.useEffect;
            r15 = Reflect.apply(r15, r2, [r23, r20]);
            r15 = r8[4];
            if (!(r15 === r16)) { block = 446; continue; }
            r15 = r8[5];
            if (!(r15 === r9)) { block = 446; continue; }
            r20 = r8[6];
            r15 = r8[7];
            block = 497; continue;
          case 446:
            r23 = make21677(r18);
            r27 = [];
            r27[0] = r9;
            r27[1] = r16;
            r0 = 4;
            r8[r0] = r16;
            r0 = 5;
            r8[r0] = r9;
            r0 = 6;
            r8[r0] = r23;
            r0 = 7;
            r8[r0] = r27;
            r15 = r27;
            r20 = r23;
          case 497:
            r10 = r10.useEffect;
            r10 = Reflect.apply(r10, r2, [r20, r15]);
            if (r9) { block = 513; continue; }
            return r5;
          case 513:
            r10 = r8[8];
            r9 = r11.background;
            if (!(r10 === r9)) { block = 533; continue; }
            r9 = r8[9];
            block = 594; continue;
          case 533:
            r10 = r7[6];
            r15 = r10.container;
            r10 = [];
            r10[0] = r15;
            r15 = {backgroundColor: null};
            r20 = r11.background;
            r15.backgroundColor = r20;
            r10[1] = r15;
            r11 = r11.background;
            r0 = 8;
            r8[r0] = r11;
            r0 = 9;
            r8[r0] = r10;
            r9 = r10;
          case 594:
            r10 = r8[10];
            if (!(r10 === r21)) { block = 608; continue; }
            r15 = r8[11];
            block = 634; continue;
          case 608:
            r10 = "devices.load.failed";
            r10 = Reflect.apply(r21, r2, [r10]);
            r0 = 10;
            r8[r0] = r21;
            r0 = 11;
            r8[r0] = r10;
            r15 = r10;
          case 634:
            r10 = r8[12];
            if (!(r10 === r21)) { block = 648; continue; }
            r10 = r8[13];
            block = 674; continue;
          case 648:
            r11 = "devices.load.hint";
            r11 = Reflect.apply(r21, r2, [r11]);
            r0 = 12;
            r8[r0] = r21;
            r0 = 13;
            r8[r0] = r11;
            r10 = r11;
          case 674:
            r11 = r8[14];
            if (!(r11 === r21)) { block = 688; continue; }
            r23 = r8[15];
            block = 714; continue;
          case 688:
            r11 = "common.retry";
            r11 = Reflect.apply(r21, r2, [r11]);
            r0 = 14;
            r8[r0] = r21;
            r0 = 15;
            r8[r0] = r11;
            r23 = r11;
          case 714:
            r11 = r8[16];
            if (!(r11 === r24)) { block = 736; continue; }
            r11 = r8[17];
            if (!(r11 === r23)) { block = 736; continue; }
            r20 = r8[18];
            block = 774; continue;
          case 736:
            r11 = {label: null, onPress: null};
            r11.label = r23;
            r11.onPress = r24;
            r0 = 16;
            r8[r0] = r24;
            r0 = 17;
            r8[r0] = r23;
            r0 = 18;
            r8[r0] = r11;
            r20 = r11;
          case 774:
            r11 = r8[19];
            if (!(r11 === r22)) { block = 796; continue; }
            r11 = r8[20];
            if (!(r11 === r21)) { block = 796; continue; }
            r23 = r8[21];
            block = 867; continue;
          case 796:
            if (r22) { block = 805; continue; }
            r11 = [];
            block = 843; continue;
          case 805:
            r27 = {label: null, onPress: null, kind: "text"};
            r24 = "pair.reset.action";
            r24 = Reflect.apply(r21, r2, [r24]);
            r27.label = r24;
            r27.onPress = r22;
            r24 = [];
            r24[0] = r27;
            r11 = r24;
          case 843:
            r0 = 19;
            r8[r0] = r22;
            r0 = 20;
            r8[r0] = r21;
            r0 = 21;
            r8[r0] = r11;
            r23 = r11;
          case 867:
            r11 = r8[22];
            if (!(r11 === r21)) { block = 881; continue; }
            r24 = r8[23];
            block = 907; continue;
          case 881:
            r11 = "devices.title";
            r11 = Reflect.apply(r21, r2, [r11]);
            r0 = 22;
            r8[r0] = r21;
            r0 = 23;
            r8[r0] = r11;
            r24 = r11;
          case 907:
            r11 = r8[24];
            if (!(r11 === r25)) { block = 929; continue; }
            r11 = r8[25];
            if (!(r11 === r24)) { block = 929; continue; }
            r22 = r8[26];
            block = 971; continue;
          case 929:
            r11 = {label: null, onPress: null, kind: "secondary"};
            r11.label = r24;
            r11.onPress = r25;
            r0 = 24;
            r8[r0] = r25;
            r0 = 25;
            r8[r0] = r24;
            r0 = 26;
            r8[r0] = r11;
            r22 = r11;
          case 971:
            r11 = r8[27];
            if (!(r11 === r13)) { block = 993; continue; }
            r11 = r8[28];
            if (!(r11 === r21)) { block = 993; continue; }
            r25 = r8[29];
            block = 1040; continue;
          case 993:
            if (r13) { block = 1007; continue; }
            r11 = "update.check";
            r11 = Reflect.apply(r21, r2, [r11]);
            block = 1016; continue;
          case 1007:
            r24 = "update.nowShort";
            r11 = Reflect.apply(r21, r2, [r24]);
          case 1016:
            r0 = 27;
            r8[r0] = r13;
            r0 = 28;
            r8[r0] = r21;
            r0 = 29;
            r8[r0] = r11;
            r25 = r11;
          case 1040:
            r11 = r8[30];
            if (!(r11 === r16)) { block = 1062; continue; }
            r11 = r8[31];
            if (!(r11 === r13)) { block = 1062; continue; }
            r24 = r8[32];
            block = 1091; continue;
          case 1062:
            r11 = make21678(r18);
            r0 = 30;
            r8[r0] = r16;
            r0 = 31;
            r8[r0] = r13;
            r0 = 32;
            r8[r0] = r11;
            r24 = r11;
          case 1091:
            r11 = r8[33];
            if (!(r11 === r21)) { block = 1105; continue; }
            r16 = r8[34];
            block = 1131; continue;
          case 1105:
            r11 = "update.section.reading";
            r11 = Reflect.apply(r21, r2, [r11]);
            r0 = 33;
            r8[r0] = r21;
            r0 = 34;
            r8[r0] = r11;
            r16 = r11;
          case 1131:
            r11 = r8[35];
            if (!(r11 === r26)) { block = 1169; continue; }
            r11 = r8[36];
            if (!(r11 === r25)) { block = 1169; continue; }
            r11 = r8[37];
            if (!(r11 === r24)) { block = 1169; continue; }
            r11 = r8[38];
            if (!(r11 === r16)) { block = 1169; continue; }
            r21 = r8[39];
            block = 1233; continue;
          case 1169:
            r11 = {label: null, onPress: null, busy: null, busyLabel: null, kind: "secondary"};
            r11.label = r25;
            r11.onPress = r24;
            r11.busy = r26;
            r11.busyLabel = r16;
            r0 = 35;
            r8[r0] = r26;
            r0 = 36;
            r8[r0] = r25;
            r0 = 37;
            r8[r0] = r24;
            r0 = 38;
            r8[r0] = r16;
            r0 = 39;
            r8[r0] = r11;
            r21 = r11;
          case 1233:
            r11 = r8[40];
            if (!(r11 === r23)) { block = 1271; continue; }
            r11 = r8[41];
            if (!(r11 === r22)) { block = 1271; continue; }
            r11 = r8[42];
            if (!(r11 === r21)) { block = 1271; continue; }
            r11 = r8[43];
            if (!(r11 === r20)) { block = 1271; continue; }
            r16 = r8[44];
            block = 1347; continue;
          case 1271:
            r11 = [];
            r11[0] = r20;
            r1 = 1;
            r30 = r11;
            r29 = r23;
            r28 = r1;
            r0 = H.append(r30, r29, r28);
            H.own(r11, r0, r22, true);
            r0 = r0 + r1;
            H.own(r11, r0, r21, true);
            r0 = 40;
            r8[r0] = r23;
            r0 = 41;
            r8[r0] = r22;
            r0 = 42;
            r8[r0] = r21;
            r0 = 43;
            r8[r0] = r20;
            r0 = 44;
            r8[r0] = r11;
            r16 = r11;
          case 1347:
            r11 = r8[45];
            if (!(r11 === r17)) { block = 1385; continue; }
            r11 = r8[46];
            if (!(r11 === r16)) { block = 1385; continue; }
            r11 = r8[47];
            if (!(r11 === r15)) { block = 1385; continue; }
            r11 = r8[48];
            if (!(r11 === r10)) { block = 1385; continue; }
            r11 = r8[49];
            block = 1479; continue;
          case 1385:
            r20 = r7[5];
            r20 = r20.jsx;
            r6 = r6[11];
            r6 = Reflect.apply(r19, r2, [r6]);
            r19 = r6.FailureView;
            r6 = {size: "page", title: null, message: null, feedbackScene: null, actions: null};
            r6.title = r15;
            r6.message = r10;
            r6.feedbackScene = r17;
            r6.actions = r16;
            r6 = Reflect.apply(r20, r2, [r19, r6]);
            r0 = 45;
            r8[r0] = r17;
            r0 = 46;
            r8[r0] = r16;
            r0 = 47;
            r8[r0] = r15;
            r0 = 48;
            r8[r0] = r10;
            r0 = 49;
            r8[r0] = r6;
            r11 = r6;
          case 1479:
            r6 = r8[50];
            if (!(r6 === r14)) { block = 1509; continue; }
            r6 = r8[51];
            if (!(r6 === r13)) { block = 1509; continue; }
            r6 = r8[52];
            if (!(r6 === r12)) { block = 1509; continue; }
            r10 = r8[53];
            block = 1606; continue;
          case 1509:
            r6 = null;
            if (!r12) { block = 1575; continue; }
            r6 = null;
            if (!r13) { block = 1575; continue; }
            r15 = r7[5];
            r17 = r15.jsx;
            r15 = r7[4];
            r16 = r15.default;
            r15 = {info: null, onClose: null, onBackgroundClose: null};
            r15.info = r13;
            r19 = make21679(r18);
            r15.onClose = r19;
            r18 = make21680(r18);
            r15.onBackgroundClose = r18;
            r6 = Reflect.apply(r17, r2, [r16, r15]);
          case 1575:
            r0 = 50;
            r8[r0] = r14;
            r0 = 51;
            r8[r0] = r13;
            r0 = 52;
            r8[r0] = r12;
            r0 = 53;
            r8[r0] = r6;
            r10 = r6;
          case 1606:
            r6 = r8[54];
            if (!(r6 === r11)) { block = 1636; continue; }
            r6 = r8[55];
            if (!(r6 === r10)) { block = 1636; continue; }
            r6 = r8[56];
            if (!(r6 === r9)) { block = 1636; continue; }
            r6 = r8[57];
            block = 1717; continue;
          case 1636:
            r12 = r7[5];
            r13 = r12.jsxs;
            r7 = r7[3];
            r12 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r9;
            r14 = [];
            r14[0] = r11;
            r14[1] = r10;
            r7.children = r14;
            r7 = Reflect.apply(r13, r2, [r12, r7]);
            r0 = 54;
            r8[r0] = r11;
            r0 = 55;
            r8[r0] = r10;
            r0 = 56;
            r8[r0] = r9;
            r0 = 57;
            r8[r0] = r7;
            r6 = r7;
          case 1717:
            return r6;
        }
      }
    }, env);
  }

  // F21676 · t1
  function make21676(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[2];
      r0 = void 0;
      if (!(r4)) {
        r1 = null;
        r4 = Reflect.apply(r3, r0, [r1]);
      } else {
        r2 = make31252(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F21677 · t3
  function make21677(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      if (r2) {
        r2 = r1[4];
        r0 = void 0;
        r1 = {silent: true};
        r1 = Reflect.apply(r2, r0, [r0, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21678 · t14
  function make21678(env) {
    return H.capture(function t14() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[3];
      if (!(r3)) {
        r3 = r2[4];
        r0 = void 0;
        r5 = Reflect.apply(r3, r0, []);
        r4 = r5.then;
        r3 = make31253(r2);
        r3 = Reflect.apply(r4, r5, [r3]);
        return r0;
      }
      r2 = r2[6];
      r1 = true;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F21679 · onClose
  function make21679(env) {
    return H.capture(function onClose() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_dismissUpdate = value4.dismissUpdate;
      const value5 = value2[12];
      const value6 = value(value5);
      const get_updateDismissKey = value6.updateDismissKey;
      const value7 = env[3];
      const value8 = get_updateDismissKey(value7);
      get_dismissUpdate(value8);
      const value9 = env[5];
      value9();
      const value10 = env[6];
      value10(false);
      return void 0;
    }, env);
  }

  // F21680 · onBackgroundClose
  function make21680(env) {
    return H.capture(function onBackgroundClose() {
      const value = env[5];
      value();
      const value2 = env[6];
      value2(false);
      return void 0;
    }, env);
  }

  // F31252
  function make31252(env) {
    return H.capture(function fn31252(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg1;
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = env;
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[10];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r6 = r3.feedbackScene;
        r3 = globalThis;
        r4 = H.globalValue("Date");
        r3 = r4.now;
        r9 = Reflect.apply(r3, r4, []);
        r3 = r2[1];
        r2 = "devices.load.failed";
        r8 = Reflect.apply(r3, r0, [r2]);
        r10 = "startup.load";
        r7 = {stage: "startup"};
        r11 = void 0;
        r1 = Reflect.apply(r6, r11, [r10, r9, r8, r7]);
      }
      return r1;
    }, env);
  }

  // F31253
  function make31253(env) {
    return H.capture(function fn31253() {
      const value = env[6];
      return value(true);
    }, env);
  }

  return make1185(void 0);
};
