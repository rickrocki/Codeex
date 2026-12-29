// Metro 2996 · FeedbackThreadScreen
module.exports = function(H) {
  // F2997
  function make2997(env) {
    return H.capture(function module2996(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[16] = make19123(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FeedbackThreadScreen = make19124(scope);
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
      const value30 = dependencies[0];
      const imported20 = metroRequire(value30);
      const get_default10 = imported20.default;
      const value31 = dependencies[12];
      const imported21 = metroRequire(value31);
      const value32 = Reflect.apply(get_default10, imported20, [imported21]);
      scope[12] = value32;
      const value33 = dependencies[0];
      const imported22 = metroRequire(value33);
      const get_default11 = imported22.default;
      const value34 = dependencies[13];
      const imported23 = metroRequire(value34);
      const value35 = Reflect.apply(get_default11, imported22, [imported23]);
      scope[13] = value35;
      const value36 = dependencies[14];
      const imported24 = metroRequire(value36);
      scope[14] = imported24;
      scope[15] = 120;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value37 = {flex: null, listViewport: null, list: null, intro: null, introText: null, messageBlock: null, stamp: null, stampStart: null, stampEnd: null, attachments: null, attachmentsStart: null, attachmentsEnd: null, thumb: null, fileRow: null, fileName: null, fileSize: null, closed: null, anchor: null, statusRow: null, status: null};
      const value38 = {flex: 1};
      value37.flex = value38;
      const value39 = {overflow: "hidden"};
      value37.listViewport = value39;
      const value40 = {paddingHorizontal: 12, paddingTop: 12, gap: 10};
      value37.list = value40;
      const value41 = {borderRadius: 14, borderCurve: "continuous", padding: 14};
      value37.intro = value41;
      const value42 = {fontSize: 14, lineHeight: 21};
      value37.introText = value42;
      const value43 = {gap: 4};
      value37.messageBlock = value43;
      const value44 = {fontSize: 10};
      value37.stamp = value44;
      const value45 = {paddingLeft: 6, alignSelf: "flex-start"};
      value37.stampStart = value45;
      const value46 = {paddingRight: 6, alignSelf: "flex-end"};
      value37.stampEnd = value46;
      const value47 = {flexDirection: "row", flexWrap: "wrap", gap: 6};
      value37.attachments = value47;
      const value48 = {justifyContent: "flex-start", paddingLeft: 6};
      value37.attachmentsStart = value48;
      const value49 = {justifyContent: "flex-end", paddingRight: 6};
      value37.attachmentsEnd = value49;
      const value50 = {width: 96, height: 96, borderRadius: 10};
      value37.thumb = value50;
      const value51 = {flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8};
      value37.fileRow = value51;
      const value52 = {fontSize: 13, maxWidth: 180};
      value37.fileName = value52;
      const value53 = {fontSize: 11};
      value37.fileSize = value53;
      const value54 = {fontSize: 11, alignSelf: "center", paddingVertical: 6};
      value37.closed = value54;
      const value55 = {position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 10};
      value37.anchor = value55;
      const value56 = {paddingHorizontal: 20, paddingBottom: 2, gap: 2};
      value37.statusRow = value56;
      const value57 = {fontSize: 11};
      value37.status = value57;
      const value58 = Reflect.apply(get_create, get_StyleSheet, [value37]);
      scope[17] = value58;
      return void 0;
    }, env);
  }

  // F19123 · draftNameForMedia
  function make19123(env) {
    return H.capture(function draftNameForMedia(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (!r1) { block = 18; continue; }
            r2 = r1.trim;
            r2 = Reflect.apply(r2, r1, []);
            if (r2) { block = 105; continue; }
          case 18:
            r4 = arg2;
            r0 = null;
            if (!(r4 == r0)) { block = 31; continue; }
            r4 = "image/jpeg";
          case 31:
            r3 = r4.split;
            r2 = "/";
            r2 = Reflect.apply(r3, r4, [r2]);
            r6 = r2[1];
            if (r6) { block = 56; continue; }
            r6 = "jpg";
          case 56:
            r2 = globalThis;
            r4 = H.globalValue("Date");
            r3 = r4.now;
            r5 = Reflect.apply(r3, r4, []);
            r2 = H.globalValue("HermesInternal");
            r4 = r2.concat;
            r3 = ".";
            r2 = "attachment-";
            r2 = Reflect.apply(r4, r2, [r5, r3, r6]);
            return r2;
          case 105:
            return r1;
        }
      }
    }, env);
  }

  // F19124 · FeedbackThreadScreen
  function make19124(env) {
    return H.capture(function FeedbackThreadScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r17 = H.scope(env);
            r7 = arg1;
            r48 = r7.threadKey;
            r17[0] = r48;
            r57 = r7.intent;
            r17[1] = r57;
            r13 = r7.onBack;
            r2 = void 0;
            r17[2] = r2;
            r17[3] = r2;
            r17[4] = r2;
            r17[5] = r2;
            r17[6] = r2;
            r17[7] = r2;
            r17[8] = r2;
            r17[9] = r2;
            r17[10] = r2;
            r17[11] = r2;
            r17[12] = r2;
            r17[13] = r2;
            r17[14] = r2;
            r17[15] = r2;
            r17[16] = r2;
            r17[17] = r2;
            r17[18] = r2;
            r17[19] = r2;
            r17[20] = r2;
            r17[21] = r2;
            r17[22] = r2;
            r17[23] = r2;
            r17[24] = r2;
            r17[25] = r2;
            r17[26] = r2;
            r17[27] = r2;
            r17[28] = r2;
            r17[29] = r2;
            r17[30] = r2;
            r17[31] = r2;
            r17[32] = r2;
            r17[33] = r2;
            r17[34] = r2;
            r17[35] = r2;
            r17[36] = r2;
            r17[37] = r2;
            r25 = r15[0];
            r24 = r15[1];
            r7 = r24[17];
            r7 = Reflect.apply(r25, r2, [r7]);
            r8 = r7.useEdgeBackGesture;
            r7 = r24[17];
            r7 = Reflect.apply(r25, r2, [r7]);
            r7 = r7.EDGE_BACK_SLIDE;
            r10 = Reflect.apply(r8, r2, [r13, r7]);
            r7 = r24[18];
            r7 = Reflect.apply(r25, r2, [r7]);
            r7 = r7.useT;
            r41 = Reflect.apply(r7, r2, []);
            r17[2] = r41;
            r7 = r24[19];
            r7 = Reflect.apply(r25, r2, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r2, []);
            r49 = r7.colors;
            r17[3] = r49;
            r8 = r15[3];
            r7 = r8.useState;
            r5 = null;
            r9 = Reflect.apply(r7, r2, [r5]);
            r12 = r9;
            r7 = H.begin(r12);
            r9 = r12;
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r9 = r7;
            r3 = r9 === r2;
            r9 = void 0;
            if (r3) { block = 318; continue; }
            r9 = r11;
          case 318:
            r11 = void 0;
            if (r3) { block = 348; continue; }
            step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
            r14 = r7;
            r4 = r14 === r2;
            r11 = void 0;
            r3 = r4;
            if (r4) { block = 348; continue; }
            r11 = r12;
            r3 = r4;
          case 348:
            r17[4] = r11;
            if (r3) { block = 358; continue; }
            H.close(r7, false);
          case 358:
            r7 = r48;
            if (!(r7 == r5)) { block = 368; continue; }
            r7 = r9;
          case 368:
            r17[5] = r7;
            r9 = r24[20];
            r9 = Reflect.apply(r25, r2, [r9]);
            r9 = r9.useFeedbackThread;
            r51 = Reflect.apply(r9, r2, [r7]);
            r17[6] = r51;
            r12 = r8.useEffect;
            r11 = [];
            r9 = make30169(r15);
            r9 = Reflect.apply(r12, r2, [r9, r11]);
            r9 = r8.useState;
            r11 = Reflect.apply(r9, r2, [r5]);
            r14 = r11;
            r9 = H.begin(r14);
            r11 = r14;
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r12 = r9;
            r3 = r12 === r2;
            r12 = r7;
            r7 = void 0;
            if (r3) { block = 457; continue; }
            r7 = r11;
          case 457:
            r11 = void 0;
            if (r3) { block = 487; continue; }
            step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
            r16 = r9;
            r4 = r16 === r2;
            r11 = void 0;
            r3 = r4;
            if (r4) { block = 487; continue; }
            r11 = r14;
            r3 = r4;
          case 487:
            r17[7] = r11;
            if (r3) { block = 497; continue; }
            H.close(r9, false);
          case 497:
            r9 = r8.useRef;
            r9 = Reflect.apply(r9, r2, [r5]);
            r17[8] = r9;
            r9 = r8.useRef;
            r9 = Reflect.apply(r9, r2, [r48]);
            r17[9] = r9;
            r9 = r8.useRef;
            r3 = false;
            r9 = Reflect.apply(r9, r2, [r3]);
            r17[10] = r9;
            r9 = r8.useRef;
            r9 = Reflect.apply(r9, r2, [r3]);
            r17[11] = r9;
            r14 = r8.useMemo;
            r11 = [];
            r9 = make30170(r15);
            r11 = Reflect.apply(r14, r2, [r9, r11]);
            r17[12] = r11;
            r4 = r7 == r5;
            r38 = void 0;
            if (r4) { block = 593; continue; }
            r38 = r7.content;
          case 593:
            if (!(r38 == r5)) { block = 601; continue; }
            r38 = "";
          case 601:
            r4 = r7 == r5;
            r39 = void 0;
            if (r4) { block = 616; continue; }
            r39 = r7.attachments;
          case 616:
            if (!(r39 == r5)) { block = 624; continue; }
            r39 = [];
          case 624:
            r17[13] = r39;
            r14 = r8.useCallback;
            r9 = [];
            r9[0] = r11;
            r7 = make30171(r17);
            r9 = Reflect.apply(r14, r2, [r7, r9]);
            r17[14] = r9;
            r16 = r8.useEffect;
            r14 = [];
            r14[0] = r48;
            r14[1] = r57;
            r14[2] = r11;
            r7 = make30172(r17);
            r7 = Reflect.apply(r16, r2, [r7, r14]);
            r7 = r8.useState;
            r14 = Reflect.apply(r7, r2, [r3]);
            r16 = r14;
            r7 = H.begin(r16);
            r14 = r16;
            step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
            r18 = r7;
            r4 = r18 === r2;
            r40 = void 0;
            if (r4) { block = 726; continue; }
            r40 = r14;
          case 726:
            r14 = void 0;
            if (r4) { block = 756; continue; }
            step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
            r18 = r7;
            r6 = r18 === r2;
            r14 = void 0;
            r4 = r6;
            if (r6) { block = 756; continue; }
            r14 = r16;
            r4 = r6;
          case 756:
            r17[15] = r14;
            if (r4) { block = 766; continue; }
            H.close(r7, false);
          case 766:
            r7 = r8.useState;
            r1 = 0;
            r14 = Reflect.apply(r7, r2, [r1]);
            r16 = r14;
            r7 = H.begin(r16);
            r14 = r16;
            step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
            r18 = r7;
            r4 = r18 === r2;
            r53 = void 0;
            if (r4) { block = 806; continue; }
            r53 = r14;
          case 806:
            r14 = void 0;
            if (r4) { block = 836; continue; }
            step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
            r18 = r7;
            r6 = r18 === r2;
            r14 = void 0;
            r4 = r6;
            if (r6) { block = 836; continue; }
            r14 = r16;
            r4 = r6;
          case 836:
            r17[16] = r14;
            if (r4) { block = 846; continue; }
            H.close(r7, false);
          case 846:
            r7 = r8.useState;
            r14 = "";
            r16 = Reflect.apply(r7, r2, [r14]);
            r18 = r16;
            r7 = H.begin(r18);
            r16 = r18;
            step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
            r19 = r7;
            r4 = r19 === r2;
            r46 = void 0;
            if (r4) { block = 888; continue; }
            r46 = r16;
          case 888:
            r17[17] = r46;
            r16 = void 0;
            if (r4) { block = 922; continue; }
            step = H.next(r7); if (step) { r18 = step.value; } else { r7 = r18 = void 0; };
            r19 = r7;
            r6 = r19 === r2;
            r16 = void 0;
            r4 = r6;
            if (r6) { block = 922; continue; }
            r16 = r18;
            r4 = r6;
          case 922:
            r17[18] = r16;
            if (r4) { block = 932; continue; }
            H.close(r7, false);
          case 932:
            r7 = r8.useRef;
            r7 = Reflect.apply(r7, r2, [r3]);
            r17[19] = r7;
            r7 = r8.useRef;
            r7 = Reflect.apply(r7, r2, [r3]);
            r17[20] = r7;
            r7 = r8.useRef;
            r52 = Reflect.apply(r7, r2, [r5]);
            r17[21] = r52;
            r7 = r8.useState;
            r7 = Reflect.apply(r7, r2, [r1]);
            r19 = r7;
            r16 = H.begin(r19);
            r7 = r19;
            step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
            r7 = r16;
            r3 = r7 === r2;
            r7 = void 0;
            if (r3) { block = 1012; continue; }
            r7 = r18;
          case 1012:
            r18 = void 0;
            if (r3) { block = 1042; continue; }
            step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
            r20 = r16;
            r4 = r20 === r2;
            r18 = void 0;
            r3 = r4;
            if (r4) { block = 1042; continue; }
            r18 = r19;
            r3 = r4;
          case 1042:
            r17[22] = r18;
            if (r3) { block = 1052; continue; }
            H.close(r16, false);
          case 1052:
            r16 = r24[25];
            r16 = Reflect.apply(r25, r2, [r16]);
            r16 = r16.useSharedValue;
            r19 = Reflect.apply(r16, r2, [r1]);
            r17[23] = r19;
            r16 = r8.useState;
            r18 = Reflect.apply(r16, r2, [r1]);
            r20 = r18;
            r16 = H.begin(r20);
            r18 = r20;
            step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
            r21 = r16;
            r3 = r21 === r2;
            r29 = void 0;
            if (r3) { block = 1113; continue; }
            r29 = r18;
          case 1113:
            r18 = void 0;
            if (r3) { block = 1143; continue; }
            step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
            r21 = r16;
            r4 = r21 === r2;
            r18 = void 0;
            r3 = r4;
            if (r4) { block = 1143; continue; }
            r18 = r20;
            r3 = r4;
          case 1143:
            r17[24] = r18;
            if (r3) { block = 1153; continue; }
            H.close(r16, false);
          case 1153:
            r20 = r8.useCallback;
            r18 = [];
            r18[0] = r19;
            r16 = make30173(r17);
            r36 = Reflect.apply(r20, r2, [r16, r18]);
            r16 = r24[26];
            r16 = Reflect.apply(r25, r2, [r16]);
            r18 = r16.useKeyboardDock;
            r16 = {coveredBottom: null};
            r16.coveredBottom = r19;
            r16 = Reflect.apply(r18, r2, [r16]);
            r28 = r16.floatingAnchorAnimatedStyle;
            r35 = r16.statsKeyboardStyle;
            r43 = r16.listKeyboardShiftStyle;
            r30 = r16.anchorBottomInset;
            if (r7 > r1) { block = 1239; continue; }
            r7 = r15[15];
          case 1239:
            r55 = r7 + r30;
            r18 = r8.useMemo;
            r16 = [];
            r16[0] = r51;
            r7 = make30174(r17);
            r37 = Reflect.apply(r18, r2, [r7, r16]);
            r17[25] = r37;
            r18 = r8.useMemo;
            r16 = [];
            r16[0] = r37;
            r7 = make30175(r17);
            r7 = Reflect.apply(r18, r2, [r7, r16]);
            r17[26] = r7;
            r16 = r8.useState;
            r18 = Reflect.apply(r16, r2, [r5]);
            r20 = r18;
            r16 = H.begin(r20);
            r18 = r20;
            step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
            r18 = r16;
            r3 = r18 === r2;
            r18 = void 0;
            if (r3) { block = 1337; continue; }
            r18 = r19;
          case 1337:
            r19 = void 0;
            if (r3) { block = 1367; continue; }
            step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
            r21 = r16;
            r4 = r21 === r2;
            r19 = void 0;
            r3 = r4;
            if (r4) { block = 1367; continue; }
            r19 = r20;
            r3 = r4;
          case 1367:
            r17[27] = r19;
            if (r3) { block = 1377; continue; }
            H.close(r16, false);
          case 1377:
            r16 = r8.useRef;
            r16 = Reflect.apply(r16, r2, [r1]);
            r17[28] = r16;
            r19 = r8.useRef;
            r50 = globalThis;
            r16 = H.globalValue("Map");
            r20 = void 0;
            r73 = r20;
            r16 = Reflect.construct(r16, []);
            r16 = H.isObject(r16) ? r16 : r20;
            r16 = Reflect.apply(r19, r2, [r16]);
            r17[29] = r16;
            r19 = r8.useCallback;
            r16 = [];
            r16[0] = r7;
            r7 = make30176(r17);
            r7 = Reflect.apply(r19, r2, [r7, r16]);
            r17[30] = r7;
            r19 = r8.useEffect;
            r16 = [];
            r16[0] = r12;
            r7 = make30177(r17);
            r7 = Reflect.apply(r19, r2, [r7, r16]);
            r19 = r8.useEffect;
            r16 = [];
            r16[0] = r12;
            r7 = r37.length;
            r16[1] = r7;
            r7 = make30178(r17);
            r7 = Reflect.apply(r19, r2, [r7, r16]);
            r20 = r8.useCallback;
            r16 = H.scope(env);
            r16[0] = r2;
            r7 = r15[2];
            r21 = r7.default;
            r19 = make35733(r16);
            r19 = Reflect.apply(r21, r2, [r19]);
            r16[0] = r19;
            r19 = [];
            r16 = make35734(r16);
            r21 = Reflect.apply(r20, r2, [r16, r19]);
            r17[31] = r21;
            r19 = r8.useCallback;
            r16 = [];
            r16[0] = r41;
            r16[1] = r9;
            r9 = make30179(r17);
            r20 = Reflect.apply(r19, r2, [r9, r16]);
            r17[32] = r20;
            r19 = r8.useCallback;
            r16 = r7.default;
            r9 = make30180(r17);
            r16 = Reflect.apply(r16, r2, [r9]);
            r9 = [];
            r9[0] = r20;
            r9[1] = r21;
            r9[2] = r39;
            r9[3] = r41;
            r9 = Reflect.apply(r19, r2, [r16, r9]);
            r17[33] = r9;
            r19 = r8.useCallback;
            r16 = r7.default;
            r9 = make30181(r17);
            r16 = Reflect.apply(r16, r2, [r9]);
            r9 = [];
            r9[0] = r20;
            r9[1] = r21;
            r9[2] = r39;
            r9[3] = r41;
            r9 = Reflect.apply(r19, r2, [r16, r9]);
            r17[34] = r9;
            r19 = r8.useCallback;
            r16 = r7.default;
            r9 = make30182(r17);
            r16 = Reflect.apply(r16, r2, [r9]);
            r9 = [];
            r9[0] = r20;
            r9[1] = r39;
            r9[2] = r41;
            r9 = Reflect.apply(r19, r2, [r16, r9]);
            r17[35] = r9;
            r19 = r8.useCallback;
            r16 = r7.default;
            r9 = make30183(r17);
            r16 = Reflect.apply(r16, r2, [r9]);
            r9 = [];
            r9[0] = r20;
            r9[1] = r39;
            r9[2] = r41;
            r9 = Reflect.apply(r19, r2, [r16, r9]);
            r17[36] = r9;
            r9 = r8.useCallback;
            r8 = r7.default;
            r7 = make30184(r17);
            r8 = Reflect.apply(r8, r2, [r7]);
            r7 = [];
            r7[0] = r12;
            r7[1] = r11;
            r7[2] = r57;
            r7[3] = r41;
            r7 = Reflect.apply(r9, r2, [r8, r7]);
            r17[37] = r7;
            r7 = r24[30];
            r7 = Reflect.apply(r25, r2, [r7]);
            r7 = r7.canPickLocalFiles;
            r21 = Reflect.apply(r7, r2, []);
            r16 = r15[14];
            r9 = r16.jsx;
            r7 = r24[37];
            r7 = Reflect.apply(r25, r2, [r7]);
            r8 = r7.GestureDetector;
            r7 = {gesture: null, children: null};
            r7.gesture = r10;
            r12 = r16.jsxs;
            r10 = r15[6];
            r11 = r10.default;
            r10 = {title: null, onBack: null, children: null};
            r19 = "feedback.title";
            r19 = Reflect.apply(r41, r2, [r19]);
            r10.title = r19;
            r10.onBack = r13;
            r20 = r16.jsx;
            r31 = r15[4];
            r19 = r31.View;
            r13 = {style: null, children: null};
            r47 = r15[17];
            r22 = r47.flex;
            r13.style = r22;
            r23 = r16.jsxs;
            r22 = r15[12];
            r22 = r22.default;
            r26 = r16.jsx;
            r24 = r24[38];
            r24 = Reflect.apply(r25, r2, [r24]);
            r25 = r24.ChatBackground;
            r24 = {};
            r25 = Reflect.apply(r26, r2, [r25, r24]);
            r24 = [];
            r24[0] = r25;
            r32 = r16.jsx;
            r27 = r31.View;
            r26 = {style: null, children: null};
            r33 = r47.flex;
            r25 = [];
            r25[0] = r33;
            r33 = r47.listViewport;
            r25[1] = r33;
            r26.style = r25;
            r42 = r16.jsx;
            r25 = r15[13];
            r34 = r25.default;
            r33 = {mode: "list", closedInset: null, covered: null, style: null, animatedFallback: null, pointerEvents: "box-none", children: null};
            r33.closedInset = r30;
            r33.covered = r29;
            r44 = r47.flex;
            r33.style = r44;
            r33.animatedFallback = r43;
            r45 = r16.jsxs;
            r44 = r31.ScrollView;
            r43 = {ref: null, style: null, contentContainerStyle: null, keyboardShouldPersistTaps: "handled", onContentSizeChange: null, showsVerticalScrollIndicator: false, children: null};
            r43.ref = r52;
            r52 = r47.flex;
            r43.style = r52;
            r54 = r47.list;
            r52 = [];
            r52[0] = r54;
            r54 = {paddingBottom: null};
            r54.paddingBottom = r55;
            r52[1] = r54;
            r43.contentContainerStyle = r52;
            r52 = make30185(r17);
            r43.onContentSizeChange = r52;
            r52 = null;
            if (r48) { block = 2563; continue; }
            r52 = null;
            if (!r57) { block = 2563; continue; }
            r55 = r16.jsxs;
            r48 = r15[9];
            r54 = r48.default;
            r48 = {style: null, children: null};
            r58 = r47.stamp;
            r56 = [];
            r56[0] = r58;
            r58 = {color: null};
            r59 = r49.textMuted;
            r58.color = r59;
            r56[1] = r58;
            r48.style = r56;
            r58 = r57.source;
            r56 = [];
            r56[0] = r58;
            r58 = " · ";
            r56[1] = r58;
            r59 = H.globalValue("Date");
            r72 = r57.at;
            r58 = void 0;
            r73 = r58;
            r57 = Reflect.construct(r59, [r72]);
            r58 = H.isObject(r57) ? r57 : r58;
            r57 = r58.toISOString;
            r72 = Reflect.apply(r57, r58, []);
            r57 = H.globalValue("Date");
            r58 = void 0;
            r73 = r58;
            r57 = Reflect.construct(r57, [r72]);
            r59 = H.isObject(r57) ? r57 : r58;
            r60 = H.globalValue("Number");
            r58 = r60.isNaN;
            r57 = r59.getTime;
            r57 = Reflect.apply(r57, r59, []);
            r58 = Reflect.apply(r58, r60, [r57]);
            r57 = r14;
            if (r58) { block = 2549; continue; }
            r58 = r59.getMonth;
            r58 = Reflect.apply(r58, r59, []);
            r0 = 1;
            r60 = r58 + r0;
            r58 = H.globalValue("String");
            r61 = Reflect.apply(r58, r2, [r60]);
            r58 = r61.padStart;
            r60 = "0";
            r0 = 2;
            r65 = Reflect.apply(r58, r61, [r0, r60]);
            r58 = r59.getDate;
            r61 = Reflect.apply(r58, r59, []);
            r58 = H.globalValue("String");
            r61 = Reflect.apply(r58, r2, [r61]);
            r58 = r61.padStart;
            r70 = Reflect.apply(r58, r61, [r0, r60]);
            r58 = r59.getHours;
            r61 = Reflect.apply(r58, r59, []);
            r58 = H.globalValue("String");
            r61 = Reflect.apply(r58, r2, [r61]);
            r58 = r61.padStart;
            r68 = Reflect.apply(r58, r61, [r0, r60]);
            r58 = r59.getMinutes;
            r59 = Reflect.apply(r58, r59, []);
            r58 = H.globalValue("String");
            r59 = Reflect.apply(r58, r2, [r59]);
            r58 = r59.padStart;
            r66 = Reflect.apply(r58, r59, [r0, r60]);
            r58 = H.globalValue("HermesInternal");
            r61 = r58.concat;
            r67 = ":";
            r69 = " ";
            r71 = "-";
            r73 = r14;
            r72 = r65;
            r57 = Reflect.apply(r61, r73, [r72, r71, r70, r69, r68, r67, r66]);
          case 2549:
            r56[2] = r57;
            r48.children = r56;
            r52 = Reflect.apply(r55, r2, [r54, r48]);
          case 2563:
            r48 = [];
            r48[0] = r52;
            r52 = r37.length;
            if (r52 === r1) { block = 2600; continue; }
            r54 = r37.map;
            r52 = make30186(r17);
            r52 = Reflect.apply(r54, r37, [r52]);
            block = 2739; continue;
          case 2600:
            r56 = r16.jsx;
            r55 = r31.View;
            r54 = {style: null, children: null};
            r58 = r47.intro;
            r57 = [];
            r57[0] = r58;
            r58 = {backgroundColor: null};
            r59 = r49.surface;
            r58.backgroundColor = r59;
            r57[1] = r58;
            r54.style = r57;
            r59 = r16.jsx;
            r57 = r15[9];
            r58 = r57.default;
            r57 = {style: null, children: null};
            r61 = r47.introText;
            r60 = [];
            r60[0] = r61;
            r61 = {color: null};
            r62 = r49.textSecondary;
            r61.color = r62;
            r60[1] = r61;
            r57.style = r60;
            r60 = "feedback.intro";
            r60 = Reflect.apply(r41, r2, [r60]);
            r57.children = r60;
            r57 = Reflect.apply(r59, r2, [r58, r57]);
            r54.children = r57;
            r52 = Reflect.apply(r56, r2, [r55, r54]);
          case 2739:
            r48[1] = r52;
            r3 = r51 == r5;
            r54 = void 0;
            if (r3) { block = 2757; continue; }
            r54 = r51.status;
          case 2757:
            r52 = "closed";
            r51 = null;
            if (!(r54 === r52)) { block = 2843; continue; }
            r55 = r16.jsx;
            r52 = r15[9];
            r54 = r52.default;
            r52 = {style: null, children: null};
            r57 = r47.closed;
            r56 = [];
            r56[0] = r57;
            r57 = {color: null};
            r58 = r49.textMuted;
            r57.color = r58;
            r56[1] = r57;
            r52.style = r56;
            r56 = "feedback.closed";
            r56 = Reflect.apply(r41, r2, [r56]);
            r52.children = r56;
            r51 = Reflect.apply(r55, r2, [r54, r52]);
          case 2843:
            r48[2] = r51;
            r43.children = r48;
            r43 = Reflect.apply(r45, r2, [r44, r43]);
            r33.children = r43;
            r33 = Reflect.apply(r42, r2, [r34, r33]);
            r26.children = r33;
            r26 = Reflect.apply(r32, r2, [r27, r26]);
            r24[1] = r26;
            r27 = r16.jsx;
            r26 = r25.default;
            r25 = {mode: "anchor", closedInset: null, covered: null, style: null, animatedFallback: null, pointerEvents: "box-none", children: null};
            r25.closedInset = r30;
            r25.covered = r29;
            r29 = r47.anchor;
            r25.style = r29;
            r25.animatedFallback = r28;
            r30 = r16.jsxs;
            r29 = r31.View;
            r28 = {onLayout: null, pointerEvents: "auto", children: null};
            r32 = make30187(r17);
            r28.onLayout = r32;
            if (r40) { block = 2963; continue; }
            r32 = null;
            if (!r46) { block = 3251; continue; }
          case 2963:
            r34 = r16.jsxs;
            r33 = r31.View;
            r31 = {style: null, children: null};
            r42 = r47.statusRow;
            r31.style = r42;
            r42 = null;
            if (!r40) { block = 3157; continue; }
            r44 = r16.jsxs;
            r40 = r15[9];
            r43 = r40.default;
            r40 = {style: null, children: null};
            r48 = r47.status;
            r45 = [];
            r45[0] = r48;
            r48 = {color: null};
            r51 = r49.textMuted;
            r48.color = r51;
            r45[1] = r48;
            r40.style = r45;
            r45 = "feedback.sending";
            r48 = Reflect.apply(r41, r2, [r45]);
            r45 = [];
            r45[0] = r48;
            r3 = r53 > r1;
            r48 = r14;
            if (!r3) { block = 3143; continue; }
            r0 = 1;
            r3 = r53 < r0;
            r48 = r14;
            if (!r3) { block = 3143; continue; }
            r52 = H.globalValue("Math");
            r51 = r52.round;
            r0 = 100;
            r0 = r53 * r0;
            r53 = Reflect.apply(r51, r52, [r0]);
            r50 = H.globalValue("HermesInternal");
            r52 = r50.concat;
            r51 = "%";
            r50 = " ";
            r48 = Reflect.apply(r52, r50, [r53, r51]);
          case 3143:
            r45[1] = r48;
            r40.children = r45;
            r42 = Reflect.apply(r44, r2, [r43, r40]);
          case 3157:
            r40 = [];
            r40[0] = r42;
            r42 = null;
            if (!r46) { block = 3237; continue; }
            r45 = r16.jsx;
            r43 = r15[9];
            r44 = r43.default;
            r43 = {style: null, children: null};
            r48 = r47.status;
            r47 = [];
            r47[0] = r48;
            r48 = {color: null};
            r49 = r49.danger;
            r48.color = r49;
            r47[1] = r48;
            r43.style = r47;
            r43.children = r46;
            r42 = Reflect.apply(r45, r2, [r44, r43]);
          case 3237:
            r40[1] = r42;
            r31.children = r40;
            r32 = Reflect.apply(r34, r2, [r33, r31]);
          case 3251:
            r31 = [];
            r31[0] = r32;
            r34 = r16.jsx;
            r32 = r15[11];
            r33 = r32.default;
            r32 = {plain: true, placeholder: null, input: null, onChangeInput: null, sending: false, onSend: null, sessionId: "", hasMessages: null, attachments: null, onRemoveAttachment: null, onPickImage: null, onPickFile: null, onAddDiagnosticBundle: null, onAddNetworkReport: null, onBelowCardHeight: null, statsKeyboardStyle: null};
            r40 = "feedback.placeholder";
            r40 = Reflect.apply(r41, r2, [r40]);
            r32.placeholder = r40;
            r32.input = r38;
            r38 = make30188(r17);
            r32.onChangeInput = r38;
            r38 = make30189(r17);
            r32.onSend = r38;
            r37 = r37.length;
            r3 = r37 > r1;
            r32.hasMessages = r3;
            r38 = r39.map;
            r37 = make30190(r2);
            r37 = Reflect.apply(r38, r39, [r37]);
            r32.attachments = r37;
            r37 = make30191(r17);
            r32.onRemoveAttachment = r37;
            r37 = make30192(r17);
            r32.onPickImage = r37;
            r37 = void 0;
            if (!r21) { block = 3378; continue; }
            r37 = make30193(r17);
          case 3378:
            r21 = {topInset: 0, children: null};
            r32.onPickFile = r37;
            r37 = make30194(r17);
            r32.onAddDiagnosticBundle = r37;
            r37 = make30195(r17);
            r32.onAddNetworkReport = r37;
            r32.onBelowCardHeight = r36;
            r32.statsKeyboardStyle = r35;
            r32 = Reflect.apply(r34, r2, [r33, r32]);
            r31[1] = r32;
            r28.children = r31;
            r28 = Reflect.apply(r30, r2, [r29, r28]);
            r25.children = r28;
            r25 = Reflect.apply(r27, r2, [r26, r25]);
            r24[2] = r25;
            r21.children = r24;
            r21 = Reflect.apply(r23, r2, [r22, r21]);
            r13.children = r21;
            r19 = Reflect.apply(r20, r2, [r19, r13]);
            r13 = [];
            r13[0] = r19;
            r16 = r16.jsx;
            r15 = r15[8];
            r15 = r15.default;
            r3 = r18 == r5;
            r19 = void 0;
            if (r3) { block = 3518; continue; }
            r21 = r18.uris;
            r20 = r18.index;
            r19 = r21[r20];
          case 3518:
            if (!(r19 == r5)) { block = 3525; continue; }
            r19 = r14;
          case 3525:
            r14 = {uri: null, uris: null, index: null, origin: null, requestId: null, visible: null, onClose: null};
            r14.uri = r19;
            r3 = r18 == r5;
            r19 = void 0;
            if (r3) { block = 3554; continue; }
            r19 = r18.uris;
          case 3554:
            r14.uris = r19;
            r3 = r18 == r5;
            r19 = void 0;
            if (r3) { block = 3572; continue; }
            r19 = r18.index;
          case 3572:
            if (!(r19 == r5)) { block = 3578; continue; }
            r19 = 0;
          case 3578:
            r14.index = r19;
            r3 = r18 == r5;
            r19 = void 0;
            if (r3) { block = 3597; continue; }
            r19 = r18.origin;
          case 3597:
            r14.origin = r19;
            r3 = r18 == r5;
            r19 = void 0;
            if (r3) { block = 3616; continue; }
            r19 = r18.requestId;
          case 3616:
            if (!(r19 == r5)) { block = 3622; continue; }
            r19 = 0;
          case 3622:
            r14.requestId = r19;
            r5 = r18 !== r5;
            r14.visible = r5;
            r17 = make30196(r17);
            r14.onClose = r17;
            r14 = Reflect.apply(r16, r2, [r15, r14]);
            r13[1] = r14;
            r10.children = r13;
            r10 = Reflect.apply(r12, r2, [r11, r10]);
            r7.children = r10;
            r7 = Reflect.apply(r9, r2, [r8, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F30169
  function make30169(env) {
    return H.capture(function fn30169() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[21];
      const value4 = value(value3);
      const get_setFeedbackScreenActive = value4.setFeedbackScreenActive;
      get_setFeedbackScreenActive(true);
      return make35726(env);
    }, env);
  }

  // F30170
  function make30170(env) {
    return H.capture(function fn30170() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[22];
      const value4 = value(value3);
      const get_randomUuid = value4.randomUuid;
      return get_randomUuid();
    }, env);
  }

  // F30171
  function make30171(env) {
    return H.capture(function fn30171(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[8];
      r4 = r2.current;
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r3 = arg1;
      r4 = Reflect.apply(r3, r0, [r4]);
      r2.current = r4;
      r2 = r1[7];
      r2 = Reflect.apply(r2, r0, [r4]);
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[23];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.saveFeedbackDraft;
      r2 = r1[9];
      r2 = r2.current;
      r1 = r1[12];
      r1 = Reflect.apply(r3, r0, [r2, r4, r1]);
      return r0;
    }, env);
  }

  // F30172
  function make30172(env) {
    return H.capture(function fn30172() {
      const scope = H.scope(env);
      scope[0] = true;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[23];
      const value4 = value(value3);
      const get_loadFeedbackDraft = value4.loadFeedbackDraft;
      const value5 = env[0];
      const value6 = get_loadFeedbackDraft(value5);
      const get_then = value6.then;
      const value7 = make35727(scope);
      Reflect.apply(get_then, value6, [value7]);
      return make35728(scope);
    }, env);
  }

  // F30173
  function make30173(env) {
    return H.capture(function fn30173(arg1) {
      const value = env[23];
      value.value = arg1;
      const value2 = env[24];
      value2(arg1);
      return void 0;
    }, env);
  }

  // F30174
  function make30174(env) {
    return H.capture(function fn30174() {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[6];
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.messages;
      }
      if (!(!(r2 == r0))) {
        r2 = [];
      }
      return r2;
    }, env);
  }

  // F30175
  function make30175(env) {
    return H.capture(function fn30175() {
      const value = env[25];
      const get_flatMap = value.flatMap;
      const get_p = env.p;
      const value2 = make35729(get_p);
      return Reflect.apply(get_flatMap, value, [value2]);
    }, env);
  }

  // F30176
  function make30176(env) {
    return H.capture(function fn30176(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r2 = H.scope(env);
      r4 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r8 = r3[26];
      r7 = r8.indexOf;
      r4 = arg2;
      r4 = Reflect.apply(r7, r8, [r4]);
      r0 = 0;
      r7 = Reflect.apply(r5, r6, [r0, r4]);
      r2[0] = r7;
      r4 = make35730(r2);
      r2[1] = r4;
      r4 = r3[29];
      r6 = r4.current;
      r5 = r6.get;
      r4 = arg1;
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r4)) {
        r6 = r3[28];
        r5 = r6.current;
        r0 = 1;
        r5 = r5 + r0;
        r6.current = r5;
        r5 = r3[27];
        r3 = {uris: null, index: null, origin: void 0, requestId: null};
        r3.uris = r8;
        r3.index = r7;
        r6 = r6.current;
        r3.requestId = r6;
        r1 = void 0;
        r3 = Reflect.apply(r5, r1, [r3]);
        return r1;
      }
      r3 = r4.measureInWindow;
      r2 = make35731(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F30177
  function make30177(env) {
    return H.capture(function fn30177() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[5];
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[23];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.refreshFeedbackThread;
      r3 = Reflect.apply(r1, r0, [r2]);
      r2 = r3.catch;
      r1 = make35732(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F30178
  function make30178(env) {
    return H.capture(function fn30178() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[5];
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[23];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.markFeedbackRead;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F30179
  function make30179(env) {
    return H.capture(function fn30179(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r6 = env.p;
      r4 = H.scope(r6);
      r9 = arg1;
      r4[0] = r9;
      r10 = r9.length;
      r7 = r6[0];
      r3 = r6[1];
      r8 = r3[15];
      r1 = void 0;
      r8 = Reflect.apply(r7, r1, [r8]);
      r8 = r8.FEEDBACK_MAX_ATTACHMENTS;
      if (!(r10 > r8)) {
        r8 = r9.find;
        r6 = make35735(r6);
        r6 = Reflect.apply(r8, r9, [r6]);
        if (!(r6)) {
          r8 = r9.reduce;
          r0 = 0;
          r6 = make35736(r1);
          r8 = Reflect.apply(r8, r9, [r6, r0]);
          r6 = r3[15];
          r6 = Reflect.apply(r7, r1, [r6]);
          r6 = r6.FEEDBACK_MAX_TOTAL_ATTACHMENT_BYTES;
          if (!(r8 > r6)) {
            r8 = r5[18];
            r6 = "";
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r5[14];
            r4 = make35737(r4);
            r4 = Reflect.apply(r6, r1, [r4]);
            r2 = true;
            return r2;
          }
          r6 = r5[18];
          r9 = r5[2];
          r8 = "err.feedback.totalTooBig";
          r4 = {size: 100};
          r4 = Reflect.apply(r9, r1, [r8, r4]);
          r4 = Reflect.apply(r6, r1, [r4]);
          r2 = false;
          return r2;
        }
        r6 = r5[18];
        r9 = r5[2];
        r8 = "feedback.attachmentTooLarge";
        r4 = {size: 100};
        r4 = Reflect.apply(r9, r1, [r8, r4]);
        r4 = Reflect.apply(r6, r1, [r4]);
        r2 = false;
        return r2;
      }
      r4 = r5[18];
      r6 = r5[2];
      r5 = {count: null};
      r3 = r3[15];
      r3 = Reflect.apply(r7, r1, [r3]);
      r3 = r3.FEEDBACK_MAX_ATTACHMENTS;
      r5.count = r3;
      r3 = "feedback.attachmentLimit";
      r3 = Reflect.apply(r6, r1, [r3, r5]);
      r3 = Reflect.apply(r4, r1, [r3]);
      r1 = false;
      return r1;
    }, env);
  }

  // F30180
  function make30180(env) {
    return H.capture(function fn30180() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make35738(scope));
    }, env);
  }

  // F30181
  function make30181(env) {
    return H.capture(function fn30181() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make35739(scope));
    }, env);
  }

  // F30182
  function make30182(env) {
    return H.capture(function fn30182() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make35740(scope));
    }, env);
  }

  // F30183
  function make30183(env) {
    return H.capture(function fn30183() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make35741(scope));
    }, env);
  }

  // F30184
  function make30184(env) {
    return H.capture(function fn30184() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make35742(scope));
    }, env);
  }

  // F30185 · onContentSizeChange
  function make30185(env) {
    return H.capture(function onContentSizeChange() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[21];
      r4 = r1.current;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = r4.scrollToEnd;
        r2 = {animated: true};
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F30186
  function make30186(env) {
    return H.capture(function fn30186(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      r3 = arg1;
      r8 = env.p;
      r11 = r8[14];
      r6 = r11.jsxs;
      r10 = r8[4];
      r5 = r10.View;
      r4 = {style: null, children: null};
      r9 = r8[17];
      r7 = r9.messageBlock;
      r4.style = r7;
      r14 = r11.jsxs;
      r7 = r8[9];
      r13 = r7.default;
      r7 = r9.stamp;
      r16 = [];
      r16[0] = r7;
      r7 = r3.author;
      r15 = "staff";
      if (!(r7 === r15)) {
        r17 = r9.stampEnd;
      } else {
        r17 = r9.stampStart;
      }
      r12 = env;
      r7 = {style: null, children: null};
      r16[1] = r17;
      r17 = {color: null};
      r18 = r12[3];
      r18 = r18.textMuted;
      r17.color = r18;
      r16[2] = r17;
      r7.style = r16;
      r16 = r3.author;
      r27 = "";
      r17 = r27;
      if (!(!(r16 === r15))) {
        r18 = r12[2];
        r16 = "feedback.staff";
        r1 = void 0;
        r19 = Reflect.apply(r18, r1, [r16]);
        r16 = globalThis;
        r16 = H.globalValue("HermesInternal");
        r18 = r16.concat;
        r16 = " · ";
        r17 = Reflect.apply(r18, r27, [r19, r16]);
      }
      r16 = [];
      r16[0] = r17;
      r34 = r3.created_at;
      r18 = globalThis;
      r17 = H.globalValue("Date");
      r19 = void 0;
      r35 = r19;
      r17 = Reflect.construct(r17, [r34]);
      r20 = H.isObject(r17) ? r17 : r19;
      r21 = H.globalValue("Number");
      r19 = r21.isNaN;
      r17 = r20.getTime;
      r17 = Reflect.apply(r17, r20, []);
      r19 = Reflect.apply(r19, r21, [r17]);
      r17 = r27;
      if (!(r19)) {
        r19 = r20.getMonth;
        r19 = Reflect.apply(r19, r20, []);
        r0 = 1;
        r21 = r19 + r0;
        r19 = H.globalValue("String");
        r1 = void 0;
        r22 = Reflect.apply(r19, r1, [r21]);
        r19 = r22.padStart;
        r21 = "0";
        r0 = 2;
        r26 = Reflect.apply(r19, r22, [r0, r21]);
        r19 = r20.getDate;
        r22 = Reflect.apply(r19, r20, []);
        r19 = H.globalValue("String");
        r22 = Reflect.apply(r19, r1, [r22]);
        r19 = r22.padStart;
        r32 = Reflect.apply(r19, r22, [r0, r21]);
        r19 = r20.getHours;
        r22 = Reflect.apply(r19, r20, []);
        r19 = H.globalValue("String");
        r22 = Reflect.apply(r19, r1, [r22]);
        r19 = r22.padStart;
        r30 = Reflect.apply(r19, r22, [r0, r21]);
        r19 = r20.getMinutes;
        r20 = Reflect.apply(r19, r20, []);
        r19 = H.globalValue("String");
        r20 = Reflect.apply(r19, r1, [r20]);
        r19 = r20.padStart;
        r28 = Reflect.apply(r19, r20, [r0, r21]);
        r19 = H.globalValue("HermesInternal");
        r22 = r19.concat;
        r29 = ":";
        r31 = " ";
        r33 = "-";
        r35 = r27;
        r34 = r26;
        r17 = Reflect.apply(r22, r35, [r34, r33, r32, r31, r30, r29, r28]);
      }
      r16[1] = r17;
      r7.children = r16;
      r1 = void 0;
      r13 = Reflect.apply(r14, r1, [r13, r7]);
      r7 = [];
      r7[0] = r13;
      r14 = r11.jsx;
      r13 = r8[10];
      r13 = r13.default;
      r19 = H.globalValue("Date");
      r17 = r19.parse;
      r16 = r3.created_at;
      r17 = Reflect.apply(r17, r19, [r16]);
      r16 = {id: null, seq: null, time: null, role: null, text: null};
      r21 = r3.id;
      r19 = H.globalValue("HermesInternal");
      r20 = r19.concat;
      r19 = "feedback-";
      r19 = Reflect.apply(r20, r19, [r21]);
      r16.id = r19;
      r19 = r3.id;
      r16.seq = r19;
      r20 = H.globalValue("Number");
      r19 = r20.isNaN;
      r19 = Reflect.apply(r19, r20, [r17]);
      if (r19) {
        r19 = H.globalValue("Date");
        r18 = r19.now;
        r17 = Reflect.apply(r18, r19, []);
      }
      r16.time = r17;
      r18 = r3.author;
      r17 = "user";
      if (!(!(r18 === r15))) {
        r17 = "assistant";
      }
      r16.role = r17;
      r17 = r3.author;
      if (!(r17 === r15)) {
        r17 = r3.content;
      } else {
        r20 = r8[0];
        r8 = r8[1];
        r18 = r8[15];
        r18 = Reflect.apply(r20, r1, [r18]);
        r19 = r18.restrictRemoteImages;
        r18 = r3.content;
        r8 = r8[16];
        r8 = Reflect.apply(r20, r1, [r8]);
        r8 = r8.PLATFORM_ORIGIN;
        r17 = Reflect.apply(r19, r1, [r18, r8]);
      }
      r8 = {item: null};
      r16.text = r17;
      r8.item = r16;
      r8 = Reflect.apply(r14, r1, [r13, r8]);
      r7[1] = r8;
      r8 = r3.attachments;
      r8 = r8.length;
      r0 = 0;
      r2 = r8 > r0;
      r8 = null;
      if (r2) {
        r11 = r11.jsx;
        r10 = r10.View;
        r14 = r9.attachments;
        r13 = [];
        r13[0] = r14;
        r14 = r3.author;
        if (!(r14 === r15)) {
          r14 = r9.attachmentsEnd;
        } else {
          r14 = r9.attachmentsStart;
        }
        r9 = {style: null, children: null};
        r13[1] = r14;
        r9.style = r13;
        r14 = r3.attachments;
        r13 = r14.map;
        r12 = make35743(r12);
        r12 = Reflect.apply(r13, r14, [r12]);
        r9.children = r12;
        r8 = Reflect.apply(r11, r1, [r10, r9]);
      }
      r7[2] = r8;
      r4.children = r7;
      r3 = r3.id;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F30187 · onLayout
  function make30187(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[22];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      return value(get_height);
    }, env);
  }

  // F30188 · onChangeInput
  function make30188(env) {
    return H.capture(function onChangeInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = H.scope(null);
      r3 = arg1;
      r2[0] = r3;
      r3 = r1[14];
      r0 = void 0;
      r2 = make35744(r2);
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r1[17];
      if (r2) {
        r2 = r1[18];
        r1 = "";
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F30189 · onSend
  function make30189(env) {
    return H.capture(function onSend() {
      const value = env[37];
      value();
      return void 0;
    }, env);
  }

  // F30190
  function make30190(env) {
    return H.capture(function fn30190(arg1) {
      const value = {mediaType: null, name: null, uri: null, size: null};
      const get_type = arg1.type;
      value.mediaType = get_type;
      const get_name = arg1.name;
      value.name = get_name;
      const get_uri = arg1.uri;
      value.uri = get_uri;
      const get_size = arg1.size;
      value.size = get_size;
      return value;
    }, env);
  }

  // F30191 · onRemoveAttachment
  function make30191(env) {
    return H.capture(function onRemoveAttachment(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[14];
      const value2 = make35745(scope);
      return value(value2);
    }, env);
  }

  // F30192 · onPickImage
  function make30192(env) {
    return H.capture(function onPickImage() {
      const value = env[33];
      value();
      return void 0;
    }, env);
  }

  // F30193
  function make30193(env) {
    return H.capture(function fn30193() {
      const value = env[34];
      value();
      return void 0;
    }, env);
  }

  // F30194 · onAddDiagnosticBundle
  function make30194(env) {
    return H.capture(function onAddDiagnosticBundle() {
      const value = env[35];
      value();
      return void 0;
    }, env);
  }

  // F30195 · onAddNetworkReport
  function make30195(env) {
    return H.capture(function onAddNetworkReport() {
      const value = env[36];
      value();
      return void 0;
    }, env);
  }

  // F30196 · onClose
  function make30196(env) {
    return H.capture(function onClose() {
      const value = env[27];
      return value(null);
    }, env);
  }

  // F35726
  function make35726(env) {
    return H.capture(function fn35726() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[21];
      const value4 = value(value3);
      const get_setFeedbackScreenActive = value4.setFeedbackScreenActive;
      return get_setFeedbackScreenActive(false);
    }, env);
  }

  // F35727
  function make35727(env) {
    return H.capture(function fn35727(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r0 = r2[0];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r4 = env.p;
      r8 = r4[0];
      r5 = "";
      r3 = r5;
      if (!(r8)) {
        r6 = r4[1];
        r3 = r5;
        if (r6) {
          r5 = env.p.p;
          r7 = r5[0];
          r5 = r5[1];
          r5 = r5[15];
          r0 = void 0;
          r5 = Reflect.apply(r7, r0, [r5]);
          r5 = r5.feedbackScenePrefill;
          r3 = Reflect.apply(r5, r0, [r6]);
        }
      }
      r7 = arg1;
      r5 = r7;
      if (r3) {
        r9 = r7.content;
        r6 = r9.includes;
        r6 = Reflect.apply(r6, r9, [r3]);
        r5 = r7;
        if (!(r6)) {
          r6 = {};
          r13 = r6;
          r12 = r7;
          r9 = H.spread(r13, r12);
          r7 = r7.content;
          r10 = [];
          r10[0] = r7;
          r10[1] = r3;
          r9 = r10.filter;
          r7 = globalThis;
          r7 = H.globalValue("Boolean");
          r10 = Reflect.apply(r9, r10, [r7]);
          r9 = r10.join;
          r7 = "\n\n";
          r7 = Reflect.apply(r9, r10, [r7]);
          H.own(r6, "content", r7);
          r5 = r6;
        }
      }
      r6 = r4[9];
      r6.current = r8;
      r6 = r4[8];
      r6.current = r5;
      r6 = r4[7];
      r0 = void 0;
      r6 = Reflect.apply(r6, r0, [r5]);
      r7 = r5;
      if (r3) {
        r3 = env.p.p;
        r6 = r3[0];
        r5 = r3[1];
        r5 = r5[23];
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r5.saveFeedbackDraft;
        r5 = r4[12];
        r5 = Reflect.apply(r6, r0, [r8, r7, r5]);
        r5 = r4[1];
        if (r5) {
          r4 = r4[11];
          r5 = r4.current;
          if (!(r5)) {
            r1 = true;
            r4.current = r1;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[24];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.diagnosticBundleDraftOrNull;
            r4 = Reflect.apply(r3, r0, []);
            r3 = r4.then;
            r2 = make37994(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
          }
        }
      }
      return r0;
    }, env);
  }

  // F35728
  function make35728(env) {
    return H.capture(function fn35728() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F35729
  function make35729(env) {
    return H.capture(function fn35729(arg1) {
      const get_attachments = arg1.attachments;
      const get_filter = get_attachments.filter;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_feedbackAttachmentIsImage = value4.feedbackAttachmentIsImage;
      const value5 = Reflect.apply(get_filter, get_attachments, [get_feedbackAttachmentIsImage]);
      const get_map = value5.map;
      const value6 = make37995(env);
      const value7 = Reflect.apply(get_map, value5, [value6]);
      const get_filter2 = value7.filter;
      const value8 = make37996(void 0);
      return Reflect.apply(get_filter2, value7, [value8]);
    }, env);
  }

  // F35730 · show
  function make35730(env) {
    return H.capture(function show(arg1) {
    }, env);
  }

  // F35731
  function make35731(env) {
    return H.capture(function fn35731(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = env;
      r2 = r6[1];
      r5 = {x: null, y: null, width: null, height: null};
      r3 = arg1;
      r5.x = r3;
      r3 = arg2;
      r5.y = r3;
      r3 = arg3;
      r5.width = r3;
      r3 = arg4;
      r5.height = r3;
      if (!(typeof r2 === "function")) {
        r8 = "Trying to call a non-function";
        r2 = H.invalid(r8);
      }
      r7 = env.p;
      r4 = r7[28];
      r2 = r4.current;
      r0 = 1;
      r2 = r2 + r0;
      r4.current = r2;
      r3 = r7[27];
      r2 = {uris: null, index: null, origin: null, requestId: null};
      r7 = r7[26];
      r2.uris = r7;
      r6 = r6[0];
      r2.index = r6;
      r2.origin = r5;
      r4 = r4.current;
      r2.requestId = r4;
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F35732
  function make35732(env) {
    return H.capture(function fn35732() {
      return void 0;
    }, env);
  }

  // F35733
  function make35733(env) {
    return H.capture(function fn35733(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37997(scope));
    }, env);
  }

  // F35734
  function make35734(env) {
    return H.capture(function fn35734(arg1) {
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

  // F35735
  function make35735(env) {
    return H.capture(function fn35735(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.size;
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r2 = env;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[15];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.FEEDBACK_MAX_ATTACHMENT_BYTES;
      r1 = r3 > r2;
      return r1;
    }, env);
  }

  // F35736
  function make35736(env) {
    return H.capture(function fn35736(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg2;
      r3 = r2.size;
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r2 = arg1;
      r2 = r2 + r3;
      return r2;
    }, env);
  }

  // F35737
  function make35737(env) {
    return H.capture(function fn35737(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      H.own(value, "attachments", value2);
      return value;
    }, env);
  }

  // F35738 · ?anon_0_
  function make35738(env) {
    return H.capture(function fn35738() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1340; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = env.p;
              r15 = r16.p;
              r14 = void 0;
              r13 = globalThis;
              r12 = "err.feedback.failed";
              r11 = null;
              r10 = 4;
              r9 = "image/jpeg";
              r8 = "err.feedback.sizeUnknown";
              if (r18 === r7) { block = 1306; continue; }
            case 72:
              handler = 1258;
              r2 = r4;
              r1[11] = r4;
              r18 = r1[10];
              if (r17 === r18) { block = 1056; continue; }
              if (r5 === r18) { block = 964; continue; }
              if (r4 === r18) { block = 462; continue; }
              if (r7 === r18) { block = 442; continue; }
              if (r3 === r5) { block = 433; continue; }
              if (r3 === r4) { block = 399; continue; }
              r18 = r1[6];
              r18[4] = r0;
              r19 = r18[4];
              if (r19) { block = 268; continue; }
              r21 = r1[7];
              r20 = r21[18];
              r19 = r21.p;
              r23 = r19[0];
              r22 = r19[1];
              r22 = r22[29];
              r22 = Reflect.apply(r23, r14, [r22]);
              r22 = r22.errMsg;
              r23 = r19[0];
              r19 = r19[1];
              r19 = r19[29];
              r19 = Reflect.apply(r23, r14, [r19]);
              r19 = r19.LocalizedError;
              r23 = void 0;
              r28 = r23;
              r27 = r8;
              r19 = Reflect.construct(r19, [r27]);
              r21 = r21[2];
              r19 = H.isObject(r19) ? r19 : r23;
              r19 = Reflect.apply(r22, r14, [r19, r21]);
              r19 = Reflect.apply(r20, r14, [r19]);
              r1[9] = r5;
              r19 = r1[1];
              H.close(r19, false);
              r1[9] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 268:
              handler = 1258;
              r18 = r18[3];
              r18 = r18.type;
              r1[3] = r18;
              if (!(r18 == r11)) { block = 289; continue; }
              r1[3] = r9;
            case 289:
              handler = 1258;
              r21 = r1[6];
              r22 = r1[7];
              r18 = r1[3];
              r21[5] = r18;
              r20 = r21[2];
              r19 = r20.push;
              r18 = {uri: null, name: null, type: null, size: null};
              r23 = r21[3];
              r23 = r23.uri;
              r18.uri = r23;
              r22 = r22.p;
              r24 = r22[16];
              r22 = r21[3];
              r23 = r22.fileName;
              r22 = r21[5];
              r22 = Reflect.apply(r24, r14, [r23, r22]);
              r18.name = r22;
              r22 = r21[5];
              r18.type = r22;
              r21 = r21[4];
              r18.size = r21;
              r18 = Reflect.apply(r19, r20, [r18]);
              r1[9] = r5;
              block = 610; continue;
            case 399:
              handler = 1258;
              r1[9] = r5;
              r18 = r1[1];
              H.close(r18, false);
              r1[9] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 433:
              handler = 1258;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 442:
              handler = 1258;
              r18 = r1[8];
              r6 = r18;
              r1[9] = r5;
              r19 = r1[1];
              H.close(r19, true);
              throw r18;
            case 462:
              handler = 1258;
              if (r3 === r5) { block = 955; continue; }
              if (r3 === r4) { block = 932; continue; }
              r18 = r1[6];
              r18[1] = r0;
              r19 = r18[1];
              if (r19) { block = 514; continue; }
              r1[9] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 514:
              handler = 1258;
              r18 = r18[1];
              r18 = r18.didCancel;
              if (r18) { block = 909; continue; }
              r18 = r1[6];
              r18 = r18[1];
              r18 = r18.errorCode;
              if (r18) { block = 864; continue; }
              r18 = r1[6];
              r19 = [];
              r18[2] = r19;
              r18 = r18[1];
              r18 = r18.assets;
              r1[0] = r18;
              if (!(r18 == r11)) { block = 588; continue; }
              r18 = [];
              r1[0] = r18;
            case 588:
              handler = 1258;
              r18 = r1[0];
              r1[2] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[2] = r19;
              r1[1] = r18;
            case 610:
              handler = 1258;
              r19 = r1[2];
              r18 = r1[1];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[1] = r18;
              if (r18 === r14) { block = 713; continue; }
              r18 = r1[6];
              r1[9] = r4;
              r18[3] = r19;
              r18 = r18[3];
              r18 = r18.uri;
              if (r18) { block = 660; continue; }
              r1[9] = r5;
              block = 610; continue;
            case 660:
              handler = 1258;
              r18 = r1[6];
              r19 = r1[7];
              r19 = r19[31];
              r18 = r18[3];
              r18 = r18.uri;
              r19 = Reflect.apply(r19, r14, [r18]);
              r1[10] = r10;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 713:
              handler = 1258;
              r18 = r1[6];
              r18 = r18[2];
              r18 = r18.length;
              if (r18 === r17) { block = 841; continue; }
              r18 = r1[7];
              r19 = r18[32];
              r1[4] = r17;
              r18 = r18[8];
              r20 = r18.current;
              r21 = r20 == r11;
              r18 = void 0;
              if (r21) { block = 766; continue; }
              r18 = r20.attachments;
            case 766:
              handler = 1258;
              r1[5] = r18;
              if (!(r18 == r11)) { block = 782; continue; }
              r18 = [];
              r1[5] = r18;
            case 782:
              handler = 1258;
              r20 = r1[6];
              r26 = r1[5];
              r18 = [];
              r25 = r1[4];
              r27 = r18;
              r21 = H.append(r27, r26, r25);
              r1[4] = r21;
              r26 = r20[2];
              r27 = r18;
              r25 = r21;
              r20 = H.append(r27, r26, r25);
              r1[4] = r20;
              r18 = Reflect.apply(r19, r14, [r18]);
              r1[9] = r17;
              block = 1037; continue;
            case 841:
              handler = 1258;
              r1[9] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 864:
              handler = 1258;
              r18 = r1[7];
              r19 = r18[18];
              r18 = r18[2];
              r18 = Reflect.apply(r18, r14, [r12]);
              r18 = Reflect.apply(r19, r14, [r18]);
              r1[9] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 909:
              handler = 1258;
              r1[9] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 932:
              handler = 1258;
              r1[9] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 955:
              handler = 1258;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 964:
              handler = 1258;
              r20 = r1[6];
              r18 = r1[7];
              r19 = r1[8];
              r6 = r19;
              r1[9] = r17;
              r20[6] = r19;
              r19 = r18[18];
              r21 = r18.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[29];
              r21 = Reflect.apply(r22, r14, [r21]);
              r21 = r21.errMsg;
              r20 = r20[6];
              r18 = r18[2];
              r18 = Reflect.apply(r21, r14, [r20, r18]);
              r18 = Reflect.apply(r19, r14, [r18]);
            case 1037:
              handler = 1258;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 1056:
              handler = 1258;
              if (r3 === r5) { block = 1249; continue; }
              if (r3 === r4) { block = 1230; continue; }
              r1[7] = r16;
              r18 = H.scope(r15);
              r1[6] = r18;
              r18[0] = r14;
              r18[1] = r14;
              r18[2] = r14;
              r18[3] = r14;
              r18[4] = r14;
              r18[5] = r14;
              r1[9] = r5;
              r21 = H.globalValue("Math");
              r20 = r21.max;
              r22 = r15[0];
              r19 = r15[1];
              r19 = r19[15];
              r19 = Reflect.apply(r22, r14, [r19]);
              r22 = r19.FEEDBACK_MAX_ATTACHMENTS;
              r19 = r16[13];
              r19 = r19.length;
              r19 = r22 - r19;
              r19 = Reflect.apply(r20, r21, [r5, r19]);
              r18[0] = r19;
              r20 = r15[0];
              r19 = r15[1];
              r19 = r19[27];
              r19 = Reflect.apply(r20, r14, [r19]);
              r19 = r19.withImagePickerLock;
              r18 = make37998(r18);
              r19 = Reflect.apply(r19, r14, [r18]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1230:
              handler = 1258;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1249:
              handler = 1258;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1258:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[8] = r18;
              r18 = r1[9];
              if (r17 === r18) { block = 1297; continue; }
              if (r5 === r18) { block = 1288; continue; }
              r1[10] = r7;
              block = 72; continue;
            case 1288:
              handler = -1;
              r1[10] = r5;
              block = 72; continue;
            case 1297:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1306:
              handler = -1;
              if (r3 === r5) { block = 1338; continue; }
              if (r3 === r4) { block = 1326; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1326:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1338:
              handler = -1;
              throw r0;
            case 1340:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35739 · ?anon_0_
  function make35739(env) {
    return H.capture(function fn35739() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1060; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = env.p;
              r11 = r12.p;
              r10 = null;
              r9 = 4;
              r8 = "err.feedback.sizeUnknown";
              if (r15 === r7) { block = 1026; continue; }
            case 62:
              handler = 978;
              r2 = r4;
              r1[9] = r4;
              r15 = r1[8];
              if (r14 === r15) { block = 799; continue; }
              if (r5 === r15) { block = 707; continue; }
              if (r4 === r15) { block = 388; continue; }
              if (r7 === r15) { block = 368; continue; }
              if (r3 === r5) { block = 359; continue; }
              if (r3 === r4) { block = 325; continue; }
              r18 = r1[4];
              r18[3] = r0;
              r15 = r18[3];
              if (r15) { block = 258; continue; }
              r17 = r1[5];
              r16 = r17[18];
              r15 = r17.p;
              r20 = r15[0];
              r19 = r15[1];
              r19 = r19[29];
              r19 = Reflect.apply(r20, r13, [r19]);
              r19 = r19.errMsg;
              r20 = r15[0];
              r15 = r15[1];
              r15 = r15[29];
              r15 = Reflect.apply(r20, r13, [r15]);
              r15 = r15.LocalizedError;
              r20 = void 0;
              r24 = r20;
              r23 = r8;
              r15 = Reflect.construct(r15, [r23]);
              r17 = r17[2];
              r15 = H.isObject(r15) ? r15 : r20;
              r15 = Reflect.apply(r19, r13, [r15, r17]);
              r15 = Reflect.apply(r16, r13, [r15]);
              r1[7] = r5;
              r15 = r1[0];
              H.close(r15, false);
              r1[7] = r14;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 258:
              handler = 978;
              r17 = r18[1];
              r16 = r17.push;
              r15 = {uri: null, name: null, type: "application/octet-stream", size: null};
              r19 = r18[2];
              r19 = r19.uri;
              r15.uri = r19;
              r19 = r18[2];
              r19 = r19.name;
              r15.name = r19;
              r18 = r18[3];
              r15.size = r18;
              r15 = Reflect.apply(r16, r17, [r15]);
              r1[7] = r5;
              block = 460; continue;
            case 325:
              handler = 978;
              r1[7] = r5;
              r15 = r1[0];
              H.close(r15, false);
              r1[7] = r14;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 359:
              handler = 978;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 368:
              handler = 978;
              r15 = r1[6];
              r6 = r15;
              r1[7] = r5;
              r16 = r1[0];
              H.close(r16, true);
              throw r15;
            case 388:
              handler = 978;
              if (r3 === r5) { block = 698; continue; }
              if (r3 === r4) { block = 675; continue; }
              r15 = r1[4];
              r15[0] = r0;
              r15 = r15[0];
              r15 = r15.length;
              if (r15 === r14) { block = 652; continue; }
              r15 = r1[4];
              r16 = [];
              r15[1] = r16;
              r15 = r15[0];
              r1[1] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[1] = r16;
              r1[0] = r15;
            case 460:
              handler = 978;
              r16 = r1[1];
              r15 = r1[0];
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r1[0] = r15;
              if (r15 === r13) { block = 541; continue; }
              r15 = r1[4];
              r16 = r1[5];
              r1[7] = r4;
              r15[2] = r17;
              r16 = r16[31];
              r15 = r15[2];
              r15 = r15.uri;
              r16 = Reflect.apply(r16, r13, [r15]);
              r1[8] = r9;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 541:
              handler = 978;
              r15 = r1[5];
              r16 = r15[32];
              r1[2] = r14;
              r15 = r15[8];
              r17 = r15.current;
              r18 = r17 == r10;
              r15 = void 0;
              if (r18) { block = 577; continue; }
              r15 = r17.attachments;
            case 577:
              handler = 978;
              r1[3] = r15;
              if (!(r15 == r10)) { block = 593; continue; }
              r15 = [];
              r1[3] = r15;
            case 593:
              handler = 978;
              r17 = r1[4];
              r22 = r1[3];
              r15 = [];
              r21 = r1[2];
              r23 = r15;
              r18 = H.append(r23, r22, r21);
              r1[2] = r18;
              r22 = r17[1];
              r23 = r15;
              r21 = r18;
              r17 = H.append(r23, r22, r21);
              r1[2] = r17;
              r15 = Reflect.apply(r16, r13, [r15]);
              r1[7] = r14;
              block = 780; continue;
            case 652:
              handler = 978;
              r1[7] = r14;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 675:
              handler = 978;
              r1[7] = r14;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 698:
              handler = 978;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 707:
              handler = 978;
              r17 = r1[4];
              r15 = r1[5];
              r16 = r1[6];
              r6 = r16;
              r1[7] = r14;
              r17[4] = r16;
              r16 = r15[18];
              r18 = r15.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[29];
              r18 = Reflect.apply(r19, r13, [r18]);
              r18 = r18.errMsg;
              r17 = r17[4];
              r15 = r15[2];
              r15 = Reflect.apply(r18, r13, [r17, r15]);
              r15 = Reflect.apply(r16, r13, [r15]);
            case 780:
              handler = 978;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 799:
              handler = 978;
              if (r3 === r5) { block = 969; continue; }
              if (r3 === r4) { block = 950; continue; }
              r1[5] = r12;
              r15 = H.scope(null);
              r1[4] = r15;
              r15[0] = r13;
              r15[1] = r13;
              r15[2] = r13;
              r15[3] = r13;
              r16 = r11[0];
              r15 = r11[1];
              r15 = r15[30];
              r15 = Reflect.apply(r16, r13, [r15]);
              r15 = r15.canPickLocalFiles;
              r15 = Reflect.apply(r15, r13, []);
              if (r15) { block = 892; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 892:
              handler = 978;
              r1[7] = r5;
              r16 = r11[0];
              r15 = r11[1];
              r15 = r15[30];
              r15 = Reflect.apply(r16, r13, [r15]);
              r15 = r15.pickLocalFiles;
              r16 = Reflect.apply(r15, r13, []);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 950:
              handler = 978;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 969:
              handler = 978;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 978:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[6] = r15;
              r15 = r1[7];
              if (r14 === r15) { block = 1017; continue; }
              if (r5 === r15) { block = 1008; continue; }
              r1[8] = r7;
              block = 62; continue;
            case 1008:
              handler = -1;
              r1[8] = r5;
              block = 62; continue;
            case 1017:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1026:
              handler = -1;
              if (r3 === r5) { block = 1058; continue; }
              if (r3 === r4) { block = 1046; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1046:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1058:
              handler = -1;
              throw r0;
            case 1060:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F35740 · ?anon_0_
  function make35740(env) {
    return H.capture(function fn35740() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 806; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = "misc.diag.full";
              r14 = void 0;
              r13 = true;
              r12 = "";
              r11 = env.p;
              r10 = false;
              r9 = "misc.diag.added";
              r8 = null;
              if (r17 === r7) { block = 772; continue; }
            case 67:
              handler = 724;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 476; continue; }
              if (r5 === r17) { block = 449; continue; }
              if (r4 === r17) { block = 339; continue; }
              if (r3 === r5) { block = 330; continue; }
              if (r3 === r4) { block = 293; continue; }
              r18 = r1[2];
              r17 = r1[3];
              r18[0] = r0;
              r18 = r17[32];
              r1[0] = r16;
              r17 = r17[8];
              r19 = r17.current;
              r20 = r19 == r8;
              r17 = void 0;
              if (r20) { block = 157; continue; }
              r17 = r19.attachments;
            case 157:
              handler = 724;
              r1[1] = r17;
              if (!(r17 == r8)) { block = 173; continue; }
              r17 = [];
              r1[1] = r17;
            case 173:
              handler = 724;
              r19 = r1[2];
              r23 = r1[1];
              r17 = [];
              r22 = r1[0];
              r24 = r17;
              r20 = H.append(r24, r23, r22);
              r1[0] = r20;
              r19 = r19[0];
              H.own(r17, r20, r19, true);
              r19 = r1[0];
              r19 = r19 + r5;
              r1[0] = r19;
              r17 = Reflect.apply(r18, r14, [r17]);
              if (!r17) { block = 287; continue; }
              r19 = r1[3];
              r17 = r19.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[31];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.showToast;
              r17 = {text: null, tone: "success"};
              r19 = r19[2];
              r19 = Reflect.apply(r19, r14, [r9]);
              r17.text = r19;
              r17 = Reflect.apply(r18, r14, [r17]);
            case 287:
              handler = 724;
              r1[5] = r5;
              block = 412; continue;
            case 293:
              handler = 724;
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17[20];
              r17.current = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 330:
              handler = 724;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 339:
              handler = 724;
              r19 = r1[2];
              r17 = r1[3];
              r18 = r1[4];
              r6 = r18;
              r1[5] = r5;
              r19[1] = r18;
              r18 = r17[18];
              r20 = r17.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[29];
              r20 = Reflect.apply(r21, r14, [r20]);
              r20 = r20.errMsg;
              r19 = r19[1];
              r17 = r17[2];
              r17 = Reflect.apply(r20, r14, [r19, r17]);
              r17 = Reflect.apply(r18, r14, [r17]);
            case 412:
              handler = 724;
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17[20];
              r17.current = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 449:
              handler = 724;
              r18 = r1[3];
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r18 = r18[20];
              r18.current = r10;
              throw r17;
            case 476:
              handler = 724;
              if (r3 === r5) { block = 715; continue; }
              if (r3 === r4) { block = 696; continue; }
              r1[3] = r11;
              r17 = H.scope(null);
              r1[2] = r17;
              r17[0] = r14;
              r17 = r11[20];
              r17 = r17.current;
              if (r17) { block = 677; continue; }
              r17 = r11[13];
              r19 = r17.length;
              r17 = r11.p;
              r20 = r17[0];
              r18 = r17[1];
              r18 = r18[15];
              r18 = Reflect.apply(r20, r14, [r18]);
              r18 = r18.FEEDBACK_MAX_ATTACHMENTS;
              if (r19 >= r18) { block = 640; continue; }
              r18 = r11[20];
              r18.current = r13;
              r18 = r11[18];
              r18 = Reflect.apply(r18, r14, [r12]);
              r1[5] = r4;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[24];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.diagnosticBundleDraft;
              r18 = Reflect.apply(r17, r14, []);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 640:
              handler = 724;
              r18 = r11[18];
              r17 = r11[2];
              r17 = Reflect.apply(r17, r14, [r15]);
              r17 = Reflect.apply(r18, r14, [r17]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 677:
              handler = 724;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 696:
              handler = 724;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 715:
              handler = 724;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 724:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 763; continue; }
              if (r5 === r17) { block = 754; continue; }
              r1[6] = r4;
              block = 67; continue;
            case 754:
              handler = -1;
              r1[6] = r5;
              block = 67; continue;
            case 763:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 772:
              handler = -1;
              if (r3 === r5) { block = 804; continue; }
              if (r3 === r4) { block = 792; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 792:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 804:
              handler = -1;
              throw r0;
            case 806:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35741 · ?anon_0_
  function make35741(env) {
    return H.capture(function fn35741() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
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
              if (r0 === r4) { block = 1467; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = "misc.diag.full";
              r20 = void 0;
              r19 = env.p;
              r18 = true;
              r17 = "";
              r16 = 4;
              r15 = "netdiag.report.noDevice";
              r14 = false;
              r13 = globalThis;
              r12 = 7;
              r11 = 5;
              r10 = 6;
              r9 = "netdiag.report.attached";
              r8 = null;
              if (r23 === r7) { block = 1433; continue; }
            case 85:
              handler = 1385;
              r2 = r4;
              r1[7] = r4;
              r23 = r1[6];
              if (r22 === r23) { block = 1144; continue; }
              if (r5 === r23) { block = 952; continue; }
              if (r4 === r23) { block = 925; continue; }
              if (r7 === r23) { block = 815; continue; }
              if (r16 === r23) { block = 627; continue; }
              if (r11 === r23) { block = 381; continue; }
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 335; continue; }
              r24 = r1[2];
              r23 = r1[3];
              r24[4] = r0;
              r24 = r23[32];
              r1[0] = r22;
              r23 = r23[8];
              r25 = r23.current;
              r26 = r25 == r8;
              r23 = void 0;
              if (r26) { block = 196; continue; }
              r23 = r25.attachments;
            case 196:
              handler = 1385;
              r1[1] = r23;
              if (!(r23 == r8)) { block = 212; continue; }
              r23 = [];
              r1[1] = r23;
            case 212:
              handler = 1385;
              r25 = r1[2];
              r34 = r1[1];
              r23 = [];
              r33 = r1[0];
              r35 = r23;
              r26 = H.append(r35, r34, r33);
              r1[0] = r26;
              r25 = r25[4];
              H.own(r23, r26, r25, true);
              r25 = r1[0];
              r25 = r25 + r5;
              r1[0] = r25;
              r23 = Reflect.apply(r24, r20, [r23]);
              if (!r23) { block = 326; continue; }
              r25 = r1[3];
              r23 = r25.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[31];
              r23 = Reflect.apply(r24, r20, [r23]);
              r24 = r23.showToast;
              r23 = {text: null, tone: "success"};
              r25 = r25[2];
              r25 = Reflect.apply(r25, r20, [r9]);
              r23.text = r25;
              r23 = Reflect.apply(r24, r20, [r23]);
            case 326:
              handler = 1385;
              r1[5] = r5;
              block = 888; continue;
            case 335:
              handler = 1385;
              r1[5] = r22;
              r23 = r1[3];
              r23 = r23[19];
              r23.current = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 372:
              handler = 1385;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 381:
              handler = 1385;
              if (r3 === r5) { block = 618; continue; }
              if (r3 === r4) { block = 581; continue; }
              r23 = r1[2];
              r24 = r1[3];
              r23[3] = r0;
              r29 = r24.p;
              r26 = r29[0];
              r25 = r29[1];
              r25 = r25[36];
              r25 = Reflect.apply(r26, r20, [r25]);
              r25 = r25.networkReportDraft;
              r27 = r29[0];
              r26 = r29[1];
              r26 = r26[36];
              r26 = Reflect.apply(r27, r20, [r26]);
              r28 = r26.buildNetworkReportText;
              r27 = r23[2];
              r26 = r23[0];
              r24 = r24[2];
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[36];
              r29 = Reflect.apply(r30, r20, [r29]);
              r30 = r29.buildTransferSummaryText;
              r29 = r23[3];
              r31 = H.globalValue("Date");
              r23 = r31.now;
              r23 = Reflect.apply(r23, r31, []);
              r32 = Reflect.apply(r30, r20, [r29, r12, r23]);
              r36 = void 0;
              r35 = r27;
              r34 = r26;
              r33 = r24;
              r24 = Reflect.apply(r28, r36, [r35, r34, r33, r32]);
              r26 = H.globalValue("Date");
              r23 = r26.now;
              r23 = Reflect.apply(r23, r26, []);
              r24 = Reflect.apply(r25, r20, [r24, r23]);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 581:
              handler = 1385;
              r1[5] = r22;
              r23 = r1[3];
              r23 = r23[19];
              r23.current = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 618:
              handler = 1385;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 627:
              handler = 1385;
              if (r3 === r5) { block = 806; continue; }
              if (r3 === r4) { block = 769; continue; }
              r23 = r1[2];
              r24 = r1[3];
              r23[1] = r0;
              r24 = r24.p;
              r26 = r24[0];
              r25 = r24[1];
              r25 = r25[34];
              r25 = Reflect.apply(r26, r20, [r25]);
              r27 = r25.buildNetworkReport;
              r26 = r23[1];
              r28 = H.globalValue("Date");
              r25 = r28.now;
              r25 = Reflect.apply(r25, r28, []);
              r25 = Reflect.apply(r27, r20, [r26, r12, r25]);
              r23[2] = r25;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[35];
              r24 = Reflect.apply(r25, r20, [r24]);
              r24 = r24.readDeviceTransferLedger;
              r23 = r23[0];
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[6] = r11;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 769:
              handler = 1385;
              r1[5] = r22;
              r23 = r1[3];
              r23 = r23[19];
              r23.current = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 806:
              handler = 1385;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 815:
              handler = 1385;
              r25 = r1[2];
              r23 = r1[3];
              r24 = r1[4];
              r6 = r24;
              r1[5] = r5;
              r25[5] = r24;
              r24 = r23[18];
              r26 = r23.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[29];
              r26 = Reflect.apply(r27, r20, [r26]);
              r26 = r26.errMsg;
              r25 = r25[5];
              r23 = r23[2];
              r23 = Reflect.apply(r26, r20, [r25, r23]);
              r23 = Reflect.apply(r24, r20, [r23]);
            case 888:
              handler = 1385;
              r1[5] = r22;
              r23 = r1[3];
              r23 = r23[19];
              r23.current = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 925:
              handler = 1385;
              r24 = r1[3];
              r23 = r1[4];
              r6 = r23;
              r1[5] = r22;
              r24 = r24[19];
              r24.current = r14;
              throw r23;
            case 952:
              handler = 1385;
              if (r3 === r5) { block = 1135; continue; }
              if (r3 === r4) { block = 1116; continue; }
              r23 = r1[2];
              r23[0] = r0;
              r24 = r23[0];
              r23 = r1[3];
              if (r24) { block = 1022; continue; }
              r25 = r23[18];
              r24 = r23[2];
              r24 = Reflect.apply(r24, r20, [r15]);
              r24 = Reflect.apply(r25, r20, [r24]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1022:
              handler = 1385;
              r24 = r23[19];
              r24.current = r18;
              r23 = r23[18];
              r23 = Reflect.apply(r23, r20, [r17]);
              r23 = r1[2];
              r24 = r1[3];
              r1[5] = r4;
              r24 = r24.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[33];
              r24 = Reflect.apply(r25, r20, [r24]);
              r24 = r24.readDeviceNetworkHistory;
              r23 = r23[0];
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[6] = r16;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1116:
              handler = 1385;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1135:
              handler = 1385;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1144:
              handler = 1385;
              if (r3 === r5) { block = 1376; continue; }
              if (r3 === r4) { block = 1357; continue; }
              r1[3] = r19;
              r23 = H.scope(null);
              r1[2] = r23;
              r23[0] = r20;
              r23[1] = r20;
              r23[2] = r20;
              r23[3] = r20;
              r23[4] = r20;
              r23 = r19[19];
              r23 = r23.current;
              if (r23) { block = 1338; continue; }
              r23 = r19[13];
              r25 = r23.length;
              r23 = r19.p;
              r26 = r23[0];
              r24 = r23[1];
              r24 = r24[15];
              r24 = Reflect.apply(r26, r20, [r24]);
              r24 = r24.FEEDBACK_MAX_ATTACHMENTS;
              if (r25 >= r24) { block = 1301; continue; }
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[32];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.getActiveDeviceId;
              r24 = Reflect.apply(r23, r20, []);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1301:
              handler = 1385;
              r24 = r19[18];
              r23 = r19[2];
              r23 = Reflect.apply(r23, r20, [r21]);
              r23 = Reflect.apply(r24, r20, [r23]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1338:
              handler = 1385;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1357:
              handler = 1385;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1376:
              handler = 1385;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1385:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[4] = r23;
              r23 = r1[5];
              if (r22 === r23) { block = 1424; continue; }
              if (r5 === r23) { block = 1415; continue; }
              r1[6] = r7;
              block = 85; continue;
            case 1415:
              handler = -1;
              r1[6] = r4;
              block = 85; continue;
            case 1424:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1433:
              handler = -1;
              if (r3 === r5) { block = 1465; continue; }
              if (r3 === r4) { block = 1453; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1453:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1465:
              handler = -1;
              throw r0;
            case 1467:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r35 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r35);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35742 · ?anon_0_
  function make35742(env) {
    return H.capture(function fn35742() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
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
              if (r0 === r4) { block = 1195; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = null;
              r14 = "scene";
              r13 = true;
              r12 = "";
              r11 = "user";
              r10 = "err.feedback.empty";
              r9 = env.p;
              r8 = false;
              if (r18 === r7) { block = 1161; continue; }
            case 71:
              handler = 1113;
              r2 = r4;
              r1[6] = r4;
              r18 = r1[5];
              if (r17 === r18) { block = 608; continue; }
              if (r5 === r18) { block = 531; continue; }
              if (r4 === r18) { block = 371; continue; }
              if (r3 === r5) { block = 362; continue; }
              if (r3 === r4) { block = 275; continue; }
              r18 = r1[1];
              r19 = r1[2];
              r18[2] = r0;
              r20 = r19[5];
              if (r20) { block = 155; continue; }
              r19 = r19[4];
              r18 = r18[2];
              r18 = r18.thread_key;
              r18 = Reflect.apply(r19, r16, [r18]);
            case 155:
              handler = 1113;
              r18 = r1[1];
              r19 = r1[2];
              r20 = r19.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[23];
              r20 = Reflect.apply(r21, r16, [r20]);
              r23 = r20.completeFeedbackDraft;
              r22 = r19[5];
              r21 = r18[0];
              r20 = r18[2];
              r20 = r20.thread_key;
              r20 = Reflect.apply(r23, r16, [r22, r21, r20]);
              r18[3] = r20;
              r21 = r19[9];
              r20 = r18[2];
              r20 = r20.thread_key;
              r21.current = r20;
              r21 = r19[8];
              r20 = r18[3];
              r21.current = r20;
              r19 = r19[7];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r16, [r18]);
              r1[4] = r5;
              block = 444; continue;
            case 275:
              handler = 1113;
              r1[4] = r17;
              r19 = r1[1];
              r18 = r1[2];
              r20 = r18.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[23];
              r20 = Reflect.apply(r21, r16, [r20]);
              r20 = r20.setFeedbackDraftLocked;
              r19 = r19[1];
              r19 = Reflect.apply(r20, r16, [r19, r15]);
              r19 = r18[10];
              r19.current = r8;
              r18 = r18[15];
              r18 = Reflect.apply(r18, r16, [r8]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 362:
              handler = 1113;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 371:
              handler = 1113;
              r20 = r1[1];
              r18 = r1[2];
              r19 = r1[3];
              r6 = r19;
              r1[4] = r5;
              r20[4] = r19;
              r19 = r18[18];
              r21 = r18.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[29];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.errMsg;
              r20 = r20[4];
              r18 = r18[2];
              r18 = Reflect.apply(r21, r16, [r20, r18]);
              r18 = Reflect.apply(r19, r16, [r18]);
            case 444:
              handler = 1113;
              r1[4] = r17;
              r19 = r1[1];
              r18 = r1[2];
              r20 = r18.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[23];
              r20 = Reflect.apply(r21, r16, [r20]);
              r20 = r20.setFeedbackDraftLocked;
              r19 = r19[1];
              r19 = Reflect.apply(r20, r16, [r19, r15]);
              r19 = r18[10];
              r19.current = r8;
              r18 = r18[15];
              r18 = Reflect.apply(r18, r16, [r8]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 531:
              handler = 1113;
              r20 = r1[1];
              r19 = r1[2];
              r18 = r1[3];
              r6 = r18;
              r1[4] = r17;
              r21 = r19.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[23];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.setFeedbackDraftLocked;
              r20 = r20[1];
              r20 = Reflect.apply(r21, r16, [r20, r15]);
              r20 = r19[10];
              r20.current = r8;
              r19 = r19[15];
              r19 = Reflect.apply(r19, r16, [r8]);
              throw r18;
            case 608:
              handler = 1113;
              if (r3 === r5) { block = 1104; continue; }
              if (r3 === r4) { block = 1085; continue; }
              r1[2] = r9;
              r19 = H.scope(r9);
              r1[1] = r19;
              r19[0] = r16;
              r19[1] = r16;
              r19[2] = r16;
              r19[3] = r16;
              r18 = r9[10];
              r18 = r18.current;
              if (r18) { block = 1066; continue; }
              r18 = r9[8];
              r18 = r18.current;
              if (!r18) { block = 1066; continue; }
              r20 = {};
              r18 = r9[8];
              r25 = r18.current;
              r26 = r20;
              r18 = H.spread(r26, r25);
              r1[0] = r17;
              r18 = r9[8];
              r18 = r18.current;
              r25 = r18.attachments;
              r18 = [];
              r24 = r1[0];
              r26 = r18;
              r21 = H.append(r26, r25, r24);
              r1[0] = r21;
              H.own(r20, "attachments", r18);
              r19[0] = r20;
              r18 = r9.p;
              r22 = r18[0];
              r21 = r18[1];
              r21 = r21[15];
              r21 = Reflect.apply(r22, r16, [r21]);
              r23 = r21.feedbackHasContent;
              r22 = r20.content;
              r21 = r20.attachments;
              r21 = Reflect.apply(r23, r16, [r22, r21]);
              if (r21) { block = 833; continue; }
              r22 = r9[18];
              r21 = r9[2];
              r21 = Reflect.apply(r21, r16, [r10]);
              r21 = Reflect.apply(r22, r16, [r21]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 833:
              handler = 1113;
              r21 = r9[10];
              r21.current = r13;
              r21 = r9[15];
              r21 = Reflect.apply(r21, r16, [r13]);
              r21 = r9[16];
              r21 = Reflect.apply(r21, r16, [r17]);
              r21 = r9[18];
              r21 = Reflect.apply(r21, r16, [r12]);
              r21 = r9[9];
              r22 = r21.current;
              r19[1] = r22;
              r1[4] = r4;
              r21 = r18[0];
              r19 = r18[1];
              r19 = r19[23];
              r19 = Reflect.apply(r21, r16, [r19]);
              r21 = r19.setFeedbackDraftLocked;
              r19 = r9[12];
              r19 = Reflect.apply(r21, r16, [r22, r19]);
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[23];
              r18 = Reflect.apply(r19, r16, [r18]);
              r19 = r18.submitFeedback;
              r18 = {content: null, attachments: null, submissionId: null, threadKey: null, submitKind: null, scene: null, onProgress: null};
              r21 = r20.content;
              r18.content = r21;
              r21 = r20.attachments;
              r18.attachments = r21;
              r20 = r20.submissionId;
              r18.submissionId = r20;
              r20 = r9[5];
              r18.threadKey = r20;
              r21 = r9[1];
              r20 = r11;
              if (!r21) { block = 1003; continue; }
              r20 = r14;
            case 1003:
              handler = 1113;
              r18.submitKind = r20;
              r22 = r21 == r15;
              r20 = void 0;
              if (r22) { block = 1021; continue; }
              r20 = r21.source;
            case 1021:
              handler = 1113;
              r18.scene = r20;
              r20 = make37999(r9);
              r18.onProgress = r20;
              r19 = Reflect.apply(r19, r16, [r18]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1066:
              handler = 1113;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 1085:
              handler = 1113;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1104:
              handler = 1113;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1113:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[3] = r18;
              r18 = r1[4];
              if (r17 === r18) { block = 1152; continue; }
              if (r5 === r18) { block = 1143; continue; }
              r1[5] = r4;
              block = 71; continue;
            case 1143:
              handler = -1;
              r1[5] = r5;
              block = 71; continue;
            case 1152:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1161:
              handler = -1;
              if (r3 === r5) { block = 1193; continue; }
              if (r3 === r4) { block = 1181; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1181:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1193:
              handler = -1;
              throw r0;
            case 1195:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35743
  function make35743(env) {
    return H.capture(function fn35743(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r2 = arg1;
            r7[0] = r2;
            r9 = env.p;
            r14 = r9[0];
            r13 = r9[1];
            r3 = r13[15];
            r0 = void 0;
            r3 = Reflect.apply(r14, r0, [r3]);
            r5 = r3.feedbackAbsoluteUrl;
            r3 = r13[16];
            r3 = Reflect.apply(r14, r0, [r3]);
            r4 = r3.PLATFORM_ORIGIN;
            r3 = r2.url;
            r11 = Reflect.apply(r5, r0, [r4, r3]);
            r7[1] = r11;
            if (!r11) { block = 97; continue; }
            r3 = r13[15];
            r3 = Reflect.apply(r14, r0, [r3]);
            r3 = r3.feedbackAttachmentIsImage;
            r3 = Reflect.apply(r3, r0, [r2]);
            if (r3) { block = 401; continue; }
          case 97:
            r10 = r9[14];
            r6 = r10.jsxs;
            r3 = r9[4];
            r5 = r3.Pressable;
            r4 = {disabled: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r1 = !r11;
            r4.disabled = r1;
            r3 = void 0;
            if (!r11) { block = 142; continue; }
            r3 = make38002(r7);
          case 142:
            r12 = env;
            r4.onPress = r3;
            r3 = r2.file_name;
            r4.accessibilityLabel = r3;
            r15 = r9[17];
            r8 = r15.fileRow;
            r3 = [];
            r3[0] = r8;
            r8 = {backgroundColor: null};
            r17 = r12[3];
            r12 = r17.innerBlockBg;
            r8.backgroundColor = r12;
            r3[1] = r8;
            r4.style = r3;
            r16 = r10.jsx;
            r8 = r9[9];
            r12 = r8.default;
            r3 = {style: null, numberOfLines: 1, children: null};
            r19 = r15.fileName;
            r18 = [];
            r18[0] = r19;
            r19 = {color: null};
            r20 = r17.text;
            r19.color = r20;
            r18[1] = r19;
            r3.style = r18;
            r18 = r2.file_name;
            r3.children = r18;
            r12 = Reflect.apply(r16, r0, [r12, r3]);
            r3 = [];
            r3[0] = r12;
            r12 = r10.jsx;
            r10 = r8.default;
            r8 = {style: null, children: null};
            r16 = r15.fileSize;
            r15 = [];
            r15[0] = r16;
            r16 = {color: null};
            r17 = r17.textMuted;
            r16.color = r17;
            r15[1] = r16;
            r8.style = r15;
            r13 = r13[40];
            r13 = Reflect.apply(r14, r0, [r13]);
            r14 = r13.fmtBytes;
            r13 = r2.file_size;
            r13 = Reflect.apply(r14, r0, [r13]);
            r8.children = r13;
            r8 = Reflect.apply(r12, r0, [r10, r8]);
            r3[1] = r8;
            r4.children = r3;
            r3 = r2.id;
            r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
            return r3;
          case 401:
            r6 = r9[14];
            r5 = r6.jsx;
            r3 = r9[4];
            r4 = r3.Pressable;
            r3 = {ref: null, onPress: null, accessibilityRole: "imagebutton", accessibilityLabel: null, children: null};
            r8 = make38000(r7);
            r3.ref = r8;
            r7 = make38001(r7);
            r3.onPress = r7;
            r7 = r2.file_name;
            r3.accessibilityLabel = r7;
            r8 = r6.jsx;
            r6 = r9[7];
            r7 = r6.default;
            r6 = {source: null, style: null};
            r10 = {uri: null};
            r10.uri = r11;
            r6.source = r10;
            r9 = r9[17];
            r9 = r9.thumb;
            r6.style = r9;
            r6 = Reflect.apply(r8, r0, [r7, r6]);
            r3.children = r6;
            r2 = r2.id;
            r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
            return r2;
        }
      }
    }, env);
  }

  // F35744
  function make35744(env) {
    return H.capture(function fn35744(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      H.own(value, "content", value2);
      return value;
    }, env);
  }

  // F35745
  function make35745(env) {
    return H.capture(function fn35745(arg1) {
      const value = {};
      H.spread(value, arg1);
      const get_attachments = arg1.attachments;
      const get_filter = get_attachments.filter;
      const value2 = make38003(env);
      const value3 = Reflect.apply(get_filter, get_attachments, [value2]);
      H.own(value, "attachments", value3);
      return value;
    }, env);
  }

  // F37994
  function make37994(env) {
    return H.capture(function fn37994(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r0 = r1[0];
            if (!r0) { block = 16; continue; }
            r8 = arg1;
            if (r8) { block = 20; continue; }
          case 16:
            r0 = void 0;
            return r0;
          case 20:
            r1 = env.p;
            r5 = r1[8];
            r6 = r5.current;
            r0 = void 0;
            if (r6) { block = 39; continue; }
            return r0;
          case 39:
            r4 = r6.attachments;
            r3 = r4.some;
            r2 = make38790(r0);
            r2 = Reflect.apply(r3, r4, [r2]);
            if (r2) { block = 169; continue; }
            r2 = env.p.p;
            r3 = r2[0];
            r2 = r2[1];
            r4 = r2[15];
            r4 = Reflect.apply(r3, r0, [r4]);
            r7 = r4.feedbackAppendAttachment;
            r4 = r2[15];
            r4 = Reflect.apply(r3, r0, [r4]);
            r4 = r4.FEEDBACK_MAX_ATTACHMENTS;
            r4 = Reflect.apply(r7, r0, [r6, r8, r4]);
            if (r4 === r6) { block = 167; continue; }
            r5.current = r4;
            r5 = r1[7];
            r5 = Reflect.apply(r5, r0, [r4]);
            r2 = r2[23];
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.saveFeedbackDraft;
            r2 = r1[9];
            r2 = r2.current;
            r1 = r1[12];
            r1 = Reflect.apply(r3, r0, [r2, r4, r1]);
            return r0;
          case 167:
            return r0;
          case 169:
            return r0;
        }
      }
    }, env);
  }

  // F37995
  function make37995(env) {
    return H.capture(function fn37995(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_feedbackAbsoluteUrl = value4.feedbackAbsoluteUrl;
      const value5 = value2[16];
      const value6 = value(value5);
      const get_PLATFORM_ORIGIN = value6.PLATFORM_ORIGIN;
      const get_url = arg1.url;
      return get_feedbackAbsoluteUrl(get_PLATFORM_ORIGIN, get_url);
    }, env);
  }

  // F37996
  function make37996(env) {
    return H.capture(function fn37996(arg1) {
      const global_Boolean = H.globalValue("Boolean");
      return global_Boolean(arg1);
    }, env);
  }

  // F37997 · ?anon_0_
  function make37997(env) {
    return H.capture(function fn37997(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 474; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r8 = env.p;
              r11 = r8.p;
              r10 = "";
              r9 = globalThis;
              r8 = null;
              if (r6 === r7) { block = 440; continue; }
            case 61:
              handler = 412;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r13 === r6) { block = 270; continue; }
              if (r5 === r6) { block = 247; continue; }
              if (r3 === r5) { block = 238; continue; }
              if (r3 === r4) { block = 215; continue; }
              r6 = r1[1];
              r6[0] = r0;
              r15 = H.globalValue("Number");
              r6 = r6[0];
              r16 = r6 == r8;
              r14 = void 0;
              if (r16) { block = 129; continue; }
              r14 = r6.size;
            case 129:
              handler = 412;
              r6 = r1[1];
              r14 = Reflect.apply(r15, r12, [r14]);
              r6[1] = r14;
              r15 = H.globalValue("Number");
              r14 = r15.isFinite;
              r6 = r6[1];
              r6 = Reflect.apply(r14, r15, [r6]);
              r14 = 0;
              if (!r6) { block = 192; continue; }
              r6 = r1[1];
              r6 = r6[1];
              r6 = r6 > r13;
              r14 = 0;
              if (!r6) { block = 192; continue; }
              r6 = r1[1];
              r14 = r6[1];
            case 192:
              handler = 412;
              r1[3] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 215:
              handler = 412;
              r1[3] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 238:
              handler = 412;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 247:
              handler = 412;
              r1[3] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 270:
              handler = 412;
              if (r3 === r5) { block = 403; continue; }
              if (r3 === r4) { block = 384; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r17 = r1[0];
              r6[0] = r12;
              r6[1] = r12;
              r1[3] = r5;
              r6 = r11[5];
              r6 = r6.default;
              r15 = r6.fs;
              r14 = r15.stat;
              r16 = r17.replace;
              r6 = new RegExp("^file:\\/\\/", "");
              r6 = Reflect.apply(r16, r17, [r6, r10]);
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 384:
              handler = 412;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 403:
              handler = 412;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 412:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 431; continue; }
              r1[2] = r5;
              block = 61; continue;
            case 431:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 440:
              handler = -1;
              if (r3 === r5) { block = 472; continue; }
              if (r3 === r4) { block = 460; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 460:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 472:
              handler = -1;
              throw r0;
            case 474:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37998
  function make37998(env) {
    return H.capture(function fn37998() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[28];
      const value4 = value(value3);
      const get_launchImageLibrary = value4.launchImageLibrary;
      const value5 = {mediaType: "mixed", includeBase64: false, quality: 0.8, maxWidth: 2048, maxHeight: 2048, selectionLimit: null};
      const value6 = env[0];
      value5.selectionLimit = value6;
      return get_launchImageLibrary(value5);
    }, env);
  }

  // F37999 · onProgress
  function make37999(env) {
    return H.capture(function onProgress(arg1) {
      const value = env[16];
      return value(arg1);
    }, env);
  }

  // F38000 · ref
  function make38000(env) {
    return H.capture(function ref(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg1;
      r2 = env.p;
      r2 = r2[29];
      r3 = r2.current;
      if (!(r4)) {
        r5 = r3.delete;
        r2 = r1[0];
        r2 = r2.id;
        r2 = Reflect.apply(r5, r3, [r2]);
      } else {
        r2 = r3.set;
        r1 = r1[0];
        r1 = r1.id;
        r1 = Reflect.apply(r2, r3, [r1, r4]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38001 · onPress
  function make38001(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[30];
      const value2 = env[0];
      const get_id = value2.id;
      const value3 = env[1];
      return value(get_id, value3);
    }, env);
  }

  // F38002
  function make38002(env) {
    return H.capture(function fn38002() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[39];
      const value5 = value2(value4);
      const get_openAddress = value5.openAddress;
      const value6 = env[1];
      get_openAddress(value6);
      return void 0;
    }, env);
  }

  // F38003
  function make38003(env) {
    return H.capture(function fn38003(arg1, arg2) {
      const value = env[0];
      return arg2 !== value;
    }, env);
  }

  // F38790
  function make38790(env) {
    return H.capture(function fn38790(arg1) {
      const get_name = arg1.name;
      const get_startsWith = get_name.startsWith;
      return Reflect.apply(get_startsWith, get_name, ["dsh-diagnostics-"]);
    }, env);
  }

  return make2997(void 0);
};
