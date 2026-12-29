// Metro 1868 · UpdateSection
module.exports = function(H) {
  // F1869
  function make1869(env) {
    return H.capture(function module1868(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make13005(scope);
      scope[11] = make13006(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13007(scope);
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
      imported5.Platform;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value22 = {section: null, row: null, rowLabel: null, rowLabelGrow: null, rowValue: null, betaLabelRow: null, betaHint: null, separator: null, badgeRow: null, badge: null, badgeText: null, badgeHint: null, button: null, harmonyHint: null, result: null, resultText: null, resultTime: null};
      const value23 = {paddingTop: 6, paddingBottom: 10};
      value22.section = value23;
      const value24 = {minHeight: 44, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12};
      value22.row = value24;
      const value25 = {fontSize: 15, fontWeight: "600"};
      value22.rowLabel = value25;
      const value26 = {flexShrink: 1};
      value22.rowLabelGrow = value26;
      const value27 = {flexShrink: 1, fontSize: 13, textAlign: "right"};
      value22.rowValue = value27;
      const value28 = {flex: 1, minWidth: 0, paddingVertical: 8};
      value22.betaLabelRow = value28;
      const value29 = {marginTop: 2, fontSize: 12, lineHeight: 16};
      value22.betaHint = value29;
      const value30 = {height: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value30.height = get_hairlineWidth;
      value22.separator = value30;
      const value31 = {flexDirection: "row", alignItems: "center", gap: 8, paddingBottom: 10};
      value22.badgeRow = value31;
      const value32 = {borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2};
      value22.badge = value32;
      const value33 = {fontSize: 11, fontWeight: "700"};
      value22.badgeText = value33;
      const value34 = {flex: 1, minWidth: 0, fontSize: 12, lineHeight: 16};
      value22.badgeHint = value34;
      const value35 = {marginTop: 10};
      value22.button = value35;
      const value36 = {marginTop: 10, marginBottom: 2};
      value22.harmonyHint = value36;
      const value37 = {marginTop: 12, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6};
      value22.result = value37;
      const value38 = {fontSize: 13, fontWeight: "600"};
      value22.resultText = value38;
      const value39 = {fontSize: 12};
      value22.resultTime = value39;
      const value40 = Reflect.apply(get_create, get_StyleSheet, [value22]);
      scope[12] = value40;
      return void 0;
    }, env);
  }

  // F13005 · readNativeMeta
  function make13005(env) {
    return H.capture(function readNativeMeta() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = void 0;
              r1 = void 0;
              r0 = void 0;
              handler = 111;
              r3 = env;
              r3 = r3[4];
              r3 = r3.NativeModules;
              r3 = r3.DSHAppMeta;
              r2 = r3;
              if (!r3) { block = 107; continue; }
              r3 = r2;
              r3 = r3.getBuildMetadata;
              if (!(typeof r3 === "function")) { block = 107; continue; }
              r3 = r2;
              r2 = r3.getBuildMetadata;
              r2 = Reflect.apply(r2, r3, []);
              r1 = r2;
              if (!r2) { block = 107; continue; }
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r1 = Reflect.apply(r2, r3, [r1]);
              r0 = r1;
              if (!r1) { block = 107; continue; }
              r1 = r0;
              r1 = r1.versionName;
              if (typeof r1 === "string") { block = 109; continue; }
            case 107:
              handler = 111;
              block = 113; continue;
            case 109:
              handler = -1;
              return r0;
            case 111:
              handler = -1;
              r0 = caught;
            case 113:
              handler = -1;
              r0 = null;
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

  // F13006 · InfoRow
  function make13006(env) {
    return H.capture(function InfoRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r2 = arg1;
            r4 = r9[0];
            r3 = r9[1];
            r3 = r3[10];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.c;
            r0 = 13;
            r4 = Reflect.apply(r3, r1, [r0]);
            r8 = r2.label;
            r3 = r2.value;
            r5 = r2.colors;
            r6 = r4[0];
            r2 = r5.text;
            if (!(r6 === r2)) { block = 72; continue; }
            r7 = r4[1];
            block = 130; continue;
          case 72:
            r2 = r9[12];
            r6 = r2.rowLabel;
            r2 = [];
            r2[0] = r6;
            r6 = {color: null};
            r10 = r5.text;
            r6.color = r10;
            r2[1] = r6;
            r6 = r5.text;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r2;
            r7 = r2;
          case 130:
            r2 = r4[2];
            if (!(r2 === r8)) { block = 152; continue; }
            r2 = r4[3];
            if (!(r2 === r7)) { block = 152; continue; }
            r6 = r4[4];
            block = 214; continue;
          case 152:
            r2 = r9[9];
            r11 = r2.jsx;
            r2 = r9[8];
            r10 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r7;
            r2.children = r8;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r0 = 2;
            r4[r0] = r8;
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r2;
            r6 = r2;
          case 214:
            r7 = r4[5];
            r2 = r5.textMuted;
            if (!(r7 === r2)) { block = 233; continue; }
            r7 = r4[6];
            block = 292; continue;
          case 233:
            r2 = r9[12];
            r8 = r2.rowValue;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r10 = r5.textMuted;
            r8.color = r10;
            r2[1] = r8;
            r5 = r5.textMuted;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r2;
            r7 = r2;
          case 292:
            r2 = r4[7];
            if (!(r2 === r7)) { block = 314; continue; }
            r2 = r4[8];
            if (!(r2 === r3)) { block = 314; continue; }
            r5 = r4[9];
            block = 380; continue;
          case 314:
            r2 = r9[9];
            r10 = r2.jsx;
            r2 = r9[8];
            r8 = r2.default;
            r2 = {style: null, numberOfLines: 1, children: null};
            r2.style = r7;
            r2.children = r3;
            r2 = Reflect.apply(r10, r1, [r8, r2]);
            r0 = 7;
            r4[r0] = r7;
            r0 = 8;
            r4[r0] = r3;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 380:
            r2 = r4[10];
            if (!(r2 === r6)) { block = 402; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 402; continue; }
            r2 = r4[12];
            block = 485; continue;
          case 402:
            r3 = r9[9];
            r8 = r3.jsxs;
            r3 = r9[4];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[12];
            r9 = r9.row;
            r3.style = r9;
            r9 = [];
            r9[0] = r6;
            r9[1] = r5;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 10;
            r4[r0] = r6;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r3;
            r2 = r3;
          case 485:
            return r2;
        }
      }
    }, env);
  }

  // F13007 · UpdateSection
  function make13007(env) {
    return H.capture(function UpdateSection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = env;
            r30 = H.scope(env);
            r29 = r20[0];
            r27 = r20[1];
            r5 = r27[10];
            r1 = void 0;
            r5 = Reflect.apply(r29, r1, [r5]);
            r5 = r5.c;
            r0 = 73;
            r7 = Reflect.apply(r5, r1, [r0]);
            r5 = r27[11];
            r5 = Reflect.apply(r29, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r22 = r5.colors;
            r5 = r27[12];
            r5 = Reflect.apply(r29, r1, [r5]);
            r5 = r5.useT;
            r11 = Reflect.apply(r5, r1, []);
            r30[0] = r11;
            r5 = r27[13];
            r5 = Reflect.apply(r29, r1, [r5]);
            r5 = r5.useUpdateCheck;
            r5 = Reflect.apply(r5, r1, []);
            r6 = r5.info;
            r30[1] = r6;
            r25 = r5.checking;
            r21 = r5.msg;
            r10 = r5.msgKind;
            r12 = r5.check;
            r30[2] = r12;
            r19 = r5.clear;
            r30[3] = r19;
            r5 = r27[14];
            r5 = Reflect.apply(r29, r1, [r5]);
            r5 = r5.useDialog;
            r5 = Reflect.apply(r5, r1, []);
            r9 = r5.confirm;
            r30[4] = r9;
            r8 = r7[0];
            r32 = globalThis;
            r13 = H.globalValue("Symbol");
            r5 = r13.for;
            r18 = "react.memo_cache_sentinel";
            r5 = Reflect.apply(r5, r13, [r18]);
            if (r8 === r5) { block = 215; continue; }
            r5 = r7[0];
            block = 243; continue;
          case 215:
            r8 = r27[15];
            r8 = Reflect.apply(r29, r1, [r8]);
            r8 = r8.isDevBuildPackage;
            r8 = Reflect.apply(r8, r1, []);
            r0 = 0;
            r7[r0] = r8;
            r5 = r8;
          case 243:
            r13 = r7[1];
            r14 = H.globalValue("Symbol");
            r8 = r14.for;
            r8 = Reflect.apply(r8, r14, [r18]);
            if (r13 === r8) { block = 273; continue; }
            r14 = r7[1];
            block = 293; continue;
          case 273:
            r8 = {kind: "reading"};
            r0 = 1;
            r7[r0] = r8;
            r14 = r8;
          case 293:
            r8 = r20[3];
            r13 = r8.useState;
            r14 = Reflect.apply(r13, r1, [r14]);
            r15 = r14;
            r13 = H.begin(r15);
            r14 = r15;
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r16 = r13;
            r3 = r16 === r1;
            r16 = void 0;
            if (r3) { block = 335; continue; }
            r16 = r14;
          case 335:
            r14 = void 0;
            if (r3) { block = 365; continue; }
            step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
            r17 = r13;
            r2 = r17 === r1;
            r14 = void 0;
            r3 = r2;
            if (r2) { block = 365; continue; }
            r14 = r15;
            r3 = r2;
          case 365:
            r30[5] = r14;
            if (r3) { block = 375; continue; }
            H.close(r13, false);
          case 375:
            r13 = r8.useState;
            r3 = null;
            r13 = Reflect.apply(r13, r1, [r3]);
            r17 = r13;
            r14 = H.begin(r17);
            r13 = r17;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r13 = r14;
            r2 = r13 === r1;
            r13 = void 0;
            if (r2) { block = 415; continue; }
            r13 = r15;
          case 415:
            r15 = void 0;
            if (r2) { block = 445; continue; }
            step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
            r23 = r14;
            r4 = r23 === r1;
            r15 = void 0;
            r2 = r4;
            if (r4) { block = 445; continue; }
            r15 = r17;
            r2 = r4;
          case 445:
            r30[6] = r15;
            if (r2) { block = 455; continue; }
            H.close(r14, false);
          case 455:
            r14 = r8.useState;
            r15 = Reflect.apply(r14, r1, [r3]);
            r17 = r15;
            r14 = H.begin(r17);
            r15 = r17;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r23 = r14;
            r2 = r23 === r1;
            r23 = void 0;
            if (r2) { block = 493; continue; }
            r23 = r15;
          case 493:
            r15 = void 0;
            if (r2) { block = 523; continue; }
            step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
            r24 = r14;
            r4 = r24 === r1;
            r15 = void 0;
            r2 = r4;
            if (r4) { block = 523; continue; }
            r15 = r17;
            r2 = r4;
          case 523:
            r30[7] = r15;
            if (r2) { block = 533; continue; }
            H.close(r14, false);
          case 533:
            r14 = r27[16];
            r14 = Reflect.apply(r29, r1, [r14]);
            r14 = r14.useBetaUpdates;
            r28 = Reflect.apply(r14, r1, []);
            r15 = r7[2];
            r17 = H.globalValue("Symbol");
            r14 = r17.for;
            r14 = Reflect.apply(r14, r17, [r18]);
            if (r15 === r14) { block = 586; continue; }
            r15 = r7[2];
            r14 = r7[3];
            block = 615; continue;
          case 586:
            r17 = make24139(r30);
            r18 = [];
            r0 = 2;
            r7[r0] = r17;
            r0 = 3;
            r7[r0] = r18;
            r14 = r18;
            r15 = r17;
          case 615:
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r1, [r15, r14]);
            r8 = r7[4];
            if (!(r8 === r12)) { block = 640; continue; }
            r24 = r7[5];
            block = 692; continue;
          case 640:
            r15 = H.scope(r30);
            r8 = make32560(r15);
            r14 = r20[2];
            r17 = r14.default;
            r14 = make32561(r15);
            r14 = Reflect.apply(r17, r1, [r14]);
            r15[0] = r14;
            r0 = 4;
            r7[r0] = r12;
            r0 = 5;
            r7[r0] = r8;
            r24 = r8;
          case 692:
            r30[8] = r24;
            r8 = r7[6];
            if (!(r8 === r9)) { block = 718; continue; }
            r8 = r7[7];
            if (!(r8 === r11)) { block = 718; continue; }
            r26 = r7[8];
            block = 777; continue;
          case 718:
            r14 = H.scope(r30);
            r8 = make32562(r14);
            r12 = r20[2];
            r15 = r12.default;
            r12 = make32563(r14);
            r12 = Reflect.apply(r15, r1, [r12]);
            r14[0] = r12;
            r0 = 6;
            r7[r0] = r9;
            r0 = 7;
            r7[r0] = r11;
            r0 = 8;
            r7[r0] = r8;
            r26 = r8;
          case 777:
            r30[9] = r26;
            r8 = r7[9];
            if (!(r8 === r19)) { block = 803; continue; }
            r8 = r7[10];
            if (!(r8 === r6)) { block = 803; continue; }
            r18 = r7[11];
            block = 832; continue;
          case 803:
            r8 = make24140(r30);
            r0 = 9;
            r7[r0] = r19;
            r0 = 10;
            r7[r0] = r6;
            r0 = 11;
            r7[r0] = r8;
            r18 = r8;
          case 832:
            r9 = r7[12];
            r8 = r22.primary;
            if (!(r9 === r8)) { block = 889; continue; }
            r9 = r7[13];
            r8 = r22.textMuted;
            if (!(r9 === r8)) { block = 889; continue; }
            r9 = r7[14];
            r8 = r22.white;
            if (!(r9 === r8)) { block = 889; continue; }
            r8 = r7[15];
            if (!(r8 === r11)) { block = 889; continue; }
            r9 = r7[16];
            block = 1227; continue;
          case 889:
            r8 = null;
            if (!r5) { block = 1173; continue; }
            r33 = r20[9];
            r15 = r33.jsxs;
            r17 = r20[4];
            r14 = r17.View;
            r12 = {style: null, children: null};
            r35 = r20[12];
            r31 = r35.badgeRow;
            r12.style = r31;
            r36 = r33.jsx;
            r34 = r17.View;
            r17 = {style: null, children: null};
            r37 = r35.badge;
            r31 = [];
            r31[0] = r37;
            r37 = {backgroundColor: null};
            r38 = r22.primary;
            r37.backgroundColor = r38;
            r31[1] = r37;
            r17.style = r31;
            r39 = r33.jsx;
            r31 = r20[8];
            r38 = r31.default;
            r37 = {style: null, children: null};
            r41 = r35.badgeText;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r42 = r22.white;
            r41.color = r42;
            r40[1] = r41;
            r37.style = r40;
            r40 = "update.section.devBadge";
            r40 = Reflect.apply(r11, r1, [r40]);
            r37.children = r40;
            r37 = Reflect.apply(r39, r1, [r38, r37]);
            r17.children = r37;
            r34 = Reflect.apply(r36, r1, [r34, r17]);
            r17 = [];
            r17[0] = r34;
            r34 = r33.jsx;
            r33 = r31.default;
            r31 = {style: null, numberOfLines: 2, children: null};
            r36 = r35.badgeHint;
            r35 = [];
            r35[0] = r36;
            r36 = {color: null};
            r37 = r22.textMuted;
            r36.color = r37;
            r35[1] = r36;
            r31.style = r35;
            r35 = "update.section.devHint";
            r35 = Reflect.apply(r11, r1, [r35]);
            r31.children = r35;
            r31 = Reflect.apply(r34, r1, [r33, r31]);
            r17[1] = r31;
            r12.children = r17;
            r8 = Reflect.apply(r15, r1, [r14, r12]);
          case 1173:
            r12 = r22.primary;
            r0 = 12;
            r7[r0] = r12;
            r12 = r22.textMuted;
            r0 = 13;
            r7[r0] = r12;
            r12 = r22.white;
            r0 = 14;
            r7[r0] = r12;
            r0 = 15;
            r7[r0] = r11;
            r0 = 16;
            r7[r0] = r8;
            r9 = r8;
          case 1227:
            r8 = r7[17];
            if (!(r8 === r11)) { block = 1241; continue; }
            r14 = r7[18];
            block = 1267; continue;
          case 1241:
            r8 = "update.section.appVersion";
            r8 = Reflect.apply(r11, r1, [r8]);
            r0 = 17;
            r7[r0] = r11;
            r0 = 18;
            r7[r0] = r8;
            r14 = r8;
          case 1267:
            r8 = r7[19];
            if (!(r8 === r22)) { block = 1292; continue; }
            r8 = r7[20];
            if (!(r8 === r14)) { block = 1292; continue; }
            r8 = r7[21];
            block = 1421; continue;
          case 1292:
            r12 = r20[9];
            r17 = r12.jsx;
            r15 = r20[11];
            r12 = {label: null, value: null, colors: null};
            r12.label = r14;
            r31 = r27[18];
            r31 = Reflect.apply(r29, r1, [r31]);
            r37 = r31.APP_VERSION;
            r31 = r27[18];
            r31 = Reflect.apply(r29, r1, [r31]);
            r47 = r31.APP_BUILD_NUMBER;
            r31 = H.globalValue("HermesInternal");
            r35 = r31.concat;
            r46 = ")";
            r48 = " (build ";
            r50 = "v";
            r49 = r37;
            r31 = Reflect.apply(r35, r50, [r49, r48, r47, r46]);
            r12.value = r31;
            r12.colors = r22;
            r12 = Reflect.apply(r17, r1, [r15, r12]);
            r0 = 19;
            r7[r0] = r22;
            r0 = 20;
            r7[r0] = r14;
            r0 = 21;
            r7[r0] = r12;
            r8 = r12;
          case 1421:
            r14 = r7[22];
            r12 = r22.border;
            if (!(r14 === r12)) { block = 1440; continue; }
            r17 = r7[23];
            block = 1533; continue;
          case 1440:
            r12 = r20[9];
            r15 = r12.jsx;
            r12 = r20[4];
            r14 = r12.View;
            r12 = {style: null};
            r31 = r20[12];
            r33 = r31.separator;
            r31 = [];
            r31[0] = r33;
            r33 = {backgroundColor: null};
            r34 = r22.border;
            r33.backgroundColor = r34;
            r31[1] = r33;
            r12.style = r31;
            r12 = Reflect.apply(r15, r1, [r14, r12]);
            r14 = r22.border;
            r0 = 22;
            r7[r0] = r14;
            r0 = 23;
            r7[r0] = r12;
            r17 = r12;
          case 1533:
            r12 = r7[24];
            if (!(r12 === r11)) { block = 1547; continue; }
            r15 = r7[25];
            block = 1573; continue;
          case 1547:
            r12 = "update.section.runBundle";
            r12 = Reflect.apply(r11, r1, [r12]);
            r0 = 24;
            r7[r0] = r11;
            r0 = 25;
            r7[r0] = r12;
            r15 = r12;
          case 1573:
            r14 = r7[26];
            r12 = r16.id;
            if (!(r14 === r12)) { block = 1616; continue; }
            r14 = r7[27];
            r12 = r16.kind;
            if (!(r14 === r12)) { block = 1616; continue; }
            r12 = r7[28];
            if (!(r12 === r11)) { block = 1616; continue; }
            r14 = r7[29];
            block = 1796; continue;
          case 1616:
            r31 = r16.kind;
            r12 = "ota";
            if (r31 === r12) { block = 1730; continue; }
            r31 = r16.kind;
            r12 = "pending";
            if (r31 === r12) { block = 1703; continue; }
            r31 = r16.kind;
            r12 = "builtin";
            if (r31 === r12) { block = 1692; continue; }
            r31 = r16.kind;
            r12 = "unknown";
            if (r31 === r12) { block = 1681; continue; }
            r12 = "update.section.reading";
            r12 = Reflect.apply(r11, r1, [r12]);
            block = 1690; continue;
          case 1681:
            r31 = "common.unknown";
            r12 = Reflect.apply(r11, r1, [r31]);
          case 1690:
            block = 1701; continue;
          case 1692:
            r31 = "update.section.builtinBundle";
            r12 = Reflect.apply(r11, r1, [r31]);
          case 1701:
            block = 1728; continue;
          case 1703:
            r33 = {id: null};
            r31 = r16.id;
            r33.id = r31;
            r31 = "update.section.pendingOta";
            r12 = Reflect.apply(r11, r1, [r31, r33]);
          case 1728:
            block = 1755; continue;
          case 1730:
            r33 = {id: null};
            r31 = r16.id;
            r33.id = r31;
            r31 = "update.section.appliedOta";
            r12 = Reflect.apply(r11, r1, [r31, r33]);
          case 1755:
            r31 = r16.id;
            r0 = 26;
            r7[r0] = r31;
            r16 = r16.kind;
            r0 = 27;
            r7[r0] = r16;
            r0 = 28;
            r7[r0] = r11;
            r0 = 29;
            r7[r0] = r12;
            r14 = r12;
          case 1796:
            r12 = r7[30];
            if (!(r12 === r22)) { block = 1826; continue; }
            r12 = r7[31];
            if (!(r12 === r15)) { block = 1826; continue; }
            r12 = r7[32];
            if (!(r12 === r14)) { block = 1826; continue; }
            r16 = r7[33];
            block = 1898; continue;
          case 1826:
            r12 = r20[9];
            r33 = r12.jsx;
            r31 = r20[11];
            r12 = {label: null, value: null, colors: null};
            r12.label = r15;
            r12.value = r14;
            r12.colors = r22;
            r12 = Reflect.apply(r33, r1, [r31, r12]);
            r0 = 30;
            r7[r0] = r22;
            r0 = 31;
            r7[r0] = r15;
            r0 = 32;
            r7[r0] = r14;
            r0 = 33;
            r7[r0] = r12;
            r16 = r12;
          case 1898:
            r12 = r7[34];
            if (!(r12 === r22)) { block = 1931; continue; }
            r12 = r7[35];
            if (!(r12 === r13)) { block = 1931; continue; }
            r12 = r7[36];
            if (!(r12 === r11)) { block = 1931; continue; }
            r15 = r7[37];
            block = 2161; continue;
          case 1931:
            r12 = null;
            if (!r13) { block = 2130; continue; }
            r35 = r20[9];
            r33 = r35.jsxs;
            r31 = r35.Fragment;
            r14 = {children: null};
            r37 = r35.jsx;
            r34 = r20[4];
            r36 = r34.View;
            r34 = {style: null};
            r38 = r20[12];
            r39 = r38.separator;
            r38 = [];
            r38[0] = r39;
            r39 = {backgroundColor: null};
            r40 = r22.border;
            r39.backgroundColor = r40;
            r38[1] = r39;
            r34.style = r38;
            r36 = Reflect.apply(r37, r1, [r36, r34]);
            r34 = [];
            r34[0] = r36;
            r37 = r35.jsx;
            r36 = r20[11];
            r35 = {label: null, value: null, colors: null};
            r38 = "update.section.nativeVersion";
            r38 = Reflect.apply(r11, r1, [r38]);
            r35.label = r38;
            r39 = {version: null, code: null};
            r38 = r13.versionName;
            r39.version = r38;
            r38 = r13.versionCode;
            r39.code = r38;
            r38 = "update.section.nativeBuild";
            r38 = Reflect.apply(r11, r1, [r38, r39]);
            r35.value = r38;
            r35.colors = r22;
            r35 = Reflect.apply(r37, r1, [r36, r35]);
            r34[1] = r35;
            r14.children = r34;
            r12 = Reflect.apply(r33, r1, [r31, r14]);
          case 2130:
            r0 = 34;
            r7[r0] = r22;
            r0 = 35;
            r7[r0] = r13;
            r0 = 36;
            r7[r0] = r11;
            r0 = 37;
            r7[r0] = r12;
            r15 = r12;
          case 2161:
            r13 = r7[38];
            r12 = r22.border;
            if (!(r13 === r12)) { block = 2180; continue; }
            r14 = r7[39];
            block = 2273; continue;
          case 2180:
            r12 = r20[9];
            r31 = r12.jsx;
            r12 = r20[4];
            r13 = r12.View;
            r12 = {style: null};
            r33 = r20[12];
            r34 = r33.separator;
            r33 = [];
            r33[0] = r34;
            r34 = {backgroundColor: null};
            r35 = r22.border;
            r34.backgroundColor = r35;
            r33[1] = r34;
            r12.style = r33;
            r12 = Reflect.apply(r31, r1, [r13, r12]);
            r13 = r22.border;
            r0 = 38;
            r7[r0] = r13;
            r0 = 39;
            r7[r0] = r12;
            r14 = r12;
          case 2273:
            r12 = r7[40];
            if (!(r12 === r28)) { block = 2332; continue; }
            r13 = r7[41];
            r12 = r22.text;
            if (!(r13 === r12)) { block = 2332; continue; }
            r13 = r7[42];
            r12 = r22.textMuted;
            if (!(r13 === r12)) { block = 2332; continue; }
            r12 = r7[43];
            if (!(r12 === r26)) { block = 2332; continue; }
            r12 = r7[44];
            if (!(r12 === r11)) { block = 2332; continue; }
            r13 = r7[45];
            block = 2704; continue;
          case 2332:
            r35 = r20[9];
            r33 = r35.jsxs;
            r34 = r20[4];
            r31 = r34.View;
            r12 = {style: null, children: null};
            r43 = r20[12];
            r36 = r43.row;
            r12.style = r36;
            r37 = r35.jsxs;
            r36 = r34.View;
            r34 = {style: null, children: null};
            r38 = r43.betaLabelRow;
            r34.style = r38;
            r42 = r35.jsx;
            r40 = r20[8];
            r41 = r40.default;
            r39 = {style: null, children: null};
            r44 = r43.rowLabel;
            r38 = [];
            r38[0] = r44;
            r44 = r43.rowLabelGrow;
            r38[1] = r44;
            r44 = {color: null};
            r45 = r22.text;
            r44.color = r45;
            r38[2] = r44;
            r39.style = r38;
            r38 = "update.beta.title";
            r44 = Reflect.apply(r11, r1, [r38]);
            r39.children = r44;
            r41 = Reflect.apply(r42, r1, [r41, r39]);
            r39 = [];
            r39[0] = r41;
            r42 = r35.jsx;
            r41 = r40.default;
            r40 = {style: null, children: null};
            r44 = r43.betaHint;
            r43 = [];
            r43[0] = r44;
            r44 = {color: null};
            r45 = r22.textMuted;
            r44.color = r45;
            r43[1] = r44;
            r40.style = r43;
            r43 = "update.beta.hint";
            r43 = Reflect.apply(r11, r1, [r43]);
            r40.children = r43;
            r40 = Reflect.apply(r42, r1, [r41, r40]);
            r39[1] = r40;
            r34.children = r39;
            r36 = Reflect.apply(r37, r1, [r36, r34]);
            r34 = [];
            r34[0] = r36;
            r37 = r35.jsx;
            r35 = r20[6];
            r36 = r35.default;
            r35 = {value: null, onValueChange: null, accessibilityLabel: null};
            r35.value = r28;
            r39 = make24141(r30);
            r35.onValueChange = r39;
            r38 = Reflect.apply(r11, r1, [r38]);
            r35.accessibilityLabel = r38;
            r35 = Reflect.apply(r37, r1, [r36, r35]);
            r34[1] = r35;
            r12.children = r34;
            r12 = Reflect.apply(r33, r1, [r31, r12]);
            r0 = 40;
            r7[r0] = r28;
            r28 = r22.text;
            r0 = 41;
            r7[r0] = r28;
            r28 = r22.textMuted;
            r0 = 42;
            r7[r0] = r28;
            r0 = 43;
            r7[r0] = r26;
            r0 = 44;
            r7[r0] = r11;
            r0 = 45;
            r7[r0] = r12;
            r13 = r12;
          case 2704:
            r12 = r7[46];
            if (!(r12 === r25)) { block = 2750; continue; }
            r26 = r7[47];
            r12 = r22.textMuted;
            if (!(r26 === r12)) { block = 2750; continue; }
            r12 = r7[48];
            if (!(r12 === r24)) { block = 2750; continue; }
            r12 = r7[49];
            if (!(r12 === r11)) { block = 2750; continue; }
            r12 = r7[50];
            block = 2885; continue;
          case 2750:
            r26 = r20[9];
            r28 = r26.jsx;
            r26 = r20[5];
            r26 = r26.default;
            if (r5) { block = 2782; continue; }
            r5 = "update.check";
            r31 = Reflect.apply(r11, r1, [r5]);
            block = 2791; continue;
          case 2782:
            r5 = "update.checkDev";
            r31 = Reflect.apply(r11, r1, [r5]);
          case 2791:
            r5 = {title: null, onPress: null, disabled: null, loading: null, style: null};
            r5.title = r31;
            r30 = make24142(r30);
            r5.onPress = r30;
            r5.disabled = r25;
            r5.loading = r25;
            r30 = r20[12];
            r30 = r30.button;
            r5.style = r30;
            r5 = Reflect.apply(r28, r1, [r26, r5]);
            r0 = 46;
            r7[r0] = r25;
            r25 = r22.textMuted;
            r0 = 47;
            r7[r0] = r25;
            r0 = 48;
            r7[r0] = r24;
            r0 = 49;
            r7[r0] = r11;
            r0 = 50;
            r7[r0] = r5;
            r12 = r5;
          case 2885:
            r5 = r7[51];
            if (!(r5 === r23)) { block = 2958; continue; }
            r11 = r7[52];
            r5 = r22.error;
            if (!(r11 === r5)) { block = 2958; continue; }
            r11 = r7[53];
            r5 = r22.success;
            if (!(r11 === r5)) { block = 2958; continue; }
            r11 = r7[54];
            r5 = r22.textMuted;
            if (!(r11 === r5)) { block = 2958; continue; }
            r5 = r7[55];
            if (!(r5 === r21)) { block = 2958; continue; }
            r5 = r7[56];
            if (!(r5 === r10)) { block = 2958; continue; }
            r11 = r7[57];
            block = 3494; continue;
          case 2958:
            r5 = null;
            if (!r21) { block = 3426; continue; }
            r30 = r20[9];
            r26 = r30.jsxs;
            r24 = r20[4];
            r25 = r24.View;
            r24 = {style: null, children: null};
            r33 = r20[12];
            r28 = r33.result;
            r24.style = r28;
            r28 = "ok";
            if (r10 === r28) { block = 3059; continue; }
            r34 = r30.jsx;
            r28 = r27[21];
            r28 = Reflect.apply(r29, r1, [r28]);
            r31 = r28.IconWarningOutline16;
            r28 = {size: 15, color: null};
            r35 = r22.error;
            r28.color = r35;
            r28 = Reflect.apply(r34, r1, [r31, r28]);
            block = 3105; continue;
          case 3059:
            r31 = r30.jsx;
            r27 = r27[21];
            r27 = Reflect.apply(r29, r1, [r27]);
            r29 = r27.IconCheckOutline16;
            r27 = {size: 15, color: null};
            r34 = r22.success;
            r27.color = r34;
            r28 = Reflect.apply(r31, r1, [r29, r27]);
          case 3105:
            r27 = [];
            r27[0] = r28;
            r34 = r30.jsx;
            r29 = r20[8];
            r31 = r29.default;
            r28 = r33.resultText;
            r35 = [];
            r35[0] = r28;
            r28 = "error";
            if (r10 === r28) { block = 3157; continue; }
            r37 = r22.success;
            block = 3162; continue;
          case 3157:
            r37 = r22.error;
          case 3162:
            r28 = {style: null, children: null};
            r36 = {color: null};
            r36.color = r37;
            r35[1] = r36;
            r28.style = r35;
            r28.children = r21;
            r28 = Reflect.apply(r34, r1, [r31, r28]);
            r27[1] = r28;
            r28 = null;
            if (!r23) { block = 3412; continue; }
            r31 = r30.jsxs;
            r30 = r29.default;
            r29 = {style: null, children: null};
            r34 = r33.resultTime;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r35 = r22.textMuted;
            r34.color = r35;
            r33[1] = r34;
            r29.style = r33;
            r33 = r23.getHours;
            r35 = Reflect.apply(r33, r23, []);
            r0 = 10;
            if (r35 < r0) { block = 3291; continue; }
            r33 = H.globalValue("String");
            r36 = Reflect.apply(r33, r1, [r35]);
            block = 3313; continue;
          case 3291:
            r33 = H.globalValue("HermesInternal");
            r34 = r33.concat;
            r33 = "0";
            r36 = Reflect.apply(r34, r33, [r35]);
          case 3313:
            r33 = r23.getMinutes;
            r37 = Reflect.apply(r33, r23, []);
            if (r37 < r0) { block = 3340; continue; }
            r33 = H.globalValue("String");
            r35 = Reflect.apply(r33, r1, [r37]);
            block = 3362; continue;
          case 3340:
            r33 = H.globalValue("HermesInternal");
            r34 = r33.concat;
            r33 = "0";
            r35 = Reflect.apply(r34, r33, [r37]);
          case 3362:
            r32 = H.globalValue("HermesInternal");
            r34 = r32.concat;
            r33 = ":";
            r32 = "";
            r33 = Reflect.apply(r34, r32, [r36, r33, r35]);
            r32 = ["· "];
            r32[1] = r33;
            r29.children = r32;
            r28 = Reflect.apply(r31, r1, [r30, r29]);
          case 3412:
            r27[2] = r28;
            r24.children = r27;
            r5 = Reflect.apply(r26, r1, [r25, r24]);
          case 3426:
            r0 = 51;
            r7[r0] = r23;
            r23 = r22.error;
            r0 = 52;
            r7[r0] = r23;
            r23 = r22.success;
            r0 = 53;
            r7[r0] = r23;
            r22 = r22.textMuted;
            r0 = 54;
            r7[r0] = r22;
            r0 = 55;
            r7[r0] = r21;
            r0 = 56;
            r7[r0] = r10;
            r0 = 57;
            r7[r0] = r5;
            r11 = r5;
          case 3494:
            r5 = r7[58];
            if (!(r5 === r19)) { block = 3524; continue; }
            r5 = r7[59];
            if (!(r5 === r18)) { block = 3524; continue; }
            r5 = r7[60];
            if (!(r5 === r6)) { block = 3524; continue; }
            r10 = r7[61];
            block = 3606; continue;
          case 3524:
            r5 = null;
            if (!r6) { block = 3575; continue; }
            r21 = r20[9];
            r23 = r21.jsx;
            r21 = r20[7];
            r22 = r21.default;
            r21 = {info: null, onClose: null, onBackgroundClose: null};
            r21.info = r6;
            r21.onClose = r18;
            r21.onBackgroundClose = r19;
            r5 = Reflect.apply(r23, r1, [r22, r21]);
          case 3575:
            r0 = 58;
            r7[r0] = r19;
            r0 = 59;
            r7[r0] = r18;
            r0 = 60;
            r7[r0] = r6;
            r0 = 61;
            r7[r0] = r5;
            r10 = r5;
          case 3606:
            r5 = r7[62];
            if (!(r5 === r17)) { block = 3695; continue; }
            r5 = r7[63];
            if (!(r5 === r16)) { block = 3695; continue; }
            r5 = r7[64];
            if (!(r5 === r15)) { block = 3695; continue; }
            r5 = r7[65];
            if (!(r5 === r14)) { block = 3695; continue; }
            r5 = r7[66];
            if (!(r5 === r13)) { block = 3695; continue; }
            r5 = r7[67];
            if (!(r5 === r12)) { block = 3695; continue; }
            r5 = r7[68];
            if (!(r5 === r11)) { block = 3695; continue; }
            r5 = r7[69];
            if (!(r5 === r10)) { block = 3695; continue; }
            r5 = r7[70];
            if (!(r5 === r9)) { block = 3695; continue; }
            r5 = r7[71];
            if (!(r5 === r8)) { block = 3695; continue; }
            r5 = r7[72];
            block = 3867; continue;
          case 3695:
            r6 = r20[9];
            r19 = r6.jsxs;
            r6 = r20[4];
            r18 = r6.View;
            r6 = {style: null, children: null};
            r20 = r20[12];
            r20 = r20.section;
            r6.style = r20;
            r20 = [];
            r20[0] = r9;
            r20[1] = r8;
            r20[2] = r17;
            r20[3] = r16;
            r20[4] = r15;
            r20[5] = r14;
            r20[6] = r13;
            r20[7] = r12;
            r20[8] = r11;
            r20[9] = r10;
            r6.children = r20;
            r6 = Reflect.apply(r19, r1, [r18, r6]);
            r0 = 62;
            r7[r0] = r17;
            r0 = 63;
            r7[r0] = r16;
            r0 = 64;
            r7[r0] = r15;
            r0 = 65;
            r7[r0] = r14;
            r0 = 66;
            r7[r0] = r13;
            r0 = 67;
            r7[r0] = r12;
            r0 = 68;
            r7[r0] = r11;
            r0 = 69;
            r7[r0] = r10;
            r0 = 70;
            r7[r0] = r9;
            r0 = 71;
            r7[r0] = r8;
            r0 = 72;
            r7[r0] = r6;
            r5 = r6;
          case 3867:
            return r5;
        }
      }
    }, env);
  }

  // F24139 · t2
  function make24139(env) {
    return H.capture(function t2() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_readCurrentMarker = value4.readCurrentMarker;
      const value5 = get_readCurrentMarker();
      const get_then = value5.then;
      const value6 = make32558(env);
      const value7 = Reflect.apply(get_then, value5, [value6]);
      const get_catch = value7.catch;
      const value8 = make32559(env);
      Reflect.apply(get_catch, value7, [value8]);
      const value9 = env[6];
      const value10 = get_p[10];
      const value11 = value10();
      value9(value11);
      return void 0;
    }, env);
  }

  // F24140 · dismissCurrent
  function make24140(env) {
    return H.capture(function dismissCurrent() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = r1[1];
      if (r4) {
        r2 = env.p;
        r5 = r2[0];
        r2 = r2[1];
        r3 = r2[20];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.dismissUpdate;
        r2 = r2[20];
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.updateDismissKey;
        r2 = Reflect.apply(r2, r0, [r4]);
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F24141 · onValueChange
  function make24141(env) {
    return H.capture(function onValueChange(arg1) {
      const value = env[9];
      value(arg1);
      return void 0;
    }, env);
  }

  // F24142 · onPress
  function make24142(env) {
    return H.capture(function onPress() {
      const value = env[8];
      value();
      return void 0;
    }, env);
  }

  // F32558
  function make32558(env) {
    return H.capture(function fn32558(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r5 = arg1;
            if (!r5) { block = 138; continue; }
            r2 = r5.otaId;
            r0 = null;
            if (r2 == r0) { block = 138; continue; }
            r2 = r5.runtimeVersion;
            if (!r2) { block = 71; continue; }
            r3 = r5.runtimeVersion;
            r2 = env.p;
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[18];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.RUNTIME_VERSION;
            if (!(r3 === r2)) { block = 138; continue; }
          case 71:
            r3 = r1[5];
            r2 = r5.activated;
            if (r2) { block = 106; continue; }
            r2 = {kind: "pending", id: null};
            r4 = r5.otaId;
            r2.id = r4;
            block = 129; continue;
          case 106:
            r4 = {kind: "ota", id: null};
            r5 = r5.otaId;
            r4.id = r5;
            r2 = r4;
          case 129:
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            return r0;
          case 138:
            r2 = r1[5];
            r0 = void 0;
            r1 = {kind: "builtin"};
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
        }
      }
    }, env);
  }

  // F32559
  function make32559(env) {
    return H.capture(function fn32559() {
      const value = env[5];
      const value2 = {kind: "unknown"};
      return value(value2);
    }, env);
  }

  // F32560 · onCheck
  function make32560(env) {
    return H.capture(function onCheck() {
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

  // F32561
  function make32561(env) {
    return H.capture(function fn32561() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make36912(scope));
    }, env);
  }

  // F32562 · onBetaToggle
  function make32562(env) {
    return H.capture(function onBetaToggle(arg1) {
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

  // F32563
  function make32563(env) {
    return H.capture(function fn32563(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make36913(scope));
    }, env);
  }

  // F36912 · ?anon_0_
  function make36912(env) {
    return H.capture(function fn36912() {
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
              if (r0 === r4) { block = 302; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 265; continue; }
              handler = 254;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 156; continue; }
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 128; continue; }
              r5 = r1[0];
              r5 = r5.p;
              r8 = r5[7];
              r5 = globalThis;
              r5 = H.globalValue("Date");
              r9 = void 0;
              r12 = r9;
              r5 = Reflect.construct(r5, []);
              r7 = void 0;
              r5 = H.isObject(r5) ? r5 : r9;
              r5 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 128:
              handler = 254;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 147:
              handler = 254;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 156:
              handler = 254;
              r5 = 1;
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 226; continue; }
              r7 = env.p;
              r1[0] = r7;
              r7 = r7.p;
              r10 = r7[7];
              r9 = null;
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[2];
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 226:
              handler = 254;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 245:
              handler = 254;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 254:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 265:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 288; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 288:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 300:
              handler = -1;
              throw r0;
            case 302:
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

  // F36913 · ?anon_0_
  function make36913(env) {
    return H.capture(function fn36913(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 486; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 449; continue; }
              handler = 438;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 191; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 438;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 438;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 438;
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 163; continue; }
              r8 = r1[1];
              r8[1] = r0;
              r5 = r8[1];
              if (r5) { block = 245; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 163:
              handler = 438;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 182:
              handler = 438;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 191:
              handler = 438;
              r5 = 1;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 410; continue; }
              r7 = env.p;
              r1[2] = r7;
              r11 = H.scope(null);
              r1[1] = r11;
              r10 = r1[0];
              r11[0] = r10;
              r9 = void 0;
              r11[1] = r9;
              r8 = r11;
              if (r10) { block = 317; continue; }
            case 245:
              handler = 438;
              r10 = r1[2];
              r10 = r10.p.p;
              r12 = r10[0];
              r10 = r10[1];
              r10 = r10[19];
              r11 = void 0;
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.setBetaUpdatesEnabled;
              r8 = r8[0];
              r10 = Reflect.apply(r10, r11, [r8]);
              r1[3] = r4;
              r8 = 1;
              r2 = r8;
              r1[4] = r8;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r10;
              return r8;
            case 317:
              handler = 438;
              r10 = r7.p;
              r8 = r10[4];
              r7 = {title: null, message: null, confirmText: null};
              r11 = r10[0];
              r10 = "update.beta.title";
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.title = r10;
              r10 = "update.beta.confirm";
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.message = r10;
              r10 = "update.beta.confirmAction";
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.confirmText = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 410:
              handler = 438;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 429:
              handler = 438;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 438:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 449:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 484; continue; }
              if (r3 === r4) { block = 472; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 472:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 484:
              handler = -1;
              throw r0;
            case 486:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make1869(void 0);
};
