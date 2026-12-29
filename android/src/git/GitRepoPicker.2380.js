// Metro 2380 · GitRepoPicker
module.exports = function(H) {
  // F2381
  function make2381(env) {
    return H.capture(function module2380(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16509(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GitRepoPicker = make16508(scope);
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
      const value10 = {row: null, text: null, name: null, path: null, glyph: null, menuRow: null, hint: null, pressed: null};
      const value11 = {flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 14, paddingVertical: 8, borderBottomWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value11.borderBottomWidth = get_hairlineWidth;
      value10.row = value11;
      const value12 = {flex: 1, minWidth: 0, gap: 1};
      value10.text = value12;
      const value13 = {fontSize: 13, lineHeight: 18, fontWeight: "600"};
      value10.name = value13;
      const value14 = {fontSize: 10.5, lineHeight: 14};
      value10.path = value14;
      const value15 = {width: 16, alignItems: "center"};
      value10.glyph = value15;
      const value16 = {flexDirection: "row", alignItems: "center", gap: 8};
      value10.menuRow = value16;
      const value17 = {fontSize: 11, lineHeight: 15, paddingHorizontal: 12, paddingTop: 8, paddingBottom: 4};
      value10.hint = value17;
      const value18 = {opacity: 0.8};
      value10.pressed = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[7] = value19;
      return void 0;
    }, env);
  }

  // F16508 · GitRepoPicker
  function make16508(env) {
    return H.capture(function GitRepoPicker(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r31 = H.scope(env);
            r4 = arg1;
            r29 = r6[0];
            r28 = r6[1];
            r5 = r28[6];
            r1 = void 0;
            r5 = Reflect.apply(r29, r1, [r5]);
            r5 = r5.c;
            r0 = 63;
            r7 = Reflect.apply(r5, r1, [r0]);
            r24 = r4.repos;
            r5 = r4.current;
            r31[0] = r5;
            r9 = r4.truncated;
            r26 = r4.onSelect;
            r31[1] = r26;
            r4 = r28[7];
            r4 = Reflect.apply(r29, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r18 = r4.colors;
            r31[2] = r18;
            r4 = r28[8];
            r4 = Reflect.apply(r29, r1, [r4]);
            r4 = r4.useT;
            r17 = Reflect.apply(r4, r1, []);
            r31[3] = r17;
            r4 = r6[2];
            r4 = r4.useState;
            r2 = false;
            r8 = Reflect.apply(r4, r1, [r2]);
            r10 = r8;
            r4 = H.begin(r10);
            r8 = r10;
            step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
            r11 = r4;
            r2 = r11 === r1;
            r25 = void 0;
            if (r2) { block = 165; continue; }
            r25 = r8;
          case 165:
            r8 = void 0;
            if (r2) { block = 195; continue; }
            step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
            r11 = r4;
            r3 = r11 === r1;
            r8 = void 0;
            r2 = r3;
            if (r3) { block = 195; continue; }
            r8 = r10;
            r2 = r3;
          case 195:
            r31[4] = r8;
            if (r2) { block = 205; continue; }
            H.close(r4, false);
          case 205:
            r4 = r7[0];
            if (!(r4 === r5)) { block = 227; continue; }
            r4 = r7[1];
            if (!(r4 === r24)) { block = 227; continue; }
            r27 = r7[2];
            block = 289; continue;
          case 227:
            r8 = r24.find;
            r4 = make27048(r31);
            r4 = Reflect.apply(r8, r24, [r4]);
            if (r4) { block = 259; continue; }
            r10 = r24.find;
            r8 = r6[6];
            r4 = Reflect.apply(r10, r24, [r8]);
          case 259:
            if (r4) { block = 266; continue; }
            r4 = r24[0];
          case 266:
            r0 = 0;
            r7[r0] = r5;
            r0 = 1;
            r7[r0] = r24;
            r0 = 2;
            r7[r0] = r4;
            r27 = r4;
          case 289:
            r31[5] = r27;
            r4 = r7[3];
            if (!(r4 === r27)) { block = 378; continue; }
            r4 = r7[4];
            if (!(r4 === r18)) { block = 378; continue; }
            r4 = r7[5];
            if (!(r4 === r26)) { block = 378; continue; }
            r4 = r7[6];
            if (!(r4 === r25)) { block = 378; continue; }
            r4 = r7[7];
            if (!(r4 === r24)) { block = 378; continue; }
            r4 = r7[8];
            if (!(r4 === r17)) { block = 378; continue; }
            r16 = r7[9];
            r15 = r7[10];
            r14 = r7[11];
            r13 = r7[12];
            r12 = r7[13];
            r11 = r7[14];
            r8 = r7[15];
            r4 = r7[16];
            block = 1645; continue;
          case 378:
            r30 = globalThis;
            r19 = H.globalValue("Symbol");
            r10 = r19.for;
            r5 = "react.early_return_sentinel";
            r33 = Reflect.apply(r10, r19, [r5]);
            r5 = r28[9];
            r5 = Reflect.apply(r29, r1, [r5]);
            r5 = r5.menuStyles;
            r5 = Reflect.apply(r5, r1, [r18]);
            r31[6] = r5;
            r23 = null;
            r22 = void 0;
            r21 = void 0;
            r20 = void 0;
            r2 = void 0;
            r19 = void 0;
            r10 = void 0;
            r5 = void 0;
            if (!r27) { block = 1523; continue; }
            r32 = r7[17];
            if (!(r32 === r17)) { block = 462; continue; }
            r35 = r7[18];
            block = 488; continue;
          case 462:
            r32 = "git.repo.picker.title";
            r32 = Reflect.apply(r17, r1, [r32]);
            r0 = 17;
            r7[r0] = r17;
            r0 = 18;
            r7[r0] = r32;
            r35 = r32;
          case 488:
            r34 = r7[19];
            r37 = H.globalValue("Symbol");
            r32 = r37.for;
            r36 = "react.memo_cache_sentinel";
            r32 = Reflect.apply(r32, r37, [r36]);
            if (r34 === r32) { block = 522; continue; }
            r43 = r7[19];
            block = 537; continue;
          case 522:
            r32 = make27049(r31);
            r0 = 19;
            r7[r0] = r32;
            r43 = r32;
          case 537:
            r34 = r7[20];
            r32 = r18.border;
            if (!(r34 === r32)) { block = 556; continue; }
            r40 = r7[21];
            block = 583; continue;
          case 556:
            r32 = make27050(r31);
            r34 = r18.border;
            r0 = 20;
            r7[r0] = r34;
            r0 = 21;
            r7[r0] = r32;
            r40 = r32;
          case 583:
            r34 = r7[22];
            r32 = r18.accent;
            if (!(r34 === r32)) { block = 602; continue; }
            r39 = r7[23];
            block = 673; continue;
          case 602:
            r32 = r6[5];
            r37 = r32.jsx;
            r32 = r28[10];
            r32 = Reflect.apply(r29, r1, [r32]);
            r34 = r32.IconFolderClose16;
            r32 = {size: 15, color: null};
            r38 = r18.accent;
            r32.color = r38;
            r32 = Reflect.apply(r37, r1, [r34, r32]);
            r34 = r18.accent;
            r0 = 22;
            r7[r0] = r34;
            r0 = 23;
            r7[r0] = r32;
            r39 = r32;
          case 673:
            r34 = r7[24];
            r32 = r18.text;
            if (!(r34 === r32)) { block = 692; continue; }
            r34 = r7[25];
            block = 750; continue;
          case 692:
            r32 = r6[7];
            r37 = r32.name;
            r32 = [];
            r32[0] = r37;
            r37 = {color: null};
            r38 = r18.text;
            r37.color = r38;
            r32[1] = r37;
            r37 = r18.text;
            r0 = 24;
            r7[r0] = r37;
            r0 = 25;
            r7[r0] = r32;
            r34 = r32;
          case 750:
            r37 = r7[26];
            r32 = r27.name;
            if (!(r37 === r32)) { block = 777; continue; }
            r32 = r7[27];
            if (!(r32 === r34)) { block = 777; continue; }
            r37 = r7[28];
            block = 853; continue;
          case 777:
            r32 = r6[5];
            r41 = r32.jsx;
            r32 = r6[4];
            r38 = r32.default;
            r32 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r32.style = r34;
            r42 = r27.name;
            r32.children = r42;
            r32 = Reflect.apply(r41, r1, [r38, r32]);
            r38 = r27.name;
            r0 = 26;
            r7[r0] = r38;
            r0 = 27;
            r7[r0] = r34;
            r0 = 28;
            r7[r0] = r32;
            r37 = r32;
          case 853:
            r34 = r7[29];
            r32 = r18.textMuted;
            if (!(r34 === r32)) { block = 872; continue; }
            r38 = r7[30];
            block = 930; continue;
          case 872:
            r32 = r6[7];
            r34 = r32.path;
            r32 = [];
            r32[0] = r34;
            r34 = {color: null};
            r41 = r18.textMuted;
            r34.color = r41;
            r32[1] = r34;
            r34 = r18.textMuted;
            r0 = 29;
            r7[r0] = r34;
            r0 = 30;
            r7[r0] = r32;
            r38 = r32;
          case 930:
            r34 = r7[31];
            r32 = r27.relative;
            if (!(r34 === r32)) { block = 958; continue; }
            r32 = r7[32];
            if (!(r32 === r38)) { block = 958; continue; }
            r34 = r7[33];
            block = 1036; continue;
          case 958:
            r32 = r6[5];
            r42 = r32.jsx;
            r32 = r6[4];
            r41 = r32.default;
            r32 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r32.style = r38;
            r44 = r27.relative;
            r32.children = r44;
            r32 = Reflect.apply(r42, r1, [r41, r32]);
            r41 = r27.relative;
            r0 = 31;
            r7[r0] = r41;
            r0 = 32;
            r7[r0] = r38;
            r0 = 33;
            r7[r0] = r32;
            r34 = r32;
          case 1036:
            r32 = r7[34];
            if (!(r32 === r37)) { block = 1058; continue; }
            r32 = r7[35];
            if (!(r32 === r34)) { block = 1058; continue; }
            r38 = r7[36];
            block = 1141; continue;
          case 1058:
            r32 = r6[5];
            r42 = r32.jsxs;
            r32 = r6[3];
            r41 = r32.View;
            r32 = {style: null, children: null};
            r44 = r6[7];
            r44 = r44.text;
            r32.style = r44;
            r44 = [];
            r44[0] = r37;
            r44[1] = r34;
            r32.children = r44;
            r32 = Reflect.apply(r42, r1, [r41, r32]);
            r0 = 34;
            r7[r0] = r37;
            r0 = 35;
            r7[r0] = r34;
            r0 = 36;
            r7[r0] = r32;
            r38 = r32;
          case 1141:
            r34 = r7[37];
            r32 = r18.textMuted;
            if (!(r34 === r32)) { block = 1160; continue; }
            r37 = r7[38];
            block = 1231; continue;
          case 1160:
            r32 = r6[5];
            r41 = r32.jsx;
            r32 = r28[10];
            r32 = Reflect.apply(r29, r1, [r32]);
            r34 = r32.IconChevronDownOutline14;
            r32 = {size: 14, color: null};
            r42 = r18.textMuted;
            r32.color = r42;
            r32 = Reflect.apply(r41, r1, [r34, r32]);
            r34 = r18.textMuted;
            r0 = 37;
            r7[r0] = r34;
            r0 = 38;
            r7[r0] = r32;
            r37 = r32;
          case 1231:
            r32 = r7[39];
            if (!(r32 === r40)) { block = 1277; continue; }
            r32 = r7[40];
            if (!(r32 === r39)) { block = 1277; continue; }
            r32 = r7[41];
            if (!(r32 === r38)) { block = 1277; continue; }
            r32 = r7[42];
            if (!(r32 === r37)) { block = 1277; continue; }
            r32 = r7[43];
            if (!(r32 === r35)) { block = 1277; continue; }
            r32 = r7[44];
            block = 1388; continue;
          case 1277:
            r34 = r6[5];
            r42 = r34.jsxs;
            r34 = r6[3];
            r41 = r34.Pressable;
            r34 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, style: null, children: null};
            r34.accessibilityLabel = r35;
            r34.onPress = r43;
            r34.style = r40;
            r43 = [];
            r43[0] = r39;
            r43[1] = r38;
            r43[2] = r37;
            r34.children = r43;
            r34 = Reflect.apply(r42, r1, [r41, r34]);
            r0 = 39;
            r7[r0] = r40;
            r0 = 40;
            r7[r0] = r39;
            r0 = 41;
            r7[r0] = r38;
            r0 = 42;
            r7[r0] = r37;
            r0 = 43;
            r7[r0] = r35;
            r0 = 44;
            r7[r0] = r34;
            r32 = r34;
          case 1388:
            r28 = r28[9];
            r28 = Reflect.apply(r29, r1, [r28]);
            r28 = r28.BottomMenuModal;
            r29 = r7[45];
            if (!(r29 === r17)) { block = 1417; continue; }
            r29 = r7[46];
            block = 1443; continue;
          case 1417:
            r34 = "git.repo.picker.title";
            r34 = Reflect.apply(r17, r1, [r34]);
            r0 = 45;
            r7[r0] = r17;
            r0 = 46;
            r7[r0] = r34;
            r29 = r34;
          case 1443:
            r34 = r7[47];
            r35 = H.globalValue("Symbol");
            r30 = r35.for;
            r30 = Reflect.apply(r30, r35, [r36]);
            if (r34 === r30) { block = 1473; continue; }
            r30 = r7[47];
            block = 1488; continue;
          case 1473:
            r34 = make27051(r31);
            r0 = 47;
            r7[r0] = r34;
            r30 = r34;
          case 1488:
            r34 = r24.map;
            r31 = make27052(r31);
            r21 = Reflect.apply(r34, r24, [r31]);
            r2 = true;
            r20 = r30;
            r23 = r33;
            r22 = r32;
            r19 = r29;
            r10 = r25;
            r5 = r28;
          case 1523:
            r0 = 3;
            r7[r0] = r27;
            r0 = 4;
            r7[r0] = r18;
            r0 = 5;
            r7[r0] = r26;
            r0 = 6;
            r7[r0] = r25;
            r0 = 7;
            r7[r0] = r24;
            r0 = 8;
            r7[r0] = r17;
            r0 = 9;
            r7[r0] = r5;
            r0 = 10;
            r7[r0] = r10;
            r0 = 11;
            r7[r0] = r19;
            r0 = 12;
            r7[r0] = r2;
            r0 = 13;
            r7[r0] = r20;
            r0 = 14;
            r7[r0] = r21;
            r0 = 15;
            r7[r0] = r22;
            r0 = 16;
            r7[r0] = r23;
            r4 = r23;
            r8 = r22;
            r11 = r21;
            r12 = r20;
            r13 = r2;
            r14 = r19;
            r15 = r10;
            r16 = r5;
          case 1645:
            r5 = globalThis;
            r19 = H.globalValue("Symbol");
            r10 = r19.for;
            r5 = "react.early_return_sentinel";
            r5 = Reflect.apply(r10, r19, [r5]);
            if (!(r4 === r5)) { block = 2106; continue; }
            r10 = r7[48];
            r5 = r18.textMuted;
            if (!(r10 === r5)) { block = 1714; continue; }
            r5 = r7[49];
            if (!(r5 === r17)) { block = 1714; continue; }
            r5 = r7[50];
            if (!(r5 === r9)) { block = 1714; continue; }
            r10 = r7[51];
            block = 1838; continue;
          case 1714:
            r5 = null;
            if (!r9) { block = 1802; continue; }
            r19 = r6[5];
            r21 = r19.jsx;
            r19 = r6[4];
            r20 = r19.default;
            r19 = {style: null, children: null};
            r22 = r6[7];
            r23 = r22.hint;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r18.textMuted;
            r23.color = r24;
            r22[1] = r23;
            r19.style = r22;
            r22 = "git.repo.picker.truncated";
            r22 = Reflect.apply(r17, r1, [r22]);
            r19.children = r22;
            r5 = Reflect.apply(r21, r1, [r20, r19]);
          case 1802:
            r18 = r18.textMuted;
            r0 = 48;
            r7[r0] = r18;
            r0 = 49;
            r7[r0] = r17;
            r0 = 50;
            r7[r0] = r9;
            r0 = 51;
            r7[r0] = r5;
            r10 = r5;
          case 1838:
            r5 = r7[52];
            if (!(r5 === r16)) { block = 1900; continue; }
            r5 = r7[53];
            if (!(r5 === r15)) { block = 1900; continue; }
            r5 = r7[54];
            if (!(r5 === r14)) { block = 1900; continue; }
            r5 = r7[55];
            if (!(r5 === r13)) { block = 1900; continue; }
            r5 = r7[56];
            if (!(r5 === r12)) { block = 1900; continue; }
            r5 = r7[57];
            if (!(r5 === r11)) { block = 1900; continue; }
            r5 = r7[58];
            if (!(r5 === r10)) { block = 1900; continue; }
            r9 = r7[59];
            block = 2016; continue;
          case 1900:
            r5 = r6[5];
            r17 = r5.jsxs;
            r5 = {visible: null, title: null, scrollable: null, onCancel: null, children: null};
            r5.visible = r15;
            r5.title = r14;
            r5.scrollable = r13;
            r5.onCancel = r12;
            r18 = [];
            r18[0] = r11;
            r18[1] = r10;
            r5.children = r18;
            r5 = Reflect.apply(r17, r1, [r16, r5]);
            r0 = 52;
            r7[r0] = r16;
            r0 = 53;
            r7[r0] = r15;
            r0 = 54;
            r7[r0] = r14;
            r0 = 55;
            r7[r0] = r13;
            r0 = 56;
            r7[r0] = r12;
            r0 = 57;
            r7[r0] = r11;
            r0 = 58;
            r7[r0] = r10;
            r0 = 59;
            r7[r0] = r5;
            r9 = r5;
          case 2016:
            r5 = r7[60];
            if (!(r5 === r9)) { block = 2038; continue; }
            r5 = r7[61];
            if (!(r5 === r8)) { block = 2038; continue; }
            r5 = r7[62];
            block = 2104; continue;
          case 2038:
            r6 = r6[5];
            r11 = r6.jsxs;
            r10 = r6.Fragment;
            r6 = {children: null};
            r12 = [];
            r12[0] = r8;
            r12[1] = r9;
            r6.children = r12;
            r6 = Reflect.apply(r11, r1, [r10, r6]);
            r0 = 60;
            r7[r0] = r9;
            r0 = 61;
            r7[r0] = r8;
            r0 = 62;
            r7[r0] = r6;
            r5 = r6;
          case 2104:
            return r5;
          case 2106:
            return r4;
        }
      }
    }, env);
  }

  // F16509 · _temp
  function make16509(env) {
    return H.capture(function _temp(arg1) {
      return arg1.main;
    }, env);
  }

  // F27048
  function make27048(env) {
    return H.capture(function fn27048(arg1) {
      const get_root = arg1.root;
      const value = env[0];
      return get_root === value;
    }, env);
  }

  // F27049 · _t2
  function make27049(env) {
    return H.capture(function _t2() {
      const value = env[4];
      return value(true);
    }, env);
  }

  // F27050 · _t3
  function make27050(env) {
    return H.capture(function _t3(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[7];
      r3 = r2.row;
      r0 = [];
      r0[0] = r3;
      r3 = {borderBottomColor: null};
      r4 = env;
      r4 = r4[2];
      r4 = r4.border;
      r3.borderBottomColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F27051 · t5
  function make27051(env) {
    return H.capture(function t5() {
      const value = env[4];
      return value(false);
    }, env);
  }

  // F27052
  function make27052(env) {
    return H.capture(function fn27052(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      r20 = env;
      r6 = H.scope(env);
      r2 = arg1;
      r6[0] = r2;
      r4 = r2.root;
      r3 = r20[5];
      r3 = r3.root;
      r1 = r4 === r3;
      r6[1] = r1;
      r13 = env.p;
      r15 = r13[5];
      r5 = r15.jsx;
      r10 = r13[3];
      r4 = r10.Pressable;
      r3 = {accessibilityRole: "button", accessibilityState: null, onPress: null, style: null, children: null};
      r7 = {selected: null};
      r7.selected = r1;
      r3.accessibilityState = r7;
      r6 = make34038(r6);
      r3.onPress = r6;
      r6 = make34039(r20);
      r3.style = r6;
      r8 = r15.jsxs;
      r7 = r10.View;
      r6 = {style: null, children: null};
      r17 = r13[7];
      r9 = r17.menuRow;
      r6.style = r9;
      r12 = r15.jsx;
      r11 = r10.View;
      r9 = {style: null, children: null};
      r14 = r17.glyph;
      r9.style = r14;
      r14 = null;
      if (r1) {
        r19 = r15.jsx;
        r18 = r13[0];
        r16 = r13[1];
        r16 = r16[10];
        r0 = void 0;
        r16 = Reflect.apply(r18, r0, [r16]);
        r18 = r16.IconCheckOutline16;
        r16 = {size: 14, color: null};
        r21 = r20[2];
        r21 = r21.accent;
        r16.color = r21;
        r14 = Reflect.apply(r19, r0, [r18, r16]);
      }
      r9.children = r14;
      r0 = void 0;
      r11 = Reflect.apply(r12, r0, [r11, r9]);
      r9 = [];
      r9[0] = r11;
      r12 = r15.jsxs;
      r11 = r10.View;
      r10 = {style: null, children: null};
      r14 = r17.text;
      r10.style = r14;
      r18 = r15.jsx;
      r14 = r13[4];
      r16 = r14.default;
      r13 = r20[6];
      r13 = r13.itemText;
      r21 = [];
      r21[0] = r13;
      r22 = r20[2];
      if (!(r1)) {
        r23 = r22.text;
        r19 = r22;
      } else {
        r23 = r22.accent;
        r19 = r22;
      }
      r13 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
      r22 = {color: null};
      r22.color = r23;
      r21[1] = r22;
      r13.style = r21;
      r23 = r2.name;
      r24 = r2.main;
      r22 = "";
      r21 = r22;
      if (r24) {
        r24 = r20[3];
        r20 = "git.repo.picker.main";
        r25 = Reflect.apply(r24, r0, [r20]);
        r20 = globalThis;
        r20 = H.globalValue("HermesInternal");
        r24 = r20.concat;
        r20 = " · ";
        r21 = Reflect.apply(r24, r20, [r25]);
      }
      r20 = globalThis;
      r20 = H.globalValue("HermesInternal");
      r20 = r20.concat;
      r20 = Reflect.apply(r20, r22, [r23, r21]);
      r13.children = r20;
      r16 = Reflect.apply(r18, r0, [r16, r13]);
      r13 = [];
      r13[0] = r16;
      r16 = r15.jsx;
      r15 = r14.default;
      r14 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
      r18 = r17.path;
      r17 = [];
      r17[0] = r18;
      r18 = {color: null};
      r19 = r19.textMuted;
      r18.color = r19;
      r17[1] = r18;
      r14.style = r17;
      r17 = r2.relative;
      r14.children = r17;
      r14 = Reflect.apply(r16, r0, [r15, r14]);
      r13[1] = r14;
      r10.children = r13;
      r10 = Reflect.apply(r12, r0, [r11, r10]);
      r9[1] = r10;
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r3.children = r6;
      r2 = r2.root;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F34038 · onPress
  function make34038(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = env.p;
      r4 = r3[4];
      r0 = false;
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r0]);
      r0 = r2[1];
      if (!(r0)) {
        r3 = r3[1];
        r2 = r2[0];
        r2 = r2.root;
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      return r1;
    }, env);
  }

  // F34039 · style
  function make34039(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r0 = r0[6];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r2 = env.p;
        r2 = r2[7];
        r1 = r2.pressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  return make2381(void 0);
};
