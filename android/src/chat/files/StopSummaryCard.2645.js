// Metro 2645 · StopSummaryCard
module.exports = function(H) {
  // F2646
  function make2646(env) {
    return H.capture(function module2645(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make17776(scope);
      scope[8] = make17777(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17778(scope);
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
      const value13 = {card: null, header: null, headerTitle: null, section: null, sectionTitle: null, item: null, toggleHit: null, toggle: null, meta: null, closing: null, footer: null};
      const value14 = {marginBottom: 16, borderRadius: 16, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 14, paddingVertical: 12, gap: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value14.borderWidth = get_hairlineWidth;
      value13.card = value14;
      const value15 = {flexDirection: "row", alignItems: "center", gap: 6};
      value13.header = value15;
      const value16 = {fontSize: 14, lineHeight: 20, fontWeight: "600"};
      value13.headerTitle = value16;
      const value17 = {gap: 2};
      value13.section = value17;
      const value18 = {fontSize: 12, lineHeight: 18, fontWeight: "600"};
      value13.sectionTitle = value18;
      const value19 = {fontSize: 13, lineHeight: 20};
      value13.item = value19;
      const value20 = {alignSelf: "flex-start"};
      value13.toggleHit = value20;
      const value21 = {fontSize: 12, lineHeight: 18, fontWeight: "600"};
      value13.toggle = value21;
      const value22 = {fontSize: 12, lineHeight: 18};
      value13.meta = value22;
      const value23 = {fontSize: 13, lineHeight: 20};
      value13.closing = value23;
      const value24 = {flexDirection: "row", alignItems: "center", gap: 10, marginTop: 2};
      value13.footer = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[9] = value25;
      return void 0;
    }, env);
  }

  // F17776 · Section
  function make17776(env) {
    return H.capture(function Section(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r18 = H.scope(env);
            r5 = arg1;
            r21 = r12[0];
            r20 = r12[1];
            r4 = r20[7];
            r1 = void 0;
            r4 = Reflect.apply(r21, r1, [r4]);
            r4 = r4.c;
            r0 = 26;
            r6 = Reflect.apply(r4, r1, [r0]);
            r7 = r5.title;
            r18[0] = r7;
            r4 = r5.items;
            r15 = r5.color;
            r18[1] = r15;
            r13 = r5.colors;
            r5 = r20[8];
            r5 = Reflect.apply(r21, r1, [r5]);
            r5 = r5.useT;
            r5 = Reflect.apply(r5, r1, []);
            r8 = r12[2];
            r8 = r8.useState;
            r2 = false;
            r9 = Reflect.apply(r8, r1, [r2]);
            r10 = r9;
            r8 = H.begin(r10);
            r9 = r10;
            step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
            r11 = r8;
            r2 = r11 === r1;
            r11 = void 0;
            if (r2) { block = 131; continue; }
            r11 = r9;
          case 131:
            r9 = void 0;
            if (r2) { block = 161; continue; }
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r14 = r8;
            r3 = r14 === r1;
            r9 = void 0;
            r2 = r3;
            if (r3) { block = 161; continue; }
            r9 = r10;
            r2 = r3;
          case 161:
            r18[2] = r9;
            if (r2) { block = 171; continue; }
            H.close(r8, false);
          case 171:
            r8 = r4.length;
            r0 = 0;
            if (r8 === r0) { block = 1057; continue; }
            r9 = r4.length;
            r8 = r20[9];
            r8 = Reflect.apply(r21, r1, [r8]);
            r8 = r8.STOP_SECTION_COLLAPSED;
            r2 = r9 > r8;
            r8 = r6[0];
            if (!(r8 === r11)) { block = 239; continue; }
            r8 = r6[1];
            if (!(r8 === r2)) { block = 239; continue; }
            r8 = r6[2];
            if (!(r8 === r4)) { block = 239; continue; }
            r14 = r6[3];
            block = 305; continue;
          case 239:
            r8 = r4;
            if (!r2) { block = 277; continue; }
            r8 = r4;
            if (r11) { block = 277; continue; }
            r10 = r4.slice;
            r9 = r20[9];
            r9 = Reflect.apply(r21, r1, [r9]);
            r9 = r9.STOP_SECTION_COLLAPSED;
            r8 = Reflect.apply(r10, r4, [r0, r9]);
          case 277:
            r6[r0] = r11;
            r0 = 1;
            r6[r0] = r2;
            r0 = 2;
            r6[r0] = r4;
            r0 = 3;
            r6[r0] = r8;
            r14 = r8;
          case 305:
            r8 = r4.length;
            r4 = r20[9];
            r4 = Reflect.apply(r21, r1, [r4]);
            r4 = r4.STOP_SECTION_COLLAPSED;
            r10 = r8 - r4;
            r8 = r6[4];
            r4 = r13.textMuted;
            if (!(r8 === r4)) { block = 348; continue; }
            r8 = r6[5];
            block = 407; continue;
          case 348:
            r4 = r12[9];
            r9 = r4.sectionTitle;
            r4 = [];
            r4[0] = r9;
            r9 = {color: null};
            r16 = r13.textMuted;
            r9.color = r16;
            r4[1] = r9;
            r9 = r13.textMuted;
            r0 = 4;
            r6[r0] = r9;
            r0 = 5;
            r6[r0] = r4;
            r8 = r4;
          case 407:
            r4 = r6[6];
            if (!(r4 === r8)) { block = 429; continue; }
            r4 = r6[7];
            if (!(r4 === r7)) { block = 429; continue; }
            r9 = r6[8];
            block = 491; continue;
          case 429:
            r4 = r12[6];
            r17 = r4.jsx;
            r4 = r12[5];
            r16 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r8;
            r4.children = r7;
            r4 = Reflect.apply(r17, r1, [r16, r4]);
            r0 = 6;
            r6[r0] = r8;
            r0 = 7;
            r6[r0] = r7;
            r0 = 8;
            r6[r0] = r4;
            r9 = r4;
          case 491:
            r4 = r6[9];
            if (!(r4 === r15)) { block = 521; continue; }
            r4 = r6[10];
            if (!(r4 === r14)) { block = 521; continue; }
            r4 = r6[11];
            if (!(r4 === r7)) { block = 521; continue; }
            r8 = r6[12];
            block = 613; continue;
          case 521:
            r4 = r6[13];
            if (!(r4 === r15)) { block = 543; continue; }
            r4 = r6[14];
            if (!(r4 === r7)) { block = 543; continue; }
            r16 = r6[15];
            block = 572; continue;
          case 543:
            r4 = make28228(r18);
            r0 = 13;
            r6[r0] = r15;
            r0 = 14;
            r6[r0] = r7;
            r0 = 15;
            r6[r0] = r4;
            r16 = r4;
          case 572:
            r4 = r14.map;
            r4 = Reflect.apply(r4, r14, [r16]);
            r0 = 9;
            r6[r0] = r15;
            r0 = 10;
            r6[r0] = r14;
            r0 = 11;
            r6[r0] = r7;
            r0 = 12;
            r6[r0] = r4;
            r8 = r4;
          case 613:
            r7 = r6[16];
            r4 = r13.accent;
            if (!(r7 === r4)) { block = 667; continue; }
            r4 = r6[17];
            if (!(r4 === r11)) { block = 667; continue; }
            r4 = r6[18];
            if (!(r4 === r2)) { block = 667; continue; }
            r4 = r6[19];
            if (!(r4 === r10)) { block = 667; continue; }
            r4 = r6[20];
            if (!(r4 === r5)) { block = 667; continue; }
            r7 = r6[21];
            block = 930; continue;
          case 667:
            r4 = null;
            if (!r2) { block = 880; continue; }
            r17 = r12[6];
            r16 = r17.jsx;
            r14 = r12[3];
            r15 = r14.Pressable;
            r14 = {onPress: null, accessibilityRole: "button", accessibilityState: null, style: null, hitSlop: 6, children: null};
            r18 = make28229(r18);
            r14.onPress = r18;
            r18 = {expanded: null};
            r18.expanded = r11;
            r14.accessibilityState = r18;
            r22 = r12[9];
            r18 = r22.toggleHit;
            r14.style = r18;
            r19 = r17.jsx;
            r17 = r12[5];
            r18 = r17.default;
            r17 = {style: null, children: null};
            r23 = r22.toggle;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r13.accent;
            r23.color = r24;
            r22[1] = r23;
            r17.style = r22;
            r20 = r20[9];
            r20 = Reflect.apply(r21, r1, [r20]);
            r22 = r20.stopSummaryLabelKey;
            if (r11) { block = 844; continue; }
            r20 = "expandSection";
            r21 = Reflect.apply(r22, r1, [r20]);
            r20 = {count: null};
            r20.count = r10;
            r20 = Reflect.apply(r5, r1, [r21, r20]);
            block = 860; continue;
          case 844:
            r21 = "collapseSection";
            r21 = Reflect.apply(r22, r1, [r21]);
            r20 = Reflect.apply(r5, r1, [r21]);
          case 860:
            r17.children = r20;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            r14.children = r17;
            r4 = Reflect.apply(r16, r1, [r15, r14]);
          case 880:
            r13 = r13.accent;
            r0 = 16;
            r6[r0] = r13;
            r0 = 17;
            r6[r0] = r11;
            r0 = 18;
            r6[r0] = r2;
            r0 = 19;
            r6[r0] = r10;
            r0 = 20;
            r6[r0] = r5;
            r0 = 21;
            r6[r0] = r4;
            r7 = r4;
          case 930:
            r4 = r6[22];
            if (!(r4 === r9)) { block = 960; continue; }
            r4 = r6[23];
            if (!(r4 === r8)) { block = 960; continue; }
            r4 = r6[24];
            if (!(r4 === r7)) { block = 960; continue; }
            r4 = r6[25];
            block = 1055; continue;
          case 960:
            r5 = r12[6];
            r11 = r5.jsxs;
            r5 = r12[3];
            r10 = r5.View;
            r5 = {style: null, children: null};
            r12 = r12[9];
            r12 = r12.section;
            r5.style = r12;
            r12 = [];
            r12[0] = r9;
            r12[1] = r8;
            r12[2] = r7;
            r5.children = r12;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 22;
            r6[r0] = r9;
            r0 = 23;
            r6[r0] = r8;
            r0 = 24;
            r6[r0] = r7;
            r0 = 25;
            r6[r0] = r5;
            r4 = r5;
          case 1055:
            return r4;
          case 1057:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F17777 · _temp
  function make17777(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F17778 · StopSummaryCard
  function make17778(env) {
    return H.capture(function StopSummaryCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r24 = r4[0];
            r21 = r4[1];
            r5 = r21[7];
            r1 = void 0;
            r5 = Reflect.apply(r24, r1, [r5]);
            r5 = r5.c;
            r0 = 56;
            r5 = Reflect.apply(r5, r1, [r0]);
            r7 = r3.summary;
            r17 = r3.onResume;
            r6 = r3.resuming;
            r3 = r3.resumeDisabled;
            r15 = false;
            if (r6 === r1) { block = 76; continue; }
            r15 = r6;
          case 76:
            r16 = false;
            if (r3 === r1) { block = 85; continue; }
            r16 = r3;
          case 85:
            r3 = r21[10];
            r3 = Reflect.apply(r24, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r18 = r3.colors;
            r3 = r21[8];
            r3 = Reflect.apply(r24, r1, [r3]);
            r3 = r3.useT;
            r14 = Reflect.apply(r3, r1, []);
            r6 = r5[0];
            r3 = r7.saw;
            if (!(r6 === r3)) { block = 146; continue; }
            r10 = r5[1];
            block = 184; continue;
          case 146:
            r3 = r7.saw;
            r2 = null;
            if (!(r3 == r2)) { block = 162; continue; }
            r3 = [];
          case 162:
            r6 = r7.saw;
            r0 = 0;
            r5[r0] = r6;
            r0 = 1;
            r5[r0] = r3;
            r10 = r3;
          case 184:
            r6 = r5[2];
            r3 = r7.unfinished;
            if (!(r6 === r3)) { block = 204; continue; }
            r8 = r5[3];
            block = 243; continue;
          case 204:
            r3 = r7.unfinished;
            r2 = null;
            if (!(r3 == r2)) { block = 220; continue; }
            r3 = [];
          case 220:
            r6 = r7.unfinished;
            r0 = 2;
            r5[r0] = r6;
            r0 = 3;
            r5[r0] = r3;
            r8 = r3;
          case 243:
            r6 = r5[4];
            r3 = r18.border;
            if (!(r6 === r3)) { block = 275; continue; }
            r6 = r5[5];
            r3 = r18.cardBg;
            if (!(r6 === r3)) { block = 275; continue; }
            r6 = r5[6];
            block = 354; continue;
          case 275:
            r3 = r4[9];
            r9 = r3.card;
            r3 = [];
            r3[0] = r9;
            r9 = {backgroundColor: null, borderColor: null};
            r11 = r18.cardBg;
            r9.backgroundColor = r11;
            r11 = r18.border;
            r9.borderColor = r11;
            r3[1] = r9;
            r9 = r18.border;
            r0 = 4;
            r5[r0] = r9;
            r9 = r18.cardBg;
            r0 = 5;
            r5[r0] = r9;
            r0 = 6;
            r5[r0] = r3;
            r6 = r3;
          case 354:
            r9 = r5[7];
            r3 = r18.warn;
            if (!(r9 === r3)) { block = 374; continue; }
            r11 = r5[8];
            block = 447; continue;
          case 374:
            r3 = r4[6];
            r12 = r3.jsx;
            r3 = r21[11];
            r3 = Reflect.apply(r24, r1, [r3]);
            r9 = r3.IconStopSquare;
            r3 = {size: 16, color: null};
            r13 = r18.warn;
            r3.color = r13;
            r3 = Reflect.apply(r12, r1, [r9, r3]);
            r9 = r18.warn;
            r0 = 7;
            r5[r0] = r9;
            r0 = 8;
            r5[r0] = r3;
            r11 = r3;
          case 447:
            r9 = r5[9];
            r3 = r18.text;
            if (!(r9 === r3)) { block = 466; continue; }
            r13 = r5[10];
            block = 525; continue;
          case 466:
            r3 = r4[9];
            r9 = r3.headerTitle;
            r3 = [];
            r3[0] = r9;
            r9 = {color: null};
            r12 = r18.text;
            r9.color = r12;
            r3[1] = r9;
            r9 = r18.text;
            r0 = 9;
            r5[r0] = r9;
            r0 = 10;
            r5[r0] = r3;
            r13 = r3;
          case 525:
            r3 = r5[11];
            if (!(r3 === r14)) { block = 539; continue; }
            r12 = r5[12];
            block = 585; continue;
          case 539:
            r3 = r21[9];
            r3 = Reflect.apply(r24, r1, [r3]);
            r9 = r3.stopSummaryLabelKey;
            r3 = "title";
            r3 = Reflect.apply(r9, r1, [r3]);
            r3 = Reflect.apply(r14, r1, [r3]);
            r0 = 11;
            r5[r0] = r14;
            r0 = 12;
            r5[r0] = r3;
            r12 = r3;
          case 585:
            r3 = r5[13];
            if (!(r3 === r13)) { block = 607; continue; }
            r3 = r5[14];
            if (!(r3 === r12)) { block = 607; continue; }
            r9 = r5[15];
            block = 669; continue;
          case 607:
            r3 = r4[6];
            r20 = r3.jsx;
            r3 = r4[5];
            r19 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r13;
            r3.children = r12;
            r3 = Reflect.apply(r20, r1, [r19, r3]);
            r0 = 13;
            r5[r0] = r13;
            r0 = 14;
            r5[r0] = r12;
            r0 = 15;
            r5[r0] = r3;
            r9 = r3;
          case 669:
            r3 = r5[16];
            if (!(r3 === r11)) { block = 691; continue; }
            r3 = r5[17];
            if (!(r3 === r9)) { block = 691; continue; }
            r13 = r5[18];
            block = 775; continue;
          case 691:
            r3 = r4[6];
            r19 = r3.jsxs;
            r3 = r4[3];
            r12 = r3.View;
            r3 = {style: null, children: null};
            r20 = r4[9];
            r20 = r20.header;
            r3.style = r20;
            r20 = [];
            r20[0] = r11;
            r20[1] = r9;
            r3.children = r20;
            r3 = Reflect.apply(r19, r1, [r12, r3]);
            r0 = 16;
            r5[r0] = r11;
            r0 = 17;
            r5[r0] = r9;
            r0 = 18;
            r5[r0] = r3;
            r13 = r3;
          case 775:
            r3 = r5[19];
            if (!(r3 === r14)) { block = 789; continue; }
            r9 = r5[20];
            block = 837; continue;
          case 789:
            r3 = r21[9];
            r3 = Reflect.apply(r24, r1, [r3]);
            r11 = r3.stopSummaryLabelKey;
            r3 = "didTitle";
            r3 = Reflect.apply(r11, r1, [r3]);
            r3 = Reflect.apply(r14, r1, [r3]);
            r0 = 19;
            r5[r0] = r14;
            r0 = 20;
            r5[r0] = r3;
            r9 = r3;
          case 837:
            r3 = r5[21];
            if (!(r3 === r18)) { block = 873; continue; }
            r11 = r5[22];
            r3 = r7.did;
            if (!(r11 === r3)) { block = 873; continue; }
            r3 = r5[23];
            if (!(r3 === r9)) { block = 873; continue; }
            r12 = r5[24];
            block = 966; continue;
          case 873:
            r3 = r4[6];
            r19 = r3.jsx;
            r11 = r4[7];
            r3 = {title: null, items: null, color: null, colors: null};
            r3.title = r9;
            r20 = r7.did;
            r3.items = r20;
            r20 = r18.textSecondary;
            r3.color = r20;
            r3.colors = r18;
            r3 = Reflect.apply(r19, r1, [r11, r3]);
            r0 = 21;
            r5[r0] = r18;
            r11 = r7.did;
            r0 = 22;
            r5[r0] = r11;
            r0 = 23;
            r5[r0] = r9;
            r0 = 24;
            r5[r0] = r3;
            r12 = r3;
          case 966:
            r3 = r5[25];
            if (!(r3 === r14)) { block = 980; continue; }
            r9 = r5[26];
            block = 1028; continue;
          case 980:
            r3 = r21[9];
            r3 = Reflect.apply(r24, r1, [r3]);
            r11 = r3.stopSummaryLabelKey;
            r3 = "sawTitle";
            r3 = Reflect.apply(r11, r1, [r3]);
            r3 = Reflect.apply(r14, r1, [r3]);
            r0 = 25;
            r5[r0] = r14;
            r0 = 26;
            r5[r0] = r3;
            r9 = r3;
          case 1028:
            r3 = r5[27];
            if (!(r3 === r18)) { block = 1058; continue; }
            r3 = r5[28];
            if (!(r3 === r10)) { block = 1058; continue; }
            r3 = r5[29];
            if (!(r3 === r9)) { block = 1058; continue; }
            r11 = r5[30];
            block = 1139; continue;
          case 1058:
            r3 = r4[6];
            r20 = r3.jsx;
            r19 = r4[7];
            r3 = {title: null, items: null, color: null, colors: null};
            r3.title = r9;
            r3.items = r10;
            r22 = r18.textSecondary;
            r3.color = r22;
            r3.colors = r18;
            r3 = Reflect.apply(r20, r1, [r19, r3]);
            r0 = 27;
            r5[r0] = r18;
            r0 = 28;
            r5[r0] = r10;
            r0 = 29;
            r5[r0] = r9;
            r0 = 30;
            r5[r0] = r3;
            r11 = r3;
          case 1139:
            r3 = r5[31];
            if (!(r3 === r18)) { block = 1172; continue; }
            r3 = r5[32];
            if (!(r3 === r14)) { block = 1172; continue; }
            r3 = r5[33];
            if (!(r3 === r8)) { block = 1172; continue; }
            r10 = r5[34];
            block = 1301; continue;
          case 1172:
            r3 = r8.length;
            r0 = 0;
            r2 = r3 > r0;
            r3 = null;
            if (!r2) { block = 1270; continue; }
            r9 = r4[6];
            r20 = r9.jsx;
            r19 = r4[7];
            r9 = {title: null, items: null, color: null, colors: null};
            r22 = r21[9];
            r22 = Reflect.apply(r24, r1, [r22]);
            r23 = r22.stopSummaryLabelKey;
            r22 = "unfinishedTitle";
            r22 = Reflect.apply(r23, r1, [r22]);
            r22 = Reflect.apply(r14, r1, [r22]);
            r9.title = r22;
            r9.items = r8;
            r22 = r18.warn;
            r9.color = r22;
            r9.colors = r18;
            r3 = Reflect.apply(r20, r1, [r19, r9]);
          case 1270:
            r0 = 31;
            r5[r0] = r18;
            r0 = 32;
            r5[r0] = r14;
            r0 = 33;
            r5[r0] = r8;
            r0 = 34;
            r5[r0] = r3;
            r10 = r3;
          case 1301:
            r8 = r5[35];
            r3 = r18.textMuted;
            if (!(r8 === r3)) { block = 1345; continue; }
            r8 = r5[36];
            r3 = r7.outboundCount;
            if (!(r8 === r3)) { block = 1345; continue; }
            r3 = r5[37];
            if (!(r3 === r14)) { block = 1345; continue; }
            r9 = r5[38];
            block = 1505; continue;
          case 1345:
            r8 = r7.outboundCount;
            r3 = null;
            if (!(typeof r8 === "number")) { block = 1463; continue; }
            r8 = r4[6];
            r20 = r8.jsx;
            r8 = r4[5];
            r19 = r8.default;
            r8 = {style: null, children: null};
            r22 = r4[9];
            r23 = r22.meta;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r25 = r18.textMuted;
            r23.color = r25;
            r22[1] = r23;
            r8.style = r22;
            r22 = r21[9];
            r22 = Reflect.apply(r24, r1, [r22]);
            r23 = r22.stopOutboundLabel;
            r22 = r7.outboundCount;
            r22 = Reflect.apply(r23, r1, [r22, r14]);
            r8.children = r22;
            r3 = Reflect.apply(r20, r1, [r19, r8]);
          case 1463:
            r8 = r18.textMuted;
            r0 = 35;
            r5[r0] = r8;
            r8 = r7.outboundCount;
            r0 = 36;
            r5[r0] = r8;
            r0 = 37;
            r5[r0] = r14;
            r0 = 38;
            r5[r0] = r3;
            r9 = r3;
          case 1505:
            r8 = r5[39];
            r3 = r18.textSecondary;
            if (!(r8 === r3)) { block = 1541; continue; }
            r8 = r5[40];
            r3 = r7.closing;
            if (!(r8 === r3)) { block = 1541; continue; }
            r8 = r5[41];
            block = 1668; continue;
          case 1541:
            r19 = r7.closing;
            r3 = null;
            if (!r19) { block = 1633; continue; }
            r19 = r4[6];
            r22 = r19.jsx;
            r19 = r4[5];
            r20 = r19.default;
            r19 = {style: null, children: null};
            r23 = r4[9];
            r25 = r23.closing;
            r23 = [];
            r23[0] = r25;
            r25 = {color: null};
            r26 = r18.textSecondary;
            r25.color = r26;
            r23[1] = r25;
            r19.style = r23;
            r23 = r7.closing;
            r19.children = r23;
            r3 = Reflect.apply(r22, r1, [r20, r19]);
          case 1633:
            r18 = r18.textSecondary;
            r0 = 39;
            r5[r0] = r18;
            r7 = r7.closing;
            r0 = 40;
            r5[r0] = r7;
            r0 = 41;
            r5[r0] = r3;
            r8 = r3;
          case 1668:
            r3 = r5[42];
            if (!(r3 === r17)) { block = 1709; continue; }
            r3 = r5[43];
            if (!(r3 === r16)) { block = 1709; continue; }
            r3 = r5[44];
            if (!(r3 === r15)) { block = 1709; continue; }
            r3 = r5[45];
            if (!(r3 === r14)) { block = 1709; continue; }
            r7 = r5[46];
            block = 1888; continue;
          case 1709:
            r3 = null;
            if (r17 === r1) { block = 1850; continue; }
            r22 = r4[6];
            r20 = r22.jsx;
            r18 = r4[3];
            r19 = r18.View;
            r18 = {style: null, children: null};
            r23 = r4[9];
            r23 = r23.footer;
            r18.style = r23;
            r23 = r22.jsx;
            r22 = r4[4];
            r22 = r22.default;
            r21 = r21[9];
            r21 = Reflect.apply(r24, r1, [r21]);
            r25 = r21.stopSummaryLabelKey;
            r24 = "resume";
            if (!r15) { block = 1798; continue; }
            r24 = "resuming";
          case 1798:
            r21 = {variant: "primary", compact: true, title: null, onPress: null, loading: null, disabled: null};
            r24 = Reflect.apply(r25, r1, [r24]);
            r24 = Reflect.apply(r14, r1, [r24]);
            r21.title = r24;
            r21.onPress = r17;
            r21.loading = r15;
            r21.disabled = r16;
            r21 = Reflect.apply(r23, r1, [r22, r21]);
            r18.children = r21;
            r3 = Reflect.apply(r20, r1, [r19, r18]);
          case 1850:
            r0 = 42;
            r5[r0] = r17;
            r0 = 43;
            r5[r0] = r16;
            r0 = 44;
            r5[r0] = r15;
            r0 = 45;
            r5[r0] = r14;
            r0 = 46;
            r5[r0] = r3;
            r7 = r3;
          case 1888:
            r3 = r5[47];
            if (!(r3 === r13)) { block = 1961; continue; }
            r3 = r5[48];
            if (!(r3 === r12)) { block = 1961; continue; }
            r3 = r5[49];
            if (!(r3 === r11)) { block = 1961; continue; }
            r3 = r5[50];
            if (!(r3 === r10)) { block = 1961; continue; }
            r3 = r5[51];
            if (!(r3 === r9)) { block = 1961; continue; }
            r3 = r5[52];
            if (!(r3 === r8)) { block = 1961; continue; }
            r3 = r5[53];
            if (!(r3 === r7)) { block = 1961; continue; }
            r3 = r5[54];
            if (!(r3 === r6)) { block = 1961; continue; }
            r3 = r5[55];
            block = 2097; continue;
          case 1961:
            r14 = r4[6];
            r15 = r14.jsxs;
            r4 = r4[3];
            r14 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r6;
            r16 = [];
            r16[0] = r13;
            r16[1] = r12;
            r16[2] = r11;
            r16[3] = r10;
            r16[4] = r9;
            r16[5] = r8;
            r16[6] = r7;
            r4.children = r16;
            r4 = Reflect.apply(r15, r1, [r14, r4]);
            r0 = 47;
            r5[r0] = r13;
            r0 = 48;
            r5[r0] = r12;
            r0 = 49;
            r5[r0] = r11;
            r0 = 50;
            r5[r0] = r10;
            r0 = 51;
            r5[r0] = r9;
            r0 = 52;
            r5[r0] = r8;
            r0 = 53;
            r5[r0] = r7;
            r0 = 54;
            r5[r0] = r6;
            r0 = 55;
            r5[r0] = r4;
            r3 = r4;
          case 2097:
            return r3;
        }
      }
    }, env);
  }

  // F28228 · _t
  function make28228(env) {
    return H.capture(function _t(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[5];
      const get_default = value2.default;
      const value3 = {style: null, numberOfLines: 4, children: null};
      const value4 = get_p[9];
      const get_item = value4.item;
      const value5 = [];
      value5[0] = get_item;
      const value6 = {color: null};
      const value7 = env[1];
      value6.color = value7;
      value5[1] = value6;
      value3.style = value5;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value8 = Reflect.apply(get_concat, "· ", [arg1]);
      value3.children = value8;
      const value9 = env[0];
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value10 = Reflect.apply(get_concat2, "", [value9, "-", arg2]);
      return get_jsx(get_default, value3, value10);
    }, env);
  }

  // F28229 · onPress
  function make28229(env) {
    return H.capture(function onPress() {
      const value = env[2];
      const get_p = env.p;
      const value2 = get_p[8];
      return value(value2);
    }, env);
  }

  return make2646(void 0);
};
