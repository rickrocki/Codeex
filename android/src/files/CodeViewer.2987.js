// Metro 2987 · CodeViewer
module.exports = function(H) {
  // F2988
  function make2988(env) {
    return H.capture(function module2987(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make19093(scope);
      const fn_CodeViewer = make19094(scope);
      scope[12] = make19095(scope);
      scope[13] = make19096(void 0);
      scope[14] = make19097(void 0);
      scope[15] = make19098(scope);
      scope[16] = make19099(void 0);
      scope[17] = make19100(scope);
      scope[18] = make19101(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CodeViewer = fn_CodeViewer;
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
      scope[7] = 200000;
      scope[8] = 2000;
      scope[10] = 18;
      const value13 = dependencies[8];
      const imported9 = metroRequire(value13);
      const get_codeFontFamily = imported9.codeFontFamily;
      const value14 = get_codeFontFamily("android");
      const global_Set = H.globalValue("Set");
      const value15 = ["md", "markdown", "mdx", "txt", "text", "log", "rst", "adoc", "csv", "tsv"];
      const value16 = Reflect.construct(global_Set, [value15]);
      const value17 = H.isObject(value16) ? value16 : void 0;
      scope[11] = value17;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value18 = {root: null, findBar: null, findInput: null, findCount: null, findStep: null, toolbar: null, toolbarTitle: null, tool: null, toolText: null, note: null, vertical: null, verticalContent: null, horizontalWrap: null, line: null, lineWrap: null, gutter: null, code: null, codeWrap: null};
      const value19 = {flex: 1};
      value18.root = value19;
      const value20 = {flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 12, paddingVertical: 4, borderBottomWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value20.borderBottomWidth = get_hairlineWidth;
      value18.findBar = value20;
      const value21 = {flex: 1, fontSize: 13, paddingVertical: 6};
      value18.findInput = value21;
      const value22 = {fontSize: 11, marginRight: 4};
      value18.findCount = value22;
      const value23 = {paddingHorizontal: 6, paddingVertical: 4};
      value18.findStep = value23;
      const value24 = {flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 12, paddingVertical: 6, borderBottomWidth: null};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value24.borderBottomWidth = get_hairlineWidth2;
      value18.toolbar = value24;
      const value25 = {flex: 1, fontSize: 11.5};
      value18.toolbarTitle = value25;
      const value26 = {paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8};
      value18.tool = value26;
      const value27 = {fontSize: 12};
      value18.toolText = value27;
      const value28 = {fontSize: 11.5, paddingHorizontal: 12, paddingVertical: 6, borderBottomWidth: null};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value28.borderBottomWidth = get_hairlineWidth3;
      value18.note = value28;
      const value29 = {flex: 1};
      value18.vertical = value29;
      const value30 = {paddingBottom: 32};
      value18.verticalContent = value30;
      const value31 = {minWidth: "100%"};
      value18.horizontalWrap = value31;
      const value32 = {flexDirection: "row", alignItems: "flex-start"};
      value18.line = value32;
      const value33 = {alignItems: "flex-start"};
      value18.lineWrap = value33;
      const value34 = {fontFamily: null, fontSize: 12, lineHeight: 18, textAlign: "right", paddingRight: 8};
      value34.fontFamily = value14;
      value18.gutter = value34;
      const value35 = {fontFamily: null, fontSize: 12, lineHeight: 18, paddingRight: 16};
      value35.fontFamily = value14;
      value18.code = value35;
      const value36 = {flex: 1, flexShrink: 1};
      value18.codeWrap = value36;
      const value37 = Reflect.apply(get_create, get_StyleSheet, [value18]);
      scope[19] = value37;
      exports.default = fn_CodeViewer;
      return void 0;
    }, env);
  }

  // F19093 · tokensByLine
  function make19093(env) {
    return H.capture(function tokensByLine(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r7 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = [];
              r2 = [];
              r0[0] = r2;
              r2 = r1[0];
              r1 = r1[1];
              r1 = r1[7];
              r1 = Reflect.apply(r2, r7, [r1]);
              r3 = r1.highlightCode;
              r2 = arg2;
              r1 = arg1;
              r1 = Reflect.apply(r3, r7, [r1, r2]);
              r6 = r1;
              r2 = H.begin(r6);
              r5 = "\n";
              r4 = 0;
              r3 = 1;
              r1 = "";
            case 79:
              handler = -1;
              r12 = r6;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r13 = r2;
              if (r13 === r7) { block = 248; continue; }
              handler = 241;
              r11 = r12;
              r13 = r12.text;
              r12 = r13.split;
              r12 = Reflect.apply(r12, r13, [r5]);
              r10 = r12;
              r9 = 0;
              r12 = r12.length;
              if (!(r4 < r12)) { block = 236; continue; }
            case 128:
              handler = 241;
              r12 = r9;
              if (!(r12 > r4)) { block = 149; continue; }
              r13 = r0.push;
              r12 = [];
              r12 = Reflect.apply(r13, r0, [r12]);
            case 149:
              handler = 241;
              r13 = r10;
              r12 = r9;
              r12 = r13[r12];
              r8 = r12;
              if (r12 === r1) { block = 214; continue; }
              r12 = r0.length;
              r12 = r12 - r3;
              r14 = r0[r12];
              r13 = r14.push;
              r12 = {type: null, text: null};
              r15 = r11;
              r15 = r15.type;
              r12.type = r15;
              r15 = r8;
              r12.text = r15;
              r12 = Reflect.apply(r13, r14, [r12]);
            case 214:
              handler = 241;
              r12 = r9;
              r13 = r12 + r3;
              r9 = r13;
              r12 = r10;
              r12 = r12.length;
              if (r13 < r12) { block = 128; continue; }
            case 236:
              handler = 241;
              block = 79; continue;
            case 241:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 248:
              handler = -1;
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

  // F19094 · CodeViewer
  function make19094(env) {
    return H.capture(function CodeViewer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r7 = H.scope(env);
            r8 = arg1;
            r14 = r17[0];
            r10 = r17[1];
            r9 = r10[9];
            r3 = void 0;
            r9 = Reflect.apply(r14, r3, [r9]);
            r9 = r9.c;
            r1 = 150;
            r9 = Reflect.apply(r9, r3, [r1]);
            r31 = r8.title;
            r13 = r8.text;
            r7[0] = r13;
            r30 = r8.lang;
            r7[1] = r30;
            r8 = r8.truncated;
            r4 = false;
            r21 = false;
            if (r8 === r3) { block = 82; continue; }
            r21 = r8;
          case 82:
            r8 = r10[10];
            r8 = Reflect.apply(r14, r3, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r3, []);
            r16 = r8.mode;
            r24 = r8.colors;
            r7[2] = r24;
            r8 = r10[11];
            r8 = Reflect.apply(r14, r3, [r8]);
            r8 = r8.useT;
            r26 = Reflect.apply(r8, r3, []);
            r7[3] = r26;
            r8 = r9[0];
            if (!(r8 === r30)) { block = 150; continue; }
            r11 = r9[1];
            block = 171; continue;
          case 150:
            r8 = make30035(r7);
            r1 = 0;
            r9[r1] = r30;
            r1 = 1;
            r9[r1] = r8;
            r11 = r8;
          case 171:
            r15 = r17[2];
            r8 = r15.useState;
            r8 = Reflect.apply(r8, r3, [r11]);
            r18 = r8;
            r11 = H.begin(r18);
            r8 = r18;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r8 = r11;
            r5 = r8 === r3;
            r8 = void 0;
            if (r5) { block = 213; continue; }
            r8 = r12;
          case 213:
            r7[4] = r8;
            r12 = void 0;
            if (r5) { block = 247; continue; }
            step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
            r19 = r11;
            r6 = r19 === r3;
            r12 = void 0;
            r5 = r6;
            if (r6) { block = 247; continue; }
            r12 = r18;
            r5 = r6;
          case 247:
            r7[5] = r12;
            if (r5) { block = 257; continue; }
            H.close(r11, false);
          case 257:
            r11 = r15.useState;
            r1 = 0;
            r11 = Reflect.apply(r11, r3, [r1]);
            r19 = r11;
            r12 = H.begin(r19);
            r11 = r19;
            step = H.next(r12); if (step) { r18 = step.value; } else { r12 = r18 = void 0; };
            r11 = r12;
            r5 = r11 === r3;
            r11 = void 0;
            if (r5) { block = 297; continue; }
            r11 = r18;
          case 297:
            r7[6] = r11;
            r18 = void 0;
            if (r5) { block = 331; continue; }
            step = H.next(r12); if (step) { r19 = step.value; } else { r12 = r19 = void 0; };
            r20 = r12;
            r6 = r20 === r3;
            r18 = void 0;
            r5 = r6;
            if (r6) { block = 331; continue; }
            r18 = r19;
            r5 = r6;
          case 331:
            r7[7] = r18;
            if (r5) { block = 341; continue; }
            H.close(r12, false);
          case 341:
            r12 = r15.useState;
            r18 = Reflect.apply(r12, r3, [r4]);
            r19 = r18;
            r12 = H.begin(r19);
            r18 = r19;
            step = H.next(r12); if (step) { r18 = step.value; } else { r12 = r18 = void 0; };
            r20 = r12;
            r4 = r20 === r3;
            r28 = void 0;
            if (r4) { block = 379; continue; }
            r28 = r18;
          case 379:
            r7[8] = r28;
            r18 = void 0;
            if (r4) { block = 413; continue; }
            step = H.next(r12); if (step) { r19 = step.value; } else { r12 = r19 = void 0; };
            r20 = r12;
            r5 = r20 === r3;
            r18 = void 0;
            r4 = r5;
            if (r5) { block = 413; continue; }
            r18 = r19;
            r4 = r5;
          case 413:
            r7[9] = r18;
            if (r4) { block = 423; continue; }
            H.close(r12, false);
          case 423:
            r12 = r15.useState;
            r46 = "";
            r12 = Reflect.apply(r12, r3, [r46]);
            r20 = r12;
            r18 = H.begin(r20);
            r12 = r20;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r12 = r18;
            r4 = r12 === r3;
            r12 = void 0;
            if (r4) { block = 465; continue; }
            r12 = r19;
          case 465:
            r19 = void 0;
            if (r4) { block = 495; continue; }
            step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
            r22 = r18;
            r5 = r22 === r3;
            r19 = void 0;
            r4 = r5;
            if (r5) { block = 495; continue; }
            r19 = r20;
            r4 = r5;
          case 495:
            r7[10] = r19;
            if (r4) { block = 505; continue; }
            H.close(r18, false);
          case 505:
            r18 = r15.useState;
            r19 = Reflect.apply(r18, r3, [r1]);
            r22 = r19;
            r18 = H.begin(r22);
            r19 = r22;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r20 = r18;
            r4 = r20 === r3;
            r20 = void 0;
            if (r4) { block = 543; continue; }
            r20 = r19;
          case 543:
            r7[11] = r20;
            r19 = void 0;
            if (r4) { block = 577; continue; }
            step = H.next(r18); if (step) { r22 = step.value; } else { r18 = r22 = void 0; };
            r23 = r18;
            r5 = r23 === r3;
            r19 = void 0;
            r4 = r5;
            if (r5) { block = 577; continue; }
            r19 = r22;
            r4 = r5;
          case 577:
            r7[12] = r19;
            if (r4) { block = 587; continue; }
            H.close(r18, false);
          case 587:
            r15 = r15.useRef;
            r4 = null;
            r22 = Reflect.apply(r15, r3, [r4]);
            r7[13] = r22;
            r15 = "light";
            r5 = r16 === r15;
            r15 = r10[7];
            r15 = Reflect.apply(r14, r3, [r15]);
            if (r5) { block = 631; continue; }
            r18 = r15.TOKEN_COLORS;
            block = 637; continue;
          case 631:
            r18 = r15.LIGHT_TOKEN_COLORS;
          case 637:
            r7[14] = r18;
            r10 = r10[7];
            r10 = Reflect.apply(r14, r3, [r10]);
            if (r5) { block = 661; continue; }
            r23 = r10.DEFAULT_CODE_FG;
            block = 667; continue;
          case 661:
            r23 = r10.LIGHT_CODE_FG;
          case 667:
            r7[15] = r23;
            r10 = r13.length;
            r5 = r17[7];
            if (r10 > r5) { block = 972; continue; }
            r10 = r13.split;
            r15 = "\n";
            r10 = Reflect.apply(r10, r13, [r15]);
            r10 = r10.length;
            r5 = r17[8];
            if (r10 > r5) { block = 866; continue; }
            r10 = r9[10];
            if (!(r10 === r30)) { block = 743; continue; }
            r10 = r9[11];
            if (!(r10 === r13)) { block = 743; continue; }
            r19 = r9[12];
            r16 = r9[13];
            block = 801; continue;
          case 743:
            r10 = r17[9];
            r14 = Reflect.apply(r10, r3, [r13, r30]);
            r25 = r14.some;
            r10 = r17[17];
            r10 = Reflect.apply(r25, r14, [r10]);
            r2 = 10;
            r9[r2] = r30;
            r2 = 11;
            r9[r2] = r13;
            r2 = 12;
            r9[r2] = r10;
            r2 = 13;
            r9[r2] = r14;
            r16 = r14;
            r19 = r10;
          case 801:
            r10 = r9[14];
            if (!(r10 === r19)) { block = 823; continue; }
            r10 = r9[15];
            if (!(r10 === r16)) { block = 823; continue; }
            r10 = r9[16];
            block = 861; continue;
          case 823:
            r14 = {rows: null, highlighted: null};
            r14.rows = r16;
            r14.highlighted = r19;
            r2 = 14;
            r9[r2] = r19;
            r2 = 15;
            r9[r2] = r16;
            r2 = 16;
            r9[r2] = r14;
            r10 = r14;
          case 861:
            block = 1080; continue;
          case 866:
            r14 = r9[6];
            if (!(r14 === r13)) { block = 880; continue; }
            r16 = r9[7];
            block = 922; continue;
          case 880:
            r14 = r13.split;
            r19 = Reflect.apply(r14, r13, [r15]);
            r15 = r19.map;
            r14 = make30034(r3);
            r14 = Reflect.apply(r15, r19, [r14]);
            r2 = 6;
            r9[r2] = r13;
            r2 = 7;
            r9[r2] = r14;
            r16 = r14;
          case 922:
            r14 = r9[8];
            if (!(r14 === r16)) { block = 936; continue; }
            r14 = r9[9];
            block = 967; continue;
          case 936:
            r15 = {rows: null, highlighted: false};
            r15.rows = r16;
            r2 = 8;
            r9[r2] = r16;
            r2 = 9;
            r9[r2] = r15;
            r14 = r15;
          case 967:
            r10 = r14;
            block = 1080; continue;
          case 972:
            r14 = r9[2];
            if (!(r14 === r13)) { block = 986; continue; }
            r16 = r9[3];
            block = 1032; continue;
          case 986:
            r15 = r13.split;
            r14 = "\n";
            r19 = Reflect.apply(r15, r13, [r14]);
            r15 = r19.map;
            r14 = make30034(r3);
            r14 = Reflect.apply(r15, r19, [r14]);
            r2 = 2;
            r9[r2] = r13;
            r2 = 3;
            r9[r2] = r14;
            r16 = r14;
          case 1032:
            r14 = r9[4];
            if (!(r14 === r16)) { block = 1046; continue; }
            r14 = r9[5];
            block = 1077; continue;
          case 1046:
            r15 = {rows: null, highlighted: false};
            r15.rows = r16;
            r2 = 4;
            r9[r2] = r16;
            r2 = 5;
            r9[r2] = r15;
            r14 = r15;
          case 1077:
            r10 = r14;
          case 1080:
            r16 = r10.rows;
            r7[16] = r16;
            r15 = r10.highlighted;
            r10 = r9[17];
            if (!(r10 === r16)) { block = 1110; continue; }
            r14 = r9[18];
            block = 1141; continue;
          case 1110:
            r19 = r16.map;
            r10 = r17[15];
            r10 = Reflect.apply(r19, r16, [r10]);
            r2 = 17;
            r9[r2] = r16;
            r2 = 18;
            r9[r2] = r10;
            r14 = r10;
          case 1141:
            r10 = r9[19];
            if (!(r10 === r14)) { block = 1166; continue; }
            r10 = r9[20];
            if (!(r10 === r12)) { block = 1166; continue; }
            r19 = r9[21];
            block = 1293; continue;
          case 1166:
            r10 = r12.trim;
            r25 = Reflect.apply(r10, r12, []);
            r10 = r25.toLowerCase;
            r10 = Reflect.apply(r10, r25, []);
            r7[17] = r10;
            if (r10) { block = 1243; continue; }
            r25 = r9[22];
            r10 = globalThis;
            r29 = H.globalValue("Symbol");
            r27 = r29.for;
            r10 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r27, r29, [r10]);
            if (r25 === r10) { block = 1227; continue; }
            r10 = r9[22];
            block = 1241; continue;
          case 1227:
            r25 = [];
            r2 = 22;
            r9[r2] = r25;
            r10 = r25;
          case 1241:
            block = 1269; continue;
          case 1243:
            r25 = [];
            r7[18] = r25;
            r29 = r14.forEach;
            r27 = make30036(r7);
            r27 = Reflect.apply(r29, r14, [r27]);
            r10 = r25;
          case 1269:
            r2 = 19;
            r9[r2] = r14;
            r2 = 20;
            r9[r2] = r12;
            r2 = 21;
            r9[r2] = r10;
            r19 = r10;
          case 1293:
            r7[19] = r19;
            r10 = r9[23];
            if (!(r10 === r11)) { block = 1340; continue; }
            r10 = r9[24];
            if (!(r10 === r19)) { block = 1340; continue; }
            r14 = r9[25];
            r10 = r16.length;
            if (!(r14 === r10)) { block = 1340; continue; }
            r10 = r9[26];
            if (!(r10 === r8)) { block = 1340; continue; }
            r27 = r9[27];
            block = 1388; continue;
          case 1340:
            r10 = make30037(r7);
            r2 = 23;
            r9[r2] = r11;
            r2 = 24;
            r9[r2] = r19;
            r11 = r16.length;
            r2 = 25;
            r9[r2] = r11;
            r2 = 26;
            r9[r2] = r8;
            r2 = 27;
            r9[r2] = r10;
            r27 = r10;
          case 1388:
            r7[20] = r27;
            r10 = globalThis;
            r25 = H.globalValue("Math");
            r14 = r25.max;
            r29 = H.globalValue("String");
            r11 = r16.length;
            r11 = Reflect.apply(r29, r3, [r11]);
            r11 = r11.length;
            r2 = 2;
            r11 = Reflect.apply(r14, r25, [r2, r11]);
            r2 = 7.5;
            r0 = r11 * r2;
            r2 = 12;
            r2 = r0 + r2;
            r7[21] = r2;
            r11 = r9[28];
            if (!(r11 === r26)) { block = 1482; continue; }
            r11 = r9[29];
            if (!(r11 === r13)) { block = 1482; continue; }
            r34 = r9[30];
            block = 1511; continue;
          case 1482:
            r11 = make30038(r7);
            r0 = 28;
            r9[r0] = r26;
            r0 = 29;
            r9[r0] = r13;
            r0 = 30;
            r9[r0] = r11;
            r34 = r11;
          case 1511:
            r13 = r9[31];
            r11 = r24.border;
            if (!(r13 === r11)) { block = 1530; continue; }
            r13 = r9[32];
            block = 1589; continue;
          case 1530:
            r11 = r17[19];
            r14 = r11.toolbar;
            r11 = [];
            r11[0] = r14;
            r14 = {borderBottomColor: null};
            r25 = r24.border;
            r14.borderBottomColor = r25;
            r11[1] = r14;
            r14 = r24.border;
            r0 = 31;
            r9[r0] = r14;
            r0 = 32;
            r9[r0] = r11;
            r13 = r11;
          case 1589:
            r14 = r9[33];
            r11 = r24.textMuted;
            if (!(r14 === r11)) { block = 1608; continue; }
            r14 = r9[34];
            block = 1667; continue;
          case 1608:
            r11 = r17[19];
            r25 = r11.toolbarTitle;
            r11 = [];
            r11[0] = r25;
            r25 = {color: null};
            r29 = r24.textMuted;
            r25.color = r29;
            r11[1] = r25;
            r25 = r24.textMuted;
            r0 = 33;
            r9[r0] = r25;
            r0 = 34;
            r9[r0] = r11;
            r14 = r11;
          case 1667:
            r25 = r31;
            if (r30 === r46) { block = 1696; continue; }
            r11 = H.globalValue("HermesInternal");
            r29 = r11.concat;
            r11 = " · ";
            r25 = Reflect.apply(r29, r46, [r31, r11, r30]);
          case 1696:
            r11 = r9[35];
            if (!(r11 === r25)) { block = 1718; continue; }
            r11 = r9[36];
            if (!(r11 === r14)) { block = 1718; continue; }
            r32 = r9[37];
            block = 1784; continue;
          case 1718:
            r11 = r17[6];
            r30 = r11.jsx;
            r11 = r17[5];
            r29 = r11.default;
            r11 = {style: null, numberOfLines: 1, children: null};
            r11.style = r14;
            r11.children = r25;
            r11 = Reflect.apply(r30, r3, [r29, r11]);
            r0 = 35;
            r9[r0] = r25;
            r0 = 36;
            r9[r0] = r14;
            r0 = 37;
            r9[r0] = r11;
            r32 = r11;
          case 1784:
            r14 = r9[38];
            r11 = r24.surface;
            if (!(r14 === r11)) { block = 1811; continue; }
            r11 = r9[39];
            if (!(r11 === r8)) { block = 1811; continue; }
            r33 = r9[40];
            block = 1845; continue;
          case 1811:
            r11 = make30039(r7);
            r14 = r24.surface;
            r0 = 38;
            r9[r0] = r14;
            r0 = 39;
            r9[r0] = r8;
            r0 = 40;
            r9[r0] = r11;
            r33 = r11;
          case 1845:
            r11 = r9[41];
            if (!(r11 === r8)) { block = 1859; continue; }
            r30 = r9[42];
            block = 1886; continue;
          case 1859:
            r11 = {checked: null};
            r11.checked = r8;
            r0 = 41;
            r9[r0] = r8;
            r0 = 42;
            r9[r0] = r11;
            r30 = r11;
          case 1886:
            r11 = r9[43];
            if (!(r11 === r26)) { block = 1900; continue; }
            r29 = r9[44];
            block = 1926; continue;
          case 1900:
            r11 = "fileViewer.codeWrap";
            r11 = Reflect.apply(r26, r3, [r11]);
            r0 = 43;
            r9[r0] = r26;
            r0 = 44;
            r9[r0] = r11;
            r29 = r11;
          case 1926:
            r14 = r9[45];
            r31 = H.globalValue("Symbol");
            r11 = r31.for;
            r25 = "react.memo_cache_sentinel";
            r11 = Reflect.apply(r11, r31, [r25]);
            if (r14 === r11) { block = 1960; continue; }
            r37 = r9[45];
            block = 1975; continue;
          case 1960:
            r11 = make30040(r7);
            r0 = 45;
            r9[r0] = r11;
            r37 = r11;
          case 1975:
            if (r8) { block = 1985; continue; }
            r14 = r24.textSecondary;
            block = 1990; continue;
          case 1985:
            r14 = r24.primary;
          case 1990:
            r11 = r9[46];
            if (!(r11 === r14)) { block = 2004; continue; }
            r35 = r9[47];
            block = 2053; continue;
          case 2004:
            r11 = r17[19];
            r31 = r11.toolText;
            r11 = [];
            r11[0] = r31;
            r31 = {color: null};
            r31.color = r14;
            r11[1] = r31;
            r0 = 46;
            r9[r0] = r14;
            r0 = 47;
            r9[r0] = r11;
            r35 = r11;
          case 2053:
            r11 = r9[48];
            if (!(r11 === r26)) { block = 2067; continue; }
            r31 = r9[49];
            block = 2093; continue;
          case 2067:
            r11 = "fileViewer.codeWrap";
            r11 = Reflect.apply(r26, r3, [r11]);
            r0 = 48;
            r9[r0] = r26;
            r0 = 49;
            r9[r0] = r11;
            r31 = r11;
          case 2093:
            r11 = r9[50];
            if (!(r11 === r35)) { block = 2115; continue; }
            r11 = r9[51];
            if (!(r11 === r31)) { block = 2115; continue; }
            r14 = r9[52];
            block = 2177; continue;
          case 2115:
            r11 = r17[6];
            r38 = r11.jsx;
            r11 = r17[5];
            r36 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r35;
            r11.children = r31;
            r11 = Reflect.apply(r38, r3, [r36, r11]);
            r0 = 50;
            r9[r0] = r35;
            r0 = 51;
            r9[r0] = r31;
            r0 = 52;
            r9[r0] = r11;
            r14 = r11;
          case 2177:
            r11 = r9[53];
            if (!(r11 === r33)) { block = 2215; continue; }
            r11 = r9[54];
            if (!(r11 === r30)) { block = 2215; continue; }
            r11 = r9[55];
            if (!(r11 === r29)) { block = 2215; continue; }
            r11 = r9[56];
            if (!(r11 === r14)) { block = 2215; continue; }
            r31 = r9[57];
            block = 2307; continue;
          case 2215:
            r11 = r17[6];
            r36 = r11.jsx;
            r11 = r17[3];
            r35 = r11.Pressable;
            r11 = {style: null, accessibilityRole: "switch", accessibilityState: null, accessibilityLabel: null, hitSlop: 6, onPress: null, children: null};
            r11.style = r33;
            r11.accessibilityState = r30;
            r11.accessibilityLabel = r29;
            r11.onPress = r37;
            r11.children = r14;
            r11 = Reflect.apply(r36, r3, [r35, r11]);
            r0 = 53;
            r9[r0] = r33;
            r0 = 54;
            r9[r0] = r30;
            r0 = 55;
            r9[r0] = r29;
            r0 = 56;
            r9[r0] = r14;
            r0 = 57;
            r9[r0] = r11;
            r31 = r11;
          case 2307:
            r14 = r9[58];
            r11 = r24.surface;
            if (!(r14 === r11)) { block = 2334; continue; }
            r11 = r9[59];
            if (!(r11 === r28)) { block = 2334; continue; }
            r33 = r9[60];
            block = 2368; continue;
          case 2334:
            r11 = make30041(r7);
            r14 = r24.surface;
            r0 = 58;
            r9[r0] = r14;
            r0 = 59;
            r9[r0] = r28;
            r0 = 60;
            r9[r0] = r11;
            r33 = r11;
          case 2368:
            r11 = r9[61];
            if (!(r11 === r26)) { block = 2382; continue; }
            r29 = r9[62];
            block = 2408; continue;
          case 2382:
            r11 = "fileViewer.find";
            r11 = Reflect.apply(r26, r3, [r11]);
            r0 = 61;
            r9[r0] = r26;
            r0 = 62;
            r9[r0] = r11;
            r29 = r11;
          case 2408:
            r14 = r9[63];
            r30 = H.globalValue("Symbol");
            r11 = r30.for;
            r11 = Reflect.apply(r11, r30, [r25]);
            if (r14 === r11) { block = 2438; continue; }
            r37 = r9[63];
            block = 2453; continue;
          case 2438:
            r11 = make30042(r7);
            r0 = 63;
            r9[r0] = r11;
            r37 = r11;
          case 2453:
            if (r28) { block = 2463; continue; }
            r14 = r24.textSecondary;
            block = 2468; continue;
          case 2463:
            r14 = r24.primary;
          case 2468:
            r11 = r9[64];
            if (!(r11 === r14)) { block = 2482; continue; }
            r35 = r9[65];
            block = 2531; continue;
          case 2482:
            r11 = r17[19];
            r30 = r11.toolText;
            r11 = [];
            r11[0] = r30;
            r30 = {color: null};
            r30.color = r14;
            r11[1] = r30;
            r0 = 64;
            r9[r0] = r14;
            r0 = 65;
            r9[r0] = r11;
            r35 = r11;
          case 2531:
            r11 = r9[66];
            if (!(r11 === r26)) { block = 2545; continue; }
            r30 = r9[67];
            block = 2571; continue;
          case 2545:
            r11 = "fileViewer.find";
            r11 = Reflect.apply(r26, r3, [r11]);
            r0 = 66;
            r9[r0] = r26;
            r0 = 67;
            r9[r0] = r11;
            r30 = r11;
          case 2571:
            r11 = r9[68];
            if (!(r11 === r35)) { block = 2593; continue; }
            r11 = r9[69];
            if (!(r11 === r30)) { block = 2593; continue; }
            r14 = r9[70];
            block = 2655; continue;
          case 2593:
            r11 = r17[6];
            r38 = r11.jsx;
            r11 = r17[5];
            r36 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r35;
            r11.children = r30;
            r11 = Reflect.apply(r38, r3, [r36, r11]);
            r0 = 68;
            r9[r0] = r35;
            r0 = 69;
            r9[r0] = r30;
            r0 = 70;
            r9[r0] = r11;
            r14 = r11;
          case 2655:
            r11 = r9[71];
            if (!(r11 === r33)) { block = 2685; continue; }
            r11 = r9[72];
            if (!(r11 === r29)) { block = 2685; continue; }
            r11 = r9[73];
            if (!(r11 === r14)) { block = 2685; continue; }
            r30 = r9[74];
            block = 2766; continue;
          case 2685:
            r11 = r17[6];
            r36 = r11.jsx;
            r11 = r17[3];
            r35 = r11.Pressable;
            r11 = {style: null, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 6, onPress: null, children: null};
            r11.style = r33;
            r11.accessibilityLabel = r29;
            r11.onPress = r37;
            r11.children = r14;
            r11 = Reflect.apply(r36, r3, [r35, r11]);
            r0 = 71;
            r9[r0] = r33;
            r0 = 72;
            r9[r0] = r29;
            r0 = 73;
            r9[r0] = r14;
            r0 = 74;
            r9[r0] = r11;
            r30 = r11;
          case 2766:
            r11 = r9[75];
            if (!(r11 === r26)) { block = 2780; continue; }
            r33 = r9[76];
            block = 2806; continue;
          case 2780:
            r11 = "fileViewer.codeCopy";
            r11 = Reflect.apply(r26, r3, [r11]);
            r0 = 75;
            r9[r0] = r26;
            r0 = 76;
            r9[r0] = r11;
            r33 = r11;
          case 2806:
            r14 = r9[77];
            r11 = r24.textSecondary;
            if (!(r14 === r11)) { block = 2825; continue; }
            r35 = r9[78];
            block = 2884; continue;
          case 2825:
            r11 = r17[19];
            r14 = r11.toolText;
            r11 = [];
            r11[0] = r14;
            r14 = {color: null};
            r29 = r24.textSecondary;
            r14.color = r29;
            r11[1] = r14;
            r14 = r24.textSecondary;
            r0 = 77;
            r9[r0] = r14;
            r0 = 78;
            r9[r0] = r11;
            r35 = r11;
          case 2884:
            r11 = r9[79];
            if (!(r11 === r26)) { block = 2898; continue; }
            r29 = r9[80];
            block = 2924; continue;
          case 2898:
            r11 = "fileViewer.codeCopy";
            r11 = Reflect.apply(r26, r3, [r11]);
            r0 = 79;
            r9[r0] = r26;
            r0 = 80;
            r9[r0] = r11;
            r29 = r11;
          case 2924:
            r11 = r9[81];
            if (!(r11 === r35)) { block = 2946; continue; }
            r11 = r9[82];
            if (!(r11 === r29)) { block = 2946; continue; }
            r14 = r9[83];
            block = 3008; continue;
          case 2946:
            r11 = r17[6];
            r37 = r11.jsx;
            r11 = r17[5];
            r36 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r35;
            r11.children = r29;
            r11 = Reflect.apply(r37, r3, [r36, r11]);
            r0 = 81;
            r9[r0] = r35;
            r0 = 82;
            r9[r0] = r29;
            r0 = 83;
            r9[r0] = r11;
            r14 = r11;
          case 3008:
            r11 = r9[84];
            if (!(r11 === r34)) { block = 3038; continue; }
            r11 = r9[85];
            if (!(r11 === r33)) { block = 3038; continue; }
            r11 = r9[86];
            if (!(r11 === r14)) { block = 3038; continue; }
            r29 = r9[87];
            block = 3123; continue;
          case 3038:
            r11 = r17[6];
            r36 = r11.jsx;
            r11 = r17[3];
            r35 = r11.Pressable;
            r11 = {style: null, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 6, onPress: null, children: null};
            r37 = r17[12];
            r11.style = r37;
            r11.accessibilityLabel = r33;
            r11.onPress = r34;
            r11.children = r14;
            r11 = Reflect.apply(r36, r3, [r35, r11]);
            r0 = 84;
            r9[r0] = r34;
            r0 = 85;
            r9[r0] = r33;
            r0 = 86;
            r9[r0] = r14;
            r0 = 87;
            r9[r0] = r11;
            r29 = r11;
          case 3123:
            r11 = r9[88];
            if (!(r11 === r32)) { block = 3169; continue; }
            r11 = r9[89];
            if (!(r11 === r31)) { block = 3169; continue; }
            r11 = r9[90];
            if (!(r11 === r30)) { block = 3169; continue; }
            r11 = r9[91];
            if (!(r11 === r29)) { block = 3169; continue; }
            r11 = r9[92];
            if (!(r11 === r13)) { block = 3169; continue; }
            r14 = r9[93];
            block = 3272; continue;
          case 3169:
            r11 = r17[6];
            r34 = r11.jsxs;
            r11 = r17[3];
            r33 = r11.View;
            r11 = {style: null, children: null};
            r11.style = r13;
            r35 = [];
            r35[0] = r32;
            r35[1] = r31;
            r35[2] = r30;
            r35[3] = r29;
            r11.children = r35;
            r11 = Reflect.apply(r34, r3, [r33, r11]);
            r0 = 88;
            r9[r0] = r32;
            r0 = 89;
            r9[r0] = r31;
            r0 = 90;
            r9[r0] = r30;
            r0 = 91;
            r9[r0] = r29;
            r0 = 92;
            r9[r0] = r13;
            r0 = 93;
            r9[r0] = r11;
            r14 = r11;
          case 3272:
            r13 = r9[94];
            r11 = r24.border;
            if (!(r13 === r11)) { block = 3399; continue; }
            r13 = r9[95];
            r11 = r24.placeholder;
            if (!(r13 === r11)) { block = 3399; continue; }
            r13 = r9[96];
            r11 = r24.text;
            if (!(r13 === r11)) { block = 3399; continue; }
            r13 = r9[97];
            r11 = r24.textMuted;
            if (!(r13 === r11)) { block = 3399; continue; }
            r13 = r9[98];
            r11 = r24.textSecondary;
            if (!(r13 === r11)) { block = 3399; continue; }
            r11 = r9[99];
            if (!(r11 === r28)) { block = 3399; continue; }
            r11 = r9[100];
            if (!(r11 === r27)) { block = 3399; continue; }
            r11 = r9[101];
            if (!(r11 === r20)) { block = 3399; continue; }
            r13 = r9[102];
            r11 = r19.length;
            if (!(r13 === r11)) { block = 3399; continue; }
            r11 = r9[103];
            if (!(r11 === r12)) { block = 3399; continue; }
            r11 = r9[104];
            if (!(r11 === r26)) { block = 3399; continue; }
            r13 = r9[105];
            block = 4252; continue;
          case 3399:
            r11 = null;
            if (!r28) { block = 4135; continue; }
            r37 = r17[6];
            r31 = r37.jsxs;
            r33 = r17[3];
            r30 = r33.View;
            r29 = {style: null, children: null};
            r39 = r17[19];
            r34 = r39.findBar;
            r32 = [];
            r32[0] = r34;
            r34 = {borderBottomColor: null};
            r35 = r24.border;
            r34.borderBottomColor = r35;
            r32[1] = r34;
            r29.style = r32;
            r35 = r37.jsx;
            r32 = r17[4];
            r34 = r32.default;
            r32 = {value: null, onChangeText: null, onSubmitEditing: null, placeholder: null, placeholderTextColor: null, style: null, autoFocus: true, autoCorrect: false, returnKeyType: "search"};
            r32.value = r12;
            r36 = make30043(r7);
            r32.onChangeText = r36;
            r36 = make30044(r7);
            r32.onSubmitEditing = r36;
            r36 = "fileViewer.findPlaceholder";
            r36 = Reflect.apply(r26, r3, [r36]);
            r32.placeholder = r36;
            r36 = r24.placeholder;
            r32.placeholderTextColor = r36;
            r38 = r39.findInput;
            r36 = [];
            r36[0] = r38;
            r38 = {color: null};
            r40 = r24.text;
            r38.color = r40;
            r36[1] = r38;
            r32.style = r36;
            r34 = Reflect.apply(r35, r3, [r34, r32]);
            r32 = [];
            r32[0] = r34;
            r38 = r37.jsx;
            r36 = r17[5];
            r35 = r36.default;
            r34 = {style: null, numberOfLines: 1, children: null};
            r41 = r39.findCount;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r42 = r24.textMuted;
            r41.color = r42;
            r40[1] = r41;
            r34.style = r40;
            r40 = r12.trim;
            r41 = Reflect.apply(r40, r12, []);
            r40 = r46;
            if (!r41) { block = 3724; continue; }
            r41 = r19.length;
            if (r41 > r1) { block = 3687; continue; }
            r41 = "fileViewer.findNone";
            r41 = Reflect.apply(r26, r3, [r41]);
            block = 3721; continue;
          case 3687:
            r1 = 1;
            r45 = r20 + r1;
            r44 = r19.length;
            r42 = H.globalValue("HermesInternal");
            r43 = r42.concat;
            r42 = "/";
            r41 = Reflect.apply(r43, r46, [r45, r42, r44]);
          case 3721:
            r40 = r41;
          case 3724:
            r34.children = r40;
            r34 = Reflect.apply(r38, r3, [r35, r34]);
            r32[1] = r34;
            r38 = r37.jsx;
            r35 = r33.Pressable;
            r34 = {onPress: null, hitSlop: 6, accessibilityLabel: null, style: null, children: null};
            r40 = make30045(r7);
            r34.onPress = r40;
            r40 = "fileViewer.findPrev";
            r40 = Reflect.apply(r26, r3, [r40]);
            r34.accessibilityLabel = r40;
            r40 = r39.findStep;
            r34.style = r40;
            r42 = r37.jsx;
            r41 = r36.default;
            r40 = {style: null, children: "↑"};
            r44 = r39.toolText;
            r43 = [];
            r43[0] = r44;
            r44 = {color: null};
            r45 = r24.textSecondary;
            r44.color = r45;
            r43[1] = r44;
            r40.style = r43;
            r40 = Reflect.apply(r42, r3, [r41, r40]);
            r34.children = r40;
            r34 = Reflect.apply(r38, r3, [r35, r34]);
            r32[2] = r34;
            r38 = r37.jsx;
            r35 = r33.Pressable;
            r34 = {onPress: null, hitSlop: 6, accessibilityLabel: null, style: null, children: null};
            r40 = make30046(r7);
            r34.onPress = r40;
            r40 = "fileViewer.findNext";
            r40 = Reflect.apply(r26, r3, [r40]);
            r34.accessibilityLabel = r40;
            r40 = r39.findStep;
            r34.style = r40;
            r42 = r37.jsx;
            r41 = r36.default;
            r40 = {style: null, children: "↓"};
            r44 = r39.toolText;
            r43 = [];
            r43[0] = r44;
            r44 = {color: null};
            r45 = r24.textSecondary;
            r44.color = r45;
            r43[1] = r44;
            r40.style = r43;
            r40 = Reflect.apply(r42, r3, [r41, r40]);
            r34.children = r40;
            r34 = Reflect.apply(r38, r3, [r35, r34]);
            r32[3] = r34;
            r35 = r37.jsx;
            r34 = r33.Pressable;
            r33 = {onPress: null, hitSlop: 6, accessibilityLabel: null, style: null, children: null};
            r38 = make30047(r7);
            r33.onPress = r38;
            r38 = "fileViewer.findClose";
            r38 = Reflect.apply(r26, r3, [r38]);
            r33.accessibilityLabel = r38;
            r38 = r39.findStep;
            r33.style = r38;
            r38 = r37.jsx;
            r37 = r36.default;
            r36 = {style: null, children: "✕"};
            r40 = r39.toolText;
            r39 = [];
            r39[0] = r40;
            r40 = {color: null};
            r41 = r24.textSecondary;
            r40.color = r41;
            r39[1] = r40;
            r36.style = r39;
            r36 = Reflect.apply(r38, r3, [r37, r36]);
            r33.children = r36;
            r33 = Reflect.apply(r35, r3, [r34, r33]);
            r32[4] = r33;
            r29.children = r32;
            r11 = Reflect.apply(r31, r3, [r30, r29]);
          case 4135:
            r29 = r24.border;
            r1 = 94;
            r9[r1] = r29;
            r29 = r24.placeholder;
            r1 = 95;
            r9[r1] = r29;
            r29 = r24.text;
            r1 = 96;
            r9[r1] = r29;
            r29 = r24.textMuted;
            r1 = 97;
            r9[r1] = r29;
            r29 = r24.textSecondary;
            r1 = 98;
            r9[r1] = r29;
            r1 = 99;
            r9[r1] = r28;
            r1 = 100;
            r9[r1] = r27;
            r1 = 101;
            r9[r1] = r20;
            r27 = r19.length;
            r1 = 102;
            r9[r1] = r27;
            r1 = 103;
            r9[r1] = r12;
            r1 = 104;
            r9[r1] = r26;
            r1 = 105;
            r9[r1] = r11;
            r13 = r11;
          case 4252:
            r12 = r9[106];
            r11 = r24.border;
            if (!(r12 === r11)) { block = 4303; continue; }
            r12 = r9[107];
            r11 = r24.textMuted;
            if (!(r12 === r11)) { block = 4303; continue; }
            r11 = r9[108];
            if (!(r11 === r15)) { block = 4303; continue; }
            r11 = r9[109];
            if (!(r11 === r26)) { block = 4303; continue; }
            r12 = r9[110];
            block = 4449; continue;
          case 4303:
            r11 = null;
            if (r15) { block = 4401; continue; }
            r27 = r17[6];
            r29 = r27.jsx;
            r27 = r17[5];
            r28 = r27.default;
            r27 = {style: null, children: null};
            r30 = r17[19];
            r31 = r30.note;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null, borderBottomColor: null};
            r32 = r24.textMuted;
            r31.color = r32;
            r32 = r24.border;
            r31.borderBottomColor = r32;
            r30[1] = r31;
            r27.style = r30;
            r30 = "fileViewer.tooLargePlain";
            r30 = Reflect.apply(r26, r3, [r30]);
            r27.children = r30;
            r11 = Reflect.apply(r29, r3, [r28, r27]);
          case 4401:
            r27 = r24.border;
            r1 = 106;
            r9[r1] = r27;
            r27 = r24.textMuted;
            r1 = 107;
            r9[r1] = r27;
            r1 = 108;
            r9[r1] = r15;
            r1 = 109;
            r9[r1] = r26;
            r1 = 110;
            r9[r1] = r11;
            r12 = r11;
          case 4449:
            r15 = r9[111];
            r11 = r24.border;
            if (!(r15 === r11)) { block = 4500; continue; }
            r15 = r9[112];
            r11 = r24.textMuted;
            if (!(r15 === r11)) { block = 4500; continue; }
            r11 = r9[113];
            if (!(r11 === r26)) { block = 4500; continue; }
            r11 = r9[114];
            if (!(r11 === r21)) { block = 4500; continue; }
            r11 = r9[115];
            block = 4646; continue;
          case 4500:
            r15 = null;
            if (!r21) { block = 4598; continue; }
            r27 = r17[6];
            r29 = r27.jsx;
            r27 = r17[5];
            r28 = r27.default;
            r27 = {style: null, children: null};
            r30 = r17[19];
            r31 = r30.note;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null, borderBottomColor: null};
            r32 = r24.textMuted;
            r31.color = r32;
            r32 = r24.border;
            r31.borderBottomColor = r32;
            r30[1] = r31;
            r27.style = r30;
            r30 = "fileViewer.truncated";
            r30 = Reflect.apply(r26, r3, [r30]);
            r27.children = r30;
            r15 = Reflect.apply(r29, r3, [r28, r27]);
          case 4598:
            r27 = r24.border;
            r1 = 111;
            r9[r1] = r27;
            r27 = r24.textMuted;
            r1 = 112;
            r9[r1] = r27;
            r1 = 113;
            r9[r1] = r26;
            r1 = 114;
            r9[r1] = r21;
            r1 = 115;
            r9[r1] = r15;
            r11 = r15;
          case 4646:
            r15 = r9[116];
            r21 = H.globalValue("Symbol");
            r10 = r21.for;
            r10 = Reflect.apply(r10, r21, [r25]);
            if (r15 === r10) { block = 4676; continue; }
            r21 = r9[116];
            block = 4691; continue;
          case 4676:
            r10 = make30048(r7);
            r1 = 116;
            r9[r1] = r10;
            r21 = r10;
          case 4691:
            r4 = !r8;
            r15 = void 0;
            if (!r8) { block = 4709; continue; }
            r10 = r17[19];
            r15 = r10.horizontalWrap;
          case 4709:
            r25 = r9[117];
            r10 = r24.searchHit;
            if (!(r25 === r10)) { block = 4815; continue; }
            r25 = r9[118];
            r10 = r24.searchHitCurrent;
            if (!(r25 === r10)) { block = 4815; continue; }
            r25 = r9[119];
            r10 = r24.textMuted;
            if (!(r25 === r10)) { block = 4815; continue; }
            r10 = r9[120];
            if (!(r10 === r23)) { block = 4815; continue; }
            r10 = r9[121];
            if (!(r10 === r2)) { block = 4815; continue; }
            r10 = r9[122];
            if (!(r10 === r20)) { block = 4815; continue; }
            r10 = r9[123];
            if (!(r10 === r19)) { block = 4815; continue; }
            r10 = r9[124];
            if (!(r10 === r18)) { block = 4815; continue; }
            r10 = r9[125];
            if (!(r10 === r16)) { block = 4815; continue; }
            r10 = r9[126];
            if (!(r10 === r8)) { block = 4815; continue; }
            r10 = r9[127];
            block = 5112; continue;
          case 4815:
            r26 = r9[128];
            r25 = r24.searchHit;
            if (!(r26 === r25)) { block = 4910; continue; }
            r26 = r9[129];
            r25 = r24.searchHitCurrent;
            if (!(r26 === r25)) { block = 4910; continue; }
            r26 = r9[130];
            r25 = r24.textMuted;
            if (!(r26 === r25)) { block = 4910; continue; }
            r25 = r9[131];
            if (!(r25 === r23)) { block = 4910; continue; }
            r25 = r9[132];
            if (!(r25 === r2)) { block = 4910; continue; }
            r25 = r9[133];
            if (!(r25 === r20)) { block = 4910; continue; }
            r25 = r9[134];
            if (!(r25 === r19)) { block = 4910; continue; }
            r25 = r9[135];
            if (!(r25 === r18)) { block = 4910; continue; }
            r25 = r9[136];
            if (!(r25 === r8)) { block = 4910; continue; }
            r25 = r9[137];
            block = 5005; continue;
          case 4910:
            r7 = make30049(r7);
            r26 = r24.searchHit;
            r1 = 128;
            r9[r1] = r26;
            r26 = r24.searchHitCurrent;
            r1 = 129;
            r9[r1] = r26;
            r26 = r24.textMuted;
            r1 = 130;
            r9[r1] = r26;
            r1 = 131;
            r9[r1] = r23;
            r1 = 132;
            r9[r1] = r2;
            r1 = 133;
            r9[r1] = r20;
            r1 = 134;
            r9[r1] = r19;
            r1 = 135;
            r9[r1] = r18;
            r1 = 136;
            r9[r1] = r8;
            r1 = 137;
            r9[r1] = r7;
            r25 = r7;
          case 5005:
            r7 = r16.map;
            r7 = Reflect.apply(r7, r16, [r25]);
            r25 = r24.searchHit;
            r1 = 117;
            r9[r1] = r25;
            r25 = r24.searchHitCurrent;
            r1 = 118;
            r9[r1] = r25;
            r24 = r24.textMuted;
            r1 = 119;
            r9[r1] = r24;
            r1 = 120;
            r9[r1] = r23;
            r1 = 121;
            r9[r1] = r2;
            r1 = 122;
            r9[r1] = r20;
            r1 = 123;
            r9[r1] = r19;
            r1 = 124;
            r9[r1] = r18;
            r1 = 125;
            r9[r1] = r16;
            r1 = 126;
            r9[r1] = r8;
            r1 = 127;
            r9[r1] = r7;
            r10 = r7;
          case 5112:
            r7 = r9[138];
            if (!(r7 === r10)) { block = 5126; continue; }
            r8 = r9[139];
            block = 5177; continue;
          case 5126:
            r7 = r17[6];
            r18 = r7.jsx;
            r7 = r17[3];
            r16 = r7.View;
            r7 = {children: null};
            r7.children = r10;
            r7 = Reflect.apply(r18, r3, [r16, r7]);
            r1 = 138;
            r9[r1] = r10;
            r1 = 139;
            r9[r1] = r7;
            r8 = r7;
          case 5177:
            r7 = r9[140];
            if (!(r7 === r4)) { block = 5210; continue; }
            r7 = r9[141];
            if (!(r7 === r15)) { block = 5210; continue; }
            r7 = r9[142];
            if (!(r7 === r8)) { block = 5210; continue; }
            r10 = r9[143];
            block = 5351; continue;
          case 5210:
            r20 = r17[6];
            r18 = r20.jsx;
            r19 = r17[3];
            r16 = r19.ScrollView;
            r7 = {ref: null, style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, onContentSizeChange: null, children: null};
            r7.ref = r22;
            r22 = r17[19];
            r23 = r22.vertical;
            r7.style = r23;
            r22 = r22.verticalContent;
            r7.contentContainerStyle = r22;
            r7.onContentSizeChange = r21;
            r21 = r20.jsx;
            r20 = r19.ScrollView;
            r19 = {horizontal: null, showsHorizontalScrollIndicator: false, contentContainerStyle: null, children: null};
            r19.horizontal = r4;
            r19.contentContainerStyle = r15;
            r19.children = r8;
            r19 = Reflect.apply(r21, r3, [r20, r19]);
            r7.children = r19;
            r7 = Reflect.apply(r18, r3, [r16, r7]);
            r1 = 140;
            r9[r1] = r4;
            r1 = 141;
            r9[r1] = r15;
            r1 = 142;
            r9[r1] = r8;
            r1 = 143;
            r9[r1] = r7;
            r10 = r7;
          case 5351:
            r7 = r9[144];
            if (!(r7 === r14)) { block = 5397; continue; }
            r7 = r9[145];
            if (!(r7 === r13)) { block = 5397; continue; }
            r7 = r9[146];
            if (!(r7 === r12)) { block = 5397; continue; }
            r7 = r9[147];
            if (!(r7 === r11)) { block = 5397; continue; }
            r7 = r9[148];
            if (!(r7 === r10)) { block = 5397; continue; }
            r7 = r9[149];
            block = 5514; continue;
          case 5397:
            r8 = r17[6];
            r16 = r8.jsxs;
            r8 = r17[3];
            r15 = r8.View;
            r8 = {style: null, children: null};
            r17 = r17[19];
            r17 = r17.root;
            r8.style = r17;
            r17 = [];
            r17[0] = r14;
            r17[1] = r13;
            r17[2] = r12;
            r17[3] = r11;
            r17[4] = r10;
            r8.children = r17;
            r8 = Reflect.apply(r16, r3, [r15, r8]);
            r1 = 144;
            r9[r1] = r14;
            r1 = 145;
            r9[r1] = r13;
            r1 = 146;
            r9[r1] = r12;
            r1 = 147;
            r9[r1] = r11;
            r1 = 148;
            r9[r1] = r10;
            r1 = 149;
            r9[r1] = r8;
            r7 = r8;
          case 5514:
            return r7;
        }
      }
    }, env);
  }

  // F19095 · _temp7
  function make19095(env) {
    return H.capture(function _temp7(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r0 = r0[19];
      r2 = r0.tool;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r1 = {opacity: 0.6};
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F19096 · _temp6
  function make19096(env) {
    return H.capture(function _temp6(arg1) {
      return !arg1;
    }, env);
  }

  // F19097 · _temp5
  function make19097(env) {
    return H.capture(function _temp5(arg1) {
      return !arg1;
    }, env);
  }

  // F19098 · _temp4
  function make19098(env) {
    return H.capture(function _temp4(arg1) {
      const get_map = arg1.map;
      const value = env[16];
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const get_join = value2.join;
      return Reflect.apply(get_join, value2, [""]);
    }, env);
  }

  // F19099 · _temp3
  function make19099(env) {
    return H.capture(function _temp3(arg1) {
      return arg1.text;
    }, env);
  }

  // F19100 · _temp2
  function make19100(env) {
    return H.capture(function _temp2(arg1) {
      const get_some = arg1.some;
      const value = env[18];
      return Reflect.apply(get_some, arg1, [value]);
    }, env);
  }

  // F19101 · _temp
  function make19101(env) {
    return H.capture(function _temp(arg1) {
      const get_type = arg1.type;
      return get_type !== "plain";
    }, env);
  }

  // F30034
  function make30034(env) {
    return H.capture(function fn30034(arg1) {
      var r0, r1;
      r0 = arg1;
      r1 = "";
      if (!(r0 === r1)) {
        r1 = {type: "plain", text: null};
        r1.text = r0;
        r0 = [];
        r0[0] = r1;
      } else {
        r0 = [];
      }
      return r0;
    }, env);
  }

  // F30035 · t2
  function make30035(env) {
    return H.capture(function t2() {
      const get_p = env.p;
      const value = get_p[11];
      const get_has = value.has;
      const value2 = env[1];
      const get_toLowerCase = value2.toLowerCase;
      const value3 = Reflect.apply(get_toLowerCase, value2, []);
      return Reflect.apply(get_has, value, [value3]);
    }, env);
  }

  // F30036
  function make30036(env) {
    return H.capture(function fn30036(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg1;
      r2 = r3.toLowerCase;
      r4 = Reflect.apply(r2, r3, []);
      r3 = r4.includes;
      r2 = r1[17];
      r2 = Reflect.apply(r3, r4, [r2]);
      if (r2) {
        r3 = arg2;
        r2 = r1[18];
        r1 = r2.push;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30037 · t6
  function make30037(env) {
    return H.capture(function t6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r7 = r5[19];
            r6 = r7.length;
            r1 = 0;
            if (r6 === r1) { block = 210; continue; }
            r8 = arg1;
            r6 = r7.length;
            r8 = r8 % r6;
            r6 = r7.length;
            r8 = r8 + r6;
            r6 = r7.length;
            r6 = r8 % r6;
            r8 = r5[12];
            r4 = void 0;
            r8 = Reflect.apply(r8, r4, [r6]);
            r11 = r7[r6];
            r6 = r5[4];
            if (!r6) { block = 94; continue; }
            r10 = r5[6];
            if (!(r10 > r1)) { block = 94; continue; }
            r9 = r5[16];
            r6 = r9.length;
            if (r6 > r1) { block = 133; continue; }
          case 94:
            r6 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r8 = env.p;
            r3 = r8[10];
            r2 = r11 * r3;
            r0 = 48;
            r0 = r2 - r0;
            r8 = Reflect.apply(r6, r7, [r1, r0]);
            block = 172; continue;
          case 133:
            r6 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r9 = r9.length;
            r9 = r11 / r9;
            r9 = r9 * r10;
            r0 = 48;
            r0 = r9 - r0;
            r8 = Reflect.apply(r6, r7, [r1, r0]);
          case 172:
            r5 = r5[13];
            r7 = r5.current;
            r3 = null;
            if (r7 == r3) { block = 208; continue; }
            r6 = r7.scrollTo;
            r5 = {y: null, animated: true};
            r5.y = r8;
            r5 = Reflect.apply(r6, r7, [r5]);
          case 208:
            return r4;
          case 210:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F30038 · t7
  function make30038(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              handler = 33;
              r0 = env.p;
              r0 = r0[3];
              r2 = r0.Clipboard;
              r1 = r2.setString;
              r0 = r3[0];
              r0 = Reflect.apply(r1, r2, [r0]);
              block = 35; continue;
            case 33:
              handler = -1;
              r0 = caught;
            case 35:
              handler = -1;
              r0 = env.p;
              r2 = r0[0];
              r0 = r0[1];
              r1 = r0[12];
              r0 = void 0;
              r1 = Reflect.apply(r2, r0, [r1]);
              r2 = r1.showToast;
              r1 = {text: null};
              r4 = r3[3];
              r3 = "fileViewer.codeCopied";
              r3 = Reflect.apply(r4, r0, [r3]);
              r1.text = r3;
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F30039 · t12
  function make30039(env) {
    return H.capture(function t12(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[19];
      r2 = r0.tool;
      r0 = [];
      r0[0] = r2;
      r2 = r4[4];
      if (r2) {
        r3 = {backgroundColor: null};
        r4 = r4[2];
        r4 = r4.surface;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r0[1] = r2;
      if (r1) {
        r1 = {opacity: 0.6};
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F30040 · t15
  function make30040(env) {
    return H.capture(function t15() {
      const value = env[5];
      const get_p = env.p;
      const value2 = get_p[14];
      return value(value2);
    }, env);
  }

  // F30041 · t21
  function make30041(env) {
    return H.capture(function t21(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[19];
      r2 = r0.tool;
      r0 = [];
      r0[0] = r2;
      r2 = r4[8];
      if (r2) {
        r3 = {backgroundColor: null};
        r4 = r4[2];
        r4 = r4.surface;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r0[1] = r2;
      if (r1) {
        r1 = {opacity: 0.6};
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F30042 · t23
  function make30042(env) {
    return H.capture(function t23() {
      const value = env[9];
      const get_p = env.p;
      const value2 = get_p[13];
      return value(value2);
    }, env);
  }

  // F30043 · onChangeText
  function make30043(env) {
    return H.capture(function onChangeText(arg1) {
      const value = env[10];
      value(arg1);
      const value2 = env[12];
      value2(0);
      return void 0;
    }, env);
  }

  // F30044 · onSubmitEditing
  function make30044(env) {
    return H.capture(function onSubmitEditing() {
      const value = env[20];
      return value(0);
    }, env);
  }

  // F30045 · onPress
  function make30045(env) {
    return H.capture(function onPress() {
      const value = env[20];
      const value2 = env[11];
      const value3 = value2 - 1;
      return value(value3);
    }, env);
  }

  // F30046 · onPress
  function make30046(env) {
    return H.capture(function onPress() {
      const value = env[20];
      const value2 = env[11];
      const value3 = value2 + 1;
      return value(value3);
    }, env);
  }

  // F30047 · onPress
  function make30047(env) {
    return H.capture(function onPress() {
      const value = env[9];
      value(false);
      const value2 = env[10];
      value2("");
      return void 0;
    }, env);
  }

  // F30048 · t38
  function make30048(env) {
    return H.capture(function t38(arg1, arg2) {
      const value = env[7];
      return value(arg2);
    }, env);
  }

  // F30049 · _t8
  function make30049(env) {
    return H.capture(function _t8(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r11 = env;
      r6 = env.p;
      r9 = r6[6];
      r5 = r9.jsxs;
      r2 = r6[3];
      r4 = r2.View;
      r7 = r6[19];
      r2 = r7.line;
      r8 = [];
      r8[0] = r2;
      r13 = r11[4];
      r2 = r13;
      if (r2) {
        r2 = r7.lineWrap;
      }
      r3 = arg2;
      r8[1] = r2;
      r10 = r11[19];
      r2 = r10.includes;
      r2 = Reflect.apply(r2, r10, [r3]);
      if (r2) {
        r12 = {backgroundColor: null};
        r14 = r11[2];
        r14 = r14.searchHit;
        r12.backgroundColor = r14;
        r2 = r12;
      }
      r8[2] = r2;
      r2 = r11[11];
      r2 = r10[r2];
      r10 = r2 === r3;
      if (r10) {
        r2 = {backgroundColor: null};
        r12 = r11[2];
        r12 = r12.searchHitCurrent;
        r2.backgroundColor = r12;
        r10 = r2;
      }
      r2 = {style: null, children: null};
      r8[3] = r10;
      r2.style = r8;
      r12 = r9.jsx;
      r8 = r6[5];
      r10 = r8.default;
      r6 = {style: null, children: null};
      r15 = r7.gutter;
      r14 = [];
      r14[0] = r15;
      r15 = {width: null, color: null};
      r1 = r11[21];
      r15.width = r1;
      r16 = r11[2];
      r16 = r16.textMuted;
      r15.color = r16;
      r14[1] = r15;
      r6.style = r14;
      r0 = 1;
      r14 = r3 + r0;
      r6.children = r14;
      r1 = void 0;
      r10 = Reflect.apply(r12, r1, [r10, r6]);
      r6 = [];
      r6[0] = r10;
      r9 = r9.jsx;
      r8 = r8.default;
      r12 = r7.code;
      r10 = [];
      r10[0] = r12;
      r12 = {color: null};
      r14 = r11[15];
      r12.color = r14;
      r10[1] = r12;
      r12 = null;
      if (r13) {
        r12 = r7.codeWrap;
      }
      r13 = arg1;
      r7 = {selectable: true, style: null, children: null};
      r10[2] = r12;
      r7.style = r10;
      r12 = r13.length;
      r10 = " ";
      r0 = 0;
      if (!(r12 === r0)) {
        r12 = r13.map;
        r11 = make35680(r11);
        r10 = Reflect.apply(r12, r13, [r11]);
      }
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r6[1] = r7;
      r2.children = r6;
      r2 = Reflect.apply(r5, r1, [r4, r2, r3]);
      return r2;
    }, env);
  }

  // F35680
  function make35680(env) {
    return H.capture(function fn35680(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      r5 = arg2;
      r2 = r6.type;
      r1 = "plain";
      if (!(r2 === r1)) {
        r7 = env;
        r1 = env.p;
        r2 = r1[6];
        r3 = r2.jsx;
        r1 = r1[5];
        r2 = r1.default;
        r1 = {style: null, children: null};
        r4 = {color: null};
        r8 = r7[14];
        r7 = r6.type;
        r7 = r8[r7];
        r4.color = r7;
        r1.style = r4;
        r4 = r6.text;
        r1.children = r4;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2, r1, r5]);
      } else {
        r2 = env.p;
        r3 = r2[6];
        r4 = r3.jsx;
        r2 = r2[5];
        r3 = r2.default;
        r2 = {children: null};
        r6 = r6.text;
        r2.children = r6;
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3, r2, r5]);
      }
      return r1;
    }, env);
  }

  return make2988(void 0);
};
