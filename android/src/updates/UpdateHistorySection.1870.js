// Metro 1870 · UpdateHistorySection
module.exports = function(H) {
  // F1871
  function make1871(env) {
    return H.capture(function module1870(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13010(scope);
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
      scope[6] = 2;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {card: null, row: null, copy: null, head: null, version: null, build: null, badge: null, badgeText: null, notesBox: null, notes: null, notesMeasure: null, toggle: null, toggleText: null, date: null, separator: null, empty: null, emptyTitle: null, emptyHint: null};
      const value11 = {width: "100%", borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 4, marginBottom: 18, overflow: "hidden"};
      value10.card = value11;
      const value12 = {flexDirection: "row", alignItems: "flex-start", gap: 12, minHeight: 56, paddingVertical: 10};
      value10.row = value12;
      const value13 = {flex: 1, minWidth: 0};
      value10.copy = value13;
      const value14 = {flexDirection: "row", alignItems: "center", gap: 8};
      value10.head = value14;
      const value15 = {fontSize: 15, fontWeight: "600"};
      value10.version = value15;
      const value16 = {fontSize: 12, fontVariant: null};
      const value17 = ["tabular-nums"];
      value16.fontVariant = value17;
      value10.build = value16;
      const value18 = {borderRadius: 6, borderWidth: null, paddingHorizontal: 6, paddingVertical: 1};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value18.borderWidth = get_hairlineWidth;
      value10.badge = value18;
      const value19 = {fontSize: 10, fontWeight: "700"};
      value10.badgeText = value19;
      const value20 = {marginTop: 4};
      value10.notesBox = value20;
      const value21 = {fontSize: 12, lineHeight: 17};
      value10.notes = value21;
      const value22 = {position: "absolute", left: 0, right: 0, top: 0, opacity: 0};
      value10.notesMeasure = value22;
      const value23 = {marginTop: 2, alignSelf: "flex-start"};
      value10.toggle = value23;
      const value24 = {fontSize: 12, fontWeight: "600"};
      value10.toggleText = value24;
      const value25 = {fontSize: 12, fontVariant: null, paddingTop: 2};
      const value26 = ["tabular-nums"];
      value25.fontVariant = value26;
      value10.date = value25;
      const value27 = {height: null};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value27.height = get_hairlineWidth2;
      value10.separator = value27;
      const value28 = {paddingVertical: 14};
      value10.empty = value28;
      const value29 = {fontSize: 15, fontWeight: "600"};
      value10.emptyTitle = value29;
      const value30 = {fontSize: 12, lineHeight: 17, marginTop: 4};
      value10.emptyHint = value30;
      const value31 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[7] = value31;
      return void 0;
    }, env);
  }

  // F13010 · UpdateHistorySection
  function make13010(env) {
    return H.capture(function UpdateHistorySection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = H.scope(env);
            r9 = r6[0];
            r8 = r6[1];
            r7 = r8[6];
            r1 = void 0;
            r7 = Reflect.apply(r9, r1, [r7]);
            r7 = r7.c;
            r0 = 21;
            r7 = Reflect.apply(r7, r1, [r0]);
            r10 = r8[7];
            r10 = Reflect.apply(r9, r1, [r10]);
            r10 = r10.useT;
            r10 = Reflect.apply(r10, r1, []);
            r5[0] = r10;
            r11 = r8[7];
            r11 = Reflect.apply(r9, r1, [r11]);
            r11 = r11.useLanguage;
            r13 = Reflect.apply(r11, r1, []);
            r5[1] = r13;
            r8 = r8[8];
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r15 = r8.colors;
            r5[2] = r15;
            r9 = r6[2];
            r8 = r9.useState;
            r4 = null;
            r11 = Reflect.apply(r8, r1, [r4]);
            r14 = r11;
            r8 = H.begin(r14);
            r11 = r14;
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r11 = r8;
            r2 = r11 === r1;
            r11 = void 0;
            if (r2) { block = 154; continue; }
            r11 = r12;
          case 154:
            r12 = void 0;
            if (r2) { block = 184; continue; }
            step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
            r16 = r8;
            r3 = r16 === r1;
            r12 = void 0;
            r2 = r3;
            if (r3) { block = 184; continue; }
            r12 = r14;
            r2 = r3;
          case 184:
            r5[3] = r12;
            if (r2) { block = 194; continue; }
            H.close(r8, false);
          case 194:
            r14 = r7[0];
            r8 = globalThis;
            r16 = H.globalValue("Symbol");
            r12 = r16.for;
            r17 = "react.memo_cache_sentinel";
            r12 = Reflect.apply(r12, r16, [r17]);
            if (r14 === r12) { block = 230; continue; }
            r14 = r7[0];
            block = 241; continue;
          case 230:
            r12 = {};
            r0 = 0;
            r7[r0] = r12;
            r14 = r12;
          case 241:
            r12 = r9.useState;
            r14 = Reflect.apply(r12, r1, [r14]);
            r18 = r14;
            r12 = H.begin(r18);
            r14 = r18;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r14 = r12;
            r2 = r14 === r1;
            r14 = void 0;
            if (r2) { block = 279; continue; }
            r14 = r16;
          case 279:
            r5[4] = r14;
            r16 = void 0;
            if (r2) { block = 313; continue; }
            step = H.next(r12); if (step) { r18 = step.value; } else { r12 = r18 = void 0; };
            r19 = r12;
            r3 = r19 === r1;
            r16 = void 0;
            r2 = r3;
            if (r3) { block = 313; continue; }
            r16 = r18;
            r2 = r3;
          case 313:
            r5[5] = r16;
            if (r2) { block = 323; continue; }
            H.close(r12, false);
          case 323:
            r16 = r7[1];
            r18 = H.globalValue("Symbol");
            r12 = r18.for;
            r12 = Reflect.apply(r12, r18, [r17]);
            if (r16 === r12) { block = 353; continue; }
            r16 = r7[1];
            block = 365; continue;
          case 353:
            r12 = {};
            r0 = 1;
            r7[r0] = r12;
            r16 = r12;
          case 365:
            r12 = r9.useState;
            r12 = Reflect.apply(r12, r1, [r16]);
            r19 = r12;
            r16 = H.begin(r19);
            r12 = r19;
            step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
            r12 = r16;
            r2 = r12 === r1;
            r12 = void 0;
            if (r2) { block = 403; continue; }
            r12 = r18;
          case 403:
            r5[6] = r12;
            r18 = void 0;
            if (r2) { block = 437; continue; }
            step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
            r20 = r16;
            r3 = r20 === r1;
            r18 = void 0;
            r2 = r3;
            if (r3) { block = 437; continue; }
            r18 = r19;
            r2 = r3;
          case 437:
            r5[7] = r18;
            if (r2) { block = 447; continue; }
            H.close(r16, false);
          case 447:
            r18 = r7[2];
            r19 = H.globalValue("Symbol");
            r16 = r19.for;
            r16 = Reflect.apply(r16, r19, [r17]);
            if (r18 === r16) { block = 481; continue; }
            r18 = r7[2];
            r16 = r7[3];
            block = 510; continue;
          case 481:
            r19 = make24143(r5);
            r20 = [];
            r0 = 2;
            r7[r0] = r19;
            r0 = 3;
            r7[r0] = r20;
            r16 = r20;
            r18 = r19;
          case 510:
            r9 = r9.useEffect;
            r9 = Reflect.apply(r9, r1, [r18, r16]);
            r16 = r7[4];
            r18 = H.globalValue("Symbol");
            r9 = r18.for;
            r9 = Reflect.apply(r9, r18, [r17]);
            if (r16 === r9) { block = 551; continue; }
            r9 = r7[4];
            block = 566; continue;
          case 551:
            r16 = make24144(r5);
            r0 = 4;
            r7[r0] = r16;
            r9 = r16;
          case 566:
            r5[8] = r9;
            r9 = r7[5];
            r16 = H.globalValue("Symbol");
            r8 = r16.for;
            r8 = Reflect.apply(r8, r16, [r17]);
            if (r9 === r8) { block = 600; continue; }
            r8 = r7[5];
            block = 615; continue;
          case 600:
            r9 = make24145(r5);
            r0 = 5;
            r7[r0] = r9;
            r8 = r9;
          case 615:
            r5[9] = r8;
            if (r11) { block = 624; continue; }
            return r4;
          case 624:
            r9 = r7[6];
            r8 = r15.cardBg;
            if (!(r9 === r8)) { block = 643; continue; }
            r9 = r7[7];
            block = 701; continue;
          case 643:
            r8 = r6[7];
            r16 = r8.card;
            r8 = [];
            r8[0] = r16;
            r16 = {backgroundColor: null};
            r17 = r15.cardBg;
            r16.backgroundColor = r17;
            r8[1] = r16;
            r16 = r15.cardBg;
            r0 = 6;
            r7[r0] = r16;
            r0 = 7;
            r7[r0] = r8;
            r9 = r8;
          case 701:
            r16 = r7[8];
            r8 = r15.border;
            if (!(r16 === r8)) { block = 802; continue; }
            r16 = r7[9];
            r8 = r15.primary;
            if (!(r16 === r8)) { block = 802; continue; }
            r16 = r7[10];
            r8 = r15.text;
            if (!(r16 === r8)) { block = 802; continue; }
            r16 = r7[11];
            r8 = r15.textMuted;
            if (!(r16 === r8)) { block = 802; continue; }
            r8 = r7[12];
            if (!(r8 === r14)) { block = 802; continue; }
            r8 = r7[13];
            if (!(r8 === r13)) { block = 802; continue; }
            r8 = r7[14];
            if (!(r8 === r12)) { block = 802; continue; }
            r8 = r7[15];
            if (!(r8 === r11)) { block = 802; continue; }
            r8 = r7[16];
            if (!(r8 === r10)) { block = 802; continue; }
            r8 = r7[17];
            block = 1134; continue;
          case 802:
            r16 = r11.length;
            r0 = 0;
            if (r16 === r0) { block = 833; continue; }
            r16 = r11.map;
            r5 = make24146(r5);
            r5 = Reflect.apply(r16, r11, [r5]);
            block = 1041; continue;
          case 833:
            r21 = r6[5];
            r18 = r21.jsxs;
            r16 = r6[3];
            r17 = r16.View;
            r16 = {style: null, children: null};
            r23 = r6[7];
            r19 = r23.empty;
            r16.style = r19;
            r24 = r21.jsx;
            r20 = r6[4];
            r22 = r20.default;
            r19 = {style: null, children: null};
            r26 = r23.emptyTitle;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r15.text;
            r26.color = r27;
            r25[1] = r26;
            r19.style = r25;
            r25 = "update.history.empty";
            r25 = Reflect.apply(r10, r1, [r25]);
            r19.children = r25;
            r22 = Reflect.apply(r24, r1, [r22, r19]);
            r19 = [];
            r19[0] = r22;
            r22 = r21.jsx;
            r21 = r20.default;
            r20 = {style: null, children: null};
            r24 = r23.emptyHint;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r15.textMuted;
            r24.color = r25;
            r23[1] = r24;
            r20.style = r23;
            r23 = "update.history.emptyHint";
            r23 = Reflect.apply(r10, r1, [r23]);
            r20.children = r23;
            r20 = Reflect.apply(r22, r1, [r21, r20]);
            r19[1] = r20;
            r16.children = r19;
            r5 = Reflect.apply(r18, r1, [r17, r16]);
          case 1041:
            r16 = r15.border;
            r0 = 8;
            r7[r0] = r16;
            r16 = r15.primary;
            r0 = 9;
            r7[r0] = r16;
            r16 = r15.text;
            r0 = 10;
            r7[r0] = r16;
            r15 = r15.textMuted;
            r0 = 11;
            r7[r0] = r15;
            r0 = 12;
            r7[r0] = r14;
            r0 = 13;
            r7[r0] = r13;
            r0 = 14;
            r7[r0] = r12;
            r0 = 15;
            r7[r0] = r11;
            r0 = 16;
            r7[r0] = r10;
            r0 = 17;
            r7[r0] = r5;
            r8 = r5;
          case 1134:
            r5 = r7[18];
            if (!(r5 === r9)) { block = 1156; continue; }
            r5 = r7[19];
            if (!(r5 === r8)) { block = 1156; continue; }
            r5 = r7[20];
            block = 1218; continue;
          case 1156:
            r10 = r6[5];
            r11 = r10.jsx;
            r6 = r6[3];
            r10 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r9;
            r6.children = r8;
            r6 = Reflect.apply(r11, r1, [r10, r6]);
            r0 = 18;
            r7[r0] = r9;
            r0 = 19;
            r7[r0] = r8;
            r0 = 20;
            r7[r0] = r6;
            r5 = r6;
          case 1218:
            return r5;
        }
      }
    }, env);
  }

  // F24143 · t2
  function make24143(env) {
    return H.capture(function t2() {
      const scope = H.scope(env);
      scope[0] = false;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_readUpdateHistory = value4.readUpdateHistory;
      const value5 = get_readUpdateHistory();
      const get_then = value5.then;
      const value6 = make32564(scope);
      Reflect.apply(get_then, value5, [value6]);
      return make32565(scope);
    }, env);
  }

  // F24144 · markOverflow
  function make24144(env) {
    return H.capture(function markOverflow(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[7];
      const value2 = make32566(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F24145 · toggle
  function make24145(env) {
    return H.capture(function toggle(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[5];
      const value2 = make32567(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F24146
  function make24146(env) {
    return H.capture(function fn24146(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53;
      r32 = env;
      r28 = H.scope(env);
      r7 = arg1;
      r28[0] = r7;
      r9 = r32[4];
      r8 = r7.buildNumber;
      r40 = r9[r8];
      r9 = r32[6];
      r8 = r7.buildNumber;
      r26 = r9[r8];
      r36 = env.p;
      r20 = r36[0];
      r19 = r36[1];
      r8 = r19[10];
      r1 = void 0;
      r8 = Reflect.apply(r20, r1, [r8]);
      r10 = r8.pickLocalizedText;
      r9 = r7.notes;
      r8 = r32[1];
      r27 = Reflect.apply(r10, r1, [r9, r8]);
      r17 = r36[5];
      r10 = r17.jsxs;
      r8 = r36[3];
      r9 = r8.View;
      r0 = 0;
      r11 = arg2;
      r5 = r11 > r0;
      r12 = null;
      if (r5) {
        r14 = r17.jsx;
        r13 = r8.View;
        r11 = {style: null};
        r15 = r36[7];
        r16 = r15.separator;
        r15 = [];
        r15[0] = r16;
        r16 = {backgroundColor: null};
        r18 = r32[2];
        r18 = r18.border;
        r16.backgroundColor = r18;
        r15[1] = r16;
        r11.style = r15;
        r12 = Reflect.apply(r14, r1, [r13, r11]);
      }
      r11 = [];
      r11[0] = r12;
      r14 = r17.jsxs;
      r13 = r8.View;
      r12 = {style: null, children: null};
      r21 = r36[7];
      r15 = r21.row;
      r12.style = r15;
      r22 = r17.jsxs;
      r18 = r8.View;
      r15 = {style: null, children: null};
      r16 = r21.copy;
      r15.style = r16;
      r29 = r17.jsxs;
      r25 = r8.View;
      r24 = {style: null, children: null};
      r16 = r21.head;
      r24.style = r16;
      r33 = r17.jsxs;
      r16 = r36[4];
      r31 = r16.default;
      r30 = {style: null, numberOfLines: 1, children: null};
      r23 = r21.version;
      r34 = [];
      r34[0] = r23;
      r35 = {color: null};
      r23 = r32[2];
      r37 = r23.text;
      r35.color = r37;
      r34[1] = r35;
      r30.style = r34;
      r35 = r7.versionName;
      r34 = ["v"];
      r34[1] = r35;
      r30.children = r34;
      r31 = Reflect.apply(r33, r1, [r31, r30]);
      r30 = [];
      r30[0] = r31;
      r34 = r17.jsxs;
      r33 = r16.default;
      r31 = {style: null, numberOfLines: 1, children: null};
      r37 = r21.build;
      r35 = [];
      r35[0] = r37;
      r37 = {color: null};
      r38 = r23.textMuted;
      r37.color = r38;
      r35[1] = r37;
      r31.style = r35;
      r37 = r7.buildNumber;
      r35 = ["("];
      r35[1] = r37;
      r37 = ")";
      r35[2] = r37;
      r31.children = r35;
      r31 = Reflect.apply(r34, r1, [r33, r31]);
      r30[1] = r31;
      r34 = r17.jsx;
      r33 = r8.View;
      r31 = {style: null, children: null};
      r37 = r21.badge;
      r35 = [];
      r35[0] = r37;
      r37 = {borderColor: null};
      r38 = r23.border;
      r37.borderColor = r38;
      r35[1] = r37;
      r31.style = r35;
      r38 = r17.jsx;
      r37 = r16.default;
      r35 = {style: null, children: null};
      r41 = r21.badgeText;
      r39 = [];
      r39[0] = r41;
      r41 = {color: null};
      r42 = r23.textMuted;
      r41.color = r42;
      r39[1] = r41;
      r35.style = r39;
      r32 = r32[0];
      r42 = r7.kind;
      r39 = "update.history.full";
      r41 = "ota";
      if (!(!(r42 === r41))) {
        r39 = "update.history.ota";
      }
      r4 = true;
      r5 = r40 === r4;
      r39 = Reflect.apply(r32, r1, [r39]);
      r35.children = r39;
      r35 = Reflect.apply(r38, r1, [r37, r35]);
      r31.children = r35;
      r31 = Reflect.apply(r34, r1, [r33, r31]);
      r30[2] = r31;
      r24.children = r30;
      r25 = Reflect.apply(r29, r1, [r25, r24]);
      r24 = [];
      r24[0] = r25;
      r25 = null;
      if (r27) {
        r31 = r17.jsxs;
        r30 = r8.View;
        r29 = {style: null, children: null};
        r33 = r21.notesBox;
        r29.style = r33;
        r35 = r17.jsx;
        r34 = r16.default;
        r33 = {style: null, numberOfLines: null, children: null};
        r38 = r21.notes;
        r37 = [];
        r37[0] = r38;
        r38 = {color: null};
        r39 = r23.textMuted;
        r38.color = r39;
        r37[1] = r38;
        r33.style = r37;
        r2 = void 0;
        if (!(r5)) {
          r2 = r36[6];
        }
        r33.numberOfLines = r2;
        r33.children = r27;
        r34 = Reflect.apply(r35, r1, [r34, r33]);
        r33 = [];
        r33[0] = r34;
        r36 = r17.jsx;
        r35 = r16.default;
        r34 = {style: null, onTextLayout: null, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", pointerEvents: "none", children: null};
        r38 = r21.notes;
        r37 = [];
        r37[0] = r38;
        r38 = r21.notesMeasure;
        r37[1] = r38;
        r34.style = r37;
        r37 = make32568(r28);
        r34.onTextLayout = r37;
        r34.children = r27;
        r34 = Reflect.apply(r36, r1, [r35, r34]);
        r33[1] = r34;
        r29.children = r33;
        r25 = Reflect.apply(r31, r1, [r30, r29]);
      }
      r24[1] = r25;
      r25 = null;
      if (r27) {
        r25 = null;
        if (!(!(r26 === r4))) {
          r27 = r17.jsx;
          r26 = r8.Pressable;
          r8 = {style: null, onPress: null, hitSlop: 8, accessibilityRole: "button", children: null};
          r29 = r21.toggle;
          r8.style = r29;
          r28 = make32569(r28);
          r8.onPress = r28;
          r30 = r17.jsx;
          r29 = r16.default;
          r28 = {style: null, children: null};
          r33 = r21.toggleText;
          r31 = [];
          r31[0] = r33;
          r33 = {color: null};
          r34 = r23.primary;
          r33.color = r34;
          r31[1] = r33;
          r28.style = r31;
          r31 = "update.history.expand";
          if (r5) {
            r31 = "update.history.collapse";
          }
          r31 = Reflect.apply(r32, r1, [r31]);
          r28.children = r31;
          r28 = Reflect.apply(r30, r1, [r29, r28]);
          r8.children = r28;
          r25 = Reflect.apply(r27, r1, [r26, r8]);
        }
      }
      r8 = {children: null};
      r24[2] = r25;
      r15.children = r24;
      r18 = Reflect.apply(r22, r1, [r18, r15]);
      r15 = [];
      r15[0] = r18;
      r18 = r17.jsx;
      r17 = r16.default;
      r16 = {style: null, children: null};
      r22 = r21.date;
      r21 = [];
      r21[0] = r22;
      r22 = {color: null};
      r23 = r23.textMuted;
      r22.color = r23;
      r21[1] = r22;
      r16.style = r21;
      r19 = r19[11];
      r19 = Reflect.apply(r20, r1, [r19]);
      r20 = r19.historyDate;
      r19 = r7.at;
      r19 = Reflect.apply(r20, r1, [r19]);
      r16.children = r19;
      r16 = Reflect.apply(r18, r1, [r17, r16]);
      r15[1] = r16;
      r12.children = r15;
      r12 = Reflect.apply(r14, r1, [r13, r12]);
      r11[1] = r12;
      r8.children = r11;
      r7 = r7.buildNumber;
      r7 = Reflect.apply(r10, r1, [r9, r8, r7]);
      return r7;
    }, env);
  }

  // F32564
  function make32564(env) {
    return H.capture(function fn32564(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r2 = arg1;
        r1 = env.p;
        r1 = r1[3];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32565
  function make32565(env) {
    return H.capture(function fn32565() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F32566
  function make32566(env) {
    return H.capture(function fn32566(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r4 = arg1;
      r3 = r0[0];
      r1 = r4[r3];
      r2 = r0[1];
      r0 = r4;
      if (!(r1 === r2)) {
        r1 = {};
        r6 = r1;
        r5 = r4;
        r4 = H.spread(r6, r5);
        H.own(r1, r3, r2, true);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F32567
  function make32567(env) {
    return H.capture(function fn32567(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const value3 = arg1[value2];
      const value4 = !value3;
      H.own(value, value2, value4, true);
      return value;
    }, env);
  }

  // F32568 · onTextLayout
  function make32568(env) {
    return H.capture(function onTextLayout(arg1) {
      const get_p = env.p;
      const value = get_p[8];
      const value2 = env[0];
      const get_buildNumber = value2.buildNumber;
      const get_nativeEvent = arg1.nativeEvent;
      const get_lines = get_nativeEvent.lines;
      const get_length = get_lines.length;
      const value3 = env.p.p;
      const value4 = value3[6];
      const value5 = get_length > value4;
      return value(get_buildNumber, value5);
    }, env);
  }

  // F32569 · onPress
  function make32569(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[9];
      const value2 = env[0];
      const get_buildNumber = value2.buildNumber;
      return value(get_buildNumber);
    }, env);
  }

  return make1871(void 0);
};
