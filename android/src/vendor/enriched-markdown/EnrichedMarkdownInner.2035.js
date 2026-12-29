// Metro 2035 · EnrichedMarkdownInner
module.exports = function(H) {
  // F2036
  function make2036(env) {
    return H.capture(function module2035(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make14398(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EnrichedMarkdown = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[2] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[3] = imported4;
      const value7 = [];
      const value8 = [24, 34];
      value7[0] = value8;
      const value9 = [22, 32];
      value7[1] = value9;
      const value10 = [20, 30];
      value7[2] = value10;
      const value11 = [16, 28];
      value7[3] = value11;
      const value12 = [14, 24];
      value7[4] = value12;
      const value13 = [12, 21];
      value7[5] = value13;
      scope[4] = value7;
      scope[5] = 16;
      const get_default2 = value4.default;
      const get_memo = get_default2.memo;
      const fn_EnrichedMarkdownInner = make14399(scope);
      const value14 = Reflect.apply(get_memo, get_default2, [fn_EnrichedMarkdownInner]);
      exports.EnrichedMarkdown = value14;
      return void 0;
    }, env);
  }

  // F14398 · _temp
  function make14398(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F14399 · EnrichedMarkdownInner
  function make14399(env) {
    return H.capture(function EnrichedMarkdownInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r30 = H.scope(env);
            r8 = arg1;
            r21 = r6[0];
            r5 = r6[1];
            r7 = r5[4];
            r2 = void 0;
            r7 = Reflect.apply(r21, r2, [r7]);
            r7 = r7.c;
            r0 = 166;
            r7 = Reflect.apply(r7, r2, [r0]);
            r16 = r8.markdown;
            r26 = r8.theme;
            r30[0] = r26;
            r13 = r8.fontSize;
            r14 = r8.scale;
            r10 = r8.streaming;
            r9 = r8.style;
            r24 = r8.styleOverrides;
            r22 = r8.md4cFlags;
            r12 = r8.lineHeight;
            r11 = r8.selectionColor;
            r8 = r8.selectionActions;
            r0 = 1;
            r23 = r0;
            if (r14 === r2) { block = 123; continue; }
            r23 = r14;
          case 123:
            r30[1] = r23;
            r14 = false;
            if (r10 === r2) { block = 136; continue; }
            r14 = r10;
          case 136:
            r18 = true;
            if (r8 === r2) { block = 145; continue; }
            r18 = r8;
          case 145:
            r8 = r5[5];
            r8 = Reflect.apply(r21, r2, [r8]);
            r8 = r8.useT;
            r15 = Reflect.apply(r8, r2, []);
            r30[2] = r15;
            r8 = r5[6];
            r8 = Reflect.apply(r21, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r8 = r8.colors;
            r10 = r5[7];
            r10 = Reflect.apply(r21, r2, [r10]);
            r10 = r10.useAttachmentScope;
            r17 = Reflect.apply(r10, r2, []);
            r30[3] = r17;
            r10 = r5[8];
            r10 = Reflect.apply(r21, r2, [r10]);
            r10 = r10.useChatFileLink;
            r19 = Reflect.apply(r10, r2, []);
            r30[4] = r19;
            r10 = r5[9];
            r10 = Reflect.apply(r21, r2, [r10]);
            r10 = r10.useChatSelectionSource;
            r27 = Reflect.apply(r10, r2, []);
            r30[5] = r27;
            r10 = r5[10];
            r10 = Reflect.apply(r21, r2, [r10]);
            r10 = r10.useChatImagePreview;
            r25 = Reflect.apply(r10, r2, []);
            r30[6] = r25;
            r10 = r5[9];
            r10 = Reflect.apply(r21, r2, [r10]);
            r10 = r10.useChatSelectionMenuItems;
            r20 = Reflect.apply(r10, r2, [r18]);
            r10 = r7[0];
            if (!(r10 === r27)) { block = 340; continue; }
            r10 = r7[1];
            if (!(r10 === r19)) { block = 340; continue; }
            r10 = r7[2];
            if (!(r10 === r25)) { block = 340; continue; }
            r10 = r7[3];
            if (!(r10 === r17)) { block = 340; continue; }
            r18 = r7[4];
            block = 379; continue;
          case 340:
            r10 = make25147(r30);
            r1 = 0;
            r7[r1] = r27;
            r7[r0] = r19;
            r0 = 2;
            r7[r0] = r25;
            r0 = 3;
            r7[r0] = r17;
            r0 = 4;
            r7[r0] = r10;
            r18 = r10;
          case 379:
            r30[7] = r18;
            r10 = r7[5];
            if (!(r10 === r18)) { block = 397; continue; }
            r17 = r7[6];
            block = 419; continue;
          case 397:
            r10 = make25148(r30);
            r0 = 5;
            r7[r0] = r18;
            r0 = 6;
            r7[r0] = r10;
            r17 = r10;
          case 419:
            r10 = r7[7];
            if (!(r10 === r15)) { block = 433; continue; }
            r19 = r7[8];
            block = 455; continue;
          case 433:
            r10 = make25149(r30);
            r0 = 7;
            r7[r0] = r15;
            r0 = 8;
            r7[r0] = r10;
            r19 = r10;
          case 455:
            r10 = r7[9];
            if (!(r10 === r25)) { block = 469; continue; }
            r18 = r7[10];
            block = 491; continue;
          case 469:
            r10 = make25150(r30);
            r0 = 9;
            r7[r0] = r25;
            r0 = 10;
            r7[r0] = r10;
            r18 = r10;
          case 491:
            r10 = r26.codeLight;
            if (r10) { block = 912; continue; }
            r25 = r7[12];
            r10 = globalThis;
            r28 = H.globalValue("Symbol");
            r27 = r28.for;
            r10 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r27, r28, [r10]);
            if (r25 === r10) { block = 542; continue; }
            r25 = r7[12];
            block = 907; continue;
          case 542:
            r10 = {keyword: null, string: null, comment: null, constant: null, function: null, number: null, type: null, property: null, tag: null, attribute: null, operator: null, operatorColor: null, punctuation: null, variable: null, embedded: null};
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.TOKEN_COLORS;
            r27 = r27.keyword;
            r10.keyword = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.TOKEN_COLORS;
            r27 = r27.string;
            r10.string = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.TOKEN_COLORS;
            r27 = r27.comment;
            r10.comment = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.TOKEN_COLORS;
            r27 = r27.constant;
            r10.constant = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.TOKEN_COLORS;
            r27 = r27.function;
            r10.function = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.TOKEN_COLORS;
            r27 = r27.number;
            r10.number = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.TOKEN_COLORS;
            r27 = r27.parameter;
            r10.type = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.TOKEN_COLORS;
            r27 = r27.constant;
            r10.property = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.TOKEN_COLORS;
            r27 = r27.keyword;
            r10.tag = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.TOKEN_COLORS;
            r27 = r27.number;
            r10.attribute = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.DEFAULT_CODE_FG;
            r10.operator = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.DEFAULT_CODE_FG;
            r10.operatorColor = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.DEFAULT_CODE_FG;
            r10.punctuation = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.DEFAULT_CODE_FG;
            r10.variable = r27;
            r27 = r5[13];
            r27 = Reflect.apply(r21, r2, [r27]);
            r27 = r27.DEFAULT_CODE_FG;
            r10.embedded = r27;
            r0 = 12;
            r7[r0] = r10;
            r25 = r10;
          case 907:
            block = 1319; continue;
          case 912:
            r27 = r7[11];
            r10 = globalThis;
            r29 = H.globalValue("Symbol");
            r28 = r29.for;
            r10 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r28, r29, [r10]);
            if (r27 === r10) { block = 951; continue; }
            r10 = r7[11];
            block = 1316; continue;
          case 951:
            r27 = {keyword: null, string: null, comment: null, constant: null, function: null, number: null, type: null, property: null, tag: null, attribute: null, operator: null, operatorColor: null, punctuation: null, variable: null, embedded: null};
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_TOKEN_COLORS;
            r28 = r28.keyword;
            r27.keyword = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_TOKEN_COLORS;
            r28 = r28.string;
            r27.string = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_TOKEN_COLORS;
            r28 = r28.comment;
            r27.comment = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_TOKEN_COLORS;
            r28 = r28.constant;
            r27.constant = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_TOKEN_COLORS;
            r28 = r28.function;
            r27.function = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_TOKEN_COLORS;
            r28 = r28.number;
            r27.number = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_TOKEN_COLORS;
            r28 = r28.parameter;
            r27.type = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_TOKEN_COLORS;
            r28 = r28.constant;
            r27.property = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_TOKEN_COLORS;
            r28 = r28.keyword;
            r27.tag = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_TOKEN_COLORS;
            r28 = r28.number;
            r27.attribute = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_CODE_FG;
            r27.operator = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_CODE_FG;
            r27.operatorColor = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_CODE_FG;
            r27.punctuation = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_CODE_FG;
            r27.variable = r28;
            r28 = r5[13];
            r28 = Reflect.apply(r21, r2, [r28]);
            r28 = r28.LIGHT_CODE_FG;
            r27.embedded = r28;
            r0 = 11;
            r7[r0] = r27;
            r10 = r27;
          case 1316:
            r25 = r10;
          case 1319:
            r10 = r7[13];
            if (!(r10 === r13)) { block = 1333; continue; }
            r43 = r7[14];
            block = 1368; continue;
          case 1333:
            r10 = globalThis;
            r27 = H.globalValue("Math");
            r10 = r27.round;
            r10 = Reflect.apply(r10, r27, [r13]);
            r0 = 13;
            r7[r0] = r13;
            r0 = 14;
            r7[r0] = r10;
            r43 = r10;
          case 1368:
            r10 = r7[15];
            if (!(r10 === r13)) { block = 1390; continue; }
            r10 = r7[16];
            if (!(r10 === r12)) { block = 1390; continue; }
            r29 = r7[17];
            block = 1455; continue;
          case 1390:
            r10 = globalThis;
            r28 = H.globalValue("Math");
            r27 = r28.round;
            r4 = null;
            r10 = r12;
            if (!(r10 == r4)) { block = 1426; continue; }
            r0 = 1.75;
            r10 = r13 * r0;
          case 1426:
            r10 = Reflect.apply(r27, r28, [r10]);
            r0 = 15;
            r7[r0] = r13;
            r0 = 16;
            r7[r0] = r12;
            r0 = 17;
            r7[r0] = r10;
            r29 = r10;
          case 1455:
            r10 = r7[18];
            if (!(r10 === r23)) { block = 1529; continue; }
            r12 = r7[19];
            r10 = r26.fontFamily;
            if (!(r12 === r10)) { block = 1529; continue; }
            r12 = r7[20];
            r10 = r26.fontWeight;
            if (!(r12 === r10)) { block = 1529; continue; }
            r12 = r7[21];
            r10 = r26.heading;
            if (!(r12 === r10)) { block = 1529; continue; }
            r27 = r7[22];
            r30[8] = r27;
            r39 = r7[23];
            r30[9] = r39;
            r28 = r7[24];
            block = 1732; continue;
          case 1529:
            r13 = r26.fontFamily;
            r10 = null;
            if (!r13) { block = 1559; continue; }
            r13 = {fontFamily: null};
            r31 = r26.fontFamily;
            r13.fontFamily = r31;
            r10 = r13;
          case 1559:
            r30[8] = r10;
            r31 = r7[25];
            r13 = r26.fontWeight;
            if (!(r31 === r13)) { block = 1582; continue; }
            r13 = r7[26];
            block = 1632; continue;
          case 1582:
            r31 = r26.fontWeight;
            r12 = null;
            if (!r31) { block = 1610; continue; }
            r31 = {fontWeight: null};
            r32 = r26.fontWeight;
            r31.fontWeight = r32;
            r12 = r31;
          case 1610:
            r31 = r26.fontWeight;
            r0 = 25;
            r7[r0] = r31;
            r0 = 26;
            r7[r0] = r12;
            r13 = r12;
          case 1632:
            r12 = {};
            r30[9] = r12;
            r32 = r6[4];
            r31 = r32.forEach;
            r30 = make25151(r30);
            r30 = Reflect.apply(r31, r32, [r30]);
            r0 = 18;
            r7[r0] = r23;
            r30 = r26.fontFamily;
            r0 = 19;
            r7[r0] = r30;
            r30 = r26.fontWeight;
            r0 = 20;
            r7[r0] = r30;
            r30 = r26.heading;
            r0 = 21;
            r7[r0] = r30;
            r0 = 22;
            r7[r0] = r10;
            r0 = 23;
            r7[r0] = r12;
            r0 = 24;
            r7[r0] = r13;
            r28 = r13;
            r39 = r12;
            r27 = r10;
          case 1732:
            r10 = r7[27];
            if (!(r10 === r27)) { block = 1746; continue; }
            r13 = r7[28];
            block = 1774; continue;
          case 1746:
            r4 = null;
            r10 = r27;
            if (!(r27 == r4)) { block = 1757; continue; }
            r10 = {};
          case 1757:
            r0 = 27;
            r7[r0] = r27;
            r0 = 28;
            r7[r0] = r10;
            r13 = r10;
          case 1774:
            r10 = r7[29];
            if (!(r10 === r28)) { block = 1788; continue; }
            r12 = r7[30];
            block = 1816; continue;
          case 1788:
            r4 = null;
            r10 = r28;
            if (!(r28 == r4)) { block = 1799; continue; }
            r10 = {};
          case 1799:
            r0 = 29;
            r7[r0] = r28;
            r0 = 30;
            r7[r0] = r10;
            r12 = r10;
          case 1816:
            r10 = r7[31];
            if (!(r10 === r43)) { block = 1867; continue; }
            r10 = r7[32];
            if (!(r10 === r29)) { block = 1867; continue; }
            r10 = r7[33];
            if (!(r10 === r13)) { block = 1867; continue; }
            r10 = r7[34];
            if (!(r10 === r12)) { block = 1867; continue; }
            r30 = r7[35];
            r10 = r26.text;
            if (!(r30 === r10)) { block = 1867; continue; }
            r38 = r7[36];
            block = 1972; continue;
          case 1867:
            r10 = {fontSize: null, lineHeight: null, color: null, marginBottom: null};
            r10.fontSize = r43;
            r10.lineHeight = r29;
            r30 = r26.text;
            r10.color = r30;
            r4 = r6[5];
            r10.marginBottom = r4;
            r48 = r10;
            r47 = r13;
            r30 = H.spread(r48, r47);
            r48 = r10;
            r47 = r12;
            r30 = H.spread(r48, r47);
            r0 = 31;
            r7[r0] = r43;
            r0 = 32;
            r7[r0] = r29;
            r0 = 33;
            r7[r0] = r13;
            r0 = 34;
            r7[r0] = r12;
            r12 = r26.text;
            r0 = 35;
            r7[r0] = r12;
            r0 = 36;
            r7[r0] = r10;
            r38 = r10;
          case 1972:
            r30 = r26.quoteBar;
            r4 = null;
            if (!(r30 == r4)) { block = 1990; continue; }
            r30 = r26.hr;
          case 1990:
            r10 = r7[37];
            if (!(r10 === r27)) { block = 2004; continue; }
            r13 = r7[38];
            block = 2030; continue;
          case 2004:
            r10 = r27;
            if (!(r27 == r4)) { block = 2013; continue; }
            r10 = {};
          case 2013:
            r0 = 37;
            r7[r0] = r27;
            r0 = 38;
            r7[r0] = r10;
            r13 = r10;
          case 2030:
            r10 = r7[39];
            if (!(r10 === r28)) { block = 2044; continue; }
            r12 = r7[40];
            block = 2070; continue;
          case 2044:
            r10 = r28;
            if (!(r28 == r4)) { block = 2053; continue; }
            r10 = {};
          case 2053:
            r0 = 39;
            r7[r0] = r28;
            r0 = 40;
            r7[r0] = r10;
            r12 = r10;
          case 2070:
            r10 = r7[41];
            if (!(r10 === r43)) { block = 2130; continue; }
            r10 = r7[42];
            if (!(r10 === r29)) { block = 2130; continue; }
            r10 = r7[43];
            if (!(r10 === r30)) { block = 2130; continue; }
            r10 = r7[44];
            if (!(r10 === r13)) { block = 2130; continue; }
            r10 = r7[45];
            if (!(r10 === r12)) { block = 2130; continue; }
            r31 = r7[46];
            r10 = r26.quoteText;
            if (!(r31 === r10)) { block = 2130; continue; }
            r37 = r7[47];
            block = 2248; continue;
          case 2130:
            r10 = {fontSize: null, lineHeight: null, color: null, borderColor: null, borderWidth: 3, gapWidth: 12, padding: 4, backgroundColor: "transparent", marginBottom: null};
            r10.fontSize = r43;
            r10.lineHeight = r29;
            r31 = r26.quoteText;
            r10.color = r31;
            r10.borderColor = r30;
            r3 = r6[5];
            r10.marginBottom = r3;
            r48 = r10;
            r47 = r13;
            r31 = H.spread(r48, r47);
            r48 = r10;
            r47 = r12;
            r31 = H.spread(r48, r47);
            r0 = 41;
            r7[r0] = r43;
            r0 = 42;
            r7[r0] = r29;
            r0 = 43;
            r7[r0] = r30;
            r0 = 44;
            r7[r0] = r13;
            r0 = 45;
            r7[r0] = r12;
            r12 = r26.quoteText;
            r0 = 46;
            r7[r0] = r12;
            r0 = 47;
            r7[r0] = r10;
            r37 = r10;
          case 2248:
            r10 = r7[48];
            if (!(r10 === r27)) { block = 2262; continue; }
            r13 = r7[49];
            block = 2288; continue;
          case 2262:
            r10 = r27;
            if (!(r27 == r4)) { block = 2271; continue; }
            r10 = {};
          case 2271:
            r0 = 48;
            r7[r0] = r27;
            r0 = 49;
            r7[r0] = r10;
            r13 = r10;
          case 2288:
            r10 = r7[50];
            if (!(r10 === r28)) { block = 2302; continue; }
            r12 = r7[51];
            block = 2328; continue;
          case 2302:
            r10 = r28;
            if (!(r28 == r4)) { block = 2311; continue; }
            r10 = {};
          case 2311:
            r0 = 50;
            r7[r0] = r28;
            r0 = 51;
            r7[r0] = r10;
            r12 = r10;
          case 2328:
            r10 = r7[52];
            if (!(r10 === r43)) { block = 2396; continue; }
            r10 = r7[53];
            if (!(r10 === r29)) { block = 2396; continue; }
            r10 = r7[54];
            if (!(r10 === r13)) { block = 2396; continue; }
            r10 = r7[55];
            if (!(r10 === r12)) { block = 2396; continue; }
            r30 = r7[56];
            r10 = r26.listBullet;
            if (!(r30 === r10)) { block = 2396; continue; }
            r30 = r7[57];
            r10 = r26.text;
            if (!(r30 === r10)) { block = 2396; continue; }
            r36 = r7[58];
            block = 2534; continue;
          case 2396:
            r10 = {fontSize: null, lineHeight: null, color: null, bulletColor: null, markerColor: null, gapWidth: 6, marginLeft: 8, marginBottom: null};
            r10.fontSize = r43;
            r10.lineHeight = r29;
            r30 = r26.text;
            r10.color = r30;
            r30 = r26.listBullet;
            r10.bulletColor = r30;
            r30 = r26.listBullet;
            r10.markerColor = r30;
            r3 = r6[5];
            r10.marginBottom = r3;
            r48 = r10;
            r47 = r13;
            r30 = H.spread(r48, r47);
            r48 = r10;
            r47 = r12;
            r30 = H.spread(r48, r47);
            r0 = 52;
            r7[r0] = r43;
            r0 = 53;
            r7[r0] = r29;
            r0 = 54;
            r7[r0] = r13;
            r0 = 55;
            r7[r0] = r12;
            r12 = r26.listBullet;
            r0 = 56;
            r7[r0] = r12;
            r12 = r26.text;
            r0 = 57;
            r7[r0] = r12;
            r0 = 58;
            r7[r0] = r10;
            r36 = r10;
          case 2534:
            r10 = r7[59];
            if (!(r10 === r23)) { block = 2548; continue; }
            r13 = r7[60];
            block = 2590; continue;
          case 2548:
            r10 = globalThis;
            r12 = H.globalValue("Math");
            r10 = r12.round;
            r0 = 15;
            r0 = r0 * r23;
            r10 = Reflect.apply(r10, r12, [r0]);
            r0 = 59;
            r7[r0] = r23;
            r0 = 60;
            r7[r0] = r10;
            r13 = r10;
          case 2590:
            r10 = r7[61];
            if (!(r10 === r23)) { block = 2604; continue; }
            r12 = r7[62];
            block = 2646; continue;
          case 2604:
            r10 = globalThis;
            r29 = H.globalValue("Math");
            r10 = r29.round;
            r0 = 22;
            r0 = r0 * r23;
            r10 = Reflect.apply(r10, r29, [r0]);
            r0 = 61;
            r7[r0] = r23;
            r0 = 62;
            r7[r0] = r10;
            r12 = r10;
          case 2646:
            r10 = r7[63];
            if (!(r10 === r25)) { block = 2704; continue; }
            r10 = r7[64];
            if (!(r10 === r13)) { block = 2704; continue; }
            r10 = r7[65];
            if (!(r10 === r12)) { block = 2704; continue; }
            r29 = r7[66];
            r10 = r26.codeBg;
            if (!(r29 === r10)) { block = 2704; continue; }
            r29 = r7[67];
            r10 = r26.codeText;
            if (!(r29 === r10)) { block = 2704; continue; }
            r35 = r7[68];
            block = 2815; continue;
          case 2704:
            r10 = {fontSize: null, lineHeight: null, color: null, backgroundColor: null, borderColor: "transparent", borderWidth: 0, borderRadius: 12, padding: 16, wrap: true, syntaxColors: null, marginTop: null, marginBottom: null};
            r10.fontSize = r13;
            r10.lineHeight = r12;
            r29 = r26.codeText;
            r10.color = r29;
            r29 = r26.codeBg;
            r10.backgroundColor = r29;
            r10.syntaxColors = r25;
            r3 = r6[5];
            r10.marginTop = r3;
            r10.marginBottom = r3;
            r0 = 63;
            r7[r0] = r25;
            r0 = 64;
            r7[r0] = r13;
            r0 = 65;
            r7[r0] = r12;
            r12 = r26.codeBg;
            r0 = 66;
            r7[r0] = r12;
            r12 = r26.codeText;
            r0 = 67;
            r7[r0] = r12;
            r0 = 68;
            r7[r0] = r10;
            r35 = r10;
          case 2815:
            r10 = r7[69];
            if (!(r10 === r23)) { block = 2829; continue; }
            r12 = r7[70];
            block = 2871; continue;
          case 2829:
            r10 = globalThis;
            r13 = H.globalValue("Math");
            r10 = r13.round;
            r0 = 14;
            r0 = r0 * r23;
            r10 = Reflect.apply(r10, r13, [r0]);
            r0 = 69;
            r7[r0] = r23;
            r0 = 70;
            r7[r0] = r10;
            r12 = r10;
          case 2871:
            r10 = r7[71];
            if (!(r10 === r12)) { block = 2913; continue; }
            r13 = r7[72];
            r10 = r26.codeText;
            if (!(r13 === r10)) { block = 2913; continue; }
            r13 = r7[73];
            r10 = r26.inlineCodeBg;
            if (!(r13 === r10)) { block = 2913; continue; }
            r34 = r7[74];
            block = 3000; continue;
          case 2913:
            r10 = {fontFamily: "monospace", fontSize: null, color: null, backgroundColor: null, borderColor: null};
            r10.fontSize = r12;
            r13 = r26.codeText;
            r10.color = r13;
            r13 = r26.inlineCodeBg;
            r10.backgroundColor = r13;
            r13 = r26.inlineCodeBg;
            r10.borderColor = r13;
            r0 = 71;
            r7[r0] = r12;
            r12 = r26.codeText;
            r0 = 72;
            r7[r0] = r12;
            r12 = r26.inlineCodeBg;
            r0 = 73;
            r7[r0] = r12;
            r0 = 74;
            r7[r0] = r10;
            r34 = r10;
          case 3000:
            r12 = r7[75];
            r10 = r26.link;
            if (!(r12 === r10)) { block = 3020; continue; }
            r33 = r7[76];
            block = 3063; continue;
          case 3020:
            r10 = {color: null, underline: false};
            r12 = r26.link;
            r10.color = r12;
            r12 = r26.link;
            r0 = 75;
            r7[r0] = r12;
            r0 = 76;
            r7[r0] = r10;
            r33 = r10;
          case 3063:
            r13 = r7[77];
            r10 = globalThis;
            r29 = H.globalValue("Symbol");
            r12 = r29.for;
            r25 = "react.memo_cache_sentinel";
            r12 = Reflect.apply(r12, r29, [r25]);
            if (r13 === r12) { block = 3099; continue; }
            r42 = r7[77];
            block = 3119; continue;
          case 3099:
            r12 = {fontWeight: "bold"};
            r0 = 77;
            r7[r0] = r12;
            r42 = r12;
          case 3119:
            r13 = r7[78];
            r29 = H.globalValue("Symbol");
            r12 = r29.for;
            r12 = Reflect.apply(r12, r29, [r25]);
            if (r13 === r12) { block = 3149; continue; }
            r41 = r7[78];
            block = 3169; continue;
          case 3149:
            r12 = {fontStyle: "italic"};
            r0 = 78;
            r7[r0] = r12;
            r41 = r12;
          case 3169:
            r13 = r7[79];
            r12 = r8.markBg;
            if (!(r13 === r12)) { block = 3202; continue; }
            r13 = r7[80];
            r12 = r26.text;
            if (!(r13 === r12)) { block = 3202; continue; }
            r32 = r7[81];
            block = 3262; continue;
          case 3202:
            r12 = {color: null, backgroundColor: null};
            r13 = r26.text;
            r12.color = r13;
            r13 = r8.markBg;
            r12.backgroundColor = r13;
            r13 = r8.markBg;
            r0 = 79;
            r7[r0] = r13;
            r13 = r26.text;
            r0 = 80;
            r7[r0] = r13;
            r0 = 81;
            r7[r0] = r12;
            r32 = r12;
          case 3262:
            r13 = r7[82];
            r12 = r26.hr;
            if (!(r13 === r12)) { block = 3282; continue; }
            r31 = r7[83];
            block = 3325; continue;
          case 3282:
            r12 = {color: null, height: 1, marginTop: 16, marginBottom: 16};
            r13 = r26.hr;
            r12.color = r13;
            r13 = r26.hr;
            r0 = 82;
            r7[r0] = r13;
            r0 = 83;
            r7[r0] = r12;
            r31 = r12;
          case 3325:
            r12 = r7[84];
            if (!(r12 === r23)) { block = 3339; continue; }
            r45 = r7[85];
            block = 3379; continue;
          case 3339:
            r13 = H.globalValue("Math");
            r12 = r13.round;
            r0 = 13;
            r0 = r0 * r23;
            r12 = Reflect.apply(r12, r13, [r0]);
            r0 = 84;
            r7[r0] = r23;
            r0 = 85;
            r7[r0] = r12;
            r45 = r12;
          case 3379:
            r12 = r7[86];
            if (!(r12 === r23)) { block = 3393; continue; }
            r44 = r7[87];
            block = 3433; continue;
          case 3393:
            r13 = H.globalValue("Math");
            r12 = r13.round;
            r0 = 22;
            r0 = r0 * r23;
            r12 = Reflect.apply(r12, r13, [r0]);
            r0 = 86;
            r7[r0] = r23;
            r0 = 87;
            r7[r0] = r12;
            r44 = r12;
          case 3433:
            r40 = r26.tableBorder;
            if (!(r40 == r4)) { block = 3449; continue; }
            r40 = r26.hr;
          case 3449:
            r12 = r7[88];
            if (!(r12 === r27)) { block = 3463; continue; }
            r29 = r7[89];
            block = 3489; continue;
          case 3463:
            r12 = r27;
            if (!(r27 == r4)) { block = 3472; continue; }
            r12 = {};
          case 3472:
            r0 = 88;
            r7[r0] = r27;
            r0 = 89;
            r7[r0] = r12;
            r29 = r12;
          case 3489:
            r12 = r7[90];
            if (!(r12 === r28)) { block = 3503; continue; }
            r13 = r7[91];
            block = 3529; continue;
          case 3503:
            r12 = r28;
            if (!(r28 == r4)) { block = 3512; continue; }
            r12 = {};
          case 3512:
            r0 = 90;
            r7[r0] = r28;
            r0 = 91;
            r7[r0] = r12;
            r13 = r12;
          case 3529:
            r12 = r7[92];
            if (!(r12 === r45)) { block = 3605; continue; }
            r12 = r7[93];
            if (!(r12 === r44)) { block = 3605; continue; }
            r12 = r7[94];
            if (!(r12 === r40)) { block = 3605; continue; }
            r12 = r7[95];
            if (!(r12 === r29)) { block = 3605; continue; }
            r12 = r7[96];
            if (!(r12 === r13)) { block = 3605; continue; }
            r30 = r7[97];
            r12 = r26.codeBg;
            if (!(r30 === r12)) { block = 3605; continue; }
            r30 = r7[98];
            r12 = r26.text;
            if (!(r30 === r12)) { block = 3605; continue; }
            r30 = r7[99];
            block = 3757; continue;
          case 3605:
            r12 = {fontSize: null, lineHeight: null, color: null, borderColor: null, borderWidth: 1, borderRadius: 12, cellPaddingHorizontal: 12, cellPaddingVertical: 8, headerBackgroundColor: null, headerTextColor: null, rowEvenBackgroundColor: "transparent", rowOddBackgroundColor: "transparent", marginTop: null, marginBottom: null};
            r12.fontSize = r45;
            r12.lineHeight = r44;
            r46 = r26.text;
            r12.color = r46;
            r12.borderColor = r40;
            r46 = r26.codeBg;
            r12.headerBackgroundColor = r46;
            r46 = r26.text;
            r12.headerTextColor = r46;
            r3 = r6[5];
            r12.marginTop = r3;
            r12.marginBottom = r3;
            r48 = r12;
            r47 = r29;
            r46 = H.spread(r48, r47);
            r48 = r12;
            r47 = r13;
            r46 = H.spread(r48, r47);
            r0 = 92;
            r7[r0] = r45;
            r0 = 93;
            r7[r0] = r44;
            r0 = 94;
            r7[r0] = r40;
            r0 = 95;
            r7[r0] = r29;
            r0 = 96;
            r7[r0] = r13;
            r13 = r26.codeBg;
            r0 = 97;
            r7[r0] = r13;
            r13 = r26.text;
            r0 = 98;
            r7[r0] = r13;
            r0 = 99;
            r7[r0] = r12;
            r30 = r12;
          case 3757:
            r13 = r7[100];
            r12 = r26.link;
            if (!(r13 === r12)) { block = 3804; continue; }
            r13 = r7[101];
            r12 = r26.listBullet;
            if (!(r13 === r12)) { block = 3804; continue; }
            r13 = r7[102];
            r12 = r26.text;
            if (!(r13 === r12)) { block = 3804; continue; }
            r29 = r7[103];
            block = 3916; continue;
          case 3804:
            r12 = {checkedColor: null, borderColor: null, checkmarkColor: null, checkedTextColor: null};
            r13 = r26.link;
            r12.checkedColor = r13;
            r13 = r26.listBullet;
            r12.borderColor = r13;
            r13 = r5[14];
            r13 = Reflect.apply(r21, r2, [r13]);
            r13 = r13.ink;
            r13 = r13.onDark;
            r12.checkmarkColor = r13;
            r13 = r26.text;
            r12.checkedTextColor = r13;
            r13 = r26.link;
            r0 = 100;
            r7[r0] = r13;
            r13 = r26.listBullet;
            r0 = 101;
            r7[r0] = r13;
            r13 = r26.text;
            r0 = 102;
            r7[r0] = r13;
            r0 = 103;
            r7[r0] = r12;
            r29 = r12;
          case 3916:
            r12 = r7[104];
            if (!(r12 === r27)) { block = 3930; continue; }
            r40 = r7[105];
            block = 3956; continue;
          case 3930:
            r12 = r27;
            if (!(r27 == r4)) { block = 3939; continue; }
            r12 = {};
          case 3939:
            r0 = 104;
            r7[r0] = r27;
            r0 = 105;
            r7[r0] = r12;
            r40 = r12;
          case 3956:
            r12 = r7[106];
            if (!(r12 === r28)) { block = 3970; continue; }
            r13 = r7[107];
            block = 3996; continue;
          case 3970:
            r12 = r28;
            if (!(r12 == r4)) { block = 3979; continue; }
            r12 = {};
          case 3979:
            r0 = 106;
            r7[r0] = r28;
            r0 = 107;
            r7[r0] = r12;
            r13 = r12;
          case 3996:
            r12 = r7[108];
            if (!(r12 === r43)) { block = 4039; continue; }
            r12 = r7[109];
            if (!(r12 === r40)) { block = 4039; continue; }
            r12 = r7[110];
            if (!(r12 === r13)) { block = 4039; continue; }
            r28 = r7[111];
            r12 = r26.text;
            if (!(r28 === r12)) { block = 4039; continue; }
            r28 = r7[112];
            block = 4125; continue;
          case 4039:
            r12 = {color: null, fontSize: null, backgroundColor: "transparent", padding: 0, marginTop: 8, marginBottom: 8};
            r44 = r26.text;
            r12.color = r44;
            r12.fontSize = r43;
            r48 = r12;
            r47 = r40;
            r44 = H.spread(r48, r47);
            r48 = r12;
            r47 = r13;
            r44 = H.spread(r48, r47);
            r0 = 108;
            r7[r0] = r43;
            r0 = 109;
            r7[r0] = r40;
            r0 = 110;
            r7[r0] = r13;
            r13 = r26.text;
            r0 = 111;
            r7[r0] = r13;
            r0 = 112;
            r7[r0] = r12;
            r28 = r12;
          case 4125:
            r12 = r7[113];
            if (!(r12 === r27)) { block = 4139; continue; }
            r13 = r7[114];
            block = 4165; continue;
          case 4139:
            r12 = r27;
            if (!(r12 == r4)) { block = 4148; continue; }
            r12 = {};
          case 4148:
            r0 = 113;
            r7[r0] = r27;
            r0 = 114;
            r7[r0] = r12;
            r13 = r12;
          case 4165:
            r12 = r7[115];
            if (!(r12 === r13)) { block = 4192; continue; }
            r27 = r7[116];
            r12 = r26.text;
            if (!(r27 === r12)) { block = 4192; continue; }
            r27 = r7[117];
            block = 4246; continue;
          case 4192:
            r12 = {color: null};
            r40 = r26.text;
            r12.color = r40;
            r48 = r12;
            r47 = r13;
            r40 = H.spread(r48, r47);
            r0 = 115;
            r7[r0] = r13;
            r13 = r26.text;
            r0 = 116;
            r7[r0] = r13;
            r0 = 117;
            r7[r0] = r12;
            r27 = r12;
          case 4246:
            r13 = r7[118];
            r12 = r26.hr;
            if (!(r13 === r12)) { block = 4266; continue; }
            r13 = r7[119];
            block = 4305; continue;
          case 4266:
            r12 = {color: null};
            r40 = r26.hr;
            r12.color = r40;
            r26 = r26.hr;
            r0 = 118;
            r7[r0] = r26;
            r0 = 119;
            r7[r0] = r12;
            r13 = r12;
          case 4305:
            r26 = r7[120];
            r40 = H.globalValue("Symbol");
            r12 = r40.for;
            r12 = Reflect.apply(r12, r40, [r25]);
            if (r26 === r12) { block = 4335; continue; }
            r40 = r7[120];
            block = 4367; continue;
          case 4335:
            r12 = {borderRadius: 12, marginTop: null, marginBottom: null};
            r3 = r6[5];
            r12.marginTop = r3;
            r12.marginBottom = r3;
            r0 = 120;
            r7[r0] = r12;
            r40 = r12;
          case 4367:
            r12 = r7[121];
            if (!(r12 === r39)) { block = 4488; continue; }
            r12 = r7[122];
            if (!(r12 === r38)) { block = 4488; continue; }
            r12 = r7[123];
            if (!(r12 === r37)) { block = 4488; continue; }
            r12 = r7[124];
            if (!(r12 === r36)) { block = 4488; continue; }
            r12 = r7[125];
            if (!(r12 === r35)) { block = 4488; continue; }
            r12 = r7[126];
            if (!(r12 === r34)) { block = 4488; continue; }
            r12 = r7[127];
            if (!(r12 === r33)) { block = 4488; continue; }
            r12 = r7[128];
            if (!(r12 === r32)) { block = 4488; continue; }
            r12 = r7[129];
            if (!(r12 === r31)) { block = 4488; continue; }
            r12 = r7[130];
            if (!(r12 === r30)) { block = 4488; continue; }
            r12 = r7[131];
            if (!(r12 === r29)) { block = 4488; continue; }
            r12 = r7[132];
            if (!(r12 === r28)) { block = 4488; continue; }
            r12 = r7[133];
            if (!(r12 === r27)) { block = 4488; continue; }
            r12 = r7[134];
            if (!(r12 === r13)) { block = 4488; continue; }
            r26 = r7[135];
            block = 4706; continue;
          case 4488:
            r12 = {paragraph: null};
            r12.paragraph = r38;
            r48 = r12;
            r47 = r39;
            r43 = H.spread(r48, r47);
            H.own(r12, "blockquote", r37);
            H.own(r12, "list", r36);
            H.own(r12, "codeBlock", r35);
            H.own(r12, "code", r34);
            H.own(r12, "link", r33);
            H.own(r12, "strong", r42);
            H.own(r12, "em", r41);
            H.own(r12, "highlight", r32);
            H.own(r12, "thematicBreak", r31);
            H.own(r12, "table", r30);
            H.own(r12, "taskList", r29);
            H.own(r12, "math", r28);
            H.own(r12, "inlineMath", r27);
            H.own(r12, "strikethrough", r13);
            H.own(r12, "image", r40);
            r0 = 121;
            r7[r0] = r39;
            r0 = 122;
            r7[r0] = r38;
            r0 = 123;
            r7[r0] = r37;
            r0 = 124;
            r7[r0] = r36;
            r0 = 125;
            r7[r0] = r35;
            r0 = 126;
            r7[r0] = r34;
            r0 = 127;
            r7[r0] = r33;
            r0 = 128;
            r7[r0] = r32;
            r0 = 129;
            r7[r0] = r31;
            r0 = 130;
            r7[r0] = r30;
            r0 = 131;
            r7[r0] = r29;
            r0 = 132;
            r7[r0] = r28;
            r0 = 133;
            r7[r0] = r27;
            r0 = 134;
            r7[r0] = r13;
            r0 = 135;
            r7[r0] = r12;
            r26 = r12;
          case 4706:
            r12 = r7[136];
            if (!(r12 === r26)) { block = 4728; continue; }
            r12 = r7[137];
            if (!(r12 === r24)) { block = 4728; continue; }
            r13 = r7[138];
            block = 4783; continue;
          case 4728:
            r12 = r26;
            if (!r24) { block = 4759; continue; }
            r27 = {};
            r48 = r27;
            r47 = r26;
            r28 = H.spread(r48, r47);
            r48 = r27;
            r47 = r24;
            r28 = H.spread(r48, r47);
            r12 = r27;
          case 4759:
            r0 = 136;
            r7[r0] = r26;
            r0 = 137;
            r7[r0] = r24;
            r0 = 138;
            r7[r0] = r12;
            r13 = r12;
          case 4783:
            r12 = r7[139];
            if (!(r12 === r15)) { block = 4797; continue; }
            r24 = r7[140];
            block = 4823; continue;
          case 4797:
            r12 = "common.copy";
            r12 = Reflect.apply(r15, r2, [r12]);
            r0 = 139;
            r7[r0] = r15;
            r0 = 140;
            r7[r0] = r12;
            r24 = r12;
          case 4823:
            r12 = r7[141];
            if (!(r12 === r24)) { block = 4837; continue; }
            r12 = r7[142];
            block = 4864; continue;
          case 4837:
            r15 = {label: null};
            r15.label = r24;
            r0 = 141;
            r7[r0] = r24;
            r0 = 142;
            r7[r0] = r15;
            r12 = r15;
          case 4864:
            r15 = r7[143];
            r24 = H.globalValue("Symbol");
            r10 = r24.for;
            r10 = Reflect.apply(r10, r24, [r25]);
            if (r15 === r10) { block = 4898; continue; }
            r25 = r7[143];
            r24 = r7[144];
            block = 4938; continue;
          case 4898:
            r10 = {enabled: false};
            r15 = {enabled: false};
            r0 = 143;
            r7[r0] = r10;
            r0 = 144;
            r7[r0] = r15;
            r24 = r15;
            r25 = r10;
          case 4938:
            r10 = r7[145];
            if (!(r10 === r12)) { block = 4952; continue; }
            r15 = r7[146];
            block = 4991; continue;
          case 4952:
            r10 = {copy: null, copyAsMarkdown: null, copyImageUrl: null};
            r10.copy = r12;
            r10.copyAsMarkdown = r25;
            r10.copyImageUrl = r24;
            r0 = 145;
            r7[r0] = r12;
            r0 = 146;
            r7[r0] = r10;
            r15 = r10;
          case 4991:
            r10 = r7[147];
            if (!(r10 === r23)) { block = 5005; continue; }
            r12 = r7[148];
            block = 5042; continue;
          case 5005:
            r10 = r5[15];
            r10 = Reflect.apply(r21, r2, [r10]);
            r10 = r10.systemFontMultiplierCap;
            r10 = Reflect.apply(r10, r2, [r23]);
            r0 = 147;
            r7[r0] = r23;
            r0 = 148;
            r7[r0] = r10;
            r12 = r10;
          case 5042:
            if (!(r11 == r4)) { block = 5052; continue; }
            r11 = r8.selection;
          case 5052:
            r8 = r7[149];
            if (!(r8 === r22)) { block = 5066; continue; }
            r10 = r7[150];
            block = 5103; continue;
          case 5066:
            r8 = {latexMath: true, hardSoftBreaks: false, highlight: true};
            r48 = r8;
            r47 = r22;
            r23 = H.spread(r48, r47);
            r0 = 149;
            r7[r0] = r22;
            r0 = 150;
            r7[r0] = r8;
            r10 = r8;
          case 5103:
            r8 = r7[151];
            if (!(r8 === r20)) { block = 5200; continue; }
            r8 = r7[152];
            if (!(r8 === r19)) { block = 5200; continue; }
            r8 = r7[153];
            if (!(r8 === r18)) { block = 5200; continue; }
            r8 = r7[154];
            if (!(r8 === r17)) { block = 5200; continue; }
            r8 = r7[155];
            if (!(r8 === r16)) { block = 5200; continue; }
            r8 = r7[156];
            if (!(r8 === r15)) { block = 5200; continue; }
            r8 = r7[157];
            if (!(r8 === r14)) { block = 5200; continue; }
            r8 = r7[158];
            if (!(r8 === r13)) { block = 5200; continue; }
            r8 = r7[159];
            if (!(r8 === r12)) { block = 5200; continue; }
            r8 = r7[160];
            if (!(r8 === r11)) { block = 5200; continue; }
            r8 = r7[161];
            if (!(r8 === r10)) { block = 5200; continue; }
            r8 = r7[162];
            block = 5371; continue;
          case 5200:
            r22 = r6[3];
            r22 = r22.jsx;
            r5 = r5[16];
            r5 = Reflect.apply(r21, r2, [r5]);
            r21 = r5.EnrichedMarkdownText;
            r5 = {markdown: null, markdownStyle: null, flavor: "github", selectable: true, maxFontSizeMultiplier: null, enableTaskListItemToggle: false, allowTrailingMargin: false, selectionColor: null, onLinkPress: null, onCopyPress: null, onImagePress: null, selectionMenuConfig: null, contextMenuItems: null, md4cFlags: null, streamingAnimation: null};
            r5.markdown = r16;
            r5.markdownStyle = r13;
            r5.maxFontSizeMultiplier = r12;
            r5.selectionColor = r11;
            r5.onLinkPress = r17;
            r5.onCopyPress = r19;
            r5.onImagePress = r18;
            r5.selectionMenuConfig = r15;
            r5.contextMenuItems = r20;
            r5.md4cFlags = r10;
            r5.streamingAnimation = r14;
            r5 = Reflect.apply(r22, r2, [r21, r5]);
            r0 = 151;
            r7[r0] = r20;
            r0 = 152;
            r7[r0] = r19;
            r0 = 153;
            r7[r0] = r18;
            r0 = 154;
            r7[r0] = r17;
            r0 = 155;
            r7[r0] = r16;
            r0 = 156;
            r7[r0] = r15;
            r0 = 157;
            r7[r0] = r14;
            r0 = 158;
            r7[r0] = r13;
            r0 = 159;
            r7[r0] = r12;
            r0 = 160;
            r7[r0] = r11;
            r0 = 161;
            r7[r0] = r10;
            r0 = 162;
            r7[r0] = r5;
            r8 = r5;
          case 5371:
            r5 = r7[163];
            if (!(r5 === r9)) { block = 5393; continue; }
            r5 = r7[164];
            if (!(r5 === r8)) { block = 5393; continue; }
            r5 = r7[165];
            block = 5455; continue;
          case 5393:
            r10 = r6[3];
            r11 = r10.jsx;
            r6 = r6[2];
            r10 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r9;
            r6.children = r8;
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r0 = 163;
            r7[r0] = r9;
            r0 = 164;
            r7[r0] = r8;
            r0 = 165;
            r7[r0] = r6;
            r5 = r6;
          case 5455:
            return r5;
        }
      }
    }, env);
  }

  // F25147 · t4
  function make25147(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env.p;
      r3 = r5[0];
      r2 = r5[1];
      r1 = r2[11];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r4 = r1.markdownLinkAction;
      r1 = arg1;
      r1 = Reflect.apply(r4, r0, [r1]);
      if (!(r1)) {
        return r0;
      }
      r4 = env;
      r7 = r1.kind;
      r6 = "url";
      if (!(r7 === r6)) {
        r8 = r4[4];
        if (!(r8)) {
          return r0;
        }
        r7 = r1.path;
        r6 = r4[5];
        r8 = Reflect.apply(r8, r0, [r7, r6]);
        r7 = r8.then;
        r6 = make33012(r4);
        r7 = Reflect.apply(r7, r8, [r6]);
        r6 = r7.catch;
        r5 = r5[6];
        r5 = Reflect.apply(r6, r7, [r5]);
        return r0;
      }
      r2 = r2[11];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.openMarkdownUrl;
      r2 = r1.url;
      r5 = r4[3];
      r1 = void 0;
      if (r5) {
        r1 = make33011(r4);
      }
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F25148 · t5
  function make25148(env) {
    return H.capture(function t5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r2.url;
      }
      if (!(!(typeof r3 === "string"))) {
        r3 = env;
        r3 = r3[7];
        r2 = r2.url;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F25149 · t6
  function make25149(env) {
    return H.capture(function t6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = null;
              r2 = r1 == r0;
              r0 = void 0;
              r3 = void 0;
              if (r2) { block = 21; continue; }
              r3 = r1.code;
            case 21:
              handler = -1;
              if (!(typeof r3 === "string")) { block = 115; continue; }
              handler = 55;
              r1 = env.p;
              r1 = r1[2];
              r2 = r1.Clipboard;
              r1 = r2.setString;
              r1 = Reflect.apply(r1, r2, [r3]);
              block = 57; continue;
            case 55:
              handler = -1;
              r1 = caught;
            case 57:
              handler = -1;
              r3 = env;
              r1 = env.p;
              r2 = r1[0];
              r1 = r1[1];
              r1 = r1[12];
              r1 = Reflect.apply(r2, r0, [r1]);
              r2 = r1.showToast;
              r1 = {text: null};
              r4 = r3[2];
              r3 = "common.copied";
              r3 = Reflect.apply(r4, r0, [r3]);
              r1.text = r3;
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            case 115:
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

  // F25150 · t7
  function make25150(env) {
    return H.capture(function t7(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r2.url;
      }
      if (!(!(typeof r3 === "string"))) {
        r3 = r2.url;
        if (r3) {
          r3 = env;
          r4 = r3[6];
          r3 = r2.url;
          r2 = r2.altText;
          r2 = Reflect.apply(r4, r0, [r3, r2]);
        }
      }
      return r0;
    }, env);
  }

  // F25151
  function make25151(env) {
    return H.capture(function fn25151(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r5 = arg1;
      r4 = H.begin(r5);
      r6 = r5;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r2 = void 0;
      r1 = r7 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r6;
      }
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r6 = r4;
        r3 = r6 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r5;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r7 = env;
      r8 = arg2;
      r6 = r7[9];
      r0 = 1;
      r9 = r8 + r0;
      r12 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r5 = r4.concat;
      r4 = "h";
      r5 = Reflect.apply(r5, r4, [r9]);
      r4 = {fontSize: null, lineHeight: null, color: null, fontWeight: null, marginTop: null, marginBottom: null};
      r13 = H.globalValue("Math");
      r11 = r13.max;
      r16 = H.globalValue("Math");
      r15 = r16.round;
      r9 = r7[1];
      r10 = r10 * r9;
      r10 = Reflect.apply(r15, r16, [r10]);
      r10 = Reflect.apply(r11, r13, [r0, r10]);
      r4.fontSize = r10;
      r11 = H.globalValue("Math");
      r10 = r11.max;
      r13 = H.globalValue("Math");
      r12 = r13.round;
      r9 = r14 * r9;
      r9 = Reflect.apply(r12, r13, [r9]);
      r9 = Reflect.apply(r10, r11, [r0, r9]);
      r4.lineHeight = r9;
      r9 = r7[0];
      r9 = r9.heading;
      r4.color = r9;
      r0 = 4;
      r1 = r8 < r0;
      r8 = "600";
      if (r1) {
        r8 = "bold";
      }
      r4.fontWeight = r8;
      r8 = env.p;
      r1 = r8[5];
      r4.marginTop = r1;
      r4.marginBottom = r1;
      r7 = r7[8];
      r1 = null;
      if (!(!(r7 == r1))) {
        r7 = {};
      }
      r18 = r4;
      r17 = r7;
      r7 = H.spread(r18, r17);
      r6[r5] = r4;
      return r2;
    }, env);
  }

  // F33011
  function make33011(env) {
    return H.capture(function fn33011() {
      const value = env[3];
      const get_api = value.api;
      return get_api.session;
    }, env);
  }

  // F33012
  function make33012(env) {
    return H.capture(function fn33012(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      if (r1) {
        r2 = env;
        r4 = r2[6];
        r2 = r1.image;
        r9 = r2.uri;
        r2 = r1.image;
        r8 = r2.label;
        r1 = r1.image;
        r5 = r1.source;
        r10 = void 0;
        r7 = void 0;
        r6 = void 0;
        r1 = Reflect.apply(r4, r10, [r9, r8, r7, r6, r5]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2036(void 0);
};
