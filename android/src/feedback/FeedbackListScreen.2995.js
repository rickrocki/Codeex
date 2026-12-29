// Metro 2995 · FeedbackListScreen
module.exports = function(H) {
  // F2996
  function make2996(env) {
    return H.capture(function module2995(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make19122(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FeedbackListScreen = make19121(scope);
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
      const value12 = dependencies[3];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {headerButton: null, list: null, listFill: null, row: null, rowHead: null, excerpt: null, unreadDot: null, rowFoot: null, meta: null, empty: null, emptyTitle: null, emptyHint: null, emptyButton: null};
      const value17 = {width: 36, height: 36, alignItems: "center", justifyContent: "center"};
      value16.headerButton = value17;
      const value18 = {padding: 12, gap: 8};
      value16.list = value18;
      const value19 = {flexGrow: 1};
      value16.listFill = value19;
      const value20 = {borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 10, gap: 6};
      value16.row = value20;
      const value21 = {flexDirection: "row", alignItems: "flex-start", gap: 8};
      value16.rowHead = value21;
      const value22 = {flex: 1, fontSize: 14, lineHeight: 20};
      value16.excerpt = value22;
      const value23 = {width: 8, height: 8, borderRadius: 4, marginTop: 6};
      value16.unreadDot = value23;
      const value24 = {flexDirection: "row", alignItems: "center", gap: 8};
      value16.rowFoot = value24;
      const value25 = {fontSize: 11};
      value16.meta = value25;
      const value26 = {flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, gap: 10};
      value16.empty = value26;
      const value27 = {fontSize: 15, fontWeight: "600"};
      value16.emptyTitle = value27;
      const value28 = {fontSize: 13, lineHeight: 20, textAlign: "center"};
      value16.emptyHint = value28;
      const value29 = {marginTop: 6};
      value16.emptyButton = value29;
      const value30 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[9] = value30;
      return void 0;
    }, env);
  }

  // F19121 · FeedbackListScreen
  function make19121(env) {
    return H.capture(function FeedbackListScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r5 = H.scope(env);
            r8 = arg1;
            r10 = r11[0];
            r6 = r11[1];
            r7 = r6[8];
            r2 = void 0;
            r7 = Reflect.apply(r10, r2, [r7]);
            r7 = r7.c;
            r0 = 52;
            r7 = Reflect.apply(r7, r2, [r0]);
            r14 = r8.onBack;
            r20 = r8.onOpenThread;
            r5[0] = r20;
            r21 = r8.onCompose;
            r8 = r6[9];
            r8 = Reflect.apply(r10, r2, [r8]);
            r9 = r8.useEdgeBackGesture;
            r8 = r6[9];
            r8 = Reflect.apply(r10, r2, [r8]);
            r8 = r8.EDGE_BACK_SLIDE;
            r9 = Reflect.apply(r9, r2, [r14, r8]);
            r8 = r6[10];
            r8 = Reflect.apply(r10, r2, [r8]);
            r8 = r8.useT;
            r13 = Reflect.apply(r8, r2, []);
            r5[1] = r13;
            r8 = r6[11];
            r8 = Reflect.apply(r10, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r22 = r8.colors;
            r8 = r6[12];
            r8 = Reflect.apply(r10, r2, [r8]);
            r8 = r8.useFeedbackThreads;
            r12 = Reflect.apply(r8, r2, []);
            r8 = r7[0];
            if (!(r8 === r12)) { block = 177; continue; }
            r19 = r7[1];
            block = 213; continue;
          case 177:
            r8 = r6[13];
            r8 = Reflect.apply(r10, r2, [r8]);
            r8 = r8.feedbackThreadsRecentFirst;
            r8 = Reflect.apply(r8, r2, [r12]);
            r0 = 0;
            r7[r0] = r12;
            r0 = 1;
            r7[r0] = r8;
            r19 = r8;
          case 213:
            r8 = r11[2];
            r12 = r8.useState;
            r3 = false;
            r15 = Reflect.apply(r12, r2, [r3]);
            r16 = r15;
            r12 = H.begin(r16);
            r15 = r16;
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r17 = r12;
            r3 = r17 === r2;
            r25 = void 0;
            if (r3) { block = 257; continue; }
            r25 = r15;
          case 257:
            r5[2] = r25;
            r15 = void 0;
            if (r3) { block = 291; continue; }
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r17 = r12;
            r4 = r17 === r2;
            r15 = void 0;
            r3 = r4;
            if (r4) { block = 291; continue; }
            r15 = r16;
            r3 = r4;
          case 291:
            r5[3] = r15;
            if (r3) { block = 301; continue; }
            H.close(r12, false);
          case 301:
            r15 = r8.useState;
            r12 = "";
            r15 = Reflect.apply(r15, r2, [r12]);
            r16 = r15;
            r12 = H.begin(r16);
            r15 = r16;
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r17 = r12;
            r3 = r17 === r2;
            r23 = void 0;
            if (r3) { block = 343; continue; }
            r23 = r15;
          case 343:
            r15 = void 0;
            if (r3) { block = 373; continue; }
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r17 = r12;
            r4 = r17 === r2;
            r15 = void 0;
            r3 = r4;
            if (r4) { block = 373; continue; }
            r15 = r16;
            r3 = r4;
          case 373:
            r5[4] = r15;
            if (r3) { block = 383; continue; }
            H.close(r12, false);
          case 383:
            r12 = r7[2];
            if (!(r12 === r25)) { block = 405; continue; }
            r12 = r7[3];
            if (!(r12 === r13)) { block = 405; continue; }
            r16 = r7[4];
            block = 434; continue;
          case 405:
            r12 = make30164(r5);
            r0 = 2;
            r7[r0] = r25;
            r0 = 3;
            r7[r0] = r13;
            r0 = 4;
            r7[r0] = r12;
            r16 = r12;
          case 434:
            r5[5] = r16;
            r12 = r7[5];
            if (!(r12 === r16)) { block = 452; continue; }
            r15 = r7[6];
            block = 474; continue;
          case 452:
            r12 = make30165(r5);
            r0 = 5;
            r7[r0] = r16;
            r0 = 6;
            r7[r0] = r12;
            r15 = r12;
          case 474:
            r17 = r7[7];
            r12 = globalThis;
            r24 = H.globalValue("Symbol");
            r18 = r24.for;
            r12 = "react.memo_cache_sentinel";
            r12 = Reflect.apply(r18, r24, [r12]);
            if (r17 === r12) { block = 510; continue; }
            r12 = r7[7];
            block = 524; continue;
          case 510:
            r17 = [];
            r0 = 7;
            r7[r0] = r17;
            r12 = r17;
          case 524:
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r2, [r15, r12]);
            r8 = r7[8];
            if (!(r8 === r13)) { block = 549; continue; }
            r17 = r7[9];
            block = 575; continue;
          case 549:
            r8 = "feedback.compose";
            r8 = Reflect.apply(r13, r2, [r8]);
            r0 = 8;
            r7[r0] = r13;
            r0 = 9;
            r7[r0] = r8;
            r17 = r8;
          case 575:
            r12 = r7[10];
            r8 = r22.accent;
            if (!(r12 === r8)) { block = 594; continue; }
            r12 = r7[11];
            block = 665; continue;
          case 594:
            r8 = r11[7];
            r18 = r8.jsx;
            r8 = r6[15];
            r8 = Reflect.apply(r10, r2, [r8]);
            r15 = r8.IconPlusOutline16;
            r8 = {size: 18, color: null};
            r24 = r22.accent;
            r8.color = r24;
            r8 = Reflect.apply(r18, r2, [r15, r8]);
            r15 = r22.accent;
            r0 = 10;
            r7[r0] = r15;
            r0 = 11;
            r7[r0] = r8;
            r12 = r8;
          case 665:
            r8 = r7[12];
            if (!(r8 === r21)) { block = 695; continue; }
            r8 = r7[13];
            if (!(r8 === r17)) { block = 695; continue; }
            r8 = r7[14];
            if (!(r8 === r12)) { block = 695; continue; }
            r15 = r7[15];
            block = 786; continue;
          case 695:
            r8 = r11[7];
            r24 = r8.jsx;
            r8 = r11[3];
            r18 = r8.Pressable;
            r8 = {onPress: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r8.onPress = r21;
            r8.accessibilityLabel = r17;
            r26 = r11[9];
            r26 = r26.headerButton;
            r8.style = r26;
            r8.children = r12;
            r8 = Reflect.apply(r24, r2, [r18, r8]);
            r0 = 12;
            r7[r0] = r21;
            r0 = 13;
            r7[r0] = r17;
            r0 = 14;
            r7[r0] = r12;
            r0 = 15;
            r7[r0] = r8;
            r15 = r8;
          case 786:
            r8 = r7[16];
            if (!(r8 === r13)) { block = 800; continue; }
            r12 = r7[17];
            block = 826; continue;
          case 800:
            r8 = "feedback.title";
            r8 = Reflect.apply(r13, r2, [r8]);
            r0 = 16;
            r7[r0] = r13;
            r0 = 17;
            r7[r0] = r8;
            r12 = r8;
          case 826:
            r8 = r19.length;
            r0 = 0;
            r17 = r8 === r0;
            if (!r17) { block = 850; continue; }
            r8 = r11[9];
            r17 = r8.listFill;
          case 850:
            r8 = r7[18];
            if (!(r8 === r17)) { block = 864; continue; }
            r18 = r7[19];
            block = 903; continue;
          case 864:
            r8 = r11[9];
            r24 = r8.list;
            r8 = [];
            r8[0] = r24;
            r8[1] = r17;
            r1 = 18;
            r7[r1] = r17;
            r1 = 19;
            r7[r1] = r8;
            r18 = r8;
          case 903:
            r8 = r7[20];
            if (!(r8 === r16)) { block = 917; continue; }
            r24 = r7[21];
            block = 939; continue;
          case 917:
            r8 = make30166(r5);
            r1 = 20;
            r7[r1] = r16;
            r1 = 21;
            r7[r1] = r8;
            r24 = r8;
          case 939:
            r16 = r7[22];
            r8 = r22.textSecondary;
            if (!(r16 === r8)) { block = 958; continue; }
            r16 = r7[23];
            block = 993; continue;
          case 958:
            r17 = r22.textSecondary;
            r8 = [];
            r8[0] = r17;
            r17 = r22.textSecondary;
            r1 = 22;
            r7[r1] = r17;
            r1 = 23;
            r7[r1] = r8;
            r16 = r8;
          case 993:
            r17 = r7[24];
            r8 = r22.textSecondary;
            if (!(r17 === r8)) { block = 1036; continue; }
            r8 = r7[25];
            if (!(r8 === r25)) { block = 1036; continue; }
            r8 = r7[26];
            if (!(r8 === r24)) { block = 1036; continue; }
            r8 = r7[27];
            if (!(r8 === r16)) { block = 1036; continue; }
            r17 = r7[28];
            block = 1135; continue;
          case 1036:
            r8 = r11[7];
            r27 = r8.jsx;
            r8 = r11[3];
            r26 = r8.RefreshControl;
            r8 = {refreshing: null, onRefresh: null, tintColor: null, colors: null};
            r8.refreshing = r25;
            r8.onRefresh = r24;
            r28 = r22.textSecondary;
            r8.tintColor = r28;
            r8.colors = r16;
            r8 = Reflect.apply(r27, r2, [r26, r8]);
            r26 = r22.textSecondary;
            r1 = 24;
            r7[r1] = r26;
            r1 = 25;
            r7[r1] = r25;
            r1 = 26;
            r7[r1] = r24;
            r1 = 27;
            r7[r1] = r16;
            r1 = 28;
            r7[r1] = r8;
            r17 = r8;
          case 1135:
            r16 = r7[29];
            r8 = r22.danger;
            if (!(r16 === r8)) { block = 1163; continue; }
            r8 = r7[30];
            if (!(r8 === r23)) { block = 1163; continue; }
            r16 = r7[31];
            block = 1274; continue;
          case 1163:
            r8 = null;
            if (!r23) { block = 1244; continue; }
            r24 = r11[7];
            r26 = r24.jsx;
            r24 = r11[5];
            r25 = r24.default;
            r24 = {style: null, children: null};
            r27 = r11[9];
            r28 = r27.meta;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r29 = r22.danger;
            r28.color = r29;
            r27[1] = r28;
            r24.style = r27;
            r24.children = r23;
            r8 = Reflect.apply(r26, r2, [r25, r24]);
          case 1244:
            r24 = r22.danger;
            r1 = 29;
            r7[r1] = r24;
            r1 = 30;
            r7[r1] = r23;
            r1 = 31;
            r7[r1] = r8;
            r16 = r8;
          case 1274:
            r23 = r7[32];
            r8 = r22.text;
            if (!(r23 === r8)) { block = 1341; continue; }
            r23 = r7[33];
            r8 = r22.textSecondary;
            if (!(r23 === r8)) { block = 1341; continue; }
            r8 = r7[34];
            if (!(r8 === r21)) { block = 1341; continue; }
            r8 = r7[35];
            if (!(r8 === r20)) { block = 1341; continue; }
            r8 = r7[36];
            if (!(r8 === r19)) { block = 1341; continue; }
            r8 = r7[37];
            if (!(r8 === r13)) { block = 1341; continue; }
            r8 = r7[38];
            block = 1701; continue;
          case 1341:
            r23 = r19.length;
            if (r23 === r0) { block = 1370; continue; }
            r23 = r19.map;
            r5 = make30167(r5);
            r5 = Reflect.apply(r23, r19, [r5]);
            block = 1639; continue;
          case 1370:
            r27 = r11[7];
            r25 = r27.jsxs;
            r23 = r11[3];
            r24 = r23.View;
            r23 = {style: null, children: null};
            r30 = r11[9];
            r26 = r30.empty;
            r23.style = r26;
            r31 = r27.jsx;
            r28 = r11[5];
            r29 = r28.default;
            r26 = {style: null, children: null};
            r33 = r30.emptyTitle;
            r32 = [];
            r32[0] = r33;
            r33 = {color: null};
            r34 = r22.text;
            r33.color = r34;
            r32[1] = r33;
            r26.style = r32;
            r32 = "feedback.listEmpty";
            r32 = Reflect.apply(r13, r2, [r32]);
            r26.children = r32;
            r29 = Reflect.apply(r31, r2, [r29, r26]);
            r26 = [];
            r26[0] = r29;
            r31 = r27.jsx;
            r29 = r28.default;
            r28 = {style: null, children: null};
            r33 = r30.emptyHint;
            r32 = [];
            r32[0] = r33;
            r33 = {color: null};
            r34 = r22.textSecondary;
            r33.color = r34;
            r32[1] = r33;
            r28.style = r32;
            r32 = "feedback.intro";
            r32 = Reflect.apply(r13, r2, [r32]);
            r28.children = r32;
            r28 = Reflect.apply(r31, r2, [r29, r28]);
            r26[1] = r28;
            r29 = r27.jsx;
            r27 = r11[6];
            r28 = r27.default;
            r27 = {title: null, onPress: null, compact: true, style: null};
            r31 = "feedback.compose";
            r31 = Reflect.apply(r13, r2, [r31]);
            r27.title = r31;
            r27.onPress = r21;
            r30 = r30.emptyButton;
            r27.style = r30;
            r27 = Reflect.apply(r29, r2, [r28, r27]);
            r26[2] = r27;
            r23.children = r26;
            r5 = Reflect.apply(r25, r2, [r24, r23]);
          case 1639:
            r23 = r22.text;
            r0 = 32;
            r7[r0] = r23;
            r22 = r22.textSecondary;
            r0 = 33;
            r7[r0] = r22;
            r0 = 34;
            r7[r0] = r21;
            r0 = 35;
            r7[r0] = r20;
            r0 = 36;
            r7[r0] = r19;
            r0 = 37;
            r7[r0] = r13;
            r0 = 38;
            r7[r0] = r5;
            r8 = r5;
          case 1701:
            r5 = r7[39];
            if (!(r5 === r18)) { block = 1739; continue; }
            r5 = r7[40];
            if (!(r5 === r17)) { block = 1739; continue; }
            r5 = r7[41];
            if (!(r5 === r16)) { block = 1739; continue; }
            r5 = r7[42];
            if (!(r5 === r8)) { block = 1739; continue; }
            r13 = r7[43];
            block = 1836; continue;
          case 1739:
            r5 = r11[7];
            r20 = r5.jsxs;
            r5 = r11[3];
            r19 = r5.ScrollView;
            r5 = {contentContainerStyle: null, showsVerticalScrollIndicator: false, alwaysBounceVertical: true, refreshControl: null, children: null};
            r5.contentContainerStyle = r18;
            r5.refreshControl = r17;
            r21 = [];
            r21[0] = r16;
            r21[1] = r8;
            r5.children = r21;
            r5 = Reflect.apply(r20, r2, [r19, r5]);
            r0 = 39;
            r7[r0] = r18;
            r0 = 40;
            r7[r0] = r17;
            r0 = 41;
            r7[r0] = r16;
            r0 = 42;
            r7[r0] = r8;
            r0 = 43;
            r7[r0] = r5;
            r13 = r5;
          case 1836:
            r5 = r7[44];
            if (!(r5 === r15)) { block = 1874; continue; }
            r5 = r7[45];
            if (!(r5 === r14)) { block = 1874; continue; }
            r5 = r7[46];
            if (!(r5 === r13)) { block = 1874; continue; }
            r5 = r7[47];
            if (!(r5 === r12)) { block = 1874; continue; }
            r8 = r7[48];
            block = 1962; continue;
          case 1874:
            r5 = r11[7];
            r17 = r5.jsx;
            r5 = r11[4];
            r16 = r5.default;
            r5 = {title: null, onBack: null, right: null, children: null};
            r5.title = r12;
            r5.onBack = r14;
            r5.right = r15;
            r5.children = r13;
            r5 = Reflect.apply(r17, r2, [r16, r5]);
            r0 = 44;
            r7[r0] = r15;
            r0 = 45;
            r7[r0] = r14;
            r0 = 46;
            r7[r0] = r13;
            r0 = 47;
            r7[r0] = r12;
            r0 = 48;
            r7[r0] = r5;
            r8 = r5;
          case 1962:
            r5 = r7[49];
            if (!(r5 === r9)) { block = 1984; continue; }
            r5 = r7[50];
            if (!(r5 === r8)) { block = 1984; continue; }
            r5 = r7[51];
            block = 2052; continue;
          case 1984:
            r11 = r11[7];
            r11 = r11.jsx;
            r6 = r6[16];
            r6 = Reflect.apply(r10, r2, [r6]);
            r10 = r6.GestureDetector;
            r6 = {gesture: null, children: null};
            r6.gesture = r9;
            r6.children = r8;
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r0 = 49;
            r7[r0] = r9;
            r0 = 50;
            r7[r0] = r8;
            r0 = 51;
            r7[r0] = r6;
            r5 = r6;
          case 2052:
            return r5;
        }
      }
    }, env);
  }

  // F19122 · ThreadRow
  function make19122(env) {
    return H.capture(function ThreadRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r19 = H.scope(env);
            r2 = arg1;
            r23 = r3[0];
            r20 = r3[1];
            r4 = r20[8];
            r1 = void 0;
            r4 = Reflect.apply(r23, r1, [r4]);
            r4 = r4.c;
            r0 = 57;
            r4 = Reflect.apply(r4, r1, [r0]);
            r10 = r2.thread;
            r22 = r2.onPress;
            r2 = r20[11];
            r2 = Reflect.apply(r23, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r18 = r2.colors;
            r19[0] = r18;
            r2 = r20[10];
            r2 = Reflect.apply(r23, r1, [r2]);
            r2 = r2.useT;
            r17 = Reflect.apply(r2, r1, []);
            r5 = r4[0];
            r2 = r18.border;
            if (!(r5 === r2)) { block = 235; continue; }
            r5 = r4[1];
            r2 = r18.danger;
            if (!(r5 === r2)) { block = 235; continue; }
            r5 = r4[2];
            r2 = r18.surface;
            if (!(r5 === r2)) { block = 235; continue; }
            r5 = r4[3];
            r2 = r18.text;
            if (!(r5 === r2)) { block = 235; continue; }
            r5 = r4[4];
            r2 = r18.textMuted;
            if (!(r5 === r2)) { block = 235; continue; }
            r2 = r4[5];
            if (!(r2 === r22)) { block = 235; continue; }
            r2 = r4[6];
            if (!(r2 === r17)) { block = 235; continue; }
            r2 = r4[7];
            if (!(r2 === r10)) { block = 235; continue; }
            r16 = r4[8];
            r11 = r4[9];
            r15 = r4[10];
            r14 = r4[11];
            r13 = r4[12];
            r9 = r4[13];
            r8 = r4[14];
            r7 = r4[15];
            r6 = r4[16];
            r5 = r4[17];
            block = 1539; continue;
          case 235:
            r2 = r20[13];
            r2 = Reflect.apply(r23, r1, [r2]);
            r12 = r2.feedbackThreadUnreadCount;
            r2 = r20[14];
            r2 = Reflect.apply(r23, r1, [r2]);
            r2 = r2.feedbackSnapshot;
            r2 = Reflect.apply(r2, r1, []);
            r29 = Reflect.apply(r12, r1, [r2, r10]);
            r2 = r4[18];
            if (!(r2 === r17)) { block = 297; continue; }
            r2 = r4[19];
            if (!(r2 === r10)) { block = 297; continue; }
            r24 = r4[20];
            block = 353; continue;
          case 297:
            r2 = r20[13];
            r2 = Reflect.apply(r23, r1, [r2]);
            r2 = r2.feedbackThreadExcerpt;
            r2 = Reflect.apply(r2, r1, [r10]);
            if (r2) { block = 329; continue; }
            r12 = "feedback.title";
            r2 = Reflect.apply(r17, r1, [r12]);
          case 329:
            r0 = 18;
            r4[r0] = r17;
            r0 = 19;
            r4[r0] = r10;
            r0 = 20;
            r4[r0] = r2;
            r24 = r2;
          case 353:
            r2 = r3[3];
            r12 = r2.Pressable;
            r25 = r4[21];
            r21 = r18.border;
            if (!(r25 === r21)) { block = 394; continue; }
            r25 = r4[22];
            r21 = r18.surface;
            if (!(r25 === r21)) { block = 394; continue; }
            r25 = r4[23];
            block = 433; continue;
          case 394:
            r19 = make30168(r19);
            r21 = r18.border;
            r0 = 21;
            r4[r0] = r21;
            r21 = r18.surface;
            r0 = 22;
            r4[r0] = r21;
            r0 = 23;
            r4[r0] = r19;
            r25 = r19;
          case 433:
            r21 = r4[24];
            r19 = r18.text;
            if (!(r21 === r19)) { block = 452; continue; }
            r21 = r4[25];
            block = 511; continue;
          case 452:
            r19 = r3[9];
            r26 = r19.excerpt;
            r19 = [];
            r19[0] = r26;
            r26 = {color: null};
            r27 = r18.text;
            r26.color = r27;
            r19[1] = r26;
            r26 = r18.text;
            r0 = 24;
            r4[r0] = r26;
            r0 = 25;
            r4[r0] = r19;
            r21 = r19;
          case 511:
            r19 = r4[26];
            if (!(r19 === r24)) { block = 533; continue; }
            r19 = r4[27];
            if (!(r19 === r21)) { block = 533; continue; }
            r28 = r4[28];
            block = 599; continue;
          case 533:
            r19 = r3[7];
            r27 = r19.jsx;
            r19 = r3[5];
            r26 = r19.default;
            r19 = {style: null, numberOfLines: 2, children: null};
            r19.style = r21;
            r19.children = r24;
            r19 = Reflect.apply(r27, r1, [r26, r19]);
            r0 = 26;
            r4[r0] = r24;
            r0 = 27;
            r4[r0] = r21;
            r0 = 28;
            r4[r0] = r19;
            r28 = r19;
          case 599:
            r27 = null;
            if (!r29) { block = 672; continue; }
            r19 = r3[7];
            r30 = r19.jsx;
            r26 = r2.View;
            r19 = {style: null};
            r31 = r3[9];
            r32 = r31.unreadDot;
            r31 = [];
            r31[0] = r32;
            r32 = {backgroundColor: null};
            r33 = r18.danger;
            r32.backgroundColor = r33;
            r31[1] = r32;
            r19.style = r31;
            r27 = Reflect.apply(r30, r1, [r26, r19]);
          case 672:
            r19 = r4[29];
            if (!(r19 === r28)) { block = 694; continue; }
            r19 = r4[30];
            if (!(r19 === r27)) { block = 694; continue; }
            r26 = r4[31];
            block = 774; continue;
          case 694:
            r19 = r3[7];
            r31 = r19.jsxs;
            r30 = r2.View;
            r19 = {style: null, children: null};
            r32 = r3[9];
            r32 = r32.rowHead;
            r19.style = r32;
            r32 = [];
            r32[0] = r28;
            r32[1] = r27;
            r19.children = r32;
            r19 = Reflect.apply(r31, r1, [r30, r19]);
            r0 = 29;
            r4[r0] = r28;
            r0 = 30;
            r4[r0] = r27;
            r0 = 31;
            r4[r0] = r19;
            r26 = r19;
          case 774:
            r2 = r2.View;
            r30 = r3[9];
            r19 = r30.rowFoot;
            r28 = r4[32];
            r27 = r18.textMuted;
            if (!(r28 === r27)) { block = 808; continue; }
            r28 = r4[33];
            block = 863; continue;
          case 808:
            r31 = r30.meta;
            r27 = [];
            r27[0] = r31;
            r31 = {color: null};
            r32 = r18.textMuted;
            r31.color = r32;
            r27[1] = r31;
            r31 = r18.textMuted;
            r0 = 32;
            r4[r0] = r31;
            r0 = 33;
            r4[r0] = r27;
            r28 = r27;
          case 863:
            r27 = r4[34];
            if (!(r27 === r10)) { block = 880; continue; }
            r27 = r4[35];
            block = 1173; continue;
          case 880:
            r20 = r20[13];
            r20 = Reflect.apply(r23, r1, [r20]);
            r20 = r20.feedbackThreadLastAt;
            r33 = Reflect.apply(r20, r1, [r10]);
            r38 = "";
            r20 = r38;
            if (!r33) { block = 1156; continue; }
            r23 = globalThis;
            r31 = H.globalValue("Date");
            r32 = void 0;
            r46 = r32;
            r45 = r33;
            r31 = Reflect.construct(r31, [r45]);
            r32 = H.isObject(r31) ? r31 : r32;
            r34 = H.globalValue("Number");
            r33 = r34.isNaN;
            r31 = r32.getTime;
            r31 = Reflect.apply(r31, r32, []);
            r31 = Reflect.apply(r33, r34, [r31]);
            r20 = r38;
            if (r31) { block = 1156; continue; }
            r31 = r32.getMonth;
            r31 = Reflect.apply(r31, r32, []);
            r0 = 1;
            r33 = r31 + r0;
            r31 = H.globalValue("String");
            r34 = Reflect.apply(r31, r1, [r33]);
            r31 = r34.padStart;
            r33 = "0";
            r0 = 2;
            r37 = Reflect.apply(r31, r34, [r0, r33]);
            r31 = r32.getDate;
            r34 = Reflect.apply(r31, r32, []);
            r31 = H.globalValue("String");
            r34 = Reflect.apply(r31, r1, [r34]);
            r31 = r34.padStart;
            r43 = Reflect.apply(r31, r34, [r0, r33]);
            r31 = r32.getHours;
            r34 = Reflect.apply(r31, r32, []);
            r31 = H.globalValue("String");
            r34 = Reflect.apply(r31, r1, [r34]);
            r31 = r34.padStart;
            r41 = Reflect.apply(r31, r34, [r0, r33]);
            r31 = r32.getMinutes;
            r32 = Reflect.apply(r31, r32, []);
            r31 = H.globalValue("String");
            r32 = Reflect.apply(r31, r1, [r32]);
            r31 = r32.padStart;
            r39 = Reflect.apply(r31, r32, [r0, r33]);
            r23 = H.globalValue("HermesInternal");
            r33 = r23.concat;
            r40 = ":";
            r42 = " ";
            r44 = "-";
            r46 = r38;
            r45 = r37;
            r20 = Reflect.apply(r33, r46, [r45, r44, r43, r42, r41, r40, r39]);
          case 1156:
            r0 = 34;
            r4[r0] = r10;
            r0 = 35;
            r4[r0] = r20;
            r27 = r20;
          case 1173:
            r20 = r4[36];
            if (!(r20 === r28)) { block = 1195; continue; }
            r20 = r4[37];
            if (!(r20 === r27)) { block = 1195; continue; }
            r20 = r4[38];
            block = 1257; continue;
          case 1195:
            r23 = r3[7];
            r32 = r23.jsx;
            r23 = r3[5];
            r31 = r23.default;
            r23 = {style: null, children: null};
            r23.style = r28;
            r23.children = r27;
            r23 = Reflect.apply(r32, r1, [r31, r23]);
            r0 = 36;
            r4[r0] = r28;
            r0 = 37;
            r4[r0] = r27;
            r0 = 38;
            r4[r0] = r23;
            r20 = r23;
          case 1257:
            r21 = null;
            if (!r29) { block = 1354; continue; }
            r23 = r3[7];
            r28 = r23.jsx;
            r23 = r3[5];
            r27 = r23.default;
            r23 = {style: null, children: null};
            r31 = r30.meta;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r18.danger;
            r31.color = r32;
            r30[1] = r31;
            r23.style = r30;
            r30 = {count: null};
            r30.count = r29;
            r29 = "feedback.newReplies";
            r29 = Reflect.apply(r17, r1, [r29, r30]);
            r23.children = r29;
            r21 = Reflect.apply(r28, r1, [r27, r23]);
          case 1354:
            r23 = r18.border;
            r0 = 0;
            r4[r0] = r23;
            r23 = r18.danger;
            r0 = 1;
            r4[r0] = r23;
            r23 = r18.surface;
            r0 = 2;
            r4[r0] = r23;
            r23 = r18.text;
            r0 = 3;
            r4[r0] = r23;
            r23 = r18.textMuted;
            r0 = 4;
            r4[r0] = r23;
            r0 = 5;
            r4[r0] = r22;
            r0 = 6;
            r4[r0] = r17;
            r0 = 7;
            r4[r0] = r10;
            r0 = 8;
            r4[r0] = r2;
            r0 = 9;
            r4[r0] = r12;
            r0 = 10;
            r4[r0] = r19;
            r0 = 11;
            r4[r0] = r20;
            r0 = 12;
            r4[r0] = r21;
            r0 = 13;
            r4[r0] = r22;
            r0 = 14;
            r23 = "button";
            r4[r0] = r23;
            r0 = 15;
            r4[r0] = r24;
            r0 = 16;
            r4[r0] = r25;
            r0 = 17;
            r4[r0] = r26;
            r13 = r21;
            r5 = r26;
            r6 = r25;
            r7 = r24;
            r8 = r23;
            r9 = r22;
            r14 = r20;
            r15 = r19;
            r11 = r12;
            r16 = r2;
          case 1539:
            r12 = r4[39];
            r2 = r18.textMuted;
            if (!(r12 === r2)) { block = 1582; continue; }
            r2 = r4[40];
            if (!(r2 === r17)) { block = 1582; continue; }
            r12 = r4[41];
            r2 = r10.status;
            if (!(r12 === r2)) { block = 1582; continue; }
            r12 = r4[42];
            block = 1722; continue;
          case 1582:
            r20 = r10.status;
            r19 = "closed";
            r2 = null;
            if (!(r20 === r19)) { block = 1681; continue; }
            r19 = r3[7];
            r21 = r19.jsx;
            r19 = r3[5];
            r20 = r19.default;
            r19 = {style: null, children: null};
            r22 = r3[9];
            r23 = r22.meta;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r18.textMuted;
            r23.color = r24;
            r22[1] = r23;
            r19.style = r22;
            r22 = "feedback.closed";
            r22 = Reflect.apply(r17, r1, [r22]);
            r19.children = r22;
            r2 = Reflect.apply(r21, r1, [r20, r19]);
          case 1681:
            r18 = r18.textMuted;
            r0 = 39;
            r4[r0] = r18;
            r0 = 40;
            r4[r0] = r17;
            r10 = r10.status;
            r0 = 41;
            r4[r0] = r10;
            r0 = 42;
            r4[r0] = r2;
            r12 = r2;
          case 1722:
            r2 = r4[43];
            if (!(r2 === r16)) { block = 1768; continue; }
            r2 = r4[44];
            if (!(r2 === r15)) { block = 1768; continue; }
            r2 = r4[45];
            if (!(r2 === r14)) { block = 1768; continue; }
            r2 = r4[46];
            if (!(r2 === r13)) { block = 1768; continue; }
            r2 = r4[47];
            if (!(r2 === r12)) { block = 1768; continue; }
            r10 = r4[48];
            block = 1858; continue;
          case 1768:
            r2 = r3[7];
            r17 = r2.jsxs;
            r2 = {style: null, children: null};
            r2.style = r15;
            r18 = [];
            r18[0] = r14;
            r18[1] = r13;
            r18[2] = r12;
            r2.children = r18;
            r2 = Reflect.apply(r17, r1, [r16, r2]);
            r0 = 43;
            r4[r0] = r16;
            r0 = 44;
            r4[r0] = r15;
            r0 = 45;
            r4[r0] = r14;
            r0 = 46;
            r4[r0] = r13;
            r0 = 47;
            r4[r0] = r12;
            r0 = 48;
            r4[r0] = r2;
            r10 = r2;
          case 1858:
            r2 = r4[49];
            if (!(r2 === r11)) { block = 1920; continue; }
            r2 = r4[50];
            if (!(r2 === r10)) { block = 1920; continue; }
            r2 = r4[51];
            if (!(r2 === r9)) { block = 1920; continue; }
            r2 = r4[52];
            if (!(r2 === r8)) { block = 1920; continue; }
            r2 = r4[53];
            if (!(r2 === r7)) { block = 1920; continue; }
            r2 = r4[54];
            if (!(r2 === r6)) { block = 1920; continue; }
            r2 = r4[55];
            if (!(r2 === r5)) { block = 1920; continue; }
            r2 = r4[56];
            block = 2036; continue;
          case 1920:
            r3 = r3[7];
            r12 = r3.jsxs;
            r3 = {onPress: null, accessibilityRole: null, accessibilityLabel: null, style: null, children: null};
            r3.onPress = r9;
            r3.accessibilityRole = r8;
            r3.accessibilityLabel = r7;
            r3.style = r6;
            r13 = [];
            r13[0] = r5;
            r13[1] = r10;
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 49;
            r4[r0] = r11;
            r0 = 50;
            r4[r0] = r10;
            r0 = 51;
            r4[r0] = r9;
            r0 = 52;
            r4[r0] = r8;
            r0 = 53;
            r4[r0] = r7;
            r0 = 54;
            r4[r0] = r6;
            r0 = 55;
            r4[r0] = r5;
            r0 = 56;
            r4[r0] = r3;
            r2 = r3;
          case 2036:
            return r2;
        }
      }
    }, env);
  }

  // F30164 · t2
  function make30164(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r0 = void 0;
      r3 = false;
      if (!(r2 === r0)) {
        r3 = r2;
      }
      r2 = env;
      r4 = r2[2];
      if (!(r4)) {
        if (!(r3)) {
          r3 = r2[3];
          r1 = true;
          r3 = Reflect.apply(r3, r0, [r1]);
        }
        r4 = r2[4];
        r3 = "";
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[14];
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.refreshFeedbackThreads;
        r5 = Reflect.apply(r3, r0, []);
        r4 = r5.then;
        r3 = make35722(r2);
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = r5.catch;
        r3 = make35723(r2);
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.finally;
        r2 = make35724(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F30165 · t3
  function make30165(env) {
    return H.capture(function t3() {
      const value = env[5];
      value(true);
      return void 0;
    }, env);
  }

  // F30166 · t11
  function make30166(env) {
    return H.capture(function t11() {
      const value = env[5];
      return value();
    }, env);
  }

  // F30167
  function make30167(env) {
    return H.capture(function fn30167(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[8];
      const value3 = {thread: null, onPress: null};
      value3.thread = arg1;
      value3.onPress = make35725(scope);
      const get_thread_key = arg1.thread_key;
      return get_jsx(value2, value3, get_thread_key);
    }, env);
  }

  // F30168 · t7
  function make30168(env) {
    return H.capture(function t7(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r2 = r0.pressed;
      r0 = env.p;
      r0 = r0[9];
      r1 = r0.row;
      r0 = [];
      r0[0] = r1;
      r1 = env;
      r1 = r1[0];
      if (!(r2)) {
        r2 = r1.surface;
      } else {
        r2 = r1.border;
      }
      r1 = {backgroundColor: null};
      r1.backgroundColor = r2;
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F35722
  function make35722(env) {
    return H.capture(function fn35722(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (!(r1)) {
        r1 = env;
        r2 = r1[4];
        r3 = r1[1];
        r1 = "err.feedback.failed";
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35723
  function make35723(env) {
    return H.capture(function fn35723() {
      const value = env[4];
      const value2 = env[1];
      const value3 = value2("err.feedback.failed");
      return value(value3);
    }, env);
  }

  // F35724
  function make35724(env) {
    return H.capture(function fn35724() {
      const value = env[3];
      return value(false);
    }, env);
  }

  // F35725 · onPress
  function make35725(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const get_thread_key = value2.thread_key;
      return value(get_thread_key);
    }, env);
  }

  return make2996(void 0);
};
