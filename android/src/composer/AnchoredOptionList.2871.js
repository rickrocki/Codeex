// Metro 2871 · AnchoredOptionList
module.exports = function(H) {
  // F2872
  function make2872(env) {
    return H.capture(function module2871(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18598(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[0];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {rowWrap: null, row: null, nameArea: null, checkSlot: null, name: null, descBtn: null, chevronOpen: null, desc: null, searchRow: null, searchInput: null, searchClear: null, noMatch: null};
      const value20 = {paddingHorizontal: 4};
      value19.rowWrap = value20;
      const value21 = {flexDirection: "row", alignItems: "center", paddingRight: 2};
      value19.row = value21;
      const value22 = {flexDirection: "row", alignItems: "center", gap: 8, flexShrink: 1, flex: 1, paddingLeft: 8, paddingRight: 4, borderRadius: 8};
      value19.nameArea = value22;
      const value23 = {width: 18, alignItems: "center", justifyContent: "center", flexShrink: 0};
      value19.checkSlot = value23;
      const value24 = {fontSize: 15, fontWeight: "500", flexShrink: 1, minWidth: 0, flex: 1, paddingVertical: 12, lineHeight: 20};
      value19.name = value24;
      const value25 = {width: 32, alignItems: "center", justifyContent: "center", paddingVertical: 12, flexShrink: 0};
      value19.descBtn = value25;
      const value26 = {transform: null};
      const value27 = [];
      const value28 = {rotate: "180deg"};
      value27[0] = value28;
      value26.transform = value27;
      value19.chevronOpen = value26;
      const value29 = {fontSize: 12, lineHeight: 18, paddingLeft: 34, paddingRight: 30, paddingBottom: 10, paddingTop: 2};
      value19.desc = value29;
      const value30 = {flexDirection: "row", alignItems: "center", height: 34, paddingHorizontal: 2};
      value19.searchRow = value30;
      const value31 = {flex: 1, fontSize: 14, paddingVertical: 0, paddingHorizontal: 4};
      value19.searchInput = value31;
      const value32 = {width: 24, height: 24, alignItems: "center", justifyContent: "center"};
      value19.searchClear = value32;
      const value33 = {fontSize: 13, lineHeight: 18, paddingHorizontal: 12, paddingVertical: 12};
      value19.noMatch = value33;
      const value34 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[9] = value34;
      return void 0;
    }, env);
  }

  // F18598 · AnchoredOptionList
  function make18598(env) {
    return H.capture(function AnchoredOptionList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = H.scope(env);
            r9 = arg1;
            r30 = r6[0];
            r29 = r6[1];
            r7 = r29[9];
            r1 = void 0;
            r7 = Reflect.apply(r30, r1, [r7]);
            r7 = r7.c;
            r0 = 24;
            r7 = Reflect.apply(r7, r1, [r0]);
            r12 = r9.anchor;
            r8 = r9.title;
            r10 = r9.options;
            r11 = r9.onClose;
            r5[0] = r11;
            r19 = r9.searchPlaceholder;
            r9 = r29[10];
            r9 = Reflect.apply(r30, r1, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r1, []);
            r18 = r9.colors;
            r5[1] = r18;
            r9 = r29[11];
            r9 = Reflect.apply(r30, r1, [r9]);
            r9 = r9.useT;
            r13 = Reflect.apply(r9, r1, []);
            r5[2] = r13;
            r9 = r6[3];
            r14 = r9.useState;
            r4 = null;
            r15 = Reflect.apply(r14, r1, [r4]);
            r16 = r15;
            r14 = H.begin(r16);
            r15 = r16;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r17 = r14;
            r2 = r17 === r1;
            r17 = void 0;
            if (r2) { block = 167; continue; }
            r17 = r15;
          case 167:
            r5[3] = r17;
            r15 = void 0;
            if (r2) { block = 201; continue; }
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r20 = r14;
            r3 = r20 === r1;
            r15 = void 0;
            r2 = r3;
            if (r3) { block = 201; continue; }
            r15 = r16;
            r2 = r3;
          case 201:
            r5[4] = r15;
            if (r2) { block = 211; continue; }
            H.close(r14, false);
          case 211:
            r9 = r9.useState;
            r20 = "";
            r15 = Reflect.apply(r9, r1, [r20]);
            r14 = r15;
            r9 = H.begin(r14);
            r15 = r14;
            step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
            r16 = r9;
            r2 = r16 === r1;
            r16 = void 0;
            if (r2) { block = 253; continue; }
            r16 = r15;
          case 253:
            r27 = void 0;
            if (r2) { block = 283; continue; }
            step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
            r15 = r9;
            r3 = r15 === r1;
            r27 = void 0;
            r2 = r3;
            if (r3) { block = 283; continue; }
            r27 = r14;
            r2 = r3;
          case 283:
            r5[5] = r27;
            if (r2) { block = 293; continue; }
            H.close(r9, false);
          case 293:
            r9 = globalThis;
            r9 = H.globalValue("Boolean");
            r15 = Reflect.apply(r9, r1, [r19]);
            r9 = r7[0];
            if (!(r9 === r10)) { block = 336; continue; }
            r9 = r7[1];
            if (!(r9 === r16)) { block = 336; continue; }
            r9 = r7[2];
            if (!(r9 === r15)) { block = 336; continue; }
            r14 = r7[3];
            block = 393; continue;
          case 336:
            r9 = r10;
            if (!r15) { block = 363; continue; }
            r21 = r29[12];
            r21 = Reflect.apply(r30, r1, [r21]);
            r21 = r21.rankAnchoredOptions;
            r9 = Reflect.apply(r21, r1, [r10, r16]);
          case 363:
            r0 = 0;
            r7[r0] = r10;
            r0 = 1;
            r7[r0] = r16;
            r0 = 2;
            r7[r0] = r15;
            r0 = 3;
            r7[r0] = r9;
            r14 = r9;
          case 393:
            r9 = r7[4];
            if (!(r9 === r18)) { block = 442; continue; }
            r9 = r7[5];
            if (!(r9 === r16)) { block = 442; continue; }
            r9 = r7[6];
            if (!(r9 === r19)) { block = 442; continue; }
            r9 = r7[7];
            if (!(r9 === r15)) { block = 442; continue; }
            r9 = r7[8];
            if (!(r9 === r13)) { block = 442; continue; }
            r10 = r7[9];
            block = 760; continue;
          case 442:
            r9 = null;
            if (!r15) { block = 715; continue; }
            r31 = r6[8];
            r23 = r31.jsxs;
            r21 = r6[4];
            r22 = r21.View;
            r21 = {style: null, children: null};
            r32 = r6[9];
            r24 = r32.searchRow;
            r21.style = r24;
            r26 = r31.jsx;
            r24 = r6[5];
            r25 = r24.default;
            r24 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoCapitalize: "none", autoCorrect: false, returnKeyType: "search"};
            r33 = r32.searchInput;
            r28 = [];
            r28[0] = r33;
            r33 = {color: null};
            r34 = r18.text;
            r33.color = r34;
            r28[1] = r33;
            r24.style = r28;
            r24.value = r16;
            r24.onChangeText = r27;
            r24.placeholder = r19;
            r27 = r18.textMuted;
            r24.placeholderTextColor = r27;
            r25 = Reflect.apply(r26, r1, [r25, r24]);
            r24 = [];
            r24[0] = r25;
            r25 = null;
            if (r16 === r20) { block = 701; continue; }
            r28 = r31.jsx;
            r26 = r6[2];
            r27 = r26.default;
            r26 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r32 = r32.searchClear;
            r26.style = r32;
            r32 = make29397(r5);
            r26.onPress = r32;
            r32 = "misc.optionList.searchClear";
            r32 = Reflect.apply(r13, r1, [r32]);
            r26.accessibilityLabel = r32;
            r31 = r31.jsx;
            r29 = r29[13];
            r29 = Reflect.apply(r30, r1, [r29]);
            r30 = r29.IconCloseOutline16;
            r29 = {size: 16, color: null};
            r32 = r18.textMuted;
            r29.color = r32;
            r29 = Reflect.apply(r31, r1, [r30, r29]);
            r26.children = r29;
            r25 = Reflect.apply(r28, r1, [r27, r26]);
          case 701:
            r24[1] = r25;
            r21.children = r24;
            r9 = Reflect.apply(r23, r1, [r22, r21]);
          case 715:
            r0 = 4;
            r7[r0] = r18;
            r0 = 5;
            r7[r0] = r16;
            r0 = 6;
            r7[r0] = r19;
            r0 = 7;
            r7[r0] = r15;
            r0 = 8;
            r7[r0] = r13;
            r0 = 9;
            r7[r0] = r9;
            r10 = r9;
          case 760:
            r9 = r7[10];
            if (!(r9 === r18)) { block = 825; continue; }
            r9 = r7[11];
            if (!(r9 === r17)) { block = 825; continue; }
            r9 = r7[12];
            if (!(r9 === r11)) { block = 825; continue; }
            r9 = r7[13];
            if (!(r9 === r16)) { block = 825; continue; }
            r9 = r7[14];
            if (!(r9 === r15)) { block = 825; continue; }
            r9 = r7[15];
            if (!(r9 === r14)) { block = 825; continue; }
            r9 = r7[16];
            if (!(r9 === r13)) { block = 825; continue; }
            r9 = r7[17];
            block = 1012; continue;
          case 825:
            if (!r15) { block = 852; continue; }
            r19 = r16.trim;
            r19 = Reflect.apply(r19, r16, []);
            if (r19 === r20) { block = 852; continue; }
            r19 = r14.length;
            r0 = 0;
            if (r19 === r0) { block = 869; continue; }
          case 852:
            r19 = r14.map;
            r5 = make29398(r5);
            r5 = Reflect.apply(r19, r14, [r5]);
            block = 953; continue;
          case 869:
            r19 = r6[8];
            r21 = r19.jsx;
            r19 = r6[6];
            r20 = r19.default;
            r19 = {style: null, children: null};
            r22 = r6[9];
            r23 = r22.noMatch;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r18.textMuted;
            r23.color = r24;
            r22[1] = r23;
            r19.style = r22;
            r22 = "misc.optionList.noMatch";
            r22 = Reflect.apply(r13, r1, [r22]);
            r19.children = r22;
            r5 = Reflect.apply(r21, r1, [r20, r19]);
          case 953:
            r0 = 10;
            r7[r0] = r18;
            r0 = 11;
            r7[r0] = r17;
            r0 = 12;
            r7[r0] = r11;
            r0 = 13;
            r7[r0] = r16;
            r0 = 14;
            r7[r0] = r15;
            r0 = 15;
            r7[r0] = r14;
            r0 = 16;
            r7[r0] = r13;
            r0 = 17;
            r7[r0] = r5;
            r9 = r5;
          case 1012:
            r5 = r7[18];
            if (!(r5 === r12)) { block = 1058; continue; }
            r5 = r7[19];
            if (!(r5 === r11)) { block = 1058; continue; }
            r5 = r7[20];
            if (!(r5 === r10)) { block = 1058; continue; }
            r5 = r7[21];
            if (!(r5 === r9)) { block = 1058; continue; }
            r5 = r7[22];
            if (!(r5 === r8)) { block = 1058; continue; }
            r5 = r7[23];
            block = 1157; continue;
          case 1058:
            r13 = r6[8];
            r14 = r13.jsx;
            r6 = r6[7];
            r13 = r6.default;
            r6 = {anchor: null, title: null, onClose: null, searchBar: null, children: null};
            r6.anchor = r12;
            r6.title = r8;
            r6.onClose = r11;
            r6.searchBar = r10;
            r6.children = r9;
            r6 = Reflect.apply(r14, r1, [r13, r6]);
            r0 = 18;
            r7[r0] = r12;
            r0 = 19;
            r7[r0] = r11;
            r0 = 20;
            r7[r0] = r10;
            r0 = 21;
            r7[r0] = r9;
            r0 = 22;
            r7[r0] = r8;
            r0 = 23;
            r7[r0] = r6;
            r5 = r6;
          case 1157:
            return r5;
        }
      }
    }, env);
  }

  // F29397 · onPress
  function make29397(env) {
    return H.capture(function onPress() {
      const value = env[5];
      return value("");
    }, env);
  }

  // F29398
  function make29398(env) {
    return H.capture(function fn29398(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      r23 = env;
      r24 = H.scope(env);
      r6 = arg1;
      r24[0] = r6;
      r8 = r6.key;
      r7 = r23[3];
      r5 = r8 === r7;
      r24[1] = r5;
      r22 = env.p;
      r13 = r22[8];
      r9 = r13.jsxs;
      r12 = r22[4];
      r8 = r12.View;
      r7 = {style: null, children: null};
      r15 = r22[9];
      r10 = r15.rowWrap;
      r7.style = r10;
      r14 = r13.jsxs;
      r11 = r12.View;
      r10 = {style: null, children: null};
      r16 = r15.row;
      r10.style = r16;
      r20 = r13.jsxs;
      r19 = r22[2];
      r18 = r19.default;
      r16 = {style: null, feedbackDisabled: null, onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
      r17 = make35260(r23);
      r16.style = r17;
      r17 = r6.selected;
      r16.feedbackDisabled = r17;
      r17 = make35261(r24);
      r16.onPress = r17;
      r17 = {selected: null};
      r21 = r6.selected;
      r17.selected = r21;
      r16.accessibilityState = r17;
      r17 = r6.label;
      r16.accessibilityLabel = r17;
      r21 = r13.jsx;
      r17 = r12.View;
      r12 = {style: null, children: null};
      r25 = r15.checkSlot;
      r12.style = r25;
      r26 = r6.selected;
      r25 = null;
      if (r26) {
        r28 = r13.jsx;
        r27 = r22[0];
        r26 = r22[1];
        r26 = r26[13];
        r2 = void 0;
        r26 = Reflect.apply(r27, r2, [r26]);
        r27 = r26.IconCheckOutline16;
        r26 = {size: 16, color: null};
        r29 = r23[1];
        r29 = r29.accent;
        r26.color = r29;
        r25 = Reflect.apply(r28, r2, [r27, r26]);
      }
      r12.children = r25;
      r2 = void 0;
      r12 = Reflect.apply(r21, r2, [r17, r12]);
      r21 = [];
      r21[0] = r12;
      r12 = r6.lead;
      r21[1] = r12;
      r27 = r13.jsx;
      r12 = r22[6];
      r26 = r12.default;
      r17 = r15.name;
      r28 = [];
      r28[0] = r17;
      r17 = r6.selected;
      r29 = r23[1];
      if (!(r17)) {
        r30 = r29.text;
        r17 = r29;
      } else {
        r30 = r29.accent;
        r17 = r29;
      }
      r25 = {style: null, numberOfLines: null, ellipsizeMode: null, children: null};
      r29 = {color: null};
      r29.color = r30;
      r28[1] = r29;
      r25.style = r28;
      r28 = r6.singleLine;
      r3 = void 0;
      if (r28) {
        r3 = 1;
      }
      r25.numberOfLines = r3;
      r29 = r6.singleLine;
      r28 = void 0;
      if (r29) {
        r28 = "tail";
      }
      r25.ellipsizeMode = r28;
      r28 = r6.badge;
      r33 = r6.label;
      if (!(r28)) {
        r28 = r33;
      } else {
        r32 = r6.badge;
        r29 = globalThis;
        r29 = H.globalValue("HermesInternal");
        r31 = r29.concat;
        r30 = " · ";
        r29 = "";
        r28 = Reflect.apply(r31, r29, [r33, r30, r32]);
      }
      r25.children = r28;
      r25 = Reflect.apply(r27, r2, [r26, r25]);
      r21[2] = r25;
      r16.children = r21;
      r18 = Reflect.apply(r20, r2, [r18, r16]);
      r16 = [];
      r16[0] = r18;
      r20 = r6.description;
      r18 = null;
      if (r20) {
        r21 = r13.jsx;
        r20 = r19.default;
        r19 = {style: null, onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
        r25 = r15.descBtn;
        r19.style = r25;
        r24 = make35262(r24);
        r19.onPress = r24;
        r24 = {expanded: null};
        r24.expanded = r5;
        r19.accessibilityState = r24;
        r24 = r23[2];
        r23 = "chat.preset.descToggle";
        r23 = Reflect.apply(r24, r2, [r23]);
        r19.accessibilityLabel = r23;
        r24 = r13.jsx;
        r26 = r22[0];
        r25 = r22[1];
        r22 = r25[14];
        r22 = Reflect.apply(r26, r2, [r22]);
        r23 = r22.SpringRotate;
        r0 = 0;
        if (r5) {
          r0 = 180;
        }
        r22 = {degrees: null, children: null};
        r22.degrees = r0;
        r27 = r13.jsx;
        r25 = r25[13];
        r25 = Reflect.apply(r26, r2, [r25]);
        r26 = r25.IconChevronDownOutline14;
        r25 = {size: 12, color: null};
        r28 = r17.textMuted;
        r25.color = r28;
        r25 = Reflect.apply(r27, r2, [r26, r25]);
        r22.children = r25;
        r22 = Reflect.apply(r24, r2, [r23, r22]);
        r19.children = r22;
        r18 = Reflect.apply(r21, r2, [r20, r19]);
      }
      r16[1] = r18;
      r10.children = r16;
      r11 = Reflect.apply(r14, r2, [r11, r10]);
      r10 = [];
      r10[0] = r11;
      r11 = null;
      if (r5) {
        r14 = r6.description;
        r11 = null;
        if (r14) {
          r14 = r13.jsx;
          r13 = r12.default;
          r12 = {style: null, children: null};
          r16 = r15.desc;
          r15 = [];
          r15[0] = r16;
          r16 = {color: null};
          r17 = r17.textMuted;
          r16.color = r17;
          r15[1] = r16;
          r12.style = r15;
          r15 = r6.description;
          r12.children = r15;
          r11 = Reflect.apply(r14, r2, [r13, r12]);
        }
      }
      r10[1] = r11;
      r7.children = r10;
      r6 = r6.key;
      r6 = Reflect.apply(r9, r2, [r8, r7, r6]);
      return r6;
    }, env);
  }

  // F35260 · style
  function make35260(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[9];
      r2 = r0.nameArea;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.border;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F35261 · onPress
  function make35261(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      value();
      const value2 = env[0];
      const get_onPress = value2.onPress;
      Reflect.apply(get_onPress, value2, []);
      return void 0;
    }, env);
  }

  // F35262 · onPress
  function make35262(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r1 = env.p;
      r2 = r1[4];
      r0 = r3[1];
      r1 = null;
      if (!(r0)) {
        r3 = r3[0];
        r1 = r3.key;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  return make2872(void 0);
};
