// Metro 1970 · GenuiFence
module.exports = function(H) {
  // F1971
  function make1971(env) {
    return H.capture(function module1970(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make13796(scope);
      scope[11] = make13797(scope);
      scope[12] = make13798(void 0);
      scope[13] = make13799(scope);
      scope[14] = make13800(scope);
      scope[15] = make13801(scope);
      scope[16] = make13802(scope);
      const fn_whenMatches = make13803(scope);
      scope[17] = fn_whenMatches;
      scope[18] = make13804(scope);
      scope[19] = make13806(scope);
      scope[20] = make13807(scope);
      scope[21] = make13808(scope);
      scope[22] = make13809(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiFence = make13810(scope);
      exports.default = void 0;
      exports.genuiBlockKey = make13805(void 0);
      exports.whenMatches = fn_whenMatches;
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
      const get_memo = value7.memo;
      const fn_GenUIImpl = make13811(scope);
      const value22 = get_memo(fn_GenUIImpl);
      exports.default = value22;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value23 = {root: null, baseCard: null, rootTitle: null, tail: null, carousel: null, carouselTitle: null, compareLines: null, compareLinesTitle: null, compareRow: null, compareRowLabel: null, compareRowBox: null, compareRowText: null, unsupported: null, unsupportedText: null, dropped: null};
      const value24 = {marginVertical: 4};
      value23.root = value24;
      const value25 = {borderRadius: null, borderWidth: null, paddingHorizontal: 12, paddingVertical: 10};
      const value26 = dependencies[20];
      const imported15 = metroRequire(value26);
      const get_GENUI_CARD_RADIUS = imported15.GENUI_CARD_RADIUS;
      value25.borderRadius = get_GENUI_CARD_RADIUS;
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value25.borderWidth = get_hairlineWidth;
      value23.baseCard = value25;
      const value27 = {fontSize: 15, fontWeight: "600"};
      value23.rootTitle = value27;
      const value28 = {height: 28, borderRadius: 8, borderCurve: "continuous", opacity: 0.6};
      value23.tail = value28;
      const value29 = {rowGap: 8};
      value23.carousel = value29;
      const value30 = {fontSize: 14, fontWeight: "600"};
      value23.carouselTitle = value30;
      const value31 = {rowGap: 6};
      value23.compareLines = value31;
      const value32 = {fontSize: 14, fontWeight: "600"};
      value23.compareLinesTitle = value32;
      const value33 = {rowGap: 4};
      value23.compareRow = value33;
      const value34 = {fontSize: 12, fontWeight: "600"};
      value23.compareRowLabel = value34;
      const value35 = {borderWidth: null, borderRadius: null, paddingHorizontal: 10, paddingVertical: 8};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value35.borderWidth = get_hairlineWidth2;
      const value36 = dependencies[20];
      const imported16 = metroRequire(value36);
      const get_GENUI_CARD_RADIUS2 = imported16.GENUI_CARD_RADIUS;
      value35.borderRadius = get_GENUI_CARD_RADIUS2;
      value23.compareRowBox = value35;
      const value37 = {fontSize: 13, lineHeight: 19};
      value23.compareRowText = value37;
      const value38 = {borderWidth: null, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 8};
      const get_StyleSheet4 = imported5.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value38.borderWidth = get_hairlineWidth3;
      value23.unsupported = value38;
      const value39 = {fontSize: 12};
      value23.unsupportedText = value39;
      const value40 = {fontSize: 11};
      value23.dropped = value40;
      const value41 = Reflect.apply(get_create, get_StyleSheet, [value23]);
      scope[23] = value41;
      return void 0;
    }, env);
  }

  // F13796 · GenuiCompareLines
  function make13796(env) {
    return H.capture(function GenuiCompareLines(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r2 = H.scope(env);
            r11 = r9[0];
            r5 = r9[1];
            r3 = r5[10];
            r1 = void 0;
            r3 = Reflect.apply(r11, r1, [r3]);
            r3 = r3.c;
            r0 = 27;
            r4 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r6 = r3.node;
            r3 = r5[11];
            r3 = Reflect.apply(r11, r1, [r3]);
            r3 = r3.useT;
            r7 = Reflect.apply(r3, r1, []);
            r3 = r5[12];
            r3 = Reflect.apply(r11, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r8 = r3.colors;
            r2[0] = r8;
            r10 = r4[0];
            r3 = r6.props;
            if (!(r10 === r3)) { block = 110; continue; }
            r3 = r4[1];
            block = 156; continue;
          case 110:
            r10 = r5[13];
            r10 = Reflect.apply(r11, r1, [r10]);
            r12 = r10.readCompareRows;
            r10 = r6.props;
            r10 = Reflect.apply(r12, r1, [r10]);
            r12 = r6.props;
            r0 = 0;
            r4[r0] = r12;
            r0 = 1;
            r4[r0] = r10;
            r3 = r10;
          case 156:
            r12 = r4[2];
            r10 = r6.props;
            r10 = r10.title;
            if (!(r12 === r10)) { block = 180; continue; }
            r10 = r4[3];
            block = 236; continue;
          case 180:
            r5 = r5[14];
            r5 = Reflect.apply(r11, r1, [r5]);
            r11 = r5.asString;
            r5 = r6.props;
            r5 = r5.title;
            r5 = Reflect.apply(r11, r1, [r5]);
            r6 = r6.props;
            r6 = r6.title;
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r10 = r5;
          case 236:
            r5 = r3.length;
            r0 = 0;
            if (r5 === r0) { block = 807; continue; }
            r5 = r4[4];
            if (!(r5 === r7)) { block = 264; continue; }
            r12 = r4[5];
            block = 290; continue;
          case 264:
            r5 = "learnquiz.compareYours";
            r5 = Reflect.apply(r7, r1, [r5]);
            r0 = 4;
            r4[r0] = r7;
            r0 = 5;
            r4[r0] = r5;
            r12 = r5;
          case 290:
            r5 = r4[6];
            if (!(r5 === r7)) { block = 304; continue; }
            r11 = r4[7];
            block = 330; continue;
          case 304:
            r5 = "learnquiz.compareCorrect";
            r5 = Reflect.apply(r7, r1, [r5]);
            r0 = 6;
            r4[r0] = r7;
            r0 = 7;
            r4[r0] = r5;
            r11 = r5;
          case 330:
            r5 = r4[8];
            if (!(r5 === r7)) { block = 344; continue; }
            r6 = r4[9];
            block = 370; continue;
          case 344:
            r5 = "learnquiz.compareAnother";
            r5 = Reflect.apply(r7, r1, [r5]);
            r0 = 8;
            r4[r0] = r7;
            r0 = 9;
            r4[r0] = r5;
            r6 = r5;
          case 370:
            r5 = r4[10];
            if (!(r5 === r12)) { block = 400; continue; }
            r5 = r4[11];
            if (!(r5 === r11)) { block = 400; continue; }
            r5 = r4[12];
            if (!(r5 === r6)) { block = 400; continue; }
            r7 = r4[13];
            block = 447; continue;
          case 400:
            r5 = [];
            r5[0] = r12;
            r5[1] = r11;
            r5[2] = r6;
            r0 = 10;
            r4[r0] = r12;
            r0 = 11;
            r4[r0] = r11;
            r0 = 12;
            r4[r0] = r6;
            r0 = 13;
            r4[r0] = r5;
            r7 = r5;
          case 447:
            r2[1] = r7;
            r5 = r4[14];
            if (!(r5 === r8)) { block = 473; continue; }
            r5 = r4[15];
            if (!(r5 === r10)) { block = 473; continue; }
            r6 = r4[16];
            block = 577; continue;
          case 473:
            r5 = null;
            if (!r10) { block = 553; continue; }
            r11 = r9[9];
            r13 = r11.jsx;
            r11 = r9[5];
            r12 = r11.default;
            r11 = {style: null, children: null};
            r14 = r9[23];
            r15 = r14.compareLinesTitle;
            r14 = [];
            r14[0] = r15;
            r15 = {color: null};
            r16 = r8.text;
            r15.color = r16;
            r14[1] = r15;
            r11.style = r14;
            r11.children = r10;
            r5 = Reflect.apply(r13, r1, [r12, r11]);
          case 553:
            r0 = 14;
            r4[r0] = r8;
            r0 = 15;
            r4[r0] = r10;
            r0 = 16;
            r4[r0] = r5;
            r6 = r5;
          case 577:
            r5 = r4[17];
            if (!(r5 === r8)) { block = 607; continue; }
            r5 = r4[18];
            if (!(r5 === r7)) { block = 607; continue; }
            r5 = r4[19];
            if (!(r5 === r3)) { block = 607; continue; }
            r5 = r4[20];
            block = 699; continue;
          case 607:
            r10 = r4[21];
            if (!(r10 === r8)) { block = 629; continue; }
            r10 = r4[22];
            if (!(r10 === r7)) { block = 629; continue; }
            r10 = r4[23];
            block = 658; continue;
          case 629:
            r2 = make24623(r2);
            r0 = 21;
            r4[r0] = r8;
            r0 = 22;
            r4[r0] = r7;
            r0 = 23;
            r4[r0] = r2;
            r10 = r2;
          case 658:
            r2 = r3.map;
            r2 = Reflect.apply(r2, r3, [r10]);
            r0 = 17;
            r4[r0] = r8;
            r0 = 18;
            r4[r0] = r7;
            r0 = 19;
            r4[r0] = r3;
            r0 = 20;
            r4[r0] = r2;
            r5 = r2;
          case 699:
            r2 = r4[24];
            if (!(r2 === r6)) { block = 721; continue; }
            r2 = r4[25];
            if (!(r2 === r5)) { block = 721; continue; }
            r2 = r4[26];
            block = 805; continue;
          case 721:
            r3 = r9[9];
            r8 = r3.jsxs;
            r3 = r9[4];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[23];
            r9 = r9.compareLines;
            r3.style = r9;
            r9 = [];
            r9[0] = r6;
            r9[1] = r5;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 24;
            r4[r0] = r6;
            r0 = 25;
            r4[r0] = r5;
            r0 = 26;
            r4[r0] = r3;
            r2 = r3;
          case 805:
            return r2;
          case 807:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F13797 · GenuiCompare
  function make13797(env) {
    return H.capture(function GenuiCompare(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r7 = r6[0];
      r3 = r6[1];
      r2 = r3[10];
      r1 = void 0;
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r5 = r2.node;
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r8 = r3[13];
        r8 = Reflect.apply(r7, r1, [r8]);
        r9 = r8.hasCompareLines;
        r8 = r5.props;
        r9 = Reflect.apply(r9, r1, [r8]);
        r8 = r6[9];
        r8 = r8.jsx;
        if (!(r9)) {
          r3 = r3[15];
          r3 = Reflect.apply(r7, r1, [r3]);
          r7 = r3.GenuiCompare;
          r3 = {node: null};
          r3.node = r5;
          r3 = Reflect.apply(r8, r1, [r7, r3]);
        } else {
          r7 = r6[10];
          r6 = {node: null};
          r6.node = r5;
          r3 = Reflect.apply(r8, r1, [r7, r6]);
        }
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F13798 · baseNameOf
  function make13798(env) {
    return H.capture(function baseNameOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r1 = globalThis;
      r5 = H.globalValue("Math");
      r3 = r5.max;
      r2 = r4.lastIndexOf;
      r1 = "/";
      r2 = Reflect.apply(r2, r4, [r1]);
      r6 = r4.lastIndexOf;
      r1 = "\\";
      r1 = Reflect.apply(r6, r4, [r1]);
      r2 = Reflect.apply(r3, r5, [r2, r1]);
      r0 = 0;
      r1 = r4;
      if (!(!(r2 >= r0))) {
        r3 = r4.slice;
        r0 = 1;
        r2 = r2 + r0;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F13799 · GenuiSuggested
  function make13799(env) {
    return H.capture(function GenuiSuggested(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r5 = env;
      r8 = H.scope(env);
      r6 = arg1;
      r7 = r6.node;
      r8[0] = r7;
      r1 = void 0;
      r8[1] = r1;
      r8[2] = r1;
      r8[3] = r1;
      r8[4] = r1;
      r8[5] = r1;
      r8[6] = r1;
      r9 = r5[0];
      r6 = r5[1];
      r10 = r6[11];
      r10 = Reflect.apply(r9, r1, [r10]);
      r10 = r10.useT;
      r10 = Reflect.apply(r10, r1, []);
      r8[1] = r10;
      r6 = r6[16];
      r6 = Reflect.apply(r9, r1, [r6]);
      r6 = r6.useAttachmentScope;
      r10 = Reflect.apply(r6, r1, []);
      r8[2] = r10;
      r11 = r5[3];
      r6 = r11.useState;
      r2 = false;
      r6 = Reflect.apply(r6, r1, [r2]);
      r13 = r6;
      r9 = H.begin(r13);
      r6 = r13;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r6 = r9;
      r3 = r6 === r1;
      r6 = void 0;
      if (!(r3)) {
        r6 = r12;
      }
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
        r14 = r9;
        r4 = r14 === r1;
        r12 = void 0;
        r3 = r4;
        if (!(r4)) {
          r12 = r13;
          r3 = r4;
        }
      }
      r8[3] = r12;
      if (!(r3)) {
        H.close(r9, false);
      }
      r9 = r11.useState;
      r9 = Reflect.apply(r9, r1, [r2]);
      r14 = r9;
      r12 = H.begin(r14);
      r9 = r14;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r9 = r12;
      r2 = r9 === r1;
      r9 = void 0;
      if (!(r2)) {
        r9 = r13;
      }
      r8[4] = r9;
      r13 = void 0;
      if (!(r2)) {
        step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
        r15 = r12;
        r3 = r15 === r1;
        r13 = void 0;
        r2 = r3;
        if (!(r3)) {
          r13 = r14;
          r2 = r3;
        }
      }
      r8[5] = r13;
      if (!(r2)) {
        H.close(r12, false);
      }
      r12 = r11.useMemo;
      r7 = r7.props;
      r11 = [];
      r11[0] = r7;
      r7 = make24624(r8);
      r11 = Reflect.apply(r12, r1, [r7, r11]);
      r8[6] = r11;
      if (!(r6)) {
        r6 = r11.length;
        r0 = 0;
        if (!(r6 === r0)) {
          r6 = r5[9];
          r7 = r6.jsx;
          r5 = r5[6];
          r6 = r5.default;
          r5 = {changes: null, applying: null, onApplyFiles: null, onDismiss: null};
          r5.changes = r11;
          r5.applying = r9;
          r2 = null;
          r9 = void 0;
          if (!(r10 === r2)) {
            r9 = make24625(r8);
          }
          r5.onApplyFiles = r9;
          r8 = make24626(r8);
          r5.onDismiss = r8;
          r5 = Reflect.apply(r7, r1, [r6, r5]);
          return r5;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F13800 · renderNode
  function make13800(env) {
    return H.capture(function renderNode(arg1) {
      const value = env[9];
      const get_jsx = value.jsx;
      const value2 = env[18];
      const value3 = {node: null};
      value3.node = arg1;
      const get_key = arg1.key;
      return get_jsx(value2, value3, get_key);
    }, env);
  }

  // F13801 · renderInner
  function make13801(env) {
    return H.capture(function renderInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = arg1;
            r3 = r5.type;
            switch (r3) {
              case "row": block = 3196; break;
              case "col": block = 3144; break;
              case "grid": block = 3092; break;
              case "card": block = 3040; break;
              case "divider": block = 2988; break;
              case "spacer": block = 2936; break;
              case "hero": block = 2884; break;
              case "carousel": block = 2851; break;
              case "text": block = 2799; break;
              case "stat": block = 2747; break;
              case "badge": block = 2695; break;
              case "progress": block = 2643; break;
              case "list": block = 2591; break;
              case "keyvalue": block = 2539; break;
              case "timeline": block = 2487; break;
              case "callout": block = 2435; break;
              case "steps": block = 2383; break;
              case "grade": block = 2279; break;
              case "summary": block = 2175; break;
              case "suggested": block = 2142; break;
              case "code": block = 2090; break;
              case "diff": block = 2038; break;
              case "breadcrumb": block = 1986; break;
              case "file-tree": block = 1934; break;
              case "avatar": block = 1882; break;
              case "icon": block = 1830; break;
              case "blocks": block = 1778; break;
              case "json": block = 1726; break;
              case "arrow": block = 1674; break;
              case "chart": block = 1622; break;
              case "plot": block = 1570; break;
              case "table": block = 1518; break;
              case "button": block = 1466; break;
              case "link": block = 1414; break;
              case "copy": block = 1362; break;
              case "tabs": block = 1310; break;
              case "accordion": block = 1258; break;
              case "quiz": block = 1206; break;
              case "choices": block = 1154; break;
              case "input": block = 1102; break;
              case "select": block = 1050; break;
              case "checkbox": block = 998; break;
              case "switch": block = 946; break;
              case "slider": block = 894; break;
              case "textarea": block = 842; break;
              case "submit": block = 790; break;
              case "editor": block = 738; break;
              case "date-picker": block = 686; break;
              case "segmented-control": block = 634; break;
              case "popover": block = 582; break;
              case "image": block = 530; break;
              case "image-group": block = 478; break;
              case "compare": block = 445; break;
              case "audio": block = 393; break;
              case "video": block = 341; break;
              case "svg": block = 289; break;
              case "mermaid": block = 237; break;
              case "diagram": block = 185; break;
              case "echart": block = 133; break;
              case "scene3d": block = 81; break;
              case "entity-card": block = 29; break;
              default: block = 3248;
            }
            continue;
          case 29:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[29];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiEntityCard;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 81:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[33];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiScene3dWebgl;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 133:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[32];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiEchart;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 185:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[31];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiDiagram;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 237:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[30];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiMermaid;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 289:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[15];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiSvg;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 341:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[15];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiVideo;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 393:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[15];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiAudio;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 445:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[11];
            r3 = {node: null};
            r3.node = r5;
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 478:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[15];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiImageGroup;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 530:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[15];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiImage;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 582:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[29];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiPopover;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 634:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[28];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiSegmentedControl;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 686:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[28];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiDatePicker;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 738:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[28];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiEditor;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 790:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiSubmit;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 842:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiTextarea;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 894:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiSlider;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 946:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiSwitch;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 998:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiCheckbox;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1050:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiSelect;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1102:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiInput;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1154:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiChoices;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1206:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiQuiz;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1258:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiAccordion;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1310:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiTabs;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1362:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiCopy;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1414:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiLink;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1466:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[27];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiButton;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1518:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[26];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiTable;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1570:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[25];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiPlot;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1622:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[25];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiChart;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1674:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiArrow;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1726:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiJson;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1778:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiBlocks;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1830:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[24];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiIcon;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1882:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiAvatar;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1934:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiFileTree;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 1986:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiBreadcrumb;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2038:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiDiff;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2090:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiCode;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2142:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[13];
            r3 = {node: null};
            r3.node = r5;
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2175:
            r6 = r2[0];
            r4 = r2[1];
            r3 = r4[23];
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r3]);
            r7 = r3.learnSummaryOf;
            r3 = r5.props;
            r8 = Reflect.apply(r7, r0, [r3]);
            r1 = null;
            r3 = null;
            if (r8 === r1) { block = 2277; continue; }
            r4 = r4[23];
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.learnSummaryHasContent;
            r4 = Reflect.apply(r4, r0, [r8]);
            r3 = null;
            if (!r4) { block = 2277; continue; }
            r4 = r2[9];
            r7 = r4.jsx;
            r4 = r2[8];
            r6 = r4.default;
            r4 = {view: null};
            r4.view = r8;
            r3 = Reflect.apply(r7, r0, [r6, r4]);
          case 2277:
            return r3;
          case 2279:
            r6 = r2[0];
            r4 = r2[1];
            r3 = r4[22];
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r3]);
            r7 = r3.gradeViewOf;
            r3 = r5.props;
            r8 = Reflect.apply(r7, r0, [r3]);
            r1 = null;
            r3 = null;
            if (r8 === r1) { block = 2381; continue; }
            r4 = r4[22];
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.gradeViewHasContent;
            r4 = Reflect.apply(r4, r0, [r8]);
            r3 = null;
            if (!r4) { block = 2381; continue; }
            r4 = r2[9];
            r7 = r4.jsx;
            r4 = r2[7];
            r6 = r4.default;
            r4 = {view: null};
            r4.view = r8;
            r3 = Reflect.apply(r7, r0, [r6, r4]);
          case 2381:
            return r3;
          case 2383:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiSteps;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2435:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiCallout;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2487:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiTimeline;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2539:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiKeyValue;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2591:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiList;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2643:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiProgress;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2695:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiBadge;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2747:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiStat;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2799:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[21];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiText;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2851:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[16];
            r3 = {node: null};
            r3.node = r5;
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2884:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[20];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiHero;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2936:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[20];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiSpacer;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 2988:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[20];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiDivider;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 3040:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[20];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiCard;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 3092:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[20];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiGrid;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 3144:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[20];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiCol;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 3196:
            r3 = r2[9];
            r6 = r3.jsx;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[20];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GenuiRow;
            r3 = {node: null};
            r3.node = r5;
            r3 = Reflect.apply(r6, r0, [r4, r3]);
            return r3;
          case 3248:
            r3 = r2[9];
            r4 = r3.jsx;
            r3 = r2[19];
            r2 = {node: null};
            r2.node = r5;
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r3, r2]);
            return r2;
        }
      }
    }, env);
  }

  // F13802 · GenuiCarousel
  function make13802(env) {
    return H.capture(function GenuiCarousel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r4 = H.scope(env);
            r9 = r11[0];
            r8 = r11[1];
            r5 = r8[10];
            r2 = void 0;
            r5 = Reflect.apply(r9, r2, [r5]);
            r5 = r5.c;
            r0 = 24;
            r6 = Reflect.apply(r5, r2, [r0]);
            r5 = arg1;
            r12 = r5.node;
            r10 = r11[14];
            r4[0] = r10;
            r7 = r6[0];
            r5 = r12.props;
            r5 = r5.gap;
            if (!(r7 === r5)) { block = 78; continue; }
            r5 = r6[1];
            block = 134; continue;
          case 78:
            r7 = r8[14];
            r7 = Reflect.apply(r9, r2, [r7]);
            r13 = r7.asNumber;
            r7 = r12.props;
            r7 = r7.gap;
            r7 = Reflect.apply(r13, r2, [r7]);
            r13 = r12.props;
            r13 = r13.gap;
            r0 = 0;
            r6[r0] = r13;
            r0 = 1;
            r6[r0] = r7;
            r5 = r7;
          case 134:
            r13 = r6[2];
            r7 = r12.props;
            r7 = r7.itemWidth;
            if (!(r13 === r7)) { block = 159; continue; }
            r16 = r6[3];
            block = 227; continue;
          case 159:
            r7 = r8[14];
            r7 = Reflect.apply(r9, r2, [r7]);
            r13 = r7.asNumber;
            r7 = r12.props;
            r7 = r7.itemWidth;
            r7 = Reflect.apply(r13, r2, [r7]);
            r3 = null;
            if (!(r7 == r3)) { block = 199; continue; }
            r7 = 240;
          case 199:
            r13 = r12.props;
            r13 = r13.itemWidth;
            r0 = 2;
            r6[r0] = r13;
            r0 = 3;
            r6[r0] = r7;
            r16 = r7;
          case 227:
            r7 = globalThis;
            r14 = H.globalValue("Math");
            r13 = r14.max;
            r15 = H.globalValue("Math");
            r7 = r15.min;
            r0 = 320;
            r7 = Reflect.apply(r7, r15, [r0, r16]);
            r0 = 160;
            r7 = Reflect.apply(r13, r14, [r0, r7]);
            r4[1] = r7;
            r14 = r6[4];
            r13 = r12.props;
            r13 = r13.title;
            if (!(r14 === r13)) { block = 300; continue; }
            r13 = r6[5];
            block = 356; continue;
          case 300:
            r14 = r8[14];
            r14 = Reflect.apply(r9, r2, [r14]);
            r15 = r14.asString;
            r14 = r12.props;
            r14 = r14.title;
            r14 = Reflect.apply(r15, r2, [r14]);
            r15 = r12.props;
            r15 = r15.title;
            r0 = 4;
            r6[r0] = r15;
            r0 = 5;
            r6[r0] = r14;
            r13 = r14;
          case 356:
            r8 = r8[12];
            r8 = Reflect.apply(r9, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r14 = r8.colors;
            r8 = r6[6];
            if (!(r8 === r14)) { block = 401; continue; }
            r8 = r6[7];
            if (!(r8 === r13)) { block = 401; continue; }
            r8 = r6[8];
            block = 505; continue;
          case 401:
            r9 = null;
            if (!r13) { block = 481; continue; }
            r15 = r11[9];
            r17 = r15.jsx;
            r15 = r11[5];
            r16 = r15.default;
            r15 = {style: null, children: null};
            r18 = r11[23];
            r19 = r18.carouselTitle;
            r18 = [];
            r18[0] = r19;
            r19 = {color: null};
            r20 = r14.text;
            r19.color = r20;
            r18[1] = r19;
            r15.style = r18;
            r15.children = r13;
            r9 = Reflect.apply(r17, r2, [r16, r15]);
          case 481:
            r0 = 6;
            r6[r0] = r14;
            r0 = 7;
            r6[r0] = r13;
            r0 = 8;
            r6[r0] = r9;
            r8 = r9;
          case 505:
            r3 = null;
            if (!(r5 == r3)) { block = 514; continue; }
            r5 = 3;
          case 514:
            r0 = 4;
            r1 = r5 * r0;
            r5 = r6[9];
            if (!(r5 === r1)) { block = 535; continue; }
            r9 = r6[10];
            block = 562; continue;
          case 535:
            r5 = {columnGap: null};
            r5.columnGap = r1;
            r0 = 9;
            r6[r0] = r1;
            r0 = 10;
            r6[r0] = r5;
            r9 = r5;
          case 562:
            r13 = r6[11];
            r5 = r12.items;
            if (!(r13 === r5)) { block = 597; continue; }
            r5 = r6[12];
            if (!(r5 === r10)) { block = 597; continue; }
            r5 = r6[13];
            if (!(r5 === r7)) { block = 597; continue; }
            r5 = r6[14];
            block = 699; continue;
          case 597:
            r13 = r6[15];
            if (!(r13 === r10)) { block = 619; continue; }
            r13 = r6[16];
            if (!(r13 === r7)) { block = 619; continue; }
            r14 = r6[17];
            block = 648; continue;
          case 619:
            r4 = make24627(r4);
            r0 = 15;
            r6[r0] = r10;
            r0 = 16;
            r6[r0] = r7;
            r0 = 17;
            r6[r0] = r4;
            r14 = r4;
          case 648:
            r13 = r12.items;
            r4 = r13.map;
            r4 = Reflect.apply(r4, r13, [r14]);
            r12 = r12.items;
            r0 = 11;
            r6[r0] = r12;
            r0 = 12;
            r6[r0] = r10;
            r0 = 13;
            r6[r0] = r7;
            r0 = 14;
            r6[r0] = r4;
            r5 = r4;
          case 699:
            r4 = r6[18];
            if (!(r4 === r9)) { block = 721; continue; }
            r4 = r6[19];
            if (!(r4 === r5)) { block = 721; continue; }
            r7 = r6[20];
            block = 788; continue;
          case 721:
            r4 = r11[9];
            r12 = r4.jsx;
            r4 = r11[4];
            r10 = r4.ScrollView;
            r4 = {horizontal: true, showsHorizontalScrollIndicator: false, contentContainerStyle: null, children: null};
            r4.contentContainerStyle = r9;
            r4.children = r5;
            r4 = Reflect.apply(r12, r2, [r10, r4]);
            r0 = 18;
            r6[r0] = r9;
            r0 = 19;
            r6[r0] = r5;
            r0 = 20;
            r6[r0] = r4;
            r7 = r4;
          case 788:
            r4 = r6[21];
            if (!(r4 === r8)) { block = 810; continue; }
            r4 = r6[22];
            if (!(r4 === r7)) { block = 810; continue; }
            r4 = r6[23];
            block = 894; continue;
          case 810:
            r5 = r11[9];
            r10 = r5.jsxs;
            r5 = r11[4];
            r9 = r5.View;
            r5 = {style: null, children: null};
            r11 = r11[23];
            r11 = r11.carousel;
            r5.style = r11;
            r11 = [];
            r11[0] = r8;
            r11[1] = r7;
            r5.children = r11;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 21;
            r6[r0] = r8;
            r0 = 22;
            r6[r0] = r7;
            r0 = 23;
            r6[r0] = r5;
            r4 = r5;
          case 894:
            return r4;
        }
      }
    }, env);
  }

  // F13803 · whenMatches
  function make13803(env) {
    return H.capture(function whenMatches(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 638; continue; }
            if (!(typeof r5 === "object")) { block = 638; continue; }
            r3 = env;
            r8 = r3[0];
            r3 = r3[1];
            r4 = r3[14];
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r4]);
            r6 = r4.asString;
            r4 = r5.field;
            r4 = Reflect.apply(r6, r1, [r4]);
            r6 = r3[14];
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r6.asString;
            r6 = r5.op;
            r9 = Reflect.apply(r7, r1, [r6]);
            r2 = null;
            if (!(r9 == r2)) { block = 92; continue; }
            r9 = "eq";
          case 92:
            r7 = H.scope(null);
            r6 = r9.toLowerCase;
            r9 = Reflect.apply(r6, r9, []);
            r6 = r5.value;
            r7[0] = r6;
            if (r4) { block = 123; continue; }
            r2 = true;
            return r2;
          case 123:
            r5 = arg2;
            switch (r9) {
              case "eq": block = 578; break;
              case "neq": block = 572; break;
              case "in": block = 500; break;
              case "not-in": block = 425; break;
              case "gt": block = 323; break;
              case "gte": block = 323; break;
              case "lt": block = 323; break;
              case "lte": block = 323; break;
              case "empty": block = 268; break;
              case "not-empty": block = 210; break;
              case "checked": block = 144; break;
              default: block = 634;
            }
            continue;
          case 144:
            r4 = r3[14];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.asBool;
            r4 = Reflect.apply(r4, r1, [r5]);
            r2 = true;
            r4 = r4 === r2;
            if (r4) { block = 208; continue; }
            r10 = globalThis;
            r11 = H.globalValue("Array");
            r10 = r11.isArray;
            r10 = Reflect.apply(r10, r11, [r5]);
            if (!r10) { block = 205; continue; }
            r11 = r5.length;
            r0 = 0;
            r10 = r11 > r0;
          case 205:
            r4 = r10;
          case 208:
            return r4;
          case 210:
            r4 = r5 === r1;
            if (r4) { block = 225; continue; }
            r10 = "";
            r4 = r5 === r10;
          case 225:
            if (r4) { block = 263; continue; }
            r10 = globalThis;
            r11 = H.globalValue("Array");
            r10 = r11.isArray;
            r10 = Reflect.apply(r10, r11, [r5]);
            if (!r10) { block = 260; continue; }
            r11 = r5.length;
            r0 = 0;
            r10 = r11 === r0;
          case 260:
            r4 = r10;
          case 263:
            r2 = !r4;
            return r2;
          case 268:
            r4 = r5 === r1;
            if (r4) { block = 283; continue; }
            r10 = "";
            r4 = r5 === r10;
          case 283:
            if (r4) { block = 321; continue; }
            r10 = globalThis;
            r11 = H.globalValue("Array");
            r10 = r11.isArray;
            r10 = Reflect.apply(r10, r11, [r5]);
            if (!r10) { block = 318; continue; }
            r11 = r5.length;
            r0 = 0;
            r10 = r11 === r0;
          case 318:
            r4 = r10;
          case 321:
            return r4;
          case 323:
            r4 = r3[14];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.asNumber;
            r4 = Reflect.apply(r4, r1, [r5]);
            r3 = r3[14];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.asNumber;
            r3 = Reflect.apply(r3, r1, [r6]);
            if (r4 === r1) { block = 421; continue; }
            if (r3 === r1) { block = 421; continue; }
            r8 = "gt";
            if (r9 === r8) { block = 415; continue; }
            r8 = "gte";
            if (r9 === r8) { block = 409; continue; }
            r8 = "lt";
            if (r9 === r8) { block = 403; continue; }
            r1 = r4 <= r3;
            return r1;
          case 403:
            r1 = r4 < r3;
            return r1;
          case 409:
            r1 = r4 >= r3;
            return r1;
          case 415:
            r1 = r4 > r3;
            return r1;
          case 421:
            r1 = false;
            return r1;
          case 425:
            r4 = globalThis;
            r8 = H.globalValue("Array");
            r3 = r8.isArray;
            r3 = Reflect.apply(r3, r8, [r6]);
            if (!r3) { block = 495; continue; }
            r8 = H.globalValue("Array");
            r4 = r8.isArray;
            r4 = Reflect.apply(r4, r8, [r5]);
            if (r4) { block = 477; continue; }
            r4 = r6.includes;
            r4 = Reflect.apply(r4, r6, [r5]);
            block = 492; continue;
          case 477:
            r9 = r5.some;
            r8 = make24629(r7);
            r4 = Reflect.apply(r9, r5, [r8]);
          case 492:
            r3 = r4;
          case 495:
            r1 = !r3;
            return r1;
          case 500:
            r4 = globalThis;
            r8 = H.globalValue("Array");
            r3 = r8.isArray;
            r3 = Reflect.apply(r3, r8, [r6]);
            if (!r3) { block = 570; continue; }
            r8 = H.globalValue("Array");
            r4 = r8.isArray;
            r4 = Reflect.apply(r4, r8, [r5]);
            if (r4) { block = 552; continue; }
            r4 = r6.includes;
            r4 = Reflect.apply(r4, r6, [r5]);
            block = 567; continue;
          case 552:
            r8 = r5.some;
            r7 = make24628(r7);
            r4 = Reflect.apply(r8, r5, [r7]);
          case 567:
            r3 = r4;
          case 570:
            return r3;
          case 572:
            r1 = r5 !== r6;
            return r1;
          case 578:
            r3 = r5 === r6;
            if (r3) { block = 632; continue; }
            r4 = globalThis;
            r7 = H.globalValue("Array");
            r4 = r7.isArray;
            r4 = Reflect.apply(r4, r7, [r5]);
            if (!r4) { block = 618; continue; }
            r7 = r5.length;
            r0 = 1;
            r4 = r7 === r0;
          case 618:
            if (!r4) { block = 629; continue; }
            r5 = r5[0];
            r4 = r5 === r6;
          case 629:
            r3 = r4;
          case 632:
            return r3;
          case 634:
            r1 = true;
            return r1;
          case 638:
            r1 = true;
            return r1;
        }
      }
    }, env);
  }

  // F13804 · GenuiGate
  function make13804(env) {
    return H.capture(function GenuiGate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r6 = r4[0];
      r3 = r4[1];
      r5 = r3[10];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.c;
      r0 = 12;
      r5 = Reflect.apply(r5, r1, [r0]);
      r7 = arg1;
      r7 = r7.node;
      r8 = r3[34];
      r8 = Reflect.apply(r6, r1, [r8]);
      r8 = r8.useGenuiFields;
      r10 = Reflect.apply(r8, r1, []);
      r8 = r7.props;
      r8 = r8.when;
      if (r8) {
        if (!(!(typeof r8 === "object"))) {
          r3 = r3[14];
          r3 = Reflect.apply(r6, r1, [r3]);
          r6 = r3.asString;
          r3 = r8.field;
          r9 = Reflect.apply(r6, r1, [r3]);
          if (!(r9)) {
            r3 = r5[4];
            if (!(!(r3 === r7))) {
              r11 = r5[5];
            } else {
              r3 = r4[15];
              r3 = Reflect.apply(r3, r1, [r7]);
              r0 = 4;
              r5[r0] = r7;
              r0 = 5;
              r5[r0] = r3;
              r11 = r3;
            }
            r3 = r5[6];
            if (!(!(r3 === r11))) {
              r3 = r5[7];
            } else {
              r6 = r4[9];
              r13 = r6.jsx;
              r12 = r6.Fragment;
              r6 = {children: null};
              r6.children = r11;
              r6 = Reflect.apply(r13, r1, [r12, r6]);
              r0 = 6;
              r5[r0] = r11;
              r0 = 7;
              r5[r0] = r6;
              r3 = r6;
            }
            return r3;
          }
          r6 = r4[17];
          r3 = r10.get;
          r3 = Reflect.apply(r3, r10, [r9]);
          r3 = Reflect.apply(r6, r1, [r8, r3]);
          if (!(r3)) {
            r2 = null;
            return r2;
          }
          r3 = r5[8];
          if (!(!(r3 === r7))) {
            r8 = r5[9];
          } else {
            r3 = r4[15];
            r3 = Reflect.apply(r3, r1, [r7]);
            r0 = 8;
            r5[r0] = r7;
            r0 = 9;
            r5[r0] = r3;
            r8 = r3;
          }
          r3 = r5[10];
          if (!(!(r3 === r8))) {
            r3 = r5[11];
          } else {
            r6 = r4[9];
            r10 = r6.jsx;
            r9 = r6.Fragment;
            r6 = {children: null};
            r6.children = r8;
            r6 = Reflect.apply(r10, r1, [r9, r6]);
            r0 = 10;
            r5[r0] = r8;
            r0 = 11;
            r5[r0] = r6;
            r3 = r6;
          }
          return r3;
        }
      }
      r3 = r5[0];
      if (!(!(r3 === r7))) {
        r6 = r5[1];
      } else {
        r3 = r4[15];
        r3 = Reflect.apply(r3, r1, [r7]);
        r0 = 0;
        r5[r0] = r7;
        r0 = 1;
        r5[r0] = r3;
        r6 = r3;
      }
      r3 = r5[2];
      if (!(!(r3 === r6))) {
        r3 = r5[3];
      } else {
        r4 = r4[9];
        r8 = r4.jsx;
        r7 = r4.Fragment;
        r4 = {children: null};
        r4.children = r6;
        r4 = Reflect.apply(r8, r1, [r7, r4]);
        r0 = 2;
        r5[r0] = r6;
        r0 = 3;
        r5[r0] = r4;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F13805 · genuiBlockKey
  function make13805(env) {
    return H.capture(function genuiBlockKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r8 = r9.trim;
            r8 = Reflect.apply(r8, r9, []);
            r9 = r8.length;
            r3 = 0;
            r7 = r3 < r9;
            r4 = 31;
            r5 = 1;
            r1 = 0;
            r0 = 0;
            if (!r7) { block = 74; continue; }
          case 36:
            r9 = r8.charCodeAt;
            r9 = Reflect.apply(r9, r8, [r1]);
            r2 = r0 * r4;
            r9 = r2 + r9;
            r0 = r9 | 0;
            r1 = r1 + r5;
            r9 = r8.length;
            r3 = r0;
            if (r1 < r9) { block = 36; continue; }
          case 74:
            r12 = r8.length;
            r0 = r3 >>> 0;
            r8 = r0.toString;
            r3 = 36;
            r11 = Reflect.apply(r8, r0, [r3]);
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r10 = r8.concat;
            r9 = "-";
            r8 = "";
            r8 = Reflect.apply(r10, r8, [r12, r9, r11]);
            return r8;
        }
      }
    }, env);
  }

  // F13806 · UnsupportedNode
  function make13806(env) {
    return H.capture(function UnsupportedNode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = r3[0];
            r2 = r3[1];
            r4 = r2[10];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 13;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = arg1;
            r9 = r5.node;
            r5 = r2[11];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useT;
            r5 = Reflect.apply(r5, r1, []);
            r2 = r2[12];
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r7 = r2.colors;
            r6 = r4[0];
            r2 = r7.border;
            if (!(r6 === r2)) { block = 103; continue; }
            r6 = r4[1];
            block = 161; continue;
          case 103:
            r2 = r3[23];
            r8 = r2.unsupported;
            r2 = [];
            r2[0] = r8;
            r8 = {borderColor: null};
            r10 = r7.border;
            r8.borderColor = r10;
            r2[1] = r8;
            r8 = r7.border;
            r0 = 0;
            r4[r0] = r8;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 161:
            r8 = r4[2];
            r2 = r7.textMuted;
            if (!(r8 === r2)) { block = 180; continue; }
            r8 = r4[3];
            block = 239; continue;
          case 180:
            r2 = r3[23];
            r10 = r2.unsupportedText;
            r2 = [];
            r2[0] = r10;
            r10 = {color: null};
            r11 = r7.textMuted;
            r10.color = r11;
            r2[1] = r10;
            r7 = r7.textMuted;
            r0 = 2;
            r4[r0] = r7;
            r0 = 3;
            r4[r0] = r2;
            r8 = r2;
          case 239:
            r7 = r4[4];
            r2 = r9.type;
            if (!(r7 === r2)) { block = 266; continue; }
            r2 = r4[5];
            if (!(r2 === r5)) { block = 266; continue; }
            r7 = r4[6];
            block = 320; continue;
          case 266:
            r10 = {type: null};
            r2 = r9.type;
            r10.type = r2;
            r2 = "genui.unsupported";
            r2 = Reflect.apply(r5, r1, [r2, r10]);
            r9 = r9.type;
            r0 = 4;
            r4[r0] = r9;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r2;
            r7 = r2;
          case 320:
            r2 = r4[7];
            if (!(r2 === r8)) { block = 342; continue; }
            r2 = r4[8];
            if (!(r2 === r7)) { block = 342; continue; }
            r5 = r4[9];
            block = 404; continue;
          case 342:
            r2 = r3[9];
            r10 = r2.jsx;
            r2 = r3[5];
            r9 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r8;
            r2.children = r7;
            r2 = Reflect.apply(r10, r1, [r9, r2]);
            r0 = 7;
            r4[r0] = r8;
            r0 = 8;
            r4[r0] = r7;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 404:
            r2 = r4[10];
            if (!(r2 === r6)) { block = 426; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 426; continue; }
            r2 = r4[12];
            block = 488; continue;
          case 426:
            r7 = r3[9];
            r8 = r7.jsx;
            r3 = r3[4];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 10;
            r4[r0] = r6;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r3;
            r2 = r3;
          case 488:
            return r2;
        }
      }
    }, env);
  }

  // F13807 · GenuiSpecView
  function make13807(env) {
    return H.capture(function GenuiSpecView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r7 = arg1;
            r8 = r5[0];
            r4 = r5[1];
            r6 = r4[10];
            r1 = void 0;
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.c;
            r0 = 26;
            r6 = Reflect.apply(r6, r1, [r0]);
            r13 = r7.spec;
            r10 = r7.tail;
            r9 = r7.diagnostics;
            r7 = false;
            if (r10 === r1) { block = 65; continue; }
            r7 = r10;
          case 65:
            r14 = true;
            if (r9 === r1) { block = 74; continue; }
            r14 = r9;
          case 74:
            r9 = r4[11];
            r9 = Reflect.apply(r8, r1, [r9]);
            r9 = r9.useT;
            r12 = Reflect.apply(r9, r1, []);
            r9 = r4[12];
            r9 = Reflect.apply(r8, r1, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r1, []);
            r15 = r9.colors;
            r4 = r4[38];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.useBrand;
            r4 = Reflect.apply(r4, r1, []);
            r8 = globalThis;
            r8 = H.globalValue("Boolean");
            r4 = r4.backgroundUri;
            r10 = Reflect.apply(r8, r1, [r4]);
            r8 = r6[0];
            r4 = r13.gap;
            if (!(r8 === r4)) { block = 172; continue; }
            r9 = r6[1];
            block = 208; continue;
          case 172:
            r4 = {rowGap: null};
            r8 = r13.gap;
            r4.rowGap = r8;
            r8 = r13.gap;
            r0 = 0;
            r6[r0] = r8;
            r0 = 1;
            r6[r0] = r4;
            r9 = r4;
          case 208:
            r4 = r6[2];
            if (!(r4 === r15)) { block = 230; continue; }
            r4 = r6[3];
            if (!(r4 === r10)) { block = 230; continue; }
            r8 = r6[4];
            block = 308; continue;
          case 230:
            r4 = null;
            if (!r10) { block = 284; continue; }
            r11 = r5[23];
            r16 = r11.baseCard;
            r11 = [];
            r11[0] = r16;
            r16 = {backgroundColor: null, borderColor: null};
            r17 = r15.cardBg;
            r16.backgroundColor = r17;
            r17 = r15.border;
            r16.borderColor = r17;
            r11[1] = r16;
            r4 = r11;
          case 284:
            r0 = 2;
            r6[r0] = r15;
            r0 = 3;
            r6[r0] = r10;
            r0 = 4;
            r6[r0] = r4;
            r8 = r4;
          case 308:
            r4 = r6[5];
            if (!(r4 === r9)) { block = 330; continue; }
            r4 = r6[6];
            if (!(r4 === r8)) { block = 330; continue; }
            r11 = r6[7];
            block = 380; continue;
          case 330:
            r4 = r5[23];
            r10 = r4.root;
            r4 = [];
            r4[0] = r10;
            r4[1] = r9;
            r4[2] = r8;
            r0 = 5;
            r6[r0] = r9;
            r0 = 6;
            r6[r0] = r8;
            r0 = 7;
            r6[r0] = r4;
            r11 = r4;
          case 380:
            r4 = r6[8];
            if (!(r4 === r15)) { block = 407; continue; }
            r8 = r6[9];
            r4 = r13.title;
            if (!(r8 === r4)) { block = 407; continue; }
            r10 = r6[10];
            block = 526; continue;
          case 407:
            r8 = r13.title;
            r4 = null;
            if (!r8) { block = 497; continue; }
            r8 = r5[9];
            r16 = r8.jsx;
            r8 = r5[5];
            r9 = r8.default;
            r8 = {style: null, children: null};
            r17 = r5[23];
            r18 = r17.rootTitle;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r19 = r15.text;
            r18.color = r19;
            r17[1] = r18;
            r8.style = r17;
            r17 = r13.title;
            r8.children = r17;
            r4 = Reflect.apply(r16, r1, [r9, r8]);
          case 497:
            r0 = 8;
            r6[r0] = r15;
            r8 = r13.title;
            r0 = 9;
            r6[r0] = r8;
            r0 = 10;
            r6[r0] = r4;
            r10 = r4;
          case 526:
            r8 = r6[11];
            r4 = r13.items;
            if (!(r8 === r4)) { block = 545; continue; }
            r9 = r6[12];
            block = 586; continue;
          case 545:
            r16 = r13.items;
            r8 = r16.map;
            r4 = r5[21];
            r4 = Reflect.apply(r8, r16, [r4]);
            r8 = r13.items;
            r0 = 11;
            r6[r0] = r8;
            r0 = 12;
            r6[r0] = r4;
            r9 = r4;
          case 586:
            r4 = r6[13];
            if (!(r4 === r7)) { block = 600; continue; }
            r8 = r6[14];
            block = 643; continue;
          case 600:
            r4 = null;
            if (!r7) { block = 626; continue; }
            r16 = r5[9];
            r18 = r16.jsx;
            r17 = r5[22];
            r16 = {};
            r4 = Reflect.apply(r18, r1, [r17, r16]);
          case 626:
            r0 = 13;
            r6[r0] = r7;
            r0 = 14;
            r6[r0] = r4;
            r8 = r4;
          case 643:
            r4 = r6[15];
            if (!(r4 === r15)) { block = 690; continue; }
            r4 = r6[16];
            if (!(r4 === r14)) { block = 690; continue; }
            r7 = r6[17];
            r4 = r13.dropped;
            if (!(r7 === r4)) { block = 690; continue; }
            r4 = r6[18];
            if (!(r4 === r12)) { block = 690; continue; }
            r7 = r6[19];
            block = 857; continue;
          case 690:
            r4 = null;
            if (!r14) { block = 813; continue; }
            r16 = r13.dropped;
            r0 = 0;
            r3 = r16 > r0;
            r4 = null;
            if (!r3) { block = 813; continue; }
            r16 = r5[9];
            r18 = r16.jsx;
            r16 = r5[5];
            r17 = r16.default;
            r16 = {style: null, children: null};
            r19 = r5[23];
            r20 = r19.dropped;
            r19 = [];
            r19[0] = r20;
            r20 = {color: null};
            r21 = r15.textMuted;
            r20.color = r21;
            r19[1] = r20;
            r16.style = r19;
            r20 = {count: null};
            r19 = r13.dropped;
            r20.count = r19;
            r19 = "genui.dropped";
            r19 = Reflect.apply(r12, r1, [r19, r20]);
            r16.children = r19;
            r4 = Reflect.apply(r18, r1, [r17, r16]);
          case 813:
            r0 = 15;
            r6[r0] = r15;
            r0 = 16;
            r6[r0] = r14;
            r13 = r13.dropped;
            r0 = 17;
            r6[r0] = r13;
            r0 = 18;
            r6[r0] = r12;
            r0 = 19;
            r6[r0] = r4;
            r7 = r4;
          case 857:
            r4 = r6[20];
            if (!(r4 === r11)) { block = 903; continue; }
            r4 = r6[21];
            if (!(r4 === r10)) { block = 903; continue; }
            r4 = r6[22];
            if (!(r4 === r9)) { block = 903; continue; }
            r4 = r6[23];
            if (!(r4 === r8)) { block = 903; continue; }
            r4 = r6[24];
            if (!(r4 === r7)) { block = 903; continue; }
            r4 = r6[25];
            block = 1006; continue;
          case 903:
            r12 = r5[9];
            r13 = r12.jsxs;
            r5 = r5[4];
            r12 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r11;
            r14 = [];
            r14[0] = r10;
            r14[1] = r9;
            r14[2] = r8;
            r14[3] = r7;
            r5.children = r14;
            r5 = Reflect.apply(r13, r1, [r12, r5]);
            r0 = 20;
            r6[r0] = r11;
            r0 = 21;
            r6[r0] = r10;
            r0 = 22;
            r6[r0] = r9;
            r0 = 23;
            r6[r0] = r8;
            r0 = 24;
            r6[r0] = r7;
            r0 = 25;
            r6[r0] = r5;
            r4 = r5;
          case 1006:
            return r4;
        }
      }
    }, env);
  }

  // F13808 · _temp
  function make13808(env) {
    return H.capture(function _temp(arg1) {
      const value = env[9];
      const get_jsx = value.jsx;
      const value2 = env[3];
      const get_default = value2.default;
      const get_Fragment = get_default.Fragment;
      const value3 = {children: null};
      const get_jsx2 = value.jsx;
      const value4 = env[18];
      const value5 = {node: null};
      value5.node = arg1;
      const get_key = arg1.key;
      const value6 = get_jsx2(value4, value5, get_key);
      value3.children = value6;
      const get_key2 = arg1.key;
      return get_jsx(get_Fragment, value3, get_key2);
    }, env);
  }

  // F13809 · GenuiStreamingTail
  function make13809(env) {
    return H.capture(function GenuiStreamingTail() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r8 = env;
      r3 = r8[0];
      r2 = r8[1];
      r4 = r2[10];
      r1 = void 0;
      r4 = Reflect.apply(r3, r1, [r4]);
      r4 = r4.c;
      r0 = 2;
      r4 = Reflect.apply(r4, r1, [r0]);
      r2 = r2[12];
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = r2.useTheme;
      r2 = Reflect.apply(r2, r1, []);
      r5 = r2.colors;
      r3 = r4[0];
      r2 = r5.sunkenBg;
      if (!(!(r3 === r2))) {
        r2 = r4[1];
      } else {
        r3 = r8[9];
        r7 = r3.jsx;
        r3 = r8[4];
        r6 = r3.View;
        r3 = {style: null};
        r8 = r8[23];
        r9 = r8.tail;
        r8 = [];
        r8[0] = r9;
        r9 = {backgroundColor: null};
        r10 = r5.sunkenBg;
        r9.backgroundColor = r10;
        r8[1] = r9;
        r3.style = r8;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r5 = r5.sunkenBg;
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F13810 · GenuiFence
  function make13810(env) {
    return H.capture(function GenuiFence(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r10 = arg1;
            r17 = r11[0];
            r14 = r11[1];
            r12 = r14[10];
            r8 = void 0;
            r12 = Reflect.apply(r17, r8, [r12]);
            r12 = r12.c;
            r4 = 31;
            r12 = Reflect.apply(r12, r8, [r4]);
            r19 = r10.source;
            r13 = r10.fallback;
            r10 = r10.settled;
            r16 = true;
            if (r10 === r8) { block = 64; continue; }
            r16 = r10;
          case 64:
            r10 = r14[37];
            r10 = Reflect.apply(r17, r8, [r10]);
            r10 = r10.useGenuiActions;
            r10 = Reflect.apply(r10, r8, []);
            r15 = r12[0];
            if (!(r15 === r19)) { block = 97; continue; }
            r18 = r12[1];
            block = 178; continue;
          case 97:
            r15 = r19.trim;
            r15 = Reflect.apply(r15, r19, []);
            r20 = r15.length;
            r2 = 2;
            r7 = r20 < r2;
            if (r7) { block = 133; continue; }
            r21 = r15[0];
            r20 = "{";
            r7 = r21 !== r20;
          case 133:
            if (r7) { block = 162; continue; }
            r20 = r15.length;
            r2 = 1;
            r2 = r20 - r2;
            r20 = r15[r2];
            r15 = "}";
            r7 = r20 !== r15;
          case 162:
            r2 = 0;
            r12[r2] = r19;
            r2 = 1;
            r12[r2] = r7;
            r18 = r7;
          case 178:
            r15 = r12[2];
            if (!(r15 === r18)) { block = 208; continue; }
            r15 = r12[3];
            if (!(r15 === r16)) { block = 208; continue; }
            r15 = r12[4];
            if (!(r15 === r19)) { block = 208; continue; }
            r20 = r12[5];
            block = 275; continue;
          case 208:
            r15 = null;
            if (r18) { block = 244; continue; }
            r21 = r14[14];
            r21 = Reflect.apply(r17, r8, [r21]);
            r22 = r21.parseGenuiSpec;
            r21 = {settled: null};
            r21.settled = r16;
            r15 = Reflect.apply(r22, r8, [r19, r21]);
          case 244:
            r2 = 2;
            r12[r2] = r18;
            r2 = 3;
            r12[r2] = r16;
            r2 = 4;
            r12[r2] = r19;
            r2 = 5;
            r12[r2] = r15;
            r20 = r15;
          case 275:
            r15 = r12[6];
            if (!(r15 === r20)) { block = 305; continue; }
            r15 = r12[7];
            if (!(r15 === r16)) { block = 305; continue; }
            r15 = r12[8];
            if (!(r15 === r19)) { block = 305; continue; }
            r21 = r12[9];
            block = 377; continue;
          case 305:
            r7 = null;
            r15 = null;
            if (r16) { block = 346; continue; }
            if (r20 === r7) { block = 326; continue; }
            r18 = r20.ok;
            r15 = null;
            if (r18) { block = 346; continue; }
          case 326:
            r18 = r14[39];
            r18 = Reflect.apply(r17, r8, [r18]);
            r18 = r18.parseGenuiPartial;
            r15 = Reflect.apply(r18, r8, [r19]);
          case 346:
            r2 = 6;
            r12[r2] = r20;
            r2 = 7;
            r12[r2] = r16;
            r2 = 8;
            r12[r2] = r19;
            r2 = 9;
            r12[r2] = r15;
            r21 = r15;
          case 377:
            r7 = null;
            r16 = null;
            if (r21 === r7) { block = 632; continue; }
            r15 = r12[10];
            if (!(r15 === r21)) { block = 405; continue; }
            r15 = r12[11];
            block = 629; continue;
          case 405:
            r18 = r14[39];
            r18 = Reflect.apply(r17, r8, [r18]);
            r18 = r18.partialFenceText;
            r24 = Reflect.apply(r18, r8, [r21]);
            r18 = r14[14];
            r18 = Reflect.apply(r17, r8, [r18]);
            r18 = r18.parseGenuiSpec;
            r23 = Reflect.apply(r18, r8, [r24]);
            r22 = r23.ok;
            r18 = null;
            if (!r22) { block = 612; continue; }
            r22 = {spec: null, key: null, tail: null, diagnostics: false};
            r23 = r23.spec;
            r22.spec = r23;
            r23 = r24.trim;
            r23 = Reflect.apply(r23, r24, []);
            r24 = r23.length;
            r2 = 0;
            r9 = r2 < r24;
            r5 = 1;
            r1 = 0;
            r0 = 0;
            if (!r9) { block = 546; continue; }
          case 508:
            r24 = r23.charCodeAt;
            r24 = Reflect.apply(r24, r23, [r1]);
            r3 = r0 * r4;
            r24 = r3 + r24;
            r0 = r24 | 0;
            r1 = r1 + r5;
            r24 = r23.length;
            r2 = r0;
            if (r1 < r24) { block = 508; continue; }
          case 546:
            r27 = r23.length;
            r0 = r2 >>> 0;
            r23 = r0.toString;
            r2 = 36;
            r26 = Reflect.apply(r23, r0, [r2]);
            r23 = globalThis;
            r23 = H.globalValue("HermesInternal");
            r25 = r23.concat;
            r24 = "-";
            r23 = "";
            r23 = Reflect.apply(r25, r23, [r27, r24, r26]);
            r22.key = r23;
            r23 = r21.tail;
            r22.tail = r23;
            r18 = r22;
          case 612:
            r2 = 10;
            r12[r2] = r21;
            r2 = 11;
            r12[r2] = r18;
            r15 = r18;
          case 629:
            r16 = r15;
          case 632:
            r15 = r12[12];
            if (!(r15 === r20)) { block = 665; continue; }
            r15 = r12[13];
            if (!(r15 === r19)) { block = 665; continue; }
            r15 = r12[14];
            if (!(r15 === r16)) { block = 665; continue; }
            r18 = r12[15];
            block = 863; continue;
          case 665:
            r15 = r16;
            if (!r20) { block = 832; continue; }
            r21 = r20.ok;
            r15 = r16;
            if (!r21) { block = 832; continue; }
            r21 = {spec: null, key: null, tail: false, diagnostics: true};
            r22 = r20.spec;
            r21.spec = r22;
            r22 = r19.trim;
            r22 = Reflect.apply(r22, r19, []);
            r23 = r22.length;
            r2 = 0;
            r9 = r2 < r23;
            r5 = 1;
            r1 = 0;
            r0 = 0;
            if (!r9) { block = 776; continue; }
          case 738:
            r23 = r22.charCodeAt;
            r23 = Reflect.apply(r23, r22, [r1]);
            r3 = r0 * r4;
            r23 = r3 + r23;
            r0 = r23 | 0;
            r1 = r1 + r5;
            r23 = r22.length;
            r2 = r0;
            if (r1 < r23) { block = 738; continue; }
          case 776:
            r26 = r22.length;
            r0 = r2 >>> 0;
            r22 = r0.toString;
            r2 = 36;
            r25 = Reflect.apply(r22, r0, [r2]);
            r22 = globalThis;
            r22 = H.globalValue("HermesInternal");
            r24 = r22.concat;
            r23 = "-";
            r22 = "";
            r22 = Reflect.apply(r24, r22, [r26, r23, r25]);
            r21.key = r22;
            r15 = r21;
          case 832:
            r2 = 12;
            r12[r2] = r20;
            r2 = 13;
            r12[r2] = r19;
            r2 = 14;
            r12[r2] = r16;
            r2 = 15;
            r12[r2] = r15;
            r18 = r15;
          case 863:
            if (r18 === r7) { block = 1405; continue; }
            r15 = r10;
            if (!(r15 == r7)) { block = 879; continue; }
            r15 = null;
          case 879:
            r16 = r12[18];
            r10 = r18.diagnostics;
            if (!(r16 === r10)) { block = 930; continue; }
            r16 = r12[19];
            r10 = r18.spec;
            if (!(r16 === r10)) { block = 930; continue; }
            r16 = r12[20];
            r10 = r18.tail;
            if (!(r16 === r10)) { block = 930; continue; }
            r16 = r12[21];
            block = 1082; continue;
          case 930:
            r21 = r11[9];
            r20 = r21.jsx;
            r10 = r14[35];
            r10 = Reflect.apply(r17, r8, [r10]);
            r19 = r10.GenuiRenderProvider;
            r10 = {render: null, children: null};
            r22 = r11[14];
            r10.render = r22;
            r23 = r21.jsx;
            r22 = r11[20];
            r21 = {spec: null, tail: null, diagnostics: null};
            r24 = r18.spec;
            r21.spec = r24;
            r24 = r18.tail;
            r21.tail = r24;
            r24 = r18.diagnostics;
            r21.diagnostics = r24;
            r21 = Reflect.apply(r23, r8, [r22, r21]);
            r10.children = r21;
            r10 = Reflect.apply(r20, r8, [r19, r10]);
            r19 = r18.diagnostics;
            r2 = 18;
            r12[r2] = r19;
            r19 = r18.spec;
            r2 = 19;
            r12[r2] = r19;
            r19 = r18.tail;
            r2 = 20;
            r12[r2] = r19;
            r2 = 21;
            r12[r2] = r10;
            r16 = r10;
          case 1082:
            r10 = r12[22];
            if (!(r10 === r16)) { block = 1116; continue; }
            r19 = r12[23];
            r10 = r18.spec;
            r10 = r10.computed;
            if (!(r19 === r10)) { block = 1116; continue; }
            r19 = r12[24];
            block = 1208; continue;
          case 1116:
            r10 = r11[9];
            r21 = r10.jsx;
            r10 = r14[36];
            r10 = Reflect.apply(r17, r8, [r10]);
            r20 = r10.GenuiComputedProvider;
            r10 = {raw: null, children: null};
            r22 = r18.spec;
            r22 = r22.computed;
            r10.raw = r22;
            r10.children = r16;
            r10 = Reflect.apply(r21, r8, [r20, r10]);
            r2 = 22;
            r12[r2] = r16;
            r16 = r18.spec;
            r16 = r16.computed;
            r2 = 23;
            r12[r2] = r16;
            r2 = 24;
            r12[r2] = r10;
            r19 = r10;
          case 1208:
            r10 = r12[25];
            if (!(r10 === r19)) { block = 1235; continue; }
            r16 = r12[26];
            r10 = r18.key;
            if (!(r16 === r10)) { block = 1235; continue; }
            r16 = r12[27];
            block = 1313; continue;
          case 1235:
            r10 = r11[9];
            r21 = r10.jsx;
            r10 = r14[34];
            r10 = Reflect.apply(r17, r8, [r10]);
            r20 = r10.GenuiFieldsProvider;
            r10 = {storageKey: null, children: null};
            r22 = r18.key;
            r10.storageKey = r22;
            r10.children = r19;
            r10 = Reflect.apply(r21, r8, [r20, r10]);
            r2 = 25;
            r12[r2] = r19;
            r18 = r18.key;
            r2 = 26;
            r12[r2] = r18;
            r2 = 27;
            r12[r2] = r10;
            r16 = r10;
          case 1313:
            r10 = r12[28];
            if (!(r10 === r16)) { block = 1335; continue; }
            r10 = r12[29];
            if (!(r10 === r15)) { block = 1335; continue; }
            r10 = r12[30];
            block = 1403; continue;
          case 1335:
            r18 = r11[9];
            r18 = r18.jsx;
            r14 = r14[37];
            r14 = Reflect.apply(r17, r8, [r14]);
            r17 = r14.GenuiActionProvider;
            r14 = {value: null, children: null};
            r14.value = r15;
            r14.children = r16;
            r14 = Reflect.apply(r18, r8, [r17, r14]);
            r2 = 28;
            r12[r2] = r16;
            r2 = 29;
            r12[r2] = r15;
            r2 = 30;
            r12[r2] = r14;
            r10 = r14;
          case 1403:
            return r10;
          case 1405:
            r10 = r12[16];
            if (!(r10 === r13)) { block = 1419; continue; }
            r10 = r12[17];
            block = 1466; continue;
          case 1419:
            r11 = r11[9];
            r15 = r11.jsx;
            r14 = r11.Fragment;
            r11 = {children: null};
            r11.children = r13;
            r11 = Reflect.apply(r15, r8, [r14, r11]);
            r2 = 16;
            r12[r2] = r13;
            r2 = 17;
            r12[r2] = r11;
            r10 = r11;
          case 1466:
            return r10;
        }
      }
    }, env);
  }

  // F13811 · GenUIImpl
  function make13811(env) {
    return H.capture(function GenUIImpl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r10 = arg1;
            r15 = r16[0];
            r11 = r16[1];
            r12 = r11[10];
            r8 = void 0;
            r12 = Reflect.apply(r15, r8, [r12]);
            r12 = r12.c;
            r2 = 15;
            r12 = Reflect.apply(r12, r8, [r2]);
            r13 = r10.source;
            r14 = r10.actions;
            r10 = r12[0];
            if (!(r10 === r13)) { block = 63; continue; }
            r10 = r12[1];
            block = 169; continue;
          case 63:
            r17 = r13.trim;
            r17 = Reflect.apply(r17, r13, []);
            r18 = r17.length;
            r2 = 2;
            r7 = r18 < r2;
            if (r7) { block = 99; continue; }
            r19 = r17[0];
            r18 = "{";
            r7 = r19 !== r18;
          case 99:
            if (r7) { block = 128; continue; }
            r18 = r17.length;
            r2 = 1;
            r2 = r18 - r2;
            r18 = r17[r2];
            r17 = "}";
            r7 = r18 !== r17;
          case 128:
            r17 = null;
            if (r7) { block = 153; continue; }
            r18 = r11[14];
            r18 = Reflect.apply(r15, r8, [r18]);
            r18 = r18.parseGenuiSpec;
            r17 = Reflect.apply(r18, r8, [r13]);
          case 153:
            r2 = 0;
            r12[r2] = r13;
            r2 = 1;
            r12[r2] = r17;
            r10 = r17;
          case 169:
            if (!r10) { block = 180; continue; }
            r17 = r10.ok;
            if (r17) { block = 184; continue; }
          case 180:
            r7 = null;
            return r7;
          case 184:
            r19 = r10.spec;
            r7 = null;
            if (!(r14 == r7)) { block = 198; continue; }
            r14 = null;
          case 198:
            r10 = r12[2];
            if (!(r10 === r13)) { block = 215; continue; }
            r18 = r12[3];
            block = 352; continue;
          case 215:
            r10 = r13.trim;
            r10 = Reflect.apply(r10, r13, []);
            r17 = r10.length;
            r2 = 0;
            r7 = r2 < r17;
            r4 = 31;
            r5 = 1;
            r1 = 0;
            r0 = 0;
            if (!r7) { block = 286; continue; }
          case 248:
            r17 = r10.charCodeAt;
            r17 = Reflect.apply(r17, r10, [r1]);
            r3 = r0 * r4;
            r17 = r3 + r17;
            r0 = r17 | 0;
            r1 = r1 + r5;
            r17 = r10.length;
            r2 = r0;
            if (r1 < r17) { block = 248; continue; }
          case 286:
            r22 = r10.length;
            r0 = r2 >>> 0;
            r10 = r0.toString;
            r2 = 36;
            r21 = Reflect.apply(r10, r0, [r2]);
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r20 = r10.concat;
            r17 = "-";
            r10 = "";
            r10 = Reflect.apply(r20, r10, [r22, r17, r21]);
            r2 = 2;
            r12[r2] = r13;
            r2 = 3;
            r12[r2] = r10;
            r18 = r10;
          case 352:
            r10 = r12[4];
            if (!(r10 === r19)) { block = 366; continue; }
            r13 = r12[5];
            block = 456; continue;
          case 366:
            r21 = r16[9];
            r20 = r21.jsx;
            r10 = r11[35];
            r10 = Reflect.apply(r15, r8, [r10]);
            r17 = r10.GenuiRenderProvider;
            r10 = {render: null, children: null};
            r22 = r16[14];
            r10.render = r22;
            r23 = r21.jsx;
            r22 = r16[20];
            r21 = {spec: null};
            r21.spec = r19;
            r21 = Reflect.apply(r23, r8, [r22, r21]);
            r10.children = r21;
            r10 = Reflect.apply(r20, r8, [r17, r10]);
            r2 = 4;
            r12[r2] = r19;
            r2 = 5;
            r12[r2] = r10;
            r13 = r10;
          case 456:
            r17 = r12[6];
            r10 = r19.computed;
            if (!(r17 === r10)) { block = 484; continue; }
            r10 = r12[7];
            if (!(r10 === r13)) { block = 484; continue; }
            r17 = r12[8];
            block = 564; continue;
          case 484:
            r10 = r16[9];
            r21 = r10.jsx;
            r10 = r11[36];
            r10 = Reflect.apply(r15, r8, [r10]);
            r20 = r10.GenuiComputedProvider;
            r10 = {raw: null, children: null};
            r22 = r19.computed;
            r10.raw = r22;
            r10.children = r13;
            r10 = Reflect.apply(r21, r8, [r20, r10]);
            r19 = r19.computed;
            r2 = 6;
            r12[r2] = r19;
            r2 = 7;
            r12[r2] = r13;
            r2 = 8;
            r12[r2] = r10;
            r17 = r10;
          case 564:
            r10 = r12[9];
            if (!(r10 === r18)) { block = 586; continue; }
            r10 = r12[10];
            if (!(r10 === r17)) { block = 586; continue; }
            r13 = r12[11];
            block = 654; continue;
          case 586:
            r10 = r16[9];
            r20 = r10.jsx;
            r10 = r11[34];
            r10 = Reflect.apply(r15, r8, [r10]);
            r19 = r10.GenuiFieldsProvider;
            r10 = {storageKey: null, children: null};
            r10.storageKey = r18;
            r10.children = r17;
            r10 = Reflect.apply(r20, r8, [r19, r10]);
            r2 = 9;
            r12[r2] = r18;
            r2 = 10;
            r12[r2] = r17;
            r2 = 11;
            r12[r2] = r10;
            r13 = r10;
          case 654:
            r10 = r12[12];
            if (!(r10 === r14)) { block = 676; continue; }
            r10 = r12[13];
            if (!(r10 === r13)) { block = 676; continue; }
            r10 = r12[14];
            block = 744; continue;
          case 676:
            r16 = r16[9];
            r16 = r16.jsx;
            r11 = r11[37];
            r11 = Reflect.apply(r15, r8, [r11]);
            r15 = r11.GenuiActionProvider;
            r11 = {value: null, children: null};
            r11.value = r14;
            r11.children = r13;
            r11 = Reflect.apply(r16, r8, [r15, r11]);
            r2 = 12;
            r12[r2] = r14;
            r2 = 13;
            r12[r2] = r13;
            r2 = 14;
            r12[r2] = r11;
            r10 = r11;
          case 744:
            return r10;
        }
      }
    }, env);
  }

  // F24623 · _t
  function make24623(env) {
    return H.capture(function _t(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r14 = env;
      r12 = arg1;
      r6 = arg2;
      r1 = env.p;
      r10 = r1[9];
      r4 = r10.jsxs;
      r5 = r1[4];
      r3 = r5.View;
      r2 = {style: null, children: null};
      r13 = r1[23];
      r7 = r13.compareRow;
      r2.style = r7;
      r8 = r10.jsx;
      r9 = r1[5];
      r7 = r9.default;
      r1 = {style: null, children: null};
      r15 = r13.compareRowLabel;
      r11 = [];
      r11[0] = r15;
      r16 = {color: null};
      r15 = r14[0];
      r17 = r15.textSecondary;
      r16.color = r17;
      r11[1] = r16;
      r1.style = r11;
      r11 = r12.label;
      if (!(r11)) {
        r14 = r14[1];
        r11 = r14[r6];
      }
      if (!(r11)) {
        r11 = "";
      }
      r1.children = r11;
      r0 = void 0;
      r7 = Reflect.apply(r8, r0, [r7, r1]);
      r1 = [];
      r1[0] = r7;
      r8 = r10.jsx;
      r7 = r5.View;
      r5 = {style: null, children: null};
      r14 = r13.compareRowBox;
      r11 = [];
      r11[0] = r14;
      r14 = {borderColor: null, backgroundColor: null};
      r16 = r15.border;
      r14.borderColor = r16;
      r16 = r15.innerBlockBg;
      r14.backgroundColor = r16;
      r11[1] = r14;
      r5.style = r11;
      r11 = r10.jsx;
      r10 = r9.default;
      r9 = {style: null, children: null};
      r14 = r13.compareRowText;
      r13 = [];
      r13[0] = r14;
      r14 = {color: null};
      r15 = r15.text;
      r14.color = r15;
      r13[1] = r14;
      r9.style = r13;
      r12 = r12.text;
      r9.children = r12;
      r9 = Reflect.apply(r11, r0, [r10, r9]);
      r5.children = r9;
      r5 = Reflect.apply(r8, r0, [r7, r5]);
      r1[1] = r5;
      r2.children = r1;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "";
      r1 = Reflect.apply(r5, r1, [r6]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F24624
  function make24624(env) {
    return H.capture(function fn24624() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_suggestedChangesFromProps = value4.suggestedChangesFromProps;
      const value5 = env[0];
      const get_props = value5.props;
      return get_suggestedChangesFromProps(get_props);
    }, env);
  }

  // F24625 · apply
  function make24625(env) {
    return H.capture(function apply(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = H.scope(env);
      r4 = arg1;
      r3[0] = r4;
      r4 = r4.length;
      r0 = 0;
      if (!(r4 === r0)) {
        r4 = env;
        r5 = r4[2];
        r1 = null;
        if (!(r5 === r1)) {
          r5 = r4[4];
          if (!(r5)) {
            r4 = r4[5];
            r2 = true;
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r2]);
            r4 = env.p;
            r4 = r4[2];
            r4 = r4.default;
            r3 = make32838(r3);
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = Reflect.apply(r3, r1, []);
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24626 · onDismiss
  function make24626(env) {
    return H.capture(function onDismiss() {
      const value = env[3];
      return value(true);
    }, env);
  }

  // F24627 · _t2
  function make24627(env) {
    return H.capture(function _t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r5 = env.p;
      r6 = r5[9];
      r4 = r6.jsx;
      r2 = r5[4];
      r3 = r2.View;
      r2 = {style: null, children: null};
      r7 = {width: null};
      r8 = r1[1];
      r7.width = r8;
      r2.style = r7;
      r1 = r1[0];
      if (!(typeof r1 === "function")) {
        r11 = "Trying to call a non-function";
        r1 = H.invalid(r11);
      }
      r1 = arg1;
      r8 = r6.jsx;
      r7 = r5[18];
      r6 = {node: null};
      r6.node = r1;
      r5 = r1.key;
      r0 = void 0;
      r5 = Reflect.apply(r8, r0, [r7, r6, r5]);
      r2.children = r5;
      r1 = r1.key;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F24628
  function make24628(env) {
    return H.capture(function fn24628(arg1) {
      const value = env[0];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F24629
  function make24629(env) {
    return H.capture(function fn24629(arg1) {
      const value = env[0];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F32838
  function make32838(env) {
    return H.capture(function fn32838() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37038(scope));
    }, env);
  }

  // F37038 · ?anon_0_
  function make37038(env) {
    return H.capture(function fn37038() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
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
              if (r0 === r4) { block = 1054; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = true;
              r15 = void 0;
              r14 = ", ";
              r13 = "notes.write.saved";
              r12 = false;
              r11 = env.p;
              r10 = globalThis;
              r9 = r11.p;
              r8 = "ok";
              if (r18 === r7) { block = 1020; continue; }
            case 71:
              handler = 972;
              r2 = r4;
              r1[7] = r4;
              r18 = r1[6];
              if (r17 === r18) { block = 455; continue; }
              if (r5 === r18) { block = 425; continue; }
              if (r4 === r18) { block = 405; continue; }
              if (r3 === r5) { block = 396; continue; }
              if (r3 === r4) { block = 345; continue; }
              r18 = r1[2];
              r18[3] = r0;
              r18 = r18[3];
              r18 = r18.kind;
              if (!(r18 === r8)) { block = 191; continue; }
              r18 = r1[2];
              r21 = r1[3];
              r20 = r18[1];
              r19 = r20.push;
              r21 = r21.p.p;
              r21 = r21[12];
              r18 = r18[2];
              r18 = r18.path;
              r18 = Reflect.apply(r21, r15, [r18]);
              r18 = Reflect.apply(r19, r20, [r18]);
              r1[5] = r5;
              block = 577; continue;
            case 191:
              handler = 972;
              r20 = r1[2];
              r21 = r1[3];
              r22 = r21.p.p;
              r19 = r22[0];
              r18 = r22[1];
              r18 = r18[19];
              r18 = Reflect.apply(r19, r15, [r18]);
              r19 = r18.showToast;
              r18 = {text: null, tone: "warn"};
              r21 = r21.p;
              r21 = r21[1];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[18];
              r22 = Reflect.apply(r23, r15, [r22]);
              r22 = r22.writeBodyErrorKey;
              r20 = r20[3];
              r20 = r20.code;
              r20 = Reflect.apply(r22, r15, [r20]);
              r20 = Reflect.apply(r21, r15, [r20]);
              r18.text = r20;
              r18 = Reflect.apply(r19, r15, [r18]);
              r1[5] = r5;
              r18 = r1[0];
              H.close(r18, false);
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[5];
              r18 = Reflect.apply(r18, r15, [r12]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 345:
              handler = 972;
              r1[5] = r5;
              r18 = r1[0];
              H.close(r18, false);
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[5];
              r18 = Reflect.apply(r18, r15, [r12]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 396:
              handler = 972;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 405:
              handler = 972;
              r18 = r1[4];
              r6 = r18;
              r1[5] = r5;
              r19 = r1[0];
              H.close(r19, true);
              throw r18;
            case 425:
              handler = 972;
              r19 = r1[3];
              r18 = r1[4];
              r6 = r18;
              r1[5] = r17;
              r19 = r19.p;
              r19 = r19[5];
              r19 = Reflect.apply(r19, r15, [r12]);
              throw r18;
            case 455:
              handler = 972;
              if (r3 === r5) { block = 963; continue; }
              if (r3 === r4) { block = 944; continue; }
              r1[3] = r11;
              r19 = H.scope(null);
              r1[2] = r19;
              r19[0] = r15;
              r19[1] = r15;
              r19[2] = r15;
              r19[3] = r15;
              r21 = H.globalValue("Map");
              r22 = r9[6];
              r20 = r22.map;
              r18 = make38455(r15);
              r32 = Reflect.apply(r20, r22, [r18]);
              r20 = void 0;
              r33 = r20;
              r18 = Reflect.construct(r21, [r32]);
              r18 = H.isObject(r18) ? r18 : r20;
              r19[0] = r18;
              r1[5] = r5;
              r18 = [];
              r19[1] = r18;
              r18 = r11[0];
              r1[1] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[1] = r19;
              r1[0] = r18;
            case 577:
              handler = 972;
              r19 = r1[1];
              r18 = r1[0];
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r1[0] = r18;
              if (r18 === r15) { block = 808; continue; }
              r18 = r1[2];
              r19 = r1[3];
              r1[5] = r4;
              r18[2] = r20;
              r21 = r19.p.p;
              r22 = r21[0];
              r20 = r21[1];
              r20 = r20[18];
              r20 = Reflect.apply(r22, r15, [r20]);
              r20 = r20.requestWriteBody;
              r19 = r19.p;
              r22 = r19[2];
              r19 = r22.api;
              r24 = r21[0];
              r23 = r21[1];
              r23 = r23[18];
              r23 = Reflect.apply(r24, r15, [r23]);
              r25 = r23.writeBodyRequestOf;
              r24 = r22.sessionId;
              r22 = r18[2];
              r31 = r22.path;
              r22 = r18[2];
              r30 = r22.text;
              r26 = r21[0];
              r21 = r21[1];
              r21 = r21[17];
              r21 = Reflect.apply(r26, r15, [r21]);
              r26 = r21.suggestedFormatOfPath;
              r21 = r18[2];
              r21 = r21.path;
              r29 = Reflect.apply(r26, r15, [r21]);
              r27 = r18[0];
              r26 = r27.get;
              r18 = r18[2];
              r18 = r18.path;
              r18 = Reflect.apply(r26, r27, [r18]);
              r28 = r18 === r16;
              r33 = void 0;
              r32 = r24;
              r18 = Reflect.apply(r25, r33, [r32, r31, r30, r29, r28]);
              r19 = Reflect.apply(r20, r15, [r19, r18]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 808:
              handler = 972;
              r22 = r1[2];
              r18 = r1[3];
              r20 = r18.p;
              r19 = r20[3];
              r19 = Reflect.apply(r19, r15, [r16]);
              r18 = r18.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[19];
              r18 = Reflect.apply(r19, r15, [r18]);
              r19 = r18.showToast;
              r18 = {text: null};
              r21 = r20[1];
              r20 = {name: null};
              r23 = r22[1];
              r22 = r23.join;
              r22 = Reflect.apply(r22, r23, [r14]);
              r20.name = r22;
              r20 = Reflect.apply(r21, r15, [r13, r20]);
              r18.text = r20;
              r18 = Reflect.apply(r19, r15, [r18]);
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[5];
              r18 = Reflect.apply(r18, r15, [r12]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 944:
              handler = 972;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 963:
              handler = 972;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 972:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[4] = r18;
              r18 = r1[5];
              if (r17 === r18) { block = 1011; continue; }
              if (r5 === r18) { block = 1002; continue; }
              r1[6] = r4;
              block = 71; continue;
            case 1002:
              handler = -1;
              r1[6] = r5;
              block = 71; continue;
            case 1011:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1020:
              handler = -1;
              if (r3 === r5) { block = 1052; continue; }
              if (r3 === r4) { block = 1040; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1040:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1052:
              handler = -1;
              throw r0;
            case 1054:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38455
  function make38455(env) {
    return H.capture(function fn38455(arg1) {
      const get_path = arg1.path;
      const value = [];
      value[0] = get_path;
      const get_missingBefore = arg1.missingBefore;
      const value2 = get_missingBefore !== true;
      value[1] = value2;
      return value;
    }, env);
  }

  return make1971(void 0);
};
