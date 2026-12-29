// Metro 2011 · GenuiMermaid
module.exports = function(H) {
  // F2012
  function make2012(env) {
    return H.capture(function module2011(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[19] = make14204(void 0);
      scope[20] = make14205(void 0);
      const fn_splitMermaidStatements = make14206(void 0);
      scope[21] = fn_splitMermaidStatements;
      const fn_parseMermaidNodeRef = make14207(scope);
      scope[24] = fn_parseMermaidNodeRef;
      scope[25] = make14208(scope);
      scope[26] = make14209(void 0);
      scope[28] = make14210(scope);
      const fn_parseMermaid = make14211(scope);
      scope[29] = fn_parseMermaid;
      scope[30] = make14212(void 0);
      const fn_assignMermaidLayers = make14213(scope);
      scope[31] = fn_assignMermaidLayers;
      const fn_layoutMermaid = make14214(scope);
      scope[32] = fn_layoutMermaid;
      scope[33] = make14215(void 0);
      scope[34] = make14216(scope);
      scope[39] = make14217(scope);
      scope[41] = make14219(void 0);
      scope[42] = make14220(scope);
      scope[43] = make14221(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiMermaid = make14222(scope);
      exports.MERMAID_MAX_EDGES = void 0;
      exports.MERMAID_MAX_NODES = void 0;
      exports.assignMermaidLayers = fn_assignMermaidLayers;
      exports.layoutMermaid = fn_layoutMermaid;
      exports.parseMermaid = fn_parseMermaid;
      exports.parseMermaidNodeRef = fn_parseMermaidNodeRef;
      exports.splitMermaidStatements = fn_splitMermaidStatements;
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      exports.MERMAID_MAX_NODES = 60;
      scope[7] = 60;
      exports.MERMAID_MAX_EDGES = 90;
      scope[8] = 90;
      scope[9] = 12;
      scope[10] = 13;
      scope[11] = 11;
      scope[12] = 60;
      scope[13] = 180;
      scope[14] = 38;
      scope[15] = 46;
      scope[16] = 44;
      scope[17] = 20;
      const global_Set = H.globalValue("Set");
      const value13 = ["TD", "TB", "LR", "BT", "RL"];
      const value14 = Reflect.construct(global_Set, [value13]);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[18] = value15;
      const value16 = {"[": "rect", "(": "round", "{": "diamond"};
      scope[22] = value16;
      const value17 = {"[": "]", "(": ")", "{": "}"};
      scope[23] = value17;
      const value18 = new RegExp("^(?:subgraph|end|direction|classDef|class|style|linkStyle|click|accTitle|accDescr)\\b", "i");
      scope[27] = value18;
      scope[35] = 88;
      scope[36] = 34;
      scope[37] = 30;
      scope[38] = 12;
      scope[40] = 8;
      const get_memo = value4.memo;
      const fn_GenuiMermaidInner = make14218(scope);
      const value19 = get_memo(fn_GenuiMermaidInner);
      scope[44] = value19;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value20 = {wrap: null, pieTitle: null, pieRow: null, pieRowStacked: null, pieLegend: null, pieLegendStacked: null, pieLegendRow: null, pieSwatch: null, pieLabel: null, pieValue: null, note: null, fallback: null, fallbackText: null, toggle: null, toggleText: null, source: null};
      const value21 = {rowGap: 6};
      value20.wrap = value21;
      const value22 = {fontSize: 13, fontWeight: "600"};
      value20.pieTitle = value22;
      const value23 = {flexDirection: "row", alignItems: "center", columnGap: 14, flexWrap: "wrap"};
      value20.pieRow = value23;
      const value24 = {flexDirection: "column", alignItems: "stretch", rowGap: 8};
      value20.pieRowStacked = value24;
      const value25 = {flexShrink: 1, rowGap: 6, minWidth: 140};
      value20.pieLegend = value25;
      const value26 = {width: "100%", minWidth: 0};
      value20.pieLegendStacked = value26;
      const value27 = {flexDirection: "row", alignItems: "center", columnGap: 6};
      value20.pieLegendRow = value27;
      const value28 = {width: 9, height: 9, borderRadius: 2};
      value20.pieSwatch = value28;
      const value29 = {fontSize: 12, flexShrink: 1};
      value20.pieLabel = value29;
      const value30 = {fontSize: 12, fontVariant: null};
      const value31 = ["tabular-nums"];
      value30.fontVariant = value31;
      value20.pieValue = value30;
      const value32 = {fontSize: 11};
      value20.note = value32;
      const value33 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 12, paddingVertical: 10, rowGap: 6};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value33.borderWidth = get_hairlineWidth;
      value20.fallback = value33;
      const value34 = {fontSize: 12, lineHeight: 17};
      value20.fallbackText = value34;
      const value35 = {alignSelf: "flex-start", borderRadius: 6, paddingHorizontal: 2, paddingVertical: 2};
      value20.toggle = value35;
      const value36 = {fontSize: 12};
      value20.toggleText = value36;
      const value37 = {fontSize: 11, lineHeight: 16};
      value20.source = value37;
      const value38 = Reflect.apply(get_create, get_StyleSheet, [value20]);
      scope[45] = value38;
      return void 0;
    }, env);
  }

  // F14204 · skipSpaces
  function make14204(env) {
    return H.capture(function skipSpaces(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r5 = arg2;
            r2 = r4.length;
            r1 = r5;
            if (!(r5 < r2)) { block = 111; continue; }
            r6 = new RegExp("\\s", "");
            r3 = r6.test;
            r2 = r4[r5];
            r2 = Reflect.apply(r3, r6, [r2]);
            r0 = 1;
            r3 = r5;
            r1 = r3;
            if (!r2) { block = 111; continue; }
          case 58:
            r5 = r3 + r0;
            r2 = r4.length;
            r1 = r5;
            if (!(r5 < r2)) { block = 111; continue; }
            r7 = new RegExp("\\s", "");
            r6 = r7.test;
            r2 = r4[r5];
            r2 = Reflect.apply(r6, r7, [r2]);
            r3 = r5;
            r1 = r3;
            if (r2) { block = 58; continue; }
          case 111:
            return r1;
        }
      }
    }, env);
  }

  // F14205 · stripMermaidComment
  function make14205(env) {
    return H.capture(function stripMermaidComment(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r9 = r8.length;
            r4 = 0;
            r5 = r4 < r9;
            r2 = 1;
            r20 = globalThis;
            r19 = "}";
            r18 = ")";
            r17 = "]";
            r16 = "{";
            r15 = "(";
            r14 = "[";
            r13 = "%";
            r12 = "\\";
            r11 = "\"";
            r0 = 0;
            r10 = 0;
            r7 = false;
            if (!r5) { block = 243; continue; }
          case 79:
            r22 = r8[r0];
            r3 = r0;
            r9 = r10;
            r6 = r7;
            if (!(r22 === r11)) { block = 108; continue; }
            r1 = r3 - r2;
            r21 = r8[r1];
            if (!(r21 === r12)) { block = 215; continue; }
          case 108:
            r21 = r9;
            r5 = r6;
            if (r6) { block = 221; continue; }
            if (!(r9 === r4)) { block = 137; continue; }
            if (!(r22 === r13)) { block = 137; continue; }
            r1 = r3 + r2;
            r23 = r8[r1];
            if (r23 === r13) { block = 202; continue; }
          case 137:
            if (r22 === r14) { block = 193; continue; }
            if (r22 === r15) { block = 193; continue; }
            if (r22 === r16) { block = 193; continue; }
            if (r22 === r17) { block = 167; continue; }
            if (r22 === r18) { block = 167; continue; }
            r21 = r9;
            r5 = r6;
            if (!(r22 === r19)) { block = 221; continue; }
          case 167:
            r23 = H.globalValue("Math");
            r22 = r23.max;
            r1 = r9 - r2;
            r21 = Reflect.apply(r22, r23, [r4, r1]);
            r5 = r6;
            block = 221; continue;
          case 193:
            r21 = r9 + r2;
            r5 = r6;
            block = 221; continue;
          case 202:
            r22 = r8.slice;
            r22 = Reflect.apply(r22, r8, [r4, r3]);
            return r22;
          case 215:
            r5 = !r6;
            r21 = r9;
          case 221:
            r0 = r3 + r2;
            r9 = r8.length;
            r10 = r21;
            r7 = r5;
            if (r0 < r9) { block = 79; continue; }
          case 243:
            return r8;
        }
      }
    }, env);
  }

  // F14206 · splitMermaidStatements
  function make14206(env) {
    return H.capture(function splitMermaidStatements(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r26 = arg1;
            r8 = [];
            r9 = r26.length;
            r4 = 0;
            r5 = r4 < r9;
            r25 = "";
            r1 = 1;
            r24 = globalThis;
            r23 = "\r";
            r22 = ";";
            r21 = "\n";
            r20 = "}";
            r19 = ")";
            r18 = "]";
            r17 = "{";
            r16 = "(";
            r15 = "[";
            r14 = "\\";
            r13 = "\"";
            r0 = 0;
            r12 = 0;
            r6 = false;
            r11 = r25;
            r10 = r11;
            if (!r5) { block = 321; continue; }
          case 103:
            r30 = r26[r0];
            r3 = r0;
            r29 = r12;
            r7 = r6;
            r9 = r11;
            if (!(r30 === r13)) { block = 138; continue; }
            r2 = r3 - r1;
            r27 = r26[r2];
            if (!(r27 === r14)) { block = 283; continue; }
          case 138:
            r32 = r29;
            if (r7) { block = 271; continue; }
            if (r30 === r15) { block = 267; continue; }
            if (r30 === r16) { block = 267; continue; }
            if (r30 === r17) { block = 267; continue; }
            if (r30 === r18) { block = 244; continue; }
            if (r30 === r19) { block = 244; continue; }
            if (r30 === r20) { block = 244; continue; }
            r32 = r29;
            if (!(r29 === r4)) { block = 271; continue; }
            if (r30 === r21) { block = 193; continue; }
            if (r30 === r22) { block = 193; continue; }
            r32 = r29;
            if (!(r30 === r23)) { block = 271; continue; }
          case 193:
            r27 = r9.trim;
            r31 = Reflect.apply(r27, r9, []);
            r28 = r29;
            r5 = r7;
            r27 = r25;
            if (!r31) { block = 293; continue; }
            r33 = r8.push;
            r31 = r9.trim;
            r31 = Reflect.apply(r31, r9, []);
            r31 = Reflect.apply(r33, r8, [r31]);
            r28 = r29;
            r5 = r7;
            r27 = r25;
            block = 293; continue;
          case 244:
            r33 = H.globalValue("Math");
            r31 = r33.max;
            r2 = r29 - r1;
            r32 = Reflect.apply(r31, r33, [r4, r2]);
            block = 271; continue;
          case 267:
            r32 = r29 + r1;
          case 271:
            r27 = r9 + r30;
            r28 = r32;
            r5 = r7;
            block = 293; continue;
          case 283:
            r5 = !r7;
            r27 = r9 + r30;
            r28 = r29;
          case 293:
            r0 = r3 + r1;
            r9 = r26.length;
            r12 = r28;
            r6 = r5;
            r11 = r27;
            r10 = r11;
            if (r0 < r9) { block = 103; continue; }
          case 321:
            r9 = r10.trim;
            r9 = Reflect.apply(r9, r10, []);
            r11 = r10;
            if (!r9) { block = 355; continue; }
            r10 = r8.push;
            r9 = r11.trim;
            r9 = Reflect.apply(r9, r11, []);
            r9 = Reflect.apply(r10, r8, [r9]);
          case 355:
            return r8;
        }
      }
    }, env);
  }

  // F14207 · parseMermaidNodeRef
  function make14207(env) {
    return H.capture(function parseMermaidNodeRef(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arg1;
            r8 = arg2;
            r5 = r11.length;
            r6 = r8;
            if (!(r8 < r5)) { block = 111; continue; }
            r9 = new RegExp("\\s", "");
            r7 = r9.test;
            r5 = r11[r8];
            r5 = Reflect.apply(r7, r9, [r5]);
            r0 = 1;
            r7 = r8;
            r6 = r7;
            if (!r5) { block = 111; continue; }
          case 58:
            r8 = r7 + r0;
            r5 = r11.length;
            r6 = r8;
            if (!(r8 < r5)) { block = 111; continue; }
            r10 = new RegExp("\\s", "");
            r9 = r10.test;
            r5 = r11[r8];
            r5 = Reflect.apply(r9, r10, [r5]);
            r7 = r8;
            r6 = r7;
            if (r5) { block = 58; continue; }
          case 111:
            r8 = new RegExp("^[A-Za-z0-9_\\u3400-\\u9fff]+", "");
            r7 = r8.exec;
            r5 = r11.slice;
            r5 = Reflect.apply(r5, r11, [r6]);
            r5 = Reflect.apply(r7, r8, [r5]);
            if (r5) { block = 152; continue; }
            r2 = null;
            return r2;
          case 152:
            r9 = r5[0];
            r5 = r9.length;
            r5 = r6 + r5;
            r7 = r11[r5];
            if (!r7) { block = 186; continue; }
            r8 = env;
            r6 = r8[22];
            r10 = r6[r7];
            if (r10) { block = 202; continue; }
          case 186:
            r10 = {id: null, end: null};
            r10.id = r9;
            r10.end = r5;
            return r10;
          case 202:
            r8 = r8[23];
            r12 = r8[r7];
            r7 = r6[r7];
            r0 = 1;
            r10 = r5 + r0;
            r6 = r11.length;
            r5 = r10;
            if (!(r10 < r6)) { block = 323; continue; }
            r13 = new RegExp("\\s", "");
            r8 = r13.test;
            r6 = r11[r10];
            r6 = Reflect.apply(r8, r13, [r6]);
            r8 = r10;
            r5 = r8;
            if (!r6) { block = 323; continue; }
          case 270:
            r10 = r8 + r0;
            r6 = r11.length;
            r5 = r10;
            if (!(r10 < r6)) { block = 323; continue; }
            r14 = new RegExp("\\s", "");
            r13 = r14.test;
            r6 = r11[r10];
            r6 = Reflect.apply(r13, r14, [r6]);
            r8 = r10;
            r5 = r8;
            if (r6) { block = 270; continue; }
          case 323:
            r6 = r11[r5];
            r16 = "\"";
            if (r6 === r16) { block = 426; continue; }
            r8 = r11.length;
            r6 = r5;
            if (!(r5 < r8)) { block = 393; continue; }
            r8 = r11[r5];
            r10 = r5;
            r6 = r10;
            if (r8 === r12) { block = 393; continue; }
          case 363:
            r13 = r10 + r0;
            r8 = r11.length;
            r6 = r13;
            if (!(r13 < r8)) { block = 393; continue; }
            r8 = r11[r13];
            r10 = r13;
            r6 = r10;
            if (!(r8 === r12)) { block = 363; continue; }
          case 393:
            r8 = r11.length;
            if (r6 >= r8) { block = 422; continue; }
            r8 = r11.slice;
            r8 = Reflect.apply(r8, r11, [r5, r6]);
            r6 = r6 + r0;
            block = 680; continue;
          case 422:
            r2 = null;
            return r2;
          case 426:
            r15 = r5 + r0;
            r5 = r11.length;
            r4 = r15 < r5;
            r13 = "";
            r1 = 2;
            r14 = "\\";
            r5 = r15;
            r2 = false;
            r10 = r13;
            r15 = r5;
            if (!r4) { block = 556; continue; }
          case 466:
            r17 = r11[r5];
            r21 = r13;
            r19 = r5;
            if (!(r17 === r14)) { block = 493; continue; }
            r20 = r19 + r0;
            r18 = r11.length;
            if (r20 < r18) { block = 518; continue; }
          case 493:
            if (r17 === r16) { block = 507; continue; }
            r18 = r21 + r17;
            r17 = r19 + r0;
            block = 530; continue;
          case 507:
            r15 = r19 + r0;
            r2 = true;
            r10 = r21;
            block = 556; continue;
          case 518:
            r20 = r11[r20];
            r18 = r21 + r20;
            r17 = r19 + r1;
          case 530:
            r19 = r11.length;
            r4 = r17 < r19;
            r13 = r18;
            r5 = r17;
            r2 = false;
            r10 = r13;
            r15 = r5;
            if (r4) { block = 466; continue; }
          case 556:
            if (r2) { block = 563; continue; }
            r2 = null;
            return r2;
          case 563:
            r13 = r11.length;
            r5 = r15;
            if (!(r15 < r13)) { block = 665; continue; }
            r16 = new RegExp("\\s", "");
            r14 = r16.test;
            r13 = r11[r15];
            r13 = Reflect.apply(r14, r16, [r13]);
            r14 = r15;
            r5 = r14;
            if (!r13) { block = 665; continue; }
          case 612:
            r15 = r14 + r0;
            r13 = r11.length;
            r5 = r15;
            if (!(r15 < r13)) { block = 665; continue; }
            r17 = new RegExp("\\s", "");
            r16 = r17.test;
            r13 = r11[r15];
            r13 = Reflect.apply(r16, r17, [r13]);
            r14 = r15;
            r5 = r14;
            if (r13) { block = 612; continue; }
          case 665:
            r11 = r11[r5];
            if (!(r11 === r12)) { block = 723; continue; }
            r6 = r5 + r0;
            r8 = r10;
          case 680:
            r5 = r8.trim;
            r8 = Reflect.apply(r5, r8, []);
            r5 = {id: null, label: null, shape: null, end: null};
            r5.id = r9;
            if (r8) { block = 709; continue; }
            r8 = r9;
          case 709:
            r5.label = r8;
            r5.shape = r7;
            r5.end = r6;
            return r5;
          case 723:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F14208 · readMermaidEdgeOperator
  function make14208(env) {
    return H.capture(function readMermaidEdgeOperator(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r4 = void 0;
              r2 = void 0;
              r0 = env;
              r1 = r0[19];
              r0 = arg2;
              r3 = Reflect.apply(r1, r4, [r5, r0]);
              r6 = [];
              r0 = {token: "-.->", kind: "dotted"};
              r6[0] = r0;
              r0 = {token: "==>", kind: "thick"};
              r6[1] = r0;
              r0 = {token: "-->", kind: "arrow"};
              r6[2] = r0;
              r0 = {token: "---", kind: "line"};
              r6[3] = r0;
              r0 = r6;
              r1 = H.begin(r0);
            case 89:
              handler = -1;
              r6 = r0;
              step = H.next(r1); if (step) { r6 = step.value; } else { r1 = r6 = void 0; };
              r7 = r1;
              if (r7 === r4) { block = 191; continue; }
              handler = 184;
              r2 = r6;
              r7 = r5.startsWith;
              r6 = r6.token;
              r6 = Reflect.apply(r7, r5, [r6, r3]);
              if (r6) { block = 128; continue; }
              block = 89; continue;
            case 128:
              handler = 184;
              r0 = {token: null, kind: null, end: null};
              r4 = r2.token;
              r0.token = r4;
              r4 = r2.kind;
              r0.kind = r4;
              r2 = r2.token;
              r2 = r2.length;
              r2 = r3 + r2;
              r0.end = r2;
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 184:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 191:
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

  // F14209 · readMermaidEdgeLabel
  function make14209(env) {
    return H.capture(function readMermaidEdgeLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r8 = arg2;
            r5 = r13.length;
            r6 = r8;
            if (!(r8 < r5)) { block = 111; continue; }
            r9 = new RegExp("\\s", "");
            r7 = r9.test;
            r5 = r13[r8];
            r5 = Reflect.apply(r7, r9, [r5]);
            r0 = 1;
            r7 = r8;
            r6 = r7;
            if (!r5) { block = 111; continue; }
          case 58:
            r8 = r7 + r0;
            r5 = r13.length;
            r6 = r8;
            if (!(r8 < r5)) { block = 111; continue; }
            r10 = new RegExp("\\s", "");
            r9 = r10.test;
            r5 = r13[r8];
            r5 = Reflect.apply(r9, r10, [r5]);
            r7 = r8;
            r6 = r7;
            if (r5) { block = 58; continue; }
          case 111:
            r5 = r13[r6];
            r12 = "|";
            if (!(r5 === r12)) { block = 314; continue; }
            r0 = 1;
            r11 = r6 + r0;
            r5 = r13.length;
            r2 = r11 < r5;
            r10 = "";
            r9 = "\\";
            r8 = "\"";
            r3 = false;
            r7 = r10;
            if (!r2) { block = 310; continue; }
          case 171:
            r14 = r13[r11];
            r4 = r3;
            r16 = r7;
            r5 = r11;
            if (!(r14 === r8)) { block = 200; continue; }
            r1 = r5 - r0;
            r15 = r13[r1];
            if (!(r15 === r9)) { block = 279; continue; }
          case 200:
            if (!(r14 === r12)) { block = 266; continue; }
            if (r4) { block = 266; continue; }
            r15 = r16.trim;
            r18 = Reflect.apply(r15, r16, []);
            r17 = r18.replace;
            r15 = new RegExp("^\"|\"$", "g");
            r17 = Reflect.apply(r17, r18, [r15, r10]);
            if (r17) { block = 246; continue; }
            r17 = void 0;
          case 246:
            r15 = {label: null, end: null};
            r15.label = r17;
            r17 = r5 + r0;
            r15.end = r17;
            return r15;
          case 266:
            r15 = r16 + r14;
            r14 = r5 + r0;
            r2 = r4;
            block = 289; continue;
          case 279:
            r2 = !r4;
            r14 = r5 + r0;
            r15 = r16;
          case 289:
            r5 = r13.length;
            r3 = r2;
            r7 = r15;
            r11 = r14;
            if (r11 < r5) { block = 171; continue; }
          case 310:
            r3 = null;
            return r3;
          case 314:
            r5 = {end: null};
            r5.end = r6;
            return r5;
        }
      }
    }, env);
  }

  // F14210 · parseMermaidStatement
  function make14210(env) {
    return H.capture(function parseMermaidStatement(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r5 = arg1;
              r8 = arg2;
              r7 = arg3;
              r6 = void 0;
              r10 = void 0;
              r9 = void 0;
              r0 = r11[24];
              r4 = 0;
              r1 = Reflect.apply(r0, r6, [r5, r4]);
              if (r1) { block = 37; continue; }
              r0 = false;
              return r0;
            case 37:
              handler = -1;
              r0 = [];
              r0[0] = r1;
              r3 = [];
              r2 = r1.id;
              r1 = r1.end;
            case 59:
              handler = -1;
              r13 = r11[19];
              r14 = Reflect.apply(r13, r6, [r5, r1]);
              r12 = r5.length;
              r17 = r2;
              if (r14 >= r12) { block = 227; continue; }
              r12 = r11[25];
              r15 = Reflect.apply(r12, r6, [r5, r14]);
              if (r15) { block = 101; continue; }
              r12 = false;
              return r12;
            case 101:
              handler = -1;
              r14 = r15.end;
              r12 = r11[26];
              r16 = Reflect.apply(r12, r6, [r5, r14]);
              if (r16) { block = 123; continue; }
              r12 = false;
              return r12;
            case 123:
              handler = -1;
              r12 = r16.end;
              r13 = Reflect.apply(r13, r6, [r5, r12]);
              r12 = r11[24];
              r13 = Reflect.apply(r12, r6, [r5, r13]);
              if (r13) { block = 151; continue; }
              r12 = false;
              return r12;
            case 151:
              handler = -1;
              r12 = r0.push;
              r12 = Reflect.apply(r12, r0, [r13]);
              r14 = r3.push;
              r12 = {from: null, to: null, label: null, kind: null};
              r12.from = r17;
              r17 = r13.id;
              r12.to = r17;
              r16 = r16.label;
              r12.label = r16;
              r15 = r15.kind;
              r12.kind = r15;
              r12 = Reflect.apply(r14, r3, [r12]);
              r2 = r13.id;
              r1 = r13.end;
              block = 59; continue;
            case 227:
              handler = -1;
              r5 = r0;
              r1 = H.begin(r5);
              r2 = "rect";
              r0 = null;
            case 239:
              handler = -1;
              r11 = r5;
              step = H.next(r1); if (step) { r11 = step.value; } else { r1 = r11 = void 0; };
              r12 = r1;
              if (r12 === r6) { block = 453; continue; }
              handler = 446;
              r10 = r11;
              r12 = r7.get;
              r11 = r11.id;
              r12 = Reflect.apply(r12, r7, [r11]);
              r9 = r12;
              r11 = r10;
              if (r12) { block = 386; continue; }
              r14 = {id: null, label: null, shape: null, order: null};
              r12 = r11.id;
              r14.id = r12;
              r12 = r11.label;
              if (!(r12 == r0)) { block = 319; continue; }
              r13 = r10;
              r12 = r13.id;
            case 319:
              handler = 446;
              r14.label = r12;
              r12 = r10;
              r12 = r12.shape;
              if (!(r12 == r0)) { block = 339; continue; }
              r12 = r2;
            case 339:
              handler = 446;
              r14.shape = r12;
              r12 = r8.length;
              r14.order = r12;
              r12 = r8.push;
              r12 = Reflect.apply(r12, r8, [r14]);
              r13 = r7.set;
              r12 = r10;
              r12 = r12.id;
              r12 = Reflect.apply(r13, r7, [r12, r14]);
              block = 239; continue;
            case 386:
              handler = 446;
              r11 = r11.label;
              if (!r11) { block = 411; continue; }
              r12 = r9;
              r11 = r10;
              r11 = r11.label;
              r12.label = r11;
            case 411:
              handler = 446;
              r11 = r10;
              r11 = r11.shape;
              if (!r11) { block = 441; continue; }
              r12 = r9;
              r11 = r10;
              r11 = r11.shape;
              r12.shape = r11;
            case 441:
              handler = 446;
              block = 239; continue;
            case 446:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 453:
              handler = -1;
              r2 = arg4;
              r1 = r2.push;
              r0 = [];
              r20 = r0;
              r19 = r3;
              r18 = 0;
              r3 = H.append(r20, r19, r18);
              r20 = r1;
              r19 = r0;
              r18 = r2;
              r0 = Reflect.apply(r20, r18, r19);
              r0 = true;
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

  // F14211 · parseMermaid
  function make14211(env) {
    return H.capture(function parseMermaid(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r2 = arg1;
              r6 = void 0;
              r11 = void 0;
              r1 = r2.replace;
              r4 = "\n";
              r0 = new RegExp("\\r\\n?", "g");
              r1 = Reflect.apply(r1, r2, [r0, r4]);
              r0 = r1.split;
              r2 = Reflect.apply(r0, r1, [r4]);
              r1 = r2.map;
              r0 = r3[20];
              r2 = Reflect.apply(r1, r2, [r0]);
              r1 = r2.filter;
              r0 = make24962(r6);
              r8 = Reflect.apply(r1, r2, [r0]);
              r0 = r8.length;
              r7 = 0;
              if (r0 === r7) { block = 759; continue; }
              r1 = r8[0];
              r0 = r1.trim;
              r5 = Reflect.apply(r0, r1, []);
              r1 = new RegExp("^(flowchart|graph)\\b\\s*(.*)$", "i");
              r0 = r1.exec;
              r0 = Reflect.apply(r0, r1, [r5]);
              if (r0) { block = 197; continue; }
              r2 = new RegExp("^[A-Za-z][A-Za-z0-9_-]*", "");
              r1 = r2.exec;
              r5 = Reflect.apply(r1, r2, [r5]);
              r1 = null;
              r9 = r5 == r1;
              r2 = void 0;
              if (r9) { block = 171; continue; }
              r2 = r5[0];
            case 171:
              handler = -1;
              if (!(r2 == r1)) { block = 181; continue; }
              r2 = "mermaid";
            case 181:
              handler = -1;
              r1 = {ok: false, reason: "unsupported", type: null};
              r1.type = r2;
              return r1;
            case 197:
              handler = -1;
              r1 = r0[2];
              r0 = r1.trim;
              r10 = Reflect.apply(r0, r1, []);
              r12 = "";
              r5 = "TD";
              r0 = r12;
              if (!r10) { block = 387; continue; }
              r2 = new RegExp("^([A-Za-z]+)", "");
              r1 = r2.exec;
              r2 = Reflect.apply(r1, r2, [r10]);
              r1 = null;
              r9 = r2 == r1;
              r1 = void 0;
              if (r9) { block = 278; continue; }
              r13 = r2[1];
              r9 = r13.toUpperCase;
              r1 = Reflect.apply(r9, r13, []);
            case 278:
              handler = -1;
              if (r1) { block = 293; continue; }
              r9 = {ok: false, reason: "invalid"};
              return r9;
            case 293:
              handler = -1;
              r13 = r3[18];
              r9 = r13.has;
              r9 = Reflect.apply(r9, r13, [r1]);
              if (r9) { block = 322; continue; }
              r9 = {ok: false, reason: "invalid"};
              return r9;
            case 322:
              handler = -1;
              r9 = r10.slice;
              r2 = r2[1];
              r2 = r2.length;
              r9 = Reflect.apply(r9, r10, [r2]);
              r2 = r9.trim;
              r10 = Reflect.apply(r2, r9, []);
              r9 = r10.replace;
              r2 = new RegExp("^;", "");
              r9 = Reflect.apply(r9, r10, [r2, r12]);
              r2 = r9.trim;
              r0 = Reflect.apply(r2, r9, []);
              r5 = r1;
            case 387:
              handler = -1;
              r2 = [];
              r2[0] = r0;
              r0 = r8.slice;
              r1 = 1;
              r17 = Reflect.apply(r0, r8, [r1]);
              r18 = r2;
              r16 = r1;
              r0 = H.append(r18, r17, r16);
              r1 = r2.filter;
              r0 = make24963(r6);
              r2 = Reflect.apply(r1, r2, [r0]);
              r1 = r3[21];
              r0 = r2.join;
              r0 = Reflect.apply(r0, r2, [r4]);
              r0 = Reflect.apply(r1, r6, [r0]);
              r2 = [];
              r8 = globalThis;
              r1 = H.globalValue("Map");
              r4 = void 0;
              r19 = r4;
              r1 = Reflect.construct(r1, []);
              r10 = H.isObject(r1) ? r1 : r4;
              r1 = [];
              r9 = r0;
              r4 = H.begin(r9);
              r0 = "%%";
            case 495:
              handler = -1;
              r12 = r9;
              step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
              r12 = r4;
              if (r12 === r6) { block = 580; continue; }
              handler = 573;
              r11 = r13;
              r12 = r13.startsWith;
              r12 = Reflect.apply(r12, r13, [r0]);
              if (r12) { block = 571; continue; }
              r14 = r3[27];
              r13 = r14.test;
              r12 = r11;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (r12) { block = 569; continue; }
              r13 = r3[28];
              r18 = r11;
              r19 = void 0;
              r17 = r2;
              r16 = r10;
              r15 = r1;
              r12 = Reflect.apply(r13, r19, [r18, r17, r16, r15]);
              block = 495; continue;
            case 569:
              handler = 573;
              block = 495; continue;
            case 571:
              handler = 573;
              block = 495; continue;
            case 573:
              handler = -1;
              r0 = caught;
              H.close(r4, true);
              throw r0;
            case 580:
              handler = -1;
              r0 = H.scope(null);
              r9 = r2.slice;
              r4 = r3[7];
              r4 = Reflect.apply(r9, r2, [r7, r4]);
              r9 = H.globalValue("Set");
              r8 = r4.map;
              r6 = make24964(r6);
              r18 = Reflect.apply(r8, r4, [r6]);
              r8 = void 0;
              r19 = r8;
              r6 = Reflect.construct(r9, [r18]);
              r6 = H.isObject(r6) ? r6 : r8;
              r0[0] = r6;
              r6 = r1.filter;
              r0 = make24965(r0);
              r0 = Reflect.apply(r6, r1, [r0]);
              r6 = r0.slice;
              r3 = r3[8];
              r3 = Reflect.apply(r6, r0, [r7, r3]);
              r6 = r2.length;
              r2 = r4.length;
              r2 = r6 - r2;
              r6 = r1.length;
              r1 = r0.length;
              r1 = r6 - r1;
              r1 = r2 + r1;
              r2 = r0.length;
              r0 = r3.length;
              r0 = r2 - r0;
              r2 = r1 + r0;
              r0 = {ok: true, diagram: null};
              r1 = {direction: null, nodes: null, edges: null, dropped: null};
              r1.direction = r5;
              r1.nodes = r4;
              r1.edges = r3;
              r1.dropped = r2;
              r0.diagram = r1;
              return r0;
            case 759:
              handler = -1;
              r0 = {ok: false, reason: "empty"};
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

  // F14212 · removeBackEdges
  function make14212(env) {
    return H.capture(function removeBackEdges(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = H.scope(env);
            r9 = arg1;
            r6 = arg2;
            r10[0] = r6;
            r6 = globalThis;
            r7 = H.globalValue("Array");
            r8 = void 0;
            r12 = r8;
            r11 = r9;
            r7 = Reflect.construct(r7, [r11]);
            r8 = H.isObject(r7) ? r7 : r8;
            r7 = r8.fill;
            r3 = 0;
            r8 = Reflect.apply(r7, r8, [r3]);
            r10[1] = r8;
            r6 = H.globalValue("Set");
            r7 = void 0;
            r12 = r7;
            r6 = Reflect.construct(r6, []);
            r6 = H.isObject(r6) ? r6 : r7;
            r10[2] = r6;
            r7 = make24966(r10);
            r10[3] = r7;
            r4 = r3 < r9;
            r2 = 1;
            r5 = void 0;
            r0 = 0;
            if (!r4) { block = 127; continue; }
          case 103:
            r10 = r8[r0];
            r1 = r0;
            if (!(r10 === r3)) { block = 119; continue; }
            r4 = Reflect.apply(r7, r5, [r1]);
          case 119:
            r0 = r1 + r2;
            if (r0 < r9) { block = 103; continue; }
          case 127:
            return r6;
        }
      }
    }, env);
  }

  // F14213 · assignMermaidLayers
  function make14213(env) {
    return H.capture(function assignMermaidLayers(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = arg1;
              r1 = void 0;
              r9 = void 0;
              r13 = void 0;
              r8 = r11.length;
              r7 = 0;
              if (r8 === r7) { block = 700; continue; }
              r2 = env;
              r0 = H.scope(null);
              r10 = arg2;
              r3 = globalThis;
              r6 = H.globalValue("Map");
              r5 = r11.map;
              r4 = make24967(r1);
              r21 = Reflect.apply(r5, r11, [r4]);
              r5 = void 0;
              r22 = r5;
              r4 = Reflect.construct(r6, [r21]);
              r4 = H.isObject(r4) ? r4 : r5;
              r0[0] = r4;
              r11 = H.globalValue("Array");
              r6 = r11.from;
              r5 = {length: null};
              r5.length = r8;
              r4 = make24968(r1);
              r12 = Reflect.apply(r6, r11, [r5, r4]);
              r0[1] = r12;
              r5 = [];
              r0[2] = r5;
              r6 = r10.forEach;
              r4 = make24969(r0);
              r4 = Reflect.apply(r6, r10, [r4]);
              r2 = r2[30];
              r11 = Reflect.apply(r2, r1, [r8, r12]);
              r2 = H.globalValue("Array");
              r4 = void 0;
              r22 = r4;
              r21 = r8;
              r2 = Reflect.construct(r2, [r21]);
              r4 = H.isObject(r2) ? r2 : r4;
              r2 = r4.fill;
              r6 = Reflect.apply(r2, r4, [r7]);
              r2 = r5;
              r4 = H.begin(r2);
              r5 = 1;
            case 189:
              handler = -1;
              r10 = r2;
              step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
              r14 = r4;
              if (r14 === r1) { block = 254; continue; }
              handler = 247;
              r9 = r10;
              r14 = r11.has;
              r10 = r10.index;
              r10 = Reflect.apply(r14, r11, [r10]);
              if (r10) { block = 245; continue; }
              r10 = r9;
              r14 = r10.to;
              r10 = r6[r14];
              r10 = r10 + r5;
              r6[r14] = r10;
            case 245:
              handler = 247;
              block = 189; continue;
            case 247:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 254:
              handler = -1;
              r2 = H.globalValue("Array");
              r4 = void 0;
              r22 = r4;
              r21 = r8;
              r2 = Reflect.construct(r2, [r21]);
              r4 = H.isObject(r2) ? r2 : r4;
              r2 = r4.fill;
              r2 = Reflect.apply(r2, r4, [r7]);
              r10 = [];
              r9 = r7 < r8;
              r4 = 0;
              if (!r9) { block = 330; continue; }
            case 301:
              handler = -1;
              r14 = r6[r4];
              r9 = r4;
              if (!(r14 === r7)) { block = 322; continue; }
              r14 = r10.push;
              r14 = Reflect.apply(r14, r10, [r9]);
            case 322:
              handler = -1;
              r4 = r9 + r5;
              if (r4 < r8) { block = 301; continue; }
            case 330:
              handler = -1;
              r4 = r10.length;
              r4 = r7 < r4;
              r9 = 0;
              if (!r4) { block = 535; continue; }
            case 347:
              handler = -1;
              r16 = r10[r9];
              r4 = r12[r16];
              r14 = r4;
              r15 = H.begin(r14);
              r4 = r9;
            case 364:
              handler = -1;
              r17 = r14;
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r18 = r15;
              if (r18 === r1) { block = 519; continue; }
              handler = 512;
              r13 = r17;
              r18 = r11.has;
              r17 = r17.index;
              r17 = Reflect.apply(r18, r11, [r17]);
              if (r17) { block = 507; continue; }
              r17 = r13;
              r17 = r17.to;
              r18 = r2[r17];
              r17 = r2[r16];
              r17 = r17 + r5;
              if (!(r18 < r17)) { block = 448; continue; }
              r17 = r13;
              r18 = r17.to;
              r17 = r2[r16];
              r17 = r17 + r5;
              r2[r18] = r17;
            case 448:
              handler = 512;
              r17 = r13;
              r19 = r17.to;
              r18 = r6[r19];
              r18 = r18 - r5;
              r6[r19] = r18;
              r17 = r17.to;
              r17 = r6[r17];
              if (!(r17 === r7)) { block = 502; continue; }
              r18 = r10.push;
              r17 = r13;
              r17 = r17.to;
              r17 = Reflect.apply(r18, r10, [r17]);
            case 502:
              handler = 512;
              block = 364; continue;
            case 507:
              handler = 512;
              block = 364; continue;
            case 512:
              handler = -1;
              r14 = caught;
              H.close(r15, true);
              throw r14;
            case 519:
              handler = -1;
              r9 = r4 + r5;
              r4 = r10.length;
              if (r9 < r4) { block = 347; continue; }
            case 535:
              handler = -1;
              r9 = r7 < r8;
              r4 = 0;
              if (!r9) { block = 588; continue; }
            case 544:
              handler = -1;
              r10 = r6[r4];
              r9 = r4;
              if (!(r10 > r7)) { block = 580; continue; }
              r12 = H.globalValue("Math");
              r11 = r12.max;
              r10 = r2[r9];
              r10 = Reflect.apply(r11, r12, [r10, r7]);
              r2[r9] = r10;
            case 580:
              handler = -1;
              r4 = r9 + r5;
              if (r4 < r8) { block = 544; continue; }
            case 588:
              handler = -1;
              r6 = H.globalValue("Array");
              r5 = r6.from;
              r4 = H.globalValue("Set");
              r7 = void 0;
              r22 = r7;
              r21 = r2;
              r4 = Reflect.construct(r4, [r21]);
              r4 = H.isObject(r4) ? r4 : r7;
              r6 = Reflect.apply(r5, r6, [r4]);
              r5 = r6.sort;
              r4 = make24970(r1);
              r5 = Reflect.apply(r5, r6, [r4]);
              r4 = H.globalValue("Map");
              r3 = r5.map;
              r1 = make24971(r1);
              r21 = Reflect.apply(r3, r5, [r1]);
              r3 = void 0;
              r22 = r3;
              r1 = Reflect.construct(r4, [r21]);
              r1 = H.isObject(r1) ? r1 : r3;
              r0[3] = r1;
              r1 = r2.map;
              r0 = make24972(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 700:
              handler = -1;
              r0 = [];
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

  // F14214 · layoutMermaid
  function make14214(env) {
    return H.capture(function layoutMermaid(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r9 = arguments[2];
      r5 = void 0;
      if (!(!(r9 === r5))) {
        r9 = "TD";
      }
      r12 = H.scope(env);
      r14 = arg1;
      r8 = arg2;
      r12[0] = r5;
      r12[1] = r5;
      r12[2] = r5;
      r12[3] = r5;
      r12[4] = r5;
      r12[5] = r5;
      r12[6] = r5;
      r12[7] = r5;
      r12[8] = r5;
      r7 = r14.length;
      r1 = 0;
      if (!(r7 === r1)) {
        r13 = env;
        r7 = r13[31];
        r16 = Reflect.apply(r7, r5, [r14, r8]);
        r12[0] = r16;
        r10 = globalThis;
        r15 = H.globalValue("Math");
        r11 = r15.max;
        r7 = [];
        r22 = r7;
        r21 = r16;
        r20 = 0;
        r0 = H.append(r22, r21, r20);
        r22 = r11;
        r21 = r7;
        r20 = r15;
        r7 = Reflect.apply(r22, r20, r21);
        r0 = 1;
        r7 = r7 + r0;
        r16 = H.globalValue("Array");
        r15 = r16.from;
        r11 = {length: null};
        r11.length = r7;
        r7 = make24973(r5);
        r15 = Reflect.apply(r15, r16, [r11, r7]);
        r12[1] = r15;
        r11 = r14.forEach;
        r7 = make24974(r12);
        r7 = Reflect.apply(r11, r14, [r7]);
        r7 = "TD";
        r3 = r9 === r7;
        if (!(r3)) {
          r7 = "TB";
          r3 = r9 === r7;
        }
        if (!(r3)) {
          r7 = "BT";
          r3 = r9 === r7;
        }
        r7 = "BT";
        r4 = r9 === r7;
        if (!(r4)) {
          r7 = "RL";
          r4 = r9 === r7;
        }
        r16 = r15;
        if (r4) {
          r11 = [];
          r22 = r11;
          r21 = r15;
          r20 = 0;
          r0 = H.append(r22, r21, r20);
          r7 = r11.reverse;
          r16 = Reflect.apply(r7, r11, []);
        }
        r11 = r16.map;
        if (!(r3)) {
          r7 = make24977(r5);
          r7 = Reflect.apply(r11, r16, [r7]);
          r12[5] = r7;
          r14 = r16.map;
          r7 = make24978(r13);
          r18 = Reflect.apply(r14, r16, [r7]);
          r12[6] = r18;
          r17 = H.globalValue("Math");
          r14 = r17.max;
          r7 = [];
          r22 = r7;
          r21 = r18;
          r20 = 0;
          r0 = H.append(r22, r21, r20);
          H.own(r7, r0, r1, true);
          r22 = r14;
          r21 = r7;
          r20 = r17;
          r14 = Reflect.apply(r22, r20, r21);
          r12[7] = r14;
          r5 = r13[9];
          r12[8] = r5;
          r17 = r16.forEach;
          r7 = make24979(r12);
          r7 = Reflect.apply(r17, r16, [r7]);
          r7 = {direction: null, nodes: null, edges: null, width: null, height: null};
          r7.direction = r9;
          r17 = r15.flat;
          r17 = Reflect.apply(r17, r15, []);
          r7.nodes = r17;
          r7.edges = r8;
          r18 = H.globalValue("Math");
          r17 = r18.max;
          r19 = r12[8];
          r3 = r13[16];
          r0 = 24;
          r2 = r19 - r3;
          r2 = r2 + r5;
          r17 = Reflect.apply(r17, r18, [r0, r2]);
          r7.width = r17;
          r14 = r14 + r0;
          r7.height = r14;
          return r7;
        }
        r7 = make24975(r13);
        r17 = Reflect.apply(r11, r16, [r7]);
        r12[2] = r17;
        r14 = H.globalValue("Math");
        r11 = r14.max;
        r7 = [];
        r22 = r7;
        r21 = r17;
        r20 = 0;
        r0 = H.append(r22, r21, r20);
        H.own(r7, r0, r1, true);
        r22 = r11;
        r21 = r7;
        r20 = r14;
        r11 = Reflect.apply(r22, r20, r21);
        r12[3] = r11;
        r5 = r13[9];
        r12[4] = r5;
        r14 = r16.forEach;
        r7 = make24976(r12);
        r7 = Reflect.apply(r14, r16, [r7]);
        r7 = {direction: null, nodes: null, edges: null, width: null, height: null};
        r7.direction = r9;
        r14 = r15.flat;
        r14 = Reflect.apply(r14, r15, []);
        r7.nodes = r14;
        r7.edges = r8;
        r1 = 24;
        r11 = r11 + r1;
        r7.width = r11;
        r11 = H.globalValue("Math");
        r10 = r11.max;
        r12 = r12[4];
        r3 = r13[16];
        r0 = r12 - r3;
        r0 = r0 + r5;
        r10 = Reflect.apply(r10, r11, [r1, r0]);
        r7.height = r10;
        return r7;
      }
      r7 = {direction: null, nodes: null, edges: null, width: 24, height: 24};
      r7.direction = r9;
      r9 = [];
      r7.nodes = r9;
      r7.edges = r8;
      return r7;
    }, env);
  }

  // F14215 · categoryPalette
  function make14215(env) {
    return H.capture(function categoryPalette(arg1) {
      const get_accent = arg1.accent;
      const value = [];
      value[0] = get_accent;
      const get_success = arg1.success;
      value[1] = get_success;
      const get_warn = arg1.warn;
      value[2] = get_warn;
      const get_danger = arg1.danger;
      value[3] = get_danger;
      const get_textSecondary = arg1.textSecondary;
      value[4] = get_textSecondary;
      const get_brandDot = arg1.brandDot;
      value[5] = get_brandDot;
      const get_deepDiving = arg1.deepDiving;
      value[6] = get_deepDiving;
      const get_releaseTagText = arg1.releaseTagText;
      value[7] = get_releaseTagText;
      return value;
    }, env);
  }

  // F14216 · MermaidPieView
  function make14216(env) {
    return H.capture(function MermaidPieView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      r16 = env;
      r20 = H.scope(env);
      r9 = arg1;
      r12 = r9.source;
      r20[0] = r12;
      r6 = void 0;
      r20[1] = r6;
      r20[2] = r6;
      r20[3] = r6;
      r20[4] = r6;
      r20[5] = r6;
      r20[6] = r6;
      r20[7] = r6;
      r20[8] = r6;
      r20[9] = r6;
      r20[10] = r6;
      r10 = r16[0];
      r9 = r16[1];
      r11 = r9[8];
      r11 = Reflect.apply(r10, r6, [r11]);
      r11 = r11.useT;
      r15 = Reflect.apply(r11, r6, []);
      r11 = r9[9];
      r11 = Reflect.apply(r10, r6, [r11]);
      r11 = r11.useTheme;
      r11 = Reflect.apply(r11, r6, []);
      r27 = r11.colors;
      r20[1] = r27;
      r11 = r16[2];
      r14 = r11.useMemo;
      r13 = [];
      r13[0] = r12;
      r11 = make24981(r20);
      r21 = Reflect.apply(r14, r6, [r11, r13]);
      r20[2] = r21;
      r9 = r9[11];
      r9 = Reflect.apply(r10, r6, [r9]);
      r9 = r9.useSettledMeasured;
      r0 = 0;
      r9 = Reflect.apply(r9, r6, [r0]);
      r20[3] = r9;
      r13 = r9.value;
      if (!(r21)) {
        r9 = r16[6];
        r11 = r9.jsx;
        r10 = r16[42];
        r9 = {reason: null, source: null};
        r14 = "genui.mermaidEmpty";
        r14 = Reflect.apply(r15, r6, [r14]);
        r9.reason = r14;
        r9.source = r12;
        r9 = Reflect.apply(r11, r6, [r10, r9]);
        return r9;
      }
      r11 = r21.slices;
      r10 = r11.reduce;
      r9 = make24983(r6);
      r9 = Reflect.apply(r10, r11, [r9, r0]);
      r20[4] = r9;
      r9 = r27.accent;
      r29 = [];
      r29[0] = r9;
      r9 = r27.success;
      r29[1] = r9;
      r9 = r27.warn;
      r29[2] = r9;
      r9 = r27.danger;
      r29[3] = r9;
      r9 = r27.textSecondary;
      r29[4] = r9;
      r9 = r27.brandDot;
      r29[5] = r9;
      r9 = r27.deepDiving;
      r29[6] = r9;
      r9 = r27.releaseTagText;
      r29[7] = r9;
      r20[5] = r29;
      r7 = r13 > r0;
      if (r7) {
        r0 = 360;
        r7 = r13 < r0;
      }
      r30 = 200;
      if (r7) {
        r9 = globalThis;
        r11 = H.globalValue("Math");
        r10 = r11.max;
        r12 = H.globalValue("Math");
        r9 = r12.min;
        r0 = 150;
        r1 = r13 - r0;
        r3 = 170;
        r9 = Reflect.apply(r9, r12, [r3, r1]);
        r30 = Reflect.apply(r10, r11, [r0, r9]);
      }
      r12 = make24982(r20);
      r2 = 2;
      r5 = r30 / r2;
      r20[6] = r5;
      r1 = r30 / r2;
      r20[7] = r1;
      r0 = 0.44;
      r3 = r30 * r0;
      r20[8] = r3;
      r0 = 0.27;
      r0 = r30 * r0;
      r20[9] = r0;
      r25 = globalThis;
      r9 = H.globalValue("Math");
      r9 = r9.PI;
      r9 = -r9;
      r4 = r9 / r2;
      r20[10] = r4;
      r11 = r21.slices;
      r10 = r11.map;
      r9 = make24984(r20);
      r22 = Reflect.apply(r10, r11, [r9]);
      r19 = r16[6];
      r11 = r19.jsxs;
      r18 = r16[3];
      r10 = r18.View;
      r9 = {style: null, onLayout: null, children: null};
      r17 = r16[45];
      r13 = r17.wrap;
      r9.style = r13;
      r9.onLayout = r12;
      r12 = r21.title;
      r13 = null;
      if (r12) {
        r15 = r19.jsx;
        r12 = r16[5];
        r14 = r12.default;
        r12 = {style: null, children: null};
        r26 = r17.pieTitle;
        r24 = [];
        r24[0] = r26;
        r26 = {color: null};
        r27 = r27.text;
        r26.color = r27;
        r24[1] = r26;
        r12.style = r24;
        r21 = r21.title;
        r12.children = r21;
        r13 = Reflect.apply(r15, r6, [r14, r12]);
      }
      r12 = [];
      r12[0] = r13;
      r15 = r19.jsxs;
      r14 = r18.View;
      r13 = r17.pieRow;
      r21 = [];
      r21[0] = r13;
      r24 = null;
      if (r7) {
        r24 = r17.pieRowStacked;
      }
      r13 = {style: null, children: null};
      r21[1] = r24;
      r13.style = r21;
      r24 = r19.jsx;
      r26 = r16[4];
      r21 = r26.default;
      r16 = {width: null, height: null, viewBox: null, children: null};
      r16.width = r30;
      r16.height = r30;
      r25 = H.globalValue("HermesInternal");
      r28 = r25.concat;
      r27 = " ";
      r25 = "0 0 ";
      r25 = Reflect.apply(r28, r25, [r30, r27, r30]);
      r16.viewBox = r25;
      r25 = r22.length;
      r4 = 1;
      if (!(r25 === r4)) {
        r27 = r22.map;
        r25 = make24985(r20);
        r25 = Reflect.apply(r27, r22, [r25]);
      } else {
        r28 = r19.jsx;
        r27 = r26.Circle;
        r26 = {cx: null, cy: null, r: null, stroke: null, strokeWidth: null, fill: "none"};
        r26.cx = r5;
        r26.cy = r1;
        r1 = r3 + r0;
        r1 = r1 / r2;
        r26.r = r1;
        r29 = r29[0];
        r26.stroke = r29;
        r0 = r3 - r0;
        r26.strokeWidth = r0;
        r25 = Reflect.apply(r28, r6, [r27, r26]);
      }
      r16.children = r25;
      r21 = Reflect.apply(r24, r6, [r21, r16]);
      r16 = [];
      r16[0] = r21;
      r19 = r19.jsx;
      r18 = r18.View;
      r24 = r17.pieLegend;
      r21 = [];
      r21[0] = r24;
      r23 = null;
      if (r7) {
        r23 = r17.pieLegendStacked;
      }
      r17 = {style: null, children: null};
      r21[1] = r23;
      r17.style = r21;
      r21 = r22.map;
      r20 = make24986(r20);
      r20 = Reflect.apply(r21, r22, [r20]);
      r17.children = r20;
      r17 = Reflect.apply(r19, r6, [r18, r17]);
      r16[1] = r17;
      r13.children = r16;
      r13 = Reflect.apply(r15, r6, [r14, r13]);
      r12[1] = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r6, [r10, r9]);
      return r9;
    }, env);
  }

  // F14217 · MermaidSequenceView
  function make14217(env) {
    return H.capture(function MermaidSequenceView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r35 = H.scope(env);
              r2 = r1[0];
              r0 = r1[1];
              r3 = r0[12];
              r8 = void 0;
              r3 = Reflect.apply(r2, r8, [r3]);
              r4 = r3.c;
              r3 = 78;
              r3 = Reflect.apply(r4, r8, [r3]);
              r4 = arg1;
              r7 = r4.source;
              r4 = r0[8];
              r4 = Reflect.apply(r2, r8, [r4]);
              r4 = r4.useT;
              r6 = Reflect.apply(r4, r8, []);
              r4 = r0[9];
              r4 = Reflect.apply(r2, r8, [r4]);
              r4 = r4.useTheme;
              r4 = Reflect.apply(r4, r8, []);
              r39 = r4.colors;
              r35[0] = r39;
              r4 = r0[13];
              r4 = Reflect.apply(r2, r8, [r4]);
              r4 = r4.useMarkdownHorizontalScrollGesture;
              r26 = Reflect.apply(r4, r8, []);
              r4 = r3[0];
              if (!(r4 === r7)) { block = 124; continue; }
              r25 = r3[1];
              block = 160; continue;
            case 124:
              handler = -1;
              r4 = r0[10];
              r4 = Reflect.apply(r2, r8, [r4]);
              r4 = r4.parseMermaidSequence;
              r4 = Reflect.apply(r4, r8, [r7]);
              r5 = 0;
              r3[r5] = r7;
              r5 = 1;
              r3[r5] = r4;
              r25 = r4;
            case 160:
              handler = -1;
              r0 = r0[11];
              r0 = Reflect.apply(r2, r8, [r0]);
              r0 = r0.useSettledMeasured;
              r22 = 0;
              r5 = Reflect.apply(r0, r8, [r22]);
              r35[1] = r5;
              r2 = r5.value;
              r0 = r3[2];
              if (!(r0 === r5)) { block = 205; continue; }
              r28 = r3[3];
              block = 227; continue;
            case 205:
              handler = -1;
              r0 = make24987(r35);
              r4 = 2;
              r3[r4] = r5;
              r4 = 3;
              r3[r4] = r0;
              r28 = r0;
            case 227:
              handler = -1;
              if (r25) { block = 438; continue; }
              r0 = r3[4];
              if (!(r0 === r6)) { block = 247; continue; }
              r5 = r3[5];
              block = 273; continue;
            case 247:
              handler = -1;
              r0 = "genui.mermaidEmpty";
              r0 = Reflect.apply(r6, r8, [r0]);
              r4 = 4;
              r3[r4] = r6;
              r4 = 5;
              r3[r4] = r0;
              r5 = r0;
            case 273:
              handler = -1;
              r0 = r3[6];
              if (!(r0 === r7)) { block = 295; continue; }
              r0 = r3[7];
              if (!(r0 === r5)) { block = 295; continue; }
              r6 = r3[8];
              block = 352; continue;
            case 295:
              handler = -1;
              r0 = r1[6];
              r9 = r0.jsx;
              r4 = r1[42];
              r0 = {reason: null, source: null};
              r0.reason = r5;
              r0.source = r7;
              r0 = Reflect.apply(r9, r8, [r4, r0]);
              r4 = 6;
              r3[r4] = r7;
              r4 = 7;
              r3[r4] = r5;
              r4 = 8;
              r3[r4] = r0;
              r6 = r0;
            case 352:
              handler = -1;
              r0 = r3[9];
              if (!(r0 === r28)) { block = 374; continue; }
              r0 = r3[10];
              if (!(r0 === r6)) { block = 374; continue; }
              r0 = r3[11];
              block = 436; continue;
            case 374:
              handler = -1;
              r4 = r1[6];
              r7 = r4.jsx;
              r4 = r1[3];
              r5 = r4.View;
              r4 = {onLayout: null, children: null};
              r4.onLayout = r28;
              r4.children = r6;
              r4 = Reflect.apply(r7, r8, [r5, r4]);
              r5 = 9;
              r3[r5] = r28;
              r5 = 10;
              r3[r5] = r6;
              r5 = 11;
              r3[r5] = r4;
              r0 = r4;
            case 436:
              handler = -1;
              return r0;
            case 438:
              handler = -1;
              r23 = globalThis;
              r6 = H.globalValue("Math");
              r5 = r6.max;
              r0 = r25.participants;
              r4 = r0.length;
              r0 = 1;
              r0 = Reflect.apply(r5, r6, [r0, r4]);
              r4 = r2 > r22;
              r5 = 320;
              if (!r4) { block = 487; continue; }
              r5 = r2;
            case 487:
              handler = -1;
              r7 = H.globalValue("Math");
              r6 = r7.max;
              r4 = r1[35];
              r24 = 24;
              r2 = r5 - r24;
              r2 = r2 / r0;
              r38 = Reflect.apply(r6, r7, [r4, r2]);
              r35[2] = r38;
              r4 = H.globalValue("Math");
              r2 = r4.max;
              r0 = r0 * r38;
              r0 = r0 + r24;
              r29 = Reflect.apply(r2, r4, [r5, r0]);
              r35[3] = r29;
              r0 = r3[12];
              if (!(r0 === r38)) { block = 566; continue; }
              r36 = r3[13];
              block = 588; continue;
            case 566:
              handler = -1;
              r0 = make24988(r35);
              r2 = 12;
              r3[r2] = r38;
              r2 = 13;
              r3[r2] = r0;
              r36 = r0;
            case 588:
              handler = -1;
              r35[4] = r36;
              r37 = 46;
              r35[5] = r37;
              r0 = r3[14];
              if (!(r0 === r39)) { block = 775; continue; }
              r0 = r3[15];
              if (!(r0 === r38)) { block = 775; continue; }
              r2 = r3[16];
              r0 = r35[5];
              if (!(r2 === r0)) { block = 775; continue; }
              r0 = r3[17];
              if (!(r0 === r29)) { block = 775; continue; }
              r0 = r3[18];
              if (!(r0 === r28)) { block = 775; continue; }
              r2 = r3[19];
              r0 = r25.items;
              if (!(r2 === r0)) { block = 775; continue; }
              r2 = r3[20];
              r0 = r25.participants;
              if (!(r2 === r0)) { block = 775; continue; }
              r0 = r3[21];
              if (!(r0 === r26)) { block = 775; continue; }
              r0 = r3[22];
              if (!(r0 === r36)) { block = 775; continue; }
              r21 = r3[23];
              r14 = r3[24];
              r11 = r3[25];
              r7 = r3[26];
              r20 = r3[27];
              r13 = r3[28];
              r12 = r3[29];
              r10 = r3[30];
              r6 = r3[31];
              r5 = r3[32];
              r19 = r3[33];
              r18 = r3[34];
              r17 = r3[35];
              r16 = r3[36];
              r15 = r3[37];
              r9 = r3[38];
              r0 = r3[39];
              r35[5] = r0;
              block = 1520; continue;
            case 775:
              handler = -1;
              r40 = [];
              r35[6] = r40;
              r0 = [];
              r35[7] = r0;
              r34 = [];
              r35[8] = r34;
              r4 = make24989(r35);
              r27 = r25.items;
              r0 = r27;
              r2 = H.begin(r0);
            case 815:
              handler = -1;
              r27 = r0;
              step = H.next(r2); if (step) { r27 = step.value; } else { r2 = r27 = void 0; };
              r30 = r2;
              if (r30 === r8) { block = 852; continue; }
              handler = 845;
              r35[9] = r27;
              r27 = Reflect.apply(r4, r8, []);
              if (r27 === r22) { block = 843; continue; }
              block = 815; continue;
            case 843:
              handler = 845;
              block = 815; continue;
            case 845:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 852:
              handler = -1;
              r2 = r35[5];
              r0 = r1[38];
              r30 = r2 + r0;
              r35[10] = r30;
              r0 = r3[40];
              if (!(r0 === r39)) { block = 882; continue; }
              r41 = r3[41];
              block = 908; continue;
            case 882:
              handler = -1;
              r0 = r1[33];
              r0 = Reflect.apply(r0, r8, [r39]);
              r2 = 40;
              r3[r2] = r39;
              r2 = 41;
              r3[r2] = r0;
              r41 = r0;
            case 908:
              handler = -1;
              r35[11] = r41;
              r0 = r1[3];
              r22 = r0.View;
              r2 = r1[45];
              r27 = r2.wrap;
              r4 = r1[0];
              r2 = r1[1];
              r2 = r2[14];
              r2 = Reflect.apply(r4, r8, [r2]);
              r4 = r2.GestureDetector;
              r2 = r0.ScrollView;
              r0 = r1[4];
              r0 = r0.default;
              r23 = H.globalValue("HermesInternal");
              r32 = r23.concat;
              r31 = " ";
              r23 = "0 0 ";
              r31 = Reflect.apply(r32, r23, [r29, r31, r30]);
              r23 = r3[42];
              if (!(r23 === r39)) { block = 1060; continue; }
              r23 = r3[43];
              if (!(r23 === r38)) { block = 1060; continue; }
              r23 = r3[44];
              if (!(r23 === r30)) { block = 1060; continue; }
              r23 = r3[45];
              if (!(r23 === r41)) { block = 1060; continue; }
              r32 = r3[46];
              r23 = r25.participants;
              if (!(r32 === r23)) { block = 1060; continue; }
              r23 = r3[47];
              if (!(r23 === r36)) { block = 1060; continue; }
              r32 = r3[48];
              block = 1227; continue;
            case 1060:
              handler = -1;
              r23 = r3[49];
              if (!(r23 === r39)) { block = 1106; continue; }
              r23 = r3[50];
              if (!(r23 === r38)) { block = 1106; continue; }
              r23 = r3[51];
              if (!(r23 === r30)) { block = 1106; continue; }
              r23 = r3[52];
              if (!(r23 === r41)) { block = 1106; continue; }
              r23 = r3[53];
              if (!(r23 === r36)) { block = 1106; continue; }
              r42 = r3[54];
              block = 1156; continue;
            case 1106:
              handler = -1;
              r23 = make24990(r35);
              r33 = 49;
              r3[r33] = r39;
              r33 = 50;
              r3[r33] = r38;
              r33 = 51;
              r3[r33] = r30;
              r33 = 52;
              r3[r33] = r41;
              r33 = 53;
              r3[r33] = r36;
              r33 = 54;
              r3[r33] = r23;
              r42 = r23;
            case 1156:
              handler = -1;
              r33 = r25.participants;
              r23 = r33.map;
              r23 = Reflect.apply(r23, r33, [r42]);
              r33 = 42;
              r3[r33] = r39;
              r33 = 43;
              r3[r33] = r38;
              r33 = 44;
              r3[r33] = r30;
              r33 = 45;
              r3[r33] = r41;
              r33 = r25.participants;
              r3[r37] = r33;
              r33 = 47;
              r3[r33] = r36;
              r33 = 48;
              r3[r33] = r23;
              r32 = r23;
            case 1227:
              handler = -1;
              r33 = r34.map;
              r23 = make24991(r35);
              r33 = Reflect.apply(r33, r34, [r23]);
              r34 = r40.map;
              r23 = make24992(r35);
              r34 = Reflect.apply(r34, r40, [r23]);
              r37 = r40.map;
              r23 = make24993(r35);
              r23 = Reflect.apply(r37, r40, [r23]);
              r37 = 14;
              r3[r37] = r39;
              r37 = 15;
              r3[r37] = r38;
              r38 = r35[5];
              r37 = 16;
              r3[r37] = r38;
              r37 = 17;
              r3[r37] = r29;
              r37 = 18;
              r3[r37] = r28;
              r38 = r25.items;
              r37 = 19;
              r3[r37] = r38;
              r37 = r25.participants;
              r25 = 20;
              r3[r25] = r37;
              r25 = 21;
              r3[r25] = r26;
              r25 = 22;
              r3[r25] = r36;
              r25 = 23;
              r3[r25] = r0;
              r3[r24] = r2;
              r24 = 25;
              r3[r24] = r4;
              r24 = 26;
              r3[r24] = r22;
              r24 = 27;
              r3[r24] = r23;
              r25 = 28;
              r24 = true;
              r3[r25] = r24;
              r36 = 29;
              r25 = false;
              r3[r36] = r25;
              r36 = 30;
              r3[r36] = r26;
              r36 = 31;
              r3[r36] = r27;
              r36 = 32;
              r3[r36] = r28;
              r36 = 33;
              r3[r36] = r29;
              r36 = 34;
              r3[r36] = r30;
              r36 = 35;
              r3[r36] = r31;
              r36 = 36;
              r3[r36] = r32;
              r36 = 37;
              r3[r36] = r33;
              r36 = 38;
              r3[r36] = r34;
              r36 = r35[5];
              r35 = 39;
              r3[r35] = r36;
              r16 = r32;
              r9 = r34;
              r15 = r33;
              r17 = r31;
              r18 = r30;
              r19 = r29;
              r5 = r28;
              r6 = r27;
              r10 = r26;
              r12 = false;
              r13 = true;
              r20 = r23;
              r7 = r22;
              r11 = r4;
              r14 = r2;
              r21 = r0;
            case 1520:
              handler = -1;
              r0 = r3[55];
              if (!(r0 === r21)) { block = 1593; continue; }
              r0 = r3[56];
              if (!(r0 === r20)) { block = 1593; continue; }
              r0 = r3[57];
              if (!(r0 === r19)) { block = 1593; continue; }
              r0 = r3[58];
              if (!(r0 === r18)) { block = 1593; continue; }
              r0 = r3[59];
              if (!(r0 === r17)) { block = 1593; continue; }
              r0 = r3[60];
              if (!(r0 === r16)) { block = 1593; continue; }
              r0 = r3[61];
              if (!(r0 === r15)) { block = 1593; continue; }
              r0 = r3[62];
              if (!(r0 === r9)) { block = 1593; continue; }
              r4 = r3[63];
              block = 1720; continue;
            case 1593:
              handler = -1;
              r0 = r1[6];
              r2 = r0.jsxs;
              r0 = {width: null, height: null, viewBox: null, children: null};
              r0.width = r19;
              r0.height = r18;
              r0.viewBox = r17;
              r22 = [];
              r22[0] = r16;
              r22[1] = r15;
              r22[2] = r9;
              r22[3] = r20;
              r0.children = r22;
              r0 = Reflect.apply(r2, r8, [r21, r0]);
              r2 = 55;
              r3[r2] = r21;
              r2 = 56;
              r3[r2] = r20;
              r2 = 57;
              r3[r2] = r19;
              r2 = 58;
              r3[r2] = r18;
              r2 = 59;
              r3[r2] = r17;
              r2 = 60;
              r3[r2] = r16;
              r2 = 61;
              r3[r2] = r15;
              r2 = 62;
              r3[r2] = r9;
              r2 = 63;
              r3[r2] = r0;
              r4 = r0;
            case 1720:
              handler = -1;
              r0 = r3[64];
              if (!(r0 === r14)) { block = 1758; continue; }
              r0 = r3[65];
              if (!(r0 === r13)) { block = 1758; continue; }
              r0 = r3[66];
              if (!(r0 === r12)) { block = 1758; continue; }
              r0 = r3[67];
              if (!(r0 === r4)) { block = 1758; continue; }
              r9 = r3[68];
              block = 1833; continue;
            case 1758:
              handler = -1;
              r0 = r1[6];
              r2 = r0.jsx;
              r0 = {horizontal: null, showsHorizontalScrollIndicator: null, children: null};
              r0.horizontal = r13;
              r0.showsHorizontalScrollIndicator = r12;
              r0.children = r4;
              r0 = Reflect.apply(r2, r8, [r14, r0]);
              r2 = 64;
              r3[r2] = r14;
              r2 = 65;
              r3[r2] = r13;
              r2 = 66;
              r3[r2] = r12;
              r2 = 67;
              r3[r2] = r4;
              r2 = 68;
              r3[r2] = r0;
              r9 = r0;
            case 1833:
              handler = -1;
              r0 = r3[69];
              if (!(r0 === r11)) { block = 1863; continue; }
              r0 = r3[70];
              if (!(r0 === r10)) { block = 1863; continue; }
              r0 = r3[71];
              if (!(r0 === r9)) { block = 1863; continue; }
              r4 = r3[72];
              block = 1923; continue;
            case 1863:
              handler = -1;
              r0 = r1[6];
              r2 = r0.jsx;
              r0 = {gesture: null, children: null};
              r0.gesture = r10;
              r0.children = r9;
              r0 = Reflect.apply(r2, r8, [r11, r0]);
              r2 = 69;
              r3[r2] = r11;
              r2 = 70;
              r3[r2] = r10;
              r2 = 71;
              r3[r2] = r9;
              r2 = 72;
              r3[r2] = r0;
              r4 = r0;
            case 1923:
              handler = -1;
              r0 = r3[73];
              if (!(r0 === r7)) { block = 1961; continue; }
              r0 = r3[74];
              if (!(r0 === r6)) { block = 1961; continue; }
              r0 = r3[75];
              if (!(r0 === r5)) { block = 1961; continue; }
              r0 = r3[76];
              if (!(r0 === r4)) { block = 1961; continue; }
              r0 = r3[77];
              block = 2036; continue;
            case 1961:
              handler = -1;
              r1 = r1[6];
              r2 = r1.jsx;
              r1 = {style: null, onLayout: null, children: null};
              r1.style = r6;
              r1.onLayout = r5;
              r1.children = r4;
              r1 = Reflect.apply(r2, r8, [r7, r1]);
              r2 = 73;
              r3[r2] = r7;
              r2 = 74;
              r3[r2] = r6;
              r2 = 75;
              r3[r2] = r5;
              r2 = 76;
              r3[r2] = r4;
              r2 = 77;
              r3[r2] = r1;
              r0 = r1;
            case 2036:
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

  // F14218 · GenuiMermaidInner
  function make14218(env) {
    return H.capture(function GenuiMermaidInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = H.scope(env);
            r29 = r7[0];
            r28 = r7[1];
            r8 = r28[12];
            r3 = void 0;
            r8 = Reflect.apply(r29, r3, [r8]);
            r8 = r8.c;
            r1 = 74;
            r8 = Reflect.apply(r8, r3, [r1]);
            r9 = arg1;
            r13 = r9.node;
            r9 = r28[8];
            r9 = Reflect.apply(r29, r3, [r9]);
            r9 = r9.useT;
            r10 = Reflect.apply(r9, r3, []);
            r9 = r28[9];
            r9 = Reflect.apply(r29, r3, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r3, []);
            r11 = r9.colors;
            r6[0] = r11;
            r9 = r28[13];
            r9 = Reflect.apply(r29, r3, [r9]);
            r9 = r9.useMarkdownHorizontalScrollGesture;
            r31 = Reflect.apply(r9, r3, []);
            r12 = r8[0];
            r9 = r13.props;
            r9 = r9.code;
            if (!(r12 === r9)) { block = 134; continue; }
            r9 = r8[1];
            block = 199; continue;
          case 134:
            r12 = r28[15];
            r12 = Reflect.apply(r29, r3, [r12]);
            r14 = r12.asString;
            r12 = r13.props;
            r12 = r12.code;
            r12 = Reflect.apply(r14, r3, [r12]);
            r4 = null;
            if (!(r12 == r4)) { block = 173; continue; }
            r12 = "";
          case 173:
            r13 = r13.props;
            r13 = r13.code;
            r1 = 0;
            r8[r1] = r13;
            r1 = 1;
            r8[r1] = r12;
            r9 = r12;
          case 199:
            r12 = r28[11];
            r12 = Reflect.apply(r29, r3, [r12]);
            r12 = r12.useSettledMeasured;
            r1 = 0;
            r13 = Reflect.apply(r12, r3, [r1]);
            r6[1] = r13;
            r38 = r13.value;
            r12 = r8[2];
            if (!(r12 === r13)) { block = 244; continue; }
            r33 = r8[3];
            block = 266; continue;
          case 244:
            r12 = make24994(r6);
            r0 = 2;
            r8[r0] = r13;
            r0 = 3;
            r8[r0] = r12;
            r33 = r12;
          case 266:
            r12 = r28[10];
            r12 = Reflect.apply(r29, r3, [r12]);
            r12 = r12.mermaidKind;
            r14 = Reflect.apply(r12, r3, [r9]);
            r12 = r8[4];
            if (!(r12 === r9)) { block = 300; continue; }
            r12 = r8[5];
            block = 326; continue;
          case 300:
            r13 = r7[29];
            r13 = Reflect.apply(r13, r3, [r9]);
            r0 = 4;
            r8[r0] = r9;
            r0 = 5;
            r8[r0] = r13;
            r12 = r13;
          case 326:
            r15 = r8[6];
            r13 = r12.diagram;
            if (!(r15 === r13)) { block = 359; continue; }
            r15 = r8[7];
            r13 = r12.ok;
            if (!(r15 === r13)) { block = 359; continue; }
            r20 = r8[8];
            block = 451; continue;
          case 359:
            r15 = r12.ok;
            r13 = null;
            if (!r15) { block = 416; continue; }
            r18 = r7[32];
            r15 = r12.diagram;
            r17 = r15.nodes;
            r15 = r12.diagram;
            r16 = r15.edges;
            r15 = r12.diagram;
            r15 = r15.direction;
            r13 = Reflect.apply(r18, r3, [r17, r16, r15]);
          case 416:
            r15 = r12.diagram;
            r0 = 6;
            r8[r0] = r15;
            r15 = r12.ok;
            r0 = 7;
            r8[r0] = r15;
            r0 = 8;
            r8[r0] = r13;
            r20 = r13;
          case 451:
            r6[2] = r20;
            r13 = "pie";
            if (r14 === r13) { block = 2329; continue; }
            r13 = "sequence";
            if (r14 === r13) { block = 2267; continue; }
            r13 = r12.ok;
            if (!r13) { block = 2001; continue; }
            if (!r20) { block = 2001; continue; }
            r13 = r20.nodes;
            r13 = r13.length;
            if (r13 === r1) { block = 2001; continue; }
            r13 = r8[21];
            if (!(r13 === r11)) { block = 680; continue; }
            r14 = r8[22];
            r13 = r20.direction;
            if (!(r14 === r13)) { block = 680; continue; }
            r14 = r8[23];
            r13 = r20.edges;
            if (!(r14 === r13)) { block = 680; continue; }
            r14 = r8[24];
            r13 = r20.height;
            if (!(r14 === r13)) { block = 680; continue; }
            r14 = r8[25];
            r13 = r20.nodes;
            if (!(r14 === r13)) { block = 680; continue; }
            r14 = r8[26];
            r13 = r20.width;
            if (!(r14 === r13)) { block = 680; continue; }
            r13 = r8[27];
            if (!(r13 === r33)) { block = 680; continue; }
            r13 = r8[28];
            if (!(r13 === r31)) { block = 680; continue; }
            r13 = r8[29];
            if (!(r13 === r38)) { block = 680; continue; }
            r27 = r8[30];
            r22 = r8[31];
            r19 = r8[32];
            r17 = r8[33];
            r21 = r8[34];
            r18 = r8[35];
            r16 = r8[36];
            r15 = r8[37];
            r25 = r8[38];
            r24 = r8[39];
            r23 = r8[40];
            r13 = r8[41];
            r14 = r8[42];
            block = 1171; continue;
          case 680:
            r36 = globalThis;
            r32 = H.globalValue("Map");
            r34 = r20.nodes;
            r30 = r34.map;
            r26 = r7[41];
            r44 = Reflect.apply(r30, r34, [r26]);
            r30 = void 0;
            r45 = r30;
            r26 = Reflect.construct(r32, [r44]);
            r26 = H.isObject(r26) ? r26 : r30;
            r6[3] = r26;
            r4 = r38 > r1;
            r0 = 1;
            r30 = r0;
            if (!r4) { block = 793; continue; }
            r34 = H.globalValue("Math");
            r32 = r34.max;
            r37 = H.globalValue("Math");
            r35 = r37.min;
            r26 = r20.width;
            r26 = r38 / r26;
            r26 = Reflect.apply(r35, r37, [r0, r26]);
            r0 = 0.75;
            r30 = Reflect.apply(r32, r34, [r0, r26]);
          case 793:
            r26 = r20.width;
            r34 = r26 * r30;
            r26 = r20.height;
            r35 = r26 * r30;
            r26 = r20.width;
            r0 = 6;
            r2 = r26 - r0;
            r6[4] = r2;
            r26 = r20.height;
            r0 = r26 - r0;
            r6[5] = r0;
            r26 = r7[3];
            r30 = r26.View;
            r32 = r7[45];
            r32 = r32.wrap;
            r28 = r28[14];
            r28 = Reflect.apply(r29, r3, [r28]);
            r29 = r28.GestureDetector;
            r28 = r26.ScrollView;
            r26 = r7[4];
            r26 = r26.default;
            r41 = r20.width;
            r40 = r20.height;
            r36 = H.globalValue("HermesInternal");
            r39 = r36.concat;
            r37 = " ";
            r36 = "0 0 ";
            r36 = Reflect.apply(r39, r36, [r41, r37, r40]);
            r40 = r20.edges;
            r39 = r40.map;
            r37 = make24995(r6);
            r37 = Reflect.apply(r39, r40, [r37]);
            r0 = 21;
            r8[r0] = r11;
            r39 = r20.direction;
            r0 = 22;
            r8[r0] = r39;
            r39 = r20.edges;
            r0 = 23;
            r8[r0] = r39;
            r39 = r20.height;
            r0 = 24;
            r8[r0] = r39;
            r39 = r20.nodes;
            r0 = 25;
            r8[r0] = r39;
            r39 = r20.width;
            r0 = 26;
            r8[r0] = r39;
            r0 = 27;
            r8[r0] = r33;
            r0 = 28;
            r8[r0] = r31;
            r0 = 29;
            r8[r0] = r38;
            r0 = 30;
            r8[r0] = r26;
            r0 = 31;
            r8[r0] = r28;
            r0 = 32;
            r8[r0] = r29;
            r0 = 33;
            r8[r0] = r30;
            r0 = 34;
            r4 = false;
            r8[r0] = r4;
            r0 = 35;
            r8[r0] = r31;
            r0 = 36;
            r8[r0] = r32;
            r0 = 37;
            r8[r0] = r33;
            r0 = 38;
            r8[r0] = r34;
            r0 = 39;
            r8[r0] = r35;
            r0 = 40;
            r8[r0] = r36;
            r0 = 41;
            r8[r0] = r37;
            r0 = 42;
            r5 = true;
            r8[r0] = r5;
            r14 = true;
            r13 = r37;
            r23 = r36;
            r24 = r35;
            r25 = r34;
            r15 = r33;
            r16 = r32;
            r18 = r31;
            r21 = false;
            r17 = r30;
            r19 = r29;
            r22 = r28;
            r27 = r26;
          case 1171:
            r26 = r8[43];
            if (!(r26 === r11)) { block = 1199; continue; }
            r28 = r8[44];
            r26 = r20.nodes;
            if (!(r28 === r26)) { block = 1199; continue; }
            r26 = r8[45];
            block = 1281; continue;
          case 1199:
            r28 = r8[46];
            if (!(r28 === r11)) { block = 1213; continue; }
            r29 = r8[47];
            block = 1235; continue;
          case 1213:
            r6 = make24996(r6);
            r0 = 46;
            r8[r0] = r11;
            r0 = 47;
            r8[r0] = r6;
            r29 = r6;
          case 1235:
            r28 = r20.nodes;
            r6 = r28.map;
            r6 = Reflect.apply(r6, r28, [r29]);
            r0 = 43;
            r8[r0] = r11;
            r20 = r20.nodes;
            r0 = 44;
            r8[r0] = r20;
            r0 = 45;
            r8[r0] = r6;
            r26 = r6;
          case 1281:
            r6 = r8[48];
            if (!(r6 === r27)) { block = 1335; continue; }
            r6 = r8[49];
            if (!(r6 === r26)) { block = 1335; continue; }
            r6 = r8[50];
            if (!(r6 === r25)) { block = 1335; continue; }
            r6 = r8[51];
            if (!(r6 === r24)) { block = 1335; continue; }
            r6 = r8[52];
            if (!(r6 === r23)) { block = 1335; continue; }
            r6 = r8[53];
            if (!(r6 === r13)) { block = 1335; continue; }
            r20 = r8[54];
            block = 1440; continue;
          case 1335:
            r6 = r7[6];
            r28 = r6.jsxs;
            r6 = {width: null, height: null, viewBox: null, children: null};
            r6.width = r25;
            r6.height = r24;
            r6.viewBox = r23;
            r29 = [];
            r29[0] = r13;
            r29[1] = r26;
            r6.children = r29;
            r6 = Reflect.apply(r28, r3, [r27, r6]);
            r0 = 48;
            r8[r0] = r27;
            r0 = 49;
            r8[r0] = r26;
            r0 = 50;
            r8[r0] = r25;
            r0 = 51;
            r8[r0] = r24;
            r0 = 52;
            r8[r0] = r23;
            r0 = 53;
            r8[r0] = r13;
            r0 = 54;
            r8[r0] = r6;
            r20 = r6;
          case 1440:
            r6 = r8[55];
            if (!(r6 === r22)) { block = 1478; continue; }
            r6 = r8[56];
            if (!(r6 === r21)) { block = 1478; continue; }
            r6 = r8[57];
            if (!(r6 === r20)) { block = 1478; continue; }
            r6 = r8[58];
            if (!(r6 === r14)) { block = 1478; continue; }
            r13 = r8[59];
            block = 1553; continue;
          case 1478:
            r6 = r7[6];
            r23 = r6.jsx;
            r6 = {horizontal: null, showsHorizontalScrollIndicator: null, children: null};
            r6.horizontal = r14;
            r6.showsHorizontalScrollIndicator = r21;
            r6.children = r20;
            r6 = Reflect.apply(r23, r3, [r22, r6]);
            r0 = 55;
            r8[r0] = r22;
            r0 = 56;
            r8[r0] = r21;
            r0 = 57;
            r8[r0] = r20;
            r0 = 58;
            r8[r0] = r14;
            r0 = 59;
            r8[r0] = r6;
            r13 = r6;
          case 1553:
            r6 = r8[60];
            if (!(r6 === r19)) { block = 1583; continue; }
            r6 = r8[61];
            if (!(r6 === r18)) { block = 1583; continue; }
            r6 = r8[62];
            if (!(r6 === r13)) { block = 1583; continue; }
            r14 = r8[63];
            block = 1643; continue;
          case 1583:
            r6 = r7[6];
            r20 = r6.jsx;
            r6 = {gesture: null, children: null};
            r6.gesture = r18;
            r6.children = r13;
            r6 = Reflect.apply(r20, r3, [r19, r6]);
            r0 = 60;
            r8[r0] = r19;
            r0 = 61;
            r8[r0] = r18;
            r0 = 62;
            r8[r0] = r13;
            r0 = 63;
            r8[r0] = r6;
            r14 = r6;
          case 1643:
            r6 = r8[64];
            if (!(r6 === r11)) { block = 1688; continue; }
            r13 = r8[65];
            r6 = r12.diagram;
            r6 = r6.dropped;
            if (!(r13 === r6)) { block = 1688; continue; }
            r6 = r8[66];
            if (!(r6 === r10)) { block = 1688; continue; }
            r13 = r8[67];
            block = 1859; continue;
          case 1688:
            r6 = r12.diagram;
            r6 = r6.dropped;
            r4 = r6 > r1;
            r6 = null;
            if (!r4) { block = 1816; continue; }
            r18 = r7[6];
            r20 = r18.jsx;
            r18 = r7[5];
            r19 = r18.default;
            r18 = {style: null, children: null};
            r21 = r7[45];
            r22 = r21.note;
            r21 = [];
            r21[0] = r22;
            r22 = {color: null};
            r23 = r11.textMuted;
            r22.color = r23;
            r21[1] = r22;
            r18.style = r21;
            r22 = {count: null};
            r21 = r12.diagram;
            r21 = r21.dropped;
            r22.count = r21;
            r21 = "genui.dropped";
            r21 = Reflect.apply(r10, r3, [r21, r22]);
            r18.children = r21;
            r6 = Reflect.apply(r20, r3, [r19, r18]);
          case 1816:
            r1 = 64;
            r8[r1] = r11;
            r11 = r12.diagram;
            r11 = r11.dropped;
            r1 = 65;
            r8[r1] = r11;
            r1 = 66;
            r8[r1] = r10;
            r1 = 67;
            r8[r1] = r6;
            r13 = r6;
          case 1859:
            r6 = r8[68];
            if (!(r6 === r17)) { block = 1905; continue; }
            r6 = r8[69];
            if (!(r6 === r16)) { block = 1905; continue; }
            r6 = r8[70];
            if (!(r6 === r15)) { block = 1905; continue; }
            r6 = r8[71];
            if (!(r6 === r14)) { block = 1905; continue; }
            r6 = r8[72];
            if (!(r6 === r13)) { block = 1905; continue; }
            r6 = r8[73];
            block = 1999; continue;
          case 1905:
            r11 = r7[6];
            r18 = r11.jsxs;
            r11 = {style: null, onLayout: null, children: null};
            r11.style = r16;
            r11.onLayout = r15;
            r19 = [];
            r19[0] = r14;
            r19[1] = r13;
            r11.children = r19;
            r11 = Reflect.apply(r18, r3, [r17, r11]);
            r1 = 68;
            r8[r1] = r17;
            r1 = 69;
            r8[r1] = r16;
            r1 = 70;
            r8[r1] = r15;
            r1 = 71;
            r8[r1] = r14;
            r1 = 72;
            r8[r1] = r13;
            r1 = 73;
            r8[r1] = r11;
            r6 = r11;
          case 1999:
            return r6;
          case 2001:
            r11 = r8[13];
            r6 = r12.ok;
            if (!(r11 === r6)) { block = 2057; continue; }
            r11 = r8[14];
            r6 = r12.reason;
            if (!(r11 === r6)) { block = 2057; continue; }
            r11 = r8[15];
            r6 = r12.type;
            if (!(r11 === r6)) { block = 2057; continue; }
            r6 = r8[16];
            if (!(r6 === r10)) { block = 2057; continue; }
            r11 = r8[17];
            block = 2186; continue;
          case 2057:
            r6 = r12.ok;
            if (r6) { block = 2124; continue; }
            r13 = r12.reason;
            r6 = "unsupported";
            if (!(r13 === r6)) { block = 2086; continue; }
            r6 = r12.type;
            if (r6) { block = 2097; continue; }
          case 2086:
            r6 = "genui.mermaidEmpty";
            r6 = Reflect.apply(r10, r3, [r6]);
            block = 2122; continue;
          case 2097:
            r14 = {type: null};
            r13 = r12.type;
            r14.type = r13;
            r13 = "genui.unsupported";
            r6 = Reflect.apply(r10, r3, [r13, r14]);
          case 2122:
            block = 2133; continue;
          case 2124:
            r13 = "genui.mermaidEmpty";
            r6 = Reflect.apply(r10, r3, [r13]);
          case 2133:
            r13 = r12.ok;
            r1 = 13;
            r8[r1] = r13;
            r13 = r12.reason;
            r1 = 14;
            r8[r1] = r13;
            r12 = r12.type;
            r1 = 15;
            r8[r1] = r12;
            r1 = 16;
            r8[r1] = r10;
            r1 = 17;
            r8[r1] = r6;
            r11 = r6;
          case 2186:
            r6 = r8[18];
            if (!(r6 === r9)) { block = 2208; continue; }
            r6 = r8[19];
            if (!(r6 === r11)) { block = 2208; continue; }
            r6 = r8[20];
            block = 2265; continue;
          case 2208:
            r10 = r7[6];
            r13 = r10.jsx;
            r12 = r7[42];
            r10 = {reason: null, source: null};
            r10.reason = r11;
            r10.source = r9;
            r10 = Reflect.apply(r13, r3, [r12, r10]);
            r1 = 18;
            r8[r1] = r9;
            r1 = 19;
            r8[r1] = r11;
            r1 = 20;
            r8[r1] = r10;
            r6 = r10;
          case 2265:
            return r6;
          case 2267:
            r6 = r8[11];
            if (!(r6 === r9)) { block = 2281; continue; }
            r6 = r8[12];
            block = 2327; continue;
          case 2281:
            r10 = r7[6];
            r12 = r10.jsx;
            r11 = r7[39];
            r10 = {source: null};
            r10.source = r9;
            r10 = Reflect.apply(r12, r3, [r11, r10]);
            r1 = 11;
            r8[r1] = r9;
            r1 = 12;
            r8[r1] = r10;
            r6 = r10;
          case 2327:
            return r6;
          case 2329:
            r6 = r8[9];
            if (!(r6 === r9)) { block = 2343; continue; }
            r6 = r8[10];
            block = 2389; continue;
          case 2343:
            r10 = r7[6];
            r11 = r10.jsx;
            r10 = r7[34];
            r7 = {source: null};
            r7.source = r9;
            r7 = Reflect.apply(r11, r3, [r10, r7]);
            r1 = 9;
            r8[r1] = r9;
            r1 = 10;
            r8[r1] = r7;
            r6 = r7;
          case 2389:
            return r6;
        }
      }
    }, env);
  }

  // F14219 · _temp
  function make14219(env) {
    return H.capture(function _temp(arg1) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F14220 · MermaidFallback
  function make14220(env) {
    return H.capture(function MermaidFallback(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r20 = H.scope(env);
            r8 = arg1;
            r9 = r6[0];
            r5 = r6[1];
            r7 = r5[12];
            r2 = void 0;
            r7 = Reflect.apply(r9, r2, [r7]);
            r7 = r7.c;
            r0 = 25;
            r7 = Reflect.apply(r7, r2, [r0]);
            r16 = r8.reason;
            r14 = r8.source;
            r8 = r5[8];
            r8 = Reflect.apply(r9, r2, [r8]);
            r8 = r8.useT;
            r8 = Reflect.apply(r8, r2, []);
            r5 = r5[9];
            r5 = Reflect.apply(r9, r2, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r2, []);
            r13 = r5.colors;
            r20[0] = r13;
            r5 = r6[2];
            r5 = r5.useState;
            r3 = false;
            r9 = Reflect.apply(r5, r2, [r3]);
            r10 = r9;
            r5 = H.begin(r10);
            r9 = r10;
            step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
            r11 = r5;
            r3 = r11 === r2;
            r15 = void 0;
            if (r3) { block = 140; continue; }
            r15 = r9;
          case 140:
            r9 = void 0;
            if (r3) { block = 170; continue; }
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r11 = r5;
            r4 = r11 === r2;
            r9 = void 0;
            r3 = r4;
            if (r4) { block = 170; continue; }
            r9 = r10;
            r3 = r4;
          case 170:
            r20[1] = r9;
            if (r3) { block = 180; continue; }
            H.close(r5, false);
          case 180:
            r5 = r7[0];
            if (!(r5 === r15)) { block = 202; continue; }
            r5 = r7[1];
            if (!(r5 === r14)) { block = 202; continue; }
            r12 = r7[2];
            block = 294; continue;
          case 202:
            r18 = "";
            r5 = r18;
            if (!r15) { block = 271; continue; }
            r10 = r14.length;
            r1 = 4000;
            r9 = r14;
            if (!(r10 > r1)) { block = 268; continue; }
            r10 = r14.slice;
            r0 = 0;
            r17 = Reflect.apply(r10, r14, [r0, r1]);
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r11 = r10.concat;
            r10 = "…";
            r9 = Reflect.apply(r11, r18, [r17, r10]);
          case 268:
            r5 = r9;
          case 271:
            r0 = 0;
            r7[r0] = r15;
            r0 = 1;
            r7[r0] = r14;
            r0 = 2;
            r7[r0] = r5;
            r12 = r5;
          case 294:
            r9 = r7[3];
            r5 = r13.border;
            if (!(r9 === r5)) { block = 327; continue; }
            r9 = r7[4];
            r5 = r13.sunkenBg;
            if (!(r9 === r5)) { block = 327; continue; }
            r11 = r7[5];
            block = 409; continue;
          case 327:
            r5 = r6[45];
            r9 = r5.fallback;
            r5 = [];
            r5[0] = r9;
            r9 = {borderColor: null, backgroundColor: null};
            r10 = r13.border;
            r9.borderColor = r10;
            r10 = r13.sunkenBg;
            r9.backgroundColor = r10;
            r5[1] = r9;
            r9 = r13.border;
            r0 = 3;
            r7[r0] = r9;
            r9 = r13.sunkenBg;
            r0 = 4;
            r7[r0] = r9;
            r0 = 5;
            r7[r0] = r5;
            r11 = r5;
          case 409:
            r9 = r7[6];
            r5 = r13.textSecondary;
            if (!(r9 === r5)) { block = 428; continue; }
            r9 = r7[7];
            block = 487; continue;
          case 428:
            r5 = r6[45];
            r10 = r5.fallbackText;
            r5 = [];
            r5[0] = r10;
            r10 = {color: null};
            r17 = r13.textSecondary;
            r10.color = r17;
            r5[1] = r10;
            r10 = r13.textSecondary;
            r0 = 6;
            r7[r0] = r10;
            r0 = 7;
            r7[r0] = r5;
            r9 = r5;
          case 487:
            r5 = r7[8];
            if (!(r5 === r16)) { block = 509; continue; }
            r5 = r7[9];
            if (!(r5 === r9)) { block = 509; continue; }
            r10 = r7[10];
            block = 571; continue;
          case 509:
            r5 = r6[6];
            r18 = r5.jsx;
            r5 = r6[5];
            r17 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r9;
            r5.children = r16;
            r5 = Reflect.apply(r18, r2, [r17, r5]);
            r0 = 8;
            r7[r0] = r16;
            r0 = 9;
            r7[r0] = r9;
            r0 = 10;
            r7[r0] = r5;
            r10 = r5;
          case 571:
            r9 = r7[11];
            r5 = r13.accent;
            if (!(r9 === r5)) { block = 630; continue; }
            r9 = r7[12];
            r5 = r13.surface;
            if (!(r9 === r5)) { block = 630; continue; }
            r5 = r7[13];
            if (!(r5 === r15)) { block = 630; continue; }
            r5 = r7[14];
            if (!(r5 === r14)) { block = 630; continue; }
            r5 = r7[15];
            if (!(r5 === r8)) { block = 630; continue; }
            r9 = r7[16];
            block = 852; continue;
          case 630:
            r5 = r14.trim;
            r16 = Reflect.apply(r5, r14, []);
            r5 = null;
            if (!r16) { block = 797; continue; }
            r19 = r6[6];
            r18 = r19.jsx;
            r16 = r6[3];
            r17 = r16.Pressable;
            r16 = {onPress: null, accessibilityRole: "button", style: null, children: null};
            r21 = make24997(r20);
            r16.onPress = r21;
            r20 = make24998(r20);
            r16.style = r20;
            r21 = r19.jsx;
            r19 = r6[5];
            r20 = r19.default;
            r19 = {style: null, children: null};
            r22 = r6[45];
            r23 = r22.toggleText;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r13.accent;
            r23.color = r24;
            r22[1] = r23;
            r19.style = r22;
            if (r15) { block = 768; continue; }
            r22 = "genui.showSource";
            r22 = Reflect.apply(r8, r2, [r22]);
            block = 777; continue;
          case 768:
            r23 = "genui.hideSource";
            r22 = Reflect.apply(r8, r2, [r23]);
          case 777:
            r19.children = r22;
            r19 = Reflect.apply(r21, r2, [r20, r19]);
            r16.children = r19;
            r5 = Reflect.apply(r18, r2, [r17, r16]);
          case 797:
            r16 = r13.accent;
            r0 = 11;
            r7[r0] = r16;
            r16 = r13.surface;
            r0 = 12;
            r7[r0] = r16;
            r0 = 13;
            r7[r0] = r15;
            r0 = 14;
            r7[r0] = r14;
            r0 = 15;
            r7[r0] = r8;
            r0 = 16;
            r7[r0] = r5;
            r9 = r5;
          case 852:
            r8 = r7[17];
            r5 = r13.text;
            if (!(r8 === r5)) { block = 879; continue; }
            r5 = r7[18];
            if (!(r5 === r12)) { block = 879; continue; }
            r8 = r7[19];
            block = 987; continue;
          case 879:
            r5 = null;
            if (!r12) { block = 958; continue; }
            r14 = r6[6];
            r16 = r14.jsx;
            r14 = r6[5];
            r15 = r14.default;
            r14 = {selectable: true, style: null, children: null};
            r17 = r6[45];
            r18 = r17.source;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r19 = r13.text;
            r18.color = r19;
            r17[1] = r18;
            r14.style = r17;
            r14.children = r12;
            r5 = Reflect.apply(r16, r2, [r15, r14]);
          case 958:
            r13 = r13.text;
            r0 = 17;
            r7[r0] = r13;
            r0 = 18;
            r7[r0] = r12;
            r0 = 19;
            r7[r0] = r5;
            r8 = r5;
          case 987:
            r5 = r7[20];
            if (!(r5 === r11)) { block = 1025; continue; }
            r5 = r7[21];
            if (!(r5 === r10)) { block = 1025; continue; }
            r5 = r7[22];
            if (!(r5 === r9)) { block = 1025; continue; }
            r5 = r7[23];
            if (!(r5 === r8)) { block = 1025; continue; }
            r5 = r7[24];
            block = 1117; continue;
          case 1025:
            r12 = r6[6];
            r13 = r12.jsxs;
            r6 = r6[3];
            r12 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r11;
            r14 = [];
            r14[0] = r10;
            r14[1] = r9;
            r14[2] = r8;
            r6.children = r14;
            r6 = Reflect.apply(r13, r2, [r12, r6]);
            r0 = 20;
            r7[r0] = r11;
            r0 = 21;
            r7[r0] = r10;
            r0 = 22;
            r7[r0] = r9;
            r0 = 23;
            r7[r0] = r8;
            r0 = 24;
            r7[r0] = r6;
            r5 = r6;
          case 1117:
            return r5;
        }
      }
    }, env);
  }

  // F14221 · _temp2
  function make14221(env) {
    return H.capture(function _temp2(arg1) {
      return !arg1;
    }, env);
  }

  // F14222 · GenuiMermaid
  function make14222(env) {
    return H.capture(function GenuiMermaid(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[12];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r5 = r2.node;
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r6 = r3[6];
        r7 = r6.jsx;
        r6 = r3[44];
        r3 = {node: null};
        r3.node = r5;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F24962
  function make24962(env) {
    return H.capture(function fn24962(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      const get_length = value.length;
      return get_length > 0;
    }, env);
  }

  // F24963
  function make24963(env) {
    return H.capture(function fn24963(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      const get_length = value.length;
      return get_length > 0;
    }, env);
  }

  // F24964
  function make24964(env) {
    return H.capture(function fn24964(arg1) {
      return arg1.id;
    }, env);
  }

  // F24965
  function make24965(env) {
    return H.capture(function fn24965(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r0 = env;
      r3 = r0[0];
      r2 = r3.has;
      r0 = r1.from;
      r0 = Reflect.apply(r2, r3, [r0]);
      if (r0) {
        r2 = r3.has;
        r1 = r1.to;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F24966 · visit
  function make24966(env) {
    return H.capture(function visit(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r3 = arg1;
              r0 = void 0;
              r8 = void 0;
              r4 = r2[1];
              r1 = r4;
              r7 = 1;
              r4[r3] = r7;
              r4 = r2[0];
              r4 = r4[r3];
              r6 = r4;
              r5 = H.begin(r6);
              r4 = 0;
            case 40:
              handler = -1;
              r9 = r6;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r10 = r5;
              if (r10 === r0) { block = 149; continue; }
              handler = 142;
              r8 = r9;
              r10 = r2[1];
              r1 = r10;
              r9 = r9.to;
              r9 = r10[r9];
              if (r9 === r7) { block = 118; continue; }
              r10 = r1;
              r9 = r8;
              r9 = r9.to;
              r9 = r10[r9];
              if (!(r9 === r4)) { block = 140; continue; }
              r10 = r2[3];
              r9 = r8;
              r9 = r9.to;
              r9 = Reflect.apply(r10, r0, [r9]);
              block = 140; continue;
            case 118:
              handler = 142;
              r11 = r2[2];
              r10 = r11.add;
              r9 = r8;
              r9 = r9.index;
              r9 = Reflect.apply(r10, r11, [r9]);
            case 140:
              handler = 142;
              block = 40; continue;
            case 142:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 149:
              handler = -1;
              r2 = r2[1];
              r1 = r2;
              r1 = 2;
              r2[r3] = r1;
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

  // F24967
  function make24967(env) {
    return H.capture(function fn24967(arg1, arg2) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      value[1] = arg2;
      return value;
    }, env);
  }

  // F24968
  function make24968(env) {
    return H.capture(function fn24968() {
      return [];
    }, env);
  }

  // F24969
  function make24969(env) {
    return H.capture(function fn24969(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = arg1;
      r4 = r1[0];
      r5 = r4.get;
      r3 = r2.from;
      r6 = Reflect.apply(r5, r4, [r3]);
      r3 = r4.get;
      r2 = r2.to;
      r5 = Reflect.apply(r3, r4, [r2]);
      r0 = void 0;
      if (!(r6 === r0)) {
        if (!(r5 === r0)) {
          r4 = arg2;
          r2 = r1[1];
          r7 = r2[r6];
          r3 = r7.push;
          r2 = {to: null, index: null};
          r2.to = r5;
          r2.index = r4;
          r2 = Reflect.apply(r3, r7, [r2]);
          r3 = r1[2];
          r2 = r3.push;
          r1 = {from: null, to: null, index: null};
          r1.from = r6;
          r1.to = r5;
          r1.index = r4;
          r1 = Reflect.apply(r2, r3, [r1]);
          return r0;
        }
      }
      return r0;
    }, env);
  }

  // F24970
  function make24970(env) {
    return H.capture(function fn24970(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  // F24971
  function make24971(env) {
    return H.capture(function fn24971(arg1, arg2) {
      const value = [];
      value[0] = arg1;
      value[1] = arg2;
      return value;
    }, env);
  }

  // F24972
  function make24972(env) {
    return H.capture(function fn24972(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[3];
      r3 = r4.get;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      return r2;
    }, env);
  }

  // F24973
  function make24973(env) {
    return H.capture(function fn24973() {
      return [];
    }, env);
  }

  // F24974
  function make24974(env) {
    return H.capture(function fn24974(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r10 = arg1;
      r5 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r4 = env.p;
      r1 = r4[12];
      r9 = H.globalValue("Math");
      r8 = r9.min;
      r3 = r4[13];
      r12 = H.globalValue("Math");
      r11 = r12.ceil;
      r13 = r4[0];
      r5 = r4[1];
      r5 = r5[7];
      r2 = void 0;
      r5 = Reflect.apply(r13, r2, [r5]);
      r13 = r5.estimateTextWidth;
      r5 = r10.label;
      r5 = Reflect.apply(r13, r2, [r5]);
      r5 = Reflect.apply(r11, r12, [r5]);
      r0 = 24;
      r5 = r5 + r0;
      r5 = Reflect.apply(r8, r9, [r3, r5]);
      r7 = Reflect.apply(r6, r7, [r1, r5]);
      r6 = r10.shape;
      r5 = "diamond";
      if (!(r6 === r5)) {
        r1 = r4[14];
      } else {
        r1 = r4[15];
      }
      r4 = env;
      r9 = arg2;
      r5 = r4[1];
      r8 = r4[0];
      r4 = r8[r9];
      r6 = r5[r4];
      r5 = r6.push;
      r4 = {};
      r15 = r4;
      r14 = r10;
      r10 = H.spread(r15, r14);
      r8 = r8[r9];
      H.own(r4, "layer", r8);
      r0 = 0;
      H.own(r4, "x", r0);
      H.own(r4, "y", r0);
      H.own(r4, "w", r7);
      H.own(r4, "h", r1);
      r4 = Reflect.apply(r5, r6, [r4]);
      return r2;
    }, env);
  }

  // F24975
  function make24975(env) {
    return H.capture(function fn24975(arg1) {
      const get_reduce = arg1.reduce;
      const value = make32969(void 0);
      const value2 = Reflect.apply(get_reduce, arg1, [value, 0]);
      const value3 = env[17];
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_length = arg1.length;
      const value4 = get_length - 1;
      const value5 = Reflect.apply(get_max, global_Math, [0, value4]);
      const value6 = value3 * value5;
      return value2 + value6;
    }, env);
  }

  // F24976
  function make24976(env) {
    return H.capture(function fn24976(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r8 = arg1;
              r0 = void 0;
              r7 = void 0;
              r1 = globalThis;
              r4 = H.globalValue("Math");
              r3 = r4.max;
              r5 = r8.map;
              r1 = make32970(r0);
              r13 = Reflect.apply(r5, r8, [r1]);
              r1 = [];
              r6 = 0;
              r14 = r1;
              r12 = 0;
              r5 = H.append(r14, r13, r12);
              H.own(r1, r5, r6, true);
              r14 = r3;
              r13 = r1;
              r12 = r4;
              r4 = Reflect.apply(r14, r12, r13);
              r1 = env.p;
              r5 = r1[9];
              r6 = r2[3];
              r9 = r2[2];
              r3 = arg2;
              r3 = r9[r3];
              r3 = r6 - r3;
              r6 = 2;
              r3 = r3 / r6;
              r7 = r5 + r3;
              r3 = r8;
              r5 = H.begin(r3);
            case 114:
              handler = -1;
              r8 = r3;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r9 = r5;
              if (r9 === r0) { block = 192; continue; }
              handler = 185;
              r9 = r7;
              r8.x = r9;
              r11 = r2[4];
              r10 = r8.h;
              r10 = r4 - r10;
              r10 = r10 / r6;
              r10 = r11 + r10;
              r8.y = r10;
              r10 = r8.w;
              r8 = r1[17];
              r8 = r10 + r8;
              r7 = r9 + r8;
              block = 114; continue;
            case 185:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 192:
              handler = -1;
              r3 = r2[4];
              r1 = r1[16];
              r1 = r4 + r1;
              r1 = r3 + r1;
              r2[4] = r1;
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

  // F24977
  function make24977(env) {
    return H.capture(function fn24977(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_map = arg1.map;
      const value = make32971(void 0);
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const value3 = [];
      const value4 = H.append(value3, value2, 0);
      H.own(value3, value4, 0, true);
      return Reflect.apply(get_max, global_Math, value3);
    }, env);
  }

  // F24978
  function make24978(env) {
    return H.capture(function fn24978(arg1) {
      const get_reduce = arg1.reduce;
      const value = make32972(void 0);
      const value2 = Reflect.apply(get_reduce, arg1, [value, 0]);
      const value3 = env[17];
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_length = arg1.length;
      const value4 = get_length - 1;
      const value5 = Reflect.apply(get_max, global_Math, [0, value4]);
      const value6 = value3 * value5;
      return value2 + value6;
    }, env);
  }

  // F24979
  function make24979(env) {
    return H.capture(function fn24979(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r5 = arg2;
              r0 = void 0;
              r7 = void 0;
              r1 = env.p;
              r4 = r1[9];
              r6 = r2[7];
              r3 = r2[6];
              r3 = r3[r5];
              r3 = r6 - r3;
              r6 = 2;
              r3 = r3 / r6;
              r7 = r4 + r3;
              r3 = arg1;
              r4 = H.begin(r3);
            case 50:
              handler = -1;
              r8 = r3;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r9 = r4;
              if (r9 === r0) { block = 136; continue; }
              handler = 129;
              r10 = r2[8];
              r9 = r2[5];
              r11 = r9[r5];
              r9 = r8.w;
              r9 = r11 - r9;
              r9 = r9 / r6;
              r9 = r10 + r9;
              r8.x = r9;
              r9 = r7;
              r8.y = r9;
              r10 = r8.h;
              r8 = r1[17];
              r8 = r10 + r8;
              r7 = r9 + r8;
              block = 50; continue;
            case 129:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 136:
              handler = -1;
              r3 = r2[8];
              r4 = r2[5];
              r4 = r4[r5];
              r1 = r1[16];
              r1 = r4 + r1;
              r1 = r3 + r1;
              r2[8] = r1;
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

  // F24980
  function make24980(env) {
    return H.capture(function fn24980(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r3 = env;
      r4 = arg1;
      r5 = arg2;
      r0 = 0;
      r1 = r5 === r0;
      if (!(r1)) {
        r7 = r4.x;
        r6 = r3[0];
        r0 = 1;
        r0 = r5 - r0;
        r6 = r6[r0];
        r6 = r6.x;
        r1 = r7 !== r6;
      }
      if (!(r1)) {
        r4 = r4.y;
        r3 = r3[0];
        r0 = 1;
        r0 = r5 - r0;
        r3 = r3[r0];
        r3 = r3.y;
        r1 = r4 !== r3;
      }
      return r1;
    }, env);
  }

  // F24981
  function make24981(env) {
    return H.capture(function fn24981() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_parseMermaidPie = value4.parseMermaidPie;
      const value5 = env[0];
      return get_parseMermaidPie(value5);
    }, env);
  }

  // F24982 · onLayout
  function make24982(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[3];
      const get_report = value.report;
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      const value2 = Reflect.apply(get_round, global_Math, [get_width]);
      Reflect.apply(get_report, value, [value2]);
      return void 0;
    }, env);
  }

  // F24983
  function make24983(env) {
    return H.capture(function fn24983(arg1, arg2) {
      const get_value = arg2.value;
      return arg1 + get_value;
    }, env);
  }

  // F24984
  function make24984(env) {
    return H.capture(function fn24984(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = env;
      r5 = arg1;
      r6 = r3[4];
      r0 = 0;
      r2 = r6 > r0;
      if (r2) {
        r4 = r5.value;
        r6 = r4 / r6;
        r4 = globalThis;
        r4 = H.globalValue("Math");
        r4 = r4.PI;
        r4 = r6 * r4;
        r1 = 2;
        r0 = r4 * r1;
      }
      r4 = arg2;
      r2 = r3[10];
      r1 = r2 + r0;
      r3[10] = r1;
      r3 = {slice: null, index: null, start: null, end: null, sweep: null};
      r3.slice = r5;
      r3.index = r4;
      r3.start = r2;
      r3.end = r1;
      r3.sweep = r0;
      return r3;
    }, env);
  }

  // F24985
  function make24985(env) {
    return H.capture(function fn24985(arg1) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[4];
      const get_Path = value2.Path;
      const value3 = {d: null, fill: null};
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[10];
      const value7 = value4(value6);
      const get_donutArcPath = value7.donutArcPath;
      const value8 = env[6];
      const value9 = env[7];
      const value10 = env[8];
      const value11 = env[9];
      const get_start = arg1.start;
      const get_end = arg1.end;
      const value12 = get_donutArcPath(value8, value9, value10, value11, get_start, get_end);
      value3.d = value12;
      const value13 = env[5];
      const get_index = arg1.index;
      const get_length = value13.length;
      const value14 = get_index % get_length;
      const value15 = value13[value14];
      value3.fill = value15;
      const get_index2 = arg1.index;
      return get_jsx(get_Path, value3, get_index2);
    }, env);
  }

  // F24986
  function make24986(env) {
    return H.capture(function fn24986(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r12 = env;
      r4 = arg1;
      r6 = r12[4];
      r0 = 0;
      r3 = r6 > r0;
      if (r3) {
        r5 = r4.slice;
        r5 = r5.value;
        r5 = r5 / r6;
        r1 = 100;
        r0 = r5 * r1;
      }
      r9 = env.p;
      r10 = r9[6];
      r7 = r10.jsxs;
      r8 = r9[3];
      r6 = r8.View;
      r5 = {style: null, children: null};
      r13 = r9[45];
      r11 = r13.pieLegendRow;
      r5.style = r11;
      r14 = r10.jsx;
      r11 = r8.View;
      r8 = {style: null};
      r16 = r13.pieSwatch;
      r15 = [];
      r15[0] = r16;
      r16 = {backgroundColor: null};
      r18 = r12[5];
      r19 = r4.index;
      r17 = r18.length;
      r17 = r19 % r17;
      r17 = r18[r17];
      r16.backgroundColor = r17;
      r15[1] = r16;
      r8.style = r15;
      r3 = void 0;
      r11 = Reflect.apply(r14, r3, [r11, r8]);
      r8 = [];
      r8[0] = r11;
      r16 = r10.jsx;
      r9 = r9[5];
      r14 = r9.default;
      r11 = {style: null, numberOfLines: 1, children: null};
      r15 = r13.pieLabel;
      r17 = [];
      r17[0] = r15;
      r18 = {color: null};
      r15 = r12[1];
      r19 = r15.text;
      r18.color = r19;
      r17[1] = r18;
      r11.style = r17;
      r17 = r4.slice;
      r17 = r17.label;
      r11.children = r17;
      r11 = Reflect.apply(r16, r3, [r14, r11]);
      r8[1] = r11;
      r11 = r10.jsxs;
      r10 = r9.default;
      r9 = {style: null, children: null};
      r14 = r13.pieValue;
      r13 = [];
      r13[0] = r14;
      r14 = {color: null};
      r15 = r15.textSecondary;
      r14.color = r15;
      r13[1] = r14;
      r9.style = r13;
      r12 = r12[2];
      r12 = r12.showData;
      r16 = "";
      r13 = r16;
      if (r12) {
        r12 = r4.slice;
        r17 = r12.value;
        r12 = globalThis;
        r15 = H.globalValue("Number");
        r14 = r15.isInteger;
        r15 = Reflect.apply(r14, r15, [r17]);
        r14 = H.globalValue("String");
        if (!(r15)) {
          r18 = H.globalValue("Math");
          r15 = r18.round;
          r1 = 100;
          r2 = r17 * r1;
          r15 = Reflect.apply(r15, r18, [r2]);
          r1 = r15 / r1;
          r15 = Reflect.apply(r14, r3, [r1]);
        } else {
          r15 = Reflect.apply(r14, r3, [r17]);
        }
        r12 = H.globalValue("HermesInternal");
        r14 = r12.concat;
        r12 = " · ";
        r13 = Reflect.apply(r14, r16, [r15, r12]);
      }
      r12 = [];
      r12[0] = r13;
      r14 = globalThis;
      r13 = H.globalValue("String");
      r15 = H.globalValue("Math");
      r14 = r15.round;
      r1 = 10;
      r0 = r0 * r1;
      r14 = Reflect.apply(r14, r15, [r0]);
      r1 = r14 / r1;
      r13 = Reflect.apply(r13, r3, [r1]);
      r12[1] = r13;
      r13 = "%";
      r12[2] = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r3, [r10, r9]);
      r8[2] = r9;
      r5.children = r8;
      r4 = r4.index;
      r4 = Reflect.apply(r7, r3, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F24987 · t2
  function make24987(env) {
    return H.capture(function t2(arg1) {
      const value = env[1];
      const get_report = value.report;
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      const value2 = Reflect.apply(get_round, global_Math, [get_width]);
      Reflect.apply(get_report, value, [value2]);
      return void 0;
    }, env);
  }

  // F24988 · t3
  function make24988(env) {
    return H.capture(function t3(arg1) {
      const get_p = env.p;
      const value = get_p[38];
      const value2 = env[2];
      const value3 = value2 * arg1;
      const value4 = value + value3;
      const value5 = value2 / 2;
      return value4 + value5;
    }, env);
  }

  // F24989 · _loop
  function make24989(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r6 = r5[9];
      r3 = r6.type;
      r2 = "blockStart";
      if (!(r3 === r2)) {
        r3 = r6.type;
        r2 = "blockElse";
        if (!(r3 === r2)) {
          r3 = r6.type;
          r2 = "blockEnd";
          if (!(r3 === r2)) {
            r4 = r5[6];
            r3 = r4.push;
            r2 = {item: null, y: null};
            r2.item = r6;
            r7 = r5[5];
            r2.y = r7;
            r2 = Reflect.apply(r3, r4, [r2]);
            r2 = r5[5];
            r3 = env.p;
            r1 = r3[37];
            r2 = r2 + r1;
            r5[5] = r2;
            r1 = void 0;
            return r1;
          }
          r3 = r5[7];
          r2 = r3.pop;
          r7 = Reflect.apply(r2, r3, []);
          if (r7) {
            r3 = r5[6];
            r2 = r7.index;
            r8 = r3[r2];
            r4 = r5[8];
            r3 = r4.push;
            r2 = {top: null, bottom: null, kind: null, label: null, separates: null};
            r8 = r8.y;
            r0 = 10;
            r0 = r8 - r0;
            r2.top = r0;
            r8 = r5[5];
            r0 = 4;
            r8 = r8 + r0;
            r2.bottom = r8;
            r8 = r7.kind;
            r2.kind = r8;
            r7 = r7.label;
            r2.label = r7;
            r7 = [];
            r2.separates = r7;
            r2 = Reflect.apply(r3, r4, [r2]);
          }
          r4 = r5[6];
          r3 = r4.push;
          r2 = {item: null, y: null};
          r2.item = r6;
          r7 = r5[5];
          r2.y = r7;
          r2 = Reflect.apply(r3, r4, [r2]);
          r2 = r5[5];
          r3 = env.p;
          r1 = r3[37];
          r2 = r2 + r1;
          r5[5] = r2;
          r0 = 0;
          return r0;
        }
        r2 = H.scope(env);
        r3 = r5[7];
        r4 = r3.length;
        r0 = 1;
        r0 = r4 - r0;
        r3 = r3[r0];
        r2[0] = r3;
        if (r3) {
          r4 = r5[8];
          r3 = r4.find;
          r2 = make32973(r2);
          r2 = Reflect.apply(r3, r4, [r2]);
          if (r2) {
            r4 = r2.separates;
            r3 = r4.push;
            r2 = r5[5];
            r2 = Reflect.apply(r3, r4, [r2]);
          }
        }
        r4 = r5[6];
        r3 = r4.push;
        r2 = {item: null, y: null};
        r2.item = r6;
        r7 = r5[5];
        r2.y = r7;
        r2 = Reflect.apply(r3, r4, [r2]);
        r2 = r5[5];
        r3 = env.p;
        r1 = r3[37];
        r2 = r2 + r1;
        r5[5] = r2;
        r0 = 0;
        return r0;
      }
      r7 = r5[7];
      r3 = r7.push;
      r2 = {index: null, kind: null, label: null};
      r4 = r5[6];
      r8 = r4.length;
      r2.index = r8;
      r8 = r6.kind;
      r2.kind = r8;
      r8 = r6.label;
      r2.label = r8;
      r2 = Reflect.apply(r3, r7, [r2]);
      r3 = r4.push;
      r2 = {item: null, y: null};
      r2.item = r6;
      r5 = r5[5];
      r2.y = r5;
      r2 = Reflect.apply(r3, r4, [r2]);
      r0 = 0;
      return r0;
    }, env);
  }

  // F24990 · _t5
  function make24990(env) {
    return H.capture(function _t5(arg1, arg2) {
      const value = env[4];
      const value2 = value(arg2);
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[7];
      const value6 = value3(value5);
      const get_fitLabel = value6.fitLabel;
      const get_label = arg1.label;
      const value7 = env[2];
      const value8 = value7 - 16;
      const value9 = get_fitLabel(get_label, value8);
      const value10 = get_p[6];
      const get_jsxs = value10.jsxs;
      const value11 = get_p[2];
      const get_default = value11.default;
      const get_Fragment = get_default.Fragment;
      const value12 = {children: null};
      const get_jsx = value10.jsx;
      const value13 = get_p[4];
      const get_Rect = value13.Rect;
      const value14 = {x: null, y: 4, width: null, height: 26, rx: 8, fill: null, stroke: null};
      const value15 = value7 / 2;
      const value16 = value2 - value15;
      const value17 = value16 + 4;
      value14.x = value17;
      const value18 = value7 - 8;
      value14.width = value18;
      const value19 = env[0];
      const get_innerBlockBg = value19.innerBlockBg;
      value14.fill = get_innerBlockBg;
      const get_border = value19.border;
      value14.stroke = get_border;
      const value20 = get_jsx(get_Rect, value14);
      const value21 = [];
      value21[0] = value20;
      const get_jsx2 = value10.jsx;
      const get_Text = value13.Text;
      const value22 = {x: null, y: 23, fill: null, fontSize: 12, textAnchor: "middle", children: null};
      value22.x = value2;
      const get_text = value19.text;
      value22.fill = get_text;
      value22.children = value9;
      const value23 = get_jsx2(get_Text, value22);
      value21[1] = value23;
      const get_jsx3 = value10.jsx;
      const get_Path = value13.Path;
      const value24 = {d: null, stroke: null, strokeWidth: 1, strokeDasharray: "4 4", fill: "none"};
      const value25 = get_p[36];
      const value26 = env[10];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value27 = value26 - 6;
      const value28 = Reflect.apply(get_concat, "M ", [value2, " ", value25, " L ", value2, " ", value27]);
      value24.d = value28;
      const get_border2 = value19.border;
      value24.stroke = get_border2;
      const value29 = get_jsx3(get_Path, value24);
      value21[2] = value29;
      const get_jsx4 = value10.jsx;
      const get_Rect2 = value13.Rect;
      const value30 = {x: null, y: 6, width: 10, height: 22, rx: 5, fill: null, opacity: 0.85};
      const value31 = value2 - 5;
      value30.x = value31;
      const value32 = env[11];
      const get_length = value32.length;
      const value33 = arg2 % get_length;
      const value34 = value32[value33];
      value30.fill = value34;
      const value35 = get_jsx4(get_Rect2, value30);
      value21[3] = value35;
      value12.children = value21;
      const get_id = arg1.id;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value36 = Reflect.apply(get_concat2, "participant-", [get_id]);
      return get_jsxs(get_Fragment, value12, value36);
    }, env);
  }

  // F24991
  function make24991(env) {
    return H.capture(function fn24991(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r10 = arg1;
      r3 = r10.label;
      r7 = r10.kind;
      if (!(r3)) {
        r15 = r7;
      } else {
        r6 = r10.label;
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r4 = " · ";
        r3 = "";
        r15 = Reflect.apply(r5, r3, [r7, r4, r6]);
      }
      r9 = env;
      r8 = arg2;
      r14 = env.p;
      r12 = r14[6];
      r6 = r12.jsxs;
      r3 = r14[2];
      r3 = r3.default;
      r5 = r3.Fragment;
      r4 = {children: null};
      r18 = r12.jsx;
      r11 = r14[4];
      r13 = r11.Rect;
      r7 = {x: 6, y: null, width: null, height: null, rx: 6, fill: "none", stroke: null, strokeWidth: 1};
      r3 = r10.top;
      r7.y = r3;
      r16 = r9[3];
      r2 = r14[38];
      r0 = r16 - r2;
      r7.width = r0;
      r3 = globalThis;
      r20 = H.globalValue("Math");
      r19 = r20.max;
      r1 = r14[37];
      r21 = r10.bottom;
      r17 = r10.top;
      r17 = r21 - r17;
      r17 = Reflect.apply(r19, r20, [r1, r17]);
      r7.height = r17;
      r17 = r9[0];
      r19 = r17.border;
      r7.stroke = r19;
      r1 = void 0;
      r13 = Reflect.apply(r18, r1, [r13, r7]);
      r7 = [];
      r7[0] = r13;
      r13 = r12.jsx;
      r12 = r11.Text;
      r11 = {x: null, y: null, fill: null, fontSize: 10, children: null};
      r11.x = r2;
      r18 = r10.top;
      r0 = 11;
      r18 = r18 + r0;
      r11.y = r18;
      r17 = r17.textMuted;
      r11.fill = r17;
      r17 = r14[0];
      r14 = r14[1];
      r14 = r14[7];
      r14 = Reflect.apply(r17, r1, [r14]);
      r14 = r14.fitLabel;
      r0 = 40;
      r0 = r16 - r0;
      r14 = Reflect.apply(r14, r1, [r15, r0]);
      r11.children = r14;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r7[1] = r11;
      r11 = r10.separates;
      r10 = r11.map;
      r9 = make32974(r9);
      r9 = Reflect.apply(r10, r11, [r9]);
      r7[2] = r9;
      r4.children = r7;
      r3 = H.globalValue("HermesInternal");
      r7 = r3.concat;
      r3 = "block-";
      r3 = Reflect.apply(r7, r3, [r8]);
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F24992
  function make24992(env) {
    return H.capture(function fn24992(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51;
      r6 = arg1;
      r7 = r6.item;
      r8 = r7.type;
      r7 = "message";
      if (!(!(r8 === r7))) {
        r16 = env;
        r7 = r6.item;
        r9 = r7.from;
        r8 = r7.to;
        r14 = r7.text;
        r7 = r7.dashed;
        r6 = r6.y;
        r10 = env.p;
        r4 = r10[37];
        r15 = r6 + r4;
        r6 = r16[4];
        r4 = void 0;
        r17 = Reflect.apply(r6, r4, [r9]);
        r23 = Reflect.apply(r6, r4, [r8]);
        r21 = r10[0];
        r20 = r10[1];
        r6 = r20[7];
        r6 = Reflect.apply(r21, r4, [r6]);
        r13 = r6.fitLabel;
        r6 = globalThis;
        r18 = H.globalValue("Math");
        r12 = r18.abs;
        r11 = r23 - r17;
        r12 = Reflect.apply(r12, r18, [r11]);
        if (!(r12)) {
          r12 = r16[2];
        }
        r11 = arg2;
        r0 = 10;
        r2 = r15 - r0;
        r15 = Reflect.apply(r13, r4, [r14, r12]);
        if (!(r9 === r8)) {
          r5 = r23 > r17;
          r1 = -1;
          if (r5) {
            r1 = 1;
          }
          r18 = r10[6];
          r13 = r18.jsxs;
          r8 = r10[2];
          r8 = r8.default;
          r12 = r8.Fragment;
          r24 = r18.jsx;
          r14 = r10[4];
          r19 = r14.Path;
          r8 = {d: null, stroke: null, strokeWidth: 1.2, strokeDasharray: null, fill: "none"};
          r0 = 7;
          r0 = r1 * r0;
          r39 = r23 - r0;
          r9 = H.globalValue("HermesInternal");
          r26 = r9.concat;
          r25 = " ";
          r40 = " L ";
          r44 = "M ";
          r43 = r17;
          r42 = r25;
          r41 = r2;
          r38 = r25;
          r37 = r2;
          r9 = Reflect.apply(r26, r44, [r43, r42, r41, r40, r39, r38, r37]);
          r8.d = r9;
          r22 = r16[0];
          r9 = r22.textSecondary;
          r8.stroke = r9;
          r25 = void 0;
          if (r7) {
            r25 = "5 4";
          }
          r9 = {children: null};
          r8.strokeDasharray = r25;
          r19 = Reflect.apply(r24, r4, [r19, r8]);
          r8 = [];
          r8[0] = r19;
          r25 = r18.jsx;
          r24 = r14.Polygon;
          r19 = {points: null, fill: null};
          r26 = r20[7];
          r26 = Reflect.apply(r21, r4, [r26]);
          r28 = r26.arrowPoints;
          r27 = {x: null, y: null};
          r27.x = r17;
          r27.y = r2;
          r26 = {x: null, y: null};
          r26.x = r23;
          r26.y = r2;
          r26 = Reflect.apply(r28, r4, [r27, r26]);
          r19.points = r26;
          r26 = r22.textSecondary;
          r19.fill = r26;
          r19 = Reflect.apply(r25, r4, [r24, r19]);
          r8[1] = r19;
          r19 = r18.jsx;
          r18 = r14.Text;
          r14 = {x: null, y: null, fill: null, fontSize: 11, textAnchor: "middle", children: null};
          r23 = r17 + r23;
          r0 = 2;
          r0 = r23 / r0;
          r14.x = r0;
          r0 = 5;
          r0 = r2 - r0;
          r14.y = r0;
          r22 = r22.textSecondary;
          r14.fill = r22;
          r14.children = r15;
          r14 = Reflect.apply(r19, r4, [r18, r14]);
          r8[2] = r14;
          r9.children = r8;
          r8 = H.globalValue("HermesInternal");
          r14 = r8.concat;
          r8 = "msg-";
          r8 = Reflect.apply(r14, r8, [r11]);
          r8 = Reflect.apply(r13, r4, [r12, r9, r8]);
          return r8;
        }
        r13 = r10[6];
        r9 = r13.jsxs;
        r8 = r10[2];
        r8 = r8.default;
        r8 = r8.Fragment;
        r18 = r13.jsx;
        r12 = r10[4];
        r14 = r12.Path;
        r10 = {d: null, stroke: null, strokeWidth: 1.2, strokeDasharray: null, fill: "none"};
        r3 = 26;
        r39 = r17 + r3;
        r35 = r17 + r3;
        r0 = 14;
        r1 = r2 + r0;
        r0 = 4;
        r31 = r17 + r0;
        r19 = H.globalValue("HermesInternal");
        r24 = r19.concat;
        r23 = " ";
        r22 = " L ";
        r44 = "M ";
        r43 = r17;
        r42 = r23;
        r41 = r2;
        r40 = r22;
        r38 = r23;
        r37 = r2;
        r36 = r22;
        r34 = r23;
        r33 = r1;
        r32 = r22;
        r30 = r23;
        r29 = r1;
        r19 = Reflect.apply(r24, r44, [r43, r42, r41, r40, r39, r38, r37, r36, r35, r34, r33, r32, r31, r30, r29]);
        r10.d = r19;
        r16 = r16[0];
        r19 = r16.textSecondary;
        r10.stroke = r19;
        r19 = void 0;
        if (r7) {
          r19 = "5 4";
        }
        r7 = {children: null};
        r10.strokeDasharray = r19;
        r14 = Reflect.apply(r18, r4, [r14, r10]);
        r10 = [];
        r10[0] = r14;
        r19 = r13.jsx;
        r18 = r12.Polygon;
        r14 = {points: null, fill: null};
        r20 = r20[7];
        r20 = Reflect.apply(r21, r4, [r20]);
        r22 = r20.arrowPoints;
        r21 = {x: null, y: null};
        r20 = r17 + r3;
        r21.x = r20;
        r21.y = r1;
        r20 = {x: null, y: null};
        r20.x = r17;
        r20.y = r1;
        r20 = Reflect.apply(r22, r4, [r21, r20]);
        r14.points = r20;
        r20 = r16.textSecondary;
        r14.fill = r20;
        r14 = Reflect.apply(r19, r4, [r18, r14]);
        r10[1] = r14;
        r14 = r13.jsx;
        r13 = r12.Text;
        r12 = {x: null, y: null, fill: null, fontSize: 11, textAnchor: "start", children: null};
        r1 = 30;
        r17 = r17 + r1;
        r12.x = r17;
        r0 = r2 + r0;
        r12.y = r0;
        r16 = r16.textSecondary;
        r12.fill = r16;
        r12.children = r15;
        r12 = Reflect.apply(r14, r4, [r13, r12]);
        r10[2] = r12;
        r7.children = r10;
        r6 = H.globalValue("HermesInternal");
        r10 = r6.concat;
        r6 = "msg-";
        r6 = Reflect.apply(r10, r6, [r11]);
        r6 = Reflect.apply(r9, r4, [r8, r7, r6]);
        return r6;
      }
      r4 = null;
      return r4;
    }, env);
  }

  // F24993
  function make24993(env) {
    return H.capture(function fn24993(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      r21 = arg1;
      r8 = r21.item;
      r9 = r8.type;
      r8 = "note";
      if (!(!(r9 === r8))) {
        r20 = env;
        r8 = r21.item;
        r10 = r8.from;
        r11 = r8.to;
        r18 = r8.text;
        r12 = r8.placement;
        r8 = globalThis;
        r16 = H.globalValue("Math");
        r15 = r16.min;
        r9 = r20[4];
        r6 = void 0;
        r14 = Reflect.apply(r9, r6, [r10]);
        r13 = Reflect.apply(r9, r6, [r11]);
        r13 = Reflect.apply(r15, r16, [r14, r13]);
        r19 = r20[2];
        r3 = 2;
        r0 = r19 / r3;
        r0 = r13 - r0;
        r1 = 4;
        r14 = r0 + r1;
        r16 = H.globalValue("Math");
        r15 = r16.max;
        r13 = Reflect.apply(r9, r6, [r10]);
        r11 = Reflect.apply(r9, r6, [r11]);
        r11 = Reflect.apply(r15, r16, [r13, r11]);
        r0 = r19 / r3;
        r11 = r11 + r0;
        r13 = r20[3];
        r0 = 6;
        r4 = r13 - r0;
        r13 = "over";
        if (!(r12 === r13)) {
          r16 = H.globalValue("Math");
          r15 = r16.min;
          r17 = H.globalValue("Math");
          r13 = r17.max;
          r2 = 12;
          r5 = r19 - r2;
          r2 = 60;
          r13 = Reflect.apply(r13, r17, [r2, r5]);
          r2 = 160;
          r15 = Reflect.apply(r15, r16, [r2, r13]);
        } else {
          r1 = r11 - r1;
          r13 = H.globalValue("Math");
          r11 = r13.max;
          r2 = 60;
          r1 = r1 - r14;
          r15 = Reflect.apply(r11, r13, [r2, r1]);
        }
        r13 = H.globalValue("Math");
        r11 = r13.min;
        r1 = r4 - r0;
        r19 = Reflect.apply(r11, r13, [r15, r1]);
        r11 = "left";
        if (!(r12 === r11)) {
          r11 = "right";
          if (!(!(r12 === r11))) {
            r11 = Reflect.apply(r9, r6, [r10]);
            r14 = r11 + r0;
          }
        } else {
          r9 = Reflect.apply(r9, r6, [r10]);
          r9 = r9 - r19;
          r14 = r9 - r0;
        }
        r13 = arg2;
        r11 = H.globalValue("Math");
        r10 = r11.max;
        r12 = H.globalValue("Math");
        r9 = r12.min;
        r4 = r4 - r19;
        r9 = Reflect.apply(r9, r12, [r4, r14]);
        r22 = Reflect.apply(r10, r11, [r0, r9]);
        r17 = env.p;
        r15 = r17[6];
        r11 = r15.jsxs;
        r9 = r17[2];
        r9 = r9.default;
        r10 = r9.Fragment;
        r9 = {children: null};
        r23 = r15.jsx;
        r14 = r17[4];
        r16 = r14.Rect;
        r12 = {x: null, y: null, width: null, height: 22, rx: 4, fill: null, stroke: null};
        r12.x = r22;
        r24 = r21.y;
        r24 = r24 + r3;
        r12.y = r24;
        r12.width = r19;
        r20 = r20[0];
        r24 = r20.sunkenBg;
        r12.fill = r24;
        r24 = r20.textMuted;
        r12.stroke = r24;
        r16 = Reflect.apply(r23, r6, [r16, r12]);
        r12 = [];
        r12[0] = r16;
        r16 = r15.jsx;
        r15 = r14.Text;
        r14 = {x: null, y: null, fill: null, fontSize: 11, children: null};
        r22 = r22 + r0;
        r14.x = r22;
        r21 = r21.y;
        r7 = r17[37];
        r21 = r21 + r7;
        r0 = 12;
        r3 = r21 - r0;
        r14.y = r3;
        r20 = r20.textSecondary;
        r14.fill = r20;
        r20 = r17[0];
        r17 = r17[1];
        r17 = r17[7];
        r17 = Reflect.apply(r20, r6, [r17]);
        r17 = r17.fitLabel;
        r3 = r19 - r0;
        r0 = 11;
        r17 = Reflect.apply(r17, r6, [r18, r3, r0]);
        r14.children = r17;
        r14 = Reflect.apply(r16, r6, [r15, r14]);
        r12[1] = r14;
        r9.children = r12;
        r8 = H.globalValue("HermesInternal");
        r12 = r8.concat;
        r8 = "note-";
        r8 = Reflect.apply(r12, r8, [r13]);
        r8 = Reflect.apply(r11, r6, [r10, r9, r8]);
        return r8;
      }
      r6 = null;
      return r6;
    }, env);
  }

  // F24994 · t2
  function make24994(env) {
    return H.capture(function t2(arg1) {
      const value = env[1];
      const get_report = value.report;
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      const value2 = Reflect.apply(get_round, global_Math, [get_width]);
      Reflect.apply(get_report, value, [value2]);
      return void 0;
    }, env);
  }

  // F24995
  function make24995(env) {
    return H.capture(function fn24995(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r21 = env;
            r20 = arg1;
            r16 = r21[3];
            r14 = r16.get;
            r13 = r20.from;
            r14 = Reflect.apply(r14, r16, [r13]);
            r15 = r16.get;
            r13 = r20.to;
            r15 = Reflect.apply(r15, r16, [r13]);
            if (!r14) { block = 47; continue; }
            if (r15) { block = 51; continue; }
          case 47:
            r11 = null;
            return r11;
          case 51:
            r13 = r21[2];
            r17 = r13.direction;
            r10 = r21[4];
            r11 = r21[5];
            r18 = r15.layer;
            r16 = r14.layer;
            if (r18 >= r16) { block = 438; continue; }
            r16 = r14.x;
            r18 = r14.w;
            r5 = 2;
            r2 = r18 / r5;
            r18 = r16 + r2;
            r16 = r14.y;
            r19 = r14.h;
            r2 = r19 / r5;
            r19 = r16 + r2;
            r16 = r15.x;
            r22 = r15.w;
            r2 = r22 / r5;
            r16 = r16 + r2;
            r22 = r15.y;
            r23 = r15.h;
            r5 = r23 / r5;
            r22 = r22 + r5;
            r23 = "LR";
            if (r17 === r23) { block = 314; continue; }
            r23 = "RL";
            if (r17 === r23) { block = 314; continue; }
            r23 = {x: null, y: null};
            r25 = r14.x;
            r24 = r14.w;
            r24 = r25 + r24;
            r23.x = r24;
            r23.y = r19;
            r19 = {x: null, y: null};
            r25 = r15.x;
            r24 = r15.w;
            r24 = r25 + r24;
            r19.x = r24;
            r19.y = r22;
            r24 = [];
            r24[0] = r23;
            r22 = {x: null, y: null};
            r22.x = r10;
            r23 = r23.y;
            r22.y = r23;
            r24[1] = r22;
            r22 = {x: null, y: null};
            r22.x = r10;
            r23 = r19.y;
            r22.y = r23;
            r24[2] = r22;
            r24[3] = r19;
            block = 1128; continue;
          case 314:
            r22 = {x: null, y: null};
            r22.x = r18;
            r19 = r14.y;
            r18 = r14.h;
            r18 = r19 + r18;
            r22.y = r18;
            r18 = {x: null, y: null};
            r18.x = r16;
            r19 = r15.y;
            r16 = r15.h;
            r16 = r19 + r16;
            r18.y = r16;
            r16 = [];
            r16[0] = r22;
            r19 = {x: null, y: null};
            r22 = r22.x;
            r19.x = r22;
            r19.y = r11;
            r16[1] = r19;
            r19 = {x: null, y: null};
            r22 = r18.x;
            r19.x = r22;
            r19.y = r11;
            r16[2] = r19;
            r16[3] = r18;
            r24 = r16;
            block = 1128; continue;
          case 438:
            r16 = "TD";
            r11 = r17 === r16;
            if (r11) { block = 461; continue; }
            r16 = "TB";
            r11 = r17 === r16;
          case 461:
            if (r11) { block = 474; continue; }
            r16 = "BT";
            r11 = r17 === r16;
          case 474:
            r16 = r14.x;
            r17 = r14.w;
            r5 = 2;
            r2 = r17 / r5;
            r18 = r16 + r2;
            r16 = r14.y;
            r17 = r14.h;
            r2 = r17 / r5;
            r19 = r16 + r2;
            r16 = r15.x;
            r17 = r15.w;
            r2 = r17 / r5;
            r22 = r16 + r2;
            r16 = r15.y;
            r17 = r15.h;
            r5 = r17 / r5;
            r17 = r16 + r5;
            r25 = r14.layer;
            r23 = r15.layer;
            if (r11) { block = 849; continue; }
            if (!(r25 === r23)) { block = 712; continue; }
            if (r17 >= r19) { block = 644; continue; }
            r26 = {x: null, y: null};
            r26.x = r18;
            r16 = r14.y;
            r26.y = r16;
            r16 = [];
            r16[0] = r26;
            r26 = {x: null, y: null};
            r26.x = r22;
            r28 = r15.y;
            r27 = r15.h;
            r27 = r28 + r27;
            r26.y = r27;
            r16[1] = r26;
            block = 707; continue;
          case 644:
            r27 = {x: null, y: null};
            r27.x = r18;
            r28 = r14.y;
            r26 = r14.h;
            r26 = r28 + r26;
            r27.y = r26;
            r26 = [];
            r26[0] = r27;
            r27 = {x: null, y: null};
            r27.x = r22;
            r28 = r15.y;
            r27.y = r28;
            r26[1] = r27;
            r16 = r26;
          case 707:
            block = 1125; continue;
          case 712:
            if (r22 >= r18) { block = 778; continue; }
            r27 = {x: null, y: null};
            r26 = r14.x;
            r27.x = r26;
            r27.y = r19;
            r26 = [];
            r26[0] = r27;
            r27 = {x: null, y: null};
            r29 = r15.x;
            r28 = r15.w;
            r28 = r29 + r28;
            r27.x = r28;
            r27.y = r17;
            r26[1] = r27;
            block = 841; continue;
          case 778:
            r28 = {x: null, y: null};
            r29 = r14.x;
            r27 = r14.w;
            r27 = r29 + r27;
            r28.x = r27;
            r28.y = r19;
            r27 = [];
            r27[0] = r28;
            r28 = {x: null, y: null};
            r29 = r15.x;
            r28.x = r29;
            r28.y = r17;
            r27[1] = r28;
            r26 = r27;
          case 841:
            r16 = r26;
            block = 1125; continue;
          case 849:
            if (!(r25 === r23)) { block = 993; continue; }
            if (r22 >= r18) { block = 922; continue; }
            r25 = {x: null, y: null};
            r23 = r14.x;
            r25.x = r23;
            r25.y = r19;
            r23 = [];
            r23[0] = r25;
            r25 = {x: null, y: null};
            r27 = r15.x;
            r26 = r15.w;
            r26 = r27 + r26;
            r25.x = r26;
            r25.y = r17;
            r23[1] = r25;
            block = 985; continue;
          case 922:
            r26 = {x: null, y: null};
            r27 = r14.x;
            r25 = r14.w;
            r25 = r27 + r25;
            r26.x = r25;
            r26.y = r19;
            r25 = [];
            r25[0] = r26;
            r26 = {x: null, y: null};
            r27 = r15.x;
            r26.x = r27;
            r26.y = r17;
            r25[1] = r26;
            r23 = r25;
          case 985:
            r16 = r23;
            block = 1125; continue;
          case 993:
            if (r17 >= r19) { block = 1059; continue; }
            r19 = {x: null, y: null};
            r19.x = r18;
            r17 = r14.y;
            r19.y = r17;
            r17 = [];
            r17[0] = r19;
            r19 = {x: null, y: null};
            r19.x = r22;
            r25 = r15.y;
            r23 = r15.h;
            r23 = r25 + r23;
            r19.y = r23;
            r17[1] = r19;
            block = 1122; continue;
          case 1059:
            r19 = {x: null, y: null};
            r19.x = r18;
            r23 = r14.y;
            r18 = r14.h;
            r18 = r23 + r18;
            r19.y = r18;
            r18 = [];
            r18[0] = r19;
            r19 = {x: null, y: null};
            r19.x = r22;
            r22 = r15.y;
            r19.y = r22;
            r18[1] = r19;
            r17 = r18;
          case 1122:
            r16 = r17;
          case 1125:
            r24 = r16;
          case 1128:
            r16 = r24.length;
            r2 = 1;
            r5 = r16 - r2;
            r30 = r24[r5];
            r16 = r24.length;
            r29 = r30;
            if (!(r16 > r2)) { block = 1172; continue; }
            r16 = r24.length;
            r5 = 2;
            r5 = r16 - r5;
            r29 = r24[r5];
          case 1172:
            r23 = env.p;
            r17 = r23[0];
            r16 = r23[1];
            r16 = r16[7];
            r11 = void 0;
            r16 = Reflect.apply(r17, r11, [r16]);
            r16 = r16.polylineMidpoint;
            r25 = Reflect.apply(r16, r11, [r24]);
            r17 = null;
            if (!(r25 == r17)) { block = 1221; continue; }
            r25 = {x: 0, y: 0};
          case 1221:
            r15 = r15.layer;
            r14 = r14.layer;
            r12 = r15 < r14;
            if (!r12) { block = 1256; continue; }
            r15 = r13.direction;
            r14 = "LR";
            r12 = r15 !== r14;
          case 1256:
            if (!r12) { block = 1275; continue; }
            r14 = r13.direction;
            r13 = "RL";
            r12 = r14 !== r13;
          case 1275:
            r14 = r20.kind;
            r13 = "dotted";
            r19 = void 0;
            if (!(r14 === r13)) { block = 1298; continue; }
            r19 = "5 4";
          case 1298:
            r14 = r20.kind;
            r5 = 1.4;
            r13 = "thick";
            if (!(r14 === r13)) { block = 1333; continue; }
            r5 = 2.4;
          case 1333:
            r13 = r23[6];
            r16 = r13.jsxs;
            r14 = r23[2];
            r14 = r14.default;
            r15 = r14.Fragment;
            r18 = r13.jsx;
            r13 = r23[4];
            r14 = r13.Path;
            r13 = H.scope(null);
            r13[0] = r24;
            r22 = r24.filter;
            r13 = make24980(r13);
            r13 = Reflect.apply(r22, r24, [r13]);
            r22 = r13.length;
            r7 = 2;
            r10 = r22 < r7;
            r22 = "";
            if (r10) { block = 2019; continue; }
            r24 = r13.length;
            if (r24 === r7) { block = 1944; continue; }
            r24 = r13[0];
            r31 = r24.x;
            r24 = r13[0];
            r28 = r24.y;
            r24 = globalThis;
            r26 = H.globalValue("HermesInternal");
            r27 = r26.concat;
            r32 = " ";
            r26 = "M ";
            r26 = Reflect.apply(r27, r26, [r31, r32, r28]);
            r27 = r13.length;
            r1 = r27 - r2;
            r28 = " Q ";
            r31 = " L ";
            r3 = 0.001;
            r9 = 8;
            r27 = r26;
            r26 = r27;
            r0 = r2;
            if (!(r0 < r1)) { block = 1897; continue; }
          case 1527:
            r1 = r0 - r2;
            r33 = r13[r1];
            r35 = r13[r0];
            r6 = r0 + r2;
            r39 = r13[r6];
            r38 = H.globalValue("Math");
            r37 = r38.hypot;
            r36 = r35.x;
            r34 = r33.x;
            r36 = r36 - r34;
            r40 = r35.y;
            r34 = r33.y;
            r34 = r40 - r34;
            r36 = Reflect.apply(r37, r38, [r36, r34]);
            r40 = H.globalValue("Math");
            r38 = r40.hypot;
            r37 = r39.x;
            r34 = r35.x;
            r37 = r37 - r34;
            r41 = r39.y;
            r34 = r35.y;
            r34 = r41 - r34;
            r40 = Reflect.apply(r38, r40, [r37, r34]);
            r37 = H.globalValue("Math");
            r34 = r37.min;
            r8 = r36 / r7;
            r1 = r40 / r7;
            r41 = Reflect.apply(r34, r37, [r9, r8, r1]);
            r10 = r36 > r3;
            r34 = r27;
            r38 = 0;
            if (!r10) { block = 1695; continue; }
            r42 = r35.x;
            r37 = r33.x;
            r37 = r42 - r37;
            r38 = r37 / r36;
          case 1695:
            r10 = r36 > r3;
            r37 = 0;
            if (!r10) { block = 1722; continue; }
            r42 = r35.y;
            r33 = r33.y;
            r33 = r42 - r33;
            r37 = r33 / r36;
          case 1722:
            r10 = r40 > r3;
            r36 = 0;
            if (!r10) { block = 1749; continue; }
            r42 = r39.x;
            r33 = r35.x;
            r33 = r42 - r33;
            r36 = r33 / r40;
          case 1749:
            r10 = r40 > r3;
            r33 = 0;
            if (!r10) { block = 1776; continue; }
            r42 = r39.y;
            r39 = r35.y;
            r39 = r42 - r39;
            r33 = r39 / r40;
          case 1776:
            r39 = r35.x;
            r38 = r38 * r41;
            r53 = r39 - r38;
            r38 = r35.y;
            r37 = r37 * r41;
            r51 = r38 - r37;
            r49 = r35.x;
            r47 = r35.y;
            r42 = r35.x;
            r36 = r36 * r41;
            r45 = r42 + r36;
            r35 = r35.y;
            r33 = r33 * r41;
            r43 = r35 + r33;
            r33 = H.globalValue("HermesInternal");
            r33 = r33.concat;
            r54 = r31;
            r52 = r32;
            r50 = r28;
            r48 = r32;
            r46 = r32;
            r44 = r32;
            r33 = Reflect.apply(r33, r54, [r53, r52, r51, r50, r49, r48, r47, r46, r45, r44, r43]);
            r27 = r34 + r33;
            r34 = r13.length;
            r1 = r34 - r2;
            r26 = r27;
            r0 = r6;
            if (r0 < r1) { block = 1527; continue; }
          case 1897:
            r27 = r13.length;
            r2 = r27 - r2;
            r27 = r13[r2];
            r28 = r27.x;
            r27 = r27.y;
            r24 = H.globalValue("HermesInternal");
            r24 = r24.concat;
            r24 = Reflect.apply(r24, r31, [r28, r32, r27]);
            r22 = r26 + r24;
            block = 2019; continue;
          case 1944:
            r24 = r13[0];
            r53 = r24.x;
            r24 = r13[0];
            r51 = r24.y;
            r24 = r13[1];
            r49 = r24.x;
            r13 = r13[1];
            r47 = r13.y;
            r13 = globalThis;
            r13 = H.globalValue("HermesInternal");
            r27 = r13.concat;
            r26 = " ";
            r50 = " L ";
            r54 = "M ";
            r52 = r26;
            r48 = r26;
            r22 = Reflect.apply(r27, r54, [r53, r52, r51, r50, r49, r48, r47]);
          case 2019:
            r13 = {d: null, stroke: null, strokeWidth: null, strokeDasharray: null, fill: "none"};
            r13.d = r22;
            r24 = r21[0];
            r21 = r24.textMuted;
            r13.stroke = r21;
            r13.strokeWidth = r5;
            r13.strokeDasharray = r19;
            r14 = Reflect.apply(r18, r11, [r14, r13]);
            r13 = [];
            r13[0] = r14;
            r18 = r23[6];
            r27 = r18.jsx;
            r14 = r23[4];
            r26 = r14.Polygon;
            r19 = {points: null, fill: null};
            r22 = r23[0];
            r21 = r23[1];
            r28 = r21[7];
            r28 = Reflect.apply(r22, r11, [r28]);
            r28 = r28.arrowPoints;
            r28 = Reflect.apply(r28, r11, [r29, r30]);
            r19.points = r28;
            r28 = r24.textMuted;
            r19.fill = r28;
            r19 = Reflect.apply(r27, r11, [r26, r19]);
            r13[1] = r19;
            r19 = r20.label;
            r17 = null;
            if (!r19) { block = 2303; continue; }
            r19 = r18.jsx;
            r18 = r14.Text;
            r14 = r25.x;
            if (r12) { block = 2182; continue; }
            r26 = r14;
            block = 2189; continue;
          case 2182:
            r5 = 5;
            r26 = r14 - r5;
          case 2189:
            r14 = {x: null, y: null, fill: null, fontSize: null, textAnchor: null, children: null};
            r14.x = r26;
            r26 = r25.y;
            if (r12) { block = 2220; continue; }
            r5 = 5;
            r25 = r26 - r5;
            block = 2227; continue;
          case 2220:
            r5 = 4;
            r25 = r26 + r5;
          case 2227:
            r14.y = r25;
            r24 = r24.textSecondary;
            r14.fill = r24;
            r10 = r23[11];
            r14.fontSize = r10;
            r23 = "middle";
            if (!r12) { block = 2259; continue; }
            r23 = "end";
          case 2259:
            r14.textAnchor = r23;
            r21 = r21[7];
            r21 = Reflect.apply(r22, r11, [r21]);
            r21 = r21.fitLabel;
            r20 = r20.label;
            r5 = 140;
            r20 = Reflect.apply(r21, r11, [r20, r5, r10]);
            r14.children = r20;
            r17 = Reflect.apply(r19, r11, [r18, r14]);
          case 2303:
            r18 = arg2;
            r14 = {children: null};
            r13[2] = r17;
            r14.children = r13;
            r13 = globalThis;
            r13 = H.globalValue("HermesInternal");
            r17 = r13.concat;
            r13 = "edge-";
            r13 = Reflect.apply(r17, r13, [r18]);
            r13 = Reflect.apply(r16, r11, [r15, r14, r13]);
            return r13;
        }
      }
    }, env);
  }

  // F24996 · _t0
  function make24996(env) {
    return H.capture(function _t0(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50;
      r8 = env;
      r4 = arg1;
      r5 = r4.x;
      r6 = r4.w;
      r1 = 2;
      r0 = r6 / r1;
      r16 = r5 + r0;
      r5 = r4.y;
      r6 = r4.h;
      r0 = r6 / r1;
      r15 = r5 + r0;
      r13 = env.p;
      r6 = r13[0];
      r5 = r13[1];
      r5 = r5[7];
      r3 = void 0;
      r5 = Reflect.apply(r6, r3, [r5]);
      r6 = r5.fitLabel;
      r5 = r4.label;
      r7 = r4.w;
      r0 = 16;
      r0 = r7 - r0;
      r12 = Reflect.apply(r6, r3, [r5, r0]);
      r10 = r13[6];
      r7 = r10.jsxs;
      r5 = r13[2];
      r5 = r5.default;
      r6 = r5.Fragment;
      r9 = r4.shape;
      r5 = "diamond";
      if (!(r9 === r5)) {
        r17 = r10.jsx;
        r9 = r13[4];
        r11 = r9.Rect;
        r5 = {x: null, y: null, width: null, height: null, rx: null, fill: null, stroke: null, strokeWidth: 1.3};
        r14 = r4.x;
        r5.x = r14;
        r14 = r4.y;
        r5.y = r14;
        r14 = r4.w;
        r5.width = r14;
        r14 = r4.h;
        r5.height = r14;
        r18 = r4.shape;
        r14 = "round";
        if (!(r18 === r14)) {
          r2 = r13[40];
        } else {
          r14 = r4.h;
          r2 = r14 / r1;
        }
        r5.rx = r2;
        r14 = r8[0];
        r18 = r14.cardBg;
        r5.fill = r18;
        r18 = r14.textMuted;
        r5.stroke = r18;
        r11 = Reflect.apply(r17, r3, [r11, r5]);
      } else {
        r19 = r10.jsx;
        r17 = r13[4];
        r18 = r17.Polygon;
        r5 = {points: null, fill: null, stroke: null, strokeWidth: 1.3};
        r40 = r4.y;
        r21 = r4.x;
        r20 = r4.w;
        r38 = r21 + r20;
        r21 = r4.y;
        r20 = r4.h;
        r32 = r21 + r20;
        r30 = r4.x;
        r20 = globalThis;
        r20 = H.globalValue("HermesInternal");
        r23 = r20.concat;
        r22 = ",";
        r21 = " ";
        r43 = "";
        r42 = r16;
        r41 = r22;
        r39 = r21;
        r37 = r22;
        r36 = r15;
        r35 = r21;
        r34 = r16;
        r33 = r22;
        r31 = r21;
        r29 = r22;
        r28 = r15;
        r20 = Reflect.apply(r23, r43, [r42, r41, r40, r39, r38, r37, r36, r35, r34, r33, r32, r31, r30, r29, r28]);
        r5.points = r20;
        r8 = r8[0];
        r20 = r8.sunkenBg;
        r5.fill = r20;
        r20 = r8.accent;
        r5.stroke = r20;
        r11 = Reflect.apply(r19, r3, [r18, r5]);
        r9 = r17;
        r14 = r8;
      }
      r5 = {children: null};
      r8 = [];
      r8[0] = r11;
      r11 = r10.jsx;
      r10 = r9.Text;
      r9 = {x: null, y: null, fill: null, fontSize: null, textAnchor: "middle", children: null};
      r9.x = r16;
      r1 = 4.333333333333333;
      r15 = r15 + r1;
      r9.y = r15;
      r14 = r14.text;
      r9.fill = r14;
      r2 = r13[10];
      r9.fontSize = r2;
      r9.children = r12;
      r9 = Reflect.apply(r11, r3, [r10, r9]);
      r8[1] = r9;
      r5.children = r8;
      r4 = r4.id;
      r4 = Reflect.apply(r7, r3, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F24997 · onPress
  function make24997(env) {
    return H.capture(function onPress() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[43];
      return value(value2);
    }, env);
  }

  // F24998 · style
  function make24998(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r2 = r0.pressed;
      r0 = env.p;
      r0 = r0[45];
      r1 = r0.toggle;
      r0 = [];
      r0[0] = r1;
      r1 = null;
      if (r2) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[0];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F32969
  function make32969(env) {
    return H.capture(function fn32969(arg1, arg2) {
      const get_w = arg2.w;
      return arg1 + get_w;
    }, env);
  }

  // F32970
  function make32970(env) {
    return H.capture(function fn32970(arg1) {
      return arg1.h;
    }, env);
  }

  // F32971
  function make32971(env) {
    return H.capture(function fn32971(arg1) {
      return arg1.w;
    }, env);
  }

  // F32972
  function make32972(env) {
    return H.capture(function fn32972(arg1, arg2) {
      const get_h = arg2.h;
      return arg1 + get_h;
    }, env);
  }

  // F32973
  function make32973(env) {
    return H.capture(function fn32973(arg1) {
      const get_top = arg1.top;
      const get_p = env.p;
      const value = get_p[6];
      const value2 = env[0];
      const get_index = value2.index;
      const value3 = value[get_index];
      const get_y = value3.y;
      return get_top === get_y;
    }, env);
  }

  // F32974
  function make32974(env) {
    return H.capture(function fn32974(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[4];
      const get_Path = value2.Path;
      const value3 = {d: null, stroke: null, strokeWidth: 1, strokeDasharray: "3 3", fill: "none"};
      const value4 = env[3];
      const value5 = value4 - 6;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value6 = Reflect.apply(get_concat, "M ", [6, " ", arg1, " L ", value5, " ", arg1]);
      value3.d = value6;
      const value7 = env[0];
      const get_border = value7.border;
      value3.stroke = get_border;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value8 = Reflect.apply(get_concat2, "sep-", [arg2]);
      return get_jsx(get_Path, value3, value8);
    }, env);
  }

  return make2012(void 0);
};
