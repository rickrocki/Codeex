// Metro 1520 · PhoneMigrationCard
module.exports = function(H) {
  // F1521
  function make1521(env) {
    return H.capture(function module1520(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make10959(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make10958(scope);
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
      const value9 = {section: null, sectionTitle: null, card: null, divider: null, row: null, rowBody: null, rowLabel: null, rowHint: null, rowGo: null};
      const value10 = {marginBottom: 22};
      value9.section = value10;
      const value11 = {fontSize: 16, fontWeight: "700", marginBottom: 12};
      value9.sectionTitle = value11;
      const value12 = {borderRadius: 16, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 16};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value12.borderWidth = get_hairlineWidth;
      value9.card = value12;
      const value13 = {height: null};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value13.height = get_hairlineWidth2;
      value9.divider = value13;
      const value14 = {minHeight: 48, flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10};
      value9.row = value14;
      const value15 = {flex: 1, minWidth: 0};
      value9.rowBody = value15;
      const value16 = {fontSize: 15, fontWeight: "600"};
      value9.rowLabel = value16;
      const value17 = {fontSize: 12, lineHeight: 17, marginTop: 2};
      value9.rowHint = value17;
      const value18 = {fontSize: 20, lineHeight: 22};
      value9.rowGo = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value9]);
      scope[6] = value19;
      return void 0;
    }, env);
  }

  // F10958 · PhoneMigrationCard
  function make10958(env) {
    return H.capture(function PhoneMigrationCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r6 = arg1;
            r4 = r10[0];
            r3 = r10[1];
            r5 = r3[5];
            r1 = void 0;
            r5 = Reflect.apply(r4, r1, [r5]);
            r5 = r5.c;
            r0 = 35;
            r5 = Reflect.apply(r5, r1, [r0]);
            r11 = r6.deviceCount;
            r7 = r6.onExport;
            r13 = r6.onImport;
            r6 = r3[6];
            r6 = Reflect.apply(r4, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r12 = r6.colors;
            r3 = r3[7];
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.useT;
            r9 = Reflect.apply(r3, r1, []);
            r4 = r5[0];
            r3 = r12.text;
            if (!(r4 === r3)) { block = 116; continue; }
            r8 = r5[1];
            block = 174; continue;
          case 116:
            r3 = r10[6];
            r4 = r3.sectionTitle;
            r3 = [];
            r3[0] = r4;
            r4 = {color: null};
            r6 = r12.text;
            r4.color = r6;
            r3[1] = r4;
            r4 = r12.text;
            r0 = 0;
            r5[r0] = r4;
            r0 = 1;
            r5[r0] = r3;
            r8 = r3;
          case 174:
            r0 = 0;
            r2 = r11 === r0;
            r6 = "devices.sync.cardTitle";
            if (!r2) { block = 191; continue; }
            r6 = "devices.sync.cardTitleNew";
          case 191:
            r3 = r5[2];
            if (!(r3 === r9)) { block = 213; continue; }
            r3 = r5[3];
            if (!(r3 === r6)) { block = 213; continue; }
            r4 = r5[4];
            block = 242; continue;
          case 213:
            r3 = Reflect.apply(r9, r1, [r6]);
            r0 = 2;
            r5[r0] = r9;
            r0 = 3;
            r5[r0] = r6;
            r0 = 4;
            r5[r0] = r3;
            r4 = r3;
          case 242:
            r3 = r5[5];
            if (!(r3 === r8)) { block = 264; continue; }
            r3 = r5[6];
            if (!(r3 === r4)) { block = 264; continue; }
            r6 = r5[7];
            block = 326; continue;
          case 264:
            r3 = r10[4];
            r15 = r3.jsx;
            r3 = r10[3];
            r14 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r8;
            r3.children = r4;
            r3 = Reflect.apply(r15, r1, [r14, r3]);
            r0 = 5;
            r5[r0] = r8;
            r0 = 6;
            r5[r0] = r4;
            r0 = 7;
            r5[r0] = r3;
            r6 = r3;
          case 326:
            r4 = r5[8];
            r3 = r12.border;
            if (!(r4 === r3)) { block = 358; continue; }
            r4 = r5[9];
            r3 = r12.cardBg;
            if (!(r4 === r3)) { block = 358; continue; }
            r8 = r5[10];
            block = 437; continue;
          case 358:
            r3 = r10[6];
            r4 = r3.card;
            r3 = [];
            r3[0] = r4;
            r4 = {backgroundColor: null, borderColor: null};
            r14 = r12.cardBg;
            r4.backgroundColor = r14;
            r14 = r12.border;
            r4.borderColor = r14;
            r3[1] = r4;
            r4 = r12.border;
            r0 = 8;
            r5[r0] = r4;
            r4 = r12.cardBg;
            r0 = 9;
            r5[r0] = r4;
            r0 = 10;
            r5[r0] = r3;
            r8 = r3;
          case 437:
            r4 = r5[11];
            r3 = r12.border;
            if (!(r4 === r3)) { block = 491; continue; }
            r3 = r5[12];
            if (!(r3 === r11)) { block = 491; continue; }
            r3 = r5[13];
            if (!(r3 === r2)) { block = 491; continue; }
            r3 = r5[14];
            if (!(r3 === r7)) { block = 491; continue; }
            r3 = r5[15];
            if (!(r3 === r9)) { block = 491; continue; }
            r4 = r5[16];
            block = 746; continue;
          case 491:
            r3 = null;
            if (r2) { block = 696; continue; }
            r18 = r10[4];
            r16 = r18.jsxs;
            r15 = r18.Fragment;
            r14 = {children: null};
            r20 = r18.jsx;
            r19 = r10[5];
            r17 = {label: null, hint: null, a11y: null, onPress: null};
            r21 = "devices.sync.exportTo";
            r22 = Reflect.apply(r9, r1, [r21]);
            r17.label = r22;
            r23 = {count: null};
            r22 = globalThis;
            r22 = H.globalValue("String");
            r22 = Reflect.apply(r22, r1, [r11]);
            r23.count = r22;
            r22 = "devices.sync.exportToHint";
            r22 = Reflect.apply(r9, r1, [r22, r23]);
            r17.hint = r22;
            r21 = Reflect.apply(r9, r1, [r21]);
            r17.a11y = r21;
            r17.onPress = r7;
            r19 = Reflect.apply(r20, r1, [r19, r17]);
            r17 = [];
            r17[0] = r19;
            r20 = r18.jsx;
            r18 = r10[2];
            r19 = r18.View;
            r18 = {style: null};
            r21 = r10[6];
            r22 = r21.divider;
            r21 = [];
            r21[0] = r22;
            r22 = {backgroundColor: null};
            r23 = r12.border;
            r22.backgroundColor = r23;
            r21[1] = r22;
            r18.style = r21;
            r18 = Reflect.apply(r20, r1, [r19, r18]);
            r17[1] = r18;
            r14.children = r17;
            r3 = Reflect.apply(r16, r1, [r15, r14]);
          case 696:
            r12 = r12.border;
            r0 = 11;
            r5[r0] = r12;
            r0 = 12;
            r5[r0] = r11;
            r0 = 13;
            r5[r0] = r2;
            r0 = 14;
            r5[r0] = r7;
            r0 = 15;
            r5[r0] = r9;
            r0 = 16;
            r5[r0] = r3;
            r4 = r3;
          case 746:
            r3 = r5[17];
            if (!(r3 === r9)) { block = 760; continue; }
            r12 = r5[18];
            block = 786; continue;
          case 760:
            r3 = "devices.sync.importFrom";
            r3 = Reflect.apply(r9, r1, [r3]);
            r0 = 17;
            r5[r0] = r9;
            r0 = 18;
            r5[r0] = r3;
            r12 = r3;
          case 786:
            r3 = r5[19];
            if (!(r3 === r9)) { block = 800; continue; }
            r11 = r5[20];
            block = 826; continue;
          case 800:
            r3 = "devices.sync.importFromHint";
            r3 = Reflect.apply(r9, r1, [r3]);
            r0 = 19;
            r5[r0] = r9;
            r0 = 20;
            r5[r0] = r3;
            r11 = r3;
          case 826:
            r3 = r5[21];
            if (!(r3 === r9)) { block = 840; continue; }
            r7 = r5[22];
            block = 866; continue;
          case 840:
            r3 = "devices.sync.importFrom";
            r3 = Reflect.apply(r9, r1, [r3]);
            r0 = 21;
            r5[r0] = r9;
            r0 = 22;
            r5[r0] = r3;
            r7 = r3;
          case 866:
            r3 = r5[23];
            if (!(r3 === r13)) { block = 904; continue; }
            r3 = r5[24];
            if (!(r3 === r12)) { block = 904; continue; }
            r3 = r5[25];
            if (!(r3 === r11)) { block = 904; continue; }
            r3 = r5[26];
            if (!(r3 === r7)) { block = 904; continue; }
            r9 = r5[27];
            block = 987; continue;
          case 904:
            r3 = r10[4];
            r15 = r3.jsx;
            r14 = r10[5];
            r3 = {label: null, hint: null, a11y: null, onPress: null};
            r3.label = r12;
            r3.hint = r11;
            r3.a11y = r7;
            r3.onPress = r13;
            r3 = Reflect.apply(r15, r1, [r14, r3]);
            r0 = 23;
            r5[r0] = r13;
            r0 = 24;
            r5[r0] = r12;
            r0 = 25;
            r5[r0] = r11;
            r0 = 26;
            r5[r0] = r7;
            r0 = 27;
            r5[r0] = r3;
            r9 = r3;
          case 987:
            r3 = r5[28];
            if (!(r3 === r9)) { block = 1017; continue; }
            r3 = r5[29];
            if (!(r3 === r8)) { block = 1017; continue; }
            r3 = r5[30];
            if (!(r3 === r4)) { block = 1017; continue; }
            r7 = r5[31];
            block = 1098; continue;
          case 1017:
            r3 = r10[4];
            r12 = r3.jsxs;
            r3 = r10[2];
            r11 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r8;
            r13 = [];
            r13[0] = r4;
            r13[1] = r9;
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 28;
            r5[r0] = r9;
            r0 = 29;
            r5[r0] = r8;
            r0 = 30;
            r5[r0] = r4;
            r0 = 31;
            r5[r0] = r3;
            r7 = r3;
          case 1098:
            r3 = r5[32];
            if (!(r3 === r7)) { block = 1120; continue; }
            r3 = r5[33];
            if (!(r3 === r6)) { block = 1120; continue; }
            r3 = r5[34];
            block = 1204; continue;
          case 1120:
            r4 = r10[4];
            r9 = r4.jsxs;
            r4 = r10[2];
            r8 = r4.View;
            r4 = {style: null, children: null};
            r10 = r10[6];
            r10 = r10.section;
            r4.style = r10;
            r10 = [];
            r10[0] = r6;
            r10[1] = r7;
            r4.children = r10;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 32;
            r5[r0] = r7;
            r0 = 33;
            r5[r0] = r6;
            r0 = 34;
            r5[r0] = r4;
            r3 = r4;
          case 1204:
            return r3;
        }
      }
    }, env);
  }

  // F10959 · MigrationRow
  function make10959(env) {
    return H.capture(function MigrationRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r5 = arg1;
            r3 = r11[0];
            r2 = r11[1];
            r4 = r2[5];
            r1 = void 0;
            r4 = Reflect.apply(r3, r1, [r4]);
            r4 = r4.c;
            r0 = 20;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r5.label;
            r10 = r5.hint;
            r8 = r5.a11y;
            r7 = r5.onPress;
            r2 = r2[6];
            r2 = Reflect.apply(r3, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r3 = r2.colors;
            r5 = r4[0];
            r2 = r3.text;
            if (!(r5 === r2)) { block = 101; continue; }
            r5 = r4[1];
            block = 159; continue;
          case 101:
            r2 = r11[6];
            r9 = r2.rowLabel;
            r2 = [];
            r2[0] = r9;
            r9 = {color: null};
            r12 = r3.text;
            r9.color = r12;
            r2[1] = r9;
            r9 = r3.text;
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r2;
            r5 = r2;
          case 159:
            r2 = r4[2];
            if (!(r2 === r6)) { block = 181; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 181; continue; }
            r9 = r4[4];
            block = 243; continue;
          case 181:
            r2 = r11[4];
            r13 = r2.jsx;
            r2 = r11[3];
            r12 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r5;
            r2.children = r6;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r2;
            r9 = r2;
          case 243:
            r5 = r4[5];
            r2 = r3.textSecondary;
            if (!(r5 === r2)) { block = 262; continue; }
            r6 = r4[6];
            block = 321; continue;
          case 262:
            r2 = r11[6];
            r5 = r2.rowHint;
            r2 = [];
            r2[0] = r5;
            r5 = {color: null};
            r12 = r3.textSecondary;
            r5.color = r12;
            r2[1] = r5;
            r5 = r3.textSecondary;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r2;
            r6 = r2;
          case 321:
            r2 = r4[7];
            if (!(r2 === r10)) { block = 343; continue; }
            r2 = r4[8];
            if (!(r2 === r6)) { block = 343; continue; }
            r5 = r4[9];
            block = 409; continue;
          case 343:
            r2 = r11[4];
            r13 = r2.jsx;
            r2 = r11[3];
            r12 = r2.default;
            r2 = {style: null, numberOfLines: 2, children: null};
            r2.style = r6;
            r2.children = r10;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            r0 = 7;
            r4[r0] = r10;
            r0 = 8;
            r4[r0] = r6;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 409:
            r2 = r4[10];
            if (!(r2 === r9)) { block = 431; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 431; continue; }
            r6 = r4[12];
            block = 515; continue;
          case 431:
            r2 = r11[4];
            r12 = r2.jsxs;
            r2 = r11[2];
            r10 = r2.View;
            r2 = {style: null, children: null};
            r13 = r11[6];
            r13 = r13.rowBody;
            r2.style = r13;
            r13 = [];
            r13[0] = r9;
            r13[1] = r5;
            r2.children = r13;
            r2 = Reflect.apply(r12, r1, [r10, r2]);
            r0 = 10;
            r4[r0] = r9;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r2;
            r6 = r2;
          case 515:
            r5 = r4[13];
            r2 = r3.textSecondary;
            if (!(r5 === r2)) { block = 534; continue; }
            r5 = r4[14];
            block = 631; continue;
          case 534:
            r2 = r11[4];
            r10 = r2.jsx;
            r2 = r11[3];
            r9 = r2.default;
            r2 = {style: null, children: "›"};
            r12 = r11[6];
            r13 = r12.rowGo;
            r12 = [];
            r12[0] = r13;
            r13 = {color: null};
            r14 = r3.textSecondary;
            r13.color = r14;
            r12[1] = r13;
            r2.style = r12;
            r2 = Reflect.apply(r10, r1, [r9, r2]);
            r3 = r3.textSecondary;
            r0 = 13;
            r4[r0] = r3;
            r0 = 14;
            r4[r0] = r2;
            r5 = r2;
          case 631:
            r2 = r4[15];
            if (!(r2 === r8)) { block = 669; continue; }
            r2 = r4[16];
            if (!(r2 === r7)) { block = 669; continue; }
            r2 = r4[17];
            if (!(r2 === r6)) { block = 669; continue; }
            r2 = r4[18];
            if (!(r2 === r5)) { block = 669; continue; }
            r2 = r4[19];
            block = 779; continue;
          case 669:
            r3 = r11[4];
            r10 = r3.jsxs;
            r3 = r11[2];
            r9 = r3.TouchableOpacity;
            r3 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r11 = r11[6];
            r11 = r11.row;
            r3.style = r11;
            r3.onPress = r7;
            r3.accessibilityLabel = r8;
            r11 = [];
            r11[0] = r6;
            r11[1] = r5;
            r3.children = r11;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 15;
            r4[r0] = r8;
            r0 = 16;
            r4[r0] = r7;
            r0 = 17;
            r4[r0] = r6;
            r0 = 18;
            r4[r0] = r5;
            r0 = 19;
            r4[r0] = r3;
            r2 = r3;
          case 779:
            return r2;
        }
      }
    }, env);
  }

  return make1521(void 0);
};
