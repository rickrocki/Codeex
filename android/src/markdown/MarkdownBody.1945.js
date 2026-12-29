// Metro 1945 · MarkdownBody
module.exports = function(H) {
  // F1946
  function make1946(env) {
    return H.capture(function module1945(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_MarkdownBody = make13669(scope);
      scope[9] = fn_MarkdownBody;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MarkdownBody = fn_MarkdownBody;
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
      const value10 = dependencies[6];
      const imported7 = metroRequire(value10);
      const get_runtimePlatform = imported7.runtimePlatform;
      const value11 = get_runtimePlatform("android");
      const value12 = value11 === "harmony";
      scope[6] = value12;
      const get_default3 = value4.default;
      const get_memo = get_default3.memo;
      const value13 = make13671(scope);
      const fn_RenderedMarkdownBlockInner = make13670(scope);
      const value14 = Reflect.apply(get_memo, get_default3, [fn_RenderedMarkdownBlockInner, value13]);
      scope[7] = value14;
      scope[8] = null;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {blockGap: null, blockLast: null, quote: null, hr: null};
      const value16 = {marginBottom: 16};
      value15.blockGap = value16;
      const value17 = {marginBottom: 0};
      value15.blockLast = value17;
      const value18 = {borderLeftWidth: 3, paddingLeft: 10, paddingVertical: 4};
      value15.quote = value18;
      const value19 = {height: 1};
      value15.hr = value19;
      const value20 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[10] = value20;
      return void 0;
    }, env);
  }

  // F13669 · MarkdownBody
  function make13669(env) {
    return H.capture(function MarkdownBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = H.scope(env);
            r7 = arg1;
            r20 = r7.children;
            r9[0] = r20;
            r12 = r7.theme;
            r9[1] = r12;
            r15 = r7.textStyle;
            r9[2] = r15;
            r17 = r7.baseFontSize;
            r3 = void 0;
            if (!(r17 === r3)) { block = 50; continue; }
            r17 = 16;
          case 50:
            r6 = env;
            r9[3] = r17;
            r16 = r7.highlight;
            r9[4] = r16;
            r10 = r7.streaming;
            r9[5] = r10;
            r9[6] = r3;
            r9[7] = r3;
            r9[8] = r3;
            r9[9] = r3;
            r9[10] = r3;
            r9[11] = r3;
            r9[12] = r3;
            r9[13] = r3;
            r9[14] = r3;
            r9[15] = r3;
            r11 = r6[2];
            r7 = r11.useRef;
            r5 = null;
            r7 = Reflect.apply(r7, r3, [r5]);
            r22 = r6[0];
            r21 = r6[1];
            r8 = r21[20];
            r8 = Reflect.apply(r22, r3, [r8]);
            r8 = r8.useWindowSize;
            r23 = Reflect.apply(r8, r3, []);
            r8 = globalThis;
            r14 = H.globalValue("Math");
            r13 = r14.max;
            r19 = r23.width;
            r18 = r21[21];
            r18 = Reflect.apply(r22, r3, [r18]);
            r24 = r18.isTabletLayout;
            r18 = r23.width;
            r24 = Reflect.apply(r24, r3, [r18]);
            r1 = 0;
            r18 = 0;
            if (!r24) { block = 235; continue; }
            r24 = r21[21];
            r24 = Reflect.apply(r22, r3, [r24]);
            r24 = r24.sidebarWidthFor;
            r23 = r23.width;
            r18 = Reflect.apply(r24, r3, [r23]);
          case 235:
            r18 = r19 - r18;
            r0 = 32;
            r2 = r18 - r0;
            r0 = 240;
            r23 = Reflect.apply(r13, r14, [r0, r2]);
            r9[6] = r23;
            r13 = r21[9];
            r13 = Reflect.apply(r22, r3, [r13]);
            r13 = r13.useAnswerTextStyle;
            r25 = Reflect.apply(r13, r3, []);
            r9[7] = r25;
            r14 = r11.useMemo;
            r13 = [];
            r13[0] = r12;
            r13[1] = r25;
            r12 = make24560(r9);
            r14 = Reflect.apply(r14, r3, [r12, r13]);
            r9[8] = r14;
            r12 = r11.useRef;
            r12 = Reflect.apply(r12, r3, [r5]);
            r18 = r12.current;
            r13 = r7.current;
            r9[9] = r13;
            r19 = r13 !== r5;
            if (!r19) { block = 349; continue; }
            r19 = r18 !== r5;
          case 349:
            if (!r19) { block = 362; continue; }
            r24 = r18.baseFontSize;
            r19 = r24 === r17;
          case 362:
            if (!r19) { block = 392; continue; }
            r26 = r18.highlight;
            if (r26) { block = 378; continue; }
            r26 = "";
          case 378:
            r24 = r16;
            if (r24) { block = 388; continue; }
            r24 = "";
          case 388:
            r19 = r26 === r24;
          case 392:
            if (!r19) { block = 522; continue; }
            r29 = r18.textStyle;
            r27 = H.scope(env);
            r27[0] = r29;
            r27[1] = r15;
            r24 = true;
            if (r29 === r15) { block = 519; continue; }
            r24 = false;
            if (!r29) { block = 519; continue; }
            r24 = false;
            if (!r15) { block = 519; continue; }
            r24 = false;
            if (!(typeof r29 === "object")) { block = 519; continue; }
            r24 = false;
            if (!(typeof r15 === "object")) { block = 519; continue; }
            r28 = H.globalValue("Object");
            r26 = r28.keys;
            r29 = Reflect.apply(r26, r28, [r29]);
            r28 = H.globalValue("Object");
            r26 = r28.keys;
            r26 = Reflect.apply(r26, r28, [r15]);
            r28 = r29.length;
            r26 = r26.length;
            r26 = r28 === r26;
            if (!r26) { block = 516; continue; }
            r28 = r29.every;
            r27 = make24559(r27);
            r26 = Reflect.apply(r28, r29, [r27]);
          case 516:
            r24 = r26;
          case 519:
            r19 = r24;
          case 522:
            if (!r19) { block = 652; continue; }
            r28 = r18.theme;
            r26 = H.scope(env);
            r26[0] = r28;
            r26[1] = r14;
            r18 = true;
            if (r28 === r14) { block = 649; continue; }
            r18 = false;
            if (!r28) { block = 649; continue; }
            r18 = false;
            if (!r14) { block = 649; continue; }
            r18 = false;
            if (!(typeof r28 === "object")) { block = 649; continue; }
            r18 = false;
            if (!(typeof r14 === "object")) { block = 649; continue; }
            r27 = H.globalValue("Object");
            r24 = r27.keys;
            r28 = Reflect.apply(r24, r27, [r28]);
            r27 = H.globalValue("Object");
            r24 = r27.keys;
            r24 = Reflect.apply(r24, r27, [r14]);
            r27 = r28.length;
            r24 = r24.length;
            r24 = r27 === r24;
            if (!r24) { block = 646; continue; }
            r27 = r28.every;
            r26 = make24559(r26);
            r24 = Reflect.apply(r27, r28, [r26]);
          case 646:
            r18 = r24;
          case 649:
            r19 = r18;
          case 652:
            r18 = r21[22];
            r18 = Reflect.apply(r22, r3, [r18]);
            r18 = r18.useTextScale;
            r24 = Reflect.apply(r18, r3, []);
            r4 = r25 == r5;
            r18 = void 0;
            if (r4) { block = 686; continue; }
            r18 = r25.scale;
          case 686:
            if (!(r18 == r5)) { block = 693; continue; }
            r18 = 1;
          case 693:
            r18 = r24 * r18;
            r9[10] = r18;
            r18 = r11.useRef;
            r24 = Reflect.apply(r18, r3, [r5]);
            r9[11] = r24;
            r18 = r24.current;
            if (!r18) { block = 737; continue; }
            r18 = r24.current;
            r18 = r18.width;
            if (r18 === r23) { block = 835; continue; }
          case 737:
            r18 = {width: null, splitter: null};
            r18.width = r23;
            r25 = r21[23];
            r25 = Reflect.apply(r22, r3, [r25]);
            r25 = r25.createEnrichedSplitter;
            r4 = r6[6];
            r25 = Reflect.apply(r25, r3, [r4, r23]);
            r18.splitter = r25;
            r24.current = r18;
            r18 = r21[24];
            r18 = Reflect.apply(r22, r3, [r18]);
            r25 = r18.traceScroll;
            r24 = {w: null};
            r26 = H.globalValue("Math");
            r18 = r26.round;
            r18 = Reflect.apply(r18, r26, [r23]);
            r24.w = r18;
            r18 = "md-reflow";
            r18 = Reflect.apply(r25, r3, [r18, r24]);
          case 835:
            r24 = r11.useRef;
            r18 = H.globalValue("Map");
            r25 = void 0;
            r32 = r25;
            r18 = Reflect.construct(r18, []);
            r18 = H.isObject(r18) ? r18 : r25;
            r18 = Reflect.apply(r24, r3, [r18]);
            r9[12] = r18;
            r18 = r11.useMemo;
            r11 = [];
            r11[0] = r23;
            r11[1] = r20;
            r11[2] = r15;
            r11[3] = r16;
            r11[4] = r10;
            r10 = make24561(r9);
            r11 = Reflect.apply(r18, r3, [r10, r11]);
            r9[13] = r11;
            if (r11) { block = 1216; continue; }
            r10 = r7.current;
            if (!(r10 === r5)) { block = 937; continue; }
            r9[9] = r5;
            r19 = false;
            r13 = null;
          case 937:
            r10 = r21[27];
            r10 = Reflect.apply(r22, r3, [r10]);
            r18 = r10.parseBlocksAppended;
            r10 = null;
            if (!r19) { block = 969; continue; }
            r10 = null;
            if (r13 === r10) { block = 969; continue; }
            r10 = r13.parsed;
          case 969:
            r10 = Reflect.apply(r18, r3, [r10, r20]);
            r18 = r10.blocks;
            r9[14] = r18;
            r9[15] = r1;
            if (!r19) { block = 1113; continue; }
            if (r13 === r5) { block = 1113; continue; }
            r24 = H.globalValue("Math");
            r23 = r24.min;
            r19 = r13.parsed;
            r19 = r19.blocks;
            r20 = r19.length;
            r19 = r18.length;
            r19 = Reflect.apply(r23, r24, [r20, r19]);
            r0 = 1;
            r0 = r19 - r0;
            r20 = H.globalValue("Math");
            r19 = r20.min;
            r21 = r21[27];
            r21 = Reflect.apply(r22, r3, [r21]);
            r21 = r21.reusableBlockCount;
            r13 = r13.parsed;
            r13 = r13.blocks;
            r13 = Reflect.apply(r21, r3, [r13, r18]);
            r21 = H.globalValue("Math");
            r8 = r21.max;
            r8 = Reflect.apply(r8, r21, [r1, r0]);
            r8 = Reflect.apply(r19, r20, [r13, r8]);
            r9[15] = r8;
          case 1113:
            r13 = r18.map;
            r8 = make24563(r9);
            r13 = Reflect.apply(r13, r18, [r8]);
            r8 = {baseFontSize: null, highlight: null, textStyle: null, theme: null};
            r8.baseFontSize = r17;
            r8.highlight = r16;
            r8.textStyle = r15;
            r8.theme = r14;
            r12.current = r8;
            r8 = {parsed: null, elements: null};
            r8.parsed = r10;
            r8.elements = r13;
            r7.current = r8;
            r8 = r6[5];
            r12 = r8.jsx;
            r8 = r6[3];
            r10 = r8.View;
            r8 = {children: null};
            r8.children = r13;
            r8 = Reflect.apply(r12, r3, [r10, r8]);
            return r8;
          case 1216:
            r7.current = r5;
            r7 = r6[5];
            r8 = r7.jsx;
            r6 = r6[3];
            r7 = r6.View;
            r6 = {children: null};
            r10 = r11.map;
            r9 = make24562(r9);
            r9 = Reflect.apply(r10, r11, [r9]);
            r6.children = r9;
            r6 = Reflect.apply(r8, r3, [r7, r6]);
            return r6;
        }
      }
    }, env);
  }

  // F13670 · RenderedMarkdownBlockInner
  function make13670(env) {
    return H.capture(function RenderedMarkdownBlockInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r28 = env;
            r14 = arg1;
            r39 = r28[0];
            r37 = r28[1];
            r15 = r37[7];
            r11 = void 0;
            r15 = Reflect.apply(r39, r11, [r15]);
            r15 = r15.c;
            r0 = 142;
            r16 = Reflect.apply(r15, r11, [r0]);
            r26 = r14.block;
            r21 = r14.index;
            r24 = r14.first;
            r20 = r14.isLast;
            r17 = r14.theme;
            r18 = r14.textStyle;
            r25 = r14.baseFontSize;
            r22 = r14.highlight;
            r19 = r14.streaming;
            r3 = 16;
            r4 = r3;
            if (!r20) { block = 102; continue; }
            r4 = 0;
          case 102:
            r32 = H.scope(null);
            r2 = r25 / r3;
            r14 = r37[8];
            r14 = Reflect.apply(r39, r11, [r14]);
            r14 = r14.useGenuiActions;
            r23 = Reflect.apply(r14, r11, []);
            r32[0] = r23;
            r14 = r37[9];
            r14 = Reflect.apply(r39, r11, [r14]);
            r14 = r14.useAnswerTextStyle;
            r14 = Reflect.apply(r14, r11, []);
            r12 = null;
            r13 = r14 == r12;
            r27 = void 0;
            if (r13) { block = 171; continue; }
            r27 = r14.scale;
          case 171:
            if (!(r27 == r12)) { block = 178; continue; }
            r27 = 1;
          case 178:
            r14 = r16[0];
            if (!(r14 === r27)) { block = 291; continue; }
            r14 = r16[1];
            if (!(r14 === r26)) { block = 291; continue; }
            r14 = r16[2];
            if (!(r14 === r25)) { block = 291; continue; }
            r14 = r16[3];
            if (!(r14 === r24)) { block = 291; continue; }
            r14 = r16[4];
            if (!(r14 === r23)) { block = 291; continue; }
            r14 = r16[5];
            if (!(r14 === r22)) { block = 291; continue; }
            r14 = r16[6];
            if (!(r14 === r21)) { block = 291; continue; }
            r14 = r16[7];
            if (!(r14 === r20)) { block = 291; continue; }
            r14 = r16[8];
            if (!(r14 === r4)) { block = 291; continue; }
            r14 = r16[9];
            if (!(r14 === r2)) { block = 291; continue; }
            r14 = r16[10];
            if (!(r14 === r19)) { block = 291; continue; }
            r14 = r16[11];
            if (!(r14 === r18)) { block = 291; continue; }
            r14 = r16[12];
            if (!(r14 === r17)) { block = 291; continue; }
            r14 = r16[13];
            block = 5384; continue;
          case 291:
            r36 = globalThis;
            r30 = H.globalValue("Symbol");
            r29 = r30.for;
            r15 = "react.early_return_sentinel";
            r15 = Reflect.apply(r29, r30, [r15]);
            r15 = {fontSize: null, lineHeight: null};
            r15.fontSize = r25;
            r30 = H.globalValue("Math");
            r29 = r30.round;
            r0 = 1.75;
            r0 = r25 * r0;
            r29 = Reflect.apply(r29, r30, [r0]);
            r15.lineHeight = r29;
            r30 = r26.type;
            r29 = "heading";
            if (r29 === r30) { block = 4119; continue; }
            r29 = "code";
            if (r29 === r30) { block = 2365; continue; }
            r29 = "math";
            if (r29 === r30) { block = 2053; continue; }
            r29 = "quote";
            if (r29 === r30) { block = 1608; continue; }
            r29 = "list";
            if (r29 === r30) { block = 1196; continue; }
            r29 = "table";
            if (r29 === r30) { block = 863; continue; }
            r29 = "hr";
            if (r29 === r30) { block = 670; continue; }
            r29 = "para";
            if (!(r29 === r30)) { block = 451; continue; }
          case 451:
            r35 = {};
            r49 = r35;
            r48 = r15;
            r15 = H.spread(r49, r48);
            r15 = r17.text;
            H.own(r35, "color", r15);
            r49 = r35;
            r48 = r18;
            r15 = H.spread(r49, r48);
            r15 = r26.textAlign;
            if (r15) { block = 496; continue; }
            r15 = {};
            block = 514; continue;
          case 496:
            r29 = {textAlign: null};
            r30 = r26.textAlign;
            r29.textAlign = r30;
            r15 = r29;
          case 514:
            r49 = r35;
            r48 = r15;
            r15 = H.spread(r49, r48);
            r15 = r16[140];
            if (!(r15 === r4)) { block = 538; continue; }
            r31 = r16[141];
            block = 565; continue;
          case 538:
            r15 = {marginBottom: null};
            r15.marginBottom = r4;
            r0 = 140;
            r16[r0] = r4;
            r0 = 141;
            r16[r0] = r15;
            r31 = r15;
          case 565:
            r15 = r28[5];
            r30 = r15.jsx;
            r15 = r28[3];
            r29 = r15.View;
            r15 = {style: null, children: null};
            r15.style = r31;
            r31 = r37[11];
            r31 = Reflect.apply(r39, r11, [r31]);
            r34 = r31.renderBody;
            r33 = r26.text;
            r31 = H.globalValue("HermesInternal");
            r38 = r31.concat;
            r31 = "p";
            r47 = Reflect.apply(r38, r31, [r21]);
            r50 = void 0;
            r49 = r33;
            r48 = r17;
            r46 = r35;
            r45 = r25;
            r44 = r22;
            r31 = Reflect.apply(r34, r50, [r49, r48, r47, r46, r45, r44]);
            r15.children = r31;
            r15 = Reflect.apply(r30, r11, [r29, r15, r21]);
            block = 5284; continue;
          case 670:
            r29 = r16[134];
            if (!(r29 === r4)) { block = 698; continue; }
            r30 = r16[135];
            r29 = r17.hr;
            if (!(r30 === r29)) { block = 698; continue; }
            r31 = r16[136];
            block = 774; continue;
          case 698:
            r29 = r28[10];
            r30 = r29.hr;
            r29 = [];
            r29[0] = r30;
            r30 = {backgroundColor: null, marginTop: 16, marginBottom: null};
            r33 = r17.hr;
            r30.backgroundColor = r33;
            r30.marginBottom = r4;
            r29[1] = r30;
            r0 = 134;
            r16[r0] = r4;
            r30 = r17.hr;
            r0 = 135;
            r16[r0] = r30;
            r0 = 136;
            r16[r0] = r29;
            r31 = r29;
          case 774:
            r29 = r16[137];
            if (!(r29 === r21)) { block = 796; continue; }
            r29 = r16[138];
            if (!(r29 === r31)) { block = 796; continue; }
            r29 = r16[139];
            block = 855; continue;
          case 796:
            r30 = r28[5];
            r34 = r30.jsx;
            r30 = r28[3];
            r33 = r30.View;
            r30 = {style: null};
            r30.style = r31;
            r30 = Reflect.apply(r34, r11, [r33, r30, r21]);
            r0 = 137;
            r16[r0] = r21;
            r0 = 138;
            r16[r0] = r31;
            r0 = 139;
            r16[r0] = r30;
            r29 = r30;
          case 855:
            r15 = r29;
            block = 5284; continue;
          case 863:
            r30 = r16[122];
            r29 = r26.header;
            if (!(r30 === r29)) { block = 883; continue; }
            r33 = r16[123];
            block = 920; continue;
          case 883:
            r29 = r26.header;
            if (!(r29 == r12)) { block = 897; continue; }
            r29 = [];
          case 897:
            r30 = r26.header;
            r0 = 122;
            r16[r0] = r30;
            r0 = 123;
            r16[r0] = r29;
            r33 = r29;
          case 920:
            r30 = r16[124];
            r29 = r26.rows;
            if (!(r30 === r29)) { block = 940; continue; }
            r31 = r16[125];
            block = 977; continue;
          case 940:
            r29 = r26.rows;
            if (!(r29 == r12)) { block = 954; continue; }
            r29 = [];
          case 954:
            r30 = r26.rows;
            r0 = 124;
            r16[r0] = r30;
            r0 = 125;
            r16[r0] = r29;
            r31 = r29;
          case 977:
            r30 = r16[126];
            r29 = r26.align;
            if (!(r30 === r29)) { block = 1048; continue; }
            r29 = r16[127];
            if (!(r29 === r22)) { block = 1048; continue; }
            r29 = r16[128];
            if (!(r29 === r21)) { block = 1048; continue; }
            r29 = r16[129];
            if (!(r29 === r4)) { block = 1048; continue; }
            r29 = r16[130];
            if (!(r29 === r33)) { block = 1048; continue; }
            r29 = r16[131];
            if (!(r29 === r31)) { block = 1048; continue; }
            r29 = r16[132];
            if (!(r29 === r17)) { block = 1048; continue; }
            r29 = r16[133];
            block = 1188; continue;
          case 1048:
            r30 = r28[5];
            r35 = r30.jsx;
            r30 = r37[19];
            r30 = Reflect.apply(r39, r11, [r30]);
            r34 = r30.MarkdownTable;
            r30 = {header: null, rows: null, align: null, theme: null, marginBottom: null, index: null, highlight: null};
            r30.header = r33;
            r30.rows = r31;
            r38 = r26.align;
            r30.align = r38;
            r30.theme = r17;
            r30.marginBottom = r4;
            r30.index = r21;
            r30.highlight = r22;
            r30 = Reflect.apply(r35, r11, [r34, r30, r21]);
            r34 = r26.align;
            r0 = 126;
            r16[r0] = r34;
            r0 = 127;
            r16[r0] = r22;
            r0 = 128;
            r16[r0] = r21;
            r0 = 129;
            r16[r0] = r4;
            r0 = 130;
            r16[r0] = r33;
            r0 = 131;
            r16[r0] = r31;
            r0 = 132;
            r16[r0] = r17;
            r0 = 133;
            r16[r0] = r30;
            r29 = r30;
          case 1188:
            r15 = r29;
            block = 5284; continue;
          case 1196:
            r29 = r16[106];
            if (!(r29 === r4)) { block = 1210; continue; }
            r33 = r16[107];
            block = 1237; continue;
          case 1210:
            r29 = {marginBottom: null};
            r29.marginBottom = r4;
            r0 = 106;
            r16[r0] = r4;
            r0 = 107;
            r16[r0] = r29;
            r33 = r29;
          case 1237:
            r30 = r16[108];
            r29 = r26.items;
            if (!(r30 === r29)) { block = 1256; continue; }
            r38 = r16[109];
            block = 1291; continue;
          case 1256:
            r29 = r26.items;
            if (!(r29 == r12)) { block = 1269; continue; }
            r29 = [];
          case 1269:
            r30 = r26.items;
            r0 = 108;
            r16[r0] = r30;
            r0 = 109;
            r16[r0] = r29;
            r38 = r29;
          case 1291:
            r35 = r26.ordered;
            if (!(r35 == r12)) { block = 1303; continue; }
            r35 = false;
          case 1303:
            r29 = H.globalValue("HermesInternal");
            r30 = r29.concat;
            r29 = "l";
            r34 = Reflect.apply(r30, r29, [r21]);
            r30 = r26.start;
            if (!(r30 == r12)) { block = 1335; continue; }
            r30 = 1;
          case 1335:
            r29 = r16[110];
            if (!(r29 === r25)) { block = 1397; continue; }
            r29 = r16[111];
            if (!(r29 === r22)) { block = 1397; continue; }
            r29 = r16[112];
            if (!(r29 === r38)) { block = 1397; continue; }
            r29 = r16[113];
            if (!(r29 === r35)) { block = 1397; continue; }
            r29 = r16[114];
            if (!(r29 === r34)) { block = 1397; continue; }
            r29 = r16[115];
            if (!(r29 === r30)) { block = 1397; continue; }
            r29 = r16[116];
            if (!(r29 === r17)) { block = 1397; continue; }
            r31 = r16[117];
            block = 1500; continue;
          case 1397:
            r29 = r37[19];
            r29 = Reflect.apply(r39, r11, [r29]);
            r29 = r29.renderItems;
            r45 = 0;
            r50 = void 0;
            r49 = r38;
            r48 = r35;
            r47 = r17;
            r46 = r34;
            r44 = r30;
            r43 = r25;
            r42 = r22;
            r29 = Reflect.apply(r29, r50, [r49, r48, r47, r46, r45, r44, r43, r42]);
            r0 = 110;
            r16[r0] = r25;
            r0 = 111;
            r16[r0] = r22;
            r0 = 112;
            r16[r0] = r38;
            r0 = 113;
            r16[r0] = r35;
            r0 = 114;
            r16[r0] = r34;
            r0 = 115;
            r16[r0] = r30;
            r0 = 116;
            r16[r0] = r17;
            r0 = 117;
            r16[r0] = r29;
            r31 = r29;
          case 1500:
            r29 = r16[118];
            if (!(r29 === r21)) { block = 1530; continue; }
            r29 = r16[119];
            if (!(r29 === r33)) { block = 1530; continue; }
            r29 = r16[120];
            if (!(r29 === r31)) { block = 1530; continue; }
            r29 = r16[121];
            block = 1600; continue;
          case 1530:
            r30 = r28[5];
            r35 = r30.jsx;
            r30 = r28[3];
            r34 = r30.View;
            r30 = {style: null, children: null};
            r30.style = r33;
            r30.children = r31;
            r30 = Reflect.apply(r35, r11, [r34, r30, r21]);
            r0 = 118;
            r16[r0] = r21;
            r0 = 119;
            r16[r0] = r33;
            r0 = 120;
            r16[r0] = r31;
            r0 = 121;
            r16[r0] = r30;
            r29 = r30;
          case 1600:
            r15 = r29;
            block = 5284; continue;
          case 1608:
            r29 = r16[90];
            if (!(r29 === r4)) { block = 1636; continue; }
            r30 = r16[91];
            r29 = r17.quoteBar;
            if (!(r30 === r29)) { block = 1636; continue; }
            r33 = r16[92];
            block = 1708; continue;
          case 1636:
            r29 = r28[10];
            r30 = r29.quote;
            r29 = [];
            r29[0] = r30;
            r30 = {borderLeftColor: null, marginBottom: null};
            r31 = r17.quoteBar;
            r30.borderLeftColor = r31;
            r30.marginBottom = r4;
            r29[1] = r30;
            r0 = 90;
            r16[r0] = r4;
            r30 = r17.quoteBar;
            r0 = 91;
            r16[r0] = r30;
            r0 = 92;
            r16[r0] = r29;
            r33 = r29;
          case 1708:
            r30 = r16[93];
            r29 = r17.quoteText;
            if (!(r30 === r29)) { block = 1728; continue; }
            r34 = r16[94];
            block = 1767; continue;
          case 1728:
            r29 = {color: null};
            r30 = r17.quoteText;
            r29.color = r30;
            r30 = r17.quoteText;
            r0 = 93;
            r16[r0] = r30;
            r0 = 94;
            r16[r0] = r29;
            r34 = r29;
          case 1767:
            r30 = r25 / r27;
            r31 = r16[95];
            r29 = r26.text;
            if (!(r31 === r29)) { block = 1830; continue; }
            r29 = r16[96];
            if (!(r29 === r22)) { block = 1830; continue; }
            r29 = r16[97];
            if (!(r29 === r19)) { block = 1830; continue; }
            r29 = r16[98];
            if (!(r29 === r34)) { block = 1830; continue; }
            r29 = r16[99];
            if (!(r29 === r30)) { block = 1830; continue; }
            r29 = r16[100];
            if (!(r29 === r17)) { block = 1830; continue; }
            r31 = r16[101];
            block = 1945; continue;
          case 1830:
            r29 = r28[5];
            r38 = r29.jsx;
            r35 = r28[9];
            r29 = {children: null, theme: null, textStyle: null, baseFontSize: null, highlight: null, streaming: null};
            r40 = r26.text;
            r29.children = r40;
            r29.theme = r17;
            r29.textStyle = r34;
            r29.baseFontSize = r30;
            r29.highlight = r22;
            r29.streaming = r19;
            r29 = Reflect.apply(r38, r11, [r35, r29]);
            r35 = r26.text;
            r0 = 95;
            r16[r0] = r35;
            r0 = 96;
            r16[r0] = r22;
            r0 = 97;
            r16[r0] = r19;
            r0 = 98;
            r16[r0] = r34;
            r0 = 99;
            r16[r0] = r30;
            r0 = 100;
            r16[r0] = r17;
            r0 = 101;
            r16[r0] = r29;
            r31 = r29;
          case 1945:
            r29 = r16[102];
            if (!(r29 === r21)) { block = 1975; continue; }
            r29 = r16[103];
            if (!(r29 === r33)) { block = 1975; continue; }
            r29 = r16[104];
            if (!(r29 === r31)) { block = 1975; continue; }
            r29 = r16[105];
            block = 2045; continue;
          case 1975:
            r30 = r28[5];
            r35 = r30.jsx;
            r30 = r28[3];
            r34 = r30.View;
            r30 = {style: null, children: null};
            r30.style = r33;
            r30.children = r31;
            r30 = Reflect.apply(r35, r11, [r34, r30, r21]);
            r0 = 102;
            r16[r0] = r21;
            r0 = 103;
            r16[r0] = r33;
            r0 = 104;
            r16[r0] = r31;
            r0 = 105;
            r16[r0] = r30;
            r29 = r30;
          case 2045:
            r15 = r29;
            block = 5284; continue;
          case 2053:
            r29 = r28[10];
            if (r20) { block = 2068; continue; }
            r33 = r29.blockGap;
            block = 2074; continue;
          case 2068:
            r33 = r29.blockLast;
          case 2074:
            r30 = r16[81];
            r29 = r26.text;
            if (!(r30 === r29)) { block = 2131; continue; }
            r29 = r16[82];
            if (!(r29 === r25)) { block = 2131; continue; }
            r30 = r16[83];
            r29 = r17.selectionColor;
            if (!(r30 === r29)) { block = 2131; continue; }
            r30 = r16[84];
            r29 = r17.text;
            if (!(r30 === r29)) { block = 2131; continue; }
            r31 = r16[85];
            block = 2257; continue;
          case 2131:
            r29 = r28[5];
            r34 = r29.jsx;
            r29 = r37[18];
            r29 = Reflect.apply(r39, r11, [r29]);
            r30 = r29.MathBlock;
            r29 = {tex: null, fontSize: null, color: null, selectionColor: null};
            r35 = r26.text;
            r29.tex = r35;
            r29.fontSize = r25;
            r35 = r17.text;
            r29.color = r35;
            r35 = r17.selectionColor;
            r29.selectionColor = r35;
            r29 = Reflect.apply(r34, r11, [r30, r29]);
            r30 = r26.text;
            r0 = 81;
            r16[r0] = r30;
            r0 = 82;
            r16[r0] = r25;
            r30 = r17.selectionColor;
            r0 = 83;
            r16[r0] = r30;
            r30 = r17.text;
            r0 = 84;
            r16[r0] = r30;
            r0 = 85;
            r16[r0] = r29;
            r31 = r29;
          case 2257:
            r29 = r16[86];
            if (!(r29 === r21)) { block = 2287; continue; }
            r29 = r16[87];
            if (!(r29 === r33)) { block = 2287; continue; }
            r29 = r16[88];
            if (!(r29 === r31)) { block = 2287; continue; }
            r29 = r16[89];
            block = 2357; continue;
          case 2287:
            r30 = r28[5];
            r35 = r30.jsx;
            r30 = r28[3];
            r34 = r30.View;
            r30 = {style: null, children: null};
            r30.style = r33;
            r30.children = r31;
            r30 = Reflect.apply(r35, r11, [r34, r30, r21]);
            r0 = 86;
            r16[r0] = r21;
            r0 = 87;
            r16[r0] = r33;
            r0 = 88;
            r16[r0] = r31;
            r0 = 89;
            r16[r0] = r30;
            r29 = r30;
          case 2357:
            r15 = r29;
            block = 5284; continue;
          case 2365:
            r31 = r26.lang;
            r29 = r37[13];
            r29 = Reflect.apply(r39, r11, [r29]);
            r29 = r29.isGenuiFenceLang;
            r29 = Reflect.apply(r29, r11, [r31]);
            if (r29) { block = 3617; continue; }
            r29 = r37[13];
            r29 = Reflect.apply(r39, r11, [r29]);
            r29 = r29.isSchemaJsonFenceLang;
            r29 = Reflect.apply(r29, r11, [r31]);
            if (r29) { block = 3256; continue; }
            r12 = false;
            if (!r31) { block = 2494; continue; }
            r29 = r31.trim;
            r30 = Reflect.apply(r29, r31, []);
            r29 = r30.toLowerCase;
            r34 = Reflect.apply(r29, r30, []);
            r33 = r34.replace;
            r30 = "";
            r29 = new RegExp("[>、。,.;:]+$", "");
            r30 = Reflect.apply(r33, r34, [r29, r30]);
            r29 = r30.trim;
            r30 = Reflect.apply(r29, r30, []);
            r29 = "mermaid";
            r12 = r30 === r29;
          case 2494:
            if (r12) { block = 2819; continue; }
            r29 = r16[69];
            if (!(r29 === r4)) { block = 2514; continue; }
            r34 = r16[70];
            block = 2545; continue;
          case 2514:
            r29 = {marginTop: 16, marginBottom: null};
            r29.marginBottom = r4;
            r0 = 69;
            r16[r0] = r4;
            r0 = 70;
            r16[r0] = r29;
            r34 = r29;
          case 2545:
            r30 = r16[71];
            r29 = r26.text;
            if (!(r30 === r29)) { block = 2596; continue; }
            r29 = r16[72];
            if (!(r29 === r20)) { block = 2596; continue; }
            r29 = r16[73];
            if (!(r29 === r31)) { block = 2596; continue; }
            r29 = r16[74];
            if (!(r29 === r19)) { block = 2596; continue; }
            r29 = r16[75];
            if (!(r29 === r17)) { block = 2596; continue; }
            r33 = r16[76];
            block = 2711; continue;
          case 2596:
            r29 = r28[5];
            r35 = r29.jsx;
            r29 = r37[14];
            r29 = Reflect.apply(r39, r11, [r29]);
            r30 = r29.PlainCodeBlock;
            r29 = {text: null, lang: null, theme: null, streaming: null, isLast: null};
            r38 = r26.text;
            r29.text = r38;
            r29.lang = r31;
            r29.theme = r17;
            r29.streaming = r19;
            r29.isLast = r20;
            r29 = Reflect.apply(r35, r11, [r30, r29]);
            r30 = r26.text;
            r0 = 71;
            r16[r0] = r30;
            r0 = 72;
            r16[r0] = r20;
            r0 = 73;
            r16[r0] = r31;
            r0 = 74;
            r16[r0] = r19;
            r0 = 75;
            r16[r0] = r17;
            r0 = 76;
            r16[r0] = r29;
            r33 = r29;
          case 2711:
            r29 = r16[77];
            if (!(r29 === r21)) { block = 2741; continue; }
            r29 = r16[78];
            if (!(r29 === r34)) { block = 2741; continue; }
            r29 = r16[79];
            if (!(r29 === r33)) { block = 2741; continue; }
            r29 = r16[80];
            block = 2811; continue;
          case 2741:
            r30 = r28[5];
            r38 = r30.jsx;
            r30 = r28[3];
            r35 = r30.View;
            r30 = {style: null, children: null};
            r30.style = r34;
            r30.children = r33;
            r30 = Reflect.apply(r38, r11, [r35, r30, r21]);
            r0 = 77;
            r16[r0] = r21;
            r0 = 78;
            r16[r0] = r34;
            r0 = 79;
            r16[r0] = r33;
            r0 = 80;
            r16[r0] = r30;
            r29 = r30;
          case 2811:
            r15 = r29;
            block = 5284; continue;
          case 2819:
            r29 = r16[56];
            if (!(r29 === r4)) { block = 2833; continue; }
            r34 = r16[57];
            block = 2864; continue;
          case 2833:
            r29 = {marginTop: 16, marginBottom: null};
            r29.marginBottom = r4;
            r0 = 56;
            r16[r0] = r4;
            r0 = 57;
            r16[r0] = r29;
            r34 = r29;
          case 2864:
            r30 = r16[58];
            r29 = r26.text;
            if (!(r30 === r29)) { block = 2926; continue; }
            r29 = r16[59];
            if (!(r29 === r21)) { block = 2926; continue; }
            r29 = r16[60];
            if (!(r29 === r20)) { block = 2926; continue; }
            r29 = r16[61];
            if (!(r29 === r31)) { block = 2926; continue; }
            r29 = r16[62];
            if (!(r29 === r19)) { block = 2926; continue; }
            r29 = r16[63];
            if (!(r29 === r17)) { block = 2926; continue; }
            r33 = r16[64];
            block = 3148; continue;
          case 2926:
            if (!r19) { block = 2932; continue; }
            if (r20) { block = 3026; continue; }
          case 2932:
            r29 = r28[5];
            r35 = r29.jsx;
            r29 = r37[17];
            r29 = Reflect.apply(r39, r11, [r29]);
            r30 = r29.GenuiMermaid;
            r29 = {node: null};
            r38 = {type: "mermaid", props: null, items: null, key: null};
            r40 = {code: null};
            r41 = r26.text;
            r40.code = r41;
            r38.props = r40;
            r40 = [];
            r38.items = r40;
            r40 = H.globalValue("String");
            r40 = Reflect.apply(r40, r11, [r21]);
            r38.key = r40;
            r29.node = r38;
            r29 = Reflect.apply(r35, r11, [r30, r29]);
            block = 3091; continue;
          case 3026:
            r30 = r28[5];
            r38 = r30.jsx;
            r30 = r37[14];
            r30 = Reflect.apply(r39, r11, [r30]);
            r35 = r30.PlainCodeBlock;
            r30 = {text: null, lang: null, theme: null, streaming: null, isLast: null};
            r40 = r26.text;
            r30.text = r40;
            r30.lang = r31;
            r30.theme = r17;
            r30.streaming = r19;
            r30.isLast = r20;
            r29 = Reflect.apply(r38, r11, [r35, r30]);
          case 3091:
            r30 = r26.text;
            r0 = 58;
            r16[r0] = r30;
            r0 = 59;
            r16[r0] = r21;
            r0 = 60;
            r16[r0] = r20;
            r0 = 61;
            r16[r0] = r31;
            r0 = 62;
            r16[r0] = r19;
            r0 = 63;
            r16[r0] = r17;
            r0 = 64;
            r16[r0] = r29;
            r33 = r29;
          case 3148:
            r29 = r16[65];
            if (!(r29 === r21)) { block = 3178; continue; }
            r29 = r16[66];
            if (!(r29 === r34)) { block = 3178; continue; }
            r29 = r16[67];
            if (!(r29 === r33)) { block = 3178; continue; }
            r29 = r16[68];
            block = 3248; continue;
          case 3178:
            r30 = r28[5];
            r38 = r30.jsx;
            r30 = r28[3];
            r35 = r30.View;
            r30 = {style: null, children: null};
            r30.style = r34;
            r30.children = r33;
            r30 = Reflect.apply(r38, r11, [r35, r30, r21]);
            r0 = 65;
            r16[r0] = r21;
            r0 = 66;
            r16[r0] = r34;
            r0 = 67;
            r16[r0] = r33;
            r0 = 68;
            r16[r0] = r30;
            r29 = r30;
          case 3248:
            r15 = r29;
            block = 5284; continue;
          case 3256:
            r29 = r16[43];
            if (!(r29 === r4)) { block = 3270; continue; }
            r33 = r16[44];
            block = 3301; continue;
          case 3270:
            r29 = {marginTop: 16, marginBottom: null};
            r29.marginBottom = r4;
            r0 = 43;
            r16[r0] = r4;
            r0 = 44;
            r16[r0] = r29;
            r33 = r29;
          case 3301:
            r40 = r26.text;
            r30 = H.globalValue("Boolean");
            r29 = r19;
            if (!r19) { block = 3321; continue; }
            r29 = r20;
          case 3321:
            r34 = Reflect.apply(r30, r11, [r29]);
            r29 = r16[45];
            if (!(r29 === r23)) { block = 3340; continue; }
            r30 = r16[46];
            block = 3367; continue;
          case 3340:
            r29 = void 0;
            if (!r23) { block = 3350; continue; }
            r29 = make24564(r32);
          case 3350:
            r0 = 45;
            r16[r0] = r23;
            r0 = 46;
            r16[r0] = r29;
            r30 = r29;
          case 3367:
            r32 = r16[47];
            r29 = r26.text;
            if (!(r32 === r29)) { block = 3410; continue; }
            r29 = r16[48];
            if (!(r29 === r34)) { block = 3410; continue; }
            r29 = r16[49];
            if (!(r29 === r30)) { block = 3410; continue; }
            r29 = r16[50];
            if (!(r29 === r17)) { block = 3410; continue; }
            r32 = r16[51];
            block = 3509; continue;
          case 3410:
            r29 = r28[5];
            r38 = r29.jsx;
            r29 = r37[16];
            r29 = Reflect.apply(r39, r11, [r29]);
            r35 = r29.SchemaJsonFence;
            r29 = {source: null, theme: null, generating: null, onAction: null};
            r29.source = r40;
            r29.theme = r17;
            r29.generating = r34;
            r29.onAction = r30;
            r29 = Reflect.apply(r38, r11, [r35, r29]);
            r35 = r26.text;
            r0 = 47;
            r16[r0] = r35;
            r0 = 48;
            r16[r0] = r34;
            r0 = 49;
            r16[r0] = r30;
            r0 = 50;
            r16[r0] = r17;
            r0 = 51;
            r16[r0] = r29;
            r32 = r29;
          case 3509:
            r29 = r16[52];
            if (!(r29 === r21)) { block = 3539; continue; }
            r29 = r16[53];
            if (!(r29 === r33)) { block = 3539; continue; }
            r29 = r16[54];
            if (!(r29 === r32)) { block = 3539; continue; }
            r29 = r16[55];
            block = 3609; continue;
          case 3539:
            r30 = r28[5];
            r35 = r30.jsx;
            r30 = r28[3];
            r34 = r30.View;
            r30 = {style: null, children: null};
            r30.style = r33;
            r30.children = r32;
            r30 = Reflect.apply(r35, r11, [r34, r30, r21]);
            r0 = 52;
            r16[r0] = r21;
            r0 = 53;
            r16[r0] = r33;
            r0 = 54;
            r16[r0] = r32;
            r0 = 55;
            r16[r0] = r30;
            r29 = r30;
          case 3609:
            r15 = r29;
            block = 5284; continue;
          case 3617:
            r29 = r16[27];
            if (!(r29 === r4)) { block = 3631; continue; }
            r32 = r16[28];
            block = 3662; continue;
          case 3631:
            r29 = {marginTop: 16, marginBottom: null};
            r29.marginBottom = r4;
            r0 = 27;
            r16[r0] = r4;
            r0 = 28;
            r16[r0] = r29;
            r32 = r29;
          case 3662:
            r29 = r19;
            if (!r29) { block = 3671; continue; }
            r29 = r20;
          case 3671:
            r12 = !r29;
            r30 = r16[29];
            r29 = r26.text;
            if (!(r30 === r29)) { block = 3728; continue; }
            r29 = r16[30];
            if (!(r29 === r20)) { block = 3728; continue; }
            r29 = r16[31];
            if (!(r29 === r31)) { block = 3728; continue; }
            r29 = r16[32];
            if (!(r29 === r19)) { block = 3728; continue; }
            r29 = r16[33];
            if (!(r29 === r17)) { block = 3728; continue; }
            r30 = r16[34];
            block = 3883; continue;
          case 3728:
            if (!r19) { block = 3734; continue; }
            if (r20) { block = 3801; continue; }
          case 3734:
            r29 = r28[5];
            r34 = r29.jsx;
            r29 = r37[14];
            r29 = Reflect.apply(r39, r11, [r29]);
            r33 = r29.PlainCodeBlock;
            r29 = {text: null, lang: null, theme: null, streaming: null, isLast: null};
            r35 = r26.text;
            r29.text = r35;
            r29.lang = r31;
            r29.theme = r17;
            r29.streaming = r19;
            r29.isLast = r20;
            r29 = Reflect.apply(r34, r11, [r33, r29]);
            block = 3833; continue;
          case 3801:
            r33 = r28[5];
            r35 = r33.jsx;
            r33 = r37[14];
            r33 = Reflect.apply(r39, r11, [r33]);
            r34 = r33.GenuiStreamingPlaceholder;
            r33 = {};
            r29 = Reflect.apply(r35, r11, [r34, r33]);
          case 3833:
            r33 = r26.text;
            r0 = 29;
            r16[r0] = r33;
            r0 = 30;
            r16[r0] = r20;
            r0 = 31;
            r16[r0] = r31;
            r0 = 32;
            r16[r0] = r19;
            r0 = 33;
            r16[r0] = r17;
            r0 = 34;
            r16[r0] = r29;
            r30 = r29;
          case 3883:
            r31 = r16[35];
            r29 = r26.text;
            if (!(r31 === r29)) { block = 3918; continue; }
            r29 = r16[36];
            if (!(r29 === r12)) { block = 3918; continue; }
            r29 = r16[37];
            if (!(r29 === r30)) { block = 3918; continue; }
            r31 = r16[38];
            block = 4011; continue;
          case 3918:
            r29 = r28[5];
            r34 = r29.jsx;
            r29 = r37[15];
            r29 = Reflect.apply(r39, r11, [r29]);
            r33 = r29.GenuiFence;
            r29 = {source: null, settled: null, fallback: null};
            r35 = r26.text;
            r29.source = r35;
            r29.settled = r12;
            r29.fallback = r30;
            r29 = Reflect.apply(r34, r11, [r33, r29]);
            r33 = r26.text;
            r0 = 35;
            r16[r0] = r33;
            r0 = 36;
            r16[r0] = r12;
            r0 = 37;
            r16[r0] = r30;
            r0 = 38;
            r16[r0] = r29;
            r31 = r29;
          case 4011:
            r29 = r16[39];
            if (!(r29 === r21)) { block = 4041; continue; }
            r29 = r16[40];
            if (!(r29 === r32)) { block = 4041; continue; }
            r29 = r16[41];
            if (!(r29 === r31)) { block = 4041; continue; }
            r29 = r16[42];
            block = 4111; continue;
          case 4041:
            r30 = r28[5];
            r34 = r30.jsx;
            r30 = r28[3];
            r33 = r30.View;
            r30 = {style: null, children: null};
            r30.style = r32;
            r30.children = r31;
            r30 = Reflect.apply(r34, r11, [r33, r30, r21]);
            r0 = 39;
            r16[r0] = r21;
            r0 = 40;
            r16[r0] = r32;
            r0 = 41;
            r16[r0] = r31;
            r0 = 42;
            r16[r0] = r30;
            r29 = r30;
          case 4111:
            r15 = r29;
            block = 5284; continue;
          case 4119:
            r30 = r16[14];
            r29 = r26.level;
            if (!(r30 === r29)) { block = 4216; continue; }
            r30 = r16[15];
            r29 = r26.text;
            if (!(r30 === r29)) { block = 4216; continue; }
            r30 = r16[16];
            r29 = r26.textAlign;
            if (!(r30 === r29)) { block = 4216; continue; }
            r29 = r16[17];
            if (!(r29 === r24)) { block = 4216; continue; }
            r29 = r16[18];
            if (!(r29 === r22)) { block = 4216; continue; }
            r29 = r16[19];
            if (!(r29 === r21)) { block = 4216; continue; }
            r29 = r16[20];
            if (!(r29 === r4)) { block = 4216; continue; }
            r29 = r16[21];
            if (!(r29 === r2)) { block = 4216; continue; }
            r29 = r16[22];
            if (!(r29 === r17)) { block = 4216; continue; }
            r29 = r16[23];
            block = 5068; continue;
          case 4216:
            r31 = {"1": null, "2": null, "3": null, "4": null, "5": null, "6": null};
            r30 = {size: null, lh: null, weight: "700"};
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r10 = 24;
            r1 = r10 * r2;
            r32 = Reflect.apply(r32, r33, [r1]);
            r30.size = r32;
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r0 = 34;
            r0 = r0 * r2;
            r32 = Reflect.apply(r32, r33, [r0]);
            r30.lh = r32;
            r31[1] = r30;
            r30 = {size: null, lh: null, weight: "700"};
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r8 = 22;
            r0 = r8 * r2;
            r32 = Reflect.apply(r32, r33, [r0]);
            r30.size = r32;
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r0 = 32;
            r0 = r0 * r2;
            r32 = Reflect.apply(r32, r33, [r0]);
            r30.lh = r32;
            r31[2] = r30;
            r30 = {size: null, lh: null, weight: "700"};
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r7 = 20;
            r0 = r7 * r2;
            r32 = Reflect.apply(r32, r33, [r0]);
            r30.size = r32;
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r0 = 30;
            r0 = r0 * r2;
            r32 = Reflect.apply(r32, r33, [r0]);
            r30.lh = r32;
            r31[3] = r30;
            r30 = {size: null, lh: null, weight: "600"};
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r0 = r3 * r2;
            r32 = Reflect.apply(r32, r33, [r0]);
            r30.size = r32;
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r0 = 28;
            r0 = r0 * r2;
            r32 = Reflect.apply(r32, r33, [r0]);
            r30.lh = r32;
            r31[4] = r30;
            r30 = {size: null, lh: null, weight: "600"};
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r9 = 15;
            r0 = r9 * r2;
            r32 = Reflect.apply(r32, r33, [r0]);
            r30.size = r32;
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r0 = 26;
            r6 = r0 * r2;
            r32 = Reflect.apply(r32, r33, [r6]);
            r30.lh = r32;
            r31[5] = r30;
            r30 = {size: null, lh: null, weight: "600"};
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r6 = 14;
            r5 = r6 * r2;
            r32 = Reflect.apply(r32, r33, [r5]);
            r30.size = r32;
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r32 = Reflect.apply(r32, r33, [r1]);
            r30.lh = r32;
            r31[6] = r30;
            r32 = r26.level;
            r1 = 1;
            r30 = r1;
            if (!r32) { block = 4680; continue; }
            r32 = r26.level;
            r5 = 6;
            r12 = r32 <= r5;
            r30 = r1;
            if (!r12) { block = 4680; continue; }
            r32 = r26.level;
            r12 = r32 >= r1;
            r30 = r1;
            if (!r12) { block = 4680; continue; }
            r30 = r26.level;
          case 4680:
            r34 = r31[r30];
            r1 = r3;
            if (!r24) { block = 4692; continue; }
            r1 = 0;
          case 4692:
            r35 = {fontSize: null, lineHeight: null, fontWeight: null, color: null};
            r30 = r34.size;
            r35.fontSize = r30;
            r30 = r34.lh;
            r35.lineHeight = r30;
            r30 = r34.weight;
            r35.fontWeight = r30;
            r30 = r17.heading;
            r35.color = r30;
            r30 = r26.textAlign;
            if (r30) { block = 4753; continue; }
            r30 = {};
            block = 4771; continue;
          case 4753:
            r31 = {textAlign: null};
            r32 = r26.textAlign;
            r31.textAlign = r32;
            r30 = r31;
          case 4771:
            r49 = r35;
            r48 = r30;
            r30 = H.spread(r49, r48);
            r30 = r37[10];
            r30 = Reflect.apply(r39, r11, [r30]);
            r31 = r30.tokenize;
            r30 = r26.text;
            r38 = Reflect.apply(r31, r11, [r30]);
            r30 = r37[11];
            r30 = Reflect.apply(r39, r11, [r30]);
            r30 = r30.hasInlineMath;
            r30 = Reflect.apply(r30, r11, [r38]);
            if (r30) { block = 5076; continue; }
            r30 = r28[5];
            r32 = r30.jsx;
            r30 = r28[4];
            r31 = r30.default;
            r30 = {};
            r33 = r37[12];
            r33 = Reflect.apply(r39, r11, [r33]);
            r48 = r33.NO_FONT_PADDING;
            r49 = r30;
            r33 = H.spread(r49, r48);
            r12 = true;
            H.own(r30, "selectable", r12);
            r33 = r17.selectionColor;
            H.own(r30, "selectionColor", r33);
            r33 = {};
            r49 = r33;
            r48 = r35;
            r40 = H.spread(r49, r48);
            H.own(r33, "marginTop", r1);
            H.own(r33, "marginBottom", r4);
            H.own(r30, "style", r33);
            r33 = r37[11];
            r33 = Reflect.apply(r39, r11, [r33]);
            r41 = r33.renderInline;
            r33 = H.globalValue("HermesInternal");
            r40 = r33.concat;
            r33 = "h";
            r47 = Reflect.apply(r40, r33, [r21]);
            r45 = r34.size;
            r46 = false;
            r50 = void 0;
            r49 = r38;
            r48 = r17;
            r44 = r22;
            r33 = Reflect.apply(r41, r50, [r49, r48, r47, r46, r45, r44]);
            H.own(r30, "children", r33);
            r30 = Reflect.apply(r32, r11, [r31, r30, r21]);
            r31 = r26.level;
            r16[r6] = r31;
            r31 = r26.text;
            r16[r9] = r31;
            r31 = r26.textAlign;
            r16[r3] = r31;
            r3 = 17;
            r16[r3] = r24;
            r3 = 18;
            r16[r3] = r22;
            r3 = 19;
            r16[r3] = r21;
            r16[r7] = r4;
            r7 = 21;
            r16[r7] = r2;
            r16[r8] = r17;
            r8 = 23;
            r16[r8] = r30;
            r29 = r30;
          case 5068:
            r15 = r29;
            block = 5284; continue;
          case 5076:
            r29 = r16[24];
            if (!(r29 === r1)) { block = 5098; continue; }
            r29 = r16[25];
            if (!(r29 === r4)) { block = 5098; continue; }
            r32 = r16[26];
            block = 5130; continue;
          case 5098:
            r29 = {marginTop: null, marginBottom: null};
            r29.marginTop = r1;
            r29.marginBottom = r4;
            r16[r10] = r1;
            r1 = 25;
            r16[r1] = r4;
            r16[r0] = r29;
            r32 = r29;
          case 5130:
            r31 = r28[5];
            r30 = r31.jsx;
            r28 = r28[3];
            r29 = r28.View;
            r28 = {style: null, children: null};
            r28.style = r32;
            r33 = r31.jsx;
            r31 = r37[11];
            r31 = Reflect.apply(r39, r11, [r31]);
            r32 = r31.InlineRow;
            r31 = {nodes: null, theme: null, keyBase: null, textStyle: null, fontSize: null, highlight: null, allowImages: false, color: null};
            r37 = r37[11];
            r37 = Reflect.apply(r39, r11, [r37]);
            r37 = r37.liftInlineMath;
            r37 = Reflect.apply(r37, r11, [r38]);
            r31.nodes = r37;
            r31.theme = r17;
            r36 = H.globalValue("HermesInternal");
            r37 = r36.concat;
            r36 = "h";
            r36 = Reflect.apply(r37, r36, [r21]);
            r31.keyBase = r36;
            r31.textStyle = r35;
            r34 = r34.size;
            r31.fontSize = r34;
            r31.highlight = r22;
            r34 = r17.heading;
            r31.color = r34;
            r31 = Reflect.apply(r33, r11, [r32, r31]);
            r28.children = r31;
            r15 = Reflect.apply(r30, r11, [r29, r28, r21]);
          case 5284:
            r0 = 0;
            r16[r0] = r27;
            r0 = 1;
            r16[r0] = r26;
            r0 = 2;
            r16[r0] = r25;
            r0 = 3;
            r16[r0] = r24;
            r0 = 4;
            r16[r0] = r23;
            r0 = 5;
            r16[r0] = r22;
            r0 = 6;
            r16[r0] = r21;
            r0 = 7;
            r16[r0] = r20;
            r0 = 8;
            r16[r0] = r4;
            r0 = 9;
            r16[r0] = r2;
            r0 = 10;
            r16[r0] = r19;
            r0 = 11;
            r16[r0] = r18;
            r0 = 12;
            r16[r0] = r17;
            r0 = 13;
            r16[r0] = r15;
            r14 = r15;
          case 5384:
            r15 = globalThis;
            r17 = H.globalValue("Symbol");
            r16 = r17.for;
            r15 = "react.early_return_sentinel";
            r15 = Reflect.apply(r16, r17, [r15]);
            if (!(r14 === r15)) { block = 5414; continue; }
            return r11;
          case 5414:
            return r14;
        }
      }
    }, env);
  }

  // F13671
  function make13671(env) {
    return H.capture(function fn13671(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arg1;
      r2 = arg2;
      r4 = r3.index;
      r1 = r2.index;
      r1 = r4 === r1;
      if (r1) {
        r5 = r3.first;
        r4 = r2.first;
        r1 = r5 === r4;
      }
      if (r1) {
        r5 = r3.isLast;
        r4 = r2.isLast;
        r1 = r5 === r4;
      }
      if (r1) {
        r5 = r3.streaming;
        r4 = r2.streaming;
        r1 = r5 === r4;
      }
      if (r1) {
        r5 = r3.baseFontSize;
        r4 = r2.baseFontSize;
        r1 = r5 === r4;
      }
      if (r1) {
        r5 = r3.highlight;
        r4 = r2.highlight;
        r1 = r5 === r4;
      }
      if (r1) {
        r10 = r3.theme;
        r9 = r2.theme;
        r6 = H.scope(env);
        r6[0] = r10;
        r6[1] = r9;
        r4 = true;
        if (!(r10 === r9)) {
          r4 = false;
          if (r10) {
            r4 = false;
            if (r9) {
              r4 = false;
              if (!(!(typeof r10 === "object"))) {
                r4 = false;
                if (!(!(typeof r9 === "object"))) {
                  r5 = globalThis;
                  r8 = H.globalValue("Object");
                  r7 = r8.keys;
                  r8 = Reflect.apply(r7, r8, [r10]);
                  r7 = H.globalValue("Object");
                  r5 = r7.keys;
                  r5 = Reflect.apply(r5, r7, [r9]);
                  r7 = r8.length;
                  r5 = r5.length;
                  r5 = r7 === r5;
                  if (r5) {
                    r7 = r8.every;
                    r6 = make24559(r6);
                    r5 = Reflect.apply(r7, r8, [r6]);
                  }
                  r4 = r5;
                }
              }
            }
          }
        }
        r1 = r4;
      }
      if (r1) {
        r10 = r3.textStyle;
        r9 = r2.textStyle;
        r6 = H.scope(env);
        r6[0] = r10;
        r6[1] = r9;
        r4 = true;
        if (!(r10 === r9)) {
          r4 = false;
          if (r10) {
            r4 = false;
            if (r9) {
              r4 = false;
              if (!(!(typeof r10 === "object"))) {
                r4 = false;
                if (!(!(typeof r9 === "object"))) {
                  r5 = globalThis;
                  r8 = H.globalValue("Object");
                  r7 = r8.keys;
                  r8 = Reflect.apply(r7, r8, [r10]);
                  r7 = H.globalValue("Object");
                  r5 = r7.keys;
                  r5 = Reflect.apply(r5, r7, [r9]);
                  r7 = r8.length;
                  r5 = r5.length;
                  r5 = r7 === r5;
                  if (r5) {
                    r7 = r8.every;
                    r6 = make24559(r6);
                    r5 = Reflect.apply(r7, r8, [r6]);
                  }
                  r4 = r5;
                }
              }
            }
          }
        }
        r1 = r4;
      }
      if (r1) {
        r8 = r3.block;
        r7 = r2.block;
        r4 = H.scope(env);
        r4[0] = r8;
        r4[1] = r7;
        r2 = true;
        if (!(r8 === r7)) {
          r2 = false;
          if (r8) {
            r2 = false;
            if (r7) {
              r2 = false;
              if (!(!(typeof r8 === "object"))) {
                r2 = false;
                if (!(!(typeof r7 === "object"))) {
                  r3 = globalThis;
                  r6 = H.globalValue("Object");
                  r5 = r6.keys;
                  r6 = Reflect.apply(r5, r6, [r8]);
                  r5 = H.globalValue("Object");
                  r3 = r5.keys;
                  r3 = Reflect.apply(r3, r5, [r7]);
                  r5 = r6.length;
                  r3 = r3.length;
                  r3 = r5 === r3;
                  if (r3) {
                    r5 = r6.every;
                    r4 = make24559(r4);
                    r3 = Reflect.apply(r5, r6, [r4]);
                  }
                  r2 = r3;
                }
              }
            }
          }
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F24559
  function make24559(env) {
    return H.capture(function fn24559(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r4 = arg1;
      r3 = globalThis;
      r1 = H.globalValue("Object");
      r1 = r1.prototype;
      r6 = r1.hasOwnProperty;
      r1 = r6.call;
      r2 = r5[1];
      if (!(r1 === Function.prototype.call)) {
        r1 = Reflect.apply(r1, r6, [r2, r4]);
      } else {
        r1 = Reflect.apply(r6, r2, [r4]);
      }
      if (r1) {
        r5 = r5[0];
        r8 = r5[r4];
        r7 = r2[r4];
        r2 = env.p;
        r4 = H.scope(r2);
        r4[0] = r8;
        r4[1] = r7;
        r2 = true;
        if (!(r8 === r7)) {
          r2 = false;
          if (r8) {
            r2 = false;
            if (r7) {
              r2 = false;
              if (!(!(typeof r8 === "object"))) {
                r2 = false;
                if (!(!(typeof r7 === "object"))) {
                  r6 = H.globalValue("Object");
                  r5 = r6.keys;
                  r6 = Reflect.apply(r5, r6, [r8]);
                  r5 = H.globalValue("Object");
                  r3 = r5.keys;
                  r3 = Reflect.apply(r3, r5, [r7]);
                  r5 = r6.length;
                  r3 = r3.length;
                  r3 = r5 === r3;
                  if (r3) {
                    r5 = r6.every;
                    r4 = make24559(r4);
                    r3 = Reflect.apply(r5, r6, [r4]);
                  }
                  r2 = r3;
                }
              }
            }
          }
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F24560
  function make24560(env) {
    return H.capture(function fn24560() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[7];
      r5 = r2[1];
      if (!(r3)) {
        return r5;
      }
      r2 = {};
      r8 = r2;
      r7 = r5;
      r4 = H.spread(r8, r7);
      r4 = r3.color;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = r5.text;
      }
      H.own(r2, "text", r4);
      r4 = r3.color;
      if (!(!(r4 == r0))) {
        r4 = r5.heading;
      }
      H.own(r2, "heading", r4);
      r4 = r3.color;
      if (!(!(r4 == r0))) {
        r4 = r5.quoteText;
      }
      H.own(r2, "quoteText", r4);
      r4 = r3.fontFamily;
      if (!(!(r4 == r0))) {
        r4 = void 0;
      }
      H.own(r2, "fontFamily", r4);
      r3 = r3.fontWeight;
      if (!(!(r3 == r0))) {
        r3 = void 0;
      }
      H.own(r2, "fontWeight", r3);
      return r2;
    }, env);
  }

  // F24561
  function make24561(env) {
    return H.capture(function fn24561() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = r7[2];
            r1 = null;
            if (r5) { block = 287; continue; }
            r6 = r7[5];
            r9 = null;
            if (r6) { block = 71; continue; }
            r5 = r7[4];
            r9 = null;
            if (r5) { block = 71; continue; }
            r12 = r7[6];
            r11 = r7[0];
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r10 = r5.concat;
            r8 = "\u0000";
            r5 = "";
            r9 = Reflect.apply(r10, r5, [r12, r8, r11]);
          case 71:
            r8 = env.p;
            r5 = r8[8];
            r4 = r9 !== r1;
            if (!r4) { block = 101; continue; }
            if (r5 === r1) { block = 101; continue; }
            r10 = r5.source;
            if (r10 === r9) { block = 279; continue; }
          case 101:
            if (r6) { block = 150; continue; }
            r10 = r8[0];
            r6 = r8[1];
            r6 = r6[23];
            r2 = void 0;
            r6 = Reflect.apply(r10, r2, [r6]);
            r11 = r6.splitEnrichedSource;
            r10 = r7[0];
            r3 = r8[6];
            r6 = r7[6];
            r12 = Reflect.apply(r11, r2, [r10, r3, r6]);
            block = 179; continue;
          case 150:
            r6 = r7[11];
            r6 = r6.current;
            r11 = r6.splitter;
            r10 = r11.split;
            r6 = r7[0];
            r12 = Reflect.apply(r10, r11, [r6]);
          case 179:
            r6 = r12.length;
            r0 = 0;
            if (r6 === r0) { block = 277; continue; }
            r6 = H.scope(env);
            r10 = r7[12];
            r7 = r10.current;
            r6[0] = r7;
            r7 = globalThis;
            r7 = H.globalValue("Map");
            r11 = void 0;
            r16 = r11;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r11;
            r6[1] = r7;
            r11 = r12.map;
            r6 = make32808(r6);
            r6 = Reflect.apply(r11, r12, [r6]);
            r10.current = r7;
            if (!r4) { block = 275; continue; }
            r7 = {source: null, parts: null};
            r7.source = r9;
            r7.parts = r6;
            r8[8] = r7;
          case 275:
            return r6;
          case 277:
            return r1;
          case 279:
            r5 = r5.parts;
            return r5;
          case 287:
            return r1;
        }
      }
    }, env);
  }

  // F24562
  function make24562(env) {
    return H.capture(function fn24562(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r7 = arg1;
      r4[0] = r7;
      r5 = arg2;
      r4[1] = r5;
      r2 = r7.kind;
      r1 = "md";
      if (!(r2 === r1)) {
        r1 = env.p;
        r2 = r1[5];
        r3 = r2.jsx;
        r1 = r1[3];
        r2 = r1.View;
        r1 = {children: null};
        r8 = r7.blocks;
        r6 = r8.map;
        r4 = make32809(r4);
        r4 = Reflect.apply(r6, r8, [r4]);
        r1.children = r4;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2, r1, r5]);
      } else {
        r6 = env;
        r2 = env.p;
        r3 = r2[5];
        r4 = r3.jsx;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[26];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.EnrichedMarkdown;
        r2 = {markdown: null, theme: null, fontSize: null, scale: null, selectionColor: null, streaming: null};
        r7 = r7.text;
        r2.markdown = r7;
        r7 = r6[8];
        r2.theme = r7;
        r8 = r6[3];
        r7 = r6[10];
        r8 = r8 * r7;
        r2.fontSize = r8;
        r2.scale = r7;
        r7 = r6[1];
        r7 = r7.selectionColor;
        r2.selectionColor = r7;
        r6 = r6[5];
        r2.streaming = r6;
        r1 = Reflect.apply(r4, r0, [r3, r2, r5]);
      }
      return r1;
    }, env);
  }

  // F24563
  function make24563(env) {
    return H.capture(function fn24563(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = env;
      r7 = arg2;
      r5 = r6[15];
      if (!(r7 < r5)) {
        r10 = arg1;
        r5 = env.p;
        r8 = r5[5];
        r9 = r8.jsx;
        r8 = r5[7];
        r5 = {block: null, index: null, first: null, isLast: null, theme: null, textStyle: null, baseFontSize: null, highlight: null, streaming: null};
        r5.block = r10;
        r5.index = r7;
        r0 = 0;
        r2 = r7 === r0;
        r5.first = r2;
        r10 = r6[14];
        r10 = r10.length;
        r0 = 1;
        r1 = r10 - r0;
        r2 = r7 === r1;
        r5.isLast = r2;
        r10 = r6[8];
        r5.theme = r10;
        r10 = r6[2];
        r5.textStyle = r10;
        r11 = r6[3];
        r12 = r6[7];
        r3 = null;
        r4 = r12 == r3;
        r2 = void 0;
        r10 = void 0;
        if (!(r4)) {
          r10 = r12.scale;
        }
        if (!(!(r10 == r3))) {
          r10 = r0;
        }
        r10 = r11 * r10;
        r5.baseFontSize = r10;
        r10 = r6[4];
        r5.highlight = r10;
        r10 = r6[5];
        r5.streaming = r10;
        r5 = Reflect.apply(r9, r2, [r8, r5, r7]);
      } else {
        r6 = r6[9];
        r6 = r6.elements;
        r5 = r6[r7];
      }
      return r5;
    }, env);
  }

  // F24564
  function make24564(env) {
    return H.capture(function fn24564(arg1) {
      const value = env[0];
      const get_submit = value.submit;
      return Reflect.apply(get_submit, value, [arg1]);
    }, env);
  }

  // F32808
  function make32808(env) {
    return H.capture(function fn32808(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arg1;
      r1 = r3.kind;
      r5 = "md";
      if (!(r1 === r5)) {
        r6 = r3.text;
      } else {
        r1 = env.p.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[25];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r4 = r1.highlightAssistantMarkdown;
        r2 = r3.text;
        r1 = env.p;
        r1 = r1[4];
        r6 = Reflect.apply(r4, r0, [r2, r1]);
      }
      r2 = env;
      r8 = r3.kind;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r7 = r1.concat;
      r4 = "\u0000";
      r1 = "";
      r4 = Reflect.apply(r7, r1, [r8, r4, r6]);
      r7 = r2[0];
      r1 = r7.get;
      r1 = Reflect.apply(r1, r7, [r4]);
      r0 = null;
      r7 = r6;
      if (!(!(r1 == r0))) {
        r3 = r3.kind;
        if (!(r3 === r5)) {
          r6 = {kind: "js", text: null};
          r6.text = r7;
        } else {
          r3 = {kind: "md", text: null};
          r3.text = r7;
          r6 = r3;
        }
        r3 = r6.kind;
        if (!(r3 === r5)) {
          r5 = env.p.p;
          r3 = {kind: "js", blocks: null};
          r7 = r5[0];
          r5 = r5[1];
          r5 = r5[10];
          r0 = void 0;
          r5 = Reflect.apply(r7, r0, [r5]);
          r7 = r5.parseBlocks;
          r5 = r6.text;
          r5 = Reflect.apply(r7, r0, [r5]);
          r3.blocks = r5;
        } else {
          r5 = {kind: "md", text: null};
          r6 = r6.text;
          r5.text = r6;
          r3 = r5;
        }
        r1 = r3;
      }
      r3 = r2[1];
      r2 = r3.set;
      r2 = Reflect.apply(r2, r3, [r4, r1]);
      return r1;
    }, env);
  }

  // F32809
  function make32809(env) {
    return H.capture(function fn32809(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r10 = env;
      r8 = arg2;
      r5 = env.p.p;
      r6 = r5[5];
      r7 = r6.jsx;
      r6 = r5[7];
      r5 = {block: null, index: null, first: null, isLast: null, theme: null, baseFontSize: null, highlight: null, streaming: null};
      r9 = arg1;
      r5.block = r9;
      r5.index = r8;
      r11 = r10[1];
      r0 = 0;
      r2 = r11 === r0;
      if (r2) {
        r2 = r8 === r0;
      }
      r5.first = r2;
      r9 = env.p;
      r12 = r9[13];
      r12 = r12.length;
      r0 = 1;
      r1 = r12 - r0;
      r2 = r11 === r1;
      if (r2) {
        r10 = r10[0];
        r10 = r10.blocks;
        r10 = r10.length;
        r1 = r10 - r0;
        r2 = r8 === r1;
      }
      r5.isLast = r2;
      r10 = r9[8];
      r5.theme = r10;
      r11 = r9[3];
      r12 = r9[7];
      r3 = null;
      r4 = r12 == r3;
      r2 = void 0;
      r10 = void 0;
      if (!(r4)) {
        r10 = r12.scale;
      }
      if (!(!(r10 == r3))) {
        r10 = r0;
      }
      r10 = r11 * r10;
      r5.baseFontSize = r10;
      r10 = r9[4];
      r5.highlight = r10;
      r9 = r9[5];
      r5.streaming = r9;
      r5 = Reflect.apply(r7, r2, [r6, r5, r8]);
      return r5;
    }, env);
  }

  return make1946(void 0);
};
