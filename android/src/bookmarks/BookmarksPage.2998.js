// Metro 2998 · BookmarksPage
module.exports = function(H) {
  // F2999
  function make2999(env) {
    return H.capture(function module2998(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_BookmarksPage = make19131(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BookmarksPage = fn_BookmarksPage;
      exports.default = void 0;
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
      const value21 = dependencies[9];
      const imported14 = metroRequire(value21);
      scope[9] = imported14;
      const value22 = ["all", "text", "message", "image", "file"];
      scope[10] = value22;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value23 = {searchArea: null, searchInput: null, filters: null, controls: null, flex: null, hint: null, scroll: null, list: null, row: null, session: null, excerpt: null, time: null, empty: null, emptyText: null, exportNote: null, bar: null, barLabel: null, dialogActions: null, dialogText: null};
      const value24 = {paddingHorizontal: 12, paddingTop: 12, gap: 8};
      value23.searchArea = value24;
      const value25 = {fontSize: 14, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12, borderCurve: "continuous"};
      value23.searchInput = value25;
      const value26 = {alignItems: "center", gap: 6};
      value23.filters = value26;
      const value27 = {flexDirection: "row", alignItems: "center", gap: 6};
      value23.controls = value27;
      const value28 = {flex: 1, minWidth: 0};
      value23.flex = value28;
      const value29 = {fontSize: 12, lineHeight: 18};
      value23.hint = value29;
      const value30 = {flex: 1};
      value23.scroll = value30;
      const value31 = {padding: 12, gap: 8, flexGrow: 1};
      value23.list = value31;
      const value32 = {borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 8, gap: 4};
      value23.row = value32;
      const value33 = {fontSize: 12, lineHeight: 17};
      value23.session = value33;
      const value34 = {fontSize: 14, lineHeight: 20};
      value23.excerpt = value34;
      const value35 = {fontSize: 11};
      value23.time = value35;
      const value36 = {flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 24};
      value23.empty = value36;
      const value37 = {fontSize: 13, lineHeight: 20, textAlign: "center"};
      value23.emptyText = value37;
      const value38 = {marginHorizontal: 12};
      value23.exportNote = value38;
      const value39 = {flexDirection: "row", alignItems: "center", height: 44, marginTop: 8, marginBottom: 4, marginHorizontal: 4, paddingLeft: 12, paddingRight: 4, borderRadius: 14, borderCurve: "continuous", borderWidth: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value39.borderWidth = get_hairlineWidth;
      value23.bar = value39;
      const value40 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 18, marginRight: 8};
      value23.barLabel = value40;
      const value41 = {flexDirection: "row", justifyContent: "flex-end", gap: 8, paddingHorizontal: 12, paddingVertical: 8};
      value23.dialogActions = value41;
      const value42 = {fontSize: 14, lineHeight: 20, paddingHorizontal: 12, paddingVertical: 8};
      value23.dialogText = value42;
      const value43 = Reflect.apply(get_create, get_StyleSheet, [value23]);
      scope[11] = value43;
      exports.default = fn_BookmarksPage;
      return void 0;
    }, env);
  }

  // F19131 · BookmarksPage
  function make19131(env) {
    return H.capture(function BookmarksPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, step;
      r13 = env;
      r29 = H.scope(env);
      r6 = arg1;
      r6 = r6.onBack;
      r29[0] = r6;
      r1 = void 0;
      r29[1] = r1;
      r29[2] = r1;
      r29[3] = r1;
      r29[4] = r1;
      r29[5] = r1;
      r29[6] = r1;
      r29[7] = r1;
      r29[8] = r1;
      r29[9] = r1;
      r29[10] = r1;
      r29[11] = r1;
      r29[12] = r1;
      r29[13] = r1;
      r29[14] = r1;
      r29[15] = r1;
      r29[16] = r1;
      r29[17] = r1;
      r29[18] = r1;
      r29[19] = r1;
      r29[20] = r1;
      r29[21] = r1;
      r29[22] = r1;
      r29[23] = r1;
      r29[24] = r1;
      r29[25] = r1;
      r29[26] = r1;
      r29[27] = r1;
      r29[28] = r1;
      r29[29] = r1;
      r29[30] = r1;
      r29[31] = r1;
      r29[32] = r1;
      r29[33] = r1;
      r29[34] = r1;
      r15 = r13[0];
      r6 = r13[1];
      r7 = r6[10];
      r7 = Reflect.apply(r15, r1, [r7]);
      r7 = r7.useT;
      r20 = Reflect.apply(r7, r1, []);
      r29[1] = r20;
      r7 = r6[11];
      r7 = Reflect.apply(r15, r1, [r7]);
      r7 = r7.useTheme;
      r7 = Reflect.apply(r7, r1, []);
      r24 = r7.colors;
      r29[2] = r24;
      r7 = r6[12];
      r7 = Reflect.apply(r15, r1, [r7]);
      r7 = r7.useBookmarks;
      r26 = Reflect.apply(r7, r1, []);
      r29[3] = r26;
      r8 = r13[3];
      r10 = r8.useSyncExternalStore;
      r7 = r6[13];
      r7 = Reflect.apply(r15, r1, [r7]);
      r9 = r7.subscribeBookmarks;
      r7 = r6[13];
      r7 = Reflect.apply(r15, r1, [r7]);
      r7 = r7.bookmarksLoadState;
      r31 = Reflect.apply(r10, r1, [r9, r7]);
      r29[4] = r31;
      r9 = r8.useState;
      r7 = "";
      r10 = Reflect.apply(r9, r1, [r7]);
      r9 = r10;
      r7 = H.begin(r9);
      r10 = r9;
      step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
      r11 = r7;
      r3 = r11 === r1;
      r48 = void 0;
      if (!(r3)) {
        r48 = r10;
      }
      r29[5] = r48;
      r47 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r4 = r10 === r1;
        r47 = void 0;
        r3 = r4;
        if (!(r4)) {
          r47 = r9;
          r3 = r4;
        }
      }
      if (!(r3)) {
        H.close(r7, false);
      }
      r9 = r8.useState;
      r7 = "all";
      r7 = Reflect.apply(r9, r1, [r7]);
      r11 = r7;
      r9 = H.begin(r11);
      r7 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r7 = r9;
      r3 = r7 === r1;
      r7 = void 0;
      if (!(r3)) {
        r7 = r10;
      }
      r29[6] = r7;
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r4 = r12 === r1;
        r10 = void 0;
        r3 = r4;
        if (!(r4)) {
          r10 = r11;
          r3 = r4;
        }
      }
      r29[7] = r10;
      if (!(r3)) {
        H.close(r9, false);
      }
      r11 = r8.useMemo;
      r10 = [];
      r10[0] = r26;
      r10[1] = r48;
      r10[2] = r7;
      r9 = make30204(r29);
      r36 = Reflect.apply(r11, r1, [r9, r10]);
      r29[8] = r36;
      r9 = r8.useState;
      r4 = null;
      r9 = Reflect.apply(r9, r1, [r4]);
      r12 = r9;
      r10 = H.begin(r12);
      r9 = r12;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r3 = r9 === r1;
      r9 = void 0;
      if (!(r3)) {
        r9 = r11;
      }
      r29[9] = r9;
      r11 = void 0;
      if (!(r3)) {
        step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
        r14 = r10;
        r2 = r14 === r1;
        r11 = void 0;
        r3 = r2;
        if (!(r2)) {
          r11 = r12;
          r3 = r2;
        }
      }
      r29[10] = r11;
      if (!(r3)) {
        H.close(r10, false);
      }
      r30 = void 0;
      if (r9) {
        r10 = r26.find;
        r9 = make30205(r29);
        r30 = Reflect.apply(r10, r26, [r9]);
      }
      r9 = r8.useState;
      r3 = false;
      r10 = Reflect.apply(r9, r1, [r3]);
      r11 = r10;
      r9 = H.begin(r11);
      r10 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r12 = r9;
      r2 = r12 === r1;
      r37 = void 0;
      if (!(r2)) {
        r37 = r10;
      }
      r29[11] = r37;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r5 = r12 === r1;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r11;
          r2 = r5;
        }
      }
      r29[12] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r10 = r8.useState;
      r9 = [];
      r10 = Reflect.apply(r10, r1, [r9]);
      r11 = r10;
      r9 = H.begin(r11);
      r10 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r12 = r9;
      r2 = r12 === r1;
      r38 = void 0;
      if (!(r2)) {
        r38 = r10;
      }
      r29[13] = r38;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r5 = r12 === r1;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r11;
          r2 = r5;
        }
      }
      r29[14] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r11 = r8.useMemo;
      r10 = [];
      r10[0] = r26;
      r10[1] = r38;
      r9 = make30206(r29);
      r40 = Reflect.apply(r11, r1, [r9, r10]);
      r29[15] = r40;
      r9 = r8.useState;
      r10 = Reflect.apply(r9, r1, [r4]);
      r11 = r10;
      r9 = H.begin(r11);
      r10 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r12 = r9;
      r2 = r12 === r1;
      r32 = void 0;
      if (!(r2)) {
        r32 = r10;
      }
      r29[16] = r32;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r5 = r12 === r1;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r11;
          r2 = r5;
        }
      }
      r29[17] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = r8.useState;
      r10 = Reflect.apply(r9, r1, [r4]);
      r11 = r10;
      r9 = H.begin(r11);
      r10 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r12 = r9;
      r2 = r12 === r1;
      r44 = void 0;
      if (!(r2)) {
        r44 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r5 = r12 === r1;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r11;
          r2 = r5;
        }
      }
      r29[18] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = r8.useRef;
      r9 = Reflect.apply(r9, r1, [r4]);
      r29[19] = r9;
      r9 = r8.useState;
      r10 = Reflect.apply(r9, r1, [r4]);
      r11 = r10;
      r9 = H.begin(r11);
      r10 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r12 = r9;
      r2 = r12 === r1;
      r18 = void 0;
      if (!(r2)) {
        r18 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r5 = r12 === r1;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r11;
          r2 = r5;
        }
      }
      r29[20] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = r8.useState;
      r10 = Reflect.apply(r9, r1, [r4]);
      r11 = r10;
      r9 = H.begin(r11);
      r10 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r12 = r9;
      r2 = r12 === r1;
      r19 = void 0;
      if (!(r2)) {
        r19 = r10;
      }
      r29[21] = r19;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r5 = r12 === r1;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r11;
          r2 = r5;
        }
      }
      r29[22] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = r8.useState;
      r10 = Reflect.apply(r9, r1, [r3]);
      r11 = r10;
      r9 = H.begin(r11);
      r10 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r12 = r9;
      r2 = r12 === r1;
      r21 = void 0;
      if (!(r2)) {
        r21 = r10;
      }
      r29[23] = r21;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r5 = r12 === r1;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r11;
          r2 = r5;
        }
      }
      r29[24] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = r8.useRef;
      r9 = Reflect.apply(r9, r1, [r3]);
      r29[25] = r9;
      r9 = r8.useRef;
      r3 = true;
      r9 = Reflect.apply(r9, r1, [r3]);
      r29[26] = r9;
      r11 = r8.useEffect;
      r10 = [];
      r9 = make30207(r29);
      r9 = Reflect.apply(r11, r1, [r9, r10]);
      r10 = r8.useEffect;
      r9 = [];
      r9[0] = r48;
      r9[1] = r7;
      r7 = make30208(r29);
      r7 = Reflect.apply(r10, r1, [r7, r9]);
      r7 = r6[15];
      r7 = Reflect.apply(r15, r1, [r7]);
      r7 = r7.useRetryFeedback;
      r7 = Reflect.apply(r7, r1, []);
      r35 = r7.pending;
      r9 = r7.begin;
      r29[27] = r9;
      r7 = r7.finish;
      r29[28] = r7;
      r9 = r8.useEffect;
      r8 = [];
      r8[0] = r31;
      r8[1] = r7;
      r7 = make30209(r29);
      r7 = Reflect.apply(r9, r1, [r7, r8]);
      r7 = r6[16];
      r7 = Reflect.apply(r15, r1, [r7]);
      r7 = r7.canSaveBookmarksToPhone;
      r14 = Reflect.apply(r7, r1, []);
      r7 = r6[17];
      r7 = Reflect.apply(r15, r1, [r7]);
      r7 = r7.canShareFileToOtherApp;
      r22 = Reflect.apply(r7, r1, []);
      r42 = r26;
      if (r37) {
        r42 = r40;
      }
      r29[29] = r42;
      r7 = H.scope(r29);
      r7[0] = r1;
      r8 = r13[2];
      r10 = r8.default;
      r9 = make35750(r7);
      r9 = Reflect.apply(r10, r1, [r9]);
      r7[0] = r9;
      r7 = make35751(r7);
      r29[30] = r7;
      r7 = H.scope(r29);
      r7[0] = r1;
      r10 = r8.default;
      r9 = make35752(r7);
      r9 = Reflect.apply(r10, r1, [r9]);
      r7[0] = r9;
      r7 = make35753(r7);
      r29[31] = r7;
      r7 = H.scope(r29);
      r7[0] = r1;
      r9 = r8.default;
      r8 = make35754(r7);
      r8 = Reflect.apply(r9, r1, [r8]);
      r7[0] = r8;
      r17 = make35755(r7);
      r29[32] = r17;
      r7 = make30210(r29);
      r29[33] = r7;
      r7 = make30211(r29);
      r29[34] = r7;
      r27 = make30212(r29);
      r7 = r6[21];
      r7 = Reflect.apply(r15, r1, [r7]);
      r8 = r7.useHardwareBack;
      r7 = void 0;
      if (!(r30)) {
        r7 = r27;
      }
      r7 = Reflect.apply(r8, r1, [r7]);
      r7 = r6[22];
      r7 = Reflect.apply(r15, r1, [r7]);
      r9 = r7.useEdgeBackGesture;
      r8 = void 0;
      if (!(r30)) {
        r8 = r27;
      }
      r7 = r6[22];
      r7 = Reflect.apply(r15, r1, [r7]);
      r7 = r7.EDGE_BACK_SLIDE;
      r12 = Reflect.apply(r9, r1, [r8, r7]);
      r16 = r13[9];
      r8 = r16.jsxs;
      r7 = r16.Fragment;
      r11 = r16.jsx;
      r9 = r6[23];
      r9 = Reflect.apply(r15, r1, [r9]);
      r10 = r9.GestureDetector;
      r9 = {gesture: null, children: null};
      r9.gesture = r12;
      r25 = r16.jsxs;
      r12 = r13[5];
      r23 = r12.default;
      r12 = {title: null, onBack: null, right: null, children: null};
      r28 = "bookmarks.title";
      r28 = Reflect.apply(r20, r1, [r28]);
      r12.title = r28;
      r12.onBack = r27;
      r28 = r26.length;
      r27 = void 0;
      if (r28) {
        r34 = r16.jsx;
        r28 = r13[8];
        r33 = r28.default;
        r39 = "bookmarks.select";
        if (r37) {
          r39 = "bookmarks.cancelSelect";
        }
        r28 = {title: null, compact: true, variant: "text", disabled: null, onPress: null};
        r39 = Reflect.apply(r20, r1, [r39]);
        r28.title = r39;
        r3 = r32 !== r4;
        r28.disabled = r3;
        r39 = make30213(r29);
        r28.onPress = r39;
        r27 = Reflect.apply(r34, r1, [r33, r28]);
      }
      r12.right = r27;
      r27 = "ready";
      r3 = r31 === r27;
      r28 = null;
      if (r3) {
        r34 = r16.jsxs;
        r43 = r13[4];
        r33 = r43.View;
        r27 = {style: null, children: null};
        r52 = r13[11];
        r39 = r52.searchArea;
        r27.style = r39;
        r39 = r26.length;
        r41 = null;
        if (r39) {
          r46 = r16.jsx;
          r39 = r13[7];
          r45 = r39.default;
          r39 = {value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, accessibilityLabel: null, autoCapitalize: "none", autoCorrect: false, clearButtonMode: "while-editing", returnKeyType: "search", editable: null, style: null};
          r39.value = r48;
          r39.onChangeText = r47;
          r47 = "bookmarks.search";
          r47 = Reflect.apply(r20, r1, [r47]);
          r39.placeholder = r47;
          r47 = r24.placeholder;
          r39.placeholderTextColor = r47;
          r47 = "bookmarks.searchA11y";
          r47 = Reflect.apply(r20, r1, [r47]);
          r39.accessibilityLabel = r47;
          r2 = r32 === r4;
          r39.editable = r2;
          r48 = r52.searchInput;
          r47 = [];
          r47[0] = r48;
          r48 = {color: null, backgroundColor: null};
          r49 = r24.text;
          r48.color = r49;
          r49 = r24.surface;
          r48.backgroundColor = r49;
          r47[1] = r48;
          r39.style = r47;
          r41 = Reflect.apply(r46, r1, [r45, r39]);
        }
        r39 = [];
        r39[0] = r41;
        r45 = r26.length;
        r41 = null;
        if (r45) {
          r47 = r16.jsx;
          r46 = r43.ScrollView;
          r45 = {horizontal: true, showsHorizontalScrollIndicator: false, contentContainerStyle: null, keyboardShouldPersistTaps: "handled", children: null};
          r48 = r52.filters;
          r45.contentContainerStyle = r48;
          r50 = r13[10];
          r49 = r50.map;
          r48 = make30214(r29);
          r48 = Reflect.apply(r49, r50, [r48]);
          r45.children = r48;
          r41 = Reflect.apply(r47, r1, [r46, r45]);
        }
        r39[1] = r41;
        r46 = r16.jsxs;
        r45 = r43.View;
        r41 = {style: null, children: null};
        r47 = r52.controls;
        r41.style = r47;
        r50 = r16.jsxs;
        r47 = r13[6];
        r49 = r47.default;
        r48 = {style: null, children: null};
        r53 = r52.hint;
        r51 = [];
        r51[0] = r53;
        r53 = r52.flex;
        r51[1] = r53;
        r53 = {color: null};
        r54 = r24.textMuted;
        r53.color = r54;
        r51[2] = r53;
        r48.style = r51;
        r51 = "bookmarks.usage";
        r53 = Reflect.apply(r20, r1, [r51]);
        r51 = [];
        r51[0] = r53;
        r53 = " · ";
        r51[1] = r53;
        r53 = r6[24];
        r53 = Reflect.apply(r15, r1, [r53]);
        r54 = r53.formatBytesMB;
        r53 = r6[25];
        r53 = Reflect.apply(r15, r1, [r53]);
        r53 = r53.bookmarkUsageBytes;
        r53 = Reflect.apply(r53, r1, [r26]);
        r53 = Reflect.apply(r54, r1, [r53]);
        r51[2] = r53;
        r48.children = r51;
        r48 = Reflect.apply(r50, r1, [r49, r48]);
        r49 = [];
        r49[0] = r48;
        r53 = r16.jsx;
        r48 = r13[8];
        r51 = r48.default;
        r50 = {compact: true, variant: "text", title: null, disabled: null, onPress: null};
        r54 = "bookmarks.backup";
        r54 = Reflect.apply(r20, r1, [r54]);
        r50.title = r54;
        r2 = r32 !== r4;
        r50.disabled = r2;
        r54 = make30215(r29);
        r50.onPress = r54;
        r50 = Reflect.apply(r53, r1, [r51, r50]);
        r49[1] = r50;
        r41.children = r49;
        r41 = Reflect.apply(r46, r1, [r45, r41]);
        r39[2] = r41;
        r41 = null;
        if (r37) {
          r46 = r16.jsxs;
          r45 = r43.View;
          r43 = {style: null, children: null};
          r49 = r52.controls;
          r43.style = r49;
          r50 = r16.jsx;
          r49 = r47.default;
          r47 = {style: null, children: null};
          r53 = r52.hint;
          r51 = [];
          r51[0] = r53;
          r52 = r52.flex;
          r51[1] = r52;
          r52 = {color: null};
          r53 = r24.textSecondary;
          r52.color = r53;
          r51[2] = r52;
          r47.style = r51;
          r52 = {count: null};
          r51 = r40.length;
          r52.count = r51;
          r51 = "bookmarks.selected";
          r51 = Reflect.apply(r20, r1, [r51, r52]);
          r47.children = r51;
          r49 = Reflect.apply(r50, r1, [r49, r47]);
          r47 = [];
          r47[0] = r49;
          r50 = r16.jsx;
          r49 = r48.default;
          r48 = {compact: true, variant: "text", title: null, disabled: null, onPress: null};
          r51 = "bookmarks.selectAll";
          r51 = Reflect.apply(r20, r1, [r51]);
          r48.title = r51;
          if (!(r2)) {
            r51 = r36.length;
            r2 = !r51;
          }
          r48.disabled = r2;
          r51 = make30216(r29);
          r48.onPress = r51;
          r48 = Reflect.apply(r50, r1, [r49, r48]);
          r47[1] = r48;
          r43.children = r47;
          r41 = Reflect.apply(r46, r1, [r45, r43]);
        }
        r39[3] = r41;
        r27.children = r39;
        r28 = Reflect.apply(r34, r1, [r33, r27]);
      }
      r27 = [];
      r27[0] = r28;
      r28 = "loading";
      if (!(r31 === r28)) {
        r28 = "failed";
        if (!(r31 === r28)) {
          r33 = r16.jsx;
          r34 = r13[4];
          r31 = r34.FlatList;
          r28 = {style: null, data: null, keyExtractor: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", extraData: null, renderItem: null, ListEmptyComponent: null};
          r47 = r13[11];
          r39 = r47.scroll;
          r28.style = r39;
          r28.data = r36;
          r36 = make30218(r1);
          r28.keyExtractor = r36;
          r36 = r47.list;
          r28.contentContainerStyle = r36;
          r36 = {selecting: null, selected: null, busy: null};
          r36.selecting = r37;
          r36.selected = r38;
          r36.busy = r32;
          r28.extraData = r36;
          r36 = make30219(r29);
          r28.renderItem = r36;
          r38 = r16.jsxs;
          r36 = r34.View;
          r34 = {style: null, children: null};
          r39 = r47.empty;
          r34.style = r39;
          r45 = r16.jsx;
          r43 = r13[6];
          r41 = r43.default;
          r39 = {style: null, children: null};
          r48 = r47.emptyText;
          r46 = [];
          r46[0] = r48;
          r48 = {color: null};
          r49 = r24.textMuted;
          r48.color = r49;
          r46[1] = r48;
          r39.style = r46;
          r48 = r26.length;
          r46 = "bookmarks.empty";
          if (r48) {
            r46 = "bookmarks.noResults";
          }
          r46 = Reflect.apply(r20, r1, [r46]);
          r39.children = r46;
          r41 = Reflect.apply(r45, r1, [r41, r39]);
          r39 = [];
          r39[0] = r41;
          r45 = r26.length;
          r41 = null;
          if (!(r45)) {
            r46 = r16.jsx;
            r45 = r43.default;
            r43 = {style: null, children: null};
            r48 = r47.emptyText;
            r47 = [];
            r47[0] = r48;
            r48 = {color: null};
            r49 = r24.textMuted;
            r48.color = r49;
            r47[1] = r48;
            r43.style = r47;
            r47 = "bookmarks.emptyHint";
            r47 = Reflect.apply(r20, r1, [r47]);
            r43.children = r47;
            r41 = Reflect.apply(r46, r1, [r45, r43]);
          }
          r39[1] = r41;
          r34.children = r39;
          r34 = Reflect.apply(r38, r1, [r36, r34]);
          r28.ListEmptyComponent = r34;
          r28 = Reflect.apply(r33, r1, [r31, r28]);
        } else {
          r34 = r16.jsx;
          r31 = r6[26];
          r31 = Reflect.apply(r15, r1, [r31]);
          r33 = r31.FailureView;
          r31 = {size: "page", tone: "info", title: null, message: null, actions: null};
          r36 = "bookmarks.readFailed";
          r36 = Reflect.apply(r20, r1, [r36]);
          r31.title = r36;
          r36 = "bookmarks.readFailedHint";
          r36 = Reflect.apply(r20, r1, [r36]);
          r31.message = r36;
          r36 = {label: null, busy: null, onPress: null};
          r38 = "bookmarks.retry";
          r38 = Reflect.apply(r20, r1, [r38]);
          r36.label = r38;
          r36.busy = r35;
          r35 = make30217(r29);
          r36.onPress = r35;
          r35 = [];
          r35[0] = r36;
          r31.actions = r35;
          r28 = Reflect.apply(r34, r1, [r33, r31]);
        }
      } else {
        r34 = r16.jsx;
        r31 = r13[4];
        r33 = r31.View;
        r31 = {style: null, children: null};
        r39 = r13[11];
        r35 = r39.empty;
        r31.style = r35;
        r38 = r16.jsx;
        r35 = r13[6];
        r36 = r35.default;
        r35 = {style: null, children: null};
        r41 = r39.emptyText;
        r39 = [];
        r39[0] = r41;
        r41 = {color: null};
        r43 = r24.textMuted;
        r41.color = r43;
        r39[1] = r41;
        r35.style = r39;
        r39 = "bookmarks.loading";
        r39 = Reflect.apply(r20, r1, [r39]);
        r35.children = r39;
        r35 = Reflect.apply(r38, r1, [r36, r35]);
        r31.children = r35;
        r28 = Reflect.apply(r34, r1, [r33, r31]);
      }
      r27[1] = r28;
      r28 = null;
      if (r18) {
        r28 = null;
        if (!(r19)) {
          r34 = r16.jsx;
          r31 = r6[26];
          r31 = Reflect.apply(r15, r1, [r31]);
          r33 = r31.FailureView;
          r31 = {size: "block", title: null, message: null, style: null};
          r35 = r18.key;
          r35 = Reflect.apply(r20, r1, [r35]);
          r31.title = r35;
          r35 = r18.message;
          r31.message = r35;
          r35 = r13[11];
          r35 = r35.exportNote;
          r31.style = r35;
          r28 = Reflect.apply(r34, r1, [r33, r31]);
        }
      }
      r27[2] = r28;
      r28 = null;
      if (r32) {
        r31 = "delete";
        r28 = null;
        if (!(r32 === r31)) {
          r34 = r16.jsxs;
          r31 = r13[4];
          r33 = r31.View;
          r31 = {style: null, children: null};
          r41 = r13[11];
          r36 = r41.controls;
          r35 = [];
          r35[0] = r36;
          r36 = r41.exportNote;
          r35[1] = r36;
          r31.style = r35;
          r38 = r16.jsx;
          r35 = r13[6];
          r36 = r35.default;
          r35 = {style: null, children: null};
          r43 = r41.hint;
          r39 = [];
          r39[0] = r43;
          r41 = r41.flex;
          r39[1] = r41;
          r41 = {color: null};
          r43 = r24.textMuted;
          r41.color = r43;
          r39[2] = r41;
          r35.style = r39;
          if (!(r44)) {
            r39 = "bookmarks.loading";
            r39 = Reflect.apply(r20, r1, [r39]);
          } else {
            r43 = {loaded: null, total: null};
            r41 = r6[24];
            r41 = Reflect.apply(r15, r1, [r41]);
            r45 = r41.formatBytesMB;
            r41 = r44.loaded;
            r41 = Reflect.apply(r45, r1, [r41]);
            r43.loaded = r41;
            r41 = r44.total;
            r2 = r41 == r4;
            r41 = "—";
            if (!(r2)) {
              r45 = r6[24];
              r45 = Reflect.apply(r15, r1, [r45]);
              r45 = r45.formatBytesMB;
              r44 = r44.total;
              r41 = Reflect.apply(r45, r1, [r44]);
            }
            r43.total = r41;
            r41 = "bookmarks.operation.progress";
            r39 = Reflect.apply(r20, r1, [r41, r43]);
          }
          r35.children = r39;
          r36 = Reflect.apply(r38, r1, [r36, r35]);
          r35 = [];
          r35[0] = r36;
          r39 = r16.jsx;
          r36 = r13[8];
          r38 = r36.default;
          r36 = {compact: true, variant: "text", title: null, onPress: null};
          r41 = "bookmarks.action.cancel";
          r41 = Reflect.apply(r20, r1, [r41]);
          r36.title = r41;
          r41 = make30220(r29);
          r36.onPress = r41;
          r36 = Reflect.apply(r39, r1, [r38, r36]);
          r35[1] = r36;
          r31.children = r35;
          r28 = Reflect.apply(r34, r1, [r33, r31]);
        }
      }
      r27[3] = r28;
      r28 = null;
      if (r3) {
        r31 = r26.length;
        r28 = null;
        if (r31) {
          r34 = r16.jsxs;
          r31 = r13[4];
          r33 = r31.View;
          r31 = {style: null, accessibilityRole: "toolbar", accessibilityLabel: null, children: null};
          r41 = r13[11];
          r36 = r41.bar;
          r35 = [];
          r35[0] = r36;
          r36 = {backgroundColor: null, borderColor: null};
          r38 = r24.menuBg;
          r36.backgroundColor = r38;
          r38 = r24.menuBorder;
          r36.borderColor = r38;
          r35[1] = r36;
          r31.style = r35;
          r39 = "bookmarks.exportAll";
          r35 = r39;
          if (r37) {
            r35 = "bookmarks.exportSelected";
          }
          r35 = Reflect.apply(r20, r1, [r35]);
          r31.accessibilityLabel = r35;
          r38 = r16.jsx;
          r35 = r13[6];
          r36 = r35.default;
          r35 = {style: null, children: null};
          r43 = r41.barLabel;
          r41 = [];
          r41[0] = r43;
          r43 = {color: null};
          r44 = r24.textSecondary;
          r43.color = r44;
          r41[1] = r43;
          r35.style = r41;
          if (!(r37)) {
            r39 = Reflect.apply(r20, r1, [r39]);
          } else {
            r43 = {count: null};
            r41 = r40.length;
            r43.count = r41;
            r41 = "bookmarks.selected";
            r39 = Reflect.apply(r20, r1, [r41, r43]);
          }
          r35.children = r39;
          r36 = Reflect.apply(r38, r1, [r36, r35]);
          r35 = [];
          r35[0] = r36;
          r36 = null;
          if (r14) {
            r41 = r16.jsx;
            r38 = r13[8];
            r39 = r38.default;
            r38 = {title: null, compact: true, variant: "text", loading: null, disabled: null, onPress: null};
            r43 = "bookmarks.saveToPhone";
            r43 = Reflect.apply(r20, r1, [r43]);
            r38.title = r43;
            r43 = "save";
            r3 = r32 === r43;
            r38.loading = r3;
            r3 = r32 !== r4;
            if (!(r3)) {
              r43 = r42.length;
              r3 = !r43;
            }
            r38.disabled = r3;
            r43 = make30221(r29);
            r38.onPress = r43;
            r36 = Reflect.apply(r41, r1, [r39, r38]);
          }
          r35[1] = r36;
          r36 = null;
          if (r22) {
            r41 = r16.jsx;
            r38 = r13[8];
            r39 = r38.default;
            r38 = {title: null, compact: true, variant: "text", loading: null, disabled: null, onPress: null};
            r43 = "bookmarks.share";
            r43 = Reflect.apply(r20, r1, [r43]);
            r38.title = r43;
            r43 = "share";
            r3 = r32 === r43;
            r38.loading = r3;
            r3 = r32 !== r4;
            if (!(r3)) {
              r42 = r42.length;
              r3 = !r42;
            }
            r38.disabled = r3;
            r42 = make30222(r29);
            r38.onPress = r42;
            r36 = Reflect.apply(r41, r1, [r39, r38]);
          }
          r35[2] = r36;
          r36 = null;
          if (r37) {
            r39 = r16.jsx;
            r37 = r13[8];
            r38 = r37.default;
            r37 = {title: null, compact: true, variant: "danger", disabled: null, onPress: null};
            r41 = "bookmarks.delete";
            r41 = Reflect.apply(r20, r1, [r41]);
            r37.title = r41;
            r3 = r32 !== r4;
            if (!(r3)) {
              r40 = r40.length;
              r3 = !r40;
            }
            r37.disabled = r3;
            r40 = make30223(r29);
            r37.onPress = r40;
            r36 = Reflect.apply(r39, r1, [r38, r37]);
          }
          r35[3] = r36;
          r31.children = r35;
          r28 = Reflect.apply(r34, r1, [r33, r31]);
        }
      }
      r27[4] = r28;
      r12.children = r27;
      r12 = Reflect.apply(r25, r1, [r23, r12]);
      r9.children = r12;
      r10 = Reflect.apply(r11, r1, [r10, r9]);
      r9 = [];
      r9[0] = r10;
      r10 = null;
      if (r30) {
        r23 = r16.jsx;
        r11 = r6[29];
        r11 = Reflect.apply(r15, r1, [r11]);
        r12 = r11.PageSlideLayer;
        r11 = {onBack: null, children: null};
        r25 = make30224(r29);
        r11.onBack = r25;
        r28 = r16.jsx;
        r25 = r6[30];
        r25 = Reflect.apply(r15, r1, [r25]);
        r27 = r25.BookmarkDetail;
        r25 = {entry: null, onBack: null, onDelete: null};
        r25.entry = r30;
        r30 = make30225(r29);
        r25.onBack = r30;
        r30 = make30226(r29);
        r25.onDelete = r30;
        r25 = Reflect.apply(r28, r1, [r27, r25]);
        r11.children = r25;
        r10 = Reflect.apply(r23, r1, [r12, r11]);
      }
      r9[1] = r10;
      r12 = r16.jsxs;
      r10 = r6[31];
      r10 = Reflect.apply(r15, r1, [r10]);
      r11 = r10.BottomMenuModal;
      r10 = {visible: null, title: null, onCancel: null, children: null};
      r10.visible = r21;
      r21 = "bookmarks.backup";
      r21 = Reflect.apply(r20, r1, [r21]);
      r10.title = r21;
      r21 = make30227(r29);
      r10.onCancel = r21;
      r21 = null;
      if (r14) {
        r25 = r16.jsx;
        r14 = r13[8];
        r23 = r14.default;
        r14 = {compact: true, variant: "text", title: null, disabled: null, onPress: null};
        r27 = "bookmarks.saveToPhone";
        r27 = Reflect.apply(r20, r1, [r27]);
        r14.title = r27;
        r3 = r32 !== r4;
        if (!(r3)) {
          r27 = r26.length;
          r3 = !r27;
        }
        r14.disabled = r3;
        r27 = make30228(r29);
        r14.onPress = r27;
        r21 = Reflect.apply(r25, r1, [r23, r14]);
      }
      r14 = [];
      r14[0] = r21;
      r21 = null;
      if (r22) {
        r25 = r16.jsx;
        r22 = r13[8];
        r23 = r22.default;
        r22 = {compact: true, variant: "text", title: null, disabled: null, onPress: null};
        r27 = "bookmarks.share";
        r27 = Reflect.apply(r20, r1, [r27]);
        r22.title = r27;
        r3 = r32 !== r4;
        if (!(r3)) {
          r26 = r26.length;
          r3 = !r26;
        }
        r22.disabled = r3;
        r26 = make30229(r29);
        r22.onPress = r26;
        r21 = Reflect.apply(r25, r1, [r23, r22]);
      }
      r14[1] = r21;
      r21 = r6[20];
      r21 = Reflect.apply(r15, r1, [r21]);
      r21 = r21.canPickLocalFiles;
      r22 = Reflect.apply(r21, r1, []);
      r21 = null;
      if (r22) {
        r25 = r16.jsx;
        r22 = r13[8];
        r23 = r22.default;
        r22 = {compact: true, variant: "text", title: null, disabled: null, onPress: null};
        r26 = "bookmarks.restore";
        r26 = Reflect.apply(r20, r1, [r26]);
        r22.title = r26;
        r3 = r32 !== r4;
        r22.disabled = r3;
        r26 = make30230(r29);
        r22.onPress = r26;
        r21 = Reflect.apply(r25, r1, [r23, r22]);
      }
      r14[2] = r21;
      r23 = r16.jsx;
      r26 = r13[8];
      r22 = r26.default;
      r21 = {compact: true, variant: "text", title: null, onPress: null};
      r31 = "bookmarks.action.cancel";
      r25 = Reflect.apply(r20, r1, [r31]);
      r21.title = r25;
      r25 = make30231(r29);
      r21.onPress = r25;
      r21 = Reflect.apply(r23, r1, [r22, r21]);
      r14[3] = r21;
      r10.children = r14;
      r10 = Reflect.apply(r12, r1, [r11, r10]);
      r9[2] = r10;
      r12 = r16.jsxs;
      r10 = r6[31];
      r10 = Reflect.apply(r15, r1, [r10]);
      r11 = r10.BottomMenuModal;
      r10 = {visible: null, title: null, onCancel: null, footer: null, children: null};
      r3 = r19 !== r4;
      r10.visible = r3;
      r30 = "bookmarks.delete";
      r14 = Reflect.apply(r20, r1, [r30]);
      r10.title = r14;
      r14 = make30232(r29);
      r10.onCancel = r14;
      r23 = r16.jsxs;
      r14 = r13[4];
      r21 = r14.View;
      r14 = {style: null, children: null};
      r22 = r13[11];
      r25 = r22.dialogActions;
      r14.style = r25;
      r28 = r16.jsx;
      r27 = r26.default;
      r25 = {compact: true, variant: "text", title: null, disabled: null, onPress: null};
      r31 = Reflect.apply(r20, r1, [r31]);
      r25.title = r31;
      r31 = "delete";
      r3 = r32 === r31;
      r25.disabled = r3;
      r31 = make30233(r29);
      r25.onPress = r31;
      r27 = Reflect.apply(r28, r1, [r27, r25]);
      r25 = [];
      r25[0] = r27;
      r28 = r16.jsx;
      r27 = r26.default;
      r26 = {compact: true, variant: "danger", title: null, loading: null, onPress: null};
      r30 = Reflect.apply(r20, r1, [r30]);
      r26.title = r30;
      r26.loading = r3;
      r29 = make30234(r29);
      r26.onPress = r29;
      r26 = Reflect.apply(r28, r1, [r27, r26]);
      r25[1] = r26;
      r14.children = r25;
      r14 = Reflect.apply(r23, r1, [r21, r14]);
      r10.footer = r14;
      r21 = r16.jsx;
      r13 = r13[6];
      r14 = r13.default;
      r13 = {style: null, children: null};
      r23 = r22.dialogText;
      r22 = [];
      r22[0] = r23;
      r23 = {color: null};
      r24 = r24.text;
      r23.color = r24;
      r22[1] = r23;
      r13.style = r22;
      r2 = r19 == r4;
      r22 = void 0;
      if (!(r2)) {
        r22 = r19.length;
      }
      if (!(!(r22 == r4))) {
        r22 = 0;
      }
      r23 = {count: null};
      r23.count = r22;
      r22 = "bookmarks.deleteConfirm";
      r22 = Reflect.apply(r20, r1, [r22, r23]);
      r13.children = r22;
      r14 = Reflect.apply(r21, r1, [r14, r13]);
      r13 = [];
      r13[0] = r14;
      r14 = null;
      if (r18) {
        r14 = null;
        if (r19) {
          r16 = r16.jsx;
          r6 = r6[26];
          r6 = Reflect.apply(r15, r1, [r6]);
          r15 = r6.FailureView;
          r6 = {size: "block", title: null, message: null, actions: null};
          r19 = r18.key;
          r19 = Reflect.apply(r20, r1, [r19]);
          r6.title = r19;
          r18 = r18.message;
          r6.message = r18;
          r18 = {label: null, busy: null, onPress: null};
          r19 = "bookmarks.retry";
          r19 = Reflect.apply(r20, r1, [r19]);
          r18.label = r19;
          r18.busy = r3;
          r18.onPress = r17;
          r17 = [];
          r17[0] = r18;
          r6.actions = r17;
          r14 = Reflect.apply(r16, r1, [r15, r6]);
        }
      }
      r6 = {children: null};
      r13[1] = r14;
      r10.children = r13;
      r10 = Reflect.apply(r12, r1, [r11, r10]);
      r9[3] = r10;
      r6.children = r9;
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      return r6;
    }, env);
  }

  // F30204
  function make30204(env) {
    return H.capture(function fn30204() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_filterBookmarks = value4.filterBookmarks;
      const value5 = env[3];
      const value6 = env[5];
      const value7 = env[6];
      return get_filterBookmarks(value5, value6, value7);
    }, env);
  }

  // F30205
  function make30205(env) {
    return H.capture(function fn30205(arg1) {
      const get_id = arg1.id;
      const value = env[9];
      return get_id === value;
    }, env);
  }

  // F30206
  function make30206(env) {
    return H.capture(function fn30206() {
      const value = env[3];
      const get_filter = value.filter;
      const value2 = make35748(env);
      return Reflect.apply(get_filter, value, [value2]);
    }, env);
  }

  // F30207
  function make30207(env) {
    return H.capture(function fn30207() {
      const value = env[26];
      value.current = true;
      return make35749(env);
    }, env);
  }

  // F30208
  function make30208(env) {
    return H.capture(function fn30208() {
      const value = env[14];
      const value2 = [];
      value(value2);
      const value3 = env[12];
      value3(false);
      return void 0;
    }, env);
  }

  // F30209
  function make30209(env) {
    return H.capture(function fn30209() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[4];
      r3 = "loading";
      if (!(r4 === r3)) {
        r2 = r2[28];
        r1 = void 0;
        r3 = "ready";
        r0 = r4 === r3;
        r2 = Reflect.apply(r2, r1, [r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30210 · askDelete
  function make30210(env) {
    return H.capture(function askDelete(arg1) {
    }, env);
  }

  // F30211 · toggle
  function make30211(env) {
    return H.capture(function toggle(arg1) {
    }, env);
  }

  // F30212 · back
  function make30212(env) {
    return H.capture(function back() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[25];
      r3 = r3.current;
      if (!(r3)) {
        r3 = r2[21];
        if (!(r3)) {
          r3 = r2[23];
          if (!(r3)) {
            r3 = r2[11];
            if (!(r3)) {
              r3 = r2[0];
              r0 = void 0;
              r3 = Reflect.apply(r3, r0, []);
            } else {
              r3 = r2[12];
              r1 = false;
              r0 = void 0;
              r3 = Reflect.apply(r3, r0, [r1]);
              r4 = r2[14];
              r3 = [];
              r3 = Reflect.apply(r4, r0, [r3]);
            }
            r0 = void 0;
            return r0;
          }
          r3 = r2[24];
          r1 = false;
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, [r1]);
          return r0;
        }
        r2 = r2[22];
        r1 = null;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30213 · onPress
  function make30213(env) {
    return H.capture(function onPress() {
      const value = env[12];
      const value2 = env[11];
      const value3 = !value2;
      value(value3);
      const value4 = env[14];
      const value5 = [];
      value4(value5);
      return void 0;
    }, env);
  }

  // F30214
  function make30214(env) {
    return H.capture(function fn30214(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r6 = H.scope(env);
      r5 = arg1;
      r6[0] = r5;
      r2 = env.p;
      r3 = r2[9];
      r4 = r3.jsx;
      r2 = r2[8];
      r3 = r2.default;
      r2 = r7[6];
      r8 = "text";
      if (!(!(r2 === r5))) {
        r8 = "ghost";
      }
      r2 = {compact: true, variant: null, title: null, disabled: null, onPress: null};
      r2.variant = r8;
      r9 = r7[1];
      r8 = globalThis;
      r8 = H.globalValue("HermesInternal");
      r10 = r8.concat;
      r8 = "bookmarks.filter.";
      r8 = Reflect.apply(r10, r8, [r5]);
      r1 = void 0;
      r8 = Reflect.apply(r9, r1, [r8]);
      r2.title = r8;
      r7 = r7[16];
      r0 = null;
      r0 = r7 !== r0;
      r2.disabled = r0;
      r6 = make35757(r6);
      r2.onPress = r6;
      r2 = Reflect.apply(r4, r1, [r3, r2, r5]);
      return r2;
    }, env);
  }

  // F30215 · onPress
  function make30215(env) {
    return H.capture(function onPress() {
      const value = env[24];
      return value(true);
    }, env);
  }

  // F30216 · onPress
  function make30216(env) {
    return H.capture(function onPress() {
      const value = env[14];
      const value2 = env[8];
      const get_map = value2.map;
      const value3 = make35758(void 0);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      return value(value4);
    }, env);
  }

  // F30217 · onPress
  function make30217(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[27];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      if (r1) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[13];
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.retryBookmarks;
        r1 = Reflect.apply(r1, r0, []);
      }
      return r0;
    }, env);
  }

  // F30218 · keyExtractor
  function make30218(env) {
    return H.capture(function keyExtractor(arg1) {
      return arg1.id;
    }, env);
  }

  // F30219 · renderItem
  function make30219(env) {
    return H.capture(function renderItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r10 = env;
      r7 = H.scope(env);
      r3 = arg1;
      r13 = r3.item;
      r7[0] = r13;
      r19 = env.p;
      r8 = r19[9];
      r5 = r8.jsxs;
      r6 = r19[4];
      r4 = r6.Pressable;
      r3 = {onPress: null, onLongPress: null, disabled: null, style: null, accessibilityRole: null, accessibilityState: null, accessibilityLabel: null, children: null};
      r9 = make35759(r7);
      r3.onPress = r9;
      r7 = make35760(r7);
      r3.onLongPress = r7;
      r7 = r10[16];
      r1 = null;
      r0 = r7 !== r1;
      r3.disabled = r0;
      r7 = make35761(r10);
      r3.style = r7;
      r14 = r10[11];
      r7 = "button";
      if (r14) {
        r7 = "checkbox";
      }
      r3.accessibilityRole = r7;
      r0 = void 0;
      r7 = void 0;
      if (r14) {
        r9 = {checked: null};
        r15 = r10[13];
        r12 = r15.includes;
        r11 = r13.id;
        r11 = Reflect.apply(r12, r15, [r11]);
        r9.checked = r11;
        r7 = r9;
      }
      r3.accessibilityState = r7;
      r7 = r13.title;
      if (!(r7)) {
        r7 = r13.text;
      }
      if (!(r7)) {
        r11 = r13.assets;
        r2 = r11 == r1;
        r9 = void 0;
        if (!(r2)) {
          r11 = r11[0];
          r2 = r11 == r1;
          r9 = void 0;
          if (!(r2)) {
            r9 = r11.name;
          }
        }
        r7 = r9;
      }
      r3.accessibilityLabel = r7;
      r12 = r8.jsxs;
      r9 = r6.View;
      r6 = {style: null, children: null};
      r11 = r19[11];
      r7 = r11.controls;
      r6.style = r7;
      r7 = null;
      if (r14) {
        r16 = r10[13];
        r15 = r16.includes;
        r14 = r13.id;
        r14 = Reflect.apply(r15, r16, [r14]);
        r7 = null;
        if (r14) {
          r16 = r8.jsx;
          r15 = r19[0];
          r14 = r19[1];
          r14 = r14[27];
          r14 = Reflect.apply(r15, r0, [r14]);
          r15 = r14.IconCheckOutline16;
          r14 = {size: 16, color: null};
          r17 = r10[2];
          r17 = r17.primary;
          r14.color = r17;
          r7 = Reflect.apply(r16, r0, [r15, r14]);
        }
      }
      r15 = [];
      r15[0] = r7;
      r18 = r8.jsx;
      r7 = r19[6];
      r17 = r7.default;
      r16 = {style: null, numberOfLines: 1, children: null};
      r14 = r11.excerpt;
      r20 = [];
      r20[0] = r14;
      r14 = r11.flex;
      r20[1] = r14;
      r21 = {color: null};
      r14 = r10[2];
      r22 = r14.text;
      r21.color = r22;
      r20[2] = r21;
      r16.style = r20;
      r20 = r13.title;
      if (!(r20)) {
        r20 = r13.text;
      }
      if (!(r20)) {
        r22 = r13.assets;
        r2 = r22 == r1;
        r21 = void 0;
        if (!(r2)) {
          r22 = r22[0];
          r2 = r22 == r1;
          r21 = void 0;
          if (!(r2)) {
            r21 = r22.name;
          }
        }
        r20 = r21;
      }
      r16.children = r20;
      r16 = Reflect.apply(r18, r0, [r17, r16]);
      r15[1] = r16;
      r18 = r8.jsx;
      r17 = r7.default;
      r16 = {style: null, children: null};
      r21 = r11.time;
      r20 = [];
      r20[0] = r21;
      r21 = {color: null};
      r22 = r14.textMuted;
      r21.color = r22;
      r20[1] = r21;
      r16.style = r20;
      r20 = r19[0];
      r19 = r19[1];
      r19 = r19[28];
      r19 = Reflect.apply(r20, r0, [r19]);
      r20 = r19.bookmarkStamp;
      r19 = r13.createdAt;
      r19 = Reflect.apply(r20, r0, [r19]);
      r16.children = r19;
      r16 = Reflect.apply(r18, r0, [r17, r16]);
      r15[2] = r16;
      r6.children = r15;
      r9 = Reflect.apply(r12, r0, [r9, r6]);
      r6 = [];
      r6[0] = r9;
      r9 = r8.jsx;
      r8 = r7.default;
      r7 = {style: null, numberOfLines: 1, children: null};
      r12 = r11.session;
      r11 = [];
      r11[0] = r12;
      r12 = {color: null};
      r14 = r14.textMuted;
      r12.color = r14;
      r11[1] = r12;
      r7.style = r11;
      r14 = r10[1];
      r15 = r13.kind;
      if (!(!(r15 == r1))) {
        r15 = "text";
      }
      r10 = globalThis;
      r11 = H.globalValue("HermesInternal");
      r12 = r11.concat;
      r11 = "bookmarks.kind.";
      r11 = Reflect.apply(r12, r11, [r15]);
      r11 = Reflect.apply(r14, r0, [r11]);
      r12 = [];
      r12[0] = r11;
      r11 = r13.sessionTitle;
      if (!(r11)) {
        r15 = "sessions.untitled";
        r11 = Reflect.apply(r14, r0, [r15]);
      }
      r12[1] = r11;
      r11 = r13.note;
      r12[2] = r11;
      r11 = r13.tags;
      r1 = r11 == r1;
      r16 = void 0;
      if (!(r1)) {
        r16 = r11.length;
      }
      r11 = "";
      r15 = r11;
      if (r16) {
        r18 = r13.tags;
        r17 = r18.map;
        r16 = make35762(r0);
        r18 = Reflect.apply(r17, r18, [r16]);
        r17 = r18.join;
        r16 = " ";
        r15 = Reflect.apply(r17, r18, [r16]);
      }
      r12[3] = r15;
      r13 = r13.legacyExcerpt;
      if (r13) {
        r13 = "bookmarks.legacyExcerpt";
        r11 = Reflect.apply(r14, r0, [r13]);
      }
      r12[4] = r11;
      r11 = r12.filter;
      r10 = H.globalValue("Boolean");
      r12 = Reflect.apply(r11, r12, [r10]);
      r11 = r12.join;
      r10 = " · ";
      r10 = Reflect.apply(r11, r12, [r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r3;
    }, env);
  }

  // F30220 · onPress
  function make30220(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[19];
      r3 = r1.current;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.abort;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F30221 · onPress
  function make30221(env) {
    return H.capture(function onPress() {
      const value = env[30];
      value("save");
      return void 0;
    }, env);
  }

  // F30222 · onPress
  function make30222(env) {
    return H.capture(function onPress() {
      const value = env[30];
      value("share");
      return void 0;
    }, env);
  }

  // F30223 · onPress
  function make30223(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[33];
      r3 = r2[15];
      if (!(typeof r4 === "function")) {
        r5 = "Trying to call a non-function";
        r4 = H.invalid(r5);
      }
      r4 = r2[25];
      r4 = r4.current;
      if (!(r4)) {
        r4 = r2[20];
        r1 = null;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
        r2 = r2[22];
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30224 · onBack
  function make30224(env) {
    return H.capture(function onBack() {
      const value = env[10];
      return value(null);
    }, env);
  }

  // F30225 · onBack
  function make30225(env) {
    return H.capture(function onBack() {
      const value = env[10];
      return value(null);
    }, env);
  }

  // F30226 · onDelete
  function make30226(env) {
    return H.capture(function onDelete(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[33];
      r3 = [];
      r5 = arg1;
      r3[0] = r5;
      if (!(typeof r4 === "function")) {
        r6 = "Trying to call a non-function";
        r4 = H.invalid(r6);
      }
      r4 = r2[25];
      r4 = r4.current;
      if (!(r4)) {
        r4 = r2[20];
        r1 = null;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
        r2 = r2[22];
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30227 · onCancel
  function make30227(env) {
    return H.capture(function onCancel() {
      const value = env[24];
      return value(false);
    }, env);
  }

  // F30228 · onPress
  function make30228(env) {
    return H.capture(function onPress() {
      const value = env[30];
      const value2 = env[3];
      value("save", value2);
      return void 0;
    }, env);
  }

  // F30229 · onPress
  function make30229(env) {
    return H.capture(function onPress() {
      const value = env[30];
      const value2 = env[3];
      value("share", value2);
      return void 0;
    }, env);
  }

  // F30230 · onPress
  function make30230(env) {
    return H.capture(function onPress() {
      const value = env[31];
      value();
      return void 0;
    }, env);
  }

  // F30231 · onPress
  function make30231(env) {
    return H.capture(function onPress() {
      const value = env[24];
      return value(false);
    }, env);
  }

  // F30232 · onCancel
  function make30232(env) {
    return H.capture(function onCancel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[25];
      r3 = r3.current;
      if (!(r3)) {
        r2 = r2[22];
        r1 = null;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30233 · onPress
  function make30233(env) {
    return H.capture(function onPress() {
      const value = env[22];
      return value(null);
    }, env);
  }

  // F30234 · onPress
  function make30234(env) {
    return H.capture(function onPress() {
      const value = env[32];
      value();
      return void 0;
    }, env);
  }

  // F35748
  function make35748(env) {
    return H.capture(function fn35748(arg1) {
      const value = env[13];
      const get_includes = value.includes;
      const get_id = arg1.id;
      return Reflect.apply(get_includes, value, [get_id]);
    }, env);
  }

  // F35749
  function make35749(env) {
    return H.capture(function fn35749() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[26];
      r0 = false;
      r2.current = r0;
      r1 = r1[19];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.abort;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35750
  function make35750(env) {
    return H.capture(function fn35750(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      const value2 = H.generator(make38004(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F35751 · runExport
  function make35751(env) {
    return H.capture(function runExport(arg1) {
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

  // F35752
  function make35752(env) {
    return H.capture(function fn35752() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38005(scope));
    }, env);
  }

  // F35753 · restore
  function make35753(env) {
    return H.capture(function restore() {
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

  // F35754
  function make35754(env) {
    return H.capture(function fn35754() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38006(scope));
    }, env);
  }

  // F35755 · confirmDelete
  function make35755(env) {
    return H.capture(function confirmDelete() {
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

  // F35756
  function make35756(env) {
    return H.capture(function fn35756(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arg1;
      r1 = r4.includes;
      r3 = r2[0];
      r1 = Reflect.apply(r1, r4, [r3]);
      if (!(r1)) {
        r1 = [];
        r5 = 0;
        r7 = r1;
        r6 = r4;
        r0 = H.append(r7, r6, r5);
        H.own(r1, r0, r3, true);
      } else {
        r3 = r4.filter;
        r2 = make38007(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F35757 · onPress
  function make35757(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[7];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F35758
  function make35758(env) {
    return H.capture(function fn35758(arg1) {
      return arg1.id;
    }, env);
  }

  // F35759 · onPress
  function make35759(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r3 = env.p;
      r2 = r3[11];
      if (!(r2)) {
        r5 = r3[10];
        r2 = r4[0];
        r2 = r2.id;
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
      } else {
        r2 = r3[34];
        r4 = r4[0];
        r4 = r4.id;
        if (!(typeof r2 === "function")) {
          r6 = "Trying to call a non-function";
          r2 = H.invalid(r6);
        }
        r2 = H.scope(null);
        r2[0] = r4;
        r4 = r3[25];
        r4 = r4.current;
        if (!(r4)) {
          r4 = r3[12];
          r1 = true;
          r0 = void 0;
          r4 = Reflect.apply(r4, r0, [r1]);
          r3 = r3[14];
          r2 = make35756(r2);
          r2 = Reflect.apply(r3, r0, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35760 · onLongPress
  function make35760(env) {
    return H.capture(function onLongPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env.p;
      r2 = r3[34];
      r4 = env;
      r4 = r4[0];
      r4 = r4.id;
      if (!(typeof r2 === "function")) {
        r5 = "Trying to call a non-function";
        r2 = H.invalid(r5);
      }
      r2 = H.scope(null);
      r2[0] = r4;
      r4 = r3[25];
      r4 = r4.current;
      if (!(r4)) {
        r4 = r3[12];
        r1 = true;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
        r3 = r3[14];
        r2 = make35756(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35761 · style
  function make35761(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r2 = r0.pressed;
      r0 = env.p;
      r0 = r0[11];
      r1 = r0.row;
      r0 = [];
      r0[0] = r1;
      r1 = env;
      r1 = r1[2];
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

  // F35762
  function make35762(env) {
    return H.capture(function fn35762(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "#", [arg1]);
    }, env);
  }

  // F38004 · ?anon_0_
  function make38004(env) {
    return H.capture(function fn38004(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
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
              if (r0 === r4) { block = 1405; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 0;
              r19 = void 0;
              r18 = env.p;
              r17 = r18.p;
              r16 = 4;
              r15 = 5;
              r14 = true;
              r13 = null;
              r12 = false;
              r11 = globalThis;
              r10 = "save";
              r9 = "ready";
              r8 = "bookmarks.fileSaved";
              if (r21 === r7) { block = 1371; continue; }
            case 79:
              handler = 1323;
              r2 = r4;
              r1[7] = r4;
              r21 = r1[6];
              if (r20 === r21) { block = 1209; continue; }
              if (r5 === r21) { block = 772; continue; }
              if (r4 === r21) { block = 693; continue; }
              if (r7 === r21) { block = 467; continue; }
              if (r16 === r21) { block = 231; continue; }
              if (r3 === r5) { block = 222; continue; }
              if (!(r3 === r4)) { block = 360; continue; }
              r1[5] = r20;
              r21 = r1[3];
              r21 = r21.p;
              r22 = r21[25];
              r22.current = r12;
              r22 = r21[19];
              r22.current = r13;
              r21 = r21[26];
              r21 = r21.current;
              if (!r21) { block = 203; continue; }
              r21 = r1[3];
              r21 = r21.p;
              r22 = r21[17];
              r22 = Reflect.apply(r22, r19, [r13]);
              r21 = r21[18];
              r21 = Reflect.apply(r21, r19, [r13]);
            case 203:
              handler = 1323;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 222:
              handler = 1323;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 231:
              handler = 1323;
              if (r3 === r5) { block = 458; continue; }
              if (r3 === r4) { block = 369; continue; }
              r21 = r1[2];
              r21[4] = r0;
              r21 = r21[4];
              if (!r21) { block = 360; continue; }
              r21 = r1[3];
              r21 = r21.p;
              r21 = r21[26];
              r21 = r21.current;
              if (!r21) { block = 360; continue; }
              r21 = r1[2];
              r21 = r21[2];
              r21 = r21.signal;
              r21 = r21.aborted;
              if (r21) { block = 360; continue; }
              r23 = r1[3];
              r21 = r23.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[18];
              r21 = Reflect.apply(r22, r19, [r21]);
              r22 = r21.showToast;
              r21 = {text: null};
              r23 = r23.p;
              r23 = r23[1];
              r23 = Reflect.apply(r23, r19, [r8]);
              r21.text = r23;
              r21 = Reflect.apply(r22, r19, [r21]);
            case 360:
              handler = 1323;
              r1[5] = r5;
              block = 604; continue;
            case 369:
              handler = 1323;
              r1[5] = r20;
              r21 = r1[3];
              r21 = r21.p;
              r22 = r21[25];
              r22.current = r12;
              r22 = r21[19];
              r22.current = r13;
              r21 = r21[26];
              r21 = r21.current;
              if (!r21) { block = 439; continue; }
              r21 = r1[3];
              r21 = r21.p;
              r22 = r21[17];
              r22 = Reflect.apply(r22, r19, [r13]);
              r21 = r21[18];
              r21 = Reflect.apply(r21, r19, [r13]);
            case 439:
              handler = 1323;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 458:
              handler = 1323;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 467:
              handler = 1323;
              r23 = r1[2];
              r21 = r1[3];
              r22 = r1[4];
              r6 = r22;
              r1[5] = r5;
              r23[5] = r22;
              r21 = r21.p;
              r21 = r21[26];
              r21 = r21.current;
              if (!r21) { block = 604; continue; }
              r21 = r1[2];
              r21 = r21[2];
              r21 = r21.signal;
              r21 = r21.aborted;
              if (r21) { block = 604; continue; }
              r24 = r1[2];
              r25 = r1[3];
              r23 = r25.p;
              r22 = r23[20];
              r21 = {key: "bookmarks.error.backup", message: null};
              r25 = r25.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[19];
              r25 = Reflect.apply(r26, r19, [r25]);
              r25 = r25.errMsg;
              r24 = r24[5];
              r23 = r23[1];
              r23 = Reflect.apply(r25, r19, [r24, r23]);
              r21.message = r23;
              r21 = Reflect.apply(r22, r19, [r21]);
            case 604:
              handler = 1323;
              r1[5] = r20;
              r21 = r1[3];
              r21 = r21.p;
              r22 = r21[25];
              r22.current = r12;
              r22 = r21[19];
              r22.current = r13;
              r21 = r21[26];
              r21 = r21.current;
              if (!r21) { block = 674; continue; }
              r21 = r1[3];
              r21 = r21.p;
              r22 = r21[17];
              r22 = Reflect.apply(r22, r19, [r13]);
              r21 = r21[18];
              r21 = Reflect.apply(r21, r19, [r13]);
            case 674:
              handler = 1323;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 693:
              handler = 1323;
              r22 = r1[3];
              r21 = r1[4];
              r6 = r21;
              r1[5] = r20;
              r22 = r22.p;
              r23 = r22[25];
              r23.current = r12;
              r23 = r22[19];
              r23.current = r13;
              r22 = r22[26];
              r22 = r22.current;
              if (!r22) { block = 770; continue; }
              r22 = r1[3];
              r22 = r22.p;
              r23 = r22[17];
              r23 = Reflect.apply(r23, r19, [r13]);
              r22 = r22[18];
              r22 = Reflect.apply(r22, r19, [r13]);
            case 770:
              handler = 1323;
              throw r21;
            case 772:
              handler = 1323;
              if (r3 === r5) { block = 1200; continue; }
              if (r3 === r4) { block = 1181; continue; }
              r21 = r1[3];
              r21 = r21.p;
              r21 = r21[25];
              r21 = r21.current;
              if (r21) { block = 1162; continue; }
              r21 = r1[3];
              r21 = r21.p;
              r21 = r21[4];
              if (!(r21 === r9)) { block = 1162; continue; }
              r21 = r1[2];
              r21 = r21[1];
              r21 = r21.length;
              if (!r21) { block = 1162; continue; }
              r22 = r1[2];
              r21 = r1[3];
              r21 = r21.p;
              r23 = r21[25];
              r23.current = r14;
              r24 = r21[17];
              r23 = r22[0];
              r23 = Reflect.apply(r24, r19, [r23]);
              r23 = r21[20];
              r23 = Reflect.apply(r23, r19, [r13]);
              r23 = r21[24];
              r23 = Reflect.apply(r23, r19, [r12]);
              r23 = r21[18];
              r23 = Reflect.apply(r23, r19, [r13]);
              r23 = H.globalValue("AbortController");
              r24 = void 0;
              r30 = r24;
              r23 = Reflect.construct(r23, []);
              r23 = H.isObject(r23) ? r23 : r24;
              r22[2] = r23;
              r23 = r21[19];
              r21 = r22[2];
              r23.current = r21;
              r21 = {signal: null, onProgress: null};
              r23 = r22[2];
              r23 = r23.signal;
              r21.signal = r23;
              r23 = r22.p;
              r23 = make38791(r23);
              r21.onProgress = r23;
              r22[3] = r21;
              r21 = r1[2];
              r1[5] = r4;
              r22 = r21[0];
              if (r22 === r10) { block = 1081; continue; }
              r22 = r1[3];
              r23 = r22.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[16];
              r23 = Reflect.apply(r24, r19, [r23]);
              r25 = r23.shareBookmarksToOtherApp;
              r24 = r21[1];
              r22 = r22.p;
              r23 = r22[1];
              r22 = r21[3];
              r23 = Reflect.apply(r25, r19, [r24, r23, r22]);
              r1[6] = r15;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1081:
              handler = 1323;
              r22 = r1[3];
              r23 = r22.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[16];
              r23 = Reflect.apply(r24, r19, [r23]);
              r24 = r23.saveBookmarksToPhone;
              r23 = r21[1];
              r22 = r22.p;
              r22 = r22[1];
              r21 = r21[3];
              r22 = Reflect.apply(r24, r19, [r23, r22, r21]);
              r1[6] = r16;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1162:
              handler = 1323;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 1181:
              handler = 1323;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1200:
              handler = 1323;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1209:
              handler = 1323;
              if (r3 === r5) { block = 1314; continue; }
              if (r3 === r4) { block = 1295; continue; }
              r1[3] = r18;
              r21 = H.scope(r17);
              r1[2] = r21;
              r21[1] = r19;
              r22 = r1[0];
              r21[0] = r22;
              r22 = r1[1];
              if (!(r22 === r19)) { block = 1256; continue; }
              r22 = r17[29];
            case 1256:
              handler = 1323;
              r21[1] = r22;
              r21[2] = r19;
              r21[3] = r19;
              r21[4] = r19;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r21 = {value: void 0, done: false};
              return r21;
            case 1295:
              handler = 1323;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1314:
              handler = 1323;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1323:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[4] = r21;
              r21 = r1[5];
              if (r20 === r21) { block = 1362; continue; }
              if (r5 === r21) { block = 1353; continue; }
              r1[6] = r7;
              block = 79; continue;
            case 1353:
              handler = -1;
              r1[6] = r4;
              block = 79; continue;
            case 1362:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1371:
              handler = -1;
              if (r3 === r5) { block = 1403; continue; }
              if (r3 === r4) { block = 1391; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1391:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1403:
              handler = -1;
              throw r0;
            case 1405:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38005 · ?anon_0_
  function make38005(env) {
    return H.capture(function fn38005() {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1458; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 4;
              r18 = 0;
              r17 = true;
              r16 = "restore";
              r15 = void 0;
              r14 = null;
              r13 = false;
              r12 = globalThis;
              r11 = env.p;
              r10 = r11.p;
              r9 = "bookmarks.restoreDone";
              r8 = 5;
              if (r20 === r7) { block = 1424; continue; }
            case 75:
              handler = 1363;
              r2 = r4;
              r1[7] = r4;
              r20 = r1[6];
              if (r18 === r20) { block = 1105; continue; }
              if (r5 === r20) { block = 1026; continue; }
              if (r4 === r20) { block = 800; continue; }
              if (r7 === r20) { block = 322; continue; }
              if (r19 === r20) { block = 302; continue; }
              if (r3 === r5) { block = 293; continue; }
              if (r3 === r4) { block = 193; continue; }
              r21 = r1[2];
              r21[5] = r0;
              r22 = r21[2];
              r20 = r21[5];
              r20 = r20.imported;
              r20 = r22 + r20;
              r21[2] = r20;
              r22 = r21[3];
              r20 = r21[5];
              r20 = r20.skipped;
              r20 = r22 + r20;
              r21[3] = r20;
              r1[5] = r4;
              block = 374; continue;
            case 193:
              handler = 1363;
              r1[5] = r4;
              r20 = r1[0];
              H.close(r20, false);
              r1[5] = r18;
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[25];
              r21.current = r13;
              r21 = r20[19];
              r21.current = r14;
              r20 = r20[26];
              r20 = r20.current;
              if (!r20) { block = 274; continue; }
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[17];
              r21 = Reflect.apply(r21, r15, [r14]);
              r20 = r20[18];
              r20 = Reflect.apply(r20, r15, [r14]);
            case 274:
              handler = 1363;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 293:
              handler = 1363;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 302:
              handler = 1363;
              r20 = r1[4];
              r6 = r20;
              r1[5] = r4;
              r21 = r1[0];
              H.close(r21, true);
              throw r20;
            case 322:
              handler = 1363;
              if (r3 === r5) { block = 791; continue; }
              if (r3 === r4) { block = 702; continue; }
              r20 = r1[2];
              r20[1] = r0;
              r20[2] = r18;
              r20[3] = r18;
              r20 = r20[1];
              r1[1] = r20;
              r21 = r20;
              r20 = H.begin(r21);
              r1[1] = r21;
              r1[0] = r20;
            case 374:
              handler = 1363;
              r21 = r1[1];
              r20 = r1[0];
              step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
              r1[0] = r20;
              if (r20 === r15) { block = 547; continue; }
              r20 = r1[2];
              r1[5] = r7;
              r20[4] = r21;
              r20 = r20[0];
              r20 = r20.signal;
              r20 = r20.aborted;
              if (r20) { block = 536; continue; }
              r23 = r1[2];
              r20 = r1[3];
              r20 = r20.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[16];
              r20 = Reflect.apply(r21, r15, [r20]);
              r22 = r20.restoreBookmarksBackup;
              r20 = r23[4];
              r21 = r20.uri;
              r20 = {signal: null, onProgress: null};
              r24 = r23[0];
              r24 = r24.signal;
              r20.signal = r24;
              r23 = r23.p;
              r23 = make38792(r23);
              r20.onProgress = r23;
              r21 = Reflect.apply(r22, r15, [r21, r20]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 536:
              handler = 1363;
              r1[5] = r4;
              r20 = r1[0];
              H.close(r20, false);
            case 547:
              handler = 1363;
              r20 = r1[2];
              r20 = r20[1];
              r20 = r20.length;
              if (!r20) { block = 693; continue; }
              r20 = r1[3];
              r20 = r20.p;
              r20 = r20[26];
              r20 = r20.current;
              if (!r20) { block = 693; continue; }
              r20 = r1[2];
              r20 = r20[0];
              r20 = r20.signal;
              r20 = r20.aborted;
              if (r20) { block = 693; continue; }
              r24 = r1[2];
              r22 = r1[3];
              r20 = r22.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[18];
              r20 = Reflect.apply(r21, r15, [r20]);
              r21 = r20.showToast;
              r20 = {text: null};
              r22 = r22.p;
              r23 = r22[1];
              r22 = {imported: null, skipped: null};
              r25 = r24[2];
              r22.imported = r25;
              r24 = r24[3];
              r22.skipped = r24;
              r22 = Reflect.apply(r23, r15, [r9, r22]);
              r20.text = r22;
              r20 = Reflect.apply(r21, r15, [r20]);
            case 693:
              handler = 1363;
              r1[5] = r5;
              block = 937; continue;
            case 702:
              handler = 1363;
              r1[5] = r18;
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[25];
              r21.current = r13;
              r21 = r20[19];
              r21.current = r14;
              r20 = r20[26];
              r20 = r20.current;
              if (!r20) { block = 772; continue; }
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[17];
              r21 = Reflect.apply(r21, r15, [r14]);
              r20 = r20[18];
              r20 = Reflect.apply(r20, r15, [r14]);
            case 772:
              handler = 1363;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 791:
              handler = 1363;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 800:
              handler = 1363;
              r22 = r1[2];
              r20 = r1[3];
              r21 = r1[4];
              r6 = r21;
              r1[5] = r5;
              r22[6] = r21;
              r20 = r20.p;
              r20 = r20[26];
              r20 = r20.current;
              if (!r20) { block = 937; continue; }
              r20 = r1[2];
              r20 = r20[0];
              r20 = r20.signal;
              r20 = r20.aborted;
              if (r20) { block = 937; continue; }
              r23 = r1[2];
              r24 = r1[3];
              r22 = r24.p;
              r21 = r22[20];
              r20 = {key: "bookmarks.error.restore", message: null};
              r24 = r24.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[19];
              r24 = Reflect.apply(r25, r15, [r24]);
              r24 = r24.errMsg;
              r23 = r23[6];
              r22 = r22[1];
              r22 = Reflect.apply(r24, r15, [r23, r22]);
              r20.message = r22;
              r20 = Reflect.apply(r21, r15, [r20]);
            case 937:
              handler = 1363;
              r1[5] = r18;
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[25];
              r21.current = r13;
              r21 = r20[19];
              r21.current = r14;
              r20 = r20[26];
              r20 = r20.current;
              if (!r20) { block = 1007; continue; }
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[17];
              r21 = Reflect.apply(r21, r15, [r14]);
              r20 = r20[18];
              r20 = Reflect.apply(r20, r15, [r14]);
            case 1007:
              handler = 1363;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 1026:
              handler = 1363;
              r21 = r1[3];
              r20 = r1[4];
              r6 = r20;
              r1[5] = r18;
              r21 = r21.p;
              r22 = r21[25];
              r22.current = r13;
              r22 = r21[19];
              r22.current = r14;
              r21 = r21[26];
              r21 = r21.current;
              if (!r21) { block = 1103; continue; }
              r21 = r1[3];
              r21 = r21.p;
              r22 = r21[17];
              r22 = Reflect.apply(r22, r15, [r14]);
              r21 = r21[18];
              r21 = Reflect.apply(r21, r15, [r14]);
            case 1103:
              handler = 1363;
              throw r20;
            case 1105:
              handler = 1363;
              if (r3 === r5) { block = 1354; continue; }
              if (r3 === r4) { block = 1335; continue; }
              r1[3] = r11;
              r20 = H.scope(r10);
              r1[2] = r20;
              r20[0] = r15;
              r20[1] = r15;
              r20[2] = r15;
              r20[3] = r15;
              r20[4] = r15;
              r20[5] = r15;
              r21 = r10[25];
              r21 = r21.current;
              if (r21) { block = 1316; continue; }
              r21 = r10[25];
              r21.current = r17;
              r21 = r10[17];
              r21 = Reflect.apply(r21, r15, [r16]);
              r21 = r10[20];
              r21 = Reflect.apply(r21, r15, [r14]);
              r21 = r10[24];
              r21 = Reflect.apply(r21, r15, [r13]);
              r21 = r10[18];
              r21 = Reflect.apply(r21, r15, [r14]);
              r21 = H.globalValue("AbortController");
              r22 = void 0;
              r28 = r22;
              r21 = Reflect.construct(r21, []);
              r21 = H.isObject(r21) ? r21 : r22;
              r20[0] = r21;
              r20 = r10[19];
              r20.current = r21;
              r1[5] = r4;
              r20 = r11.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[20];
              r20 = Reflect.apply(r21, r15, [r20]);
              r20 = r20.pickLocalFiles;
              r21 = Reflect.apply(r20, r15, []);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1316:
              handler = 1363;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 1335:
              handler = 1363;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1354:
              handler = 1363;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1363:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[4] = r20;
              r20 = r1[5];
              if (r18 === r20) { block = 1415; continue; }
              if (r5 === r20) { block = 1406; continue; }
              if (r4 === r20) { block = 1397; continue; }
              r1[6] = r19;
              block = 75; continue;
            case 1397:
              handler = -1;
              r1[6] = r4;
              block = 75; continue;
            case 1406:
              handler = -1;
              r1[6] = r5;
              block = 75; continue;
            case 1415:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1424:
              handler = -1;
              if (r3 === r5) { block = 1456; continue; }
              if (r3 === r4) { block = 1444; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1444:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1456:
              handler = -1;
              throw r0;
            case 1458:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F38006 · ?anon_0_
  function make38006(env) {
    return H.capture(function fn38006() {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 945; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = true;
              r14 = "delete";
              r13 = void 0;
              r12 = null;
              r11 = env.p;
              r10 = r11.p;
              r9 = false;
              r8 = "bookmarks.deleteDone";
              if (r17 === r7) { block = 911; continue; }
            case 67:
              handler = 863;
              r2 = r4;
              r1[5] = r4;
              r17 = r1[4];
              if (r16 === r17) { block = 637; continue; }
              if (r5 === r17) { block = 577; continue; }
              if (r4 === r17) { block = 392; continue; }
              if (r3 === r5) { block = 383; continue; }
              if (r3 === r4) { block = 313; continue; }
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[26];
              r17 = r17.current;
              if (!r17) { block = 304; continue; }
              r17 = r1[0];
              r18 = r1[1];
              r18 = r18.p;
              r19 = r18[22];
              r19 = Reflect.apply(r19, r13, [r12]);
              r20 = r18[14];
              r19 = [];
              r19 = Reflect.apply(r20, r13, [r19]);
              r18 = r18[12];
              r18 = Reflect.apply(r18, r13, [r9]);
              r19 = r17[0];
              r18 = r19.some;
              r17 = r17.p;
              r17 = make38794(r17);
              r17 = Reflect.apply(r18, r19, [r17]);
              if (!r17) { block = 222; continue; }
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[10];
              r17 = Reflect.apply(r17, r13, [r12]);
            case 222:
              handler = 863;
              r21 = r1[0];
              r19 = r1[1];
              r17 = r19.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[18];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.showToast;
              r17 = {text: null};
              r19 = r19.p;
              r20 = r19[1];
              r19 = {count: null};
              r21 = r21[0];
              r21 = r21.length;
              r19.count = r21;
              r19 = Reflect.apply(r20, r13, [r8, r19]);
              r17.text = r19;
              r17 = Reflect.apply(r18, r13, [r17]);
            case 304:
              handler = 863;
              r1[3] = r5;
              block = 507; continue;
            case 313:
              handler = 863;
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r18 = r17[25];
              r18.current = r9;
              r17 = r17[26];
              r17 = r17.current;
              if (!r17) { block = 364; continue; }
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[17];
              r17 = Reflect.apply(r17, r13, [r12]);
            case 364:
              handler = 863;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 383:
              handler = 863;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 392:
              handler = 863;
              r19 = r1[0];
              r17 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r5;
              r19[1] = r18;
              r17 = r17.p;
              r17 = r17[26];
              r17 = r17.current;
              if (!r17) { block = 507; continue; }
              r20 = r1[0];
              r21 = r1[1];
              r19 = r21.p;
              r18 = r19[20];
              r17 = {key: "bookmarks.error.delete", message: null};
              r21 = r21.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[19];
              r21 = Reflect.apply(r22, r13, [r21]);
              r21 = r21.errMsg;
              r20 = r20[1];
              r19 = r19[1];
              r19 = Reflect.apply(r21, r13, [r20, r19]);
              r17.message = r19;
              r17 = Reflect.apply(r18, r13, [r17]);
            case 507:
              handler = 863;
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r18 = r17[25];
              r18.current = r9;
              r17 = r17[26];
              r17 = r17.current;
              if (!r17) { block = 558; continue; }
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[17];
              r17 = Reflect.apply(r17, r13, [r12]);
            case 558:
              handler = 863;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 577:
              handler = 863;
              r18 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r16;
              r18 = r18.p;
              r19 = r18[25];
              r19.current = r9;
              r18 = r18[26];
              r18 = r18.current;
              if (!r18) { block = 635; continue; }
              r18 = r1[1];
              r18 = r18.p;
              r18 = r18[17];
              r18 = Reflect.apply(r18, r13, [r12]);
            case 635:
              handler = 863;
              throw r17;
            case 637:
              handler = 863;
              if (r3 === r5) { block = 854; continue; }
              if (r3 === r4) { block = 835; continue; }
              r1[1] = r11;
              r17 = H.scope(r10);
              r1[0] = r17;
              r17[0] = r13;
              r18 = r10[25];
              r18 = r18.current;
              if (r18) { block = 816; continue; }
              r20 = r10[21];
              r19 = r20 == r12;
              r18 = void 0;
              if (r19) { block = 703; continue; }
              r18 = r20.length;
            case 703:
              handler = 863;
              if (!r18) { block = 816; continue; }
              r17[0] = r20;
              r17 = r10[25];
              r17.current = r15;
              r17 = r10[17];
              r17 = Reflect.apply(r17, r13, [r14]);
              r17 = r10[20];
              r17 = Reflect.apply(r17, r13, [r12]);
              r1[3] = r4;
              r17 = r11.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[13];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.removeBookmarks;
              r19 = r20.map;
              r17 = make38793(r13);
              r17 = Reflect.apply(r19, r20, [r17]);
              r18 = Reflect.apply(r18, r13, [r17]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 816:
              handler = 863;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 835:
              handler = 863;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 854:
              handler = 863;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 863:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[2] = r17;
              r17 = r1[3];
              if (r16 === r17) { block = 902; continue; }
              if (r5 === r17) { block = 893; continue; }
              r1[4] = r4;
              block = 67; continue;
            case 893:
              handler = -1;
              r1[4] = r5;
              block = 67; continue;
            case 902:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 911:
              handler = -1;
              if (r3 === r5) { block = 943; continue; }
              if (r3 === r4) { block = 931; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 931:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 943:
              handler = -1;
              throw r0;
            case 945:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38007
  function make38007(env) {
    return H.capture(function fn38007(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F38791 · onProgress
  function make38791(env) {
    return H.capture(function onProgress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[26];
      r2 = r2.current;
      if (r2) {
        r4 = arg1;
        r3 = arg2;
        r2 = r1[18];
        r1 = {loaded: null, total: null};
        r1.loaded = r4;
        r1.total = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38792 · onProgress
  function make38792(env) {
    return H.capture(function onProgress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[26];
      r2 = r2.current;
      if (r2) {
        r4 = arg1;
        r3 = arg2;
        r2 = r1[18];
        r1 = {loaded: null, total: null};
        r1.loaded = r4;
        r1.total = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38793
  function make38793(env) {
    return H.capture(function fn38793(arg1) {
      return arg1.id;
    }, env);
  }

  // F38794
  function make38794(env) {
    return H.capture(function fn38794(arg1) {
      const get_id = arg1.id;
      const value = env[9];
      return get_id === value;
    }, env);
  }

  return make2999(void 0);
};
