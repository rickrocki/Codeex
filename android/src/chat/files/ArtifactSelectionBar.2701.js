// Metro 2701 · ArtifactSelectionBar
module.exports = function(H) {
  // F2702
  function make2702(env) {
    return H.capture(function module2701(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make17971(scope);
      scope[8] = make17972(scope);
      scope[9] = make17973(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ArtifactSelectionBar = make17970(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {bar: null, label: null, action: null, actionText: null, primary: null, primaryText: null, cancel: null, cancelText: null, pressed: null};
      const value14 = {flexDirection: "row", alignItems: "center", height: 44, marginTop: 8, marginBottom: 4, marginHorizontal: 4, paddingLeft: 12, paddingRight: 4, borderRadius: 14, borderCurve: "continuous", borderWidth: null, shadowColor: null, shadowOpacity: 0.18, shadowRadius: 10, shadowOffset: null, elevation: 4};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value14.borderWidth = get_hairlineWidth;
      const value15 = dependencies[16];
      const imported9 = metroRequire(value15);
      const get_ink = imported9.ink;
      const get_shadow = get_ink.shadow;
      value14.shadowColor = get_shadow;
      const value16 = {width: 0, height: 3};
      value14.shadowOffset = value16;
      value13.bar = value14;
      const value17 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 18, marginRight: 8};
      value13.label = value17;
      const value18 = {height: 32, paddingHorizontal: 10, borderRadius: 10, alignItems: "center", justifyContent: "center"};
      value13.action = value18;
      const value19 = {fontSize: 13, lineHeight: 18, fontWeight: "600"};
      value13.actionText = value19;
      const value20 = {height: 32, paddingHorizontal: 10, borderRadius: 10, alignItems: "center", justifyContent: "center"};
      value13.primary = value20;
      const value21 = {fontSize: 13, lineHeight: 18, fontWeight: "600"};
      value13.primaryText = value21;
      const value22 = {height: 32, paddingHorizontal: 10, borderRadius: 10, alignItems: "center", justifyContent: "center"};
      value13.cancel = value22;
      const value23 = {fontSize: 13, lineHeight: 18};
      value13.cancelText = value23;
      const value24 = {opacity: 0.7};
      value13.pressed = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[10] = value25;
      return void 0;
    }, env);
  }

  // F17970 · ArtifactSelectionBar
  function make17970(env) {
    return H.capture(function ArtifactSelectionBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r28 = H.scope(env);
            r6 = arg1;
            r27 = r7[0];
            r26 = r7[1];
            r8 = r26[7];
            r2 = void 0;
            r8 = Reflect.apply(r27, r2, [r8]);
            r8 = r8.c;
            r0 = 36;
            r8 = Reflect.apply(r8, r2, [r0]);
            r10 = r6.api;
            r28[0] = r10;
            r9 = r6.sessionId;
            r28[1] = r9;
            r6 = r26[8];
            r6 = Reflect.apply(r27, r2, [r6]);
            r6 = r6.useT;
            r13 = Reflect.apply(r6, r2, []);
            r28[2] = r13;
            r6 = r26[9];
            r6 = Reflect.apply(r27, r2, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r2, []);
            r17 = r6.colors;
            r28[3] = r17;
            r6 = r26[10];
            r6 = Reflect.apply(r27, r2, [r6]);
            r6 = r6.useArtifactSelection;
            r14 = Reflect.apply(r6, r2, []);
            r28[4] = r14;
            r6 = r7[2];
            r11 = r6.useState;
            r5 = null;
            r12 = Reflect.apply(r11, r2, [r5]);
            r16 = r12;
            r11 = H.begin(r16);
            r12 = r16;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r3 = r15 === r2;
            r15 = void 0;
            if (r3) { block = 175; continue; }
            r15 = r12;
          case 175:
            r12 = void 0;
            if (r3) { block = 205; continue; }
            step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
            r18 = r11;
            r4 = r18 === r2;
            r12 = void 0;
            r3 = r4;
            if (r4) { block = 205; continue; }
            r12 = r16;
            r3 = r4;
          case 205:
            r28[5] = r12;
            if (r3) { block = 215; continue; }
            H.close(r11, false);
          case 215:
            r6 = r6.useRef;
            r6 = Reflect.apply(r6, r2, [r5]);
            r28[6] = r6;
            r12 = r8[0];
            r11 = globalThis;
            r18 = H.globalValue("Symbol");
            r16 = r18.for;
            r6 = "react.memo_cache_sentinel";
            r6 = Reflect.apply(r16, r18, [r6]);
            if (r12 === r6) { block = 265; continue; }
            r22 = r8[0];
            block = 279; continue;
          case 265:
            r6 = make28487(r28);
            r0 = 0;
            r8[r0] = r6;
            r22 = r6;
          case 279:
            r6 = r8[1];
            if (!(r6 === r10)) { block = 323; continue; }
            r12 = r8[2];
            r6 = r14.files;
            if (!(r12 === r6)) { block = 323; continue; }
            r6 = r8[3];
            if (!(r6 === r9)) { block = 323; continue; }
            r6 = r8[4];
            if (!(r6 === r13)) { block = 323; continue; }
            r16 = r8[5];
            block = 372; continue;
          case 323:
            r6 = make28488(r28);
            r0 = 1;
            r8[r0] = r10;
            r10 = r14.files;
            r0 = 2;
            r8[r0] = r10;
            r0 = 3;
            r8[r0] = r9;
            r0 = 4;
            r8[r0] = r13;
            r0 = 5;
            r8[r0] = r6;
            r16 = r6;
          case 372:
            r6 = r14.active;
            if (!r6) { block = 2039; continue; }
            r6 = r14.sessionId;
            if (!(r6 === r9)) { block = 2039; continue; }
            r9 = r8[6];
            r6 = r14.files;
            if (!(r9 === r6)) { block = 424; continue; }
            r6 = r8[7];
            if (!(r6 === r13)) { block = 424; continue; }
            r9 = r8[8];
            block = 481; continue;
          case 424:
            r6 = r26[15];
            r6 = Reflect.apply(r27, r2, [r6]);
            r10 = r6.selectionSummary;
            r6 = r14.files;
            r6 = Reflect.apply(r10, r2, [r6, r13]);
            r10 = r14.files;
            r0 = 6;
            r8[r0] = r10;
            r0 = 7;
            r8[r0] = r13;
            r0 = 8;
            r8[r0] = r6;
            r9 = r6;
          case 481:
            r6 = r8[9];
            if (!(r6 === r15)) { block = 514; continue; }
            r6 = r8[10];
            if (!(r6 === r9)) { block = 514; continue; }
            r6 = r8[11];
            if (!(r6 === r13)) { block = 514; continue; }
            r12 = r8[12];
            block = 699; continue;
          case 514:
            if (r15) { block = 539; continue; }
            r6 = r9.label;
            if (r6) { block = 534; continue; }
            r10 = "artifacts.packEmpty";
            r6 = Reflect.apply(r13, r2, [r10]);
          case 534:
            block = 668; continue;
          case 539:
            r10 = r15.total;
            if (!r10) { block = 558; continue; }
            r10 = r15.total;
            r0 = 0;
            if (r10 > r0) { block = 569; continue; }
          case 558:
            r10 = "artifacts.packing";
            r10 = Reflect.apply(r13, r2, [r10]);
            block = 665; continue;
          case 569:
            r18 = "artifacts.packing";
            r23 = Reflect.apply(r13, r2, [r18]);
            r20 = H.globalValue("Math");
            r19 = r20.min;
            r21 = H.globalValue("Math");
            r18 = r21.floor;
            r25 = r15.loaded;
            r24 = r15.total;
            r24 = r25 / r24;
            r0 = 100;
            r1 = r24 * r0;
            r18 = Reflect.apply(r18, r21, [r1]);
            r37 = Reflect.apply(r19, r20, [r0, r18]);
            r11 = H.globalValue("HermesInternal");
            r20 = r11.concat;
            r36 = "%";
            r38 = " ";
            r40 = "";
            r39 = r23;
            r10 = Reflect.apply(r20, r40, [r39, r38, r37, r36]);
          case 665:
            r6 = r10;
          case 668:
            r0 = 9;
            r8[r0] = r15;
            r0 = 10;
            r8[r0] = r9;
            r0 = 11;
            r8[r0] = r13;
            r0 = 12;
            r8[r0] = r6;
            r12 = r6;
          case 699:
            r6 = r14.available;
            r6 = r6.length;
            r0 = 0;
            r3 = r6 > r0;
            if (!r3) { block = 745; continue; }
            r6 = r14.files;
            r9 = r6.length;
            r6 = r14.available;
            r6 = r6.length;
            r3 = r9 === r6;
          case 745:
            r9 = r8[13];
            r6 = r17.menuBg;
            if (!(r9 === r6)) { block = 779; continue; }
            r9 = r8[14];
            r6 = r17.menuBorder;
            if (!(r9 === r6)) { block = 779; continue; }
            r11 = r8[15];
            block = 863; continue;
          case 779:
            r6 = r7[10];
            r9 = r6.bar;
            r6 = [];
            r6[0] = r9;
            r9 = {backgroundColor: null, borderColor: null};
            r10 = r17.menuBg;
            r9.backgroundColor = r10;
            r10 = r17.menuBorder;
            r9.borderColor = r10;
            r6[1] = r9;
            r9 = r17.menuBg;
            r1 = 13;
            r8[r1] = r9;
            r9 = r17.menuBorder;
            r1 = 14;
            r8[r1] = r9;
            r1 = 15;
            r8[r1] = r6;
            r11 = r6;
          case 863:
            r9 = r8[16];
            r6 = r17.text;
            if (!(r9 === r6)) { block = 882; continue; }
            r9 = r8[17];
            block = 940; continue;
          case 882:
            r6 = r7[10];
            r10 = r6.label;
            r6 = [];
            r6[0] = r10;
            r10 = {color: null};
            r18 = r17.text;
            r10.color = r18;
            r6[1] = r10;
            r10 = r17.text;
            r1 = 16;
            r8[r1] = r10;
            r1 = 17;
            r8[r1] = r6;
            r9 = r6;
          case 940:
            r6 = r8[18];
            if (!(r6 === r12)) { block = 962; continue; }
            r6 = r8[19];
            if (!(r6 === r9)) { block = 962; continue; }
            r10 = r8[20];
            block = 1028; continue;
          case 962:
            r6 = r7[6];
            r19 = r6.jsx;
            r6 = r7[5];
            r18 = r6.default;
            r6 = {style: null, numberOfLines: 1, children: null};
            r6.style = r9;
            r6.children = r12;
            r6 = Reflect.apply(r19, r2, [r18, r6]);
            r1 = 18;
            r8[r1] = r12;
            r1 = 19;
            r8[r1] = r9;
            r1 = 20;
            r8[r1] = r6;
            r10 = r6;
          case 1028:
            r6 = r8[21];
            if (!(r6 === r3)) { block = 1141; continue; }
            r9 = r8[22];
            r6 = r17.accent;
            if (!(r9 === r6)) { block = 1141; continue; }
            r9 = r8[23];
            r6 = r17.text;
            if (!(r9 === r6)) { block = 1141; continue; }
            r9 = r8[24];
            r6 = r17.textMuted;
            if (!(r9 === r6)) { block = 1141; continue; }
            r9 = r8[25];
            r6 = r17.white;
            if (!(r9 === r6)) { block = 1141; continue; }
            r6 = r8[26];
            if (!(r6 === r16)) { block = 1141; continue; }
            r6 = r8[27];
            if (!(r6 === r15)) { block = 1141; continue; }
            r9 = r8[28];
            r6 = r14.files;
            r6 = r6.length;
            if (!(r9 === r6)) { block = 1141; continue; }
            r6 = r8[29];
            if (!(r6 === r13)) { block = 1141; continue; }
            r9 = r8[30];
            block = 1903; continue;
          case 1141:
            r21 = r7[6];
            if (r15) { block = 1663; continue; }
            r19 = r21.jsxs;
            r18 = r21.Fragment;
            r6 = {children: null};
            r25 = r21.jsx;
            r23 = r7[4];
            r24 = r23.default;
            r20 = {accessibilityRole: "button", accessibilityLabel: null, disabled: null, style: null, onPress: null, children: null};
            r32 = "artifacts.selectAll";
            r29 = Reflect.apply(r13, r2, [r32]);
            r20.accessibilityLabel = r29;
            r20.disabled = r3;
            r29 = r7[8];
            r20.style = r29;
            r26 = r26[10];
            r26 = Reflect.apply(r27, r2, [r26]);
            r26 = r26.selectAllArtifacts;
            r20.onPress = r26;
            r31 = r21.jsx;
            r26 = r7[5];
            r29 = r26.default;
            r27 = {style: null, children: null};
            r30 = r7[10];
            r34 = r30.actionText;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r35 = r17.text;
            r34.color = r35;
            r33[1] = r34;
            r27.style = r33;
            r32 = Reflect.apply(r13, r2, [r32]);
            r27.children = r32;
            r27 = Reflect.apply(r31, r2, [r29, r27]);
            r20.children = r27;
            r24 = Reflect.apply(r25, r2, [r24, r20]);
            r20 = [];
            r20[0] = r24;
            r27 = r21.jsx;
            r25 = r23.default;
            r24 = {accessibilityRole: "button", accessibilityLabel: null, disabled: null, style: null, onPress: null, children: null};
            r29 = {count: null};
            r31 = r14.files;
            r31 = r31.length;
            r29.count = r31;
            r33 = "artifacts.pack";
            r29 = Reflect.apply(r13, r2, [r33, r29]);
            r24.accessibilityLabel = r29;
            r29 = r14.files;
            r29 = r29.length;
            r4 = r29 === r0;
            r24.disabled = r4;
            r28 = make28489(r28);
            r24.style = r28;
            r24.onPress = r16;
            r31 = r21.jsx;
            r29 = r26.default;
            r28 = {style: null, children: null};
            r34 = r30.primaryText;
            r32 = [];
            r32[0] = r34;
            r34 = {color: null};
            r35 = r17.white;
            r34.color = r35;
            r32[1] = r34;
            r28.style = r32;
            r32 = {count: null};
            r34 = r14.files;
            r34 = r34.length;
            r32.count = r34;
            r32 = Reflect.apply(r13, r2, [r33, r32]);
            r28.children = r32;
            r28 = Reflect.apply(r31, r2, [r29, r28]);
            r24.children = r28;
            r24 = Reflect.apply(r27, r2, [r25, r24]);
            r20[1] = r24;
            r25 = r21.jsx;
            r24 = r23.default;
            r23 = {accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r29 = "artifacts.deselect";
            r27 = Reflect.apply(r13, r2, [r29]);
            r23.accessibilityLabel = r27;
            r27 = r7[7];
            r23.style = r27;
            r23.onPress = r22;
            r28 = r21.jsx;
            r27 = r26.default;
            r26 = {style: null, children: null};
            r31 = r30.cancelText;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r17.textMuted;
            r31.color = r32;
            r30[1] = r31;
            r26.style = r30;
            r29 = Reflect.apply(r13, r2, [r29]);
            r26.children = r29;
            r26 = Reflect.apply(r28, r2, [r27, r26]);
            r23.children = r26;
            r23 = Reflect.apply(r25, r2, [r24, r23]);
            r20[2] = r23;
            r6.children = r20;
            r6 = Reflect.apply(r19, r2, [r18, r6]);
            block = 1798; continue;
          case 1663:
            r20 = r21.jsx;
            r18 = r7[4];
            r19 = r18.default;
            r18 = {accessibilityRole: "button", accessibilityLabel: null, style: null, onPress: null, children: null};
            r24 = "artifacts.cancelPack";
            r23 = Reflect.apply(r13, r2, [r24]);
            r18.accessibilityLabel = r23;
            r23 = r7[9];
            r18.style = r23;
            r18.onPress = r22;
            r23 = r21.jsx;
            r21 = r7[5];
            r22 = r21.default;
            r21 = {style: null, children: null};
            r25 = r7[10];
            r26 = r25.actionText;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r17.text;
            r26.color = r27;
            r25[1] = r26;
            r21.style = r25;
            r24 = Reflect.apply(r13, r2, [r24]);
            r21.children = r24;
            r21 = Reflect.apply(r23, r2, [r22, r21]);
            r18.children = r21;
            r6 = Reflect.apply(r20, r2, [r19, r18]);
          case 1798:
            r0 = 21;
            r8[r0] = r3;
            r18 = r17.accent;
            r0 = 22;
            r8[r0] = r18;
            r18 = r17.text;
            r0 = 23;
            r8[r0] = r18;
            r18 = r17.textMuted;
            r0 = 24;
            r8[r0] = r18;
            r17 = r17.white;
            r0 = 25;
            r8[r0] = r17;
            r0 = 26;
            r8[r0] = r16;
            r0 = 27;
            r8[r0] = r15;
            r14 = r14.files;
            r14 = r14.length;
            r0 = 28;
            r8[r0] = r14;
            r0 = 29;
            r8[r0] = r13;
            r0 = 30;
            r8[r0] = r6;
            r9 = r6;
          case 1903:
            r6 = r8[31];
            if (!(r6 === r12)) { block = 1941; continue; }
            r6 = r8[32];
            if (!(r6 === r11)) { block = 1941; continue; }
            r6 = r8[33];
            if (!(r6 === r10)) { block = 1941; continue; }
            r6 = r8[34];
            if (!(r6 === r9)) { block = 1941; continue; }
            r6 = r8[35];
            block = 2037; continue;
          case 1941:
            r13 = r7[6];
            r14 = r13.jsxs;
            r7 = r7[3];
            r13 = r7.View;
            r7 = {style: null, accessibilityRole: "toolbar", accessibilityLabel: null, children: null};
            r7.style = r11;
            r7.accessibilityLabel = r12;
            r15 = [];
            r15[0] = r10;
            r15[1] = r9;
            r7.children = r15;
            r7 = Reflect.apply(r14, r2, [r13, r7]);
            r0 = 31;
            r8[r0] = r12;
            r0 = 32;
            r8[r0] = r11;
            r0 = 33;
            r8[r0] = r10;
            r0 = 34;
            r8[r0] = r9;
            r0 = 35;
            r8[r0] = r7;
            r6 = r7;
          case 2037:
            return r6;
          case 2039:
            return r5;
        }
      }
    }, env);
  }

  // F17971 · _temp3
  function make17971(env) {
    return H.capture(function _temp3(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[10];
      r3 = r2.cancel;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F17972 · _temp2
  function make17972(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[10];
      r3 = r2.action;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F17973 · _temp
  function make17973(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[10];
      r3 = r2.action;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28487 · t1
  function make28487(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[6];
      r5 = r3.current;
      r1 = null;
      if (!(r5 == r1)) {
        r4 = r5.abort;
        r4 = Reflect.apply(r4, r5, []);
      }
      r3.current = r1;
      r2 = r2[5];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[10];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.exitArtifactSelection;
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F28488 · t2
  function make28488(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env;
      r3 = r2[4];
      r4 = r3.files;
      r3 = r4.slice;
      r9 = Reflect.apply(r3, r4, []);
      r3 = r9.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r6 = r2[6];
        r3 = r6.current;
        if (!(r3)) {
          r3 = env.p;
          r5 = r3[0];
          r4 = r3[1];
          r3 = r4[10];
          r1 = void 0;
          r3 = Reflect.apply(r5, r1, [r3]);
          r3 = r3.exitArtifactSelection;
          r3 = Reflect.apply(r3, r1, []);
          r3 = globalThis;
          r3 = H.globalValue("AbortController");
          r7 = void 0;
          r16 = r7;
          r3 = Reflect.construct(r3, []);
          r3 = H.isObject(r3) ? r3 : r7;
          r6.current = r3;
          r7 = r2[5];
          r6 = {loaded: 0, total: null};
          r6 = Reflect.apply(r7, r1, [r6]);
          r4 = r4[11];
          r4 = Reflect.apply(r5, r1, [r4]);
          r8 = r4.downloadArtifactArchive;
          r15 = r2[0];
          r14 = r2[1];
          r11 = r2[2];
          r10 = r3.signal;
          r12 = make34832(r2);
          r16 = void 0;
          r13 = r9;
          r5 = Reflect.apply(r8, r16, [r15, r14, r13, r12, r11, r10]);
          r4 = r5.then;
          r3 = make34833(r2);
          r4 = Reflect.apply(r4, r5, [r3]);
          r3 = r4.catch;
          r2 = make34834(r2);
          r2 = Reflect.apply(r3, r4, [r2]);
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28489 · style
  function make28489(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[10];
      r3 = r2.primary;
      r0 = [];
      r0[0] = r3;
      r3 = {backgroundColor: null};
      r4 = env;
      r4 = r4[3];
      r4 = r4.accent;
      r3.backgroundColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F34832
  function make34832(env) {
    return H.capture(function fn34832(arg1, arg2) {
      const value = env[5];
      const value2 = {loaded: null, total: null};
      value2.loaded = arg1;
      value2.total = arg2;
      return value(value2);
    }, env);
  }

  // F34833
  function make34833(env) {
    return H.capture(function fn34833() {
      const value = env[6];
      value.current = null;
      const value2 = env[5];
      value2(null);
      return void 0;
    }, env);
  }

  // F34834
  function make34834(env) {
    return H.capture(function fn34834(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r6 = arg1;
      r2 = r4[6];
      r1 = null;
      r2.current = r1;
      r2 = r4[5];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      r2 = env.p;
      r7 = r2[0];
      r5 = r2[1];
      r2 = r5[12];
      r2 = Reflect.apply(r7, r0, [r2]);
      r2 = r2.DeliverableCancelledError;
      r1 = r6 instanceof r2;
      if (!(r1)) {
        r2 = r5[13];
        r2 = Reflect.apply(r7, r0, [r2]);
        r3 = r2.showToast;
        r2 = {text: null, tone: "warn"};
        r5 = r5[14];
        r5 = Reflect.apply(r7, r0, [r5]);
        r5 = r5.errMsg;
        r4 = r4[2];
        r4 = Reflect.apply(r5, r0, [r6, r4]);
        r2.text = r4;
        r2 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      return r0;
    }, env);
  }

  return make2702(void 0);
};
