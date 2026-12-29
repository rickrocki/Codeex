// Metro 2331 · TurnStepRow
module.exports = function(H) {
  // F2332
  function make2332(env) {
    return H.capture(function module2331(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_prettyArgs = make16271(void 0);
      scope[5] = fn_prettyArgs;
      const fn_ThinkBody = make16273(scope);
      scope[8] = fn_ThinkBody;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.StepDetailBody = make16274(scope);
      exports.ThinkBody = fn_ThinkBody;
      exports.default = make16275(scope);
      exports.diffLines = make16272(scope);
      exports.prettyArgs = fn_prettyArgs;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[4];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[5];
      const imported6 = metroRequire(value8);
      scope[4] = imported6;
      const value9 = {think: null, read: null, search: null, write: null, edit: null, bash: null, code: null, others: null};
      const value10 = dependencies[6];
      const imported7 = metroRequire(value10);
      const get_IconThinkOutline14 = imported7.IconThinkOutline14;
      value9.think = get_IconThinkOutline14;
      const value11 = dependencies[6];
      const imported8 = metroRequire(value11);
      const get_IconBrowseOutline14 = imported8.IconBrowseOutline14;
      value9.read = get_IconBrowseOutline14;
      const value12 = dependencies[6];
      const imported9 = metroRequire(value12);
      const get_IconSearchOutline14 = imported9.IconSearchOutline14;
      value9.search = get_IconSearchOutline14;
      const value13 = dependencies[6];
      const imported10 = metroRequire(value13);
      const get_IconEditOutline14 = imported10.IconEditOutline14;
      value9.write = get_IconEditOutline14;
      const value14 = dependencies[6];
      const imported11 = metroRequire(value14);
      const get_IconEditOutline142 = imported11.IconEditOutline14;
      value9.edit = get_IconEditOutline142;
      const value15 = dependencies[6];
      const imported12 = metroRequire(value15);
      const get_IconApiOutline14 = imported12.IconApiOutline14;
      value9.bash = get_IconApiOutline14;
      const value16 = dependencies[6];
      const imported13 = metroRequire(value16);
      const get_IconCodeOutline14 = imported13.IconCodeOutline14;
      value9.code = get_IconCodeOutline14;
      const value17 = dependencies[6];
      const imported14 = metroRequire(value17);
      const get_IconSparkleOutline14 = imported14.IconSparkleOutline14;
      value9.others = get_IconSparkleOutline14;
      scope[6] = value9;
      scope[7] = 24;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value18 = {row: null, leading: null, dot: null, title: null, separator: null, summary: null, chevron: null, subSteps: null, subRow: null, subText: null, body: null, card: null, field: null, fieldLabelSlot: null, fieldLabel: null, fieldValue: null, mono: null, thinkBody: null, thinkText: null, translationRow: null, bodyNote: null, errorRow: null, diffs: null, sectionLabel: null, diffBox: null, diffPath: null, diffCreated: null, diffRemoved: null, diffAdded: null};
      const value19 = {flexDirection: "row", alignItems: "center", minHeight: 24, paddingHorizontal: 2, borderRadius: 6};
      value18.row = value19;
      const value20 = {width: 16, height: 16, alignItems: "center", justifyContent: "center", marginRight: 2};
      value18.leading = value20;
      const value21 = {width: 4, height: 4, borderRadius: 2, marginRight: 6};
      value18.dot = value21;
      const value22 = {fontSize: 13, lineHeight: 24};
      value18.title = value22;
      const value23 = {width: 2, height: 2, borderRadius: 1, marginHorizontal: 8};
      value18.separator = value23;
      const value24 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 24};
      value18.summary = value24;
      const value25 = {width: 14, height: 24, alignItems: "center", justifyContent: "center", marginLeft: 4};
      value18.chevron = value25;
      const value26 = {paddingLeft: 12, paddingTop: 4, gap: 6};
      value18.subSteps = value26;
      const value27 = {flexDirection: "row", alignItems: "center", minHeight: 20, paddingHorizontal: 6};
      value18.subRow = value27;
      const value28 = {flex: 1, minWidth: 0, fontSize: 12, lineHeight: 18};
      value18.subText = value28;
      const value29 = {paddingLeft: 4, paddingRight: 6, paddingTop: 4, paddingBottom: 8, gap: 10};
      value18.body = value29;
      const value30 = {borderWidth: null, borderRadius: 10, overflow: "hidden"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value30.borderWidth = get_hairlineWidth;
      value18.card = value30;
      const value31 = {flexDirection: "row", alignItems: "flex-start", gap: 12, paddingHorizontal: 14, paddingVertical: 10};
      value18.field = value31;
      const value32 = {flexShrink: 0};
      value18.fieldLabelSlot = value32;
      const value33 = {fontSize: 12, lineHeight: 18};
      value18.fieldLabel = value33;
      const value34 = {flex: 1, minWidth: 0};
      value18.fieldValue = value34;
      const value35 = {fontSize: 12, lineHeight: 18};
      value18.mono = value35;
      const value36 = {paddingLeft: 22, paddingRight: 6, paddingTop: 4, paddingBottom: 8, gap: 4};
      value18.thinkBody = value36;
      const value37 = {fontSize: 13, lineHeight: 21};
      value18.thinkText = value37;
      const value38 = {flexDirection: "row", flexWrap: "wrap", alignItems: "center", minHeight: 24, gap: 8};
      value18.translationRow = value38;
      const value39 = {fontSize: 12, lineHeight: 18, paddingLeft: 22, paddingBottom: 6};
      value18.bodyNote = value39;
      const value40 = {paddingLeft: 22, paddingBottom: 6};
      value18.errorRow = value40;
      const value41 = {gap: 6};
      value18.diffs = value41;
      const value42 = {fontSize: 11, lineHeight: 16, paddingLeft: 4};
      value18.sectionLabel = value42;
      const value43 = {borderWidth: null, borderRadius: 10, padding: 10, gap: 4};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value43.borderWidth = get_hairlineWidth2;
      value18.diffBox = value43;
      const value44 = {fontSize: 12, lineHeight: 18};
      value18.diffPath = value44;
      const value45 = {fontSize: 12, lineHeight: 18};
      value18.diffCreated = value45;
      const value46 = {fontSize: 12, lineHeight: 18};
      value18.diffRemoved = value46;
      const value47 = {fontSize: 12, lineHeight: 18};
      value18.diffAdded = value47;
      const value48 = Reflect.apply(get_create, get_StyleSheet, [value18]);
      scope[9] = value48;
      return void 0;
    }, env);
  }

  // F16271 · prettyArgs
  function make16271(env) {
    return H.capture(function prettyArgs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              handler = 46;
              r1 = globalThis;
              r5 = H.globalValue("JSON");
              r4 = r5.stringify;
              r2 = H.globalValue("JSON");
              r1 = r2.parse;
              r3 = Reflect.apply(r1, r2, [r0]);
              r2 = 2;
              r1 = null;
              r1 = Reflect.apply(r4, r5, [r3, r1, r2]);
              handler = -1;
              return r1;
            case 46:
              handler = -1;
              r1 = caught;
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

  // F16272 · diffLines
  function make16272(env) {
    return H.capture(function diffLines(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      if (!(!(typeof r6 === "string"))) {
        r7 = "";
        if (!(r6 === r7)) {
          r5 = env;
          r3 = r6.replace;
          r4 = "\n";
          r2 = new RegExp("\\r\\n", "g");
          r3 = Reflect.apply(r3, r6, [r2, r4]);
          r2 = r3.split;
          r3 = Reflect.apply(r2, r3, [r4]);
          r2 = r3.length;
          r1 = r5[7];
          if (!(r2 <= r1)) {
            r2 = r3.slice;
            r0 = 0;
            r5 = Reflect.apply(r2, r3, [r0, r1]);
            r2 = r5.join;
            r6 = Reflect.apply(r2, r5, [r4]);
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r5 = r2.concat;
            r2 = "\n…";
            r2 = Reflect.apply(r5, r7, [r6, r2]);
            return r2;
          }
          r2 = r3.join;
          r2 = Reflect.apply(r2, r3, [r4]);
          return r2;
        }
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F16273 · ThinkBody
  function make16273(env) {
    return H.capture(function ThinkBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r3 = arg1;
            r6 = r10[0];
            r2 = r10[1];
            r4 = r2[7];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 34;
            r4 = Reflect.apply(r4, r1, [r0]);
            r11 = r3.text;
            r27 = r3.running;
            r26 = r3.identity;
            r7 = r3.children;
            r25 = r3.startWithOriginal;
            r3 = r2[8];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.useReasoningTranslation;
            r29 = void 0;
            r28 = r11;
            r3 = Reflect.apply(r3, r29, [r28, r27, r26, r25]);
            r5 = r2[9];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r5 = r5.colors;
            r2 = r2[10];
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.useT;
            r6 = Reflect.apply(r2, r1, []);
            r14 = r3.failed;
            r13 = r3.toggleOriginal;
            r8 = r4[0];
            r2 = r5.textMuted;
            if (!(r8 === r2)) { block = 161; continue; }
            r11 = r4[1];
            block = 219; continue;
          case 161:
            r2 = r10[9];
            r8 = r2.fieldLabel;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r9 = r5.textMuted;
            r8.color = r9;
            r2[1] = r8;
            r8 = r5.textMuted;
            r0 = 0;
            r4[r0] = r8;
            r0 = 1;
            r4[r0] = r2;
            r11 = r2;
          case 219:
            r2 = r3.showOriginal;
            if (r2) { block = 241; continue; }
            r2 = r3.failed;
            r8 = "chat.step.translationOriginal";
            if (!r2) { block = 245; continue; }
          case 241:
            r8 = "chat.step.translationTranslated";
          case 245:
            r2 = r4[2];
            if (!(r2 === r6)) { block = 267; continue; }
            r2 = r4[3];
            if (!(r2 === r8)) { block = 267; continue; }
            r9 = r4[4];
            block = 296; continue;
          case 267:
            r2 = Reflect.apply(r6, r1, [r8]);
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r8;
            r0 = 4;
            r4[r0] = r2;
            r9 = r2;
          case 296:
            r2 = r4[5];
            if (!(r2 === r11)) { block = 318; continue; }
            r2 = r4[6];
            if (!(r2 === r9)) { block = 318; continue; }
            r8 = r4[7];
            block = 380; continue;
          case 318:
            r2 = r10[4];
            r15 = r2.jsx;
            r2 = r10[3];
            r12 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r11;
            r2.children = r9;
            r2 = Reflect.apply(r15, r1, [r12, r2]);
            r0 = 5;
            r4[r0] = r11;
            r0 = 6;
            r4[r0] = r9;
            r0 = 7;
            r4[r0] = r2;
            r8 = r2;
          case 380:
            r2 = r4[8];
            if (!(r2 === r8)) { block = 422; continue; }
            r9 = r4[9];
            r2 = r3.failed;
            if (!(r9 === r2)) { block = 422; continue; }
            r9 = r4[10];
            r2 = r3.toggleOriginal;
            if (!(r9 === r2)) { block = 422; continue; }
            r11 = r4[11];
            block = 511; continue;
          case 422:
            r2 = r10[4];
            r12 = r2.jsx;
            r2 = r10[2];
            r9 = r2.Pressable;
            r2 = {accessibilityRole: "button", disabled: null, onPress: null, children: null};
            r2.disabled = r14;
            r2.onPress = r13;
            r2.children = r8;
            r2 = Reflect.apply(r12, r1, [r9, r2]);
            r0 = 8;
            r4[r0] = r8;
            r8 = r3.failed;
            r0 = 9;
            r4[r0] = r8;
            r8 = r3.toggleOriginal;
            r0 = 10;
            r4[r0] = r8;
            r0 = 11;
            r4[r0] = r2;
            r11 = r2;
          case 511:
            r8 = r4[12];
            r2 = r5.textMuted;
            if (!(r8 === r2)) { block = 554; continue; }
            r2 = r4[13];
            if (!(r2 === r6)) { block = 554; continue; }
            r8 = r4[14];
            r2 = r3.pending;
            if (!(r8 === r2)) { block = 554; continue; }
            r9 = r4[15];
            block = 689; continue;
          case 554:
            r8 = r3.pending;
            r2 = null;
            if (!r8) { block = 648; continue; }
            r8 = r10[4];
            r13 = r8.jsx;
            r8 = r10[3];
            r12 = r8.default;
            r8 = {style: null, children: null};
            r14 = r10[9];
            r15 = r14.fieldLabel;
            r14 = [];
            r14[0] = r15;
            r15 = {color: null};
            r16 = r5.textMuted;
            r15.color = r16;
            r14[1] = r15;
            r8.style = r14;
            r14 = "chat.step.translating";
            r14 = Reflect.apply(r6, r1, [r14]);
            r8.children = r14;
            r2 = Reflect.apply(r13, r1, [r12, r8]);
          case 648:
            r8 = r5.textMuted;
            r0 = 12;
            r4[r0] = r8;
            r0 = 13;
            r4[r0] = r6;
            r8 = r3.pending;
            r0 = 14;
            r4[r0] = r8;
            r0 = 15;
            r4[r0] = r2;
            r9 = r2;
          case 689:
            r8 = r4[16];
            r2 = r5.textMuted;
            if (!(r8 === r2)) { block = 747; continue; }
            r2 = r4[17];
            if (!(r2 === r6)) { block = 747; continue; }
            r8 = r4[18];
            r2 = r3.failed;
            if (!(r8 === r2)) { block = 747; continue; }
            r8 = r4[19];
            r2 = r3.retry;
            if (!(r8 === r2)) { block = 747; continue; }
            r8 = r4[20];
            block = 1054; continue;
          case 747:
            r12 = r3.failed;
            r2 = null;
            if (!r12) { block = 999; continue; }
            r20 = r10[4];
            r14 = r20.jsxs;
            r13 = r20.Fragment;
            r12 = {children: null};
            r17 = r20.jsx;
            r19 = r10[3];
            r16 = r19.default;
            r15 = {style: null, children: null};
            r22 = r10[9];
            r21 = r22.fieldLabel;
            r18 = [];
            r18[0] = r21;
            r21 = {color: null};
            r23 = r5.textMuted;
            r21.color = r23;
            r18[1] = r21;
            r15.style = r18;
            r18 = "chat.step.translationFailed";
            r18 = Reflect.apply(r6, r1, [r18]);
            r15.children = r18;
            r16 = Reflect.apply(r17, r1, [r16, r15]);
            r15 = [];
            r15[0] = r16;
            r18 = r20.jsx;
            r16 = r10[2];
            r17 = r16.Pressable;
            r16 = {accessibilityRole: "button", onPress: null, children: null};
            r21 = r3.retry;
            r16.onPress = r21;
            r21 = r20.jsx;
            r20 = r19.default;
            r19 = {style: null, children: null};
            r23 = r22.fieldLabel;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r5.textMuted;
            r23.color = r24;
            r22[1] = r23;
            r19.style = r22;
            r22 = "chat.step.retry";
            r22 = Reflect.apply(r6, r1, [r22]);
            r19.children = r22;
            r19 = Reflect.apply(r21, r1, [r20, r19]);
            r16.children = r19;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r15[1] = r16;
            r12.children = r15;
            r2 = Reflect.apply(r14, r1, [r13, r12]);
          case 999:
            r12 = r5.textMuted;
            r0 = 16;
            r4[r0] = r12;
            r0 = 17;
            r4[r0] = r6;
            r6 = r3.failed;
            r0 = 18;
            r4[r0] = r6;
            r6 = r3.retry;
            r0 = 19;
            r4[r0] = r6;
            r0 = 20;
            r4[r0] = r2;
            r8 = r2;
          case 1054:
            r2 = r4[21];
            if (!(r2 === r11)) { block = 1084; continue; }
            r2 = r4[22];
            if (!(r2 === r9)) { block = 1084; continue; }
            r2 = r4[23];
            if (!(r2 === r8)) { block = 1084; continue; }
            r6 = r4[24];
            block = 1179; continue;
          case 1084:
            r2 = r10[4];
            r13 = r2.jsxs;
            r2 = r10[2];
            r12 = r2.View;
            r2 = {style: null, children: null};
            r14 = r10[9];
            r14 = r14.translationRow;
            r2.style = r14;
            r14 = [];
            r14[0] = r11;
            r14[1] = r9;
            r14[2] = r8;
            r2.children = r14;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            r0 = 21;
            r4[r0] = r11;
            r0 = 22;
            r4[r0] = r9;
            r0 = 23;
            r4[r0] = r8;
            r0 = 24;
            r4[r0] = r2;
            r6 = r2;
          case 1179:
            r8 = r4[25];
            r2 = r5.textSecondary;
            if (!(r8 === r2)) { block = 1198; continue; }
            r8 = r4[26];
            block = 1257; continue;
          case 1198:
            r2 = r10[9];
            r9 = r2.thinkText;
            r2 = [];
            r2[0] = r9;
            r9 = {color: null};
            r11 = r5.textSecondary;
            r9.color = r11;
            r2[1] = r9;
            r5 = r5.textSecondary;
            r0 = 25;
            r4[r0] = r5;
            r0 = 26;
            r4[r0] = r2;
            r8 = r2;
          case 1257:
            r2 = r4[27];
            if (!(r2 === r8)) { block = 1284; continue; }
            r5 = r4[28];
            r2 = r3.text;
            if (!(r5 === r2)) { block = 1284; continue; }
            r5 = r4[29];
            block = 1356; continue;
          case 1284:
            r2 = r10[4];
            r11 = r2.jsx;
            r2 = r10[3];
            r9 = r2.default;
            r2 = {selectable: true, style: null, children: null};
            r2.style = r8;
            r12 = r3.text;
            r2.children = r12;
            r2 = Reflect.apply(r11, r1, [r9, r2]);
            r0 = 27;
            r4[r0] = r8;
            r3 = r3.text;
            r0 = 28;
            r4[r0] = r3;
            r0 = 29;
            r4[r0] = r2;
            r5 = r2;
          case 1356:
            r2 = r4[30];
            if (!(r2 === r7)) { block = 1386; continue; }
            r2 = r4[31];
            if (!(r2 === r6)) { block = 1386; continue; }
            r2 = r4[32];
            if (!(r2 === r5)) { block = 1386; continue; }
            r2 = r4[33];
            block = 1481; continue;
          case 1386:
            r3 = r10[4];
            r9 = r3.jsxs;
            r3 = r10[2];
            r8 = r3.View;
            r3 = {style: null, children: null};
            r10 = r10[9];
            r10 = r10.thinkBody;
            r3.style = r10;
            r10 = [];
            r10[0] = r6;
            r10[1] = r5;
            r10[2] = r7;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 30;
            r4[r0] = r7;
            r0 = 31;
            r4[r0] = r6;
            r0 = 32;
            r4[r0] = r5;
            r0 = 33;
            r4[r0] = r3;
            r2 = r3;
          case 1481:
            return r2;
        }
      }
    }, env);
  }

  // F16274 · StepDetailBody
  function make16274(env) {
    return H.capture(function StepDetailBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = arg1;
            r14 = r7[0];
            r10 = r7[1];
            r8 = r10[7];
            r2 = void 0;
            r8 = Reflect.apply(r14, r2, [r8]);
            r8 = r8.c;
            r0 = 78;
            r8 = Reflect.apply(r8, r2, [r0]);
            r20 = r6.api;
            r19 = r6.sessionId;
            r12 = r6.step;
            r23 = r6.address;
            r15 = r6.startWithOriginal;
            r6 = r8[0];
            if (!(r6 === r23)) { block = 104; continue; }
            r6 = r8[1];
            if (!(r6 === r20)) { block = 104; continue; }
            r6 = r8[2];
            if (!(r6 === r19)) { block = 104; continue; }
            r6 = r8[3];
            if (!(r6 === r12)) { block = 104; continue; }
            r9 = r8[4];
            block = 167; continue;
          case 104:
            r6 = {api: null, sessionId: null, step: null, address: null};
            r6.api = r20;
            r6.sessionId = r19;
            r6.step = r12;
            r6.address = r23;
            r0 = 0;
            r8[r0] = r23;
            r0 = 1;
            r8[r0] = r20;
            r0 = 2;
            r8[r0] = r19;
            r0 = 3;
            r8[r0] = r12;
            r0 = 4;
            r8[r0] = r6;
            r9 = r6;
          case 167:
            r28 = H.scope(env);
            r6 = r10[11];
            r6 = Reflect.apply(r14, r2, [r6]);
            r6 = r6.useStepDetail;
            r9 = Reflect.apply(r6, r2, [r9]);
            r6 = r9.view;
            r16 = r9.retry;
            r9 = r10[9];
            r9 = Reflect.apply(r14, r2, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r2, []);
            r9 = r9.colors;
            r28[0] = r9;
            r11 = r10[10];
            r11 = Reflect.apply(r14, r2, [r11]);
            r11 = r11.useT;
            r11 = Reflect.apply(r11, r2, []);
            r28[1] = r11;
            r17 = r6.status;
            r13 = "loading";
            if (r17 === r13) { block = 2625; continue; }
            r17 = r6.status;
            r13 = "error";
            if (r17 === r13) { block = 2363; continue; }
            r18 = r6.detail;
            r6 = r8[22];
            if (!(r6 === r9)) { block = 327; continue; }
            r13 = r8[23];
            r6 = r18.truncated;
            if (!(r13 === r6)) { block = 327; continue; }
            r6 = r8[24];
            if (!(r6 === r11)) { block = 327; continue; }
            r17 = r8[25];
            block = 597; continue;
          case 327:
            r6 = [];
            r13 = r18.truncated;
            if (!r13) { block = 560; continue; }
            r21 = r8[26];
            r13 = r9.textMuted;
            if (!(r21 === r13)) { block = 362; continue; }
            r24 = r8[27];
            block = 421; continue;
          case 362:
            r13 = r7[9];
            r21 = r13.bodyNote;
            r13 = [];
            r13[0] = r21;
            r21 = {color: null};
            r22 = r9.textMuted;
            r21.color = r22;
            r13[1] = r21;
            r21 = r9.textMuted;
            r0 = 26;
            r8[r0] = r21;
            r0 = 27;
            r8[r0] = r13;
            r24 = r13;
          case 421:
            r13 = r8[28];
            if (!(r13 === r11)) { block = 435; continue; }
            r22 = r8[29];
            block = 461; continue;
          case 435:
            r13 = "chat.step.truncated";
            r13 = Reflect.apply(r11, r2, [r13]);
            r0 = 28;
            r8[r0] = r11;
            r0 = 29;
            r8[r0] = r13;
            r22 = r13;
          case 461:
            r13 = r8[30];
            if (!(r13 === r24)) { block = 483; continue; }
            r13 = r8[31];
            if (!(r13 === r22)) { block = 483; continue; }
            r21 = r8[32];
            block = 550; continue;
          case 483:
            r13 = r7[4];
            r27 = r13.jsx;
            r13 = r7[3];
            r26 = r13.default;
            r25 = {style: null, children: null};
            r25.style = r24;
            r25.children = r22;
            r13 = "truncated";
            r13 = Reflect.apply(r27, r2, [r26, r25, r13]);
            r0 = 30;
            r8[r0] = r24;
            r0 = 31;
            r8[r0] = r22;
            r0 = 32;
            r8[r0] = r13;
            r21 = r13;
          case 550:
            r13 = r6.push;
            r13 = Reflect.apply(r13, r6, [r21]);
          case 560:
            r0 = 22;
            r8[r0] = r9;
            r13 = r18.truncated;
            r0 = 23;
            r8[r0] = r13;
            r0 = 24;
            r8[r0] = r11;
            r0 = 25;
            r8[r0] = r6;
            r17 = r6;
          case 597:
            r13 = r18.kind;
            r6 = "think";
            if (r13 === r6) { block = 1627; continue; }
            r6 = r8[53];
            if (!(r6 === r9)) { block = 670; continue; }
            r13 = r8[54];
            r6 = r18.argsRaw;
            if (!(r13 === r6)) { block = 670; continue; }
            r13 = r8[55];
            r6 = r18.output;
            if (!(r13 === r6)) { block = 670; continue; }
            r6 = r8[56];
            if (!(r6 === r11)) { block = 670; continue; }
            r21 = r8[57];
            r28[2] = r21;
            block = 816; continue;
          case 670:
            r6 = [];
            r28[2] = r6;
            r13 = "chat.step.args";
            r26 = Reflect.apply(r11, r2, [r13]);
            r22 = r18.argsRaw;
            r13 = "";
            r24 = r13;
            if (!r22) { block = 718; continue; }
            r25 = r7[5];
            r22 = r18.argsRaw;
            r24 = Reflect.apply(r25, r2, [r22]);
          case 718:
            r25 = make26784(r28);
            r22 = "args";
            r3 = Reflect.apply(r25, r2, [r22, r26, r24]);
            r22 = "chat.step.output";
            r24 = Reflect.apply(r11, r2, [r22]);
            r22 = r18.output;
            if (r22) { block = 755; continue; }
            r22 = r13;
          case 755:
            r13 = "output";
            r3 = Reflect.apply(r25, r2, [r13, r24, r22]);
            r0 = 53;
            r8[r0] = r9;
            r13 = r18.argsRaw;
            r0 = 54;
            r8[r0] = r13;
            r13 = r18.output;
            r0 = 55;
            r8[r0] = r13;
            r0 = 56;
            r8[r0] = r11;
            r0 = 57;
            r8[r0] = r6;
            r21 = r6;
          case 816:
            r13 = r8[58];
            r6 = r18.diffs;
            if (!(r13 === r6)) { block = 836; continue; }
            r13 = r8[59];
            block = 898; continue;
          case 836:
            r6 = globalThis;
            r24 = H.globalValue("Array");
            r22 = r24.isArray;
            r6 = r18.diffs;
            r6 = Reflect.apply(r22, r24, [r6]);
            if (r6) { block = 869; continue; }
            r6 = [];
            block = 875; continue;
          case 869:
            r6 = r18.diffs;
          case 875:
            r22 = r18.diffs;
            r0 = 58;
            r8[r0] = r22;
            r0 = 59;
            r8[r0] = r6;
            r13 = r6;
          case 898:
            r6 = r21.length;
            r0 = 0;
            if (!(r6 === r0)) { block = 921; continue; }
            r6 = r13.length;
            if (r6 === r0) { block = 1423; continue; }
          case 921:
            r6 = r8[67];
            if (!(r6 === r9)) { block = 943; continue; }
            r6 = r8[68];
            if (!(r6 === r21)) { block = 943; continue; }
            r22 = r8[69];
            block = 1065; continue;
          case 943:
            r6 = r21.length;
            r3 = r6 > r0;
            r6 = null;
            if (!r3) { block = 1041; continue; }
            r24 = r7[4];
            r26 = r24.jsx;
            r24 = r7[2];
            r25 = r24.View;
            r24 = {style: null, children: null};
            r27 = r7[9];
            r29 = r27.card;
            r27 = [];
            r27[0] = r29;
            r29 = {borderColor: null, backgroundColor: null};
            r30 = r9.border;
            r29.borderColor = r30;
            r30 = r9.sunkenBg;
            r29.backgroundColor = r30;
            r27[1] = r29;
            r24.style = r27;
            r24.children = r21;
            r6 = Reflect.apply(r26, r2, [r25, r24]);
          case 1041:
            r1 = 67;
            r8[r1] = r9;
            r1 = 68;
            r8[r1] = r21;
            r1 = 69;
            r8[r1] = r6;
            r22 = r6;
          case 1065:
            r6 = r8[70];
            if (!(r6 === r9)) { block = 1098; continue; }
            r6 = r8[71];
            if (!(r6 === r13)) { block = 1098; continue; }
            r6 = r8[72];
            if (!(r6 === r11)) { block = 1098; continue; }
            r21 = r8[73];
            block = 1297; continue;
          case 1098:
            r6 = r13.length;
            r3 = r6 > r0;
            r6 = null;
            if (!r3) { block = 1266; continue; }
            r27 = r7[4];
            r26 = r27.jsxs;
            r24 = r7[2];
            r25 = r24.View;
            r24 = {style: null, children: null};
            r31 = r7[9];
            r29 = r31.diffs;
            r24.style = r29;
            r30 = r27.jsx;
            r27 = r7[3];
            r29 = r27.default;
            r27 = {style: null, children: null};
            r32 = r31.sectionLabel;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r33 = r9.textMuted;
            r32.color = r33;
            r31[1] = r32;
            r27.style = r31;
            r31 = "chat.tool.diffLabel";
            r31 = Reflect.apply(r11, r2, [r31]);
            r27.children = r31;
            r29 = Reflect.apply(r30, r2, [r29, r27]);
            r27 = [];
            r27[0] = r29;
            r29 = r13.map;
            r28 = make26785(r28);
            r28 = Reflect.apply(r29, r13, [r28]);
            r27[1] = r28;
            r24.children = r27;
            r6 = Reflect.apply(r26, r2, [r25, r24]);
          case 1266:
            r0 = 70;
            r8[r0] = r9;
            r0 = 71;
            r8[r0] = r13;
            r0 = 72;
            r8[r0] = r11;
            r0 = 73;
            r8[r0] = r6;
            r21 = r6;
          case 1297:
            r6 = r8[74];
            if (!(r6 === r17)) { block = 1327; continue; }
            r6 = r8[75];
            if (!(r6 === r22)) { block = 1327; continue; }
            r6 = r8[76];
            if (!(r6 === r21)) { block = 1327; continue; }
            r6 = r8[77];
            block = 1421; continue;
          case 1327:
            r13 = r7[4];
            r25 = r13.jsxs;
            r13 = r7[2];
            r24 = r13.View;
            r13 = {style: null, children: null};
            r26 = r7[9];
            r26 = r26.body;
            r13.style = r26;
            r26 = [];
            r26[0] = r22;
            r26[1] = r21;
            r26[2] = r17;
            r13.children = r26;
            r13 = Reflect.apply(r25, r2, [r24, r13]);
            r0 = 74;
            r8[r0] = r17;
            r0 = 75;
            r8[r0] = r22;
            r0 = 76;
            r8[r0] = r21;
            r0 = 77;
            r8[r0] = r13;
            r6 = r13;
          case 1421:
            return r6;
          case 1423:
            r13 = r8[60];
            r6 = r9.textMuted;
            if (!(r13 === r6)) { block = 1442; continue; }
            r22 = r8[61];
            block = 1501; continue;
          case 1442:
            r6 = r7[9];
            r13 = r6.bodyNote;
            r6 = [];
            r6[0] = r13;
            r13 = {color: null};
            r21 = r9.textMuted;
            r13.color = r21;
            r6[1] = r13;
            r13 = r9.textMuted;
            r0 = 60;
            r8[r0] = r13;
            r0 = 61;
            r8[r0] = r6;
            r22 = r6;
          case 1501:
            r6 = r8[62];
            if (!(r6 === r11)) { block = 1515; continue; }
            r21 = r8[63];
            block = 1541; continue;
          case 1515:
            r6 = "chat.step.empty";
            r6 = Reflect.apply(r11, r2, [r6]);
            r0 = 62;
            r8[r0] = r11;
            r0 = 63;
            r8[r0] = r6;
            r21 = r6;
          case 1541:
            r6 = r8[64];
            if (!(r6 === r22)) { block = 1563; continue; }
            r6 = r8[65];
            if (!(r6 === r21)) { block = 1563; continue; }
            r6 = r8[66];
            block = 1625; continue;
          case 1563:
            r13 = r7[4];
            r25 = r13.jsx;
            r13 = r7[3];
            r24 = r13.default;
            r13 = {style: null, children: null};
            r13.style = r22;
            r13.children = r21;
            r13 = Reflect.apply(r25, r2, [r24, r13]);
            r0 = 64;
            r8[r0] = r22;
            r0 = 65;
            r8[r0] = r21;
            r0 = 66;
            r8[r0] = r13;
            r6 = r13;
          case 1625:
            return r6;
          case 1627:
            r6 = r18.text;
            if (r6) { block = 1842; continue; }
            r13 = r8[33];
            r6 = r9.textMuted;
            if (!(r13 === r6)) { block = 1657; continue; }
            r22 = r8[34];
            block = 1716; continue;
          case 1657:
            r6 = r7[9];
            r13 = r6.bodyNote;
            r6 = [];
            r6[0] = r13;
            r13 = {color: null};
            r21 = r9.textMuted;
            r13.color = r21;
            r6[1] = r13;
            r13 = r9.textMuted;
            r0 = 33;
            r8[r0] = r13;
            r0 = 34;
            r8[r0] = r6;
            r22 = r6;
          case 1716:
            r6 = r8[35];
            if (!(r6 === r11)) { block = 1730; continue; }
            r21 = r8[36];
            block = 1756; continue;
          case 1730:
            r6 = "chat.step.empty";
            r6 = Reflect.apply(r11, r2, [r6]);
            r0 = 35;
            r8[r0] = r11;
            r0 = 36;
            r8[r0] = r6;
            r21 = r6;
          case 1756:
            r6 = r8[37];
            if (!(r6 === r22)) { block = 1778; continue; }
            r6 = r8[38];
            if (!(r6 === r21)) { block = 1778; continue; }
            r6 = r8[39];
            block = 1840; continue;
          case 1778:
            r13 = r7[4];
            r25 = r13.jsx;
            r13 = r7[3];
            r24 = r13.default;
            r13 = {style: null, children: null};
            r13.style = r22;
            r13.children = r21;
            r13 = Reflect.apply(r25, r2, [r24, r13]);
            r0 = 37;
            r8[r0] = r22;
            r0 = 38;
            r8[r0] = r21;
            r0 = 39;
            r8[r0] = r13;
            r6 = r13;
          case 1840:
            return r6;
          case 1842:
            r21 = r18.text;
            r6 = r12.state;
            r13 = "running";
            r3 = r6 === r13;
            if (!r3) { block = 1875; continue; }
            r6 = r18.live;
            r4 = true;
            r3 = r6 === r4;
          case 1875:
            if (!r3) { block = 1902; continue; }
            r6 = r18.state;
            r4 = r6 === r2;
            if (r4) { block = 1899; continue; }
            r6 = r18.state;
            r4 = r6 === r13;
          case 1899:
            r3 = r4;
          case 1902:
            r13 = r8[40];
            r4 = null;
            r5 = r23 == r4;
            r6 = void 0;
            if (r5) { block = 1922; continue; }
            r6 = r23.mode;
          case 1922:
            if (!(r13 === r6)) { block = 2005; continue; }
            r13 = r8[41];
            r5 = r23 == r4;
            r6 = void 0;
            if (r5) { block = 1945; continue; }
            r6 = r23.parentSessionId;
          case 1945:
            if (!(r13 === r6)) { block = 2005; continue; }
            r13 = r8[42];
            r6 = r20.session;
            if (!(r13 === r6)) { block = 2005; continue; }
            r6 = r8[43];
            if (!(r6 === r19)) { block = 2005; continue; }
            r13 = r8[44];
            r6 = r12.index;
            if (!(r13 === r6)) { block = 2005; continue; }
            r13 = r8[45];
            r6 = r12.seq;
            if (!(r13 === r6)) { block = 2005; continue; }
            r13 = r8[46];
            block = 2211; continue;
          case 2005:
            r6 = globalThis;
            r24 = H.globalValue("JSON");
            r22 = r24.stringify;
            r6 = r10[13];
            r6 = Reflect.apply(r14, r2, [r6]);
            r25 = r6.sessionDeviceId;
            r6 = r20.session;
            r25 = Reflect.apply(r25, r2, [r6]);
            r6 = [];
            r6[0] = r25;
            r6[1] = r19;
            r25 = r12.seq;
            r6[2] = r25;
            r25 = r12.index;
            r6[3] = r25;
            r5 = r23 == r4;
            r25 = void 0;
            if (r5) { block = 2088; continue; }
            r25 = r23.parentSessionId;
          case 2088:
            r6[4] = r25;
            r5 = r23 == r4;
            r25 = void 0;
            if (r5) { block = 2106; continue; }
            r25 = r23.mode;
          case 2106:
            r6[5] = r25;
            r6 = Reflect.apply(r22, r24, [r6]);
            r5 = r23 == r4;
            r22 = void 0;
            if (r5) { block = 2129; continue; }
            r22 = r23.mode;
          case 2129:
            r0 = 40;
            r8[r0] = r22;
            r4 = r23 == r4;
            r22 = void 0;
            if (r4) { block = 2151; continue; }
            r22 = r23.parentSessionId;
          case 2151:
            r0 = 41;
            r8[r0] = r22;
            r20 = r20.session;
            r0 = 42;
            r8[r0] = r20;
            r0 = 43;
            r8[r0] = r19;
            r19 = r12.index;
            r0 = 44;
            r8[r0] = r19;
            r12 = r12.seq;
            r0 = 45;
            r8[r0] = r12;
            r0 = 46;
            r8[r0] = r6;
            r13 = r6;
          case 2211:
            r12 = r8[47];
            r6 = r18.text;
            if (!(r12 === r6)) { block = 2262; continue; }
            r6 = r8[48];
            if (!(r6 === r17)) { block = 2262; continue; }
            r6 = r8[49];
            if (!(r6 === r15)) { block = 2262; continue; }
            r6 = r8[50];
            if (!(r6 === r3)) { block = 2262; continue; }
            r6 = r8[51];
            if (!(r6 === r13)) { block = 2262; continue; }
            r6 = r8[52];
            block = 2361; continue;
          case 2262:
            r12 = r7[4];
            r20 = r12.jsx;
            r19 = r7[8];
            r12 = {text: null, running: null, startWithOriginal: null, identity: null, children: null};
            r12.text = r21;
            r12.running = r3;
            r12.startWithOriginal = r15;
            r12.identity = r13;
            r12.children = r17;
            r12 = Reflect.apply(r20, r2, [r19, r12]);
            r18 = r18.text;
            r0 = 47;
            r8[r0] = r18;
            r0 = 48;
            r8[r0] = r17;
            r0 = 49;
            r8[r0] = r15;
            r0 = 50;
            r8[r0] = r3;
            r0 = 51;
            r8[r0] = r13;
            r0 = 52;
            r8[r0] = r12;
            r6 = r12;
          case 2361:
            return r6;
          case 2363:
            r6 = r8[12];
            if (!(r6 === r11)) { block = 2377; continue; }
            r13 = r8[13];
            block = 2403; continue;
          case 2377:
            r6 = "chat.step.error";
            r6 = Reflect.apply(r11, r2, [r6]);
            r0 = 12;
            r8[r0] = r11;
            r0 = 13;
            r8[r0] = r6;
            r13 = r6;
          case 2403:
            r6 = r8[14];
            if (!(r6 === r11)) { block = 2417; continue; }
            r15 = r8[15];
            block = 2443; continue;
          case 2417:
            r6 = "chat.step.retry";
            r6 = Reflect.apply(r11, r2, [r6]);
            r0 = 14;
            r8[r0] = r11;
            r0 = 15;
            r8[r0] = r6;
            r15 = r6;
          case 2443:
            r6 = r8[16];
            if (!(r6 === r16)) { block = 2465; continue; }
            r6 = r8[17];
            if (!(r6 === r15)) { block = 2465; continue; }
            r12 = r8[18];
            block = 2515; continue;
          case 2465:
            r17 = {label: null, kind: "text", onPress: null};
            r17.label = r15;
            r17.onPress = r16;
            r6 = [];
            r6[0] = r17;
            r0 = 16;
            r8[r0] = r16;
            r0 = 17;
            r8[r0] = r15;
            r0 = 18;
            r8[r0] = r6;
            r12 = r6;
          case 2515:
            r6 = r8[19];
            if (!(r6 === r13)) { block = 2537; continue; }
            r6 = r8[20];
            if (!(r6 === r12)) { block = 2537; continue; }
            r6 = r8[21];
            block = 2623; continue;
          case 2537:
            r15 = r7[4];
            r15 = r15.jsx;
            r10 = r10[12];
            r10 = Reflect.apply(r14, r2, [r10]);
            r14 = r10.FailureView;
            r10 = {size: "inline", title: null, actions: null, style: null};
            r10.title = r13;
            r10.actions = r12;
            r16 = r7[9];
            r16 = r16.errorRow;
            r10.style = r16;
            r10 = Reflect.apply(r15, r2, [r14, r10]);
            r0 = 19;
            r8[r0] = r13;
            r0 = 20;
            r8[r0] = r12;
            r0 = 21;
            r8[r0] = r10;
            r6 = r10;
          case 2623:
            return r6;
          case 2625:
            r10 = r8[5];
            r6 = r9.textMuted;
            if (!(r10 === r6)) { block = 2644; continue; }
            r10 = r8[6];
            block = 2703; continue;
          case 2644:
            r6 = r7[9];
            r12 = r6.bodyNote;
            r6 = [];
            r6[0] = r12;
            r12 = {color: null};
            r13 = r9.textMuted;
            r12.color = r13;
            r6[1] = r12;
            r9 = r9.textMuted;
            r0 = 5;
            r8[r0] = r9;
            r0 = 6;
            r8[r0] = r6;
            r10 = r6;
          case 2703:
            r6 = r8[7];
            if (!(r6 === r11)) { block = 2717; continue; }
            r9 = r8[8];
            block = 2743; continue;
          case 2717:
            r6 = "chat.step.loading";
            r6 = Reflect.apply(r11, r2, [r6]);
            r0 = 7;
            r8[r0] = r11;
            r0 = 8;
            r8[r0] = r6;
            r9 = r6;
          case 2743:
            r6 = r8[9];
            if (!(r6 === r10)) { block = 2765; continue; }
            r6 = r8[10];
            if (!(r6 === r9)) { block = 2765; continue; }
            r6 = r8[11];
            block = 2827; continue;
          case 2765:
            r11 = r7[4];
            r12 = r11.jsx;
            r7 = r7[3];
            r11 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r10;
            r7.children = r9;
            r7 = Reflect.apply(r12, r2, [r11, r7]);
            r0 = 9;
            r8[r0] = r10;
            r0 = 10;
            r8[r0] = r9;
            r0 = 11;
            r8[r0] = r7;
            r6 = r7;
          case 2827:
            return r6;
        }
      }
    }, env);
  }

  // F16275 · TurnStepRow
  function make16275(env) {
    return H.capture(function TurnStepRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r13 = H.scope(env);
            r6 = arg1;
            r21 = r4[0];
            r20 = r4[1];
            r3 = r20[7];
            r1 = void 0;
            r3 = Reflect.apply(r21, r1, [r3]);
            r3 = r3.c;
            r0 = 52;
            r5 = Reflect.apply(r3, r1, [r0]);
            r12 = r6.api;
            r13[0] = r12;
            r11 = r6.sessionId;
            r13[1] = r11;
            r3 = r6.step;
            r13[2] = r3;
            r15 = r6.address;
            r13[3] = r15;
            r6 = r20[9];
            r6 = Reflect.apply(r21, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r9 = r6.colors;
            r13[4] = r9;
            r6 = r20[10];
            r6 = Reflect.apply(r21, r1, [r6]);
            r6 = r6.useT;
            r14 = Reflect.apply(r6, r1, []);
            r6 = r5[0];
            if (!(r6 === r3)) { block = 138; continue; }
            r7 = r5[1];
            block = 174; continue;
          case 138:
            r6 = r20[14];
            r6 = Reflect.apply(r21, r1, [r6]);
            r6 = r6.stepIsExpandable;
            r6 = Reflect.apply(r6, r1, [r3]);
            r0 = 0;
            r5[r0] = r3;
            r0 = 1;
            r5[r0] = r6;
            r7 = r6;
          case 174:
            r13[5] = r7;
            r6 = r5[2];
            if (!(r6 === r3)) { block = 200; continue; }
            r6 = r5[3];
            if (!(r6 === r14)) { block = 200; continue; }
            r10 = r5[4];
            block = 249; continue;
          case 200:
            r6 = r20[14];
            r6 = Reflect.apply(r21, r1, [r6]);
            r6 = r6.stepTitleKey;
            r6 = Reflect.apply(r6, r1, [r3]);
            r6 = Reflect.apply(r14, r1, [r6]);
            r0 = 2;
            r5[r0] = r3;
            r0 = 3;
            r5[r0] = r14;
            r0 = 4;
            r5[r0] = r6;
            r10 = r6;
          case 249:
            r13[6] = r10;
            r6 = r5[5];
            if (!(r6 === r15)) { block = 307; continue; }
            r6 = r5[6];
            if (!(r6 === r12)) { block = 307; continue; }
            r6 = r5[7];
            if (!(r6 === r7)) { block = 307; continue; }
            r6 = r5[8];
            if (!(r6 === r11)) { block = 307; continue; }
            r6 = r5[9];
            if (!(r6 === r3)) { block = 307; continue; }
            r6 = r5[10];
            if (!(r6 === r10)) { block = 307; continue; }
            r6 = r5[11];
            block = 364; continue;
          case 307:
            r8 = make26786(r13);
            r0 = 5;
            r5[r0] = r15;
            r0 = 6;
            r5[r0] = r12;
            r0 = 7;
            r5[r0] = r7;
            r0 = 8;
            r5[r0] = r11;
            r0 = 9;
            r5[r0] = r3;
            r0 = 10;
            r5[r0] = r10;
            r0 = 11;
            r5[r0] = r8;
            r6 = r8;
          case 364:
            r11 = r5[12];
            r8 = r3.subSteps;
            if (!(r11 === r8)) { block = 412; continue; }
            r11 = r5[13];
            r8 = r3.summary;
            if (!(r11 === r8)) { block = 412; continue; }
            r8 = r5[14];
            if (!(r8 === r14)) { block = 412; continue; }
            r8 = r5[15];
            r17 = r5[16];
            block = 557; continue;
          case 412:
            r11 = globalThis;
            r15 = H.globalValue("Array");
            r12 = r15.isArray;
            r11 = r3.subSteps;
            r11 = Reflect.apply(r12, r15, [r11]);
            if (r11) { block = 445; continue; }
            r11 = [];
            block = 451; continue;
          case 445:
            r11 = r3.subSteps;
          case 451:
            r12 = r3.summary;
            if (r12) { block = 505; continue; }
            r15 = r11.length;
            r0 = 0;
            r2 = r15 > r0;
            r15 = "";
            if (!r2) { block = 502; continue; }
            r18 = {count: null};
            r16 = r11.length;
            r18.count = r16;
            r16 = "chat.step.batchCount";
            r15 = Reflect.apply(r14, r1, [r16, r18]);
          case 502:
            r12 = r15;
          case 505:
            r15 = r3.subSteps;
            r0 = 12;
            r5[r0] = r15;
            r15 = r3.summary;
            r0 = 13;
            r5[r0] = r15;
            r0 = 14;
            r5[r0] = r14;
            r0 = 15;
            r5[r0] = r11;
            r0 = 16;
            r5[r0] = r12;
            r17 = r12;
            r8 = r11;
          case 557:
            r12 = r4[6];
            r11 = r20[14];
            r11 = Reflect.apply(r21, r1, [r11]);
            r11 = r11.stepActionKind;
            r11 = Reflect.apply(r11, r1, [r3]);
            r12 = r12[r11];
            r14 = r3.state;
            r11 = "running";
            if (r14 === r11) { block = 646; continue; }
            r14 = r3.state;
            r11 = "error";
            if (r14 === r11) { block = 639; continue; }
            r14 = r3.state;
            r11 = "stopped";
            if (r14 === r11) { block = 631; continue; }
            r11 = r9.textMuted;
            block = 637; continue;
          case 631:
            r11 = r9.warn;
          case 637:
            block = 644; continue;
          case 639:
            r11 = r9.error;
          case 644:
            block = 652; continue;
          case 646:
            r11 = r9.deepDiving;
          case 652:
            r15 = r3.state;
            r14 = "error";
            if (r15 === r14) { block = 693; continue; }
            r14 = r3.state;
            r3 = "stopped";
            if (r14 === r3) { block = 685; continue; }
            r15 = r9.textSecondary;
            block = 691; continue;
          case 685:
            r15 = r9.warn;
          case 691:
            block = 698; continue;
          case 693:
            r15 = r9.error;
          case 698:
            r2 = !r7;
            r3 = r5[17];
            if (!(r3 === r12)) { block = 728; continue; }
            r14 = r5[18];
            r3 = r9.textSecondary;
            if (!(r14 === r3)) { block = 728; continue; }
            r14 = r5[19];
            block = 835; continue;
          case 728:
            r19 = r4[4];
            r18 = r19.jsx;
            r3 = r4[2];
            r16 = r3.View;
            r3 = {style: null, children: null};
            r22 = r4[9];
            r22 = r22.leading;
            r3.style = r22;
            r22 = r19.jsx;
            r19 = {size: 14, color: null};
            r23 = r9.textSecondary;
            r19.color = r23;
            r19 = Reflect.apply(r22, r1, [r12, r19]);
            r3.children = r19;
            r3 = Reflect.apply(r18, r1, [r16, r3]);
            r0 = 17;
            r5[r0] = r12;
            r12 = r9.textSecondary;
            r0 = 18;
            r5[r0] = r12;
            r0 = 19;
            r5[r0] = r3;
            r14 = r3;
          case 835:
            r3 = r5[20];
            if (!(r3 === r11)) { block = 849; continue; }
            r12 = r5[21];
            block = 932; continue;
          case 849:
            r3 = r4[4];
            r18 = r3.jsx;
            r3 = r4[2];
            r16 = r3.View;
            r3 = {style: null};
            r19 = r4[9];
            r22 = r19.dot;
            r19 = [];
            r19[0] = r22;
            r22 = {backgroundColor: null};
            r22.backgroundColor = r11;
            r19[1] = r22;
            r3.style = r19;
            r3 = Reflect.apply(r18, r1, [r16, r3]);
            r0 = 20;
            r5[r0] = r11;
            r0 = 21;
            r5[r0] = r3;
            r12 = r3;
          case 932:
            r11 = r5[22];
            r3 = r9.textSecondary;
            if (!(r11 === r3)) { block = 951; continue; }
            r16 = r5[23];
            block = 1009; continue;
          case 951:
            r3 = r4[9];
            r11 = r3.title;
            r3 = [];
            r3[0] = r11;
            r11 = {color: null};
            r18 = r9.textSecondary;
            r11.color = r18;
            r3[1] = r11;
            r11 = r9.textSecondary;
            r0 = 22;
            r5[r0] = r11;
            r0 = 23;
            r5[r0] = r3;
            r16 = r3;
          case 1009:
            r3 = r5[24];
            if (!(r3 === r16)) { block = 1031; continue; }
            r3 = r5[25];
            if (!(r3 === r10)) { block = 1031; continue; }
            r11 = r5[26];
            block = 1097; continue;
          case 1031:
            r3 = r4[4];
            r19 = r3.jsx;
            r3 = r4[3];
            r18 = r3.default;
            r3 = {style: null, numberOfLines: 1, children: null};
            r3.style = r16;
            r3.children = r10;
            r3 = Reflect.apply(r19, r1, [r18, r3]);
            r0 = 24;
            r5[r0] = r16;
            r0 = 25;
            r5[r0] = r10;
            r0 = 26;
            r5[r0] = r3;
            r11 = r3;
          case 1097:
            r16 = r5[27];
            r3 = r9.textMuted;
            if (!(r16 === r3)) { block = 1135; continue; }
            r3 = r5[28];
            if (!(r3 === r17)) { block = 1135; continue; }
            r3 = r5[29];
            if (!(r3 === r15)) { block = 1135; continue; }
            r16 = r5[30];
            block = 1353; continue;
          case 1135:
            r3 = null;
            if (!r17) { block = 1317; continue; }
            r24 = r4[4];
            r22 = r24.jsxs;
            r19 = r24.Fragment;
            r18 = {children: null};
            r26 = r24.jsx;
            r23 = r4[2];
            r25 = r23.View;
            r23 = {style: null};
            r27 = r4[9];
            r29 = r27.separator;
            r28 = [];
            r28[0] = r29;
            r29 = {backgroundColor: null};
            r30 = r9.textMuted;
            r29.backgroundColor = r30;
            r28[1] = r29;
            r23.style = r28;
            r25 = Reflect.apply(r26, r1, [r25, r23]);
            r23 = [];
            r23[0] = r25;
            r26 = r24.jsx;
            r24 = r4[3];
            r25 = r24.default;
            r24 = {style: null, numberOfLines: 1, children: null};
            r28 = r27.summary;
            r27 = [];
            r27[0] = r28;
            r28 = {color: null};
            r28.color = r15;
            r27[1] = r28;
            r24.style = r27;
            r24.children = r17;
            r24 = Reflect.apply(r26, r1, [r25, r24]);
            r23[1] = r24;
            r18.children = r23;
            r3 = Reflect.apply(r22, r1, [r19, r18]);
          case 1317:
            r18 = r9.textMuted;
            r0 = 27;
            r5[r0] = r18;
            r0 = 28;
            r5[r0] = r17;
            r0 = 29;
            r5[r0] = r15;
            r0 = 30;
            r5[r0] = r3;
            r16 = r3;
          case 1353:
            r15 = r5[31];
            r3 = r9.textMuted;
            if (!(r15 === r3)) { block = 1383; continue; }
            r3 = r5[32];
            if (!(r3 === r7)) { block = 1383; continue; }
            r15 = r5[33];
            block = 1510; continue;
          case 1383:
            r3 = null;
            if (!r7) { block = 1481; continue; }
            r22 = r4[4];
            r19 = r22.jsx;
            r17 = r4[2];
            r18 = r17.View;
            r17 = {style: null, children: null};
            r23 = r4[9];
            r23 = r23.chevron;
            r17.style = r23;
            r22 = r22.jsx;
            r20 = r20[6];
            r20 = Reflect.apply(r21, r1, [r20]);
            r21 = r20.IconChevronRightOutline14;
            r20 = {size: 14, color: null};
            r23 = r9.textMuted;
            r20.color = r23;
            r20 = Reflect.apply(r22, r1, [r21, r20]);
            r17.children = r20;
            r3 = Reflect.apply(r19, r1, [r18, r17]);
          case 1481:
            r17 = r9.textMuted;
            r0 = 31;
            r5[r0] = r17;
            r0 = 32;
            r5[r0] = r7;
            r0 = 33;
            r5[r0] = r3;
            r15 = r3;
          case 1510:
            r3 = r5[34];
            if (!(r3 === r16)) { block = 1583; continue; }
            r3 = r5[35];
            if (!(r3 === r15)) { block = 1583; continue; }
            r3 = r5[36];
            if (!(r3 === r2)) { block = 1583; continue; }
            r3 = r5[37];
            if (!(r3 === r14)) { block = 1583; continue; }
            r3 = r5[38];
            if (!(r3 === r12)) { block = 1583; continue; }
            r3 = r5[39];
            if (!(r3 === r11)) { block = 1583; continue; }
            r3 = r5[40];
            if (!(r3 === r10)) { block = 1583; continue; }
            r3 = r5[41];
            if (!(r3 === r6)) { block = 1583; continue; }
            r7 = r5[42];
            block = 1736; continue;
          case 1583:
            r3 = r4[4];
            r18 = r3.jsxs;
            r3 = r4[2];
            r17 = r3.Pressable;
            r3 = {accessibilityRole: "button", accessibilityLabel: null, disabled: null, onPress: null, style: null, children: null};
            r3.accessibilityLabel = r10;
            r3.disabled = r2;
            r3.onPress = r6;
            r19 = r4[9];
            r19 = r19.row;
            r3.style = r19;
            r19 = [];
            r19[0] = r14;
            r19[1] = r12;
            r19[2] = r11;
            r19[3] = r16;
            r19[4] = r15;
            r3.children = r19;
            r3 = Reflect.apply(r18, r1, [r17, r3]);
            r0 = 34;
            r5[r0] = r16;
            r0 = 35;
            r5[r0] = r15;
            r0 = 36;
            r5[r0] = r2;
            r0 = 37;
            r5[r0] = r14;
            r0 = 38;
            r5[r0] = r12;
            r0 = 39;
            r5[r0] = r11;
            r0 = 40;
            r5[r0] = r10;
            r0 = 41;
            r5[r0] = r6;
            r0 = 42;
            r5[r0] = r3;
            r7 = r3;
          case 1736:
            r6 = r5[43];
            r3 = r9.deepDiving;
            if (!(r6 === r3)) { block = 1807; continue; }
            r6 = r5[44];
            r3 = r9.error;
            if (!(r6 === r3)) { block = 1807; continue; }
            r6 = r5[45];
            r3 = r9.textMuted;
            if (!(r6 === r3)) { block = 1807; continue; }
            r6 = r5[46];
            r3 = r9.warn;
            if (!(r6 === r3)) { block = 1807; continue; }
            r3 = r5[47];
            if (!(r3 === r8)) { block = 1807; continue; }
            r6 = r5[48];
            block = 1953; continue;
          case 1807:
            r3 = r8.length;
            r0 = 0;
            r2 = r3 > r0;
            r3 = null;
            if (!r2) { block = 1886; continue; }
            r10 = r4[4];
            r12 = r10.jsx;
            r10 = r4[2];
            r11 = r10.View;
            r10 = {style: null, children: null};
            r14 = r4[9];
            r14 = r14.subSteps;
            r10.style = r14;
            r14 = r8.map;
            r13 = make26787(r13);
            r13 = Reflect.apply(r14, r8, [r13]);
            r10.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r10]);
          case 1886:
            r10 = r9.deepDiving;
            r0 = 43;
            r5[r0] = r10;
            r10 = r9.error;
            r0 = 44;
            r5[r0] = r10;
            r10 = r9.textMuted;
            r0 = 45;
            r5[r0] = r10;
            r9 = r9.warn;
            r0 = 46;
            r5[r0] = r9;
            r0 = 47;
            r5[r0] = r8;
            r0 = 48;
            r5[r0] = r3;
            r6 = r3;
          case 1953:
            r3 = r5[49];
            if (!(r3 === r7)) { block = 1975; continue; }
            r3 = r5[50];
            if (!(r3 === r6)) { block = 1975; continue; }
            r3 = r5[51];
            block = 2045; continue;
          case 1975:
            r8 = r4[4];
            r9 = r8.jsxs;
            r4 = r4[2];
            r8 = r4.View;
            r4 = {children: null};
            r10 = [];
            r10[0] = r7;
            r10[1] = r6;
            r4.children = r10;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 49;
            r5[r0] = r7;
            r0 = 50;
            r5[r0] = r6;
            r0 = 51;
            r5[r0] = r4;
            r3 = r4;
          case 2045:
            return r3;
        }
      }
    }, env);
  }

  // F26784 · pushField
  function make26784(env) {
    return H.capture(function pushField(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      r12 = arg3;
      if (!(r12)) {
        r1 = void 0;
        return r1;
      }
      r15 = env;
      r4 = r15[2];
      r3 = r4.push;
      r9 = env.p;
      r10 = r9[4];
      r7 = r10.jsxs;
      r8 = r9[2];
      r6 = r8.View;
      r14 = r9[9];
      r2 = r14.field;
      r11 = [];
      r11[0] = r2;
      r2 = r4.length;
      r0 = 0;
      r13 = r2 > r0;
      if (r13) {
        r2 = {borderTopWidth: null, borderTopColor: null};
        r5 = r8.StyleSheet;
        r5 = r5.hairlineWidth;
        r2.borderTopWidth = r5;
        r5 = r15[0];
        r5 = r5.border;
        r2.borderTopColor = r5;
        r13 = r2;
      }
      r5 = arg1;
      r19 = arg2;
      r2 = {style: null, children: null};
      r11[1] = r13;
      r2.style = r11;
      r13 = r10.jsx;
      r11 = r8.View;
      r8 = {style: null, children: null};
      r16 = r14.fieldLabelSlot;
      r8.style = r16;
      r18 = r10.jsx;
      r9 = r9[3];
      r17 = r9.default;
      r16 = {style: null, children: null};
      r21 = r14.fieldLabel;
      r20 = [];
      r20[0] = r21;
      r21 = {color: null};
      r15 = r15[0];
      r22 = r15.textMuted;
      r21.color = r22;
      r20[1] = r21;
      r16.style = r20;
      r16.children = r19;
      r1 = void 0;
      r16 = Reflect.apply(r18, r1, [r17, r16]);
      r8.children = r16;
      r11 = Reflect.apply(r13, r1, [r11, r8]);
      r8 = [];
      r8[0] = r11;
      r11 = r10.jsx;
      r10 = r9.default;
      r9 = {selectable: true, style: null, children: null};
      r16 = r14.mono;
      r13 = [];
      r13[0] = r16;
      r14 = r14.fieldValue;
      r13[1] = r14;
      r14 = {color: null};
      r15 = r15.textSecondary;
      r14.color = r15;
      r13[2] = r14;
      r9.style = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r1, [r10, r9]);
      r8[1] = r9;
      r2.children = r8;
      r2 = Reflect.apply(r7, r1, [r6, r2, r5]);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r1;
    }, env);
  }

  // F26785
  function make26785(env) {
    return H.capture(function fn26785(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r3 = arg1;
            r16 = env.p;
            r10 = r16[4];
            r6 = r10.jsxs;
            r4 = r16[2];
            r5 = r4.View;
            r4 = {style: null, children: null};
            r9 = r16[9];
            r8 = r9.diffBox;
            r7 = [];
            r7[0] = r8;
            r8 = {borderColor: null};
            r13 = r17[0];
            r11 = r13.border;
            r8.borderColor = r11;
            r7[1] = r8;
            r4.style = r7;
            r12 = r10.jsx;
            r8 = r16[3];
            r11 = r8.default;
            r7 = {style: null, numberOfLines: 1, children: null};
            r15 = r9.diffPath;
            r14 = [];
            r14[0] = r15;
            r15 = {color: null};
            r18 = r13.textSecondary;
            r15.color = r18;
            r14[1] = r15;
            r7.style = r14;
            r14 = r3.path;
            r7.children = r14;
            r1 = void 0;
            r11 = Reflect.apply(r12, r1, [r11, r7]);
            r7 = [];
            r7[0] = r11;
            r11 = r3.oldText;
            r2 = null;
            if (r11 === r2) { block = 397; continue; }
            r11 = r3.oldText;
            if (r11 === r1) { block = 397; continue; }
            r14 = r10.jsx;
            r12 = r8.default;
            r11 = {selectable: true, style: null, children: null};
            r18 = r9.diffRemoved;
            r15 = [];
            r15[0] = r18;
            r18 = {color: null};
            r19 = r13.error;
            r18.color = r19;
            r15[1] = r18;
            r11.style = r15;
            r21 = r3.oldText;
            r23 = "";
            r15 = r23;
            if (!(typeof r21 === "string")) { block = 385; continue; }
            r15 = r23;
            if (r21 === r15) { block = 385; continue; }
            r19 = r21.replace;
            r20 = "\n";
            r18 = new RegExp("\\r\\n", "g");
            r19 = Reflect.apply(r19, r21, [r18, r20]);
            r18 = r19.split;
            r19 = Reflect.apply(r18, r19, [r20]);
            r18 = r19.length;
            r2 = r16[7];
            if (r18 <= r2) { block = 375; continue; }
            r18 = r19.slice;
            r0 = 0;
            r21 = Reflect.apply(r18, r19, [r0, r2]);
            r18 = r21.join;
            r22 = Reflect.apply(r18, r21, [r20]);
            r18 = globalThis;
            r18 = H.globalValue("HermesInternal");
            r21 = r18.concat;
            r18 = "\n…";
            r15 = Reflect.apply(r21, r23, [r22, r18]);
            block = 385; continue;
          case 375:
            r18 = r19.join;
            r15 = Reflect.apply(r18, r19, [r20]);
          case 385:
            r11.children = r15;
            r11 = Reflect.apply(r14, r1, [r12, r11]);
            block = 474; continue;
          case 397:
            r15 = r10.jsx;
            r14 = r8.default;
            r12 = {style: null, children: null};
            r19 = r9.diffCreated;
            r18 = [];
            r18[0] = r19;
            r19 = {color: null};
            r20 = r13.success;
            r19.color = r20;
            r18[1] = r19;
            r12.style = r18;
            r18 = r17[1];
            r17 = "chat.tool.diffCreated";
            r17 = Reflect.apply(r18, r1, [r17]);
            r12.children = r17;
            r11 = Reflect.apply(r15, r1, [r14, r12]);
          case 474:
            r7[1] = r11;
            r12 = r10.jsx;
            r11 = r8.default;
            r8 = {selectable: true, style: null, children: null};
            r10 = r9.diffAdded;
            r9 = [];
            r9[0] = r10;
            r10 = {color: null};
            r13 = r13.success;
            r10.color = r13;
            r9[1] = r10;
            r8.style = r9;
            r17 = r3.newText;
            r10 = "";
            r13 = r10;
            if (!(typeof r17 === "string")) { block = 672; continue; }
            r13 = r10;
            if (r17 === r13) { block = 672; continue; }
            r14 = r17.replace;
            r15 = "\n";
            r9 = new RegExp("\\r\\n", "g");
            r14 = Reflect.apply(r14, r17, [r9, r15]);
            r9 = r14.split;
            r14 = Reflect.apply(r9, r14, [r15]);
            r9 = r14.length;
            r2 = r16[7];
            if (r9 <= r2) { block = 662; continue; }
            r9 = r14.slice;
            r0 = 0;
            r16 = Reflect.apply(r9, r14, [r0, r2]);
            r9 = r16.join;
            r17 = Reflect.apply(r9, r16, [r15]);
            r9 = globalThis;
            r9 = H.globalValue("HermesInternal");
            r16 = r9.concat;
            r9 = "\n…";
            r13 = Reflect.apply(r16, r10, [r17, r9]);
            block = 672; continue;
          case 662:
            r9 = r14.join;
            r13 = Reflect.apply(r9, r14, [r15]);
          case 672:
            r9 = arg2;
            r8.children = r13;
            r8 = Reflect.apply(r12, r1, [r11, r8]);
            r7[2] = r8;
            r4.children = r7;
            r8 = r3.path;
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r7 = r3.concat;
            r3 = "-";
            r3 = Reflect.apply(r7, r10, [r8, r3, r9]);
            r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
            return r3;
        }
      }
    }, env);
  }

  // F26786 · t3
  function make26786(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = r3[5];
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[15];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.openStepDetailSheet;
      r1 = {api: null, sessionId: null, step: null, title: null, subagentAddress: null};
      r4 = r3[0];
      r1.api = r4;
      r4 = r3[1];
      r1.sessionId = r4;
      r4 = r3[2];
      r1.step = r4;
      r4 = r3[6];
      r1.title = r4;
      r3 = r3[3];
      r1.subagentAddress = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26787
  function make26787(env) {
    return H.capture(function fn26787(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r2 = env;
      r9 = arg1;
      r1 = r9.state;
      r3 = "error";
      if (!(r1 === r3)) {
        r4 = r9.state;
        r1 = "stopped";
        if (!(r4 === r1)) {
          r1 = r2[4];
          r12 = r1.textMuted;
        } else {
          r5 = r2[4];
          r12 = r5.warn;
          r1 = r5;
        }
      } else {
        r4 = r2[4];
        r12 = r4.error;
        r1 = r4;
      }
      r4 = r9.state;
      r2 = "running";
      if (!(r4 === r2)) {
        r2 = r9.state;
        if (!(r2 === r3)) {
          r3 = r9.state;
          r2 = "stopped";
          if (!(r3 === r2)) {
            r15 = r1.textMuted;
          } else {
            r15 = r1.warn;
          }
        } else {
          r15 = r1.error;
        }
      } else {
        r15 = r1.deepDiving;
      }
      r6 = arg2;
      r5 = env.p;
      r7 = r5[4];
      r4 = r7.jsxs;
      r1 = r5[2];
      r3 = r1.View;
      r2 = {style: null, children: null};
      r10 = r5[9];
      r8 = r10.subRow;
      r2.style = r8;
      r11 = r7.jsx;
      r8 = r1.View;
      r1 = {style: null};
      r14 = r10.dot;
      r13 = [];
      r13[0] = r14;
      r14 = {backgroundColor: null};
      r14.backgroundColor = r15;
      r13[1] = r14;
      r1.style = r13;
      r0 = void 0;
      r8 = Reflect.apply(r11, r0, [r8, r1]);
      r1 = [];
      r1[0] = r8;
      r8 = r7.jsx;
      r5 = r5[3];
      r7 = r5.default;
      r5 = {style: null, numberOfLines: 2, children: null};
      r11 = r10.subText;
      r10 = [];
      r10[0] = r11;
      r11 = {color: null};
      r11.color = r12;
      r10[1] = r11;
      r5.style = r10;
      r9 = r9.summary;
      r5.children = r9;
      r5 = Reflect.apply(r8, r0, [r7, r5]);
      r1[1] = r5;
      r2.children = r1;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "sub-";
      r1 = Reflect.apply(r5, r1, [r6]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  return make2332(void 0);
};
