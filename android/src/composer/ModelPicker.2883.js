// Metro 2883 · ModelPicker
module.exports = function(H) {
  // F2884
  function make2884(env) {
    return H.capture(function module2883(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[15] = make18647(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18648(scope);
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
      const value9 = dependencies[2];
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
      const value18 = dependencies[0];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[0];
      const imported14 = metroRequire(value21);
      const get_default7 = imported14.default;
      const value22 = dependencies[9];
      const imported15 = metroRequire(value22);
      const value23 = Reflect.apply(get_default7, imported14, [imported15]);
      scope[9] = value23;
      const value24 = dependencies[0];
      const imported16 = metroRequire(value24);
      const get_default8 = imported16.default;
      const value25 = dependencies[10];
      const imported17 = metroRequire(value25);
      const value26 = Reflect.apply(get_default8, imported16, [imported17]);
      scope[10] = value26;
      const value27 = dependencies[0];
      const imported18 = metroRequire(value27);
      const get_default9 = imported18.default;
      const value28 = dependencies[11];
      const imported19 = metroRequire(value28);
      const value29 = Reflect.apply(get_default9, imported18, [imported19]);
      scope[11] = value29;
      const value30 = dependencies[12];
      const imported20 = metroRequire(value30);
      scope[12] = imported20;
      const get_default10 = value11.default;
      const get_createAnimatedComponent = get_default10.createAnimatedComponent;
      const get_default11 = value14.default;
      const value31 = Reflect.apply(get_createAnimatedComponent, get_default10, [get_default11]);
      scope[13] = value31;
      const value32 = {code: "(function ModelPickerTsx1(){let[measured,grow,fade]=this.__closure;return{height:measured.value*grow.value,opacity:fade.value};})"};
      scope[14] = value32;
      const value33 = {code: "(function ModelPickerTsx2(){let[selectedEffortIsOff,themeColors,interpolateColor,effortPosition,EFFORT_ENERGY_START]=this.__closure;return{color:selectedEffortIsOff?themeColors.textMuted:interpolateColor(effortPosition.value,[EFFORT_ENERGY_START,1],[themeColors.reasoningEffortLow,themeColors.reasoningEffortTextMax])};})"};
      scope[16] = value33;
      const value34 = {code: "(function ModelPickerTsx3(){let[selectedEffortIsOff,interpolate,effortPosition,EFFORT_ENERGY_START]=this.__closure;const energy=selectedEffortIsOff?0:interpolate(effortPosition.value,[EFFORT_ENERGY_START,1],[0,1],'clamp');return{opacity:0.16+0.34*energy,shadowOpacity:energy*0.5,shadowRadius:energy*16};})"};
      scope[17] = value34;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value35 = {layer: null, popup: null, card: null, loading: null, scroll: null, list: null, effortBlock: null, effortOutline: null, cell: null, cellLabel: null, cellValue: null, cellValueRow: null, cellValueName: null, teamLabelRow: null, teamRow: null, teamInfoButton: null, teamInfoButtonPressed: null, teamInfoPopoverWrap: null, teamInfoPopover: null, teamInfoText: null, teamSwitchPending: null, groupName: null, groupHeader: null, modelPane: null, searchRow: null, searchInput: null, searchClear: null, searchEye: null, hideClip: null, hideMeasure: null, hiddenCopy: null, option: null, optionCopy: null, optionNameRow: null, optionName: null, nameTag: null, optionDesc: null, check: null, empty: null};
      const value36 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 20};
      value35.layer = value36;
      const value37 = {flex: 1};
      value35.popup = value37;
      const value38 = {position: "absolute", borderWidth: 1, borderRadius: 12, borderCurve: "continuous", padding: 4, shadowColor: null, shadowOpacity: 0.25, shadowRadius: 16, shadowOffset: null, elevation: 12};
      const value39 = dependencies[31];
      const imported21 = metroRequire(value39);
      const get_ink = imported21.ink;
      const get_shadow = get_ink.shadow;
      value38.shadowColor = get_shadow;
      const value40 = {width: 0, height: 6};
      value38.shadowOffset = value40;
      value35.card = value38;
      const value41 = {alignItems: "center", justifyContent: "center", paddingVertical: 24};
      value35.loading = value41;
      const value42 = {maxHeight: 352};
      value35.scroll = value42;
      const value43 = {paddingBottom: 8};
      value35.list = value43;
      const value44 = {borderRadius: 10, borderWidth: 1};
      value35.effortBlock = value44;
      const value45 = {position: "absolute", left: 0, right: 0, top: 0, bottom: 0, borderRadius: 10, borderWidth: 1, shadowOffset: null, elevation: 3};
      const value46 = {width: 0, height: 0};
      value45.shadowOffset = value46;
      value35.effortOutline = value45;
      const value47 = {flexDirection: "row", alignItems: "center", gap: 8, minHeight: 40, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4};
      value35.cell = value47;
      const value48 = {color: null, flexShrink: 1, minWidth: 0};
      const value49 = dependencies[30];
      const imported22 = metroRequire(value49);
      const get_colors = imported22.colors;
      const get_text = get_colors.text;
      value48.color = get_text;
      const value50 = dependencies[32];
      const imported23 = metroRequire(value50);
      const get_TYPE_SCALE = imported23.TYPE_SCALE;
      const get_body = get_TYPE_SCALE.body;
      H.spread(value48, get_body);
      value35.cellLabel = value48;
      const value51 = {flex: 1, textAlign: "right", color: null, fontSize: 13, lineHeight: 20};
      const value52 = dependencies[30];
      const imported24 = metroRequire(value52);
      const get_colors2 = imported24.colors;
      const get_textMuted = get_colors2.textMuted;
      value51.color = get_textMuted;
      value35.cellValue = value51;
      const value53 = {flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 4, minWidth: 0};
      value35.cellValueRow = value53;
      const value54 = {flexShrink: 1, minWidth: 0, textAlign: "right", color: null, fontSize: 13, lineHeight: 20};
      const value55 = dependencies[30];
      const imported25 = metroRequire(value55);
      const get_colors3 = imported25.colors;
      const get_textMuted2 = get_colors3.textMuted;
      value54.color = get_textMuted2;
      value35.cellValueName = value54;
      const value56 = {flex: 1, flexDirection: "row", alignItems: "center", gap: 5, minWidth: 0};
      value35.teamLabelRow = value56;
      const value57 = {position: "relative"};
      value35.teamRow = value57;
      const value58 = {alignItems: "center", justifyContent: "center"};
      value35.teamInfoButton = value58;
      const value59 = {opacity: 0.5};
      value35.teamInfoButtonPressed = value59;
      const value60 = {position: "absolute", alignItems: "center"};
      value35.teamInfoPopoverWrap = value60;
      const value61 = {width: "100%", paddingVertical: 8, paddingHorizontal: 10, borderRadius: 10, borderCurve: "continuous", borderWidth: null, shadowColor: null, shadowOpacity: 0.24, shadowRadius: 12, shadowOffset: null, elevation: 6};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value61.borderWidth = get_hairlineWidth;
      const value62 = dependencies[31];
      const imported26 = metroRequire(value62);
      const get_ink2 = imported26.ink;
      const get_shadow2 = get_ink2.shadow;
      value61.shadowColor = get_shadow2;
      const value63 = {width: 0, height: 4};
      value61.shadowOffset = value63;
      value35.teamInfoPopover = value61;
      const value64 = {fontSize: 12, lineHeight: 18};
      value35.teamInfoText = value64;
      const value65 = {opacity: 0.5};
      value35.teamSwitchPending = value65;
      const value66 = {color: null, fontSize: 12, fontWeight: "500"};
      const value67 = dependencies[30];
      const imported27 = metroRequire(value67);
      const get_colors4 = imported27.colors;
      const get_textMuted3 = get_colors4.textMuted;
      value66.color = get_textMuted3;
      value35.groupName = value66;
      const value68 = {paddingHorizontal: 8, paddingVertical: 5};
      value35.groupHeader = value68;
      const value69 = {flexGrow: 0};
      value35.modelPane = value69;
      const value70 = {flexDirection: "row", alignItems: "center", height: 34, paddingHorizontal: 2};
      value35.searchRow = value70;
      const value71 = {flex: 1, fontSize: 14, paddingVertical: 0, paddingHorizontal: 4};
      value35.searchInput = value71;
      const value72 = {width: 24, height: 24, alignItems: "center", justifyContent: "center"};
      value35.searchClear = value72;
      const value73 = {width: 26, height: 24, alignItems: "center", justifyContent: "center"};
      value35.searchEye = value73;
      const value74 = {overflow: "hidden"};
      value35.hideClip = value74;
      const value75 = {position: "absolute", top: 0, left: 0, width: "100%"};
      value35.hideMeasure = value75;
      const value76 = {opacity: 0.58};
      value35.hiddenCopy = value76;
      const value77 = {flexDirection: "row", alignItems: "center", gap: 8, minHeight: 38, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 6};
      value35.option = value77;
      const value78 = {flex: 1, flexDirection: "column", minWidth: 0};
      value35.optionCopy = value78;
      const value79 = {flexDirection: "row", alignItems: "center", gap: 6, minWidth: 0};
      value35.optionNameRow = value79;
      const value80 = {color: null, fontSize: 14, fontWeight: "500", lineHeight: 20, flexShrink: 1, minWidth: 0};
      const value81 = dependencies[30];
      const imported28 = metroRequire(value81);
      const get_colors5 = imported28.colors;
      const get_text2 = get_colors5.text;
      value80.color = get_text2;
      value35.optionName = value80;
      const value82 = {fontSize: 11, lineHeight: 15, paddingHorizontal: 6, borderRadius: 6, borderCurve: "continuous"};
      value35.nameTag = value82;
      const value83 = {color: null, fontSize: 12, lineHeight: 18};
      const value84 = dependencies[30];
      const imported29 = metroRequire(value84);
      const get_colors6 = imported29.colors;
      const get_textMuted4 = get_colors6.textMuted;
      value83.color = get_textMuted4;
      value35.optionDesc = value83;
      const value85 = {width: 18, alignItems: "center", justifyContent: "center"};
      value35.check = value85;
      const value86 = {color: null, fontSize: 13, paddingHorizontal: 16, paddingVertical: 16};
      const value87 = dependencies[30];
      const imported30 = metroRequire(value87);
      const get_colors7 = imported30.colors;
      const get_textMuted5 = get_colors7.textMuted;
      value86.color = get_textMuted5;
      value35.empty = value86;
      const value88 = Reflect.apply(get_create, get_StyleSheet, [value35]);
      scope[18] = value88;
      return void 0;
    }, env);
  }

  // F18647 · HideableRow
  function make18647(env) {
    return H.capture(function HideableRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r6 = H.scope(env);
            r7 = arg1;
            r9 = r13[0];
            r8 = r13[1];
            r8 = r8[13];
            r4 = void 0;
            r8 = Reflect.apply(r9, r4, [r8]);
            r8 = r8.c;
            r0 = 19;
            r8 = Reflect.apply(r8, r4, [r0]);
            r14 = r7.open;
            r6[0] = r14;
            r20 = r7.animated;
            r6[1] = r20;
            r15 = r7.children;
            r7 = r13[5];
            r9 = r7.useSharedValue;
            r0 = 0;
            r9 = Reflect.apply(r9, r4, [r0]);
            r6[2] = r9;
            r10 = r7.useSharedValue;
            r1 = 0;
            if (!r14) { block = 99; continue; }
            r1 = 1;
          case 99:
            r16 = Reflect.apply(r10, r4, [r1]);
            r6[3] = r16;
            r10 = r7.useSharedValue;
            r1 = 0;
            if (!r14) { block = 121; continue; }
            r1 = 1;
          case 121:
            r10 = Reflect.apply(r10, r4, [r1]);
            r6[4] = r10;
            r11 = r13[3];
            r12 = r11.useRef;
            r12 = Reflect.apply(r12, r4, [r14]);
            r6[5] = r12;
            r12 = r8[0];
            if (!(r12 === r20)) { block = 190; continue; }
            r12 = r8[1];
            if (!(r12 === r10)) { block = 190; continue; }
            r12 = r8[2];
            if (!(r12 === r16)) { block = 190; continue; }
            r12 = r8[3];
            if (!(r12 === r14)) { block = 190; continue; }
            r17 = r8[4];
            r12 = r8[5];
            block = 260; continue;
          case 190:
            r18 = make29448(r6);
            r19 = [];
            r19[0] = r20;
            r19[1] = r10;
            r19[2] = r16;
            r19[3] = r14;
            r8[r0] = r20;
            r0 = 1;
            r8[r0] = r10;
            r0 = 2;
            r8[r0] = r16;
            r0 = 3;
            r8[r0] = r14;
            r0 = 4;
            r8[r0] = r18;
            r0 = 5;
            r8[r0] = r19;
            r12 = r19;
            r17 = r18;
          case 260:
            r11 = r11.useEffect;
            r11 = Reflect.apply(r11, r4, [r17, r12]);
            r11 = r7.useAnimatedStyle;
            r17 = r13[14];
            r12 = [];
            r12[0] = r17;
            r12[1] = r9;
            r12[2] = r16;
            r12[3] = r10;
            r10 = H.scope(null);
            r10[0] = r4;
            r10[1] = r4;
            r10[2] = r4;
            r20 = r12;
            r16 = H.begin(r20);
            r12 = r20;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r12 = r16;
            r3 = r12 === r4;
            r12 = void 0;
            if (r3) { block = 347; continue; }
            r12 = r17;
          case 347:
            r19 = void 0;
            if (r3) { block = 380; continue; }
            r17 = r20;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r5 = r18 === r4;
            r19 = void 0;
            r3 = r5;
            if (r5) { block = 380; continue; }
            r19 = r17;
            r3 = r5;
          case 380:
            r10[0] = r19;
            r18 = void 0;
            if (r3) { block = 417; continue; }
            r17 = r20;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r21 = r16;
            r5 = r21 === r4;
            r18 = void 0;
            r3 = r5;
            if (r5) { block = 417; continue; }
            r18 = r17;
            r3 = r5;
          case 417:
            r10[1] = r18;
            r17 = void 0;
            if (r3) { block = 451; continue; }
            step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
            r21 = r16;
            r5 = r21 === r4;
            r17 = void 0;
            r3 = r5;
            if (r5) { block = 451; continue; }
            r17 = r20;
            r3 = r5;
          case 451:
            r10[2] = r17;
            if (r3) { block = 461; continue; }
            H.close(r16, false);
          case 461:
            r10 = make35295(r10);
            r16 = [];
            r16[0] = r19;
            r16[1] = r18;
            r16[2] = r17;
            r10.__closure = r16;
            r0 = 12399133390482.0;
            r10.__workletHash = r0;
            r10.__initData = r12;
            r11 = Reflect.apply(r11, r4, [r10]);
            r10 = r8[6];
            if (!(r10 === r11)) { block = 529; continue; }
            r12 = r8[7];
            block = 568; continue;
          case 529:
            r10 = r13[18];
            r16 = r10.hideClip;
            r10 = [];
            r10[0] = r16;
            r10[1] = r11;
            r0 = 6;
            r8[r0] = r11;
            r0 = 7;
            r8[r0] = r10;
            r12 = r10;
          case 568:
            r11 = "none";
            if (!r14) { block = 579; continue; }
            r11 = "auto";
          case 579:
            r3 = !r14;
            r10 = "no-hide-descendants";
            if (!r14) { block = 595; continue; }
            r10 = "auto";
          case 595:
            r14 = r8[8];
            if (!(r14 === r9)) { block = 609; continue; }
            r14 = r8[9];
            block = 631; continue;
          case 609:
            r6 = make29449(r6);
            r0 = 8;
            r8[r0] = r9;
            r0 = 9;
            r8[r0] = r6;
            r14 = r6;
          case 631:
            r6 = r8[10];
            if (!(r6 === r15)) { block = 653; continue; }
            r6 = r8[11];
            if (!(r6 === r14)) { block = 653; continue; }
            r9 = r8[12];
            block = 733; continue;
          case 653:
            r6 = r13[12];
            r17 = r6.jsx;
            r6 = r13[4];
            r16 = r6.View;
            r6 = {collapsable: false, style: null, onLayout: null, children: null};
            r18 = r13[18];
            r18 = r18.hideMeasure;
            r6.style = r18;
            r6.onLayout = r14;
            r6.children = r15;
            r6 = Reflect.apply(r17, r4, [r16, r6]);
            r0 = 10;
            r8[r0] = r15;
            r0 = 11;
            r8[r0] = r14;
            r0 = 12;
            r8[r0] = r6;
            r9 = r6;
          case 733:
            r6 = r8[13];
            if (!(r6 === r12)) { block = 779; continue; }
            r6 = r8[14];
            if (!(r6 === r11)) { block = 779; continue; }
            r6 = r8[15];
            if (!(r6 === r3)) { block = 779; continue; }
            r6 = r8[16];
            if (!(r6 === r10)) { block = 779; continue; }
            r6 = r8[17];
            if (!(r6 === r9)) { block = 779; continue; }
            r6 = r8[18];
            block = 879; continue;
          case 779:
            r13 = r13[12];
            r14 = r13.jsx;
            r7 = r7.default;
            r13 = r7.View;
            r7 = {style: null, pointerEvents: null, accessibilityElementsHidden: null, importantForAccessibility: null, children: null};
            r7.style = r12;
            r7.pointerEvents = r11;
            r7.accessibilityElementsHidden = r3;
            r7.importantForAccessibility = r10;
            r7.children = r9;
            r7 = Reflect.apply(r14, r4, [r13, r7]);
            r0 = 13;
            r8[r0] = r12;
            r0 = 14;
            r8[r0] = r11;
            r0 = 15;
            r8[r0] = r3;
            r0 = 16;
            r8[r0] = r10;
            r0 = 17;
            r8[r0] = r9;
            r0 = 18;
            r8[r0] = r7;
            r6 = r7;
          case 879:
            return r6;
        }
      }
    }, env);
  }

  // F18648 · ModelPicker
  function make18648(env) {
    return H.capture(function ModelPicker(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r25 = env;
            r44 = H.scope(env);
            r10 = arg1;
            r24 = r10.visible;
            r44[0] = r24;
            r35 = r10.pane;
            r44[1] = r35;
            r41 = r10.loading;
            r15 = r10.groups;
            r77 = r10.vendors;
            r44[2] = r77;
            r11 = r10.nameTag;
            r44[3] = r11;
            r74 = r10.label;
            r75 = r10.labelBadge;
            r80 = r10.currentProviderId;
            r44[4] = r80;
            r59 = r10.currentModelId;
            r44[5] = r59;
            r79 = r10.currentVendor;
            r49 = r10.currentReasoning;
            r72 = r10.effectiveEffort;
            r44[6] = r72;
            r22 = r10.effortLabel;
            r73 = r10.effortChoices;
            r46 = r10.optionRows;
            r36 = r10.allGroups;
            r12 = r10.modelVisibility;
            r44[7] = r12;
            r16 = r10.onToggleModelHidden;
            r44[8] = r16;
            r17 = r10.onClose;
            r44[9] = r17;
            r11 = r10.onPaneChange;
            r44[10] = r11;
            r13 = r10.onPickModel;
            r44[11] = r13;
            r40 = r10.onPickEffort;
            r44[12] = r40;
            r13 = r10.onPickOption;
            r44[13] = r13;
            r23 = r10.bottomInset;
            r3 = void 0;
            if (!(r23 === r3)) { block = 242; continue; }
            r14 = r25[0];
            r13 = r25[1];
            r13 = r13[15];
            r13 = Reflect.apply(r14, r3, [r13]);
            r23 = r13.MODEL_PICKER_BOTTOM_INSET;
          case 242:
            r19 = r10.anchor;
            r50 = r10;
            r44[16] = r3;
            r44[17] = r3;
            r44[18] = r3;
            r44[19] = r3;
            r44[20] = r3;
            r44[21] = r3;
            r44[22] = r3;
            r44[23] = r3;
            r44[24] = r3;
            r44[25] = r3;
            r44[26] = r3;
            r44[27] = r3;
            r44[28] = r3;
            r44[29] = r3;
            r44[30] = r3;
            r44[31] = r3;
            r44[32] = r3;
            r44[33] = r3;
            r44[34] = r3;
            r44[35] = r3;
            r44[36] = r3;
            r63 = r25[0];
            r62 = r25[1];
            r10 = r62[16];
            r10 = Reflect.apply(r63, r3, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r3, []);
            r32 = r10.colors;
            r44[16] = r32;
            r10 = r62[17];
            r10 = Reflect.apply(r63, r3, [r10]);
            r10 = r10.useT;
            r29 = Reflect.apply(r10, r3, []);
            r52 = r25[3];
            r54 = H.pilot.codeexModelControls;
            r54 = Reflect.apply(r54, r3, [r50, r52, r29]);
            r47 = r54[0];
            r61 = r54[1];
            r44[14] = r61;
            r60 = r54[2];
            r53 = r54[3];
            r44[15] = r53;
            r29 = r54[4];
            r73 = r54[5];
            r49 = r54[6];
            r13 = r35.startsWith;
            r10 = "option:";
            r10 = Reflect.apply(r13, r35, [r10]);
            r51 = void 0;
            if (!r10) { block = 476; continue; }
            r13 = r46.find;
            r10 = make29450(r44);
            r51 = Reflect.apply(r13, r46, [r10]);
          case 476:
            r44[17] = r51;
            r10 = r62[18];
            r10 = Reflect.apply(r63, r3, [r10]);
            r10 = r10.useWindowSize;
            r10 = Reflect.apply(r10, r3, []);
            r21 = r10.width;
            r28 = r10.height;
            r10 = r62[15];
            r10 = Reflect.apply(r63, r3, [r10]);
            r10 = r10.modelPickerWidth;
            r27 = Reflect.apply(r10, r3, [r21]);
            r10 = r25[3];
            r13 = r10.useState;
            r2 = 0;
            r14 = Reflect.apply(r13, r3, [r2]);
            r18 = r14;
            r13 = H.begin(r18);
            r14 = r18;
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r20 = r13;
            r7 = r20 === r3;
            r31 = void 0;
            if (r7) { block = 573; continue; }
            r31 = r14;
          case 573:
            r14 = void 0;
            if (r7) { block = 603; continue; }
            step = H.next(r13); if (step) { r18 = step.value; } else { r13 = r18 = void 0; };
            r20 = r13;
            r6 = r20 === r3;
            r14 = void 0;
            r7 = r6;
            if (r6) { block = 603; continue; }
            r14 = r18;
            r7 = r6;
          case 603:
            r44[18] = r14;
            if (r7) { block = 613; continue; }
            H.close(r13, false);
          case 613:
            r18 = r10.useEffect;
            r14 = [];
            r13 = make29451(r44);
            r13 = Reflect.apply(r18, r3, [r13, r14]);
            r18 = r10.useEffect;
            r14 = [];
            r14[0] = r24;
            r13 = make29452(r44);
            r13 = Reflect.apply(r18, r3, [r13, r14]);
            r13 = r62[20];
            r13 = Reflect.apply(r63, r3, [r13]);
            r14 = r13.useAnchoredMenuPlacement;
            r7 = null;
            r13 = null;
            if (!r24) { block = 682; continue; }
            r13 = r19;
          case 682:
            r18 = Reflect.apply(r14, r3, [r13]);
            r14 = r18.layerRef;
            r13 = r18.onLayerLayout;
            r18 = r18.rects;
            r20 = r10.useRef;
            r20 = Reflect.apply(r20, r3, [r7]);
            r26 = r10.useRef;
            r26 = Reflect.apply(r26, r3, [r24]);
            if (!r24) { block = 742; continue; }
            r30 = r26.current;
            if (r30) { block = 742; continue; }
            r20.current = r7;
          case 742:
            if (!r18) { block = 751; continue; }
            r20.current = r18;
          case 751:
            r26.current = r24;
            if (!(r18 == r7)) { block = 766; continue; }
            r18 = r20.current;
          case 766:
            r20 = r62[15];
            r20 = Reflect.apply(r63, r3, [r20]);
            r26 = r20.modelPickerOverlayFrame;
            if (r18) { block = 824; continue; }
            r20 = globalThis;
            r30 = H.globalValue("Math");
            r20 = r30.max;
            r20 = Reflect.apply(r20, r30, [r2, r31]);
            r89 = r23 + r20;
            r93 = void 0;
            r92 = r21;
            r91 = r28;
            r90 = r27;
            r34 = Reflect.apply(r26, r93, [r92, r91, r90, r89]);
            block = 881; continue;
          case 824:
            r20 = r18.layer;
            r92 = r20.width;
            r20 = r18.layer;
            r91 = r20.height;
            r20 = r18.layer;
            r30 = r20.height;
            r20 = r18.anchor;
            r20 = r20.y;
            r89 = r30 - r20;
            r93 = void 0;
            r90 = r27;
            r34 = Reflect.apply(r26, r93, [r92, r91, r90, r89]);
          case 881:
            r9 = !r19;
            if (!r19) { block = 891; continue; }
            r9 = r18 !== r7;
          case 891:
            r18 = r62[15];
            r18 = Reflect.apply(r63, r3, [r18]);
            r19 = r18.modelPickerScrollMaxHeight;
            r18 = r34.maxHeight;
            r4 = false;
            r42 = Reflect.apply(r19, r3, [r18, r4]);
            r18 = r62[15];
            r18 = Reflect.apply(r63, r3, [r18]);
            r19 = r18.modelPickerScrollMaxHeight;
            r18 = r34.maxHeight;
            r6 = true;
            r43 = Reflect.apply(r19, r3, [r18, r6]);
            r18 = r10.useState;
            r81 = "";
            r20 = Reflect.apply(r18, r3, [r81]);
            r19 = r20;
            r18 = H.begin(r19);
            r20 = r19;
            step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
            r21 = r18;
            r6 = r21 === r3;
            r57 = void 0;
            if (r6) { block = 991; continue; }
            r57 = r20;
          case 991:
            r44[19] = r57;
            r84 = void 0;
            if (r6) { block = 1025; continue; }
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r20 = r18;
            r8 = r20 === r3;
            r84 = void 0;
            r6 = r8;
            if (r8) { block = 1025; continue; }
            r84 = r19;
            r6 = r8;
          case 1025:
            r44[20] = r84;
            if (r6) { block = 1035; continue; }
            H.close(r18, false);
          case 1035:
            r18 = r10.useState;
            r19 = Reflect.apply(r18, r3, [r4]);
            r20 = r19;
            r18 = H.begin(r20);
            r19 = r20;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r21 = r18;
            r6 = r21 === r3;
            r52 = void 0;
            if (r6) { block = 1073; continue; }
            r52 = r19;
          case 1073:
            r44[21] = r52;
            r19 = void 0;
            if (r6) { block = 1107; continue; }
            step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
            r21 = r18;
            r8 = r21 === r3;
            r19 = void 0;
            r6 = r8;
            if (r8) { block = 1107; continue; }
            r19 = r20;
            r6 = r8;
          case 1107:
            r44[22] = r19;
            if (r6) { block = 1117; continue; }
            H.close(r18, false);
          case 1117:
            r8 = r16 !== r3;
            if (!r8) { block = 1128; continue; }
            r8 = r36 !== r3;
          case 1128:
            r44[23] = r8;
            if (!(r36 == r7)) { block = 1139; continue; }
            r36 = r15;
          case 1139:
            r44[24] = r36;
            r18 = r10.useMemo;
            r16 = [];
            r16[0] = r8;
            r16[1] = r12;
            r15 = make29453(r44);
            r15 = Reflect.apply(r18, r3, [r15, r16]);
            r44[25] = r15;
            r16 = r10.useMemo;
            r15 = [];
            r15[0] = r8;
            r15[1] = r12;
            r12 = make29454(r44);
            r12 = Reflect.apply(r16, r3, [r12, r15]);
            r44[26] = r12;
            r12 = r62[21];
            r12 = Reflect.apply(r63, r3, [r12]);
            r12 = r12.useReduceMotionPreference;
            r12 = Reflect.apply(r12, r3, []);
            r6 = r8;
            if (!r6) { block = 1236; continue; }
            r6 = r12 === r4;
          case 1236:
            r44[27] = r6;
            r16 = r10.useMemo;
            r15 = [];
            r15[0] = r36;
            r12 = make29455(r44);
            r12 = Reflect.apply(r16, r3, [r12, r15]);
            r0 = 4;
            r6 = r12 > r0;
            r44[28] = r6;
            r16 = r10.useMemo;
            r15 = [];
            r15[0] = r36;
            r15[1] = r57;
            r15[2] = r6;
            r12 = make29456(r44);
            r12 = Reflect.apply(r16, r3, [r12, r15]);
            r16 = r12.some;
            r15 = make29457(r44);
            r45 = Reflect.apply(r16, r12, [r15]);
            r18 = r10.useEffect;
            r16 = [];
            r16[0] = r35;
            r16[1] = r6;
            r15 = make29458(r44);
            r15 = Reflect.apply(r18, r3, [r15, r16]);
            r18 = r10.useEffect;
            r16 = [];
            r16[0] = r24;
            r16[1] = r35;
            r15 = make29459(r44);
            r15 = Reflect.apply(r18, r3, [r15, r16]);
            r15 = r10.useState;
            r16 = Reflect.apply(r15, r3, [r4]);
            r18 = r16;
            r15 = H.begin(r18);
            r16 = r18;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r19 = r15;
            r4 = r19 === r3;
            r19 = void 0;
            if (r4) { block = 1416; continue; }
            r19 = r16;
          case 1416:
            r44[29] = r19;
            r16 = void 0;
            if (r4) { block = 1450; continue; }
            step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
            r20 = r15;
            r5 = r20 === r3;
            r16 = void 0;
            r4 = r5;
            if (r5) { block = 1450; continue; }
            r16 = r18;
            r4 = r5;
          case 1450:
            r44[30] = r16;
            if (r4) { block = 1460; continue; }
            H.close(r15, false);
          case 1460:
            r15 = r10.useState;
            r16 = Reflect.apply(r15, r3, [r7]);
            r18 = r16;
            r15 = H.begin(r18);
            r16 = r18;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r20 = r15;
            r4 = r20 === r3;
            r27 = void 0;
            if (r4) { block = 1498; continue; }
            r27 = r16;
          case 1498:
            r16 = void 0;
            if (r4) { block = 1528; continue; }
            step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
            r20 = r15;
            r5 = r20 === r3;
            r16 = void 0;
            r4 = r5;
            if (r5) { block = 1528; continue; }
            r16 = r18;
            r4 = r5;
          case 1528:
            r44[31] = r16;
            if (r4) { block = 1538; continue; }
            H.close(r15, false);
          case 1538:
            r15 = r10.useRef;
            r50 = Reflect.apply(r15, r3, [r7]);
            r44[32] = r50;
            r15 = r10.useState;
            r18 = Reflect.apply(r15, r3, []);
            r16 = r18;
            r15 = H.begin(r16);
            r18 = r16;
            step = H.next(r15); if (step) { r20 = step.value; } else { r15 = r20 = void 0; };
            r18 = r15;
            r4 = r18 === r3;
            r18 = void 0;
            if (r4) { block = 1589; continue; }
            r18 = r20;
          case 1589:
            r44[33] = r18;
            r70 = void 0;
            if (r4) { block = 1623; continue; }
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r20 = r15;
            r5 = r20 === r3;
            r70 = void 0;
            r4 = r5;
            if (r5) { block = 1623; continue; }
            r70 = r16;
            r4 = r5;
          case 1623:
            if (r4) { block = 1629; continue; }
            H.close(r15, false);
          case 1629:
            r4 = r18 == r7;
            r16 = void 0;
            if (r4) { block = 1643; continue; }
            r16 = r18.label;
          case 1643:
            if (!(r16 == r7)) { block = 1650; continue; }
            r16 = r22;
          case 1650:
            r76 = void 0;
            if (r16 === r3) { block = 1676; continue; }
            r15 = r62[23];
            r15 = Reflect.apply(r63, r3, [r15]);
            r15 = r15.reasoningEffortLabel;
            r76 = Reflect.apply(r15, r3, [r16]);
          case 1676:
            r16 = r73.findIndex;
            if (r18) { block = 1697; continue; }
            r15 = make29461(r44);
            r21 = Reflect.apply(r16, r73, [r15]);
            block = 1707; continue;
          case 1697:
            r15 = make29460(r44);
            r21 = Reflect.apply(r16, r73, [r15]);
          case 1707:
            r15 = r62[24];
            r15 = Reflect.apply(r63, r3, [r15]);
            r20 = r15.effortPctFromIndex;
            r31 = globalThis;
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r16 = Reflect.apply(r15, r16, [r2, r21]);
            r15 = r73.length;
            r16 = Reflect.apply(r20, r3, [r16, r15]);
            r15 = r62[24];
            r15 = Reflect.apply(r63, r3, [r15]);
            r15 = r15.isOffEffort;
            if (!(r18 == r7)) { block = 1797; continue; }
            r20 = void 0;
            if (r72 === r3) { block = 1794; continue; }
            r21 = {effort: null, label: null};
            r21.effort = r72;
            r21.label = r22;
            r20 = r21;
          case 1794:
            r18 = r20;
          case 1797:
            r64 = Reflect.apply(r15, r3, [r18]);
            r48 = r25[5];
            r15 = r48.useSharedValue;
            r71 = Reflect.apply(r15, r3, [r16]);
            r16 = r48.useAnimatedStyle;
            r15 = r25[16];
            r18 = [];
            r18[0] = r15;
            r18[1] = r64;
            r18[2] = r32;
            r15 = r48.interpolateColor;
            r18[3] = r15;
            r18[4] = r71;
            r15 = r62[24];
            r15 = Reflect.apply(r63, r3, [r15]);
            r15 = r15.EFFORT_ENERGY_START;
            r18[5] = r15;
            r15 = H.scope(null);
            r15[0] = r3;
            r15[1] = r3;
            r15[2] = r3;
            r15[3] = r3;
            r15[4] = r3;
            r33 = r18;
            r20 = H.begin(r33);
            r18 = r33;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r18 = r20;
            r4 = r18 === r3;
            r18 = void 0;
            if (r4) { block = 1929; continue; }
            r18 = r21;
          case 1929:
            r30 = void 0;
            if (r4) { block = 1962; continue; }
            r21 = r33;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r22 = r20;
            r5 = r22 === r3;
            r30 = void 0;
            r4 = r5;
            if (r5) { block = 1962; continue; }
            r30 = r21;
            r4 = r5;
          case 1962:
            r15[0] = r30;
            r26 = void 0;
            if (r4) { block = 1999; continue; }
            r21 = r33;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r22 = r20;
            r5 = r22 === r3;
            r26 = void 0;
            r4 = r5;
            if (r5) { block = 1999; continue; }
            r26 = r21;
            r4 = r5;
          case 1999:
            r15[1] = r26;
            r23 = void 0;
            if (r4) { block = 2036; continue; }
            r21 = r33;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r22 = r20;
            r5 = r22 === r3;
            r23 = void 0;
            r4 = r5;
            if (r5) { block = 2036; continue; }
            r23 = r21;
            r4 = r5;
          case 2036:
            r15[2] = r23;
            r22 = void 0;
            if (r4) { block = 2073; continue; }
            r21 = r33;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r37 = r20;
            r5 = r37 === r3;
            r22 = void 0;
            r4 = r5;
            if (r5) { block = 2073; continue; }
            r22 = r21;
            r4 = r5;
          case 2073:
            r15[3] = r22;
            r21 = void 0;
            if (r4) { block = 2107; continue; }
            step = H.next(r20); if (step) { r33 = step.value; } else { r20 = r33 = void 0; };
            r37 = r20;
            r5 = r37 === r3;
            r21 = void 0;
            r4 = r5;
            if (r5) { block = 2107; continue; }
            r21 = r33;
            r4 = r5;
          case 2107:
            r15[4] = r21;
            if (r4) { block = 2117; continue; }
            H.close(r20, false);
          case 2117:
            r15 = make35302(r15);
            r20 = [];
            r20[0] = r30;
            r20[1] = r26;
            r20[2] = r23;
            r20[3] = r22;
            r20[4] = r21;
            r15.__closure = r20;
            r1 = 16995475048384.0;
            r15.__workletHash = r1;
            r15.__initData = r18;
            r78 = Reflect.apply(r16, r3, [r15]);
            r16 = r48.useAnimatedStyle;
            r15 = r25[17];
            r18 = [];
            r18[0] = r15;
            r18[1] = r64;
            r15 = r48.interpolate;
            r18[2] = r15;
            r18[3] = r71;
            r15 = r62[24];
            r15 = Reflect.apply(r63, r3, [r15]);
            r15 = r15.EFFORT_ENERGY_START;
            r18[4] = r15;
            r15 = H.scope(null);
            r15[0] = r3;
            r15[1] = r3;
            r15[2] = r3;
            r15[3] = r3;
            r30 = r18;
            r20 = H.begin(r30);
            r18 = r30;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r18 = r20;
            r4 = r18 === r3;
            r18 = void 0;
            if (r4) { block = 2284; continue; }
            r18 = r21;
          case 2284:
            r26 = void 0;
            if (r4) { block = 2317; continue; }
            r21 = r30;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r22 = r20;
            r5 = r22 === r3;
            r26 = void 0;
            r4 = r5;
            if (r5) { block = 2317; continue; }
            r26 = r21;
            r4 = r5;
          case 2317:
            r15[0] = r26;
            r23 = void 0;
            if (r4) { block = 2354; continue; }
            r21 = r30;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r22 = r20;
            r5 = r22 === r3;
            r23 = void 0;
            r4 = r5;
            if (r5) { block = 2354; continue; }
            r23 = r21;
            r4 = r5;
          case 2354:
            r15[1] = r23;
            r22 = void 0;
            if (r4) { block = 2391; continue; }
            r21 = r30;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r33 = r20;
            r5 = r33 === r3;
            r22 = void 0;
            r4 = r5;
            if (r5) { block = 2391; continue; }
            r22 = r21;
            r4 = r5;
          case 2391:
            r15[2] = r22;
            r21 = void 0;
            if (r4) { block = 2425; continue; }
            step = H.next(r20); if (step) { r30 = step.value; } else { r20 = r30 = void 0; };
            r33 = r20;
            r5 = r33 === r3;
            r21 = void 0;
            r4 = r5;
            if (r5) { block = 2425; continue; }
            r21 = r30;
            r4 = r5;
          case 2425:
            r15[3] = r21;
            if (r4) { block = 2435; continue; }
            H.close(r20, false);
          case 2435:
            r15 = make35303(r15);
            r20 = [];
            r20[0] = r26;
            r20[1] = r23;
            r20[2] = r22;
            r20[3] = r21;
            r15.__closure = r20;
            r1 = 16914107946667.0;
            r15.__workletHash = r1;
            r15.__initData = r18;
            r68 = Reflect.apply(r16, r3, [r15]);
            r15 = r62[25];
            r15 = Reflect.apply(r63, r3, [r15]);
            r16 = r15.useMenuPresence;
            r15 = r24;
            if (!r15) { block = 2517; continue; }
            r15 = r9;
          case 2517:
            r67 = Reflect.apply(r16, r3, [r15]);
            r16 = r10.useCallback;
            r15 = [];
            r15[0] = r17;
            r15[1] = r11;
            r15[2] = r35;
            r15[3] = r19;
            r11 = make29462(r44);
            r21 = Reflect.apply(r16, r3, [r11, r15]);
            r15 = r10.useEffect;
            r11 = [];
            r11[0] = r24;
            r11[1] = r35;
            r10 = make29463(r44);
            r10 = Reflect.apply(r15, r3, [r10, r11]);
            r10 = r62[26];
            r10 = Reflect.apply(r63, r3, [r10]);
            r11 = r10.useHardwareBack;
            r10 = void 0;
            if (!r24) { block = 2609; continue; }
            r10 = r21;
          case 2609:
            r10 = Reflect.apply(r11, r3, [r10]);
            r10 = r62[27];
            r10 = Reflect.apply(r63, r3, [r10]);
            r10 = r10.useDrawerSwipeLock;
            r10 = Reflect.apply(r10, r3, [r24]);
            if (r24) { block = 2648; continue; }
            r10 = r67.mounted;
            if (r10) { block = 2648; continue; }
            return r7;
          case 2648:
            r55 = [];
            r44[34] = r55;
            r54 = [];
            r44[35] = r54;
            r10 = make29464(r44);
            r44[36] = r10;
            r11 = r12.forEach;
            r10 = make29465(r44);
            r10 = Reflect.apply(r11, r12, [r10]);
            r26 = r25[12];
            r12 = r26.jsxs;
            r22 = r25[4];
            r11 = r22.View;
            r10 = {ref: null, collapsable: false, onLayout: null, style: null, pointerEvents: "box-none", children: null};
            r10.ref = r14;
            r10.onLayout = r13;
            r30 = r25[18];
            r13 = r30.layer;
            r10.style = r13;
            r14 = null;
            if (!r9) { block = 2872; continue; }
            r13 = r67.mounted;
            r14 = null;
            if (!r13) { block = 2872; continue; }
            r16 = r26.jsx;
            r13 = r48.default;
            r15 = r13.View;
            r13 = {style: null, pointerEvents: null, children: null};
            r17 = r22.StyleSheet;
            r18 = r17.absoluteFill;
            r17 = [];
            r17[0] = r18;
            r18 = r67.backdropStyle;
            r17[1] = r18;
            r13.style = r17;
            r17 = "none";
            if (!r24) { block = 2822; continue; }
            r17 = "auto";
          case 2822:
            r13.pointerEvents = r17;
            r20 = r26.jsx;
            r17 = r62[29];
            r17 = Reflect.apply(r63, r3, [r17]);
            r18 = r17.ModalBackdrop;
            r17 = {onDismiss: null};
            r17.onDismiss = r21;
            r17 = Reflect.apply(r20, r3, [r18, r17]);
            r13.children = r17;
            r14 = Reflect.apply(r16, r3, [r15, r13]);
          case 2872:
            r13 = [];
            r13[0] = r14;
            r16 = r26.jsxs;
            r15 = r22.View;
            r14 = {style: null, pointerEvents: "box-none", children: null};
            r17 = r30.popup;
            r14.style = r17;
            r18 = null;
            if (!r9) { block = 5933; continue; }
            r17 = r67.mounted;
            r18 = null;
            if (!r17) { block = 5933; continue; }
            r21 = r26.jsx;
            r17 = r48.default;
            r20 = r17.View;
            r17 = {style: null, pointerEvents: null, children: null};
            r33 = r30.card;
            r23 = [];
            r23[0] = r33;
            r33 = {backgroundColor: null, borderColor: null, width: null, right: null, bottom: null, maxHeight: null};
            r37 = r32.menuBg;
            r33.backgroundColor = r37;
            r37 = r32.border;
            r33.borderColor = r37;
            r37 = r34.width;
            r33.width = r37;
            r37 = r34.right;
            r33.right = r37;
            r37 = r34.bottom;
            r33.bottom = r37;
            r37 = r34.maxHeight;
            r33.maxHeight = r37;
            r23[1] = r33;
            r33 = r67.contentStyle;
            r23[2] = r33;
            r33 = r67.shadowOffStyle;
            r23[3] = r33;
            r17.style = r23;
            r23 = "none";
            if (!r24) { block = 3071; continue; }
            r23 = "auto";
          case 3071:
            r17.pointerEvents = r23;
            r33 = r26.jsx;
            r23 = r62[25];
            r23 = Reflect.apply(r63, r3, [r23]);
            r24 = r23.SpringMount;
            r37 = "root";
            r9 = r35 === r37;
            r1 = 10;
            if (!r9) { block = 3111; continue; }
            r1 = 0;
          case 3111:
            r23 = {fromX: null, fade: null, preset: "control", children: null};
            r23.fromX = r1;
            r4 = r35 !== r37;
            r23.fade = r4;
            if (r9) { block = 4287; continue; }
            r37 = "effort";
            if (r35 === r37) { block = 4101; continue; }
            if (r51) { block = 3976; continue; }
            if (!r41) { block = 3171; continue; }
            r36 = r36.length;
            if (r36 === r2) { block = 3888; continue; }
          case 3171:
            r38 = r26.jsxs;
            r37 = r22.View;
            r36 = {style: null, children: null};
            r39 = r30.modelPane;
            r36.style = r39;
            if (r6) { block = 3208; continue; }
            r56 = null;
            if (!r8) { block = 3668; continue; }
          case 3208:
            r65 = r26.jsxs;
            r58 = r22.View;
            r39 = {style: null, children: null};
            r66 = r30.searchRow;
            r39.style = r66;
            r83 = r26.jsx;
            if (r6) { block = 3271; continue; }
            r69 = r22.View;
            r66 = {style: null};
            r82 = r30.searchInput;
            r66.style = r82;
            r69 = Reflect.apply(r83, r3, [r69, r66]);
            block = 3363; continue;
          case 3271:
            r66 = r25[7];
            r82 = r66.default;
            r66 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoCapitalize: "none", autoCorrect: false, returnKeyType: "search"};
            r86 = r30.searchInput;
            r85 = [];
            r85[0] = r86;
            r86 = {color: null};
            r87 = r32.text;
            r86.color = r87;
            r85[1] = r86;
            r66.style = r85;
            r66.value = r57;
            r66.onChangeText = r84;
            r84 = "models.picker.search";
            r84 = Reflect.apply(r29, r3, [r84]);
            r66.placeholder = r84;
            r84 = r32.placeholder;
            r66.placeholderTextColor = r84;
            r69 = Reflect.apply(r83, r3, [r82, r66]);
          case 3363:
            r66 = [];
            r66[0] = r69;
            r69 = null;
            if (r57 === r81) { block = 3488; continue; }
            r83 = r26.jsx;
            r81 = r25[2];
            r82 = r81.default;
            r81 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, activeOpacity: 0.6, children: null};
            r84 = r30.searchClear;
            r81.style = r84;
            r84 = make29477(r44);
            r81.onPress = r84;
            r84 = "models.picker.clear";
            r84 = Reflect.apply(r29, r3, [r84]);
            r81.accessibilityLabel = r84;
            r86 = r26.jsx;
            r84 = r62[28];
            r84 = Reflect.apply(r63, r3, [r84]);
            r85 = r84.IconCloseOutline16;
            r84 = {size: 16, color: null};
            r87 = r32.textSecondary;
            r84.color = r87;
            r84 = Reflect.apply(r86, r3, [r85, r84]);
            r81.children = r84;
            r69 = Reflect.apply(r83, r3, [r82, r81]);
          case 3488:
            r66[1] = r69;
            r69 = null;
            if (!r8) { block = 3654; continue; }
            r83 = r26.jsx;
            r81 = r25[2];
            r82 = r81.default;
            r81 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, activeOpacity: 0.6, children: null};
            r84 = r30.searchEye;
            r81.style = r84;
            r84 = make29478(r44);
            r81.onPress = r84;
            r84 = "models.picker.showHidden";
            if (!r52) { block = 3554; continue; }
            r84 = "models.picker.hideHidden";
          case 3554:
            r84 = Reflect.apply(r29, r3, [r84]);
            r81.accessibilityLabel = r84;
            r87 = r26.jsx;
            r84 = r62[28];
            r85 = Reflect.apply(r63, r3, [r84]);
            if (r52) { block = 3613; continue; }
            r86 = r85.IconEyeOutline16;
            r84 = {size: 16, color: null};
            r88 = r32.textSecondary;
            r84.color = r88;
            r84 = Reflect.apply(r87, r3, [r86, r84]);
            block = 3644; continue;
          case 3613:
            r86 = r85.IconEyeClosedOutline16;
            r85 = {size: 16, color: null};
            r88 = r32.textSecondary;
            r85.color = r88;
            r84 = Reflect.apply(r87, r3, [r86, r85]);
          case 3644:
            r81.children = r84;
            r69 = Reflect.apply(r83, r3, [r82, r81]);
          case 3654:
            r66[2] = r69;
            r39.children = r66;
            r56 = Reflect.apply(r65, r3, [r58, r39]);
          case 3668:
            r39 = [];
            r39[0] = r56;
            if (r52) { block = 3786; continue; }
            if (r45) { block = 3786; continue; }
            if (r41) { block = 3786; continue; }
            r52 = r26.jsx;
            r41 = r25[6];
            r45 = r41.default;
            r41 = {style: null, children: null};
            r58 = r30.empty;
            r56 = [];
            r56[0] = r58;
            r58 = {color: null};
            r65 = r32.textMuted;
            r58.color = r65;
            r56[1] = r58;
            r41.style = r56;
            r56 = r57.trim;
            r56 = Reflect.apply(r56, r57, []);
            if (r56) { block = 3765; continue; }
            r56 = "models.picker.empty";
            r56 = Reflect.apply(r29, r3, [r56]);
            block = 3774; continue;
          case 3765:
            r57 = "models.picker.noMatch";
            r56 = Reflect.apply(r29, r3, [r57]);
          case 3774:
            r41.children = r56;
            r41 = Reflect.apply(r52, r3, [r45, r41]);
            block = 3872; continue;
          case 3786:
            r52 = r26.jsx;
            r45 = r22.ScrollView;
            r57 = r30.scroll;
            r56 = [];
            r56[0] = r57;
            r58 = r42;
            if (!r6) { block = 3820; continue; }
            r58 = r43;
          case 3820:
            r43 = {style: null, contentContainerStyle: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "always", stickyHeaderIndices: null, children: null};
            r57 = {maxHeight: null};
            r57.maxHeight = r58;
            r56[1] = r57;
            r43.style = r56;
            r56 = r30.list;
            r43.contentContainerStyle = r56;
            r43.stickyHeaderIndices = r55;
            r43.children = r54;
            r41 = Reflect.apply(r52, r3, [r45, r43]);
          case 3872:
            r39[1] = r41;
            r36.children = r39;
            r36 = Reflect.apply(r38, r3, [r37, r36]);
            block = 3974; continue;
          case 3888:
            r39 = r26.jsx;
            r38 = r22.View;
            r37 = {style: null, children: null};
            r41 = r30.loading;
            r37.style = r41;
            r45 = r26.jsx;
            r43 = r22.ActivityIndicator;
            r41 = {color: null, size: "small"};
            r52 = r62[30];
            r52 = Reflect.apply(r63, r3, [r52]);
            r52 = r52.colors;
            r52 = r52.primary;
            r41.color = r52;
            r41 = Reflect.apply(r45, r3, [r43, r41]);
            r37.children = r41;
            r36 = Reflect.apply(r39, r3, [r38, r37]);
          case 3974:
            block = 4096; continue;
          case 3976:
            r39 = r26.jsx;
            r38 = r22.ScrollView;
            r37 = {style: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "always", children: null};
            r43 = r30.scroll;
            r41 = [];
            r41[0] = r43;
            r43 = {maxHeight: null};
            r43.maxHeight = r42;
            r41[1] = r43;
            r37.style = r41;
            r45 = r26.jsx;
            r43 = r22.View;
            r41 = {style: null, children: null};
            r52 = r30.list;
            r41.style = r52;
            r54 = r51.choices;
            r52 = r54.map;
            r51 = make29476(r44);
            r51 = Reflect.apply(r52, r54, [r51]);
            r41.children = r51;
            r41 = Reflect.apply(r45, r3, [r43, r41]);
            r37.children = r41;
            r36 = Reflect.apply(r39, r3, [r38, r37]);
          case 4096:
            block = 4282; continue;
          case 4101:
            r39 = r26.jsx;
            r37 = r25[10];
            r38 = r37.default;
            r37 = {choices: null, selectedEffort: null, position: null, textColor: null, mutedColor: null, trackColor: null, lowColor: null, highColor: null, maxColor: null, glowColor: null, starColor: null, energyColors: null, shadowOff: null, onSelect: null};
            r37.choices = r73;
            r37.selectedEffort = r72;
            r37.position = r71;
            r41 = r32.text;
            r37.textColor = r41;
            r41 = r32.textMuted;
            r37.mutedColor = r41;
            r41 = r32.border;
            r37.trackColor = r41;
            r41 = r32.reasoningEffortLow;
            r37.lowColor = r41;
            r41 = r32.reasoningEffortHigh;
            r37.highColor = r41;
            r41 = r32.reasoningEffortMax;
            r37.maxColor = r41;
            r41 = r32.reasoningEffortGlow;
            r37.glowColor = r41;
            r41 = r32.reasoningEffortStar;
            r37.starColor = r41;
            r43 = r32.reasoningEnergyStart;
            r41 = [];
            r41[0] = r43;
            r43 = r32.reasoningEnergyMid;
            r41[1] = r43;
            r43 = r32.reasoningEnergyHigh;
            r41[2] = r43;
            r43 = r32.reasoningEnergyEnd;
            r41[3] = r43;
            r37.energyColors = r41;
            r41 = r67.shadowOffStyle;
            r37.shadowOff = r41;
            r37.onSelect = r40;
            r36 = Reflect.apply(r39, r3, [r38, r37]);
          case 4282:
            block = 5912; continue;
          case 4287:
            r39 = r26.jsx;
            r38 = r22.ScrollView;
            r37 = {style: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "always", onScrollBeginDrag: null, children: null};
            r41 = r30.scroll;
            r40 = [];
            r40[0] = r41;
            r41 = {maxHeight: null};
            r41.maxHeight = r42;
            r40[1] = r41;
            r37.style = r40;
            r40 = make29466(r44);
            r37.onScrollBeginDrag = r40;
            r42 = r26.jsxs;
            r41 = r22.View;
            r40 = {style: null, children: null};
            r43 = r30.list;
            r40.style = r43;
            r51 = r26.jsxs;
            r57 = r25[2];
            r45 = r57.default;
            r43 = {style: null, onPress: null, children: null};
            r52 = r30.cell;
            r43.style = r52;
            r52 = make29467(r44);
            r43.onPress = r52;
            r55 = r26.jsx;
            r56 = r25[6];
            r54 = r56.default;
            r52 = {style: null, children: null};
            r65 = r30.cellLabel;
            r58 = [];
            r58[0] = r65;
            r65 = {color: null};
            r66 = r32.text;
            r65.color = r66;
            r58[1] = r65;
            r52.style = r58;
            r58 = "models.picker.model";
            r58 = Reflect.apply(r29, r3, [r58]);
            r52.children = r58;
            r54 = Reflect.apply(r55, r3, [r54, r52]);
            r52 = [];
            r52[0] = r54;
            r58 = r26.jsxs;
            r55 = r22.View;
            r54 = {style: null, children: null};
            r65 = r30.cellValueRow;
            r54.style = r65;
            r65 = null;
            if (!r80) { block = 4584; continue; }
            r65 = null;
            if (!r59) { block = 4584; continue; }
            r69 = r26.jsx;
            r59 = r25[9];
            r66 = r59.default;
            r59 = {provider: null, modelName: null, vendor: null, vendors: null};
            r59.provider = r80;
            r59.modelName = r74;
            r59.vendor = r79;
            r59.vendors = r77;
            r65 = Reflect.apply(r69, r3, [r66, r59]);
          case 4584:
            r59 = [];
            r59[0] = r65;
            r69 = r26.jsx;
            r66 = r56.default;
            r65 = {style: null, numberOfLines: 1, children: null};
            r79 = r30.cellValueName;
            r77 = [];
            r77[0] = r79;
            r79 = {color: null};
            r80 = r32.textMuted;
            r79.color = r80;
            r77[1] = r79;
            r65.style = r77;
            r65.children = r74;
            r65 = Reflect.apply(r69, r3, [r66, r65]);
            r59[1] = r65;
            r65 = null;
            if (!r75) { block = 4698; continue; }
            r74 = r26.jsx;
            r66 = r25[8];
            r69 = r66.default;
            r66 = {label: null};
            r66.label = r75;
            r65 = Reflect.apply(r74, r3, [r69, r66]);
          case 4698:
            r59[2] = r65;
            r54.children = r59;
            r54 = Reflect.apply(r58, r3, [r55, r54]);
            r52[1] = r54;
            r58 = r26.jsx;
            r54 = r62[28];
            r54 = Reflect.apply(r63, r3, [r54]);
            r55 = r54.IconChevronRightOutline14;
            r54 = {size: 14, color: null};
            r59 = r32.textSecondary;
            r54.color = r59;
            r54 = Reflect.apply(r58, r3, [r55, r54]);
            r52[2] = r54;
            r43.children = r52;
            r45 = Reflect.apply(r51, r3, [r45, r43]);
            r43 = [];
            r43[0] = r45;
            r45 = null;
            if (r49 === r3) { block = 5374; continue; }
            r51 = r26.jsx;
            r49 = r26.Fragment;
            r55 = r26.jsxs;
            r54 = r22.View;
            r52 = {style: null, children: null};
            r59 = r30.effortBlock;
            r58 = [];
            r58[0] = r59;
            r59 = {borderColor: null};
            r65 = r32.menuBg;
            r59.borderColor = r65;
            r58[1] = r59;
            r52.style = r58;
            r65 = r26.jsxs;
            r59 = r22.View;
            r58 = {style: null, children: null};
            r66 = r30.cell;
            r58.style = r66;
            r74 = r26.jsx;
            r69 = r56.default;
            r66 = {style: null, children: null};
            r77 = r30.cellLabel;
            r75 = [];
            r75[0] = r77;
            r77 = {color: null};
            r79 = r32.text;
            r77.color = r79;
            r75[1] = r77;
            r66.style = r75;
            r75 = "models.picker.effort";
            r75 = Reflect.apply(r29, r3, [r75]);
            r66.children = r75;
            r69 = Reflect.apply(r74, r3, [r69, r66]);
            r66 = [];
            r66[0] = r69;
            r75 = r26.jsx;
            r74 = r25[13];
            r69 = {style: null, numberOfLines: 1, children: null};
            r79 = r30.cellValue;
            r77 = [];
            r77[0] = r79;
            r77[1] = r78;
            r69.style = r77;
            r69.children = r76;
            r69 = Reflect.apply(r75, r3, [r74, r69]);
            r66[1] = r69;
            r58.children = r66;
            r59 = Reflect.apply(r65, r3, [r59, r58]);
            r58 = [];
            r58[0] = r59;
            r59 = r73.length;
            r6 = r59 > r2;
            r59 = null;
            if (!r6) { block = 5242; continue; }
            r69 = r26.jsx;
            r65 = r25[10];
            r66 = r65.default;
            r65 = {choices: null, selectedEffort: null, position: null, textColor: null, mutedColor: null, trackColor: null, lowColor: null, highColor: null, maxColor: null, glowColor: null, starColor: null, energyColors: null, showHeading: false, shadowOff: null, onPreview: null, onSelect: null};
            r65.choices = r73;
            r65.selectedEffort = r72;
            r65.position = r71;
            r71 = r32.text;
            r65.textColor = r71;
            r71 = r32.textMuted;
            r65.mutedColor = r71;
            r71 = r32.border;
            r65.trackColor = r71;
            r71 = r32.reasoningEffortLow;
            r65.lowColor = r71;
            r71 = r32.reasoningEffortHigh;
            r65.highColor = r71;
            r71 = r32.reasoningEffortMax;
            r65.maxColor = r71;
            r71 = r32.reasoningEffortGlow;
            r65.glowColor = r71;
            r71 = r32.reasoningEffortStar;
            r65.starColor = r71;
            r72 = r32.reasoningEnergyStart;
            r71 = [];
            r71[0] = r72;
            r72 = r32.reasoningEnergyMid;
            r71[1] = r72;
            r72 = r32.reasoningEnergyHigh;
            r71[2] = r72;
            r72 = r32.reasoningEnergyEnd;
            r71[3] = r72;
            r65.energyColors = r71;
            r71 = r67.shadowOffStyle;
            r65.shadowOff = r71;
            r65.onPreview = r70;
            r70 = make29468(r44);
            r65.onSelect = r70;
            r59 = Reflect.apply(r69, r3, [r66, r65]);
          case 5242:
            r58[1] = r59;
            r59 = null;
            if (r64) { block = 5344; continue; }
            r65 = r26.jsx;
            r48 = r48.default;
            r64 = r48.View;
            r48 = {pointerEvents: "none", style: null};
            r69 = r30.effortOutline;
            r66 = [];
            r66[0] = r69;
            r69 = {borderColor: null, shadowColor: null};
            r70 = r32.reasoningEffortGlow;
            r69.borderColor = r70;
            r70 = r32.reasoningEffortGlow;
            r69.shadowColor = r70;
            r66[1] = r69;
            r66[2] = r68;
            r67 = r67.shadowOffStyle;
            r66[3] = r67;
            r48.style = r66;
            r59 = Reflect.apply(r65, r3, [r64, r48]);
          case 5344:
            r48 = {children: null};
            r58[2] = r59;
            r52.children = r58;
            r52 = Reflect.apply(r55, r3, [r54, r52]);
            r48.children = r52;
            r45 = Reflect.apply(r51, r3, [r49, r48]);
          case 5374:
            r43[1] = r45;
            r45 = null;
            if (!r47) { block = 5869; continue; }
            r49 = r26.jsx;
            r48 = r22.View;
            r47 = {ref: null, style: null, children: null};
            r47.ref = r50;
            r50 = r30.teamRow;
            r47.style = r50;
            r52 = r26.jsxs;
            r51 = r57.default;
            r50 = {style: null, onPress: null, disabled: null, feedbackDisabled: null, accessibilityRole: "switch", accessibilityState: null, accessibilityLabel: null, children: null};
            r54 = r30.cell;
            r50.style = r54;
            r54 = make29469(r44);
            r50.onPress = r54;
            r50.disabled = r60;
            r6 = !r53;
            r50.feedbackDisabled = r6;
            r53 = {checked: null, disabled: null};
            r53.checked = r61;
            r53.disabled = r60;
            r50.accessibilityState = r53;
            r64 = "models.picker.team";
            r53 = Reflect.apply(r29, r3, [r64]);
            r50.accessibilityLabel = r53;
            r55 = r26.jsxs;
            r54 = r22.View;
            r53 = {style: null, children: null};
            r58 = r30.teamLabelRow;
            r53.style = r58;
            r59 = r26.jsx;
            r58 = r56.default;
            r56 = {style: null, numberOfLines: 1, children: null};
            r66 = r30.cellLabel;
            r65 = [];
            r65[0] = r66;
            r66 = {color: null};
            r67 = r32.text;
            r66.color = r67;
            r65[1] = r66;
            r56.style = r65;
            r64 = Reflect.apply(r29, r3, [r64]);
            r56.children = r64;
            r58 = Reflect.apply(r59, r3, [r58, r56]);
            r56 = [];
            r56[0] = r58;
            r59 = r26.jsx;
            r58 = r57.default;
            r57 = {onPressIn: null, onPressOut: null, onPress: null, hitSlop: 10, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r64 = make29470(r3);
            r57.onPressIn = r64;
            r64 = make29471(r3);
            r57.onPressOut = r64;
            r64 = make29472(r44);
            r57.onPress = r64;
            r64 = "models.picker.teamInfoLabel";
            r64 = Reflect.apply(r29, r3, [r64]);
            r57.accessibilityLabel = r64;
            r64 = make29473(r25);
            r57.style = r64;
            r64 = r26.jsx;
            r62 = r62[28];
            r62 = Reflect.apply(r63, r3, [r62]);
            r63 = r62.IconInfoOutline16;
            r62 = {size: 13, color: null};
            r65 = r32.textMuted;
            r62.color = r65;
            r62 = Reflect.apply(r64, r3, [r63, r62]);
            r57.children = r62;
            r57 = Reflect.apply(r59, r3, [r58, r57]);
            r56[1] = r57;
            r53.children = r56;
            r54 = Reflect.apply(r55, r3, [r54, r53]);
            r53 = [];
            r53[0] = r54;
            r56 = r26.jsx;
            r55 = r22.View;
            r57 = void 0;
            if (!r60) { block = 5774; continue; }
            r57 = r30.teamSwitchPending;
          case 5774:
            r54 = {pointerEvents: "none", style: null, children: null};
            r54.style = r57;
            r59 = r26.jsx;
            r57 = r25[11];
            r58 = r57.default;
            r57 = {compact: true, value: null, onValueChange: null, disabled: null};
            r57.value = r61;
            r61 = make29474(r3);
            r57.onValueChange = r61;
            r57.disabled = r60;
            r57 = Reflect.apply(r59, r3, [r58, r57]);
            r54.children = r57;
            r54 = Reflect.apply(r56, r3, [r55, r54]);
            r53[1] = r54;
            r50.children = r53;
            r50 = Reflect.apply(r52, r3, [r51, r50]);
            r47.children = r50;
            r45 = Reflect.apply(r49, r3, [r48, r47]);
          case 5869:
            r43[2] = r45;
            r45 = r46.map;
            r44 = make29475(r44);
            r44 = Reflect.apply(r45, r46, [r44]);
            r43[3] = r44;
            r40.children = r43;
            r40 = Reflect.apply(r42, r3, [r41, r40]);
            r37.children = r40;
            r36 = Reflect.apply(r39, r3, [r38, r37]);
          case 5912:
            r23.children = r36;
            r23 = Reflect.apply(r33, r3, [r24, r23, r35]);
            r17.children = r23;
            r18 = Reflect.apply(r21, r3, [r20, r17]);
          case 5933:
            r17 = [];
            r17[0] = r18;
            r18 = null;
            if (!r19) { block = 6252; continue; }
            r18 = null;
            if (r27 === r18) { block = 6252; continue; }
            r21 = r26.jsx;
            r20 = r22.View;
            r19 = {pointerEvents: "box-none", style: null, children: null};
            r24 = r30.teamInfoPopoverWrap;
            r23 = [];
            r23[0] = r24;
            r24 = {right: null, width: null, bottom: null};
            r33 = r34.right;
            r33 = r33 + r0;
            r24.right = r33;
            r33 = H.globalValue("Math");
            r31 = r33.max;
            r34 = r34.width;
            r0 = 8;
            r0 = r34 - r0;
            r31 = Reflect.apply(r31, r33, [r2, r0]);
            r24.width = r31;
            r27 = r28 - r27;
            r0 = 6;
            r0 = r27 + r0;
            r24.bottom = r0;
            r23[1] = r24;
            r19.style = r23;
            r24 = r26.jsx;
            r23 = r22.TouchableOpacity;
            r22 = {activeOpacity: 1, onPress: null, accessibilityLabel: null, style: null, children: null};
            r27 = make29479(r3);
            r22.onPress = r27;
            r28 = "models.picker.teamInfo";
            r27 = Reflect.apply(r29, r3, [r28]);
            r22.accessibilityLabel = r27;
            r31 = r30.teamInfoPopover;
            r27 = [];
            r27[0] = r31;
            r31 = {backgroundColor: null, borderColor: null};
            r33 = r32.surface;
            r31.backgroundColor = r33;
            r33 = r32.border;
            r31.borderColor = r33;
            r27[1] = r31;
            r22.style = r27;
            r27 = r26.jsx;
            r25 = r25[6];
            r26 = r25.default;
            r25 = {style: null, children: null};
            r31 = r30.teamInfoText;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r32.textSecondary;
            r31.color = r32;
            r30[1] = r31;
            r25.style = r30;
            r28 = Reflect.apply(r29, r3, [r28]);
            r25.children = r28;
            r25 = Reflect.apply(r27, r3, [r26, r25]);
            r22.children = r25;
            r22 = Reflect.apply(r24, r3, [r23, r22]);
            r19.children = r22;
            r18 = Reflect.apply(r21, r3, [r20, r19]);
          case 6252:
            r17[1] = r18;
            r14.children = r17;
            r14 = Reflect.apply(r16, r3, [r15, r14]);
            r13[1] = r14;
            r10.children = r13;
            r10 = Reflect.apply(r12, r3, [r11, r10]);
            return r10;
        }
      }
    }, env);
  }

  // F29448 · t1
  function make29448(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r6 = r5[5];
      r7 = r6.current;
      r4 = r5[0];
      if (!(r7 === r4)) {
        r6.current = r4;
        r6 = r5[1];
        r7 = r5[3];
        r1 = 0;
        if (!(r6)) {
          r0 = 0;
          if (r4) {
            r0 = 1;
          }
          r7.value = r0;
          r6 = r5[4];
          r0 = 0;
          if (r4) {
            r0 = 1;
          }
          r6.value = r0;
          r3 = void 0;
          return r3;
        }
        r6 = env.p;
        r8 = r6[5];
        r9 = r8.withSpring;
        r0 = 0;
        if (r4) {
          r0 = 1;
        }
        r10 = r6[0];
        r6 = r6[1];
        r6 = r6[14];
        r3 = void 0;
        r6 = Reflect.apply(r10, r3, [r6]);
        r10 = r6.SPRING;
        if (!(r4)) {
          r6 = r10.foldClose;
        } else {
          r6 = r10.foldOpen;
        }
        r6 = Reflect.apply(r9, r3, [r0, r6]);
        r7.value = r6;
        r5 = r5[4];
        r7 = r8.withTiming;
        if (!(r4)) {
          r4 = {duration: 140, easing: null};
          r10 = r8.Easing;
          r9 = r10.in;
          r6 = r8.Easing;
          r6 = r6.quad;
          r6 = Reflect.apply(r9, r10, [r6]);
          r4.easing = r6;
          r4 = Reflect.apply(r7, r3, [r1, r4]);
        } else {
          r6 = {duration: 180, easing: null};
          r10 = r8.Easing;
          r9 = r10.out;
          r8 = r8.Easing;
          r8 = r8.quad;
          r8 = Reflect.apply(r9, r10, [r8]);
          r6.easing = r8;
          r1 = 1;
          r4 = Reflect.apply(r7, r3, [r1, r6]);
        }
        r5.value = r4;
        return r3;
      }
      r3 = void 0;
      return r3;
    }, env);
  }

  // F29449 · t7
  function make29449(env) {
    return H.capture(function t7(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r2 = r2.nativeEvent;
      r2 = r2.layout;
      r3 = r2.height;
      r0 = 0.5;
      if (!(!(r3 > r0))) {
        r2 = env;
        r2 = r2[2];
        r2.value = r3;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29450
  function make29450(env) {
    return H.capture(function fn29450(arg1) {
      const get_id = arg1.id;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value = Reflect.apply(get_concat, "option:", [get_id]);
      const value2 = env[1];
      return value === value2;
    }, env);
  }

  // F29451
  function make29451(env) {
    return H.capture(function fn29451() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[4];
      const get_Keyboard = value.Keyboard;
      const get_addListener = get_Keyboard.addListener;
      const value2 = make35296(env);
      const value3 = Reflect.apply(get_addListener, get_Keyboard, ["keyboardDidShow", value2]);
      scope[0] = value3;
      const get_Keyboard2 = value.Keyboard;
      const get_addListener2 = get_Keyboard2.addListener;
      const value4 = make35297(env);
      const value5 = Reflect.apply(get_addListener2, get_Keyboard2, ["keyboardDidHide", value4]);
      scope[1] = value5;
      const value6 = get_p[0];
      const value7 = get_p[1];
      const value8 = value7[19];
      const value9 = value6(value8);
      const get_subscribeHarmonyKeyboardHeight = value9.subscribeHarmonyKeyboardHeight;
      const value10 = env[18];
      const value11 = get_subscribeHarmonyKeyboardHeight(value10);
      scope[2] = value11;
      return make35298(scope);
    }, env);
  }

  // F29452
  function make29452(env) {
    return H.capture(function fn29452() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = r4[18];
      r4 = env.p;
      r4 = r4[4];
      r6 = r4.Keyboard;
      r4 = r6.metrics;
      r6 = Reflect.apply(r4, r6, []);
      r2 = null;
      r3 = r6 == r2;
      r1 = void 0;
      r4 = void 0;
      if (!(r3)) {
        r4 = r6.height;
      }
      if (!(!(r4 == r2))) {
        r4 = 0;
      }
      r4 = Reflect.apply(r5, r1, [r4]);
      return r1;
    }, env);
  }

  // F29453
  function make29453(env) {
    return H.capture(function fn29453() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = globalThis;
      r4 = H.globalValue("Set");
      r0 = r3[23];
      if (!(r0)) {
        r2 = [];
      } else {
        r5 = r3[7];
        r0 = null;
        r1 = r5 == r0;
        r3 = void 0;
        if (!(r1)) {
          r3 = r5.disabledProviders;
        }
        if (!(!(r3 == r0))) {
          r3 = [];
        }
        r2 = r3;
      }
      r3 = void 0;
      r7 = r3;
      r6 = r2;
      r2 = Reflect.construct(r4, [r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      return r2;
    }, env);
  }

  // F29454
  function make29454(env) {
    return H.capture(function fn29454() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = globalThis;
      r4 = H.globalValue("Set");
      r0 = r2[23];
      if (!(r0)) {
        r5 = [];
      } else {
        r3 = r2[7];
        r0 = null;
        r1 = r3 == r0;
        r2 = void 0;
        if (!(r1)) {
          r2 = r3.disabledModels;
        }
        if (!(!(r2 == r0))) {
          r2 = [];
        }
        r5 = r2;
      }
      r3 = r5.map;
      r0 = void 0;
      r2 = make35299(r0);
      r6 = Reflect.apply(r3, r5, [r2]);
      r3 = void 0;
      r7 = r3;
      r2 = Reflect.construct(r4, [r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      return r2;
    }, env);
  }

  // F29455
  function make29455(env) {
    return H.capture(function fn29455() {
      const value = env[24];
      const get_reduce = value.reduce;
      const value2 = make35300(void 0);
      return Reflect.apply(get_reduce, value, [value2, 0]);
    }, env);
  }

  // F29456
  function make29456(env) {
    return H.capture(function fn29456() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[22];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.rankModelGroups;
      r3 = r5[24];
      r1 = r5[28];
      r2 = "";
      if (r1) {
        r2 = r5[19];
      }
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F29457
  function make29457(env) {
    return H.capture(function fn29457(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r0 = env;
      r4 = r0[25];
      r3 = r4.has;
      r0 = r2.id;
      r3 = Reflect.apply(r3, r4, [r0]);
      r0 = !r3;
      if (r3) {
        r3 = r2.models;
        r2 = r3.some;
        r1 = make35301(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F29458
  function make29458(env) {
    return H.capture(function fn29458() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = r1[1];
            r2 = "model";
            if (!(r3 === r2)) { block = 22; continue; }
            r0 = r1[28];
            if (r0) { block = 37; continue; }
          case 22:
            r2 = r1[20];
            r1 = "";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
          case 37:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29459
  function make29459(env) {
    return H.capture(function fn29459() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            if (!r3) { block = 22; continue; }
            r4 = r2[1];
            r3 = "model";
            if (r4 === r3) { block = 35; continue; }
          case 22:
            r2 = r2[22];
            r1 = false;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
          case 35:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29460
  function make29460(env) {
    return H.capture(function fn29460(arg1) {
      const get_key = arg1.key;
      const value = env[33];
      const get_key2 = value.key;
      return get_key === get_key2;
    }, env);
  }

  // F29461
  function make29461(env) {
    return H.capture(function fn29461(arg1) {
      const get_effort = arg1.effort;
      const value = env[6];
      return get_effort === value;
    }, env);
  }

  // F29462
  function make29462(env) {
    return H.capture(function fn29462() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[29];
      if (!(r3)) {
        r3 = r2[1];
        r4 = "root";
        if (!(r3 === r4)) {
          r3 = r2[10];
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, [r4]);
        } else {
          r3 = r2[9];
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, []);
        }
        r0 = void 0;
        return r0;
      }
      r2 = r2[30];
      r1 = false;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F29463
  function make29463(env) {
    return H.capture(function fn29463() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            if (!r3) { block = 22; continue; }
            r4 = r2[1];
            r3 = "root";
            if (r4 === r3) { block = 35; continue; }
          case 22:
            r2 = r2[30];
            r1 = false;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
          case 35:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29464 · rowShell
  function make29464(env) {
    return H.capture(function rowShell(arg1, arg2, arg3) {
    }, env);
  }

  // F29465
  function make29465(env) {
    return H.capture(function fn29465(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r12 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r6 = r12[25];
      r5 = r6.has;
      r4 = r3.id;
      r4 = Reflect.apply(r5, r6, [r4]);
      r2[1] = r4;
      r13 = !r4;
      if (r4) {
        r13 = r12[21];
      }
      if (!(r13)) {
        r6 = r3.models;
        r5 = r6.some;
        r4 = make35304(r2);
        r13 = Reflect.apply(r5, r6, [r4]);
      }
      r7 = r12[34];
      r5 = r7.push;
      r6 = r12[35];
      r4 = r6.length;
      r4 = Reflect.apply(r5, r7, [r4]);
      r5 = r6.push;
      r8 = r12[36];
      r9 = r3.id;
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r7 = r4.concat;
      r4 = "header:";
      r10 = Reflect.apply(r7, r4, [r9]);
      r7 = env.p;
      r4 = r7[12];
      r14 = r4.jsx;
      r9 = r7[4];
      r11 = r9.View;
      r9 = {style: null, children: null};
      r18 = r7[18];
      r16 = r18.groupHeader;
      r15 = [];
      r15[0] = r16;
      r16 = {backgroundColor: null};
      r20 = r12[16];
      r17 = r20.menuBg;
      r16.backgroundColor = r17;
      r15[1] = r16;
      r9.style = r15;
      r17 = r4.jsx;
      r15 = r7[6];
      r16 = r15.default;
      r15 = {style: null, children: null};
      r19 = r18.groupName;
      r18 = [];
      r18[0] = r19;
      r19 = {color: null};
      r20 = r20.textMuted;
      r19.color = r20;
      r18[1] = r19;
      r15.style = r18;
      r18 = r3.name;
      r15.children = r18;
      r0 = void 0;
      r15 = Reflect.apply(r17, r0, [r16, r15]);
      r9.children = r15;
      r11 = Reflect.apply(r14, r0, [r11, r9]);
      if (!(typeof r8 === "function")) {
        r23 = "Trying to call a non-function";
        r8 = H.invalid(r23);
      }
      r1 = r12[23];
      r9 = r4.jsx;
      if (!(r1)) {
        r4 = r7[3];
        r4 = r4.default;
        r8 = r4.Fragment;
        r4 = {children: null};
        r4.children = r11;
        r4 = Reflect.apply(r9, r0, [r8, r4, r10]);
      } else {
        r8 = r7[15];
        r7 = {open: null, animated: null, children: null};
        r7.open = r13;
        r1 = r12[27];
        r7.animated = r1;
        r7.children = r11;
        r4 = Reflect.apply(r9, r0, [r8, r7, r10]);
      }
      r4 = Reflect.apply(r5, r6, [r4]);
      r4 = r3.models;
      r3 = r4.forEach;
      r2 = make35305(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r0;
    }, env);
  }

  // F29466 · onScrollBeginDrag
  function make29466(env) {
    return H.capture(function onScrollBeginDrag() {
      const value = env[30];
      return value(false);
    }, env);
  }

  // F29467 · onPress
  function make29467(env) {
    return H.capture(function onPress() {
      const value = env[10];
      return value("model");
    }, env);
  }

  // F29468 · onSelect
  function make29468(env) {
    return H.capture(function onSelect(arg1) {
      const value = env[12];
      return value(arg1, true);
    }, env);
  }

  // F29469 · onPress
  function make29469(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r2 = r3[30];
      r0 = false;
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r0]);
      r2 = r3[15];
      r0 = null;
      if (!(r2 == r0)) {
        r3 = r3[14];
        r0 = !r3;
        r2 = Reflect.apply(r2, r1, [r0]);
      }
      return r1;
    }, env);
  }

  // F29470 · onPressIn
  function make29470(env) {
    return H.capture(function onPressIn(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F29471 · onPressOut
  function make29471(env) {
    return H.capture(function onPressOut(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F29472 · onPress
  function make29472(env) {
    return H.capture(function onPress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = arg1;
      r3 = r4.stopPropagation;
      r3 = Reflect.apply(r3, r4, []);
      r3 = r2[29];
      if (!(r3)) {
        r3 = r2[32];
        r5 = r3.current;
        r0 = null;
        if (!(r5 == r0)) {
          r4 = r5.measureInWindow;
          r3 = make35306(r2);
          r3 = Reflect.apply(r4, r5, [r3]);
        }
        r0 = void 0;
        return r0;
      }
      r2 = r2[30];
      r1 = false;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F29473 · style
  function make29473(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r3 = r0.pressed;
      r0 = env;
      r2 = r0[18];
      r1 = r2.teamInfoButton;
      r0 = [];
      r0[0] = r1;
      r1 = null;
      if (r3) {
        r1 = r2.teamInfoButtonPressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29474 · onValueChange
  function make29474(env) {
    return H.capture(function onValueChange() {
      return void 0;
    }, env);
  }

  // F29475
  function make29475(env) {
    return H.capture(function fn29475(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r14 = H.scope(env);
      r3 = arg1;
      r14[0] = r3;
      r8 = env.p;
      r9 = r8[12];
      r6 = r9.jsxs;
      r4 = r8[2];
      r5 = r4.default;
      r4 = {style: null, onPress: null, children: null};
      r15 = r8[18];
      r7 = r15.cell;
      r4.style = r7;
      r7 = make35307(r14);
      r4.onPress = r7;
      r13 = r9.jsx;
      r10 = r8[6];
      r12 = r10.default;
      r7 = {style: null, children: null};
      r11 = r15.cellLabel;
      r16 = [];
      r16[0] = r11;
      r17 = {color: null};
      r11 = env;
      r11 = r11[16];
      r18 = r11.text;
      r17.color = r18;
      r16[1] = r17;
      r7.style = r16;
      r16 = r3.title;
      r7.children = r16;
      r0 = void 0;
      r12 = Reflect.apply(r13, r0, [r12, r7]);
      r7 = [];
      r7[0] = r12;
      r13 = r9.jsx;
      r12 = r10.default;
      r10 = {style: null, numberOfLines: 1, children: null};
      r16 = r15.cellValue;
      r15 = [];
      r15[0] = r16;
      r16 = {color: null};
      r17 = r11.textMuted;
      r16.color = r17;
      r15[1] = r16;
      r10.style = r15;
      r16 = r3.choices;
      r15 = r16.find;
      r14 = make35308(r14);
      r15 = Reflect.apply(r15, r16, [r14]);
      r1 = null;
      r2 = r15 == r1;
      r14 = void 0;
      if (!(r2)) {
        r14 = r15.name;
      }
      if (!(!(r14 == r1))) {
        r14 = r3.value;
      }
      r10.children = r14;
      r10 = Reflect.apply(r13, r0, [r12, r10]);
      r7[1] = r10;
      r10 = r9.jsx;
      r9 = r8[0];
      r8 = r8[1];
      r8 = r8[28];
      r8 = Reflect.apply(r9, r0, [r8]);
      r9 = r8.IconChevronRightOutline14;
      r8 = {size: 14, color: null};
      r11 = r11.textSecondary;
      r8.color = r11;
      r8 = Reflect.apply(r10, r0, [r9, r8]);
      r7[2] = r8;
      r4.children = r7;
      r3 = r3.id;
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F29476
  function make29476(env) {
    return H.capture(function fn29476(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      r13 = env;
      r5 = H.scope(env);
      r1 = arg1;
      r5[0] = r1;
      r10 = env.p;
      r11 = r10[12];
      r4 = r11.jsxs;
      r2 = r10[2];
      r3 = r2.default;
      r2 = {style: null, feedbackDisabled: null, onPress: null, children: null};
      r12 = r10[18];
      r6 = r12.option;
      r2.style = r6;
      r7 = r1.id;
      r8 = r13[17];
      r6 = r8.value;
      r0 = r7 === r6;
      r2.feedbackDisabled = r0;
      r5 = make35309(r5);
      r2.onPress = r5;
      r14 = r11.jsxs;
      r7 = r10[4];
      r9 = r7.View;
      r5 = {style: null, children: null};
      r6 = r12.optionCopy;
      r5.style = r6;
      r16 = r11.jsx;
      r17 = r10[6];
      r15 = r17.default;
      r6 = {style: null, numberOfLines: 1, children: null};
      r19 = r12.optionName;
      r18 = [];
      r18[0] = r19;
      r19 = {color: null};
      r13 = r13[16];
      r20 = r13.text;
      r19.color = r20;
      r18[1] = r19;
      r6.style = r18;
      r18 = r1.name;
      r6.children = r18;
      r0 = void 0;
      r6 = Reflect.apply(r16, r0, [r15, r6]);
      r15 = [];
      r15[0] = r6;
      r18 = r1.description;
      r16 = null;
      if (r18) {
        r19 = r11.jsx;
        r18 = r17.default;
        r17 = {style: null, numberOfLines: 1, children: null};
        r21 = r12.optionDesc;
        r20 = [];
        r20[0] = r21;
        r21 = {color: null};
        r22 = r13.textMuted;
        r21.color = r22;
        r20[1] = r21;
        r17.style = r20;
        r20 = r1.description;
        r17.children = r20;
        r16 = Reflect.apply(r19, r0, [r18, r17]);
      }
      r15[1] = r16;
      r5.children = r15;
      r9 = Reflect.apply(r14, r0, [r9, r5]);
      r5 = [];
      r5[0] = r9;
      r9 = r1.id;
      r8 = r8.value;
      r6 = null;
      if (!(!(r9 === r8))) {
        r9 = r11.jsx;
        r8 = r7.View;
        r7 = {style: null, children: null};
        r12 = r12.check;
        r7.style = r12;
        r12 = r11.jsx;
        r11 = r10[0];
        r10 = r10[1];
        r10 = r10[28];
        r10 = Reflect.apply(r11, r0, [r10]);
        r11 = r10.IconCheckOutline16;
        r10 = {size: 16, color: null};
        r13 = r13.text;
        r10.color = r13;
        r10 = Reflect.apply(r12, r0, [r11, r10]);
        r7.children = r10;
        r6 = Reflect.apply(r9, r0, [r8, r7]);
      }
      r5[1] = r6;
      r2.children = r5;
      r1 = r1.id;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F29477 · onPress
  function make29477(env) {
    return H.capture(function onPress() {
      const value = env[20];
      return value("");
    }, env);
  }

  // F29478 · onPress
  function make29478(env) {
    return H.capture(function onPress() {
      const value = env[22];
      const value2 = make35310(void 0);
      return value(value2);
    }, env);
  }

  // F29479 · onPress
  function make29479(env) {
    return H.capture(function onPress(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F35295 · ModelPickerTsx1
  function make35295(env) {
    return H.capture(function ModelPickerTsx1() {
      const value = {height: null, opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = env[1];
      const get_value2 = value3.value;
      const value4 = get_value * get_value2;
      value.height = value4;
      const value5 = env[2];
      const get_value3 = value5.value;
      value.opacity = get_value3;
      return value;
    }, env);
  }

  // F35296
  function make35296(env) {
    return H.capture(function fn35296(arg1) {
      const value = env[18];
      const get_endCoordinates = arg1.endCoordinates;
      const get_height = get_endCoordinates.height;
      return value(get_height);
    }, env);
  }

  // F35297
  function make35297(env) {
    return H.capture(function fn35297() {
      const value = env[18];
      return value(0);
    }, env);
  }

  // F35298
  function make35298(env) {
    return H.capture(function fn35298() {
      const value = env[0];
      const get_remove = value.remove;
      Reflect.apply(get_remove, value, []);
      const value2 = env[1];
      const get_remove2 = value2.remove;
      Reflect.apply(get_remove2, value2, []);
      const value3 = env[2];
      value3();
      return void 0;
    }, env);
  }

  // F35299
  function make35299(env) {
    return H.capture(function fn35299(arg1) {
      const get_provider = arg1.provider;
      const get_model = arg1.model;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_provider, "\u0000", get_model]);
    }, env);
  }

  // F35300
  function make35300(env) {
    return H.capture(function fn35300(arg1, arg2) {
      const get_models = arg2.models;
      const get_length = get_models.length;
      return arg1 + get_length;
    }, env);
  }

  // F35301
  function make35301(env) {
    return H.capture(function fn35301(arg1) {
      const get_p = env.p;
      const value = get_p[26];
      const get_has = value.has;
      const value2 = env[0];
      const get_id = value2.id;
      const get_id2 = arg1.id;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "", [get_id, "\u0000", get_id2]);
      const value4 = Reflect.apply(get_has, value, [value3]);
      return !value4;
    }, env);
  }

  // F35302 · ModelPickerTsx2
  function make35302(env) {
    return H.capture(function ModelPickerTsx2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = r2[0];
      if (!(r3)) {
        r6 = r2[2];
        r3 = r2[3];
        r5 = r3.value;
        r3 = r2[4];
        r4 = [];
        r4[0] = r3;
        r0 = 1;
        r4[1] = r0;
        r7 = r2[1];
        r8 = r7.reasoningEffortLow;
        r3 = [];
        r3[0] = r8;
        r7 = r7.reasoningEffortTextMax;
        r3[1] = r7;
        r1 = void 0;
        r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      } else {
        r2 = r2[1];
        r3 = r2.textMuted;
      }
      r2 = {color: null};
      r2.color = r3;
      return r2;
    }, env);
  }

  // F35303 · ModelPickerTsx3
  function make35303(env) {
    return H.capture(function ModelPickerTsx3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r5 = r3[0];
      r4 = 0;
      if (!(r5)) {
        r8 = r3[1];
        r5 = r3[2];
        r12 = r5.value;
        r3 = r3[3];
        r6 = [];
        r6[0] = r3;
        r0 = 1;
        r6[1] = r0;
        r9 = "clamp";
        r13 = void 0;
        r10 = [0, 1];
        r11 = r6;
        r4 = Reflect.apply(r8, r13, [r12, r11, r10, r9]);
      }
      r3 = {opacity: null, shadowOpacity: null, shadowRadius: null};
      r0 = 0.34;
      r1 = r0 * r4;
      r0 = 0.16;
      r0 = r0 + r1;
      r3.opacity = r0;
      r0 = 0.5;
      r0 = r4 * r0;
      r3.shadowOpacity = r0;
      r0 = 16;
      r0 = r4 * r0;
      r3.shadowRadius = r0;
      return r3;
    }, env);
  }

  // F35304
  function make35304(env) {
    return H.capture(function fn35304(arg1) {
      const get_p = env.p;
      const value = get_p[26];
      const get_has = value.has;
      const value2 = env[0];
      const get_id = value2.id;
      const get_id2 = arg1.id;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "", [get_id, "\u0000", get_id2]);
      const value4 = Reflect.apply(get_has, value, [value3]);
      return !value4;
    }, env);
  }

  // F35305
  function make35305(env) {
    return H.capture(function fn35305(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = H.scope(env);
            r30 = arg1;
            r15[0] = r30;
            r20 = env.p.p;
            r19 = r20[0];
            r18 = r20[1];
            r3 = r18[22];
            r0 = void 0;
            r3 = Reflect.apply(r19, r0, [r3]);
            r3 = r3.modelReleaseBadge;
            r36 = Reflect.apply(r3, r0, [r30]);
            r3 = r30.badge;
            r14 = null;
            r1 = r3 == r14;
            r35 = void 0;
            if (r1) { block = 65; continue; }
            r35 = r3.tone;
          case 65:
            r11 = env.p;
            r3 = r11[3];
            r37 = void 0;
            if (!r3) { block = 82; continue; }
            r37 = Reflect.apply(r3, r0, [r30]);
          case 82:
            r3 = env;
            r16 = r3[1];
            if (r16) { block = 150; continue; }
            r6 = r11[26];
            r5 = r6.has;
            r4 = r3[0];
            r10 = r4.id;
            r9 = r30.id;
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r8 = r4.concat;
            r7 = "\u0000";
            r4 = "";
            r4 = Reflect.apply(r8, r4, [r10, r7, r9]);
            r16 = Reflect.apply(r5, r6, [r4]);
          case 150:
            r15[1] = r16;
            r21 = r3[0];
            r4 = r21.id;
            r3 = r11[4];
            r1 = r4 === r3;
            if (!r1) { block = 187; continue; }
            r4 = r30.id;
            r3 = r11[5];
            r1 = r4 === r3;
          case 187:
            r5 = r11[35];
            r4 = r5.push;
            r3 = r11[36];
            r10 = r21.id;
            r9 = r30.id;
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r8 = r6.concat;
            r7 = ":";
            r6 = "model:";
            r9 = Reflect.apply(r8, r6, [r10, r7, r9]);
            r12 = !r16;
            if (!r16) { block = 250; continue; }
            r12 = r11[21];
          case 250:
            r6 = r20[12];
            r8 = r6.jsxs;
            r6 = r20[2];
            r7 = r6.default;
            r6 = {style: null, feedbackDisabled: null, onPress: null, children: null};
            r22 = r20[18];
            r10 = r22.option;
            r6.style = r10;
            r13 = r11[21];
            r2 = !r13;
            if (r13) { block = 305; continue; }
            r2 = r1;
          case 305:
            r6.feedbackDisabled = r2;
            if (!r13) { block = 319; continue; }
            r2 = r11[23];
            if (r2) { block = 326; continue; }
          case 319:
            r10 = make37892(r15);
            block = 331; continue;
          case 326:
            r10 = make37891(r15);
          case 331:
            r6.onPress = r10;
            r10 = r20[12];
            r17 = r10.jsx;
            r10 = r20[9];
            r15 = r10.default;
            r10 = {provider: null, modelName: null, vendor: null, vendors: null};
            r21 = r21.id;
            r10.provider = r21;
            r21 = r30.name;
            if (r21) { block = 385; continue; }
            r21 = r30.id;
          case 385:
            r10.modelName = r21;
            r21 = r30.vendor;
            r10.vendor = r21;
            r21 = r11[2];
            r10.vendors = r21;
            r15 = Reflect.apply(r17, r0, [r15, r10]);
            r10 = [];
            r10[0] = r15;
            r15 = r20[12];
            r24 = r15.jsxs;
            r15 = r20[4];
            r23 = r15.View;
            r17 = r22.optionCopy;
            r21 = [];
            r21[0] = r17;
            r25 = void 0;
            if (!r16) { block = 469; continue; }
            r25 = void 0;
            if (!r13) { block = 469; continue; }
            r25 = r22.hiddenCopy;
          case 469:
            r17 = {style: null, children: null};
            r21[1] = r25;
            r17.style = r21;
            r21 = r20[12];
            r28 = r21.jsxs;
            r26 = r15.View;
            r25 = {style: null, children: null};
            r21 = r22.optionNameRow;
            r25.style = r21;
            r21 = r20[12];
            r32 = r21.jsx;
            r27 = r20[6];
            r31 = r27.default;
            r29 = {style: null, numberOfLines: 1, children: null};
            r21 = r22.optionName;
            r33 = [];
            r33[0] = r21;
            r34 = {color: null};
            r21 = r11[16];
            r38 = r21.text;
            r34.color = r38;
            r33[1] = r34;
            r29.style = r33;
            r33 = r30.name;
            r29.children = r33;
            r31 = Reflect.apply(r32, r0, [r31, r29]);
            r29 = [];
            r29[0] = r31;
            r31 = null;
            if (!r37) { block = 691; continue; }
            r32 = r20[12];
            r34 = r32.jsx;
            r33 = r27.default;
            r32 = {style: null, numberOfLines: 1, children: null};
            r39 = r22.nameTag;
            r38 = [];
            r38[0] = r39;
            r39 = {color: null, backgroundColor: null};
            r40 = r21.textMuted;
            r39.color = r40;
            r40 = r21.innerBlockBg;
            r39.backgroundColor = r40;
            r38[1] = r39;
            r32.style = r38;
            r32.children = r37;
            r31 = Reflect.apply(r34, r0, [r33, r32]);
          case 691:
            r29[1] = r31;
            r31 = null;
            if (!r36) { block = 738; continue; }
            r32 = r20[12];
            r34 = r32.jsx;
            r32 = r20[8];
            r33 = r32.default;
            r32 = {label: null, tone: null};
            r32.label = r36;
            r32.tone = r35;
            r31 = Reflect.apply(r34, r0, [r33, r32]);
          case 738:
            r29[2] = r31;
            r25.children = r29;
            r26 = Reflect.apply(r28, r0, [r26, r25]);
            r25 = [];
            r25[0] = r26;
            r28 = r30.description;
            r26 = null;
            if (!r28) { block = 846; continue; }
            r28 = r20[12];
            r29 = r28.jsx;
            r28 = r27.default;
            r27 = {style: null, numberOfLines: 1, children: null};
            r32 = r22.optionDesc;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r33 = r21.textMuted;
            r32.color = r33;
            r31[1] = r32;
            r27.style = r31;
            r30 = r30.description;
            r27.children = r30;
            r26 = Reflect.apply(r29, r0, [r28, r27]);
          case 846:
            r25[1] = r26;
            r17.children = r25;
            r17 = Reflect.apply(r24, r0, [r23, r17]);
            r10[1] = r17;
            if (!r13) { block = 874; continue; }
            r2 = r11[23];
            if (r2) { block = 970; continue; }
          case 874:
            r13 = null;
            if (!r1) { block = 968; continue; }
            r17 = r20[12];
            r24 = r17.jsx;
            r23 = r15.View;
            r17 = {style: null, children: null};
            r25 = r22.check;
            r17.style = r25;
            r25 = r20[12];
            r27 = r25.jsx;
            r25 = r18[28];
            r25 = Reflect.apply(r19, r0, [r25]);
            r26 = r25.IconCheckOutline16;
            r25 = {size: 16, color: null};
            r28 = r21.text;
            r25.color = r28;
            r25 = Reflect.apply(r27, r0, [r26, r25]);
            r17.children = r25;
            r13 = Reflect.apply(r24, r0, [r23, r17]);
          case 968:
            block = 1067; continue;
          case 970:
            r14 = null;
            if (!r16) { block = 1064; continue; }
            r16 = r20[12];
            r17 = r16.jsx;
            r16 = r15.View;
            r15 = {style: null, children: null};
            r22 = r22.check;
            r15.style = r22;
            r20 = r20[12];
            r20 = r20.jsx;
            r18 = r18[28];
            r18 = Reflect.apply(r19, r0, [r18]);
            r19 = r18.IconEyeClosedOutline16;
            r18 = {size: 16, color: null};
            r21 = r21.textMuted;
            r18.color = r21;
            r18 = Reflect.apply(r20, r0, [r19, r18]);
            r15.children = r18;
            r14 = Reflect.apply(r17, r0, [r16, r15]);
          case 1064:
            r13 = r14;
          case 1067:
            r10[2] = r13;
            r6.children = r10;
            r10 = Reflect.apply(r8, r0, [r7, r6]);
            if (typeof r3 === "function") { block = 1099; continue; }
            r43 = "Trying to call a non-function";
            r3 = H.invalid(r43);
          case 1099:
            r1 = r11[23];
            r6 = r11.p;
            r3 = r6[12];
            r8 = r3.jsx;
            if (r1) { block = 1152; continue; }
            r3 = r6[3];
            r3 = r3.default;
            r7 = r3.Fragment;
            r3 = {children: null};
            r3.children = r10;
            r3 = Reflect.apply(r8, r0, [r7, r3, r9]);
            block = 1189; continue;
          case 1152:
            r7 = r6[15];
            r6 = {open: null, animated: null, children: null};
            r6.open = r12;
            r1 = r11[27];
            r6.animated = r1;
            r6.children = r10;
            r3 = Reflect.apply(r8, r0, [r7, r6, r9]);
          case 1189:
            r3 = Reflect.apply(r4, r5, [r3]);
            return r0;
        }
      }
    }, env);
  }

  // F35306
  function make35306(env) {
    return H.capture(function fn35306(arg1, arg2) {
      const value = env[31];
      value(arg2);
      const value2 = env[30];
      value2(true);
      return void 0;
    }, env);
  }

  // F35307 · onPress
  function make35307(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[10];
      const value2 = env[0];
      const get_id = value2.id;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "option:", [get_id]);
      return value(value3);
    }, env);
  }

  // F35308
  function make35308(env) {
    return H.capture(function fn35308(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_value = value.value;
      return get_id === get_value;
    }, env);
  }

  // F35309 · onPress
  function make35309(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[13];
      const value2 = get_p[17];
      const value3 = env[0];
      const get_id = value3.id;
      return value(value2, get_id);
    }, env);
  }

  // F35310
  function make35310(env) {
    return H.capture(function fn35310(arg1) {
      return !arg1;
    }, env);
  }

  // F37891
  function make37891(env) {
    return H.capture(function fn37891() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env.p.p;
      r5 = r2[8];
      r0 = null;
      r0 = r5 == r0;
      r1 = void 0;
      r2 = void 0;
      if (!(r0)) {
        r6 = env;
        r3 = env.p;
        r3 = r3[0];
        r4 = r3.id;
        r3 = r6[0];
        r3 = r3.id;
        r6 = r6[1];
        r0 = !r6;
        r2 = Reflect.apply(r5, r1, [r4, r3, r0]);
      }
      return r2;
    }, env);
  }

  // F37892
  function make37892(env) {
    return H.capture(function fn37892() {
      const value = env.p.p;
      const value2 = value[11];
      const get_p = env.p;
      const value3 = get_p[0];
      const get_id = value3.id;
      const value4 = env[0];
      const get_id2 = value4.id;
      const get_name = value4.name;
      return value2(get_id, get_id2, get_name);
    }, env);
  }

  return make2884(void 0);
};
