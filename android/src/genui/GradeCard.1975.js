// Metro 1975 · GradeCard
module.exports = function(H) {
  // F1976
  function make1976(env) {
    return H.capture(function module1975(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = H.scope(env);
      r3 = metroRequire;
      r2[0] = r3;
      r5 = exports;
      r1 = dependencies;
      r2[1] = r1;
      r4 = make13846(r2);
      r2[5] = r4;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r4 = make13847(r2);
      r5.default = r4;
      r4 = r1[0];
      r0 = void 0;
      r6 = Reflect.apply(r3, r0, [r4]);
      r5 = r6.default;
      r4 = r1[1];
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = Reflect.apply(r5, r6, [r4]);
      r4 = r1[2];
      r6 = Reflect.apply(r3, r0, [r4]);
      r2[2] = r6;
      r4 = r1[0];
      r7 = Reflect.apply(r3, r0, [r4]);
      r5 = r7.default;
      r4 = r1[3];
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = Reflect.apply(r5, r7, [r4]);
      r2[3] = r4;
      r1 = r1[4];
      r1 = Reflect.apply(r3, r0, [r1]);
      r2[4] = r1;
      r4 = r6.StyleSheet;
      r3 = r4.create;
      r1 = {card: null, header: null, leading: null, body: null, title: null, subtitle: null, lines: null, line: null, lineHead: null, markFixed: null, markRow: null, verdict: null, step: null, lineText: null, note: null, next: null, sectionTitle: null, nextText: null};
      r5 = {marginBottom: 16, borderRadius: 16, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 10, paddingVertical: 8, gap: 8};
      r7 = r6.StyleSheet;
      r7 = r7.hairlineWidth;
      r5.borderWidth = r7;
      r1.card = r5;
      r5 = {flexDirection: "row", alignItems: "center", gap: 10};
      r1.header = r5;
      r5 = {width: 40, height: 40, borderRadius: 10, borderWidth: null, alignItems: "center", justifyContent: "center"};
      r6 = r6.StyleSheet;
      r6 = r6.hairlineWidth;
      r5.borderWidth = r6;
      r1.leading = r5;
      r5 = {flex: 1, minWidth: 0};
      r1.body = r5;
      r5 = {fontSize: 13, lineHeight: 20, fontWeight: "500"};
      r1.title = r5;
      r5 = {fontSize: 10, lineHeight: 16};
      r1.subtitle = r5;
      r5 = {gap: 6};
      r1.lines = r5;
      r5 = {gap: 2};
      r1.line = r5;
      r5 = {flexDirection: "row", alignItems: "center", gap: 6};
      r1.lineHead = r5;
      r5 = {flexShrink: 0};
      r1.markFixed = r5;
      r5 = {flexDirection: "row", alignItems: "center", gap: 4};
      r1.markRow = r5;
      r5 = {fontSize: 12, lineHeight: 18, fontWeight: "600"};
      r1.verdict = r5;
      r5 = {fontSize: 10, lineHeight: 16};
      r1.step = r5;
      r5 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 20};
      r1.lineText = r5;
      r5 = {fontSize: 12, lineHeight: 18};
      r1.note = r5;
      r5 = {gap: 2};
      r1.next = r5;
      r5 = {fontSize: 12, lineHeight: 18, fontWeight: "600"};
      r1.sectionTitle = r5;
      r5 = {fontSize: 13, lineHeight: 20};
      r1.nextText = r5;
      r1 = Reflect.apply(r3, r4, [r1]);
      r2[6] = r1;
      return r0;
    }, env);
  }

  // F13846 · GradeRow
  function make13846(env) {
    return H.capture(function GradeRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r3 = arg1;
            r12 = r9[0];
            r2 = r9[1];
            r4 = r2[5];
            r1 = void 0;
            r4 = Reflect.apply(r12, r1, [r4]);
            r4 = r4.c;
            r0 = 31;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r3.line;
            r3 = r3.tone;
            r5 = r2[6];
            r5 = Reflect.apply(r12, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r6 = r5.colors;
            r5 = r2[7];
            r5 = Reflect.apply(r12, r1, [r5]);
            r5 = r5.useT;
            r10 = Reflect.apply(r5, r1, []);
            r5 = r4[0];
            if (!(r5 === r7)) { block = 112; continue; }
            r5 = r4[1];
            if (!(r5 === r10)) { block = 112; continue; }
            r8 = r4[2];
            block = 156; continue;
          case 112:
            r5 = r2[8];
            r5 = Reflect.apply(r12, r1, [r5]);
            r5 = r5.gradeStepLabel;
            r5 = Reflect.apply(r5, r1, [r7, r10]);
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r10;
            r0 = 2;
            r4[r0] = r5;
            r8 = r5;
          case 156:
            r5 = r4[3];
            if (!(r5 === r3)) { block = 170; continue; }
            r11 = r4[4];
            block = 219; continue;
          case 170:
            r5 = r9[6];
            r13 = r5.verdict;
            r5 = [];
            r5[0] = r13;
            r13 = {color: null};
            r13.color = r3;
            r5[1] = r13;
            r0 = 3;
            r4[r0] = r3;
            r0 = 4;
            r4[r0] = r5;
            r11 = r5;
          case 219:
            r13 = r4[5];
            r5 = r7.verdict;
            if (!(r13 === r5)) { block = 247; continue; }
            r5 = r4[6];
            if (!(r5 === r10)) { block = 247; continue; }
            r5 = r4[7];
            block = 304; continue;
          case 247:
            r2 = r2[8];
            r2 = Reflect.apply(r12, r1, [r2]);
            r12 = r2.gradeVerdictLabel;
            r2 = r7.verdict;
            r2 = Reflect.apply(r12, r1, [r2, r10]);
            r12 = r7.verdict;
            r0 = 5;
            r4[r0] = r12;
            r0 = 6;
            r4[r0] = r10;
            r0 = 7;
            r4[r0] = r2;
            r5 = r2;
          case 304:
            r2 = r4[8];
            if (!(r2 === r11)) { block = 326; continue; }
            r2 = r4[9];
            if (!(r2 === r5)) { block = 326; continue; }
            r10 = r4[10];
            block = 388; continue;
          case 326:
            r2 = r9[4];
            r13 = r2.jsx;
            r2 = r9[3];
            r12 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r11;
            r2.children = r5;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            r0 = 8;
            r4[r0] = r11;
            r0 = 9;
            r4[r0] = r5;
            r0 = 10;
            r4[r0] = r2;
            r10 = r2;
          case 388:
            r5 = r4[11];
            r2 = r6.textMuted;
            if (!(r5 === r2)) { block = 415; continue; }
            r2 = r4[12];
            if (!(r2 === r8)) { block = 415; continue; }
            r5 = r4[13];
            block = 529; continue;
          case 415:
            r11 = "";
            r2 = null;
            if (r8 === r11) { block = 500; continue; }
            r11 = r9[4];
            r13 = r11.jsx;
            r11 = r9[3];
            r12 = r11.default;
            r11 = {style: null, children: null};
            r14 = r9[6];
            r15 = r14.step;
            r14 = [];
            r14[0] = r15;
            r15 = {color: null};
            r16 = r6.textMuted;
            r15.color = r16;
            r14[1] = r15;
            r11.style = r14;
            r11.children = r8;
            r2 = Reflect.apply(r13, r1, [r12, r11]);
          case 500:
            r11 = r6.textMuted;
            r0 = 11;
            r4[r0] = r11;
            r0 = 12;
            r4[r0] = r8;
            r0 = 13;
            r4[r0] = r2;
            r5 = r2;
          case 529:
            r2 = r4[14];
            if (!(r2 === r10)) { block = 551; continue; }
            r2 = r4[15];
            if (!(r2 === r5)) { block = 551; continue; }
            r8 = r4[16];
            block = 671; continue;
          case 551:
            r14 = r9[4];
            r12 = r14.jsx;
            r13 = r9[2];
            r11 = r13.View;
            r2 = {style: null, children: null};
            r16 = r9[6];
            r15 = r16.markFixed;
            r2.style = r15;
            r15 = r14.jsxs;
            r14 = r13.View;
            r13 = {style: null, children: null};
            r16 = r16.markRow;
            r13.style = r16;
            r16 = [];
            r16[0] = r10;
            r16[1] = r5;
            r13.children = r16;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r2.children = r13;
            r2 = Reflect.apply(r12, r1, [r11, r2]);
            r0 = 14;
            r4[r0] = r10;
            r0 = 15;
            r4[r0] = r5;
            r0 = 16;
            r4[r0] = r2;
            r8 = r2;
          case 671:
            r5 = r4[17];
            r2 = r6.text;
            if (!(r5 === r2)) { block = 690; continue; }
            r5 = r4[18];
            block = 749; continue;
          case 690:
            r2 = r9[6];
            r10 = r2.lineText;
            r2 = [];
            r2[0] = r10;
            r10 = {color: null};
            r11 = r6.text;
            r10.color = r11;
            r2[1] = r10;
            r6 = r6.text;
            r0 = 17;
            r4[r0] = r6;
            r0 = 18;
            r4[r0] = r2;
            r5 = r2;
          case 749:
            r6 = r4[19];
            r2 = r7.text;
            if (!(r6 === r2)) { block = 776; continue; }
            r2 = r4[20];
            if (!(r2 === r5)) { block = 776; continue; }
            r6 = r4[21];
            block = 852; continue;
          case 776:
            r2 = r9[4];
            r11 = r2.jsx;
            r2 = r9[3];
            r10 = r2.default;
            r2 = {style: null, numberOfLines: 3, children: null};
            r2.style = r5;
            r12 = r7.text;
            r2.children = r12;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r10 = r7.text;
            r0 = 19;
            r4[r0] = r10;
            r0 = 20;
            r4[r0] = r5;
            r0 = 21;
            r4[r0] = r2;
            r6 = r2;
          case 852:
            r2 = r4[22];
            if (!(r2 === r8)) { block = 874; continue; }
            r2 = r4[23];
            if (!(r2 === r6)) { block = 874; continue; }
            r5 = r4[24];
            block = 958; continue;
          case 874:
            r2 = r9[4];
            r11 = r2.jsxs;
            r2 = r9[2];
            r10 = r2.View;
            r2 = {style: null, children: null};
            r12 = r9[6];
            r12 = r12.lineHead;
            r2.style = r12;
            r12 = [];
            r12[0] = r8;
            r12[1] = r6;
            r2.children = r12;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r0 = 22;
            r4[r0] = r8;
            r0 = 23;
            r4[r0] = r6;
            r0 = 24;
            r4[r0] = r2;
            r5 = r2;
          case 958:
            r6 = r4[25];
            r2 = r7.note;
            if (!(r6 === r2)) { block = 986; continue; }
            r2 = r4[26];
            if (!(r2 === r3)) { block = 986; continue; }
            r6 = r4[27];
            block = 1108; continue;
          case 986:
            r8 = r7.note;
            r2 = null;
            if (r8 === r1) { block = 1078; continue; }
            r8 = r9[4];
            r11 = r8.jsx;
            r8 = r9[3];
            r10 = r8.default;
            r8 = {style: null, numberOfLines: 4, children: null};
            r12 = r9[6];
            r13 = r12.note;
            r12 = [];
            r12[0] = r13;
            r13 = {color: null};
            r13.color = r3;
            r12[1] = r13;
            r8.style = r12;
            r12 = r7.note;
            r8.children = r12;
            r2 = Reflect.apply(r11, r1, [r10, r8]);
          case 1078:
            r7 = r7.note;
            r0 = 25;
            r4[r0] = r7;
            r0 = 26;
            r4[r0] = r3;
            r0 = 27;
            r4[r0] = r2;
            r6 = r2;
          case 1108:
            r2 = r4[28];
            if (!(r2 === r6)) { block = 1130; continue; }
            r2 = r4[29];
            if (!(r2 === r5)) { block = 1130; continue; }
            r2 = r4[30];
            block = 1214; continue;
          case 1130:
            r3 = r9[4];
            r8 = r3.jsxs;
            r3 = r9[2];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[6];
            r9 = r9.line;
            r3.style = r9;
            r9 = [];
            r9[0] = r5;
            r9[1] = r6;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 28;
            r4[r0] = r6;
            r0 = 29;
            r4[r0] = r5;
            r0 = 30;
            r4[r0] = r3;
            r2 = r3;
          case 1214:
            return r2;
        }
      }
    }, env);
  }

  // F13847 · GradeCard
  function make13847(env) {
    return H.capture(function GradeCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = H.scope(env);
            r14 = r4[0];
            r3 = r4[1];
            r5 = r3[5];
            r1 = void 0;
            r5 = Reflect.apply(r14, r1, [r5]);
            r5 = r5.c;
            r0 = 62;
            r5 = Reflect.apply(r5, r1, [r0]);
            r6 = arg1;
            r6 = r6.view;
            r7 = r3[6];
            r7 = Reflect.apply(r14, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r10 = r7.colors;
            r8[0] = r10;
            r7 = r3[7];
            r7 = Reflect.apply(r14, r1, [r7]);
            r7 = r7.useT;
            r11 = Reflect.apply(r7, r1, []);
            r7 = r5[0];
            if (!(r7 === r11)) { block = 119; continue; }
            r9 = r5[1];
            r7 = r6.title;
            if (!(r9 === r7)) { block = 119; continue; }
            r15 = r5[2];
            block = 178; continue;
          case 119:
            r7 = r6.title;
            r2 = null;
            if (!(r7 == r2)) { block = 150; continue; }
            r9 = r3[8];
            r9 = Reflect.apply(r14, r1, [r9]);
            r9 = r9.gradeTitle;
            r7 = Reflect.apply(r9, r1, [r11]);
          case 150:
            r0 = 0;
            r5[r0] = r11;
            r9 = r6.title;
            r0 = 1;
            r5[r0] = r9;
            r0 = 2;
            r5[r0] = r7;
            r15 = r7;
          case 178:
            r9 = r5[3];
            r7 = r10.border;
            if (!(r9 === r7)) { block = 210; continue; }
            r9 = r5[4];
            r7 = r10.cardBg;
            if (!(r9 === r7)) { block = 210; continue; }
            r7 = r5[5];
            block = 289; continue;
          case 210:
            r9 = r4[6];
            r12 = r9.card;
            r9 = [];
            r9[0] = r12;
            r12 = {backgroundColor: null, borderColor: null};
            r13 = r10.cardBg;
            r12.backgroundColor = r13;
            r13 = r10.border;
            r12.borderColor = r13;
            r9[1] = r12;
            r12 = r10.border;
            r0 = 3;
            r5[r0] = r12;
            r12 = r10.cardBg;
            r0 = 4;
            r5[r0] = r12;
            r0 = 5;
            r5[r0] = r9;
            r7 = r9;
          case 289:
            r12 = r5[6];
            r9 = r10.border;
            if (!(r12 === r9)) { block = 308; continue; }
            r16 = r5[7];
            block = 367; continue;
          case 308:
            r9 = r4[6];
            r12 = r9.leading;
            r9 = [];
            r9[0] = r12;
            r12 = {borderColor: null};
            r13 = r10.border;
            r12.borderColor = r13;
            r9[1] = r12;
            r12 = r10.border;
            r0 = 6;
            r5[r0] = r12;
            r0 = 7;
            r5[r0] = r9;
            r16 = r9;
          case 367:
            r12 = r5[8];
            r9 = r10.textMuted;
            if (!(r12 === r9)) { block = 386; continue; }
            r12 = r5[9];
            block = 457; continue;
          case 386:
            r9 = r4[4];
            r17 = r9.jsx;
            r9 = r3[9];
            r9 = Reflect.apply(r14, r1, [r9]);
            r13 = r9.IconCheckOutline16;
            r9 = {size: 18, color: null};
            r18 = r10.textMuted;
            r9.color = r18;
            r9 = Reflect.apply(r17, r1, [r13, r9]);
            r13 = r10.textMuted;
            r0 = 8;
            r5[r0] = r13;
            r0 = 9;
            r5[r0] = r9;
            r12 = r9;
          case 457:
            r9 = r5[10];
            if (!(r9 === r16)) { block = 479; continue; }
            r9 = r5[11];
            if (!(r9 === r12)) { block = 479; continue; }
            r13 = r5[12];
            block = 541; continue;
          case 479:
            r9 = r4[4];
            r18 = r9.jsx;
            r9 = r4[2];
            r17 = r9.View;
            r9 = {style: null, children: null};
            r9.style = r16;
            r9.children = r12;
            r9 = Reflect.apply(r18, r1, [r17, r9]);
            r0 = 10;
            r5[r0] = r16;
            r0 = 11;
            r5[r0] = r12;
            r0 = 12;
            r5[r0] = r9;
            r13 = r9;
          case 541:
            r12 = r5[13];
            r9 = r10.text;
            if (!(r12 === r9)) { block = 560; continue; }
            r16 = r5[14];
            block = 618; continue;
          case 560:
            r9 = r4[6];
            r12 = r9.title;
            r9 = [];
            r9[0] = r12;
            r12 = {color: null};
            r17 = r10.text;
            r12.color = r17;
            r9[1] = r12;
            r12 = r10.text;
            r0 = 13;
            r5[r0] = r12;
            r0 = 14;
            r5[r0] = r9;
            r16 = r9;
          case 618:
            r9 = r5[15];
            if (!(r9 === r16)) { block = 640; continue; }
            r9 = r5[16];
            if (!(r9 === r15)) { block = 640; continue; }
            r12 = r5[17];
            block = 706; continue;
          case 640:
            r9 = r4[4];
            r18 = r9.jsx;
            r9 = r4[3];
            r17 = r9.default;
            r9 = {style: null, numberOfLines: 2, children: null};
            r9.style = r16;
            r9.children = r15;
            r9 = Reflect.apply(r18, r1, [r17, r9]);
            r0 = 15;
            r5[r0] = r16;
            r0 = 16;
            r5[r0] = r15;
            r0 = 17;
            r5[r0] = r9;
            r12 = r9;
          case 706:
            r15 = r5[18];
            r9 = r10.textMuted;
            if (!(r15 === r9)) { block = 725; continue; }
            r17 = r5[19];
            block = 784; continue;
          case 725:
            r9 = r4[6];
            r15 = r9.subtitle;
            r9 = [];
            r9[0] = r15;
            r15 = {color: null};
            r16 = r10.textMuted;
            r15.color = r16;
            r9[1] = r15;
            r15 = r10.textMuted;
            r0 = 18;
            r5[r0] = r15;
            r0 = 19;
            r5[r0] = r9;
            r17 = r9;
          case 784:
            r9 = r5[20];
            if (!(r9 === r11)) { block = 798; continue; }
            r15 = r5[21];
            block = 835; continue;
          case 798:
            r9 = r3[8];
            r9 = Reflect.apply(r14, r1, [r9]);
            r9 = r9.gradeSubtitle;
            r9 = Reflect.apply(r9, r1, [r11]);
            r0 = 20;
            r5[r0] = r11;
            r0 = 21;
            r5[r0] = r9;
            r15 = r9;
          case 835:
            r9 = r5[22];
            if (!(r9 === r17)) { block = 857; continue; }
            r9 = r5[23];
            if (!(r9 === r15)) { block = 857; continue; }
            r16 = r5[24];
            block = 923; continue;
          case 857:
            r9 = r4[4];
            r19 = r9.jsx;
            r9 = r4[3];
            r18 = r9.default;
            r9 = {style: null, numberOfLines: 1, children: null};
            r9.style = r17;
            r9.children = r15;
            r9 = Reflect.apply(r19, r1, [r18, r9]);
            r0 = 22;
            r5[r0] = r17;
            r0 = 23;
            r5[r0] = r15;
            r0 = 24;
            r5[r0] = r9;
            r16 = r9;
          case 923:
            r9 = r5[25];
            if (!(r9 === r16)) { block = 945; continue; }
            r9 = r5[26];
            if (!(r9 === r12)) { block = 945; continue; }
            r15 = r5[27];
            block = 1028; continue;
          case 945:
            r9 = r4[4];
            r18 = r9.jsxs;
            r9 = r4[2];
            r17 = r9.View;
            r9 = {style: null, children: null};
            r19 = r4[6];
            r19 = r19.body;
            r9.style = r19;
            r19 = [];
            r19[0] = r12;
            r19[1] = r16;
            r9.children = r19;
            r9 = Reflect.apply(r18, r1, [r17, r9]);
            r0 = 25;
            r5[r0] = r16;
            r0 = 26;
            r5[r0] = r12;
            r0 = 27;
            r5[r0] = r9;
            r15 = r9;
          case 1028:
            r9 = r5[28];
            if (!(r9 === r15)) { block = 1050; continue; }
            r9 = r5[29];
            if (!(r9 === r13)) { block = 1050; continue; }
            r9 = r5[30];
            block = 1134; continue;
          case 1050:
            r12 = r4[4];
            r17 = r12.jsxs;
            r12 = r4[2];
            r16 = r12.View;
            r12 = {style: null, children: null};
            r18 = r4[6];
            r18 = r18.header;
            r12.style = r18;
            r18 = [];
            r18[0] = r13;
            r18[1] = r15;
            r12.children = r18;
            r12 = Reflect.apply(r17, r1, [r16, r12]);
            r0 = 28;
            r5[r0] = r15;
            r0 = 29;
            r5[r0] = r13;
            r0 = 30;
            r5[r0] = r12;
            r9 = r12;
          case 1134:
            r13 = r5[31];
            r12 = r10.error;
            if (!(r13 === r12)) { block = 1198; continue; }
            r13 = r5[32];
            r12 = r10.success;
            if (!(r13 === r12)) { block = 1198; continue; }
            r13 = r5[33];
            r12 = r10.warn;
            if (!(r13 === r12)) { block = 1198; continue; }
            r13 = r5[34];
            r12 = r6.lines;
            if (!(r13 === r12)) { block = 1198; continue; }
            r13 = r5[35];
            block = 1375; continue;
          case 1198:
            r15 = r5[36];
            r12 = r10.error;
            if (!(r15 === r12)) { block = 1245; continue; }
            r15 = r5[37];
            r12 = r10.success;
            if (!(r15 === r12)) { block = 1245; continue; }
            r15 = r5[38];
            r12 = r10.warn;
            if (!(r15 === r12)) { block = 1245; continue; }
            r15 = r5[39];
            block = 1298; continue;
          case 1245:
            r8 = make24654(r8);
            r12 = r10.error;
            r0 = 36;
            r5[r0] = r12;
            r12 = r10.success;
            r0 = 37;
            r5[r0] = r12;
            r12 = r10.warn;
            r0 = 38;
            r5[r0] = r12;
            r0 = 39;
            r5[r0] = r8;
            r15 = r8;
          case 1298:
            r12 = r6.lines;
            r8 = r12.map;
            r8 = Reflect.apply(r8, r12, [r15]);
            r12 = r10.error;
            r0 = 31;
            r5[r0] = r12;
            r12 = r10.success;
            r0 = 32;
            r5[r0] = r12;
            r12 = r10.warn;
            r0 = 33;
            r5[r0] = r12;
            r12 = r6.lines;
            r0 = 34;
            r5[r0] = r12;
            r0 = 35;
            r5[r0] = r8;
            r13 = r8;
          case 1375:
            r8 = r5[40];
            if (!(r8 === r13)) { block = 1389; continue; }
            r8 = r5[41];
            block = 1454; continue;
          case 1389:
            r12 = r4[4];
            r16 = r12.jsx;
            r12 = r4[2];
            r15 = r12.View;
            r12 = {style: null, children: null};
            r17 = r4[6];
            r17 = r17.lines;
            r12.style = r17;
            r12.children = r13;
            r12 = Reflect.apply(r16, r1, [r15, r12]);
            r0 = 40;
            r5[r0] = r13;
            r0 = 41;
            r5[r0] = r12;
            r8 = r12;
          case 1454:
            r13 = r5[42];
            r12 = r10.textMuted;
            if (!(r13 === r12)) { block = 1473; continue; }
            r13 = r5[43];
            block = 1532; continue;
          case 1473:
            r12 = r4[6];
            r15 = r12.sectionTitle;
            r12 = [];
            r12[0] = r15;
            r15 = {color: null};
            r16 = r10.textMuted;
            r15.color = r16;
            r12[1] = r15;
            r15 = r10.textMuted;
            r0 = 42;
            r5[r0] = r15;
            r0 = 43;
            r5[r0] = r12;
            r13 = r12;
          case 1532:
            r12 = r5[44];
            if (!(r12 === r11)) { block = 1546; continue; }
            r12 = r5[45];
            block = 1583; continue;
          case 1546:
            r3 = r3[8];
            r3 = Reflect.apply(r14, r1, [r3]);
            r3 = r3.gradeNextLabel;
            r3 = Reflect.apply(r3, r1, [r11]);
            r0 = 44;
            r5[r0] = r11;
            r0 = 45;
            r5[r0] = r3;
            r12 = r3;
          case 1583:
            r3 = r5[46];
            if (!(r3 === r13)) { block = 1605; continue; }
            r3 = r5[47];
            if (!(r3 === r12)) { block = 1605; continue; }
            r11 = r5[48];
            block = 1667; continue;
          case 1605:
            r3 = r4[4];
            r15 = r3.jsx;
            r3 = r4[3];
            r14 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r13;
            r3.children = r12;
            r3 = Reflect.apply(r15, r1, [r14, r3]);
            r0 = 46;
            r5[r0] = r13;
            r0 = 47;
            r5[r0] = r12;
            r0 = 48;
            r5[r0] = r3;
            r11 = r3;
          case 1667:
            r12 = r5[49];
            r3 = r10.textSecondary;
            if (!(r12 === r3)) { block = 1686; continue; }
            r12 = r5[50];
            block = 1745; continue;
          case 1686:
            r3 = r4[6];
            r13 = r3.nextText;
            r3 = [];
            r3[0] = r13;
            r13 = {color: null};
            r14 = r10.textSecondary;
            r13.color = r14;
            r3[1] = r13;
            r10 = r10.textSecondary;
            r0 = 49;
            r5[r0] = r10;
            r0 = 50;
            r5[r0] = r3;
            r12 = r3;
          case 1745:
            r3 = r5[51];
            if (!(r3 === r12)) { block = 1773; continue; }
            r10 = r5[52];
            r3 = r6.nextStep;
            if (!(r10 === r3)) { block = 1773; continue; }
            r10 = r5[53];
            block = 1847; continue;
          case 1773:
            r3 = r4[4];
            r14 = r3.jsx;
            r3 = r4[3];
            r13 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r12;
            r15 = r6.nextStep;
            r3.children = r15;
            r3 = Reflect.apply(r14, r1, [r13, r3]);
            r0 = 51;
            r5[r0] = r12;
            r6 = r6.nextStep;
            r0 = 52;
            r5[r0] = r6;
            r0 = 53;
            r5[r0] = r3;
            r10 = r3;
          case 1847:
            r3 = r5[54];
            if (!(r3 === r11)) { block = 1869; continue; }
            r3 = r5[55];
            if (!(r3 === r10)) { block = 1869; continue; }
            r6 = r5[56];
            block = 1952; continue;
          case 1869:
            r3 = r4[4];
            r13 = r3.jsxs;
            r3 = r4[2];
            r12 = r3.View;
            r3 = {style: null, children: null};
            r14 = r4[6];
            r14 = r14.next;
            r3.style = r14;
            r14 = [];
            r14[0] = r11;
            r14[1] = r10;
            r3.children = r14;
            r3 = Reflect.apply(r13, r1, [r12, r3]);
            r0 = 54;
            r5[r0] = r11;
            r0 = 55;
            r5[r0] = r10;
            r0 = 56;
            r5[r0] = r3;
            r6 = r3;
          case 1952:
            r3 = r5[57];
            if (!(r3 === r9)) { block = 1990; continue; }
            r3 = r5[58];
            if (!(r3 === r8)) { block = 1990; continue; }
            r3 = r5[59];
            if (!(r3 === r7)) { block = 1990; continue; }
            r3 = r5[60];
            if (!(r3 === r6)) { block = 1990; continue; }
            r3 = r5[61];
            block = 2082; continue;
          case 1990:
            r10 = r4[4];
            r11 = r10.jsxs;
            r4 = r4[2];
            r10 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r7;
            r12 = [];
            r12[0] = r9;
            r12[1] = r8;
            r12[2] = r6;
            r4.children = r12;
            r4 = Reflect.apply(r11, r1, [r10, r4]);
            r0 = 57;
            r5[r0] = r9;
            r0 = 58;
            r5[r0] = r8;
            r0 = 59;
            r5[r0] = r7;
            r0 = 60;
            r5[r0] = r6;
            r0 = 61;
            r5[r0] = r4;
            r3 = r4;
          case 2082:
            return r3;
        }
      }
    }, env);
  }

  // F24654 · _t
  function make24654(env) {
    return H.capture(function _t(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r1 = arg1;
      r2 = env.p;
      r3 = r2[4];
      r4 = r3.jsx;
      r3 = r2[5];
      r2 = {line: null, tone: null};
      r2.line = r1;
      r7 = r1.verdict;
      r5 = "correct";
      if (!(r7 === r5)) {
        r7 = r1.verdict;
        r5 = "wrong";
        if (!(r7 === r5)) {
          r5 = r6[0];
          r5 = r5.warn;
        } else {
          r7 = r6[0];
          r5 = r7.error;
        }
      } else {
        r6 = r6[0];
        r5 = r6.success;
      }
      r8 = arg2;
      r2.tone = r5;
      r7 = r1.text;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r6 = r1.concat;
      r5 = "-";
      r1 = "";
      r1 = Reflect.apply(r6, r1, [r8, r5, r7]);
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  return make1976(void 0);
};
