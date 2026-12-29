// Metro 2266 · TimersModal
module.exports = function(H) {
  // F2267
  function make2267(env) {
    return H.capture(function module2266(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15948(scope);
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
      const value24 = dependencies[10];
      const imported16 = metroRequire(value24);
      scope[10] = imported16;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value25 = {root: null, createButton: null, filters: null, filter: null, filterText: null, scopeNote: null, search: null, searchInput: null, searchClear: null, scroll: null, list: null, section: null, deviceHead: null, deviceChevron: null, deviceName: null, deviceNote: null, sectionBody: null, sectionNoteText: null, separator: null, row: null, rowIcon: null, rowBody: null, rowTitleLine: null, rowTitle: null, rowFrequency: null, rowNextRun: null, loadingState: null, emptyState: null, emptyTitle: null};
      const value26 = {flex: 1};
      value25.root = value26;
      const value27 = {width: 36, height: 36, alignItems: "center", justifyContent: "center"};
      value25.createButton = value27;
      const value28 = {flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingTop: 10};
      value25.filters = value28;
      const value29 = {borderRadius: 14, borderCurve: "continuous", paddingHorizontal: 10, paddingVertical: 5};
      value25.filter = value29;
      const value30 = {fontSize: 13, lineHeight: 18};
      value25.filterText = value30;
      const value31 = {flex: 1, minWidth: 0, textAlign: "right", fontSize: 11, lineHeight: 16};
      value25.scopeNote = value31;
      const value32 = {flexDirection: "row", alignItems: "center", gap: 6, marginHorizontal: 14, marginTop: 10, marginBottom: 4, borderRadius: 10, borderWidth: null, paddingHorizontal: 10, height: 36};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value32.borderWidth = get_hairlineWidth;
      value25.search = value32;
      const value33 = {flex: 1, minWidth: 0, fontSize: 13, padding: 0};
      value25.searchInput = value33;
      const value34 = {width: 24, height: 24, alignItems: "center", justifyContent: "center"};
      value25.searchClear = value34;
      const value35 = {flex: 1};
      value25.scroll = value35;
      const value36 = {paddingHorizontal: 6, paddingTop: 4};
      value25.list = value36;
      const value37 = {marginBottom: 6};
      value25.section = value37;
      const value38 = {flexDirection: "row", alignItems: "center", gap: 6, minHeight: 34, paddingHorizontal: 8, paddingVertical: 6, borderRadius: 10};
      value25.deviceHead = value38;
      const value39 = {width: 14, alignItems: "center", justifyContent: "center"};
      value25.deviceChevron = value39;
      const value40 = {flexShrink: 1, minWidth: 0, fontSize: 13, fontWeight: "700", lineHeight: 19};
      value25.deviceName = value40;
      const value41 = {marginLeft: 2, fontSize: 11, lineHeight: 16};
      value25.deviceNote = value41;
      const value42 = {paddingLeft: 4};
      value25.sectionBody = value42;
      const value43 = {fontSize: 12, lineHeight: 19, textAlign: "center", paddingHorizontal: 8, paddingVertical: 8};
      value25.sectionNoteText = value43;
      const value44 = {height: null, marginLeft: 40};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value44.height = get_hairlineWidth2;
      value25.separator = value44;
      const value45 = {flexDirection: "row", alignItems: "flex-start", gap: 10, paddingHorizontal: 8, paddingVertical: 12, borderRadius: 10};
      value25.row = value45;
      const value46 = {width: 22, alignItems: "center", paddingTop: 2};
      value25.rowIcon = value46;
      const value47 = {flex: 1, minWidth: 0};
      value25.rowBody = value47;
      const value48 = {flexDirection: "row", alignItems: "center", gap: 8};
      value25.rowTitleLine = value48;
      const value49 = {flex: 1, minWidth: 0, fontSize: 14, lineHeight: 21, fontWeight: "500"};
      value25.rowTitle = value49;
      const value50 = {fontSize: 11, lineHeight: 16};
      value25.rowFrequency = value50;
      const value51 = {marginTop: 2, fontSize: 11, lineHeight: 17};
      value25.rowNextRun = value51;
      const value52 = {minHeight: 180, alignItems: "center", justifyContent: "center"};
      value25.loadingState = value52;
      const value53 = {alignItems: "center", paddingVertical: 48, paddingHorizontal: 24};
      value25.emptyState = value53;
      const value54 = {fontSize: 13, lineHeight: 20, textAlign: "center"};
      value25.emptyTitle = value54;
      const value55 = Reflect.apply(get_create, get_StyleSheet, [value25]);
      scope[11] = value55;
      return void 0;
    }, env);
  }

  // F15948 · TimersModal
  function make15948(env) {
    return H.capture(function TimersModal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r40 = H.scope(env);
            r10 = arg1;
            r15 = r10.deviceApis;
            r40[0] = r15;
            r7 = r10.devices;
            r40[1] = r7;
            r8 = r10.currentDeviceId;
            r9 = r10.target;
            r40[2] = r9;
            r38 = r10.onBack;
            r2 = void 0;
            r40[3] = r2;
            r40[4] = r2;
            r40[5] = r2;
            r40[6] = r2;
            r40[7] = r2;
            r40[8] = r2;
            r40[9] = r2;
            r40[10] = r2;
            r40[11] = r2;
            r40[12] = r2;
            r40[13] = r2;
            r40[14] = r2;
            r40[15] = r2;
            r40[16] = r2;
            r40[17] = r2;
            r40[18] = r2;
            r40[19] = r2;
            r40[20] = r2;
            r40[21] = r2;
            r40[22] = r2;
            r40[23] = r2;
            r40[24] = r2;
            r40[25] = r2;
            r40[26] = r2;
            r40[27] = r2;
            r40[28] = r2;
            r40[29] = r2;
            r40[30] = r2;
            r40[31] = r2;
            r40[32] = r2;
            r40[33] = r2;
            r40[34] = r2;
            r40[35] = r2;
            r14 = r19[0];
            r13 = r19[1];
            r10 = r13[11];
            r10 = Reflect.apply(r14, r2, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r2, []);
            r56 = r10.colors;
            r40[3] = r56;
            r10 = r13[12];
            r10 = Reflect.apply(r14, r2, [r10]);
            r10 = r10.useT;
            r27 = Reflect.apply(r10, r2, []);
            r40[4] = r27;
            r10 = r13[13];
            r10 = Reflect.apply(r14, r2, [r10]);
            r10 = r10.useSafeAreaInsets;
            r52 = Reflect.apply(r10, r2, []);
            r24 = r9.sessionId;
            r5 = null;
            if (!(r24 == r5)) { block = 273; continue; }
            r24 = null;
          case 273:
            r40[5] = r24;
            r33 = r9.sessionTitle;
            if (!(r33 == r5)) { block = 291; continue; }
            r33 = "";
          case 291:
            r12 = r9.deviceId;
            if (!(r12 == r5)) { block = 303; continue; }
            r12 = r8;
          case 303:
            r40[6] = r12;
            r10 = r19[3];
            r9 = r10.useMemo;
            r8 = [];
            r8[0] = r12;
            r8[1] = r7;
            r8[2] = r24;
            r7 = make26302(r40);
            r7 = Reflect.apply(r9, r2, [r7, r8]);
            r40[7] = r7;
            r6 = r24 === r5;
            r40[8] = r6;
            r9 = r10.useState;
            r8 = {};
            r9 = Reflect.apply(r9, r2, [r8]);
            r11 = r9;
            r8 = H.begin(r11);
            r9 = r11;
            step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
            r16 = r8;
            r3 = r16 === r2;
            r16 = void 0;
            if (r3) { block = 395; continue; }
            r16 = r9;
          case 395:
            r40[9] = r16;
            r9 = void 0;
            if (r3) { block = 429; continue; }
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r17 = r8;
            r4 = r17 === r2;
            r9 = void 0;
            r3 = r4;
            if (r4) { block = 429; continue; }
            r9 = r11;
            r3 = r4;
          case 429:
            r40[10] = r9;
            if (r3) { block = 439; continue; }
            H.close(r8, false);
          case 439:
            r8 = r10.useState;
            r3 = false;
            r9 = Reflect.apply(r8, r2, [r3]);
            r11 = r9;
            r8 = H.begin(r11);
            r9 = r11;
            step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
            r17 = r8;
            r3 = r17 === r2;
            r54 = void 0;
            if (r3) { block = 479; continue; }
            r54 = r9;
          case 479:
            r40[11] = r54;
            r9 = void 0;
            if (r3) { block = 513; continue; }
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r17 = r8;
            r4 = r17 === r2;
            r9 = void 0;
            r3 = r4;
            if (r4) { block = 513; continue; }
            r9 = r11;
            r3 = r4;
          case 513:
            r40[12] = r9;
            if (r3) { block = 523; continue; }
            H.close(r8, false);
          case 523:
            r8 = r10.useState;
            r29 = "";
            r11 = Reflect.apply(r8, r2, [r29]);
            r9 = r11;
            r8 = H.begin(r9);
            r11 = r9;
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r17 = r8;
            r3 = r17 === r2;
            r57 = void 0;
            if (r3) { block = 565; continue; }
            r57 = r11;
          case 565:
            r40[13] = r57;
            r59 = void 0;
            if (r3) { block = 599; continue; }
            step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
            r11 = r8;
            r4 = r11 === r2;
            r59 = void 0;
            r3 = r4;
            if (r4) { block = 599; continue; }
            r59 = r9;
            r3 = r4;
          case 599:
            r40[14] = r59;
            if (r3) { block = 609; continue; }
            H.close(r8, false);
          case 609:
            r9 = r10.useState;
            r8 = "all";
            r9 = Reflect.apply(r9, r2, [r8]);
            r18 = r9;
            r11 = H.begin(r18);
            r9 = r18;
            step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
            r9 = r11;
            r3 = r9 === r2;
            r9 = void 0;
            if (r3) { block = 651; continue; }
            r9 = r17;
          case 651:
            r40[15] = r9;
            r17 = void 0;
            if (r3) { block = 685; continue; }
            step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
            r20 = r11;
            r4 = r20 === r2;
            r17 = void 0;
            r3 = r4;
            if (r4) { block = 685; continue; }
            r17 = r18;
            r3 = r4;
          case 685:
            r40[16] = r17;
            if (r3) { block = 695; continue; }
            H.close(r11, false);
          case 695:
            r11 = r10.useState;
            r17 = Reflect.apply(r11, r2, [r5]);
            r18 = r17;
            r11 = H.begin(r18);
            r17 = r18;
            step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
            r20 = r11;
            r3 = r20 === r2;
            r20 = void 0;
            if (r3) { block = 733; continue; }
            r20 = r17;
          case 733:
            r40[17] = r20;
            r17 = void 0;
            if (r3) { block = 767; continue; }
            step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
            r21 = r11;
            r4 = r21 === r2;
            r17 = void 0;
            r3 = r4;
            if (r4) { block = 767; continue; }
            r17 = r18;
            r3 = r4;
          case 767:
            r40[18] = r17;
            if (r3) { block = 777; continue; }
            H.close(r11, false);
          case 777:
            r11 = r10.useState;
            r17 = Reflect.apply(r11, r2, [r5]);
            r18 = r17;
            r11 = H.begin(r18);
            r17 = r18;
            step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
            r21 = r11;
            r3 = r21 === r2;
            r28 = void 0;
            if (r3) { block = 815; continue; }
            r28 = r17;
          case 815:
            r17 = void 0;
            if (r3) { block = 845; continue; }
            step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
            r21 = r11;
            r4 = r21 === r2;
            r17 = void 0;
            r3 = r4;
            if (r4) { block = 845; continue; }
            r17 = r18;
            r3 = r4;
          case 845:
            r40[19] = r17;
            if (r3) { block = 855; continue; }
            H.close(r11, false);
          case 855:
            r17 = r10.useState;
            r11 = {};
            r17 = Reflect.apply(r17, r2, [r11]);
            r18 = r17;
            r11 = H.begin(r18);
            r17 = r18;
            step = H.next(r11); if (step) { r21 = step.value; } else { r11 = r21 = void 0; };
            r17 = r11;
            r3 = r17 === r2;
            r17 = void 0;
            if (r3) { block = 895; continue; }
            r17 = r21;
          case 895:
            r40[20] = r17;
            r17 = void 0;
            if (r3) { block = 929; continue; }
            step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
            r21 = r11;
            r4 = r21 === r2;
            r17 = void 0;
            r3 = r4;
            if (r4) { block = 929; continue; }
            r17 = r18;
            r3 = r4;
          case 929:
            r40[21] = r17;
            if (r3) { block = 939; continue; }
            H.close(r11, false);
          case 939:
            r17 = r10.useState;
            r11 = {};
            r17 = Reflect.apply(r17, r2, [r11]);
            r18 = r17;
            r11 = H.begin(r18);
            r17 = r18;
            step = H.next(r11); if (step) { r21 = step.value; } else { r11 = r21 = void 0; };
            r17 = r11;
            r3 = r17 === r2;
            r17 = void 0;
            if (r3) { block = 979; continue; }
            r17 = r21;
          case 979:
            r40[22] = r17;
            r17 = void 0;
            if (r3) { block = 1013; continue; }
            step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
            r21 = r11;
            r4 = r21 === r2;
            r17 = void 0;
            r3 = r4;
            if (r4) { block = 1013; continue; }
            r17 = r18;
            r3 = r4;
          case 1013:
            r40[23] = r17;
            if (r3) { block = 1023; continue; }
            H.close(r11, false);
          case 1023:
            r11 = r10.useRef;
            r0 = 0;
            r11 = Reflect.apply(r11, r2, [r0]);
            r40[24] = r11;
            r21 = r10.useCallback;
            r11 = H.scope(r40);
            r11[0] = r2;
            r17 = r19[2];
            r22 = r17.default;
            r18 = make33666(r11);
            r18 = Reflect.apply(r22, r2, [r18]);
            r11[0] = r18;
            r18 = [];
            r18[0] = r24;
            r18[1] = r27;
            r11 = make33667(r11);
            r21 = Reflect.apply(r21, r2, [r11, r18]);
            r40[25] = r21;
            r18 = r10.useRef;
            r25 = globalThis;
            r11 = H.globalValue("Set");
            r22 = void 0;
            r68 = r22;
            r11 = Reflect.construct(r11, []);
            r11 = H.isObject(r11) ? r11 : r22;
            r11 = Reflect.apply(r18, r2, [r11]);
            r40[26] = r11;
            r11 = H.scope(r40);
            r11[0] = r2;
            r22 = r17.default;
            r18 = make33668(r11);
            r18 = Reflect.apply(r22, r2, [r18]);
            r11[0] = r18;
            r11 = make33669(r11);
            r40[27] = r11;
            r18 = r10.useCallback;
            r11 = H.scope(r40);
            r11[0] = r2;
            r22 = r17.default;
            r17 = make33670(r11);
            r17 = Reflect.apply(r22, r2, [r17]);
            r11[0] = r17;
            r17 = [];
            r17[0] = r15;
            r17[1] = r21;
            r17[2] = r7;
            r11 = make33671(r11);
            r11 = Reflect.apply(r18, r2, [r11, r17]);
            r40[28] = r11;
            r17 = r10.useRef;
            r17 = Reflect.apply(r17, r2, [r5]);
            r40[29] = r17;
            r18 = r7.map;
            r17 = make26303(r2);
            r21 = Reflect.apply(r18, r7, [r17]);
            r18 = r21.join;
            r17 = "|";
            r17 = Reflect.apply(r18, r21, [r17]);
            r21 = r10.useEffect;
            r18 = [];
            r18[0] = r17;
            r18[1] = r24;
            r17 = make26304(r40);
            r17 = Reflect.apply(r21, r2, [r17, r18]);
            r18 = r10.useRef;
            r17 = {};
            r17 = Reflect.apply(r18, r2, [r17]);
            r40[30] = r17;
            r21 = r10.useEffect;
            r18 = [];
            r18[0] = r11;
            r18[1] = r7;
            r17 = make26305(r40);
            r17 = Reflect.apply(r21, r2, [r17, r18]);
            r21 = r10.useEffect;
            r18 = [];
            r18[0] = r16;
            r17 = make26306(r40);
            r17 = Reflect.apply(r21, r2, [r17, r18]);
            r21 = r10.useCallback;
            r18 = [];
            r18[0] = r11;
            r18[1] = r54;
            r17 = make26307(r40);
            r53 = Reflect.apply(r21, r2, [r17, r18]);
            r21 = r10.useCallback;
            r18 = [];
            r17 = make26308(r40);
            r17 = Reflect.apply(r21, r2, [r17, r18]);
            r40[31] = r17;
            r21 = r10.useMemo;
            r18 = [];
            r18[0] = r9;
            r18[1] = r57;
            r18[2] = r16;
            r18[3] = r7;
            r17 = make26309(r40);
            r18 = Reflect.apply(r21, r2, [r17, r18]);
            r17 = r57.trim;
            r17 = Reflect.apply(r17, r57, []);
            r3 = r17 !== r29;
            if (r3) { block = 1496; continue; }
            r3 = r9 !== r8;
          case 1496:
            r40[32] = r3;
            r17 = r18.filter;
            r8 = make26310(r40);
            r51 = Reflect.apply(r17, r18, [r8]);
            r17 = r18.some;
            r8 = make26311(r2);
            r48 = Reflect.apply(r17, r18, [r8]);
            r17 = r18.reduce;
            r8 = make26312(r2);
            r8 = Reflect.apply(r17, r18, [r8, r0]);
            r18 = r10.useMemo;
            r17 = [];
            r17[0] = r15;
            r17[1] = r20;
            r17[2] = r16;
            r16 = make26313(r40);
            r42 = Reflect.apply(r18, r2, [r16, r17]);
            r18 = r10.useCallback;
            r17 = [];
            r16 = make26314(r40);
            r16 = Reflect.apply(r18, r2, [r16, r17]);
            r40[33] = r16;
            r18 = r10.useCallback;
            r17 = [];
            r16 = make26315(r40);
            r26 = Reflect.apply(r18, r2, [r16, r17]);
            r18 = r10.useCallback;
            r17 = [];
            r17[0] = r11;
            r16 = make26316(r40);
            r41 = Reflect.apply(r18, r2, [r16, r17]);
            r17 = r10.useMemo;
            r16 = [];
            r16[0] = r15;
            r16[1] = r12;
            r16[2] = r7;
            r12 = make26317(r40);
            r43 = Reflect.apply(r17, r2, [r12, r16]);
            r40[34] = r43;
            r17 = r10.useCallback;
            r16 = [];
            r16[0] = r43;
            r12 = make26318(r40);
            r39 = Reflect.apply(r17, r2, [r12, r16]);
            r17 = r10.useCallback;
            r16 = [];
            r12 = make26319(r40);
            r22 = Reflect.apply(r17, r2, [r12, r16]);
            r16 = r10.useCallback;
            r12 = [];
            r12[0] = r11;
            r11 = make26320(r40);
            r23 = Reflect.apply(r16, r2, [r11, r12]);
            r11 = r10.useState;
            r10 = make26321(r40);
            r12 = Reflect.apply(r11, r2, [r10]);
            r11 = r12;
            r10 = H.begin(r11);
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r3 = r12 === r2;
            r21 = void 0;
            if (r3) { block = 1791; continue; }
            r21 = r11;
          case 1791:
            if (r3) { block = 1797; continue; }
            H.close(r10, false);
          case 1797:
            r10 = r22;
            if (!(r28 === r5)) { block = 1820; continue; }
            if (r42 === r5) { block = 1814; continue; }
            r11 = r26;
            if (!r21) { block = 1817; continue; }
          case 1814:
            r11 = r38;
          case 1817:
            r10 = r11;
          case 1820:
            r11 = r13[18];
            r11 = Reflect.apply(r14, r2, [r11]);
            r11 = r11.useHardwareBack;
            r11 = Reflect.apply(r11, r2, [r10]);
            r11 = r13[19];
            r11 = Reflect.apply(r14, r2, [r11]);
            r12 = r11.useEdgeBackGesture;
            r3 = r42 === r5;
            r37 = r10;
            r11 = void 0;
            if (!r3) { block = 1870; continue; }
            r11 = r38;
          case 1870:
            r10 = r13[19];
            r10 = Reflect.apply(r14, r2, [r10]);
            r10 = r10.EDGE_BACK_SLIDE;
            r16 = Reflect.apply(r12, r2, [r11, r10]);
            r10 = r13[19];
            r10 = Reflect.apply(r14, r2, [r10]);
            r11 = r10.useEdgeBackGesture;
            r10 = void 0;
            if (!r21) { block = 1914; continue; }
            r10 = r38;
          case 1914:
            r32 = Reflect.apply(r11, r2, [r10]);
            r10 = make26322(r40);
            r40[35] = r10;
            if (r24 === r5) { block = 1949; continue; }
            if (!(r8 === r0)) { block = 1949; continue; }
            r10 = r57.trim;
            r10 = Reflect.apply(r10, r57, []);
            if (r10 === r29) { block = 2004; continue; }
          case 1949:
            r7 = r7.length;
            if (r7 === r0) { block = 1993; continue; }
            r7 = r13[17];
            r7 = Reflect.apply(r14, r2, [r7]);
            r7 = r7.scheduleEmptyTitle;
            r68 = void 0;
            r67 = r8;
            r66 = r9;
            r65 = r57;
            r64 = r27;
            r55 = Reflect.apply(r7, r68, [r67, r66, r65, r64]);
            block = 2002; continue;
          case 1993:
            r7 = "timers.noDevice";
            r55 = Reflect.apply(r27, r2, [r7]);
          case 2002:
            block = 2013; continue;
          case 2004:
            r7 = "timers.empty";
            r55 = Reflect.apply(r27, r2, [r7]);
          case 2013:
            r20 = r19[10];
            r9 = r20.jsxs;
            r31 = r19[4];
            r8 = r31.View;
            r7 = {style: null, children: null};
            r34 = r19[11];
            r10 = r34.root;
            r7.style = r10;
            r12 = r20.jsx;
            r10 = r13[26];
            r10 = Reflect.apply(r14, r2, [r10]);
            r11 = r10.GestureDetector;
            r10 = {gesture: null, children: null};
            r10.gesture = r16;
            r30 = r20.jsx;
            r18 = r31.View;
            r17 = {style: null, collapsable: false, children: null};
            r16 = r34.root;
            r17.style = r16;
            r36 = r20.jsx;
            r16 = r19[7];
            r35 = r16.default;
            if (r33 === r29) { block = 2151; continue; }
            r44 = {title: null};
            r44.title = r33;
            r33 = "timers.titleSession";
            r44 = Reflect.apply(r27, r2, [r33, r44]);
            block = 2160; continue;
          case 2151:
            r33 = "timers.title";
            r44 = Reflect.apply(r27, r2, [r33]);
          case 2160:
            r33 = {title: null, onBack: null, actions: null, children: null};
            r33.title = r44;
            r33.onBack = r38;
            r38 = void 0;
            if (r43 === r5) { block = 2302; continue; }
            r45 = r20.jsx;
            r44 = r31.Pressable;
            r43 = {onPress: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r43.onPress = r39;
            r39 = "misc.schedule.action.new";
            r39 = Reflect.apply(r27, r2, [r39]);
            r43.accessibilityLabel = r39;
            r39 = r34.createButton;
            r43.style = r39;
            r47 = r20.jsx;
            r39 = r13[20];
            r39 = Reflect.apply(r14, r2, [r39]);
            r46 = r39.IconPlusOutline16;
            r39 = {size: 18, color: null};
            r49 = r56.textSecondary;
            r39.color = r49;
            r39 = Reflect.apply(r47, r2, [r46, r39]);
            r43.children = r39;
            r39 = "create";
            r43 = Reflect.apply(r45, r2, [r44, r43, r39]);
            r39 = [];
            r39[0] = r43;
            r38 = r39;
          case 2302:
            r33.actions = r38;
            r43 = r20.jsxs;
            r39 = r31.View;
            r38 = {style: null, children: null};
            r44 = r34.root;
            r38.style = r44;
            r46 = r20.jsxs;
            r45 = r31.View;
            r44 = {style: null, children: null};
            r47 = r34.filters;
            r44.style = r47;
            r47 = r13[17];
            r47 = Reflect.apply(r14, r2, [r47]);
            r50 = r47.SCHEDULE_FILTERS;
            r49 = r50.map;
            r47 = make26324(r40);
            r49 = Reflect.apply(r49, r50, [r47]);
            r47 = [];
            r47[0] = r49;
            r49 = null;
            if (r6) { block = 2481; continue; }
            r60 = r20.jsx;
            r50 = r19[9];
            r58 = r50.default;
            r50 = {style: null, numberOfLines: 1, children: null};
            r62 = r34.scopeNote;
            r61 = [];
            r61[0] = r62;
            r62 = {color: null};
            r63 = r56.textMuted;
            r62.color = r63;
            r61[1] = r62;
            r50.style = r61;
            r61 = "timers.onlyThisChat";
            r61 = Reflect.apply(r27, r2, [r61]);
            r50.children = r61;
            r49 = Reflect.apply(r60, r2, [r58, r50]);
          case 2481:
            r47[1] = r49;
            r44.children = r47;
            r45 = Reflect.apply(r46, r2, [r45, r44]);
            r44 = [];
            r44[0] = r45;
            r47 = r20.jsxs;
            r46 = r31.View;
            r45 = {style: null, children: null};
            r50 = r34.search;
            r49 = [];
            r49[0] = r50;
            r50 = {borderColor: null};
            r58 = r56.border;
            r50.borderColor = r58;
            r49[1] = r50;
            r45.style = r49;
            r58 = r20.jsx;
            r49 = r19[5];
            r50 = r49.default;
            r49 = {value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, style: null, autoCorrect: false, autoCapitalize: "none"};
            r49.value = r57;
            r49.onChangeText = r59;
            r59 = "timers.search";
            r59 = Reflect.apply(r27, r2, [r59]);
            r49.placeholder = r59;
            r59 = r56.textMuted;
            r49.placeholderTextColor = r59;
            r60 = r34.searchInput;
            r59 = [];
            r59[0] = r60;
            r60 = {color: null};
            r61 = r56.text;
            r60.color = r61;
            r59[1] = r60;
            r49.style = r59;
            r50 = Reflect.apply(r58, r2, [r50, r49]);
            r49 = [];
            r49[0] = r50;
            r50 = null;
            if (r57 === r29) { block = 2775; continue; }
            r59 = r20.jsx;
            r58 = r31.TouchableOpacity;
            r57 = {onPress: null, style: null, accessibilityLabel: null, children: null};
            r60 = make26325(r40);
            r57.onPress = r60;
            r60 = r34.searchClear;
            r57.style = r60;
            r60 = "timers.searchClear";
            r60 = Reflect.apply(r27, r2, [r60]);
            r57.accessibilityLabel = r60;
            r62 = r20.jsx;
            r60 = r13[20];
            r60 = Reflect.apply(r14, r2, [r60]);
            r61 = r60.IconCloseOutline16;
            r60 = {size: 14, color: null};
            r63 = r56.textMuted;
            r60.color = r63;
            r60 = Reflect.apply(r62, r2, [r61, r60]);
            r57.children = r60;
            r50 = Reflect.apply(r59, r2, [r58, r57]);
          case 2775:
            r49[1] = r50;
            r45.children = r49;
            r45 = Reflect.apply(r47, r2, [r46, r45]);
            r44[1] = r45;
            r47 = r20.jsx;
            r46 = r31.ScrollView;
            r45 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", refreshControl: null, children: null};
            r49 = r34.scroll;
            r45.style = r49;
            r50 = r34.list;
            r49 = [];
            r49[0] = r50;
            r50 = {paddingBottom: null};
            r52 = r52.bottom;
            r1 = 16;
            r52 = r52 + r1;
            r50.paddingBottom = r52;
            r49[1] = r50;
            r45.contentContainerStyle = r49;
            r52 = r20.jsx;
            r50 = r31.RefreshControl;
            r49 = {refreshing: null, onRefresh: null, tintColor: null, colors: null, accessibilityLabel: null};
            r49.refreshing = r54;
            r49.onRefresh = r53;
            r53 = r56.textSecondary;
            r49.tintColor = r53;
            r54 = r56.textSecondary;
            r53 = [];
            r53[0] = r54;
            r49.colors = r53;
            r53 = "timers.refresh";
            r53 = Reflect.apply(r27, r2, [r53]);
            r49.accessibilityLabel = r53;
            r49 = Reflect.apply(r52, r2, [r50, r49]);
            r45.refreshControl = r49;
            r49 = r51.length;
            if (r49 > r0) { block = 3123; continue; }
            r52 = r20.jsx;
            r50 = r31.View;
            r49 = {style: null, children: null};
            if (r48) { block = 3066; continue; }
            r48 = r34.emptyState;
            r49.style = r48;
            r54 = r20.jsx;
            r48 = r19[9];
            r53 = r48.default;
            r48 = {style: null, children: null};
            r58 = r34.emptyTitle;
            r57 = [];
            r57[0] = r58;
            r58 = {color: null};
            r59 = r56.textSecondary;
            r58.color = r59;
            r57[1] = r58;
            r48.style = r57;
            r48.children = r55;
            r48 = Reflect.apply(r54, r2, [r53, r48]);
            r49.children = r48;
            r48 = Reflect.apply(r52, r2, [r50, r49]);
            block = 3121; continue;
          case 3066:
            r53 = r34.loadingState;
            r49.style = r53;
            r55 = r20.jsx;
            r53 = r19[8];
            r54 = r53.default;
            r53 = {color: null};
            r56 = r56.text;
            r53.color = r56;
            r53 = Reflect.apply(r55, r2, [r54, r53]);
            r49.children = r53;
            r48 = Reflect.apply(r52, r2, [r50, r49]);
          case 3121:
            block = 3138; continue;
          case 3123:
            r50 = make26323(r40);
            r49 = r51.map;
            r48 = Reflect.apply(r49, r51, [r50]);
          case 3138:
            r45.children = r48;
            r45 = Reflect.apply(r47, r2, [r46, r45]);
            r44[2] = r45;
            r38.children = r44;
            r38 = Reflect.apply(r43, r2, [r39, r38]);
            r33.children = r38;
            r33 = Reflect.apply(r36, r2, [r35, r33]);
            r17.children = r33;
            r17 = Reflect.apply(r30, r2, [r18, r17]);
            r10.children = r17;
            r11 = Reflect.apply(r12, r2, [r11, r10]);
            r10 = [];
            r10[0] = r11;
            r11 = null;
            if (r3) { block = 3493; continue; }
            r18 = r20.jsx;
            r12 = r13[27];
            r12 = Reflect.apply(r14, r2, [r12]);
            r17 = r12.PageSlideLayer;
            r12 = {onBack: null, enabled: null, children: null};
            r12.onBack = r26;
            r3 = !r21;
            r12.enabled = r3;
            r30 = r20.jsx;
            r21 = r13[26];
            r21 = Reflect.apply(r14, r2, [r21]);
            r26 = r21.GestureDetector;
            r21 = {gesture: null, children: null};
            r21.gesture = r32;
            r33 = r20.jsx;
            r32 = r31.View;
            r31 = {style: null, collapsable: false, children: null};
            r34 = r34.root;
            r31.style = r34;
            r36 = r20.jsx;
            r35 = r16.default;
            r34 = {title: null, onBack: null, children: null};
            r38 = r42.title;
            r34.title = r38;
            r34.onBack = r37;
            r39 = r20.jsx;
            r37 = r19[6];
            r38 = r37.default;
            r37 = {api: null, entry: null, draftKey: null, serverNow: null, sessionId: null, onDeleted: null, onSaved: null};
            r43 = r42.api;
            r37.api = r43;
            r37.entry = r42;
            r46 = r42.deviceId;
            r45 = r42.id;
            r43 = H.globalValue("HermesInternal");
            r44 = r43.concat;
            r43 = ":";
            r43 = Reflect.apply(r44, r29, [r46, r43, r45]);
            r37.draftKey = r43;
            r43 = r42.serverNow;
            r37.serverNow = r43;
            r42 = r42.sessionId;
            r37.sessionId = r42;
            r37.onDeleted = r41;
            r40 = make26326(r40);
            r37.onSaved = r40;
            r37 = Reflect.apply(r39, r2, [r38, r37]);
            r34.children = r37;
            r34 = Reflect.apply(r36, r2, [r35, r34]);
            r31.children = r34;
            r31 = Reflect.apply(r33, r2, [r32, r31]);
            r21.children = r31;
            r21 = Reflect.apply(r30, r2, [r26, r21]);
            r12.children = r21;
            r11 = Reflect.apply(r18, r2, [r17, r12]);
          case 3493:
            r10[1] = r11;
            r11 = null;
            if (r28 === r11) { block = 3712; continue; }
            r12 = r15.get;
            r26 = Reflect.apply(r12, r15, [r28]);
            r12 = null;
            if (r26 === r2) { block = 3709; continue; }
            r15 = r20.jsx;
            r13 = r13[27];
            r13 = Reflect.apply(r14, r2, [r13]);
            r14 = r13.PageSlideLayer;
            r13 = {onBack: null, children: null};
            r13.onBack = r22;
            r18 = r20.jsx;
            r17 = r16.default;
            r16 = {title: null, onBack: null, children: null};
            r21 = "misc.schedule.editor.createTitle";
            r21 = Reflect.apply(r27, r2, [r21]);
            r16.title = r21;
            r16.onBack = r22;
            r21 = r20.jsx;
            r19 = r19[6];
            r20 = r19.default;
            r19 = {api: null, entry: null, draftKey: null, serverNow: null, sessionId: null, onDeleted: null, onSaved: null, onClose: null};
            r19.api = r26;
            r26 = H.globalValue("HermesInternal");
            r27 = r26.concat;
            r26 = ":new";
            r26 = Reflect.apply(r27, r29, [r28, r26]);
            r19.draftKey = r26;
            r26 = H.globalValue("Date");
            r25 = r26.now;
            r25 = Reflect.apply(r25, r26, []);
            r19.serverNow = r25;
            r19.sessionId = r24;
            r24 = make33686(r2);
            r19.onDeleted = r24;
            r19.onSaved = r23;
            r19.onClose = r22;
            r19 = Reflect.apply(r21, r2, [r20, r19]);
            r16.children = r19;
            r16 = Reflect.apply(r18, r2, [r17, r16]);
            r13.children = r16;
            r12 = Reflect.apply(r15, r2, [r14, r13]);
          case 3709:
            r11 = r12;
          case 3712:
            r10[2] = r11;
            r7.children = r10;
            r7 = Reflect.apply(r9, r2, [r8, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F26302
  function make26302(env) {
    return H.capture(function fn26302() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[5];
      r0 = null;
      if (!(!(r3 === r0))) {
        r5 = r2[1];
        r4 = r5.map;
        r1 = void 0;
        r3 = make33665(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
        return r3;
      }
      r5 = r2[1];
      r4 = r5.find;
      r3 = make33664(r2);
      r4 = Reflect.apply(r4, r5, [r3]);
      r2 = r2[6];
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r3 = {deviceId: null, name: null, online: null};
      r3.deviceId = r2;
      r1 = r4 == r0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r4.name;
      }
      if (!(!(r5 == r0))) {
        r5 = "";
      }
      r3.name = r5;
      r0 = r4 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r4.online;
      }
      r3.online = r2;
      r2 = [];
      r2[0] = r3;
      return r2;
    }, env);
  }

  // F26303
  function make26303(env) {
    return H.capture(function fn26303(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F26304
  function make26304(env) {
    return H.capture(function fn26304() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[29];
      r3 = r2[2];
      r3 = r3.taskId;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = null;
      }
      r4.current = r3;
      r3 = r2[18];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r0]);
      r3 = r2[19];
      r3 = Reflect.apply(r3, r1, [r0]);
      r4 = r2[14];
      r3 = "";
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r2[16];
      r3 = "all";
      r3 = Reflect.apply(r4, r1, [r3]);
      r2 = r2[28];
      r0 = false;
      r2 = Reflect.apply(r2, r1, [r0]);
      return r1;
    }, env);
  }

  // F26305
  function make26305(env) {
    return H.capture(function fn26305() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r3 = void 0;
              r9 = void 0;
              r2 = r1[30];
              r8 = r2.current;
              r5 = {};
              r7 = false;
              r3 = false;
              r2 = r1[7];
              r4 = r2;
              r6 = H.begin(r4);
              r2 = true;
            case 36:
              handler = -1;
              r10 = r4;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r11 = r6;
              if (r11 === r0) { block = 105; continue; }
              handler = 98;
              r9 = r10;
              r12 = r10.deviceId;
              r11 = r10.online;
              r5[r12] = r11;
              r10 = r10.deviceId;
              r10 = r8[r10];
              if (!(r10 === r7)) { block = 96; continue; }
              r10 = r9;
              r10 = r10.online;
              if (r10 === r7) { block = 96; continue; }
              r3 = true;
            case 96:
              handler = 98;
              block = 36; continue;
            case 98:
              handler = -1;
              r4 = caught;
              H.close(r6, true);
              throw r4;
            case 105:
              handler = -1;
              r4 = r1[30];
              r4.current = r5;
              if (!r3) { block = 127; continue; }
              r1 = r1[28];
              r1 = Reflect.apply(r1, r0, [r2]);
            case 127:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F26306
  function make26306(env) {
    return H.capture(function fn26306() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r6 = H.scope(null);
              r0 = void 0;
              r5 = void 0;
              r7 = void 0;
              r9 = r1[29];
              r4 = r9.current;
              r6[0] = r4;
              r3 = null;
              if (r4 === r3) { block = 280; continue; }
              r2 = globalThis;
              r11 = H.globalValue("Object");
              r10 = r11.values;
              r8 = r1[9];
              r12 = Reflect.apply(r10, r11, [r8]);
              r11 = r12.length;
              r10 = 0;
              if (r11 === r10) { block = 278; continue; }
              r11 = r12.some;
              r10 = make33672(r0);
              r10 = Reflect.apply(r11, r12, [r10]);
              if (r10) { block = 278; continue; }
              r9.current = r3;
              r3 = H.globalValue("Object");
              r2 = r3.entries;
              r8 = Reflect.apply(r2, r3, [r8]);
              r3 = r8;
              r2 = H.begin(r3);
            case 122:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r0) { block = 276; continue; }
              handler = 269;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r0;
              r10 = void 0;
              if (r9) { block = 167; continue; }
              r10 = r12;
            case 167:
              handler = 269;
              r5 = r10;
              r10 = void 0;
              if (r9) { block = 200; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r0;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 200; continue; }
              r10 = r12;
              r9 = r11;
            case 200:
              handler = 269;
              r7 = r10;
              if (r9) { block = 209; continue; }
              H.close(r8, false);
            case 209:
              handler = 269;
              r8 = r7;
              r10 = r8.records;
              r9 = r10.some;
              r8 = make33673(r6);
              r8 = Reflect.apply(r9, r10, [r8]);
              if (r8) { block = 238; continue; }
              block = 122; continue;
            case 238:
              handler = 269;
              r3 = r1[18];
              r1 = {deviceId: null, taskId: null};
              r1.deviceId = r5;
              r1.taskId = r4;
              r1 = Reflect.apply(r3, r0, [r1]);
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              return r0;
            case 269:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 276:
              handler = -1;
              return r0;
            case 278:
              handler = -1;
              return r0;
            case 280:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F26307
  function make26307(env) {
    return H.capture(function fn26307() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[11];
      r0 = void 0;
      if (!(r3)) {
        r3 = r2[12];
        r1 = true;
        r3 = Reflect.apply(r3, r0, [r1]);
        r3 = env.p;
        r3 = r3[2];
        r3 = r3.default;
        r2 = make33674(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F26308
  function make26308(env) {
    return H.capture(function fn26308(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[23];
      const value2 = make33675(scope);
      value(value2);
      const value3 = env[21];
      const value4 = make33676(scope);
      value3(value4);
      return void 0;
    }, env);
  }

  // F26309
  function make26309(env) {
    return H.capture(function fn26309() {
      const value = env[7];
      const get_map = value.map;
      const value2 = make33677(env);
      return Reflect.apply(get_map, value, [value2]);
    }, env);
  }

  // F26310
  function make26310(env) {
    return H.capture(function fn26310(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = arg1;
      r4 = r3.state;
      r1 = void 0;
      if (!(r4 === r1)) {
        r6 = r4.status;
        r5 = "loading";
        if (!(r6 === r5)) {
          r6 = r4.status;
          r5 = "error";
          if (!(r6 === r5)) {
            r5 = r4.status;
            r4 = "offline";
            if (!(r5 === r4)) {
              r4 = env;
              r2 = r4[32];
              r1 = true;
              if (r2) {
                r3 = r3.shown;
                r3 = r3.length;
                r0 = 0;
                r1 = r3 > r0;
              }
              return r1;
            }
          }
          r1 = true;
          return r1;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F26311
  function make26311(env) {
    return H.capture(function fn26311(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = r2.state;
      r0 = void 0;
      r0 = r3 === r0;
      if (!(r0)) {
        r2 = r2.state;
        r3 = r2.status;
        r2 = "loading";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F26312
  function make26312(env) {
    return H.capture(function fn26312(arg1, arg2) {
      const get_total = arg2.total;
      return arg1 + get_total;
    }, env);
  }

  // F26313
  function make26313(env) {
    return H.capture(function fn26313() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = r4[17];
            r2 = null;
            if (r5 === r2) { block = 168; continue; }
            r7 = r4[9];
            r6 = r5.deviceId;
            r6 = r7[r6];
            r3 = r6 == r2;
            r1 = void 0;
            r8 = void 0;
            if (r3) { block = 61; continue; }
            r10 = r6.records;
            r9 = r10.find;
            r7 = make33678(r4);
            r8 = Reflect.apply(r9, r10, [r7]);
          case 61:
            r9 = r4[0];
            r7 = r9.get;
            r4 = r5.deviceId;
            r7 = Reflect.apply(r7, r9, [r4]);
            if (r8 === r1) { block = 166; continue; }
            if (r7 === r1) { block = 166; continue; }
            r4 = {};
            r12 = r4;
            r11 = r8;
            r8 = H.spread(r12, r11);
            H.own(r4, "api", r7);
            r5 = r5.deviceId;
            H.own(r4, "deviceId", r5);
            if (r6 === r1) { block = 133; continue; }
            r5 = r6.serverNow;
            r0 = 0;
            if (r5 > r0) { block = 152; continue; }
          case 133:
            r5 = globalThis;
            r7 = H.globalValue("Date");
            r5 = r7.now;
            r5 = Reflect.apply(r5, r7, []);
            block = 158; continue;
          case 152:
            r5 = r6.serverNow;
          case 158:
            H.own(r4, "serverNow", r5);
            return r4;
          case 166:
            return r2;
          case 168:
            return r2;
        }
      }
    }, env);
  }

  // F26314
  function make26314(env) {
    return H.capture(function fn26314(arg1, arg2) {
      const value = env[18];
      const value2 = {deviceId: null, taskId: null};
      value2.deviceId = arg1;
      value2.taskId = arg2;
      return value(value2);
    }, env);
  }

  // F26315
  function make26315(env) {
    return H.capture(function fn26315() {
      const value = env[18];
      return value(null);
    }, env);
  }

  // F26316
  function make26316(env) {
    return H.capture(function fn26316() {
      const value = env[18];
      value(null);
      const value2 = env[28];
      value2(true);
      return void 0;
    }, env);
  }

  // F26317
  function make26317(env) {
    return H.capture(function fn26317() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[6];
            r1 = null;
            if (r2 === r1) { block = 30; continue; }
            r5 = r3[0];
            r4 = r5.has;
            r4 = Reflect.apply(r4, r5, [r2]);
            if (r4) { block = 59; continue; }
          case 30:
            r3 = r3[7];
            r4 = r3.length;
            r0 = 1;
            if (r4 === r0) { block = 48; continue; }
            return r1;
          case 48:
            r3 = r3[0];
            r3 = r3.deviceId;
            return r3;
          case 59:
            return r2;
        }
      }
    }, env);
  }

  // F26318
  function make26318(env) {
    return H.capture(function fn26318() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[34];
      r1 = null;
      if (!(r3 === r1)) {
        r4 = r2[18];
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
        r2 = r2[19];
        r2 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26319
  function make26319(env) {
    return H.capture(function fn26319() {
      const value = env[19];
      return value(null);
    }, env);
  }

  // F26320
  function make26320(env) {
    return H.capture(function fn26320(arg1) {
      const value = env[19];
      value(null);
      const value2 = env[29];
      const get_id = arg1.id;
      value2.current = get_id;
      const value3 = env[28];
      value3(true);
      return void 0;
    }, env);
  }

  // F26321
  function make26321(env) {
    return H.capture(function fn26321() {
      const global_Boolean = H.globalValue("Boolean");
      const value = env[2];
      const get_taskId = value.taskId;
      return global_Boolean(get_taskId);
    }, env);
  }

  // F26322 · renderTaskRow
  function make26322(env) {
    return H.capture(function renderTaskRow(arg1, arg2, arg3) {
    }, env);
  }

  // F26323 · renderSection
  function make26323(env) {
    return H.capture(function renderSection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r11 = H.scope(env);
      r8 = arg1;
      r7 = r8.scope;
      r11[0] = r7;
      r13 = r8.state;
      r9 = r8.total;
      r19 = r8.shown;
      r8 = r8.now;
      r11[1] = r8;
      r2 = void 0;
      if (!(r13 === r2)) {
        r16 = env;
        r10 = r16[20];
        r8 = r7.deviceId;
        r8 = r10[r8];
        r12 = r13.status;
        r10 = "loading";
        if (!(r12 === r10)) {
          r12 = r13.status;
          r10 = "offline";
          if (!(r12 === r10)) {
            r12 = r13.status;
            r10 = "error";
            if (!(r12 === r10)) {
              r10 = r16[4];
              r3 = r16[32];
              if (r3) {
                r9 = r19.length;
              }
              r12 = {count: null};
              r12.count = r9;
              r9 = "timers.deviceCount";
              r17 = Reflect.apply(r10, r2, [r9, r12]);
              r14 = r10;
            } else {
              r10 = r16[4];
              r9 = "timers.deviceFailed";
              r17 = Reflect.apply(r10, r2, [r9]);
              r14 = r10;
            }
          } else {
            r10 = r16[4];
            r9 = "devices.status.offline";
            r17 = Reflect.apply(r10, r2, [r9]);
            r14 = r10;
          }
        } else {
          r10 = r16[4];
          r9 = "timers.loading";
          r17 = Reflect.apply(r10, r2, [r9]);
          r14 = r10;
        }
        r10 = r13.status;
        r9 = "offline";
        if (!(r10 === r9)) {
          r10 = r13.status;
          r9 = "error";
          if (!(r10 === r9)) {
            r9 = r19.length;
            r0 = 0;
            if (!(r9 === r0)) {
              r9 = env.p;
              r10 = r9[10];
              r12 = r10.jsx;
              r9 = r9[4];
              r10 = r9.View;
              r9 = {children: null};
              r18 = r19.map;
              r15 = make33682(r11);
              r15 = Reflect.apply(r18, r19, [r15]);
              r9.children = r15;
              r19 = Reflect.apply(r12, r2, [r10, r9]);
            } else {
              r15 = env.p;
              r9 = r15[10];
              r12 = r9.jsx;
              r9 = r15[9];
              r10 = r9.default;
              r9 = {style: null, children: null};
              r15 = r15[11];
              r18 = r15.sectionNoteText;
              r15 = [];
              r15[0] = r18;
              r18 = {color: null};
              r20 = r16[3];
              r20 = r20.textMuted;
              r18.color = r20;
              r15[1] = r18;
              r9.style = r15;
              r15 = "timers.deviceEmpty";
              r15 = Reflect.apply(r14, r2, [r15]);
              r9.children = r15;
              r19 = Reflect.apply(r12, r2, [r10, r9]);
            }
          } else {
            r9 = env.p;
            r10 = r9[10];
            r12 = r10.jsx;
            r10 = r9[0];
            r9 = r9[1];
            r9 = r9[21];
            r9 = Reflect.apply(r10, r2, [r9]);
            r10 = r9.FailureView;
            r15 = r13.message;
            r3 = null;
            if (!(!(r15 == r3))) {
              r9 = "timers.deviceFailed";
              r15 = Reflect.apply(r14, r2, [r9]);
            }
            r9 = {size: "block", title: null, actions: null};
            r9.title = r15;
            r15 = r13.unavailable;
            r3 = true;
            if (!(r15 === r3)) {
              r18 = {label: null, onPress: null};
              r15 = "host.home.retry";
              r15 = Reflect.apply(r14, r2, [r15]);
              r18.label = r15;
              r15 = make33681(r11);
              r18.onPress = r15;
              r15 = [];
              r15[0] = r18;
            } else {
              r15 = [];
            }
            r9.actions = r15;
            r19 = Reflect.apply(r12, r2, [r10, r9]);
          }
        } else {
          r15 = env.p;
          r9 = r15[10];
          r12 = r9.jsx;
          r9 = r15[9];
          r10 = r9.default;
          r9 = {style: null, children: null};
          r15 = r15[11];
          r18 = r15.sectionNoteText;
          r15 = [];
          r15[0] = r18;
          r18 = {color: null};
          r20 = r16[3];
          r20 = r20.textMuted;
          r18.color = r20;
          r15[1] = r18;
          r9.style = r15;
          r13 = r13.message;
          r9.children = r13;
          r19 = Reflect.apply(r12, r2, [r10, r9]);
        }
        r3 = true;
        r4 = r8 === r3;
        r6 = r16[8];
        r12 = null;
        if (r6) {
          r18 = env.p;
          r8 = r18[10];
          r10 = r8.jsxs;
          r8 = r18[4];
          r9 = r8.Pressable;
          r8 = {onPress: null, style: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
          r11 = make33683(r11);
          r8.onPress = r11;
          r11 = make33684(r16);
          r8.style = r11;
          r11 = {expanded: null};
          r5 = !r4;
          r11.expanded = r5;
          r8.accessibilityState = r11;
          r13 = {device: null, note: null};
          r11 = r7.name;
          r13.device = r11;
          r13.note = r17;
          r11 = "timers.deviceA11y";
          r11 = Reflect.apply(r14, r2, [r11, r13]);
          r8.accessibilityLabel = r11;
          r11 = r18[10];
          r14 = r11.jsx;
          r13 = r18[0];
          r11 = r18[1];
          r11 = r11[22];
          r11 = Reflect.apply(r13, r2, [r11]);
          r13 = r11.SpringRotate;
          r0 = 90;
          if (r4) {
            r0 = 0;
          }
          r11 = {degrees: null, style: null, children: null};
          r11.degrees = r0;
          r15 = r18[11];
          r15 = r15.deviceChevron;
          r11.style = r15;
          r15 = r18[10];
          r22 = r15.jsx;
          r20 = r18[0];
          r15 = r18[1];
          r15 = r15[20];
          r15 = Reflect.apply(r20, r2, [r15]);
          r20 = r15.IconChevronRightOutline14;
          r15 = {size: 14, color: null};
          r21 = r16[3];
          r23 = r21.textMuted;
          r15.color = r23;
          r15 = Reflect.apply(r22, r2, [r20, r15]);
          r11.children = r15;
          r13 = Reflect.apply(r14, r2, [r13, r11]);
          r11 = [];
          r11[0] = r13;
          r13 = r18[10];
          r15 = r13.jsx;
          r14 = r18[0];
          r13 = r18[1];
          r13 = r13[23];
          r13 = Reflect.apply(r14, r2, [r13]);
          r14 = r13.DevicePlatformIcon;
          r13 = {kind: null, size: 15, color: null};
          r22 = r18[0];
          r20 = r18[1];
          r20 = r20[24];
          r20 = Reflect.apply(r22, r2, [r20]);
          r22 = r20.deviceIconKind;
          r20 = r7.hostPlatform;
          r20 = Reflect.apply(r22, r2, [r20]);
          r13.kind = r20;
          r20 = r21.textSecondary;
          r13.color = r20;
          r13 = Reflect.apply(r15, r2, [r14, r13]);
          r11[1] = r13;
          r13 = r18[10];
          r15 = r13.jsx;
          r13 = r18[9];
          r14 = r13.default;
          r13 = {style: null, numberOfLines: 1, children: null};
          r20 = r18[11];
          r22 = r20.deviceName;
          r20 = [];
          r20[0] = r22;
          r22 = {color: null};
          r23 = r21.text;
          r22.color = r23;
          r20[1] = r22;
          r13.style = r20;
          r20 = r7.name;
          r13.children = r20;
          r13 = Reflect.apply(r15, r2, [r14, r13]);
          r11[2] = r13;
          r13 = r18[10];
          r15 = r13.jsx;
          r13 = r18[9];
          r14 = r13.default;
          r13 = {style: null, numberOfLines: 1, children: null};
          r18 = r18[11];
          r20 = r18.deviceNote;
          r18 = [];
          r18[0] = r20;
          r20 = {color: null};
          r21 = r21.textMuted;
          r20.color = r21;
          r18[1] = r20;
          r13.style = r18;
          r13.children = r17;
          r13 = Reflect.apply(r15, r2, [r14, r13]);
          r11[3] = r13;
          r8.children = r11;
          r12 = Reflect.apply(r10, r2, [r9, r8]);
        }
        r20 = env.p;
        r8 = r20[10];
        r10 = r8.jsxs;
        r8 = r20[4];
        r9 = r8.View;
        r8 = {style: null, children: null};
        r11 = r20[11];
        r11 = r11.section;
        r8.style = r11;
        r11 = [];
        r11[0] = r12;
        r12 = r19;
        if (r6) {
          r13 = r20[10];
          r15 = r13.jsx;
          r14 = r20[0];
          r13 = r20[1];
          r13 = r13[25];
          r13 = Reflect.apply(r14, r2, [r13]);
          r14 = r13.CollapsibleSection;
          r13 = {expanded: null, animate: null, children: null};
          r4 = !r4;
          r13.expanded = r4;
          r17 = r16[22];
          r16 = r7.deviceId;
          r16 = r17[r16];
          r3 = r16 === r3;
          r13.animate = r3;
          r16 = r20[10];
          r18 = r16.jsx;
          r16 = r20[4];
          r17 = r16.View;
          r16 = {style: null, children: null};
          r20 = r20[11];
          r20 = r20.sectionBody;
          r16.style = r20;
          r16.children = r19;
          r16 = Reflect.apply(r18, r2, [r17, r16]);
          r13.children = r16;
          r12 = Reflect.apply(r15, r2, [r14, r13]);
        }
        r11[1] = r12;
        r8.children = r11;
        r7 = r7.deviceId;
        if (!(r7)) {
          r7 = "__device__";
        }
        r7 = Reflect.apply(r10, r2, [r9, r8, r7]);
        return r7;
      }
      r2 = null;
      return r2;
    }, env);
  }

  // F26324
  function make26324(env) {
    return H.capture(function fn26324(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r8 = env;
      r5 = H.scope(env);
      r1 = arg1;
      r5[0] = r1;
      r3 = r8[15];
      r2 = r1.key;
      r0 = r3 === r2;
      r11 = "transparent";
      if (r0) {
        r2 = r8[3];
        r11 = r2.surface;
      }
      r9 = env.p;
      r6 = r9[10];
      r4 = r6.jsx;
      r2 = r9[4];
      r3 = r2.TouchableOpacity;
      r2 = {onPress: null, accessibilityRole: "button", accessibilityState: null, style: null, children: null};
      r5 = make33685(r5);
      r2.onPress = r5;
      r5 = {selected: null};
      r5.selected = r0;
      r2.accessibilityState = r5;
      r5 = r9[11];
      r10 = r5.filter;
      r7 = [];
      r7[0] = r10;
      r10 = {backgroundColor: null};
      r10.backgroundColor = r11;
      r7[1] = r10;
      r2.style = r7;
      r7 = r6.jsx;
      r6 = r9[9];
      r6 = r6.default;
      r5 = r5.filterText;
      r10 = [];
      r10[0] = r5;
      r5 = r8[3];
      if (!(r0)) {
        r12 = r5.textSecondary;
      } else {
        r12 = r5.text;
      }
      r5 = {style: null, children: null};
      r11 = {color: null};
      r11.color = r12;
      r10[1] = r11;
      r5.style = r10;
      r10 = r9[0];
      r9 = r9[1];
      r9 = r9[17];
      r0 = void 0;
      r9 = Reflect.apply(r10, r0, [r9]);
      r10 = r9.scheduleFilterLabel;
      r9 = r1.key;
      r8 = r8[4];
      r8 = Reflect.apply(r10, r0, [r9, r8]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = r1.key;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F26325 · onPress
  function make26325(env) {
    return H.capture(function onPress() {
      const value = env[14];
      return value("");
    }, env);
  }

  // F26326 · onSaved
  function make26326(env) {
    return H.capture(function onSaved(arg1) {
      const value = env[29];
      const get_id = arg1.id;
      value.current = get_id;
      const value2 = env[28];
      value2(true);
      return void 0;
    }, env);
  }

  // F33664
  function make33664(env) {
    return H.capture(function fn33664(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[6];
      return get_deviceId === value;
    }, env);
  }

  // F33665
  function make33665(env) {
    return H.capture(function fn33665(arg1) {
      const value = {deviceId: null, name: null, hostPlatform: null, online: null};
      const get_deviceId = arg1.deviceId;
      value.deviceId = get_deviceId;
      const get_name = arg1.name;
      value.name = get_name;
      const get_hostPlatform = arg1.hostPlatform;
      value.hostPlatform = get_hostPlatform;
      const get_online = arg1.online;
      value.online = get_online;
      return value;
    }, env);
  }

  // F33666
  function make33666(env) {
    return H.capture(function fn33666(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37306(scope));
    }, env);
  }

  // F33667
  function make33667(env) {
    return H.capture(function fn33667(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F33668
  function make33668(env) {
    return H.capture(function fn33668(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37307(scope));
    }, env);
  }

  // F33669 · retryDevice
  function make33669(env) {
    return H.capture(function retryDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F33670
  function make33670(env) {
    return H.capture(function fn33670(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make37308(scope));
    }, env);
  }

  // F33671
  function make33671(env) {
    return H.capture(function fn33671(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F33672
  function make33672(env) {
    return H.capture(function fn33672(arg1) {
      const get_status = arg1.status;
      return get_status === "loading";
    }, env);
  }

  // F33673
  function make33673(env) {
    return H.capture(function fn33673(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F33674
  function make33674(env) {
    return H.capture(function fn33674() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37309(scope));
    }, env);
  }

  // F33675
  function make33675(env) {
    return H.capture(function fn33675(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r3 = r1[0];
      r2 = r4[r3];
      r0 = true;
      r1 = r4;
      if (!(r2 === r0)) {
        r2 = {};
        r6 = r2;
        r5 = r4;
        r4 = H.spread(r6, r5);
        H.own(r2, r3, r0, true);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F33676
  function make33676(env) {
    return H.capture(function fn33676(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const value3 = arg1[value2];
      const value4 = value3 !== true;
      H.own(value, value2, value4, true);
      return value;
    }, env);
  }

  // F33677
  function make33677(env) {
    return H.capture(function fn33677(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r10 = arg1;
            r6 = r5[9];
            r4 = r10.deviceId;
            r6 = r6[r4];
            r4 = env.p;
            r8 = r4[0];
            r7 = r4[1];
            r4 = r7[17];
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r4]);
            r9 = r4.sortScheduleEntries;
            r2 = null;
            r3 = r6 == r2;
            r4 = void 0;
            if (r3) { block = 64; continue; }
            r4 = r6.records;
          case 64:
            if (!(r4 == r2)) { block = 72; continue; }
            r4 = [];
          case 72:
            r9 = Reflect.apply(r9, r1, [r4]);
            r4 = {scope: null, state: null, total: null, shown: null, now: null};
            r4.scope = r10;
            r4.state = r6;
            r10 = r9.length;
            r4.total = r10;
            r7 = r7[17];
            r7 = Reflect.apply(r8, r1, [r7]);
            r8 = r7.filterScheduleEntries;
            r7 = r5[13];
            r5 = r5[15];
            r5 = Reflect.apply(r8, r1, [r9, r7, r5]);
            r4.shown = r5;
            if (r6 === r1) { block = 154; continue; }
            r5 = r6.serverNow;
            r0 = 0;
            if (r5 > r0) { block = 173; continue; }
          case 154:
            r5 = globalThis;
            r7 = H.globalValue("Date");
            r5 = r7.now;
            r5 = Reflect.apply(r5, r7, []);
            block = 179; continue;
          case 173:
            r5 = r6.serverNow;
          case 179:
            r4.now = r5;
            return r4;
        }
      }
    }, env);
  }

  // F33678
  function make33678(env) {
    return H.capture(function fn33678(arg1) {
      const get_id = arg1.id;
      const value = env[17];
      const get_taskId = value.taskId;
      return get_id === get_taskId;
    }, env);
  }

  // F33679 · onPress
  function make33679(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[33];
      const value2 = env[1];
      const value3 = env[0];
      const get_id = value3.id;
      return value(value2, get_id);
    }, env);
  }

  // F33680 · style
  function make33680(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.row;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[3];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F33681 · onPress
  function make33681(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[27];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F33682
  function make33682(env) {
    return H.capture(function fn33682(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      r8 = env.p.p;
      r2 = r8[10];
      r5 = r2.jsxs;
      r2 = r8[3];
      r2 = r2.default;
      r4 = r2.Fragment;
      r15 = null;
      r0 = 0;
      r3 = arg2;
      r2 = null;
      if (!(r3 === r0)) {
        r3 = r8[10];
        r7 = r3.jsx;
        r3 = r8[4];
        r6 = r3.View;
        r3 = {style: null};
        r8 = r8[11];
        r9 = r8.separator;
        r8 = [];
        r8[0] = r9;
        r9 = {backgroundColor: null};
        r10 = env.p;
        r10 = r10[3];
        r10 = r10.border;
        r9.backgroundColor = r10;
        r8[1] = r9;
        r3.style = r8;
        r1 = void 0;
        r2 = Reflect.apply(r7, r1, [r6, r3]);
      }
      r8 = env;
      r6 = [];
      r6[0] = r2;
      r3 = env.p;
      r2 = r3[35];
      r7 = r8[0];
      r7 = r7.deviceId;
      r8 = r8[1];
      if (!(typeof r2 === "function")) {
        r35 = "Trying to call a non-function";
        r2 = H.invalid(r35);
      }
      r2 = arg1;
      r10 = H.scope(r3);
      r10[0] = r2;
      r10[1] = r7;
      r19 = r3.p;
      r28 = r19[0];
      r27 = r19[1];
      r7 = r27[17];
      r1 = void 0;
      r7 = Reflect.apply(r28, r1, [r7]);
      r7 = r7.isScheduleOverdue;
      r21 = Reflect.apply(r7, r1, [r2, r8]);
      r7 = r27[17];
      r7 = Reflect.apply(r28, r1, [r7]);
      r7 = r7.scheduleStateLabel;
      r20 = r3[4];
      r30 = Reflect.apply(r7, r1, [r2, r20]);
      r7 = r27[17];
      r7 = Reflect.apply(r28, r1, [r7]);
      r7 = r7.scheduleNextRunLabel;
      r18 = Reflect.apply(r7, r1, [r2, r8, r20]);
      r7 = r19[10];
      r9 = r7.jsxs;
      r7 = r19[4];
      r8 = r7.Pressable;
      r7 = {onPress: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r10 = make33679(r10);
      r7.onPress = r10;
      r10 = make33680(r3);
      r7.style = r10;
      r11 = {title: null, state: null, frequency: null};
      r10 = r2.title;
      r11.title = r10;
      r10 = r30;
      if (!(!(r10 == r15))) {
        r12 = "timers.stateOn";
        r10 = Reflect.apply(r20, r1, [r12]);
      }
      r11.state = r10;
      r10 = r27[17];
      r10 = Reflect.apply(r28, r1, [r10]);
      r10 = r10.scheduleFrequencyLabel;
      r10 = Reflect.apply(r10, r1, [r2, r20]);
      r11.frequency = r10;
      r10 = "timers.rowA11y";
      r10 = Reflect.apply(r20, r1, [r10, r11]);
      r7.accessibilityLabel = r10;
      r10 = r19[10];
      r12 = r10.jsx;
      r10 = r19[4];
      r11 = r10.View;
      r10 = {style: null, children: null};
      r13 = r19[11];
      r13 = r13.rowIcon;
      r10.style = r13;
      r13 = r19[10];
      r16 = r13.jsx;
      r13 = r27[20];
      r13 = Reflect.apply(r28, r1, [r13]);
      r14 = r13.IconClockOutline16;
      r13 = {size: 16, color: null};
      r3 = r3[3];
      r17 = r3.textMuted;
      r13.color = r17;
      r13 = Reflect.apply(r16, r1, [r14, r13]);
      r10.children = r13;
      r11 = Reflect.apply(r12, r1, [r11, r10]);
      r10 = [];
      r10[0] = r11;
      r11 = r19[10];
      r13 = r11.jsxs;
      r11 = r19[4];
      r12 = r11.View;
      r11 = {style: null, children: null};
      r14 = r19[11];
      r14 = r14.rowBody;
      r11.style = r14;
      r14 = r19[10];
      r22 = r14.jsxs;
      r14 = r19[4];
      r17 = r14.View;
      r14 = {style: null, children: null};
      r16 = r19[11];
      r16 = r16.rowTitleLine;
      r14.style = r16;
      r16 = r19[10];
      r25 = r16.jsx;
      r16 = r19[9];
      r24 = r16.default;
      r23 = r19[11];
      r23 = r23.rowTitle;
      r26 = [];
      r26[0] = r23;
      r29 = r2.state;
      r23 = "inactive";
      if (!(r29 === r23)) {
        r31 = r3.text;
      } else {
        r31 = r3.textSecondary;
      }
      r23 = {style: null, numberOfLines: 1, children: null};
      r29 = {color: null};
      r29.color = r31;
      r26[1] = r29;
      r23.style = r26;
      r26 = r2.title;
      r23.children = r26;
      r24 = Reflect.apply(r25, r1, [r24, r23]);
      r23 = [];
      r23[0] = r24;
      r24 = r19[10];
      r26 = r24.jsx;
      r25 = r16.default;
      r24 = {style: null, numberOfLines: 1, children: null};
      r29 = r19[11];
      r31 = r29.rowFrequency;
      r29 = [];
      r29[0] = r31;
      r31 = {color: null};
      r32 = r3.textMuted;
      r31.color = r32;
      r29[1] = r31;
      r24.style = r29;
      r29 = [];
      r29[0] = r30;
      r27 = r27[17];
      r27 = Reflect.apply(r28, r1, [r27]);
      r27 = r27.scheduleFrequencyLabel;
      r27 = Reflect.apply(r27, r1, [r2, r20]);
      r29[1] = r27;
      r28 = r29.filter;
      r27 = globalThis;
      r27 = H.globalValue("Boolean");
      r29 = Reflect.apply(r28, r29, [r27]);
      r28 = r29.join;
      r27 = " · ";
      r27 = Reflect.apply(r28, r29, [r27]);
      r24.children = r27;
      r24 = Reflect.apply(r26, r1, [r25, r24]);
      r23[1] = r24;
      r14.children = r23;
      r17 = Reflect.apply(r22, r1, [r17, r14]);
      r14 = [];
      r14[0] = r17;
      r15 = null;
      if (!(r18 === r15)) {
        r17 = r19[10];
        r17 = r17.jsx;
        r16 = r16.default;
        r19 = r19[11];
        r22 = r19.rowNextRun;
        r19 = [];
        r19[0] = r22;
        if (!(r21)) {
          r22 = r3.textMuted;
        } else {
          r22 = r3.attention;
        }
        r3 = {style: null, numberOfLines: 1, children: null};
        r21 = {color: null};
        r21.color = r22;
        r19[1] = r21;
        r3.style = r19;
        r19 = {time: null};
        r19.time = r18;
        r18 = "timers.nextRun";
        r18 = Reflect.apply(r20, r1, [r18, r19]);
        r3.children = r18;
        r15 = Reflect.apply(r17, r1, [r16, r3]);
      }
      r3 = {children: null};
      r14[1] = r15;
      r11.children = r14;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r10[1] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.id;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F33683 · onPress
  function make33683(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[31];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(get_deviceId);
    }, env);
  }

  // F33684 · style
  function make33684(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r2 = r0.deviceHead;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[3];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F33685 · onPress
  function make33685(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[16];
      const value2 = env[0];
      const get_key = value2.key;
      return value(get_key);
    }, env);
  }

  // F33686 · onDeleted
  function make33686(env) {
    return H.capture(function onDeleted() {
      return void 0;
    }, env);
  }

  // F37306 · ?anon_0_
  function make37306(env) {
    return H.capture(function fn37306(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 814; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = "timers.deviceOffline";
              r14 = void 0;
              r13 = null;
              r12 = env.p;
              r11 = false;
              r10 = "timers.unsupported";
              r9 = "schedule-unavailable";
              r8 = globalThis;
              if (r17 === r7) { block = 780; continue; }
            case 69:
              handler = 745;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 520; continue; }
              if (r5 === r17) { block = 310; continue; }
              if (r4 === r17) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (!(r3 === r4)) { block = 152; continue; }
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 129:
              handler = 745;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 138:
              handler = 745;
              if (r3 === r5) { block = 301; continue; }
              if (r3 === r4) { block = 278; continue; }
            case 152:
              handler = 745;
              r17 = r1[2];
              r17[0] = r0;
              r18 = {status: "ready", records: null, serverNow: null};
              r19 = r17[0];
              r19 = r19.records;
              r18.records = r19;
              r17 = r17[0];
              r17 = r17.serverNow;
              if (!(typeof r17 === "number")) { block = 220; continue; }
              r17 = r1[2];
              r17 = r17[0];
              r17 = r17.serverNow;
              if (r17 > r16) { block = 237; continue; }
            case 220:
              handler = 745;
              r19 = H.globalValue("Date");
              r17 = r19.now;
              r17 = Reflect.apply(r17, r19, []);
              block = 251; continue;
            case 237:
              handler = 745;
              r19 = r1[2];
              r19 = r19[0];
              r17 = r19.serverNow;
            case 251:
              handler = 745;
              r18.serverNow = r17;
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 278:
              handler = 745;
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 301:
              handler = 745;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 310:
              handler = 745;
              r18 = r1[2];
              r17 = r1[3];
              r19 = r1[4];
              r6 = r19;
              r1[5] = r16;
              r18[2] = r19;
              r18 = r18[2];
              r17 = r17.p.p;
              r19 = r17[0];
              r17 = r17[1];
              r17 = r17[14];
              r17 = Reflect.apply(r19, r14, [r17]);
              r17 = r17.ApiError;
              r17 = r18 instanceof r17;
              if (!r17) { block = 388; continue; }
              r18 = r1[2];
              r18 = r18[2];
              r18 = r18.code;
              r17 = r18 === r9;
            case 388:
              handler = 745;
              r19 = r1[2];
              r19[1] = r17;
              r18 = {status: "error", records: null, serverNow: 0, message: null, unavailable: null};
              r17 = [];
              r18.records = r17;
              r20 = r19[1];
              r17 = r1[3];
              if (r20) { block = 472; continue; }
              r20 = r17.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[15];
              r20 = Reflect.apply(r21, r14, [r20]);
              r21 = r20.errMsg;
              r20 = r19[2];
              r19 = r17.p;
              r19 = r19[4];
              r19 = Reflect.apply(r21, r14, [r20, r19]);
              block = 485; continue;
            case 472:
              handler = 745;
              r17 = r17.p;
              r17 = r17[4];
              r19 = Reflect.apply(r17, r14, [r10]);
            case 485:
              handler = 745;
              r17 = r1[2];
              r18.message = r19;
              r17 = r17[1];
              r18.unavailable = r17;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 520:
              handler = 745;
              if (r3 === r5) { block = 736; continue; }
              if (r3 === r4) { block = 717; continue; }
              r1[3] = r12;
              r18 = H.scope(null);
              r1[2] = r18;
              r19 = r1[0];
              r17 = r1[1];
              r18[0] = r14;
              r18[1] = r14;
              if (r17 === r11) { block = 663; continue; }
              if (r19 === r14) { block = 663; continue; }
              r1[5] = r5;
              r17 = r12.p;
              r18 = r17[5];
              if (!(r18 === r13)) { block = 625; continue; }
              r17 = r19.scheduleCatalog;
              r20 = Reflect.apply(r17, r19, []);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r20;
              return r17;
            case 625:
              handler = 745;
              r17 = r19.scheduleList;
              r18 = Reflect.apply(r17, r19, [r18]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 663:
              handler = 745;
              r18 = {status: "offline", records: null, serverNow: 0, message: null};
              r17 = [];
              r18.records = r17;
              r17 = r12.p;
              r17 = r17[4];
              r17 = Reflect.apply(r17, r14, [r15]);
              r18.message = r17;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 717:
              handler = 745;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 736:
              handler = 745;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 745:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 771; continue; }
              r1[6] = r5;
              block = 69; continue;
            case 771:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 780:
              handler = -1;
              if (r3 === r5) { block = 812; continue; }
              if (r3 === r4) { block = 800; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 800:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 812:
              handler = -1;
              throw r0;
            case 814:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37307 · ?anon_0_
  function make37307(env) {
    return H.capture(function fn37307(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 902; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = env.p;
              r11 = r12.p;
              r10 = "common.retryFailed";
              r9 = false;
              r8 = "ready";
              if (r15 === r7) { block = 868; continue; }
            case 63:
              handler = 820;
              r2 = r4;
              r1[6] = r4;
              r15 = r1[5];
              if (r14 === r15) { block = 585; continue; }
              if (r5 === r15) { block = 532; continue; }
              if (r4 === r15) { block = 386; continue; }
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 314; continue; }
              r16 = r1[1];
              r15 = r1[2];
              r16[2] = r0;
              r16 = r16[1];
              r15 = r15.p;
              r15 = r15[24];
              r15 = r15.current;
              if (!(r16 === r15)) { block = 251; continue; }
              r16 = r1[1];
              r15 = r1[2];
              r17 = r15.p;
              r18 = r17[10];
              r17 = make38527(r16);
              r17 = Reflect.apply(r18, r13, [r17]);
              r15 = r15.p.p;
              r17 = r15[0];
              r15 = r15[1];
              r15 = r15[16];
              r15 = Reflect.apply(r17, r13, [r15]);
              r17 = r15.reportRetryResult;
              r15 = r16[2];
              r15 = r15.status;
              r16 = r16[2];
              r18 = r16.status;
              r16 = void 0;
              if (r18 === r8) { block = 232; continue; }
              r18 = r1[1];
              r18 = r18[2];
              r16 = r18.message;
            case 232:
              handler = 820;
              r15 = r15 === r8;
              r15 = Reflect.apply(r17, r13, [r15, r16]);
              r1[4] = r5;
              block = 469; continue;
            case 251:
              handler = 820;
              r1[4] = r14;
              r15 = r1[1];
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[26];
              r17 = r16.current;
              r16 = r17.delete;
              r15 = r15[0];
              r15 = r15.deviceId;
              r15 = Reflect.apply(r16, r17, [r15]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 314:
              handler = 820;
              r1[4] = r14;
              r15 = r1[1];
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[26];
              r17 = r16.current;
              r16 = r17.delete;
              r15 = r15[0];
              r15 = r15.deviceId;
              r15 = Reflect.apply(r16, r17, [r15]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 377:
              handler = 820;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 386:
              handler = 820;
              r16 = r1[1];
              r15 = r1[2];
              r1[4] = r5;
              r16 = r16[1];
              r15 = r15.p;
              r15 = r15[24];
              r15 = r15.current;
              if (!(r16 === r15)) { block = 469; continue; }
              r15 = r1[2];
              r16 = r15.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[16];
              r16 = Reflect.apply(r17, r13, [r16]);
              r16 = r16.reportRetryResult;
              r15 = r15.p;
              r15 = r15[4];
              r15 = Reflect.apply(r15, r13, [r10]);
              r15 = Reflect.apply(r16, r13, [r9, r15]);
            case 469:
              handler = 820;
              r1[4] = r14;
              r15 = r1[1];
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[26];
              r17 = r16.current;
              r16 = r17.delete;
              r15 = r15[0];
              r15 = r15.deviceId;
              r15 = Reflect.apply(r16, r17, [r15]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 532:
              handler = 820;
              r16 = r1[1];
              r17 = r1[2];
              r15 = r1[3];
              r6 = r15;
              r1[4] = r14;
              r17 = r17.p;
              r17 = r17[26];
              r18 = r17.current;
              r17 = r18.delete;
              r16 = r16[0];
              r16 = r16.deviceId;
              r16 = Reflect.apply(r17, r18, [r16]);
              throw r15;
            case 585:
              handler = 820;
              if (r3 === r5) { block = 811; continue; }
              if (r3 === r4) { block = 792; continue; }
              r1[2] = r12;
              r16 = H.scope(null);
              r1[1] = r16;
              r15 = r1[0];
              r16[0] = r15;
              r16[1] = r13;
              r16[2] = r13;
              r17 = r11[26];
              r19 = r17.current;
              r18 = r19.has;
              r17 = r15.deviceId;
              r17 = Reflect.apply(r18, r19, [r17]);
              if (r17) { block = 773; continue; }
              r17 = r11[26];
              r19 = r17.current;
              r18 = r19.add;
              r17 = r15.deviceId;
              r17 = Reflect.apply(r18, r19, [r17]);
              r17 = r11[24];
              r17 = r17.current;
              r16[1] = r17;
              r17 = r11[10];
              r16 = make38526(r16);
              r16 = Reflect.apply(r17, r13, [r16]);
              r1[4] = r4;
              r17 = r11[25];
              r19 = r11[0];
              r18 = r19.get;
              r16 = r15.deviceId;
              r16 = Reflect.apply(r18, r19, [r16]);
              r15 = r15.online;
              r16 = Reflect.apply(r17, r13, [r16, r15]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 773:
              handler = 820;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 792:
              handler = 820;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 811:
              handler = 820;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 820:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[3] = r15;
              r15 = r1[4];
              if (r14 === r15) { block = 859; continue; }
              if (r5 === r15) { block = 850; continue; }
              r1[5] = r4;
              block = 63; continue;
            case 850:
              handler = -1;
              r1[5] = r5;
              block = 63; continue;
            case 859:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 868:
              handler = -1;
              if (r3 === r5) { block = 900; continue; }
              if (r3 === r4) { block = 888; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 888:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 900:
              handler = -1;
              throw r0;
            case 902:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37308 · ?anon_0_
  function make37308(env) {
    return H.capture(function fn37308(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 337; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 300; continue; }
              handler = 289;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 289;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 289;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 289;
              r5 = 1;
              if (r3 === r5) { block = 280; continue; }
              if (r3 === r4) { block = 261; continue; }
              r7 = env.p;
              r10 = r7.p;
              r7 = H.scope(r10);
              r8 = r1[0];
              r11 = r10[24];
              r9 = r11.current;
              r9 = H.inc(r9);
              r11.current = r9;
              r7[0] = r9;
              if (r8) { block = 190; continue; }
              r11 = r10[10];
              r9 = void 0;
              r8 = make38528(r10);
              r8 = Reflect.apply(r11, r9, [r8]);
            case 190:
              handler = 289;
              r8 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r11 = r10[7];
              r10 = r11.map;
              r12 = void 0;
              r7 = make38529(r7);
              r7 = Reflect.apply(r7, r12, []);
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 261:
              handler = 289;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 280:
              handler = 289;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 289:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 300:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 335; continue; }
              if (r3 === r4) { block = 323; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 323:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 335:
              handler = -1;
              throw r0;
            case 337:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37309 · ?anon_0_
  function make37309(env) {
    return H.capture(function fn37309() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 336; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = true;
              r9 = void 0;
              r8 = false;
              if (r13 === r7) { block = 302; continue; }
            case 53:
              handler = 267;
              r2 = r4;
              r1[4] = r4;
              r13 = r1[1];
              if (r12 === r13) { block = 187; continue; }
              if (r5 === r13) { block = 161; continue; }
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 116; continue; }
              r1[3] = r12;
              r13 = r1[0];
              r13 = r13[12];
              r13 = Reflect.apply(r13, r9, [r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 116:
              handler = 267;
              r1[3] = r12;
              r13 = r1[0];
              r13 = r13[12];
              r13 = Reflect.apply(r13, r9, [r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 152:
              handler = 267;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 161:
              handler = 267;
              r14 = r1[0];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r14 = r14[12];
              r14 = Reflect.apply(r14, r9, [r8]);
              throw r13;
            case 187:
              handler = 267;
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 239; continue; }
              r1[0] = r11;
              r1[3] = r5;
              r13 = r11[28];
              r14 = Reflect.apply(r13, r9, [r10]);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 239:
              handler = 267;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 258:
              handler = 267;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 267:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 293; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 293:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 302:
              handler = -1;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 322; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 322:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 334:
              handler = -1;
              throw r0;
            case 336:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38526
  function make38526(env) {
    return H.capture(function fn38526(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      const value3 = {status: "loading", records: null, serverNow: 0};
      const value4 = [];
      value3.records = value4;
      H.own(value, get_deviceId, value3, true);
      return value;
    }, env);
  }

  // F38527
  function make38527(env) {
    return H.capture(function fn38527(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      const value3 = env[2];
      H.own(value, get_deviceId, value3, true);
      return value;
    }, env);
  }

  // F38528
  function make38528(env) {
    return H.capture(function fn38528() {
      var r0, r1, r2, r3, r4, r5, r6, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = {};
              r1 = env;
              r1 = r1[7];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 17:
              handler = -1;
              r4 = r3;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 67; continue; }
              handler = 60;
              r5 = r4.deviceId;
              r4 = {status: "loading", records: null, serverNow: 0};
              r6 = [];
              r4.records = r6;
              r0[r5] = r4;
              block = 17; continue;
            case 60:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 67:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38529
  function make38529(env) {
    return H.capture(function fn38529() {
      const scope = H.scope(env);
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make39041(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make39042(scope);
    }, env);
  }

  // F39041
  function make39041(env) {
    return H.capture(function fn39041(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make39230(scope));
    }, env);
  }

  // F39042
  function make39042(env) {
    return H.capture(function fn39042(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F39230 · ?anon_0_
  function make39230(env) {
    return H.capture(function fn39230(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 388; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 351; continue; }
              handler = 340;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 204; continue; }
              r5 = 1;
              if (r3 === r5) { block = 195; continue; }
              if (r3 === r4) { block = 176; continue; }
              r7 = r1[1];
              r5 = r1[2];
              r7[1] = r0;
              r7 = r5.p;
              r7 = r7[0];
              r5 = r5.p.p;
              r5 = r5[24];
              r5 = r5.current;
              if (!(r7 === r5)) { block = 157; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r7 = r7.p.p;
              r8 = r7[10];
              r7 = void 0;
              r5 = make39296(r5);
              r5 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 157:
              handler = 340;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 176:
              handler = 340;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 195:
              handler = 340;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 204:
              handler = 340;
              r5 = 1;
              if (r3 === r5) { block = 331; continue; }
              if (r3 === r4) { block = 312; continue; }
              r8 = env.p;
              r1[2] = r8;
              r9 = H.scope(null);
              r1[1] = r9;
              r7 = r1[0];
              r9[0] = r7;
              r10 = void 0;
              r9[1] = r10;
              r8 = r8.p.p;
              r9 = r8[25];
              r12 = r8[0];
              r11 = r12.get;
              r8 = r7.deviceId;
              r8 = Reflect.apply(r11, r12, [r8]);
              r7 = r7.online;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 312:
              handler = 340;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 331:
              handler = 340;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 340:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 351:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 386; continue; }
              if (r3 === r4) { block = 374; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 374:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 386:
              handler = -1;
              throw r0;
            case 388:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39296
  function make39296(env) {
    return H.capture(function fn39296(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      const value3 = env[1];
      H.own(value, get_deviceId, value3, true);
      return value;
    }, env);
  }

  return make2267(void 0);
};
