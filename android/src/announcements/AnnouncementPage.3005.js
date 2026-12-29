// Metro 3005 · AnnouncementPage
module.exports = function(H) {
  // F3006
  function make3006(env) {
    return H.capture(function module3005(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make19162(void 0);
      const fn_AnnouncementPage = make19163(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AnnouncementPage = fn_AnnouncementPage;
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
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {list: null, card: null, head: null, title: null, time: null, body: null, lastRead: null, empty: null, emptyText: null};
      const value17 = {padding: 12, gap: 8};
      value16.list = value17;
      const value18 = {borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 10, gap: 6};
      value16.card = value18;
      const value19 = {gap: 2};
      value16.head = value19;
      const value20 = {fontSize: 15, fontWeight: "600"};
      value16.title = value20;
      const value21 = {fontSize: 11};
      value16.time = value21;
      const value22 = {fontSize: 14, lineHeight: 21};
      value16.body = value22;
      const value23 = {fontSize: 11, textAlign: "center", marginTop: 4};
      value16.lastRead = value23;
      const value24 = {flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 24};
      value16.empty = value24;
      const value25 = {fontSize: 13, lineHeight: 20, textAlign: "center"};
      value16.emptyText = value25;
      const value26 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[9] = value26;
      exports.default = fn_AnnouncementPage;
      return void 0;
    }, env);
  }

  // F19162 · stampOf
  function make19162(env) {
    return H.capture(function stampOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r5 = arg1;
      if (!(r5)) {
        r2 = "";
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Date");
      r4 = void 0;
      r21 = r4;
      r20 = r5;
      r3 = Reflect.construct(r3, [r20]);
      r4 = H.isObject(r3) ? r3 : r4;
      r6 = H.globalValue("Number");
      r5 = r6.isNaN;
      r3 = r4.getTime;
      r3 = Reflect.apply(r3, r4, []);
      r3 = Reflect.apply(r5, r6, [r3]);
      if (!(r3)) {
        r3 = r4.getFullYear;
        r11 = Reflect.apply(r3, r4, []);
        r3 = r4.getMonth;
        r3 = Reflect.apply(r3, r4, []);
        r0 = 1;
        r5 = r3 + r0;
        r3 = H.globalValue("String");
        r1 = void 0;
        r6 = Reflect.apply(r3, r1, [r5]);
        r3 = r6.padStart;
        r5 = "0";
        r0 = 2;
        r18 = Reflect.apply(r3, r6, [r0, r5]);
        r3 = r4.getDate;
        r6 = Reflect.apply(r3, r4, []);
        r3 = H.globalValue("String");
        r6 = Reflect.apply(r3, r1, [r6]);
        r3 = r6.padStart;
        r16 = Reflect.apply(r3, r6, [r0, r5]);
        r3 = r4.getHours;
        r6 = Reflect.apply(r3, r4, []);
        r3 = H.globalValue("String");
        r6 = Reflect.apply(r3, r1, [r6]);
        r3 = r6.padStart;
        r14 = Reflect.apply(r3, r6, [r0, r5]);
        r3 = r4.getMinutes;
        r4 = Reflect.apply(r3, r4, []);
        r3 = H.globalValue("String");
        r4 = Reflect.apply(r3, r1, [r4]);
        r3 = r4.padStart;
        r12 = Reflect.apply(r3, r4, [r0, r5]);
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r13 = ":";
        r15 = " ";
        r3 = "-";
        r21 = "";
        r20 = r11;
        r19 = r3;
        r17 = r3;
        r2 = Reflect.apply(r6, r21, [r20, r19, r18, r17, r16, r15, r14, r13, r12]);
        return r2;
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F19163 · AnnouncementPage
  function make19163(env) {
    return H.capture(function AnnouncementPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = env;
            r18 = H.scope(env);
            r16 = r20[0];
            r6 = r20[1];
            r7 = r6[8];
            r2 = void 0;
            r7 = Reflect.apply(r16, r2, [r7]);
            r7 = r7.c;
            r0 = 20;
            r8 = Reflect.apply(r7, r2, [r0]);
            r7 = arg1;
            r14 = r7.onBack;
            r7 = r6[9];
            r7 = Reflect.apply(r16, r2, [r7]);
            r9 = r7.useEdgeBackGesture;
            r7 = r6[9];
            r7 = Reflect.apply(r16, r2, [r7]);
            r7 = r7.EDGE_BACK_SLIDE;
            r10 = Reflect.apply(r9, r2, [r14, r7]);
            r7 = r6[10];
            r7 = Reflect.apply(r16, r2, [r7]);
            r7 = r7.useT;
            r25 = Reflect.apply(r7, r2, []);
            r7 = r6[10];
            r7 = Reflect.apply(r16, r2, [r7]);
            r7 = r7.useLanguage;
            r7 = Reflect.apply(r7, r2, []);
            r18[0] = r7;
            r7 = r6[11];
            r7 = Reflect.apply(r16, r2, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r2, []);
            r27 = r7.colors;
            r18[1] = r27;
            r7 = r6[12];
            r7 = Reflect.apply(r16, r2, [r7]);
            r7 = r7.useAnnouncements;
            r7 = Reflect.apply(r7, r2, []);
            r9 = r6[12];
            r9 = Reflect.apply(r16, r2, [r9]);
            r9 = r9.useVisibleAnnouncements;
            r22 = Reflect.apply(r9, r2, []);
            r9 = r6[12];
            r9 = Reflect.apply(r16, r2, [r9]);
            r9 = r9.useAnnouncementAudience;
            r17 = Reflect.apply(r9, r2, []);
            r18[2] = r17;
            r13 = r7.fetchedAt;
            r11 = "";
            r19 = null;
            r23 = r11;
            if (r13 === r19) { block = 310; continue; }
            r9 = globalThis;
            r15 = H.globalValue("Number");
            r12 = r15.isFinite;
            r12 = Reflect.apply(r12, r15, [r13]);
            r23 = r11;
            if (!r12) { block = 310; continue; }
            r0 = 0;
            r3 = r13 <= r0;
            r23 = r11;
            if (r3) { block = 310; continue; }
            r11 = r20[8];
            r9 = H.globalValue("Date");
            r12 = void 0;
            r36 = r12;
            r35 = r13;
            r9 = Reflect.construct(r9, [r35]);
            r12 = H.isObject(r9) ? r9 : r12;
            r9 = r12.toISOString;
            r9 = Reflect.apply(r9, r12, []);
            r23 = Reflect.apply(r11, r2, [r9]);
          case 310:
            r11 = r20[3];
            r9 = r11.useState;
            r3 = true;
            r12 = Reflect.apply(r9, r2, [r3]);
            r13 = r12;
            r9 = H.begin(r13);
            r12 = r13;
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r15 = r9;
            r3 = r15 === r2;
            r30 = void 0;
            if (r3) { block = 354; continue; }
            r30 = r12;
          case 354:
            r12 = void 0;
            if (r3) { block = 384; continue; }
            step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
            r15 = r9;
            r4 = r15 === r2;
            r12 = void 0;
            r3 = r4;
            if (r4) { block = 384; continue; }
            r12 = r13;
            r3 = r4;
          case 384:
            r18[3] = r12;
            if (r3) { block = 394; continue; }
            H.close(r9, false);
          case 394:
            r9 = r11.useState;
            r3 = false;
            r12 = Reflect.apply(r9, r2, [r3]);
            r13 = r12;
            r9 = H.begin(r13);
            r12 = r13;
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r15 = r9;
            r4 = r15 === r2;
            r29 = void 0;
            if (r4) { block = 434; continue; }
            r29 = r12;
          case 434:
            r12 = void 0;
            if (r4) { block = 464; continue; }
            step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
            r15 = r9;
            r5 = r15 === r2;
            r12 = void 0;
            r4 = r5;
            if (r5) { block = 464; continue; }
            r12 = r13;
            r4 = r5;
          case 464:
            r18[4] = r12;
            if (r4) { block = 474; continue; }
            H.close(r9, false);
          case 474:
            r9 = r11.useState;
            r9 = Reflect.apply(r9, r2, [r3]);
            r15 = r9;
            r12 = H.begin(r15);
            r9 = r15;
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r9 = r12;
            r3 = r9 === r2;
            r9 = void 0;
            if (r3) { block = 512; continue; }
            r9 = r13;
          case 512:
            r13 = void 0;
            if (r3) { block = 542; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r21 = r12;
            r4 = r21 === r2;
            r13 = void 0;
            r3 = r4;
            if (r4) { block = 542; continue; }
            r13 = r15;
            r3 = r4;
          case 542:
            r18[5] = r13;
            if (r3) { block = 552; continue; }
            H.close(r12, false);
          case 552:
            r12 = r6[13];
            r12 = Reflect.apply(r16, r2, [r12]);
            r12 = r12.useRetryFeedback;
            r12 = Reflect.apply(r12, r2, []);
            r21 = r12.pending;
            r12 = r12.run;
            r18[6] = r12;
            r15 = r8[0];
            r12 = globalThis;
            r26 = H.globalValue("Symbol");
            r13 = r26.for;
            r24 = "react.memo_cache_sentinel";
            r13 = Reflect.apply(r13, r26, [r24]);
            if (r15 === r13) { block = 622; continue; }
            r26 = r8[0];
            block = 666; continue;
          case 622:
            r13 = H.scope(r18);
            r15 = r20[2];
            r28 = r15.default;
            r15 = make35787(r13);
            r15 = Reflect.apply(r28, r2, [r15]);
            r13[0] = r15;
            r13 = make35788(r13);
            r0 = 0;
            r8[r0] = r13;
            r26 = r13;
          case 666:
            r18[7] = r26;
            r15 = r8[1];
            r28 = H.globalValue("Symbol");
            r13 = r28.for;
            r13 = Reflect.apply(r13, r28, [r24]);
            if (r15 === r13) { block = 700; continue; }
            r13 = r8[1];
            block = 745; continue;
          case 700:
            r15 = H.scope(r18);
            r28 = r20[2];
            r31 = r28.default;
            r28 = make35789(r15);
            r28 = Reflect.apply(r31, r2, [r28]);
            r15[0] = r28;
            r15 = make35790(r15);
            r0 = 1;
            r8[r0] = r15;
            r13 = r15;
          case 745:
            r18[8] = r13;
            r13 = r8[2];
            r15 = H.globalValue("Symbol");
            r12 = r15.for;
            r12 = Reflect.apply(r12, r15, [r24]);
            if (r13 === r12) { block = 783; continue; }
            r15 = r8[2];
            r13 = r8[3];
            block = 816; continue;
          case 783:
            r12 = make30266(r18);
            r24 = [];
            r24[0] = r26;
            r0 = 2;
            r8[r0] = r12;
            r0 = 3;
            r8[r0] = r24;
            r13 = r24;
            r15 = r12;
          case 816:
            r12 = r11.useEffect;
            r12 = Reflect.apply(r12, r2, [r15, r13]);
            r12 = r8[4];
            if (!(r12 === r17)) { block = 841; continue; }
            r13 = r8[5];
            block = 863; continue;
          case 841:
            r12 = make30267(r18);
            r0 = 4;
            r8[r0] = r17;
            r0 = 5;
            r8[r0] = r12;
            r13 = r12;
          case 863:
            r12 = r8[6];
            if (!(r12 === r17)) { block = 885; continue; }
            r12 = r8[7];
            if (!(r12 === r22)) { block = 885; continue; }
            r12 = r8[8];
            block = 921; continue;
          case 885:
            r15 = [];
            r15[0] = r22;
            r15[1] = r17;
            r0 = 6;
            r8[r0] = r17;
            r0 = 7;
            r8[r0] = r22;
            r0 = 8;
            r8[r0] = r15;
            r12 = r15;
          case 921:
            r11 = r11.useEffect;
            r11 = Reflect.apply(r11, r2, [r13, r12]);
            r7 = r7.fetchedAt;
            if (r7) { block = 943; continue; }
            r7 = 0;
          case 943:
            r0 = 0;
            r7 = r7 === r0;
            if (!r7) { block = 955; continue; }
            r7 = !r30;
          case 955:
            if (!r7) { block = 961; continue; }
            r7 = r9;
          case 961:
            r9 = r6[15];
            r9 = Reflect.apply(r16, r2, [r9]);
            r11 = r9.GestureDetector;
            r9 = r20[5];
            r15 = r9.default;
            r9 = r8[9];
            if (!(r9 === r25)) { block = 999; continue; }
            r13 = r8[10];
            block = 1025; continue;
          case 999:
            r9 = "drawer.announcements.title";
            r9 = Reflect.apply(r25, r2, [r9]);
            r1 = 9;
            r8[r1] = r25;
            r1 = 10;
            r8[r1] = r9;
            r13 = r9;
          case 1025:
            r9 = r22.length;
            if (r9 > r0) { block = 1299; continue; }
            r9 = r20[7];
            r17 = r9.jsx;
            if (r7) { block = 1186; continue; }
            r7 = r20[4];
            r12 = r7.View;
            r7 = {style: null, children: null};
            r31 = r20[9];
            r24 = r31.empty;
            r7.style = r24;
            r28 = r9.jsx;
            r24 = r20[6];
            r26 = r24.default;
            r24 = {style: null, children: null};
            r32 = r31.emptyText;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r33 = r27.textMuted;
            r32.color = r33;
            r31[1] = r32;
            r24.style = r31;
            if (r30) { block = 1152; continue; }
            r30 = "drawer.announcements.empty";
            r30 = Reflect.apply(r25, r2, [r30]);
            block = 1161; continue;
          case 1152:
            r31 = "common.loading";
            r30 = Reflect.apply(r25, r2, [r31]);
          case 1161:
            r24.children = r30;
            r24 = Reflect.apply(r28, r2, [r26, r24]);
            r7.children = r24;
            r12 = Reflect.apply(r17, r2, [r12, r7]);
            r7 = r9;
            block = 1294; continue;
          case 1186:
            r6 = r6[17];
            r6 = Reflect.apply(r16, r2, [r6]);
            r16 = r6.FailureView;
            r6 = {size: "page", tone: "info", title: null, message: null, actions: null};
            r24 = "misc.announcements.readFailed";
            r24 = Reflect.apply(r25, r2, [r24]);
            r6.title = r24;
            r24 = "misc.announcements.readFailedHint";
            r24 = Reflect.apply(r25, r2, [r24]);
            r6.message = r24;
            r24 = {label: null, busy: null, onPress: null};
            r26 = "common.retry";
            r26 = Reflect.apply(r25, r2, [r26]);
            r24.label = r26;
            r24.busy = r21;
            r21 = make30270(r18);
            r24.onPress = r21;
            r21 = [];
            r21[0] = r24;
            r6.actions = r21;
            r12 = Reflect.apply(r17, r2, [r16, r6]);
            r7 = r9;
          case 1294:
            block = 1514; continue;
          case 1299:
            r9 = r20[7];
            r17 = r9.jsxs;
            r21 = r20[4];
            r16 = r21.ScrollView;
            r6 = {contentContainerStyle: null, showsVerticalScrollIndicator: false, refreshControl: null, children: null};
            r24 = r20[9];
            r26 = r24.list;
            r6.contentContainerStyle = r26;
            r28 = r9.jsx;
            r26 = r21.RefreshControl;
            r21 = {refreshing: null, onRefresh: null};
            r21.refreshing = r29;
            r29 = make30268(r18);
            r21.onRefresh = r29;
            r21 = Reflect.apply(r28, r2, [r26, r21]);
            r6.refreshControl = r21;
            r21 = r22.map;
            r18 = make30269(r18);
            r21 = Reflect.apply(r21, r22, [r18]);
            r18 = [];
            r18[0] = r21;
            r19 = null;
            if (!r23) { block = 1497; continue; }
            r22 = r9.jsx;
            r20 = r20[6];
            r21 = r20.default;
            r20 = {style: null, children: null};
            r26 = r24.lastRead;
            r24 = [];
            r24[0] = r26;
            r26 = {color: null};
            r27 = r27.textMuted;
            r26.color = r27;
            r24[1] = r26;
            r20.style = r24;
            r24 = {time: null};
            r24.time = r23;
            r23 = "misc.announcements.lastRead";
            r23 = Reflect.apply(r25, r2, [r23, r24]);
            r20.children = r23;
            r19 = Reflect.apply(r22, r2, [r21, r20]);
          case 1497:
            r18[1] = r19;
            r6.children = r18;
            r12 = Reflect.apply(r17, r2, [r16, r6]);
            r7 = r9;
          case 1514:
            r6 = r8[11];
            if (!(r6 === r15)) { block = 1552; continue; }
            r6 = r8[12];
            if (!(r6 === r14)) { block = 1552; continue; }
            r6 = r8[13];
            if (!(r6 === r13)) { block = 1552; continue; }
            r6 = r8[14];
            if (!(r6 === r12)) { block = 1552; continue; }
            r9 = r8[15];
            block = 1623; continue;
          case 1552:
            r16 = r7.jsx;
            r6 = {title: null, onBack: null, children: null};
            r6.title = r13;
            r6.onBack = r14;
            r6.children = r12;
            r6 = Reflect.apply(r16, r2, [r15, r6]);
            r0 = 11;
            r8[r0] = r15;
            r0 = 12;
            r8[r0] = r14;
            r0 = 13;
            r8[r0] = r13;
            r0 = 14;
            r8[r0] = r12;
            r0 = 15;
            r8[r0] = r6;
            r9 = r6;
          case 1623:
            r6 = r8[16];
            if (!(r6 === r11)) { block = 1653; continue; }
            r6 = r8[17];
            if (!(r6 === r10)) { block = 1653; continue; }
            r6 = r8[18];
            if (!(r6 === r9)) { block = 1653; continue; }
            r6 = r8[19];
            block = 1709; continue;
          case 1653:
            r12 = r7.jsx;
            r7 = {gesture: null, children: null};
            r7.gesture = r10;
            r7.children = r9;
            r7 = Reflect.apply(r12, r2, [r11, r7]);
            r0 = 16;
            r8[r0] = r11;
            r0 = 17;
            r8[r0] = r10;
            r0 = 18;
            r8[r0] = r9;
            r0 = 19;
            r8[r0] = r7;
            r6 = r7;
          case 1709:
            return r6;
        }
      }
    }, env);
  }

  // F30266 · t3
  function make30266(env) {
    return H.capture(function t3() {
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  // F30267 · t5
  function make30267(env) {
    return H.capture(function t5() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_markAnnouncementsRead = value4.markAnnouncementsRead;
      const value5 = env[2];
      get_markAnnouncementsRead(value5);
      return void 0;
    }, env);
  }

  // F30268 · onRefresh
  function make30268(env) {
    return H.capture(function onRefresh() {
      const value = env[8];
      value();
      return void 0;
    }, env);
  }

  // F30269
  function make30269(env) {
    return H.capture(function fn30269(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r13 = env;
      r2 = arg1;
      r7 = env.p;
      r4 = r7[8];
      r3 = r2.published_at;
      r0 = void 0;
      r20 = Reflect.apply(r4, r0, [r3]);
      r4 = r7[0];
      r3 = r7[1];
      r5 = r3[16];
      r5 = Reflect.apply(r4, r0, [r5]);
      r8 = r5.pickLocalizedText;
      r6 = r2.title;
      r5 = r13[0];
      r17 = Reflect.apply(r8, r0, [r6, r5]);
      r3 = r3[16];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.pickLocalizedText;
      r3 = r2.body;
      r11 = Reflect.apply(r4, r0, [r3, r5]);
      if (!(r17)) {
        r1 = null;
        return r1;
      }
      r9 = r7[7];
      r5 = r9.jsxs;
      r6 = r7[4];
      r4 = r6.View;
      r3 = {style: null, children: null};
      r12 = r7[9];
      r10 = r12.card;
      r8 = [];
      r8[0] = r10;
      r10 = {backgroundColor: null};
      r14 = r13[1];
      r13 = r14.surface;
      r10.backgroundColor = r13;
      r8[1] = r10;
      r3.style = r8;
      r13 = r9.jsxs;
      r10 = r6.View;
      r6 = {style: null, children: null};
      r8 = r12.head;
      r6.style = r8;
      r16 = r9.jsx;
      r8 = r7[6];
      r15 = r8.default;
      r7 = {style: null, children: null};
      r19 = r12.title;
      r18 = [];
      r18[0] = r19;
      r19 = {color: null};
      r21 = r14.text;
      r19.color = r21;
      r18[1] = r19;
      r7.style = r18;
      r7.children = r17;
      r7 = Reflect.apply(r16, r0, [r15, r7]);
      r15 = [];
      r15[0] = r7;
      r16 = null;
      if (r20) {
        r19 = r9.jsx;
        r18 = r8.default;
        r17 = {style: null, children: null};
        r22 = r12.time;
        r21 = [];
        r21[0] = r22;
        r22 = {color: null};
        r23 = r14.textMuted;
        r22.color = r23;
        r21[1] = r22;
        r17.style = r21;
        r17.children = r20;
        r16 = Reflect.apply(r19, r0, [r18, r17]);
      }
      r15[1] = r16;
      r6.children = r15;
      r10 = Reflect.apply(r13, r0, [r10, r6]);
      r6 = [];
      r6[0] = r10;
      r7 = null;
      if (r11) {
        r10 = r9.jsx;
        r9 = r8.default;
        r8 = {style: null, children: null};
        r13 = r12.body;
        r12 = [];
        r12[0] = r13;
        r13 = {color: null};
        r14 = r14.textSecondary;
        r13.color = r14;
        r12[1] = r13;
        r8.style = r12;
        r8.children = r11;
        r7 = Reflect.apply(r10, r0, [r9, r8]);
      }
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.id;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F30270 · onPress
  function make30270(env) {
    return H.capture(function onPress() {
      const value = env[6];
      const value2 = env[7];
      return value(value2);
    }, env);
  }

  // F35787
  function make35787(env) {
    return H.capture(function fn35787() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38026(scope));
    }, env);
  }

  // F35788 · t1
  function make35788(env) {
    return H.capture(function t1() {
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

  // F35789
  function make35789(env) {
    return H.capture(function fn35789() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make38027(scope));
    }, env);
  }

  // F35790 · t2
  function make35790(env) {
    return H.capture(function t2() {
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

  // F38026 · ?anon_0_
  function make38026(env) {
    return H.capture(function fn38026() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 346; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 309; continue; }
              handler = 298;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 163; continue; }
              r5 = 1;
              if (r3 === r5) { block = 154; continue; }
              if (r3 === r4) { block = 135; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r7 = r7.p;
              r10 = r7[5];
              r8 = r5[0];
              r8 = !r8;
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r7[3];
              r7 = false;
              r7 = Reflect.apply(r8, r9, [r7]);
              r7 = r5[0];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 135:
              handler = 298;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 154:
              handler = 298;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 163:
              handler = 298;
              r5 = 1;
              if (r3 === r5) { block = 289; continue; }
              if (r3 === r4) { block = 270; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9 = r7.p;
              r10 = r9[3];
              r9 = true;
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[14];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.refreshAnnouncements;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 270:
              handler = 298;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 289:
              handler = 298;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 298:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 309:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 344; continue; }
              if (r3 === r4) { block = 332; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 332:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 344:
              handler = -1;
              throw r0;
            case 346:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38027 · ?anon_0_
  function make38027(env) {
    return H.capture(function fn38027() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 281; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 244; continue; }
              handler = 233;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 135; continue; }
              r5 = 1;
              if (r3 === r5) { block = 126; continue; }
              if (r3 === r4) { block = 107; continue; }
              r5 = r1[0];
              r5 = r5.p;
              r8 = r5[4];
              r7 = false;
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 107:
              handler = 233;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 126:
              handler = 233;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 135:
              handler = 233;
              r5 = 1;
              if (r3 === r5) { block = 224; continue; }
              if (r3 === r4) { block = 205; continue; }
              r7 = env.p;
              r1[0] = r7;
              r7 = r7.p;
              r10 = r7[4];
              r9 = true;
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[7];
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 205:
              handler = 233;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 224:
              handler = 233;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 233:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 244:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 279; continue; }
              if (r3 === r4) { block = 267; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 267:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 279:
              handler = -1;
              throw r0;
            case 281:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make3006(void 0);
};
