// Metro 1971 · SuggestedChangesCard
module.exports = function(H) {
  // F1972
  function make1972(env) {
    return H.capture(function module1971(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make13812(void 0);
      scope[8] = make13813(void 0);
      scope[9] = make13814(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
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
      const get_default3 = value4.default;
      const get_memo = get_default3.memo;
      const fn_SuggestedChangesCard = make13815(scope);
      const value10 = Reflect.apply(get_memo, get_default3, [fn_SuggestedChangesCard]);
      exports.default = value10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value11 = {stack: null, header: null, title: null, meta: null, actions: null, apply: null, fileBox: null, fileHeader: null, path: null, segments: null, segment: null, segmentHead: null, segmentActions: null, columns: null, column: null, columnScroll: null, columnTitle: null, fileActions: null};
      const value12 = {gap: 6, paddingHorizontal: 6};
      value11.stack = value12;
      const value13 = {flexDirection: "row", alignItems: "center", gap: 6, minHeight: 24};
      value11.header = value13;
      const value14 = {fontSize: 13, lineHeight: 24};
      value11.title = value14;
      const value15 = {fontSize: 12, lineHeight: 18};
      value11.meta = value15;
      const value16 = {flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 12};
      value11.actions = value16;
      const value17 = {fontSize: 13, lineHeight: 20, fontWeight: "600"};
      value11.apply = value17;
      const value18 = {borderWidth: null, borderRadius: 10, padding: 10, gap: 4};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value18.borderWidth = get_hairlineWidth;
      value11.fileBox = value18;
      const value19 = {flexDirection: "row", alignItems: "center", gap: 6};
      value11.fileHeader = value19;
      const value20 = {flex: 1, minWidth: 0, fontSize: 12, lineHeight: 18};
      value11.path = value20;
      const value21 = {gap: 6};
      value11.segments = value21;
      const value22 = {borderWidth: null, borderRadius: 8, padding: 6, gap: 4};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value22.borderWidth = get_hairlineWidth2;
      value11.segment = value22;
      const value23 = {flexDirection: "row", alignItems: "center", gap: 8};
      value11.segmentHead = value23;
      const value24 = {flexDirection: "row", alignItems: "center", gap: 12, marginLeft: "auto"};
      value11.segmentActions = value24;
      const value25 = {flexDirection: "row", gap: 6};
      value11.columns = value25;
      const value26 = {flex: 1, minWidth: 0, gap: 2};
      value11.column = value26;
      const value27 = {maxHeight: 180};
      value11.columnScroll = value27;
      const value28 = {fontSize: 11, lineHeight: 16};
      value11.columnTitle = value28;
      const value29 = {flexDirection: "row", alignItems: "center", gap: 12};
      value11.fileActions = value29;
      const value30 = Reflect.apply(get_create, get_StyleSheet, [value11]);
      scope[6] = value30;
      return void 0;
    }, env);
  }

  // F13812 · _temp
  function make13812(env) {
    return H.capture(function _temp(arg1) {
      const get_kind = arg1.kind;
      return get_kind === "del";
    }, env);
  }

  // F13813 · _temp2
  function make13813(env) {
    return H.capture(function _temp2(arg1) {
      const get_kind = arg1.kind;
      return get_kind === "add";
    }, env);
  }

  // F13814 · _temp3
  function make13814(env) {
    return H.capture(function _temp3(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r2 = arg2;
      r3 = r2.newLine;
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r2 = arg1;
      r2 = Reflect.apply(r4, r5, [r2, r3]);
      return r2;
    }, env);
  }

  // F13815 · SuggestedChangesCard
  function make13815(env) {
    return H.capture(function SuggestedChangesCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r6 = H.scope(env);
            r9 = arg1;
            r18 = r16[0];
            r11 = r16[1];
            r7 = r11[6];
            r2 = void 0;
            r7 = Reflect.apply(r18, r2, [r7]);
            r7 = r7.c;
            r1 = 94;
            r8 = Reflect.apply(r7, r2, [r1]);
            r23 = r9.changes;
            r6[0] = r23;
            r14 = r9.decisions;
            r24 = r9.onDecide;
            r20 = r9.onDecideFile;
            r13 = r9.onApply;
            r12 = r9.onApplyFiles;
            r6[1] = r12;
            r7 = r9.onDismiss;
            r9 = r9.applying;
            r17 = false;
            if (r9 === r2) { block = 112; continue; }
            r17 = r9;
          case 112:
            r9 = r11[7];
            r9 = Reflect.apply(r18, r2, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r2, []);
            r15 = r9.colors;
            r6[2] = r15;
            r9 = r11[8];
            r9 = Reflect.apply(r18, r2, [r9]);
            r9 = r9.useT;
            r9 = Reflect.apply(r9, r2, []);
            r6[3] = r9;
            r21 = r8[0];
            r19 = globalThis;
            r22 = H.globalValue("Symbol");
            r10 = r22.for;
            r26 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r10, r22, [r26]);
            if (r21 === r10) { block = 197; continue; }
            r22 = r8[0];
            block = 227; continue;
          case 197:
            r10 = H.globalValue("Set");
            r21 = void 0;
            r31 = r21;
            r10 = Reflect.construct(r10, []);
            r10 = H.isObject(r10) ? r10 : r21;
            r1 = 0;
            r8[r1] = r10;
            r22 = r10;
          case 227:
            r10 = r16[2];
            r21 = r10.useState;
            r22 = Reflect.apply(r21, r2, [r22]);
            r27 = r22;
            r21 = H.begin(r27);
            r22 = r27;
            step = H.next(r21); if (step) { r25 = step.value; } else { r21 = r25 = void 0; };
            r22 = r21;
            r3 = r22 === r2;
            r22 = void 0;
            if (r3) { block = 269; continue; }
            r22 = r25;
          case 269:
            r6[4] = r22;
            r25 = void 0;
            if (r3) { block = 303; continue; }
            step = H.next(r21); if (step) { r27 = step.value; } else { r21 = r27 = void 0; };
            r28 = r21;
            r4 = r28 === r2;
            r25 = void 0;
            r3 = r4;
            if (r4) { block = 303; continue; }
            r25 = r27;
            r3 = r4;
          case 303:
            r6[5] = r25;
            if (r3) { block = 313; continue; }
            H.close(r21, false);
          case 313:
            r21 = r8[1];
            r25 = H.globalValue("Symbol");
            r19 = r25.for;
            r19 = Reflect.apply(r19, r25, [r26]);
            if (r21 === r19) { block = 343; continue; }
            r19 = r8[1];
            block = 355; continue;
          case 343:
            r21 = {};
            r1 = 1;
            r8[r1] = r21;
            r19 = r21;
          case 355:
            r10 = r10.useState;
            r10 = Reflect.apply(r10, r2, [r19]);
            r25 = r10;
            r21 = H.begin(r25);
            r10 = r25;
            step = H.next(r21); if (step) { r10 = step.value; } else { r21 = r10 = void 0; };
            r19 = r21;
            r3 = r19 === r2;
            r19 = void 0;
            if (r3) { block = 393; continue; }
            r19 = r10;
          case 393:
            r10 = void 0;
            if (r3) { block = 423; continue; }
            step = H.next(r21); if (step) { r25 = step.value; } else { r21 = r25 = void 0; };
            r26 = r21;
            r4 = r26 === r2;
            r10 = void 0;
            r3 = r4;
            if (r4) { block = 423; continue; }
            r10 = r25;
            r3 = r4;
          case 423:
            r6[6] = r10;
            if (r3) { block = 433; continue; }
            H.close(r21, false);
          case 433:
            r3 = null;
            if (!(r14 == r3)) { block = 442; continue; }
            r14 = r19;
          case 442:
            r6[7] = r14;
            r19 = r8[2];
            if (!(r19 === r24)) { block = 460; continue; }
            r21 = r8[3];
            block = 489; continue;
          case 460:
            r19 = r24;
            if (!(r19 == r3)) { block = 472; continue; }
            r19 = make24630(r6);
          case 472:
            r1 = 2;
            r8[r1] = r24;
            r1 = 3;
            r8[r1] = r19;
            r21 = r19;
          case 489:
            r6[8] = r21;
            if (!(r20 == r3)) { block = 500; continue; }
            r20 = r10;
          case 500:
            r6[9] = r20;
            r10 = r8[4];
            if (!(r10 === r23)) { block = 526; continue; }
            r10 = r8[5];
            if (!(r10 === r14)) { block = 526; continue; }
            r10 = r8[6];
            block = 571; continue;
          case 526:
            r19 = r11[9];
            r19 = Reflect.apply(r18, r2, [r19]);
            r19 = r19.suggestedBatchSummary;
            r19 = Reflect.apply(r19, r2, [r23, r14]);
            r1 = 4;
            r8[r1] = r23;
            r1 = 5;
            r8[r1] = r14;
            r1 = 6;
            r8[r1] = r19;
            r10 = r19;
          case 571:
            r19 = r8[7];
            if (!(r19 === r23)) { block = 593; continue; }
            r19 = r8[8];
            if (!(r19 === r14)) { block = 593; continue; }
            r19 = r8[9];
            block = 638; continue;
          case 593:
            r11 = r11[9];
            r11 = Reflect.apply(r18, r2, [r11]);
            r11 = r11.suggestedAllReady;
            r11 = Reflect.apply(r11, r2, [r23, r14]);
            r1 = 7;
            r8[r1] = r23;
            r1 = 8;
            r8[r1] = r14;
            r1 = 9;
            r8[r1] = r11;
            r19 = r11;
          case 638:
            r11 = r23.length;
            r1 = 0;
            if (r11 === r1) { block = 3279; continue; }
            r11 = r10.accepted;
            r4 = r11 > r1;
            if (!r4) { block = 668; continue; }
            r4 = !r17;
          case 668:
            r11 = r8[10];
            if (!(r11 === r23)) { block = 706; continue; }
            r11 = r8[11];
            if (!(r11 === r14)) { block = 706; continue; }
            r11 = r8[12];
            if (!(r11 === r13)) { block = 706; continue; }
            r11 = r8[13];
            if (!(r11 === r12)) { block = 706; continue; }
            r18 = r8[14];
            block = 755; continue;
          case 706:
            r11 = r13;
            if (!r12) { block = 717; continue; }
            r11 = make24631(r6);
          case 717:
            r0 = 10;
            r8[r0] = r23;
            r0 = 11;
            r8[r0] = r14;
            r0 = 12;
            r8[r0] = r13;
            r0 = 13;
            r8[r0] = r12;
            r0 = 14;
            r8[r0] = r11;
            r18 = r11;
          case 755:
            r12 = r8[15];
            r11 = r15.textSecondary;
            if (!(r12 === r11)) { block = 774; continue; }
            r13 = r8[16];
            block = 832; continue;
          case 774:
            r11 = r16[6];
            r12 = r11.title;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r24 = r15.textSecondary;
            r12.color = r24;
            r11[1] = r12;
            r12 = r15.textSecondary;
            r0 = 15;
            r8[r0] = r12;
            r0 = 16;
            r8[r0] = r11;
            r13 = r11;
          case 832:
            r12 = r8[17];
            r11 = r10.files;
            if (!(r12 === r11)) { block = 860; continue; }
            r11 = r8[18];
            if (!(r11 === r9)) { block = 860; continue; }
            r12 = r8[19];
            block = 916; continue;
          case 860:
            r24 = {count: null};
            r11 = r10.files;
            r24.count = r11;
            r11 = "notes.suggested.title";
            r11 = Reflect.apply(r9, r2, [r11, r24]);
            r24 = r10.files;
            r0 = 17;
            r8[r0] = r24;
            r0 = 18;
            r8[r0] = r9;
            r0 = 19;
            r8[r0] = r11;
            r12 = r11;
          case 916:
            r11 = r8[20];
            if (!(r11 === r13)) { block = 938; continue; }
            r11 = r8[21];
            if (!(r11 === r12)) { block = 938; continue; }
            r24 = r8[22];
            block = 1000; continue;
          case 938:
            r11 = r16[5];
            r26 = r11.jsx;
            r11 = r16[4];
            r25 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r13;
            r11.children = r12;
            r11 = Reflect.apply(r26, r2, [r25, r11]);
            r0 = 20;
            r8[r0] = r13;
            r0 = 21;
            r8[r0] = r12;
            r0 = 22;
            r8[r0] = r11;
            r24 = r11;
          case 1000:
            r12 = r8[23];
            r11 = r15.textMuted;
            if (!(r12 === r11)) { block = 1019; continue; }
            r25 = r8[24];
            block = 1078; continue;
          case 1019:
            r11 = r16[6];
            r12 = r11.meta;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r13 = r15.textMuted;
            r12.color = r13;
            r11[1] = r12;
            r12 = r15.textMuted;
            r0 = 23;
            r8[r0] = r12;
            r0 = 24;
            r8[r0] = r11;
            r25 = r11;
          case 1078:
            r12 = r10.accepted;
            r11 = r10.rejected;
            r12 = r12 + r11;
            r11 = r10.pending;
            r12 = r12 + r11;
            r13 = r8[25];
            r11 = r10.accepted;
            if (!(r13 === r11)) { block = 1139; continue; }
            r11 = r8[26];
            if (!(r11 === r9)) { block = 1139; continue; }
            r11 = r8[27];
            if (!(r11 === r12)) { block = 1139; continue; }
            r13 = r8[28];
            block = 1206; continue;
          case 1139:
            r26 = {accepted: null, total: null};
            r11 = r10.accepted;
            r26.accepted = r11;
            r26.total = r12;
            r11 = "notes.suggested.progress";
            r11 = Reflect.apply(r9, r2, [r11, r26]);
            r26 = r10.accepted;
            r0 = 25;
            r8[r0] = r26;
            r0 = 26;
            r8[r0] = r9;
            r0 = 27;
            r8[r0] = r12;
            r0 = 28;
            r8[r0] = r11;
            r13 = r11;
          case 1206:
            r11 = r8[29];
            if (!(r11 === r25)) { block = 1228; continue; }
            r11 = r8[30];
            if (!(r11 === r13)) { block = 1228; continue; }
            r12 = r8[31];
            block = 1290; continue;
          case 1228:
            r11 = r16[5];
            r27 = r11.jsx;
            r11 = r16[4];
            r26 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r25;
            r11.children = r13;
            r11 = Reflect.apply(r27, r2, [r26, r11]);
            r0 = 29;
            r8[r0] = r25;
            r0 = 30;
            r8[r0] = r13;
            r0 = 31;
            r8[r0] = r11;
            r12 = r11;
          case 1290:
            r11 = r8[32];
            if (!(r11 === r24)) { block = 1312; continue; }
            r11 = r8[33];
            if (!(r11 === r12)) { block = 1312; continue; }
            r13 = r8[34];
            block = 1396; continue;
          case 1312:
            r11 = r16[5];
            r26 = r11.jsxs;
            r11 = r16[3];
            r25 = r11.View;
            r11 = {style: null, children: null};
            r27 = r16[6];
            r27 = r27.header;
            r11.style = r27;
            r27 = [];
            r27[0] = r24;
            r27[1] = r12;
            r11.children = r27;
            r11 = Reflect.apply(r26, r2, [r25, r11]);
            r0 = 32;
            r8[r0] = r24;
            r0 = 33;
            r8[r0] = r12;
            r0 = 34;
            r8[r0] = r11;
            r13 = r11;
          case 1396:
            r12 = r8[35];
            r11 = r15.textMuted;
            if (!(r12 === r11)) { block = 1415; continue; }
            r25 = r8[36];
            block = 1474; continue;
          case 1415:
            r11 = r16[6];
            r12 = r11.meta;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r24 = r15.textMuted;
            r12.color = r24;
            r11[1] = r12;
            r12 = r15.textMuted;
            r0 = 35;
            r8[r0] = r12;
            r0 = 36;
            r8[r0] = r11;
            r25 = r11;
          case 1474:
            r11 = r8[37];
            if (!(r11 === r9)) { block = 1488; continue; }
            r24 = r8[38];
            block = 1514; continue;
          case 1488:
            r11 = "notes.suggested.hint";
            r11 = Reflect.apply(r9, r2, [r11]);
            r0 = 37;
            r8[r0] = r9;
            r0 = 38;
            r8[r0] = r11;
            r24 = r11;
          case 1514:
            r11 = r8[39];
            if (!(r11 === r25)) { block = 1536; continue; }
            r11 = r8[40];
            if (!(r11 === r24)) { block = 1536; continue; }
            r12 = r8[41];
            block = 1598; continue;
          case 1536:
            r11 = r16[5];
            r27 = r11.jsx;
            r11 = r16[4];
            r26 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r25;
            r11.children = r24;
            r11 = Reflect.apply(r27, r2, [r26, r11]);
            r0 = 39;
            r8[r0] = r25;
            r0 = 40;
            r8[r0] = r24;
            r0 = 41;
            r8[r0] = r11;
            r12 = r11;
          case 1598:
            r11 = r8[42];
            if (!(r11 === r23)) { block = 1737; continue; }
            r11 = r8[43];
            if (!(r11 === r22)) { block = 1737; continue; }
            r24 = r8[44];
            r11 = r15.accent;
            if (!(r24 === r11)) { block = 1737; continue; }
            r24 = r8[45];
            r11 = r15.border;
            if (!(r24 === r11)) { block = 1737; continue; }
            r24 = r8[46];
            r11 = r15.error;
            if (!(r24 === r11)) { block = 1737; continue; }
            r24 = r8[47];
            r11 = r15.success;
            if (!(r24 === r11)) { block = 1737; continue; }
            r24 = r8[48];
            r11 = r15.textMuted;
            if (!(r24 === r11)) { block = 1737; continue; }
            r24 = r8[49];
            r11 = r15.textSecondary;
            if (!(r24 === r11)) { block = 1737; continue; }
            r11 = r8[50];
            if (!(r11 === r21)) { block = 1737; continue; }
            r11 = r8[51];
            if (!(r11 === r20)) { block = 1737; continue; }
            r11 = r8[52];
            if (!(r11 === r14)) { block = 1737; continue; }
            r11 = r8[53];
            if (!(r11 === r9)) { block = 1737; continue; }
            r11 = r8[54];
            block = 2123; continue;
          case 1737:
            r24 = r8[55];
            if (!(r24 === r22)) { block = 1865; continue; }
            r25 = r8[56];
            r24 = r15.accent;
            if (!(r25 === r24)) { block = 1865; continue; }
            r25 = r8[57];
            r24 = r15.border;
            if (!(r25 === r24)) { block = 1865; continue; }
            r25 = r8[58];
            r24 = r15.error;
            if (!(r25 === r24)) { block = 1865; continue; }
            r25 = r8[59];
            r24 = r15.success;
            if (!(r25 === r24)) { block = 1865; continue; }
            r25 = r8[60];
            r24 = r15.textMuted;
            if (!(r25 === r24)) { block = 1865; continue; }
            r25 = r8[61];
            r24 = r15.textSecondary;
            if (!(r25 === r24)) { block = 1865; continue; }
            r24 = r8[62];
            if (!(r24 === r21)) { block = 1865; continue; }
            r24 = r8[63];
            if (!(r24 === r20)) { block = 1865; continue; }
            r24 = r8[64];
            if (!(r24 === r14)) { block = 1865; continue; }
            r24 = r8[65];
            if (!(r24 === r9)) { block = 1865; continue; }
            r24 = r8[66];
            block = 1988; continue;
          case 1865:
            r6 = make24632(r6);
            r0 = 55;
            r8[r0] = r22;
            r25 = r15.accent;
            r0 = 56;
            r8[r0] = r25;
            r25 = r15.border;
            r0 = 57;
            r8[r0] = r25;
            r25 = r15.error;
            r0 = 58;
            r8[r0] = r25;
            r25 = r15.success;
            r0 = 59;
            r8[r0] = r25;
            r25 = r15.textMuted;
            r0 = 60;
            r8[r0] = r25;
            r25 = r15.textSecondary;
            r0 = 61;
            r8[r0] = r25;
            r0 = 62;
            r8[r0] = r21;
            r0 = 63;
            r8[r0] = r20;
            r0 = 64;
            r8[r0] = r14;
            r0 = 65;
            r8[r0] = r9;
            r0 = 66;
            r8[r0] = r6;
            r24 = r6;
          case 1988:
            r6 = r23.map;
            r6 = Reflect.apply(r6, r23, [r24]);
            r0 = 42;
            r8[r0] = r23;
            r0 = 43;
            r8[r0] = r22;
            r22 = r15.accent;
            r0 = 44;
            r8[r0] = r22;
            r22 = r15.border;
            r0 = 45;
            r8[r0] = r22;
            r22 = r15.error;
            r0 = 46;
            r8[r0] = r22;
            r22 = r15.success;
            r0 = 47;
            r8[r0] = r22;
            r22 = r15.textMuted;
            r0 = 48;
            r8[r0] = r22;
            r22 = r15.textSecondary;
            r0 = 49;
            r8[r0] = r22;
            r0 = 50;
            r8[r0] = r21;
            r0 = 51;
            r8[r0] = r20;
            r0 = 52;
            r8[r0] = r14;
            r0 = 53;
            r8[r0] = r9;
            r0 = 54;
            r8[r0] = r6;
            r11 = r6;
          case 2123:
            r14 = r8[67];
            r6 = r15.textMuted;
            if (!(r14 === r6)) { block = 2174; continue; }
            r6 = r8[68];
            if (!(r6 === r19)) { block = 2174; continue; }
            r14 = r8[69];
            r6 = r10.pending;
            if (!(r14 === r6)) { block = 2174; continue; }
            r6 = r8[70];
            if (!(r6 === r9)) { block = 2174; continue; }
            r14 = r8[71];
            block = 2422; continue;
          case 2174:
            r6 = r10.pending;
            if (r6 > r1) { block = 2274; continue; }
            r6 = null;
            if (!r19) { block = 2272; continue; }
            r20 = r16[5];
            r22 = r20.jsx;
            r20 = r16[4];
            r21 = r20.default;
            r20 = {style: null, children: null};
            r23 = r16[6];
            r24 = r23.meta;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r15.textMuted;
            r24.color = r25;
            r23[1] = r24;
            r20.style = r23;
            r23 = "notes.suggested.allDecided";
            r23 = Reflect.apply(r9, r2, [r23]);
            r20.children = r23;
            r6 = Reflect.apply(r22, r2, [r21, r20]);
          case 2272:
            block = 2374; continue;
          case 2274:
            r20 = r16[5];
            r22 = r20.jsx;
            r20 = r16[4];
            r21 = r20.default;
            r20 = {style: null, children: null};
            r23 = r16[6];
            r24 = r23.meta;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r15.textMuted;
            r24.color = r25;
            r23[1] = r24;
            r20.style = r23;
            r24 = {count: null};
            r23 = r10.pending;
            r24.count = r23;
            r23 = "notes.suggested.pendingLeft";
            r23 = Reflect.apply(r9, r2, [r23, r24]);
            r20.children = r23;
            r6 = Reflect.apply(r22, r2, [r21, r20]);
          case 2374:
            r20 = r15.textMuted;
            r1 = 67;
            r8[r1] = r20;
            r1 = 68;
            r8[r1] = r19;
            r10 = r10.pending;
            r1 = 69;
            r8[r1] = r10;
            r1 = 70;
            r8[r1] = r9;
            r1 = 71;
            r8[r1] = r6;
            r14 = r6;
          case 2422:
            r6 = r8[72];
            if (!(r6 === r14)) { block = 2436; continue; }
            r10 = r8[73];
            block = 2501; continue;
          case 2436:
            r6 = r16[5];
            r20 = r6.jsx;
            r6 = r16[3];
            r19 = r6.View;
            r6 = {style: null, children: null};
            r21 = r16[6];
            r21 = r21.actions;
            r6.style = r21;
            r6.children = r14;
            r6 = Reflect.apply(r20, r2, [r19, r6]);
            r1 = 72;
            r8[r1] = r14;
            r1 = 73;
            r8[r1] = r6;
            r10 = r6;
          case 2501:
            r14 = r8[74];
            r6 = r15.textMuted;
            if (!(r14 === r6)) { block = 2539; continue; }
            r6 = r8[75];
            if (!(r6 === r7)) { block = 2539; continue; }
            r6 = r8[76];
            if (!(r6 === r9)) { block = 2539; continue; }
            r14 = r8[77];
            block = 2705; continue;
          case 2539:
            r6 = null;
            if (!r7) { block = 2669; continue; }
            r22 = r16[5];
            r21 = r22.jsx;
            r19 = r16[3];
            r20 = r19.Pressable;
            r19 = {accessibilityRole: "button", onPress: null, children: null};
            r19.onPress = r7;
            r24 = r22.jsx;
            r22 = r16[4];
            r23 = r22.default;
            r22 = {style: null, children: null};
            r25 = r16[6];
            r26 = r25.meta;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r15.textMuted;
            r26.color = r27;
            r25[1] = r26;
            r22.style = r25;
            r25 = "notes.suggested.dismiss";
            r25 = Reflect.apply(r9, r2, [r25]);
            r22.children = r25;
            r22 = Reflect.apply(r24, r2, [r23, r22]);
            r19.children = r22;
            r6 = Reflect.apply(r21, r2, [r20, r19]);
          case 2669:
            r19 = r15.textMuted;
            r1 = 74;
            r8[r1] = r19;
            r1 = 75;
            r8[r1] = r7;
            r1 = 76;
            r8[r1] = r9;
            r1 = 77;
            r8[r1] = r6;
            r14 = r6;
          case 2705:
            r6 = r8[78];
            if (!(r6 === r18)) { block = 2772; continue; }
            r6 = r8[79];
            if (!(r6 === r17)) { block = 2772; continue; }
            r6 = r8[80];
            if (!(r6 === r4)) { block = 2772; continue; }
            r7 = r8[81];
            r6 = r15.accent;
            if (!(r7 === r6)) { block = 2772; continue; }
            r7 = r8[82];
            r6 = r15.textMuted;
            if (!(r7 === r6)) { block = 2772; continue; }
            r6 = r8[83];
            if (!(r6 === r9)) { block = 2772; continue; }
            r7 = r8[84];
            block = 3008; continue;
          case 2772:
            r6 = null;
            if (!r18) { block = 2946; continue; }
            r22 = r16[5];
            r21 = r22.jsx;
            r19 = r16[3];
            r20 = r19.Pressable;
            r19 = {accessibilityRole: "button", accessibilityState: null, disabled: null, onPress: null, children: null};
            r23 = {disabled: null};
            r5 = !r4;
            r23.disabled = r5;
            r19.accessibilityState = r23;
            r19.disabled = r5;
            r19.onPress = r18;
            r24 = r22.jsx;
            r22 = r16[4];
            r23 = r22.default;
            r22 = r16[6];
            r22 = r22.apply;
            r25 = [];
            r25[0] = r22;
            if (r4) { block = 2874; continue; }
            r27 = r15.textMuted;
            block = 2879; continue;
          case 2874:
            r27 = r15.accent;
          case 2879:
            r22 = {style: null, children: null};
            r26 = {color: null};
            r26.color = r27;
            r25[1] = r26;
            r22.style = r25;
            if (r17) { block = 2917; continue; }
            r25 = "notes.suggested.apply";
            r25 = Reflect.apply(r9, r2, [r25]);
            block = 2926; continue;
          case 2917:
            r26 = "notes.suggested.applying";
            r25 = Reflect.apply(r9, r2, [r26]);
          case 2926:
            r22.children = r25;
            r22 = Reflect.apply(r24, r2, [r23, r22]);
            r19.children = r22;
            r6 = Reflect.apply(r21, r2, [r20, r19]);
          case 2946:
            r1 = 78;
            r8[r1] = r18;
            r1 = 79;
            r8[r1] = r17;
            r1 = 80;
            r8[r1] = r4;
            r17 = r15.accent;
            r1 = 81;
            r8[r1] = r17;
            r15 = r15.textMuted;
            r1 = 82;
            r8[r1] = r15;
            r1 = 83;
            r8[r1] = r9;
            r1 = 84;
            r8[r1] = r6;
            r7 = r6;
          case 3008:
            r6 = r8[85];
            if (!(r6 === r14)) { block = 3030; continue; }
            r6 = r8[86];
            if (!(r6 === r7)) { block = 3030; continue; }
            r9 = r8[87];
            block = 3114; continue;
          case 3030:
            r6 = r16[5];
            r17 = r6.jsxs;
            r6 = r16[3];
            r15 = r6.View;
            r6 = {style: null, children: null};
            r18 = r16[6];
            r18 = r18.actions;
            r6.style = r18;
            r18 = [];
            r18[0] = r14;
            r18[1] = r7;
            r6.children = r18;
            r6 = Reflect.apply(r17, r2, [r15, r6]);
            r1 = 85;
            r8[r1] = r14;
            r1 = 86;
            r8[r1] = r7;
            r1 = 87;
            r8[r1] = r6;
            r9 = r6;
          case 3114:
            r6 = r8[88];
            if (!(r6 === r13)) { block = 3160; continue; }
            r6 = r8[89];
            if (!(r6 === r12)) { block = 3160; continue; }
            r6 = r8[90];
            if (!(r6 === r11)) { block = 3160; continue; }
            r6 = r8[91];
            if (!(r6 === r10)) { block = 3160; continue; }
            r6 = r8[92];
            if (!(r6 === r9)) { block = 3160; continue; }
            r6 = r8[93];
            block = 3277; continue;
          case 3160:
            r7 = r16[5];
            r15 = r7.jsxs;
            r7 = r16[3];
            r14 = r7.View;
            r7 = {style: null, children: null};
            r16 = r16[6];
            r16 = r16.stack;
            r7.style = r16;
            r16 = [];
            r16[0] = r13;
            r16[1] = r12;
            r16[2] = r11;
            r16[3] = r10;
            r16[4] = r9;
            r7.children = r16;
            r7 = Reflect.apply(r15, r2, [r14, r7]);
            r1 = 88;
            r8[r1] = r13;
            r1 = 89;
            r8[r1] = r12;
            r1 = 90;
            r8[r1] = r11;
            r1 = 91;
            r8[r1] = r10;
            r1 = 92;
            r8[r1] = r9;
            r1 = 93;
            r8[r1] = r7;
            r6 = r7;
          case 3277:
            return r6;
          case 3279:
            return r3;
        }
      }
    }, env);
  }

  // F24630
  function make24630(env) {
    return H.capture(function fn24630(arg1, arg2) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[6];
      const value2 = make32839(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F24631
  function make24631(env) {
    return H.capture(function fn24631() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_suggestedApplyFiles = value5.suggestedApplyFiles;
      const value6 = env[0];
      const value7 = env[7];
      const value8 = get_suggestedApplyFiles(value6, value7);
      return value(value8);
    }, env);
  }

  // F24632 · _t
  function make24632(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      r16 = env;
      r23 = H.scope(env);
      r5 = arg1;
      r23[0] = r5;
      r8 = r16[4];
      r7 = r8.has;
      r6 = r5.path;
      r11 = Reflect.apply(r7, r8, [r6]);
      r4 = !r11;
      r23[1] = r4;
      r13 = env.p;
      r27 = r13[0];
      r26 = r13[1];
      r6 = r26[9];
      r3 = void 0;
      r6 = Reflect.apply(r27, r3, [r6]);
      r7 = r6.suggestedCounts;
      r6 = r16[7];
      r22 = Reflect.apply(r7, r3, [r5, r6]);
      r19 = r13[5];
      r8 = r19.jsxs;
      r14 = r13[3];
      r7 = r14.View;
      r6 = {style: null, children: null};
      r20 = r13[6];
      r10 = r20.fileBox;
      r9 = [];
      r9[0] = r10;
      r10 = {borderColor: null};
      r17 = r16[2];
      r12 = r17.border;
      r10.borderColor = r12;
      r9[1] = r10;
      r6.style = r9;
      r12 = r19.jsxs;
      r10 = r14.Pressable;
      r9 = {accessibilityRole: "button", accessibilityState: null, style: null, onPress: null, children: null};
      r15 = {expanded: null};
      r15.expanded = r4;
      r9.accessibilityState = r15;
      r15 = r20.fileHeader;
      r9.style = r15;
      r15 = make32840(r23);
      r9.onPress = r15;
      r21 = r19.jsx;
      r18 = r13[4];
      r15 = r18.default;
      r13 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
      r25 = r20.path;
      r24 = [];
      r24[0] = r25;
      r25 = {color: null};
      r28 = r17.textSecondary;
      r25.color = r28;
      r24[1] = r25;
      r13.style = r24;
      r24 = r5.path;
      r13.children = r24;
      r15 = Reflect.apply(r21, r3, [r15, r13]);
      r13 = [];
      r13[0] = r15;
      r25 = r19.jsx;
      r24 = r18.default;
      r15 = {style: null, children: null};
      r28 = r20.meta;
      r21 = [];
      r21[0] = r28;
      r28 = {color: null};
      r29 = r17.textMuted;
      r28.color = r29;
      r21[1] = r28;
      r15.style = r21;
      r21 = r22.pending;
      r1 = 0;
      if (!(r21 > r1)) {
        r21 = r16[3];
        r28 = "notes.suggested.fileDecided";
        r28 = Reflect.apply(r21, r3, [r28]);
      } else {
        r30 = r16[3];
        r31 = {count: null};
        r29 = r22.pending;
        r31.count = r29;
        r29 = "notes.suggested.filePending";
        r28 = Reflect.apply(r30, r3, [r29, r31]);
        r21 = r30;
      }
      r15.children = r28;
      r15 = Reflect.apply(r25, r3, [r24, r15]);
      r13[1] = r15;
      r25 = r19.jsx;
      r15 = r26[10];
      r15 = Reflect.apply(r27, r3, [r15]);
      r24 = r15.SpringRotate;
      r0 = 0;
      if (!(r11)) {
        r0 = 180;
      }
      r15 = {degrees: null, children: null};
      r15.degrees = r0;
      r28 = r19.jsx;
      r26 = r26[11];
      r26 = Reflect.apply(r27, r3, [r26]);
      r27 = r26.IconChevronDownOutline14;
      r26 = {size: 14, color: null};
      r29 = r17.textMuted;
      r26.color = r29;
      r26 = Reflect.apply(r28, r3, [r27, r26]);
      r15.children = r26;
      r15 = Reflect.apply(r25, r3, [r24, r15]);
      r13[2] = r15;
      r9.children = r13;
      r10 = Reflect.apply(r12, r3, [r10, r9]);
      r9 = [];
      r9[0] = r10;
      r10 = null;
      if (!(r11)) {
        r13 = r19.jsxs;
        r12 = r14.View;
        r11 = {style: null, children: null};
        r15 = r20.segments;
        r11.style = r15;
        r15 = r5.tooLarge;
        r24 = null;
        if (r15) {
          r26 = r19.jsx;
          r25 = r18.default;
          r15 = {style: null, children: null};
          r28 = r20.meta;
          r27 = [];
          r27[0] = r28;
          r28 = {color: null};
          r29 = r17.textMuted;
          r28.color = r29;
          r27[1] = r28;
          r15.style = r27;
          r27 = "notes.suggested.tooLarge";
          r27 = Reflect.apply(r21, r3, [r27]);
          r15.children = r27;
          r24 = Reflect.apply(r26, r3, [r25, r15]);
        }
        r15 = [];
        r15[0] = r24;
        r25 = r5.segments;
        r24 = r25.map;
        r16 = make32841(r16);
        r16 = Reflect.apply(r24, r25, [r16]);
        r15[1] = r16;
        r11.children = r15;
        r10 = Reflect.apply(r13, r3, [r12, r11]);
      }
      r9[1] = r10;
      r12 = r19.jsxs;
      r11 = r14.View;
      r10 = {style: null, children: null};
      r13 = r20.fileActions;
      r10.style = r13;
      r16 = r19.jsx;
      r15 = r14.Pressable;
      r13 = {accessibilityRole: "button", disabled: null, onPress: null, children: null};
      r24 = r22.total;
      r4 = r24 === r1;
      r13.disabled = r4;
      r24 = make32842(r23);
      r13.onPress = r24;
      r26 = r19.jsx;
      r25 = r18.default;
      r24 = r20.meta;
      r27 = [];
      r27[0] = r24;
      r24 = r22.total;
      if (!(r24 === r1)) {
        r29 = r17.accent;
      } else {
        r29 = r17.textMuted;
      }
      r24 = {style: null, children: null};
      r28 = {color: null};
      r28.color = r29;
      r27[1] = r28;
      r24.style = r27;
      r27 = "notes.suggested.acceptFile";
      r27 = Reflect.apply(r21, r3, [r27]);
      r24.children = r27;
      r24 = Reflect.apply(r26, r3, [r25, r24]);
      r13.children = r24;
      r15 = Reflect.apply(r16, r3, [r15, r13]);
      r13 = [];
      r13[0] = r15;
      r16 = r19.jsx;
      r15 = r14.Pressable;
      r14 = {accessibilityRole: "button", disabled: null, onPress: null, children: null};
      r24 = r22.total;
      r4 = r24 === r1;
      r14.disabled = r4;
      r23 = make32843(r23);
      r14.onPress = r23;
      r19 = r19.jsx;
      r18 = r18.default;
      r23 = r20.meta;
      r20 = [];
      r20[0] = r23;
      r22 = r22.total;
      if (!(r22 === r1)) {
        r23 = r17.accent;
      } else {
        r23 = r17.textMuted;
      }
      r17 = {style: null, children: null};
      r22 = {color: null};
      r22.color = r23;
      r20[1] = r22;
      r17.style = r20;
      r20 = "notes.suggested.rejectFile";
      r20 = Reflect.apply(r21, r3, [r20]);
      r17.children = r20;
      r17 = Reflect.apply(r19, r3, [r18, r17]);
      r14.children = r17;
      r14 = Reflect.apply(r16, r3, [r15, r14]);
      r13[1] = r14;
      r10.children = r13;
      r10 = Reflect.apply(r12, r3, [r11, r10]);
      r9[2] = r10;
      r6.children = r9;
      r5 = r5.path;
      r5 = Reflect.apply(r8, r3, [r7, r6, r5]);
      return r5;
    }, env);
  }

  // F32839
  function make32839(env) {
    return H.capture(function fn32839(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_suggestedWithDecision = value4.suggestedWithDecision;
      const value5 = env[0];
      const value6 = env[1];
      return get_suggestedWithDecision(arg1, value5, value6);
    }, env);
  }

  // F32840 · onPress
  function make32840(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = make37039(env);
      return value(value2);
    }, env);
  }

  // F32841
  function make32841(env) {
    return H.capture(function fn32841(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      r13 = env;
      r19 = H.scope(env);
      r3 = arg1;
      r19[0] = r3;
      r10 = env.p;
      r6 = r10[0];
      r4 = r10[1];
      r5 = r4[9];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r7 = r5.suggestedDecisionOf;
      r5 = r13[7];
      r29 = Reflect.apply(r7, r1, [r3, r5]);
      r5 = r3.hunk;
      r8 = r5.lines;
      r7 = r8.filter;
      r5 = r10[7];
      r28 = Reflect.apply(r7, r8, [r5]);
      r5 = r3.hunk;
      r8 = r5.lines;
      r7 = r8.filter;
      r5 = r10[8];
      r25 = Reflect.apply(r7, r8, [r5]);
      r8 = r25.reduce;
      r7 = r10[9];
      r9 = r3.oldStart;
      r5 = r3.removed;
      r5 = r9 + r5;
      r5 = Reflect.apply(r8, r25, [r7, r5]);
      r4 = r4[12];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.lineNoWidthOf;
      r4 = Reflect.apply(r4, r1, [r5]);
      r19[1] = r4;
      r21 = r10[5];
      r6 = r21.jsxs;
      r16 = r10[3];
      r5 = r16.View;
      r4 = {style: null, children: null};
      r23 = r10[6];
      r8 = r23.segment;
      r7 = [];
      r7[0] = r8;
      r8 = {borderColor: null};
      r26 = r13[2];
      r9 = r26.border;
      r8.borderColor = r9;
      r7[1] = r8;
      r4.style = r7;
      r9 = r21.jsxs;
      r8 = r16.View;
      r7 = {style: null, children: null};
      r11 = r23.segmentHead;
      r7.style = r11;
      r12 = r21.jsx;
      r20 = r10[4];
      r11 = r20.default;
      r10 = {style: null, children: null};
      r15 = r23.meta;
      r14 = [];
      r14[0] = r15;
      r15 = {color: null};
      r17 = r26.textMuted;
      r15.color = r17;
      r14[1] = r15;
      r10.style = r14;
      r24 = r13[3];
      r14 = {line: null};
      r13 = r3.oldStart;
      r14.line = r13;
      r13 = "notes.suggested.segmentLine";
      r13 = Reflect.apply(r24, r1, [r13, r14]);
      r10.children = r13;
      r11 = Reflect.apply(r12, r1, [r11, r10]);
      r10 = [];
      r10[0] = r11;
      r13 = r21.jsxs;
      r12 = r16.View;
      r11 = {style: null, children: null};
      r14 = r23.segmentActions;
      r11.style = r14;
      r17 = r21.jsx;
      r15 = r16.Pressable;
      r14 = {accessibilityRole: "button", accessibilityState: null, onPress: null, children: null};
      r18 = {selected: null};
      r22 = "accepted";
      r2 = r29 === r22;
      r18.selected = r2;
      r14.accessibilityState = r18;
      r18 = make37040(r19);
      r14.onPress = r18;
      r27 = r21.jsx;
      r22 = r20.default;
      r18 = r23.meta;
      r30 = [];
      r30[0] = r18;
      if (!(r2)) {
        r32 = r26.accent;
      } else {
        r32 = r26.success;
      }
      r18 = {style: null, children: null};
      r31 = {color: null};
      r31.color = r32;
      r30[1] = r31;
      r18.style = r30;
      if (!(r2)) {
        r30 = "notes.suggested.accept";
        r30 = Reflect.apply(r24, r1, [r30]);
      } else {
        r31 = "notes.suggested.accepted";
        r30 = Reflect.apply(r24, r1, [r31]);
      }
      r18.children = r30;
      r18 = Reflect.apply(r27, r1, [r22, r18]);
      r14.children = r18;
      r15 = Reflect.apply(r17, r1, [r15, r14]);
      r14 = [];
      r14[0] = r15;
      r18 = r21.jsx;
      r17 = r16.Pressable;
      r15 = {accessibilityRole: "button", accessibilityState: null, onPress: null, children: null};
      r22 = {selected: null};
      r27 = "rejected";
      r2 = r29 === r27;
      r22.selected = r2;
      r15.accessibilityState = r22;
      r22 = make37041(r19);
      r15.onPress = r22;
      r29 = r21.jsx;
      r27 = r20.default;
      r22 = r23.meta;
      r30 = [];
      r30[0] = r22;
      if (!(r2)) {
        r32 = r26.accent;
      } else {
        r32 = r26.error;
      }
      r22 = {style: null, children: null};
      r31 = {color: null};
      r31.color = r32;
      r30[1] = r31;
      r22.style = r30;
      if (!(r2)) {
        r30 = "notes.suggested.reject";
        r30 = Reflect.apply(r24, r1, [r30]);
      } else {
        r31 = "notes.suggested.rejected";
        r30 = Reflect.apply(r24, r1, [r31]);
      }
      r22.children = r30;
      r22 = Reflect.apply(r29, r1, [r27, r22]);
      r15.children = r22;
      r15 = Reflect.apply(r18, r1, [r17, r15]);
      r14[1] = r15;
      r11.children = r14;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r10[1] = r11;
      r7.children = r10;
      r8 = Reflect.apply(r9, r1, [r8, r7]);
      r7 = [];
      r7[0] = r8;
      r10 = r21.jsxs;
      r9 = r16.View;
      r8 = {style: null, children: null};
      r11 = r23.columns;
      r8.style = r11;
      r13 = r21.jsxs;
      r12 = r16.View;
      r11 = {style: null, children: null};
      r14 = r23.column;
      r11.style = r14;
      r17 = r21.jsx;
      r15 = r20.default;
      r14 = {style: null, children: null};
      r22 = r23.columnTitle;
      r18 = [];
      r18[0] = r22;
      r22 = {color: null};
      r27 = r26.textMuted;
      r22.color = r27;
      r18[1] = r22;
      r14.style = r18;
      r18 = "notes.suggested.before";
      r18 = Reflect.apply(r24, r1, [r18]);
      r14.children = r18;
      r15 = Reflect.apply(r17, r1, [r15, r14]);
      r14 = [];
      r14[0] = r15;
      r18 = r21.jsx;
      r17 = r16.ScrollView;
      r15 = {style: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, children: null};
      r22 = r23.columnScroll;
      r15.style = r22;
      r22 = r28.length;
      r0 = 0;
      if (!(r22 === r0)) {
        r27 = r28.map;
        r22 = make37042(r19);
        r22 = Reflect.apply(r27, r28, [r22]);
      } else {
        r29 = r21.jsx;
        r28 = r20.default;
        r27 = {style: null, children: null};
        r31 = r23.columnTitle;
        r30 = [];
        r30[0] = r31;
        r31 = {color: null};
        r32 = r26.textMuted;
        r31.color = r32;
        r30[1] = r31;
        r27.style = r30;
        r30 = "notes.suggested.beforeEmpty";
        r30 = Reflect.apply(r24, r1, [r30]);
        r27.children = r30;
        r22 = Reflect.apply(r29, r1, [r28, r27]);
      }
      r15.children = r22;
      r15 = Reflect.apply(r18, r1, [r17, r15]);
      r14[1] = r15;
      r11.children = r14;
      r12 = Reflect.apply(r13, r1, [r12, r11]);
      r11 = [];
      r11[0] = r12;
      r14 = r21.jsxs;
      r13 = r16.View;
      r12 = {style: null, children: null};
      r15 = r23.column;
      r12.style = r15;
      r18 = r21.jsx;
      r17 = r20.default;
      r15 = {style: null, children: null};
      r27 = r23.columnTitle;
      r22 = [];
      r22[0] = r27;
      r27 = {color: null};
      r28 = r26.textMuted;
      r27.color = r28;
      r22[1] = r27;
      r15.style = r22;
      r22 = "notes.suggested.after";
      r22 = Reflect.apply(r24, r1, [r22]);
      r15.children = r22;
      r17 = Reflect.apply(r18, r1, [r17, r15]);
      r15 = [];
      r15[0] = r17;
      r18 = r21.jsx;
      r17 = r16.ScrollView;
      r16 = {style: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, children: null};
      r22 = r23.columnScroll;
      r16.style = r22;
      r22 = r25.length;
      if (!(r22 === r0)) {
        r22 = r25.map;
        r19 = make37043(r19);
        r19 = Reflect.apply(r22, r25, [r19]);
      } else {
        r22 = r21.jsx;
        r21 = r20.default;
        r20 = {style: null, children: null};
        r25 = r23.columnTitle;
        r23 = [];
        r23[0] = r25;
        r25 = {color: null};
        r26 = r26.textMuted;
        r25.color = r26;
        r23[1] = r25;
        r20.style = r23;
        r23 = "notes.suggested.afterEmpty";
        r23 = Reflect.apply(r24, r1, [r23]);
        r20.children = r23;
        r19 = Reflect.apply(r22, r1, [r21, r20]);
      }
      r16.children = r19;
      r16 = Reflect.apply(r18, r1, [r17, r16]);
      r15[1] = r16;
      r12.children = r15;
      r12 = Reflect.apply(r14, r1, [r13, r12]);
      r11[1] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[1] = r8;
      r4.children = r7;
      r3 = r3.id;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F32842 · onPress
  function make32842(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[9];
      const value2 = env.p.p;
      const value3 = value2[0];
      const value4 = value2[1];
      const value5 = value4[9];
      const value6 = value3(value5);
      const get_suggestedWithFileDecision = value6.suggestedWithFileDecision;
      const value7 = env[0];
      const value8 = get_p[7];
      const value9 = get_suggestedWithFileDecision(value7, value8, "accepted");
      return value(value9);
    }, env);
  }

  // F32843 · onPress
  function make32843(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[9];
      const value2 = env.p.p;
      const value3 = value2[0];
      const value4 = value2[1];
      const value5 = value4[9];
      const value6 = value3(value5);
      const get_suggestedWithFileDecision = value6.suggestedWithFileDecision;
      const value7 = env[0];
      const value8 = get_p[7];
      const value9 = get_suggestedWithFileDecision(value7, value8, "rejected");
      return value(value9);
    }, env);
  }

  // F37039
  function make37039(env) {
    return H.capture(function fn37039(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = globalThis;
      r4 = H.globalValue("Set");
      r3 = void 0;
      r5 = arg1;
      r6 = r3;
      r1 = Reflect.construct(r4, [r5]);
      r1 = H.isObject(r1) ? r1 : r3;
      r0 = r2[1];
      if (!(r0)) {
        r4 = r1.delete;
        r3 = r2[0];
        r3 = r3.path;
        r3 = Reflect.apply(r4, r1, [r3]);
      } else {
        r3 = r1.add;
        r2 = r2[0];
        r2 = r2.path;
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      return r1;
    }, env);
  }

  // F37040 · onPress
  function make37040(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[8];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id, "accepted");
    }, env);
  }

  // F37041 · onPress
  function make37041(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[8];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id, "rejected");
    }, env);
  }

  // F37042
  function make37042(env) {
    return H.capture(function fn37042(arg1, arg2) {
      const value = env.p.p;
      const value2 = value[5];
      const get_jsx = value2.jsx;
      const value3 = value[0];
      const value4 = value[1];
      const value5 = value4[12];
      const value6 = value3(value5);
      const get_DiffLine = value6.DiffLine;
      const value7 = {line: null, lineNoWidth: null};
      value7.line = arg1;
      const value8 = env[1];
      value7.lineNoWidth = value8;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "del:", [arg2]);
      return get_jsx(get_DiffLine, value7, value9);
    }, env);
  }

  // F37043
  function make37043(env) {
    return H.capture(function fn37043(arg1, arg2) {
      const value = env.p.p;
      const value2 = value[5];
      const get_jsx = value2.jsx;
      const value3 = value[0];
      const value4 = value[1];
      const value5 = value4[12];
      const value6 = value3(value5);
      const get_DiffLine = value6.DiffLine;
      const value7 = {line: null, lineNoWidth: null};
      value7.line = arg1;
      const value8 = env[1];
      value7.lineNoWidth = value8;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "add:", [arg2]);
      return get_jsx(get_DiffLine, value7, value9);
    }, env);
  }

  return make1972(void 0);
};
