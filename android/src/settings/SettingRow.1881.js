// Metro 1881 · SettingRow
module.exports = function(H) {
  // F1882
  function make1882(env) {
    return H.capture(function module1881(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SettingRow = make13241(scope);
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
      const value12 = {code: "(function SettingRowTsx1(){let[press]=this.__closure;return{transform:[{scale:1-0.02*press.value}]};})"};
      scope[6] = value12;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {settingRow: null, rowFill: null, rowIcon: null, rowCopy: null, rowTitle: null, rowSummary: null, rowFlag: null};
      const value14 = {minHeight: 64, flexDirection: "row", alignItems: "center", gap: 12};
      value13.settingRow = value14;
      const value15 = {flex: 1, flexDirection: "row", alignItems: "center", gap: 12};
      value13.rowFill = value15;
      const value16 = {width: 34, height: 34, borderRadius: 10, alignItems: "center", justifyContent: "center"};
      value13.rowIcon = value16;
      const value17 = {flex: 1, minWidth: 0};
      value13.rowCopy = value17;
      const value18 = {fontSize: 16, fontWeight: "600"};
      value13.rowTitle = value18;
      const value19 = {marginTop: 3, fontSize: 12};
      value13.rowSummary = value19;
      const value20 = {fontSize: 12, fontWeight: "600", marginRight: 2};
      value13.rowFlag = value20;
      const value21 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[7] = value21;
      return void 0;
    }, env);
  }

  // F13241 · SettingRow
  function make13241(env) {
    return H.capture(function SettingRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r18 = H.scope(env);
            r5 = arg1;
            r20 = r19[0];
            r17 = r19[1];
            r6 = r17[7];
            r2 = void 0;
            r6 = Reflect.apply(r20, r2, [r6]);
            r6 = r6.c;
            r0 = 41;
            r7 = Reflect.apply(r6, r2, [r0]);
            r15 = r5.icon;
            r11 = r5.title;
            r13 = r5.summary;
            r6 = r5.flag;
            r10 = r5.onPress;
            r14 = r5.children;
            r9 = r5.colors;
            r5 = r17[8];
            r5 = Reflect.apply(r20, r2, [r5]);
            r5 = r5.useReduceMotionPreference;
            r21 = Reflect.apply(r5, r2, []);
            r18[0] = r21;
            r16 = r19[3];
            r5 = r16.useSharedValue;
            r0 = 0;
            r22 = Reflect.apply(r5, r2, [r0]);
            r18[1] = r22;
            r8 = r16.useAnimatedStyle;
            r5 = r19[6];
            r12 = [];
            r12[0] = r5;
            r12[1] = r22;
            r5 = H.scope(null);
            r5[0] = r2;
            r25 = r12;
            r23 = H.begin(r25);
            r12 = r25;
            step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
            r12 = r23;
            r3 = r12 === r2;
            r12 = void 0;
            if (r3) { block = 180; continue; }
            r12 = r24;
          case 180:
            r24 = void 0;
            if (r3) { block = 210; continue; }
            step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
            r26 = r23;
            r4 = r26 === r2;
            r24 = void 0;
            r3 = r4;
            if (r4) { block = 210; continue; }
            r24 = r25;
            r3 = r4;
          case 210:
            r5[0] = r24;
            if (r3) { block = 220; continue; }
            H.close(r23, false);
          case 220:
            r5 = make32650(r5);
            r23 = [];
            r23[0] = r24;
            r5.__closure = r23;
            r1 = 13404646999353.0;
            r5.__workletHash = r1;
            r5.__initData = r12;
            r12 = Reflect.apply(r8, r2, [r5]);
            r5 = r7[0];
            if (!(r5 === r22)) { block = 288; continue; }
            r5 = r7[1];
            if (!(r5 === r21)) { block = 288; continue; }
            r8 = r7[2];
            block = 314; continue;
          case 288:
            r5 = make24274(r18);
            r7[r0] = r22;
            r0 = 1;
            r7[r0] = r21;
            r0 = 2;
            r7[r0] = r5;
            r8 = r5;
          case 314:
            r18[2] = r8;
            r21 = r7[3];
            r5 = r9.surface;
            if (!(r21 === r5)) { block = 337; continue; }
            r22 = r7[4];
            block = 396; continue;
          case 337:
            r5 = r19[7];
            r21 = r5.rowIcon;
            r5 = [];
            r5[0] = r21;
            r21 = {backgroundColor: null};
            r23 = r9.surface;
            r21.backgroundColor = r23;
            r5[1] = r21;
            r21 = r9.surface;
            r0 = 3;
            r7[r0] = r21;
            r0 = 4;
            r7[r0] = r5;
            r22 = r5;
          case 396:
            r5 = r7[5];
            if (!(r5 === r15)) { block = 423; continue; }
            r21 = r7[6];
            r5 = r9.primary;
            if (!(r21 === r5)) { block = 423; continue; }
            r21 = r7[7];
            block = 486; continue;
          case 423:
            r5 = r19[5];
            r23 = r5.jsx;
            r5 = {size: 17, color: null};
            r24 = r9.primary;
            r5.color = r24;
            r5 = Reflect.apply(r23, r2, [r15, r5]);
            r0 = 5;
            r7[r0] = r15;
            r15 = r9.primary;
            r0 = 6;
            r7[r0] = r15;
            r0 = 7;
            r7[r0] = r5;
            r21 = r5;
          case 486:
            r5 = r7[8];
            if (!(r5 === r22)) { block = 508; continue; }
            r5 = r7[9];
            if (!(r5 === r21)) { block = 508; continue; }
            r15 = r7[10];
            block = 570; continue;
          case 508:
            r5 = r19[5];
            r24 = r5.jsx;
            r5 = r19[2];
            r23 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r22;
            r5.children = r21;
            r5 = Reflect.apply(r24, r2, [r23, r5]);
            r0 = 8;
            r7[r0] = r22;
            r0 = 9;
            r7[r0] = r21;
            r0 = 10;
            r7[r0] = r5;
            r15 = r5;
          case 570:
            r21 = r7[11];
            r5 = r9.text;
            if (!(r21 === r5)) { block = 589; continue; }
            r22 = r7[12];
            block = 648; continue;
          case 589:
            r5 = r19[7];
            r21 = r5.rowTitle;
            r5 = [];
            r5[0] = r21;
            r21 = {color: null};
            r23 = r9.text;
            r21.color = r23;
            r5[1] = r21;
            r21 = r9.text;
            r0 = 11;
            r7[r0] = r21;
            r0 = 12;
            r7[r0] = r5;
            r22 = r5;
          case 648:
            r5 = r7[13];
            if (!(r5 === r22)) { block = 670; continue; }
            r5 = r7[14];
            if (!(r5 === r11)) { block = 670; continue; }
            r21 = r7[15];
            block = 740; continue;
          case 670:
            r5 = r19[5];
            r24 = r5.jsx;
            r5 = r19[4];
            r23 = r5.default;
            r5 = {style: null, numberOfLines: 1, accessibilityLabel: null, children: null};
            r5.style = r22;
            r5.accessibilityLabel = r11;
            r5.children = r11;
            r5 = Reflect.apply(r24, r2, [r23, r5]);
            r0 = 13;
            r7[r0] = r22;
            r0 = 14;
            r7[r0] = r11;
            r0 = 15;
            r7[r0] = r5;
            r21 = r5;
          case 740:
            r11 = r7[16];
            r5 = r9.textMuted;
            if (!(r11 === r5)) { block = 767; continue; }
            r5 = r7[17];
            if (!(r5 === r13)) { block = 767; continue; }
            r11 = r7[18];
            block = 880; continue;
          case 767:
            r5 = null;
            if (!r13) { block = 851; continue; }
            r22 = r19[5];
            r24 = r22.jsx;
            r22 = r19[4];
            r23 = r22.default;
            r22 = {style: null, numberOfLines: 1, children: null};
            r25 = r19[7];
            r26 = r25.rowSummary;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r9.textMuted;
            r26.color = r27;
            r25[1] = r26;
            r22.style = r25;
            r22.children = r13;
            r5 = Reflect.apply(r24, r2, [r23, r22]);
          case 851:
            r22 = r9.textMuted;
            r0 = 16;
            r7[r0] = r22;
            r0 = 17;
            r7[r0] = r13;
            r0 = 18;
            r7[r0] = r5;
            r11 = r5;
          case 880:
            r5 = r7[19];
            if (!(r5 === r21)) { block = 902; continue; }
            r5 = r7[20];
            if (!(r5 === r11)) { block = 902; continue; }
            r13 = r7[21];
            block = 986; continue;
          case 902:
            r5 = r19[5];
            r23 = r5.jsxs;
            r5 = r19[2];
            r22 = r5.View;
            r5 = {style: null, children: null};
            r24 = r19[7];
            r24 = r24.rowCopy;
            r5.style = r24;
            r24 = [];
            r24[0] = r21;
            r24[1] = r11;
            r5.children = r24;
            r5 = Reflect.apply(r23, r2, [r22, r5]);
            r0 = 19;
            r7[r0] = r21;
            r0 = 20;
            r7[r0] = r11;
            r0 = 21;
            r7[r0] = r5;
            r13 = r5;
          case 986:
            r5 = r7[22];
            if (!(r5 === r15)) { block = 1008; continue; }
            r5 = r7[23];
            if (!(r5 === r13)) { block = 1008; continue; }
            r11 = r7[24];
            block = 1074; continue;
          case 1008:
            r5 = r19[5];
            r22 = r5.jsxs;
            r21 = r5.Fragment;
            r5 = {children: null};
            r23 = [];
            r23[0] = r15;
            r23[1] = r13;
            r5.children = r23;
            r5 = Reflect.apply(r22, r2, [r21, r5]);
            r0 = 22;
            r7[r0] = r15;
            r0 = 23;
            r7[r0] = r13;
            r0 = 24;
            r7[r0] = r5;
            r11 = r5;
          case 1074:
            r13 = r7[25];
            r5 = r9.attention;
            if (!(r13 === r5)) { block = 1102; continue; }
            r5 = r7[26];
            if (!(r5 === r6)) { block = 1102; continue; }
            r13 = r7[27];
            block = 1217; continue;
          case 1102:
            r5 = null;
            if (!r6) { block = 1187; continue; }
            r15 = r19[5];
            r22 = r15.jsx;
            r15 = r19[4];
            r21 = r15.default;
            r15 = {style: null, numberOfLines: 1, children: null};
            r23 = r19[7];
            r24 = r23.rowFlag;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r9.attention;
            r24.color = r25;
            r23[1] = r24;
            r15.style = r23;
            r15.children = r6;
            r5 = Reflect.apply(r22, r2, [r21, r15]);
          case 1187:
            r15 = r9.attention;
            r0 = 25;
            r7[r0] = r15;
            r0 = 26;
            r7[r0] = r6;
            r0 = 27;
            r7[r0] = r5;
            r13 = r5;
          case 1217:
            r5 = r7[28];
            if (!(r5 === r14)) { block = 1252; continue; }
            r6 = r7[29];
            r5 = r9.textMuted;
            if (!(r6 === r5)) { block = 1252; continue; }
            r5 = r7[30];
            if (!(r5 === r10)) { block = 1252; continue; }
            r6 = r7[31];
            block = 1351; continue;
          case 1252:
            r5 = r14;
            if (r5) { block = 1315; continue; }
            r15 = null;
            if (!r10) { block = 1312; continue; }
            r21 = r19[5];
            r21 = r21.jsx;
            r17 = r17[10];
            r17 = Reflect.apply(r20, r2, [r17]);
            r20 = r17.IconChevronRightOutline14;
            r17 = {size: 17, color: null};
            r22 = r9.textMuted;
            r17.color = r22;
            r15 = Reflect.apply(r21, r2, [r20, r17]);
          case 1312:
            r5 = r15;
          case 1315:
            r0 = 28;
            r7[r0] = r14;
            r9 = r9.textMuted;
            r0 = 29;
            r7[r0] = r9;
            r0 = 30;
            r7[r0] = r10;
            r0 = 31;
            r7[r0] = r5;
            r6 = r5;
          case 1351:
            r5 = r7[32];
            if (!(r5 === r13)) { block = 1373; continue; }
            r5 = r7[33];
            if (!(r5 === r6)) { block = 1373; continue; }
            r9 = r7[34];
            block = 1439; continue;
          case 1373:
            r5 = r19[5];
            r15 = r5.jsxs;
            r14 = r5.Fragment;
            r5 = {children: null};
            r17 = [];
            r17[0] = r13;
            r17[1] = r6;
            r5.children = r17;
            r5 = Reflect.apply(r15, r2, [r14, r5]);
            r0 = 32;
            r7[r0] = r13;
            r0 = 33;
            r7[r0] = r6;
            r0 = 34;
            r7[r0] = r5;
            r9 = r5;
          case 1439:
            r5 = r7[35];
            if (!(r5 === r12)) { block = 1488; continue; }
            r5 = r7[36];
            if (!(r5 === r11)) { block = 1488; continue; }
            r5 = r7[37];
            if (!(r5 === r10)) { block = 1488; continue; }
            r5 = r7[38];
            if (!(r5 === r9)) { block = 1488; continue; }
            r5 = r7[39];
            if (!(r5 === r8)) { block = 1488; continue; }
            r5 = r7[40];
            block = 1764; continue;
          case 1488:
            r17 = r19[5];
            r15 = r17.jsx;
            r13 = r19[2];
            if (r10) { block = 1592; continue; }
            r14 = r13.View;
            r6 = {style: null, children: null};
            r23 = r19[7];
            r20 = r23.settingRow;
            r6.style = r20;
            r22 = r17.jsxs;
            r21 = r13.View;
            r20 = {style: null, children: null};
            r23 = r23.rowFill;
            r20.style = r23;
            r23 = [];
            r23[0] = r11;
            r23[1] = r9;
            r20.children = r23;
            r20 = Reflect.apply(r22, r2, [r21, r20]);
            r6.children = r20;
            r6 = Reflect.apply(r15, r2, [r14, r6]);
            block = 1719; continue;
          case 1592:
            r14 = r13.TouchableOpacity;
            r13 = {style: null, onPress: null, onPressIn: null, onPressOut: null, activeOpacity: 0.7, children: null};
            r19 = r19[7];
            r20 = r19.settingRow;
            r13.style = r20;
            r13.onPress = r10;
            r20 = make24275(r18);
            r13.onPressIn = r20;
            r18 = make24276(r18);
            r13.onPressOut = r18;
            r18 = r17.jsxs;
            r16 = r16.default;
            r17 = r16.View;
            r16 = {style: null, children: null};
            r20 = r19.rowFill;
            r19 = [];
            r19[0] = r20;
            r19[1] = r12;
            r16.style = r19;
            r19 = [];
            r19[0] = r11;
            r19[1] = r9;
            r16.children = r19;
            r16 = Reflect.apply(r18, r2, [r17, r16]);
            r13.children = r16;
            r6 = Reflect.apply(r15, r2, [r14, r13]);
          case 1719:
            r0 = 35;
            r7[r0] = r12;
            r0 = 36;
            r7[r0] = r11;
            r0 = 37;
            r7[r0] = r10;
            r0 = 38;
            r7[r0] = r9;
            r0 = 39;
            r7[r0] = r8;
            r0 = 40;
            r7[r0] = r6;
            r5 = r6;
          case 1764:
            return r5;
        }
      }
    }, env);
  }

  // F24274 · t1
  function make24274(env) {
    return H.capture(function t1(arg1) {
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
        r5 = r5[9];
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

  // F24275 · onPressIn
  function make24275(env) {
    return H.capture(function onPressIn() {
      const value = env[2];
      return value(true);
    }, env);
  }

  // F24276 · onPressOut
  function make24276(env) {
    return H.capture(function onPressOut() {
      const value = env[2];
      return value(false);
    }, env);
  }

  // F32650 · SettingRowTsx1
  function make32650(env) {
    return H.capture(function SettingRowTsx1() {
      const value = {transform: null};
      const value2 = {scale: null};
      const value3 = env[0];
      const get_value = value3.value;
      const get_02 = 0.02;
      const value4 = get_02 * get_value;
      const value5 = 1 - value4;
      value2.scale = value5;
      const value6 = [];
      value6[0] = value2;
      value.transform = value6;
      return value;
    }, env);
  }

  return make1882(void 0);
};
