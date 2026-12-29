// Metro 1951 · LinkNode
module.exports = function(H) {
  // F1952
  function make1952(env) {
    return H.capture(function module1951(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make13702(scope);
      scope[7] = make13703(void 0);
      scope[8] = make13704(scope);
      scope[9] = make13705(void 0);
      scope[10] = make13708(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.InlineRow = void 0;
      exports.hasInlineMath = make13707(scope);
      exports.hasInlineMedia = make13706(scope);
      exports.liftInlineMath = make13710(scope);
      exports.liftInlineMedia = make13709(scope);
      exports.renderBody = make13712(scope);
      exports.renderInline = make13711(scope);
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
      const fn_InlineRowMemo = make13713(scope);
      const value10 = Reflect.apply(get_memo, get_default3, [fn_InlineRowMemo]);
      exports.InlineRow = value10;
      scope[11] = value10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value11 = {bodyText: null, bodyTextRow: null, bodyRow: null, inlineCode: null, inlineUrl: null, inlineStrong: null, inlineEm: null, inlineDel: null, inlineHighlight: null};
      const value12 = {fontSize: 16, lineHeight: 28};
      value11.bodyText = value12;
      const value13 = {flexShrink: 1};
      value11.bodyTextRow = value13;
      const value14 = {flexDirection: "row", flexWrap: "wrap", alignItems: "flex-start"};
      value11.bodyRow = value14;
      const value15 = {fontFamily: null, fontSize: 14, paddingHorizontal: 4, borderRadius: 4, overflow: "hidden"};
      const value16 = dependencies[16];
      const imported7 = metroRequire(value16);
      const get_CODE_FONT_FAMILY = imported7.CODE_FONT_FAMILY;
      value15.fontFamily = get_CODE_FONT_FAMILY;
      value11.inlineCode = value15;
      const value17 = {textDecorationLine: "underline"};
      value11.inlineUrl = value17;
      const value18 = {fontWeight: "700"};
      value11.inlineStrong = value18;
      const value19 = {fontStyle: "italic"};
      value11.inlineEm = value19;
      const value20 = {textDecorationLine: "line-through"};
      value11.inlineDel = value20;
      const value21 = {borderRadius: 3};
      value11.inlineHighlight = value21;
      const value22 = Reflect.apply(get_create, get_StyleSheet, [value11]);
      scope[12] = value22;
      return void 0;
    }, env);
  }

  // F13702 · LinkNode
  function make13702(env) {
    return H.capture(function LinkNode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r6 = arg1;
            r11 = r3[0];
            r5 = r3[1];
            r4 = r5[6];
            r1 = void 0;
            r4 = Reflect.apply(r11, r1, [r4]);
            r4 = r4.c;
            r0 = 22;
            r4 = Reflect.apply(r4, r1, [r0]);
            r9 = r6.href;
            r2[0] = r9;
            r15 = r6.theme;
            r7 = r6.children;
            r6 = r5[7];
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.useAttachmentScope;
            r8 = Reflect.apply(r6, r1, []);
            r2[1] = r8;
            r6 = r5[8];
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.useChatFileLink;
            r12 = Reflect.apply(r6, r1, []);
            r2[2] = r12;
            r6 = r5[9];
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.useChatSelectionSource;
            r13 = Reflect.apply(r6, r1, []);
            r2[3] = r13;
            r6 = r5[10];
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.useChatImagePreview;
            r10 = Reflect.apply(r6, r1, []);
            r2[4] = r10;
            r14 = r4[0];
            r6 = r15.link;
            if (!(r14 === r6)) { block = 174; continue; }
            r6 = r4[1];
            block = 216; continue;
          case 174:
            r14 = {color: null, textDecorationLine: "underline"};
            r16 = r15.link;
            r14.color = r16;
            r15 = r15.link;
            r0 = 0;
            r4[r0] = r15;
            r0 = 1;
            r4[r0] = r14;
            r6 = r14;
          case 216:
            r14 = r5[11];
            r14 = Reflect.apply(r11, r1, [r14]);
            r14 = r14.isWebLink;
            r14 = Reflect.apply(r14, r1, [r9]);
            if (r14) { block = 586; continue; }
            r14 = r5[12];
            r14 = Reflect.apply(r11, r1, [r14]);
            r14 = r14.isPreviewUrl;
            r14 = Reflect.apply(r14, r1, [r9]);
            if (r14) { block = 586; continue; }
            r14 = r4[9];
            if (!(r14 === r9)) { block = 282; continue; }
            r14 = r4[10];
            block = 319; continue;
          case 282:
            r5 = r5[11];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.localFilePathOf;
            r5 = Reflect.apply(r5, r1, [r9]);
            r0 = 9;
            r4[r0] = r9;
            r0 = 10;
            r4[r0] = r5;
            r14 = r5;
          case 319:
            r2[5] = r14;
            if (!r14) { block = 329; continue; }
            if (r12) { block = 396; continue; }
          case 329:
            r5 = r4[20];
            if (!(r5 === r7)) { block = 343; continue; }
            r5 = r4[21];
            block = 394; continue;
          case 343:
            r11 = r3[5];
            r16 = r11.jsx;
            r11 = r3[4];
            r15 = r11.default;
            r11 = {children: null};
            r11.children = r7;
            r11 = Reflect.apply(r16, r1, [r15, r11]);
            r0 = 20;
            r4[r0] = r7;
            r0 = 21;
            r4[r0] = r11;
            r5 = r11;
          case 394:
            return r5;
          case 396:
            r5 = r4[11];
            if (!(r5 === r14)) { block = 434; continue; }
            r5 = r4[12];
            if (!(r5 === r13)) { block = 434; continue; }
            r5 = r4[13];
            if (!(r5 === r12)) { block = 434; continue; }
            r5 = r4[14];
            if (!(r5 === r10)) { block = 434; continue; }
            r11 = r4[15];
            block = 477; continue;
          case 434:
            r5 = make24570(r2);
            r0 = 11;
            r4[r0] = r14;
            r0 = 12;
            r4[r0] = r13;
            r0 = 13;
            r4[r0] = r12;
            r0 = 14;
            r4[r0] = r10;
            r0 = 15;
            r4[r0] = r5;
            r11 = r5;
          case 477:
            r5 = r4[16];
            if (!(r5 === r7)) { block = 507; continue; }
            r5 = r4[17];
            if (!(r5 === r6)) { block = 507; continue; }
            r5 = r4[18];
            if (!(r5 === r11)) { block = 507; continue; }
            r5 = r4[19];
            block = 584; continue;
          case 507:
            r10 = r3[5];
            r13 = r10.jsx;
            r10 = r3[4];
            r12 = r10.default;
            r10 = {style: null, onPress: null, children: null};
            r10.style = r6;
            r10.onPress = r11;
            r10.children = r7;
            r10 = Reflect.apply(r13, r1, [r12, r10]);
            r0 = 16;
            r4[r0] = r7;
            r0 = 17;
            r4[r0] = r6;
            r0 = 18;
            r4[r0] = r11;
            r0 = 19;
            r4[r0] = r10;
            r5 = r10;
          case 584:
            return r5;
          case 586:
            r5 = r4[2];
            if (!(r5 === r9)) { block = 608; continue; }
            r5 = r4[3];
            if (!(r5 === r8)) { block = 608; continue; }
            r5 = r4[4];
            block = 637; continue;
          case 608:
            r2 = make24569(r2);
            r0 = 2;
            r4[r0] = r9;
            r0 = 3;
            r4[r0] = r8;
            r0 = 4;
            r4[r0] = r2;
            r5 = r2;
          case 637:
            r2 = r4[5];
            if (!(r2 === r7)) { block = 667; continue; }
            r2 = r4[6];
            if (!(r2 === r6)) { block = 667; continue; }
            r2 = r4[7];
            if (!(r2 === r5)) { block = 667; continue; }
            r2 = r4[8];
            block = 744; continue;
          case 667:
            r8 = r3[5];
            r9 = r8.jsx;
            r3 = r3[4];
            r8 = r3.default;
            r3 = {style: null, onPress: null, children: null};
            r3.style = r6;
            r3.onPress = r5;
            r3.children = r7;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r5;
            r0 = 8;
            r4[r0] = r3;
            r2 = r3;
          case 744:
            return r2;
        }
      }
    }, env);
  }

  // F13703 · _temp
  function make13703(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F13704 · InlineCodeNode
  function make13704(env) {
    return H.capture(function InlineCodeNode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r5 = arg1;
            r11 = r3[0];
            r6 = r3[1];
            r4 = r6[6];
            r1 = void 0;
            r4 = Reflect.apply(r11, r1, [r4]);
            r4 = r4.c;
            r0 = 34;
            r4 = Reflect.apply(r4, r1, [r0]);
            r14 = r5.value;
            r9 = r5.theme;
            r10 = r5.fontSize;
            r5 = r6[7];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useAttachmentScope;
            r8 = Reflect.apply(r5, r1, []);
            r2[0] = r8;
            r5 = r6[8];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useChatFileLink;
            r12 = Reflect.apply(r5, r1, []);
            r2[1] = r12;
            r5 = r6[9];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useChatSelectionSource;
            r13 = Reflect.apply(r5, r1, []);
            r2[2] = r13;
            r5 = r6[10];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useChatImagePreview;
            r7 = Reflect.apply(r5, r1, []);
            r2[3] = r7;
            r5 = r6[8];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useChatFileMentions;
            r16 = Reflect.apply(r5, r1, []);
            r5 = globalThis;
            r5 = H.globalValue("String");
            r15 = null;
            if (!(r14 == r15)) { block = 186; continue; }
            r14 = "";
          case 186:
            r5 = Reflect.apply(r5, r1, [r14]);
            r2[4] = r5;
            r14 = r4[0];
            if (!(r14 === r16)) { block = 217; continue; }
            r14 = r4[1];
            if (!(r14 === r5)) { block = 217; continue; }
            r14 = r4[2];
            block = 271; continue;
          case 217:
            r17 = r16.length;
            r15 = null;
            if (!r17) { block = 248; continue; }
            r17 = r6[14];
            r17 = Reflect.apply(r11, r1, [r17]);
            r17 = r17.resolveFileMention;
            r15 = Reflect.apply(r17, r1, [r5, r16]);
          case 248:
            r0 = 0;
            r4[r0] = r16;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r15;
            r14 = r15;
          case 271:
            r2[5] = r14;
            r16 = new RegExp("^https?:\\/\\/", "");
            r15 = r16.test;
            r15 = Reflect.apply(r15, r16, [r5]);
            if (r15) { block = 916; continue; }
            r6 = r6[12];
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.isPreviewUrl;
            r6 = Reflect.apply(r6, r1, [r5]);
            if (r6) { block = 916; continue; }
            if (!r14) { block = 340; continue; }
            if (r12) { block = 645; continue; }
          case 340:
            r6 = r4[23];
            if (!(r6 === r10)) { block = 354; continue; }
            r15 = r4[24];
            block = 391; continue;
          case 354:
            r6 = r10 !== r1;
            if (!r6) { block = 374; continue; }
            r11 = {fontSize: null};
            r11.fontSize = r10;
            r6 = r11;
          case 374:
            r0 = 23;
            r4[r0] = r10;
            r0 = 24;
            r4[r0] = r6;
            r15 = r6;
          case 391:
            r10 = r4[25];
            r6 = r9.codeText;
            if (!(r10 === r6)) { block = 425; continue; }
            r10 = r4[26];
            r6 = r9.inlineCodeBg;
            if (!(r10 === r6)) { block = 425; continue; }
            r10 = r4[27];
            block = 487; continue;
          case 425:
            r6 = {color: null, backgroundColor: null};
            r11 = r9.codeText;
            r6.color = r11;
            r11 = r9.inlineCodeBg;
            r6.backgroundColor = r11;
            r11 = r9.codeText;
            r0 = 25;
            r4[r0] = r11;
            r11 = r9.inlineCodeBg;
            r0 = 26;
            r4[r0] = r11;
            r0 = 27;
            r4[r0] = r6;
            r10 = r6;
          case 487:
            r6 = r4[28];
            if (!(r6 === r15)) { block = 509; continue; }
            r6 = r4[29];
            if (!(r6 === r10)) { block = 509; continue; }
            r11 = r4[30];
            block = 559; continue;
          case 509:
            r6 = r3[12];
            r16 = r6.inlineCode;
            r6 = [];
            r6[0] = r16;
            r6[1] = r15;
            r6[2] = r10;
            r0 = 28;
            r4[r0] = r15;
            r0 = 29;
            r4[r0] = r10;
            r0 = 30;
            r4[r0] = r6;
            r11 = r6;
          case 559:
            r6 = r4[31];
            if (!(r6 === r11)) { block = 581; continue; }
            r6 = r4[32];
            if (!(r6 === r5)) { block = 581; continue; }
            r6 = r4[33];
            block = 643; continue;
          case 581:
            r10 = r3[5];
            r16 = r10.jsx;
            r10 = r3[4];
            r15 = r10.default;
            r10 = {style: null, children: null};
            r10.style = r11;
            r10.children = r5;
            r10 = Reflect.apply(r16, r1, [r15, r10]);
            r0 = 31;
            r4[r0] = r11;
            r0 = 32;
            r4[r0] = r5;
            r0 = 33;
            r4[r0] = r10;
            r6 = r10;
          case 643:
            return r6;
          case 645:
            r10 = r4[12];
            r6 = r9.link;
            if (!(r10 === r6)) { block = 665; continue; }
            r11 = r4[13];
            block = 726; continue;
          case 665:
            r6 = r3[12];
            r10 = r6.inlineUrl;
            r6 = [];
            r6[0] = r10;
            r10 = {color: null};
            r15 = r9.link;
            r10.color = r15;
            r6[1] = r10;
            r10 = r9.link;
            r0 = 12;
            r4[r0] = r10;
            r0 = 13;
            r4[r0] = r6;
            r11 = r6;
          case 726:
            r6 = r4[14];
            if (!(r6 === r14)) { block = 764; continue; }
            r6 = r4[15];
            if (!(r6 === r13)) { block = 764; continue; }
            r6 = r4[16];
            if (!(r6 === r12)) { block = 764; continue; }
            r6 = r4[17];
            if (!(r6 === r7)) { block = 764; continue; }
            r10 = r4[18];
            block = 807; continue;
          case 764:
            r6 = make24572(r2);
            r0 = 14;
            r4[r0] = r14;
            r0 = 15;
            r4[r0] = r13;
            r0 = 16;
            r4[r0] = r12;
            r0 = 17;
            r4[r0] = r7;
            r0 = 18;
            r4[r0] = r6;
            r10 = r6;
          case 807:
            r6 = r4[19];
            if (!(r6 === r11)) { block = 837; continue; }
            r6 = r4[20];
            if (!(r6 === r10)) { block = 837; continue; }
            r6 = r4[21];
            if (!(r6 === r5)) { block = 837; continue; }
            r6 = r4[22];
            block = 914; continue;
          case 837:
            r7 = r3[5];
            r13 = r7.jsx;
            r7 = r3[4];
            r12 = r7.default;
            r7 = {style: null, accessibilityRole: "link", onPress: null, children: null};
            r7.style = r11;
            r7.onPress = r10;
            r7.children = r5;
            r7 = Reflect.apply(r13, r1, [r12, r7]);
            r0 = 19;
            r4[r0] = r11;
            r0 = 20;
            r4[r0] = r10;
            r0 = 21;
            r4[r0] = r5;
            r0 = 22;
            r4[r0] = r7;
            r6 = r7;
          case 914:
            return r6;
          case 916:
            r7 = r4[3];
            r6 = r9.link;
            if (!(r7 === r6)) { block = 936; continue; }
            r7 = r4[4];
            block = 997; continue;
          case 936:
            r6 = r3[12];
            r10 = r6.inlineUrl;
            r6 = [];
            r6[0] = r10;
            r10 = {color: null};
            r11 = r9.link;
            r10.color = r11;
            r6[1] = r10;
            r9 = r9.link;
            r0 = 3;
            r4[r0] = r9;
            r0 = 4;
            r4[r0] = r6;
            r7 = r6;
          case 997:
            r6 = r4[5];
            if (!(r6 === r8)) { block = 1019; continue; }
            r6 = r4[6];
            if (!(r6 === r5)) { block = 1019; continue; }
            r6 = r4[7];
            block = 1048; continue;
          case 1019:
            r2 = make24571(r2);
            r0 = 5;
            r4[r0] = r8;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r2;
            r6 = r2;
          case 1048:
            r2 = r4[8];
            if (!(r2 === r7)) { block = 1078; continue; }
            r2 = r4[9];
            if (!(r2 === r6)) { block = 1078; continue; }
            r2 = r4[10];
            if (!(r2 === r5)) { block = 1078; continue; }
            r2 = r4[11];
            block = 1155; continue;
          case 1078:
            r8 = r3[5];
            r9 = r8.jsx;
            r3 = r3[4];
            r8 = r3.default;
            r3 = {style: null, onPress: null, children: null};
            r3.style = r7;
            r3.onPress = r6;
            r3.children = r5;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 8;
            r4[r0] = r7;
            r0 = 9;
            r4[r0] = r6;
            r0 = 10;
            r4[r0] = r5;
            r0 = 11;
            r4[r0] = r3;
            r2 = r3;
          case 1155:
            return r2;
        }
      }
    }, env);
  }

  // F13705 · _temp2
  function make13705(env) {
    return H.capture(function _temp2() {
      return void 0;
    }, env);
  }

  // F13706 · hasInlineMedia
  function make13706(env) {
    return H.capture(function hasInlineMedia(arg1) {
      const get_some = arg1.some;
      const value = make24573(env);
      return Reflect.apply(get_some, arg1, [value]);
    }, env);
  }

  // F13707 · hasInlineMath
  function make13707(env) {
    return H.capture(function hasInlineMath(arg1) {
      const get_some = arg1.some;
      const value = make24574(env);
      return Reflect.apply(get_some, arg1, [value]);
    }, env);
  }

  // F13708 · liftInline
  function make13708(env) {
    return H.capture(function liftInline(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r0 = arg2;
              r1[0] = r0;
              r0 = [];
              r1[1] = r0;
              r4 = make24575(r1);
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 31:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r1) { block = 64; continue; }
              handler = 57;
              r5 = Reflect.apply(r4, r1, [r5]);
              if (r5) { block = 55; continue; }
              block = 31; continue;
            case 55:
              handler = 57;
              block = 31; continue;
            case 57:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 64:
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

  // F13709 · liftInlineMedia
  function make13709(env) {
    return H.capture(function liftInlineMedia(arg1) {
      const value = env[10];
      return value(arg1, true);
    }, env);
  }

  // F13710 · liftInlineMath
  function make13710(env) {
    return H.capture(function liftInlineMath(arg1) {
      const value = env[10];
      return value(arg1, false);
    }, env);
  }

  // F13711 · renderInline
  function make13711(env) {
    return H.capture(function renderInline(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r2 = arg2;
      r1[0] = r2;
      r2 = arguments[2];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = "";
      }
      r1[1] = r2;
      r2 = arguments[3];
      if (!(!(r2 === r0))) {
        r2 = false;
      }
      r3 = arg1;
      r1[2] = r2;
      r2 = arguments[4];
      r1[3] = r2;
      r2 = arguments[5];
      r1[4] = r2;
      r2 = r3.map;
      r1 = make24576(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F13712 · renderBody
  function make13712(env) {
    return H.capture(function renderBody(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r11 = env;
      r10 = arg2;
      r9 = arg3;
      r8 = arg4;
      r7 = arg5;
      r6 = arg6;
      r14 = r11[0];
      r13 = r11[1];
      r3 = r13[20];
      r1 = void 0;
      r3 = Reflect.apply(r14, r1, [r3]);
      r4 = r3.tokenize;
      r3 = arg1;
      r12 = Reflect.apply(r4, r1, [r3]);
      r4 = r12.some;
      r3 = make24573(r11);
      r3 = Reflect.apply(r4, r12, [r3]);
      r4 = r11[5];
      r5 = r4.jsx;
      if (!(r3)) {
        r3 = r11[4];
        r4 = r3.default;
        r3 = {};
        r13 = r13[16];
        r13 = Reflect.apply(r14, r1, [r13]);
        r17 = r13.NO_FONT_PADDING;
        r18 = r3;
        r13 = H.spread(r18, r17);
        r2 = true;
        H.own(r3, "selectable", r2);
        r13 = r10.selectionColor;
        H.own(r3, "selectionColor", r13);
        r13 = r11[3];
        r15 = r13.StyleSheet;
        r14 = r15.flatten;
        r13 = r11[12];
        r16 = r13.bodyText;
        r13 = [];
        r13[0] = r16;
        r13[1] = r8;
        r13 = Reflect.apply(r14, r15, [r13]);
        H.own(r3, "style", r13);
        r13 = H.scope(env);
        r13[1] = r1;
        r13[2] = r1;
        r13[3] = r1;
        r13[4] = r1;
        r13[0] = r10;
        r14 = r9;
        if (!(!(r14 === r1))) {
          r14 = "";
        }
        r13[1] = r14;
        r2 = false;
        r13[2] = r2;
        r13[3] = r7;
        r13[4] = r6;
        r14 = r12.map;
        r13 = make24576(r13);
        r13 = Reflect.apply(r14, r12, [r13]);
        H.own(r3, "children", r13);
        r3 = Reflect.apply(r5, r1, [r4, r3]);
        return r3;
      }
      r4 = r11[11];
      r3 = {nodes: null, theme: null, keyBase: null, textStyle: null, fontSize: null, highlight: null};
      r11 = r11[10];
      r2 = true;
      r11 = Reflect.apply(r11, r1, [r12, r2]);
      r3.nodes = r11;
      r3.theme = r10;
      r3.keyBase = r9;
      r3.textStyle = r8;
      r2 = null;
      if (!(!(r7 == r2))) {
        r7 = 16;
      }
      r3.fontSize = r7;
      r3.highlight = r6;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F13713 · InlineRowMemo
  function make13713(env) {
    return H.capture(function InlineRowMemo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = env;
            r18 = H.scope(env);
            r5 = arg1;
            r26 = r20[0];
            r25 = r20[1];
            r6 = r25[6];
            r2 = void 0;
            r6 = Reflect.apply(r26, r2, [r6]);
            r6 = r6.c;
            r0 = 11;
            r7 = Reflect.apply(r6, r2, [r0]);
            r10 = r5.nodes;
            r8 = r5.theme;
            r18[0] = r8;
            r11 = r5.keyBase;
            r18[1] = r11;
            r9 = r5.textStyle;
            r18[2] = r9;
            r13 = r5.fontSize;
            r18[3] = r13;
            r12 = r5.highlight;
            r18[4] = r12;
            r14 = r5.color;
            r18[5] = r14;
            r5 = r5.allowImages;
            r4 = true;
            r16 = true;
            if (r5 === r2) { block = 122; continue; }
            r16 = r5;
          case 122:
            r18[6] = r16;
            r5 = r20[2];
            r5 = r5.useState;
            r1 = null;
            r6 = Reflect.apply(r5, r2, [r1]);
            r17 = r6;
            r5 = H.begin(r17);
            r6 = r17;
            step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
            r15 = r5;
            r1 = r15 === r2;
            r15 = void 0;
            if (r1) { block = 170; continue; }
            r15 = r6;
          case 170:
            r18[7] = r15;
            r6 = void 0;
            if (r1) { block = 204; continue; }
            step = H.next(r5); if (step) { r17 = step.value; } else { r5 = r17 = void 0; };
            r19 = r5;
            r3 = r19 === r2;
            r6 = void 0;
            r1 = r3;
            if (r3) { block = 204; continue; }
            r6 = r17;
            r1 = r3;
          case 204:
            r18[8] = r6;
            if (r1) { block = 214; continue; }
            H.close(r5, false);
          case 214:
            r6 = r7[0];
            r17 = globalThis;
            r21 = H.globalValue("Symbol");
            r19 = r21.for;
            r5 = "react.memo_cache_sentinel";
            r5 = Reflect.apply(r19, r21, [r5]);
            if (r6 === r5) { block = 250; continue; }
            r24 = r7[0];
            block = 264; continue;
          case 250:
            r5 = make24577(r18);
            r0 = 0;
            r7[r0] = r5;
            r24 = r5;
          case 264:
            r18[9] = r24;
            r5 = r7[1];
            if (!(r5 === r16)) { block = 349; continue; }
            r5 = r7[2];
            if (!(r5 === r15)) { block = 349; continue; }
            r5 = r7[3];
            if (!(r5 === r14)) { block = 349; continue; }
            r5 = r7[4];
            if (!(r5 === r13)) { block = 349; continue; }
            r5 = r7[5];
            if (!(r5 === r12)) { block = 349; continue; }
            r5 = r7[6];
            if (!(r5 === r11)) { block = 349; continue; }
            r5 = r7[7];
            if (!(r5 === r10)) { block = 349; continue; }
            r5 = r7[8];
            if (!(r5 === r9)) { block = 349; continue; }
            r5 = r7[9];
            if (!(r5 === r8)) { block = 349; continue; }
            r5 = r7[10];
            block = 712; continue;
          case 349:
            r19 = [];
            r18[10] = r19;
            r6 = [];
            r18[11] = r6;
            r21 = make24578(r18);
            r18[12] = r21;
            r21 = r10.forEach;
            r18 = make24579(r18);
            r18 = Reflect.apply(r21, r10, [r18]);
            r17 = H.globalValue("HermesInternal");
            r21 = r17.concat;
            r18 = "-end";
            r17 = "";
            r22 = Reflect.apply(r21, r17, [r11, r18]);
            r17 = r6.length;
            if (!r17) { block = 591; continue; }
            r17 = r6.slice;
            r23 = Reflect.apply(r17, r6, []);
            r0 = 0;
            r6.length = r0;
            r17 = r19.push;
            r6 = r20[5];
            r21 = r6.jsx;
            r6 = r20[4];
            r18 = r6.default;
            r6 = {};
            r25 = r25[16];
            r25 = Reflect.apply(r26, r2, [r25]);
            r30 = r25.NO_FONT_PADDING;
            r31 = r6;
            r25 = H.spread(r31, r30);
            H.own(r6, "selectable", r4);
            r25 = r8.selectionColor;
            H.own(r6, "selectionColor", r25);
            H.own(r6, "onTextLayout", r24);
            r24 = r20[3];
            r26 = r24.StyleSheet;
            r25 = r26.flatten;
            r27 = r20[12];
            r28 = r27.bodyText;
            r24 = [];
            r24[0] = r28;
            r24[1] = r9;
            r27 = r27.bodyTextRow;
            r24[2] = r27;
            r24 = Reflect.apply(r25, r26, [r24]);
            H.own(r6, "style", r24);
            H.own(r6, "children", r23);
            r6 = Reflect.apply(r21, r2, [r18, r6, r22]);
            r6 = Reflect.apply(r17, r19, [r6]);
          case 591:
            r6 = r20[5];
            r18 = r6.jsx;
            r6 = r20[3];
            r17 = r6.View;
            r6 = {style: null, children: null};
            r20 = r20[12];
            r20 = r20.bodyRow;
            r6.style = r20;
            r6.children = r19;
            r6 = Reflect.apply(r18, r2, [r17, r6]);
            r0 = 1;
            r7[r0] = r16;
            r0 = 2;
            r7[r0] = r15;
            r0 = 3;
            r7[r0] = r14;
            r0 = 4;
            r7[r0] = r13;
            r0 = 5;
            r7[r0] = r12;
            r0 = 6;
            r7[r0] = r11;
            r0 = 7;
            r7[r0] = r10;
            r0 = 8;
            r7[r0] = r9;
            r0 = 9;
            r7[r0] = r8;
            r0 = 10;
            r7[r0] = r6;
            r5 = r6;
          case 712:
            return r5;
        }
      }
    }, env);
  }

  // F24569 · _t
  function make24569(env) {
    return H.capture(function _t() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[13];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r3 = r1.openMarkdownUrl;
      r2 = r4[0];
      r5 = r4[1];
      r1 = void 0;
      if (r5) {
        r1 = make32814(r4);
      }
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F24570 · _t3
  function make24570(env) {
    return H.capture(function _t3() {
      const value = env[2];
      const value2 = env[5];
      const value3 = env[3];
      const value4 = value(value2, value3);
      const get_then = value4.then;
      const value5 = make32815(env);
      const value6 = Reflect.apply(get_then, value4, [value5]);
      const get_catch = value6.catch;
      const get_p = env.p;
      const value7 = get_p[7];
      Reflect.apply(get_catch, value6, [value7]);
      return void 0;
    }, env);
  }

  // F24571 · _t5
  function make24571(env) {
    return H.capture(function _t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[13];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r3 = r1.openMarkdownUrl;
      r2 = r4[4];
      r5 = r4[0];
      r1 = void 0;
      if (r5) {
        r1 = make32816(r4);
      }
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F24572 · _t8
  function make24572(env) {
    return H.capture(function _t8() {
      const value = env[1];
      const value2 = env[5];
      const value3 = env[2];
      const value4 = value(value2, value3);
      const get_then = value4.then;
      const value5 = make32817(env);
      const value6 = Reflect.apply(get_then, value4, [value5]);
      const get_catch = value6.catch;
      const get_p = env.p;
      const value7 = get_p[9];
      Reflect.apply(get_catch, value6, [value7]);
      return void 0;
    }, env);
  }

  // F24573
  function make24573(env) {
    return H.capture(function fn24573(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r2 = r4.t;
      r1 = "img";
      r1 = r2 === r1;
      if (!(r1)) {
        r3 = r4.t;
        r2 = "math";
        r1 = r3 === r2;
      }
      r3 = env;
      if (!(r1)) {
        r5 = r4.t;
        r2 = "styled";
        r2 = r5 === r2;
        if (r2) {
          r7 = r4.kids;
          r6 = r7.some;
          r5 = make24573(r3);
          r2 = Reflect.apply(r6, r7, [r5]);
        }
        r1 = r2;
      }
      if (!(r1)) {
        r5 = r4.t;
        r2 = "strong";
        r2 = r5 === r2;
        if (r2) {
          r7 = r4.kids;
          r6 = r7.some;
          r5 = make24573(r3);
          r2 = Reflect.apply(r6, r7, [r5]);
        }
        r1 = r2;
      }
      if (!(r1)) {
        r5 = r4.t;
        r2 = "em";
        r2 = r5 === r2;
        if (r2) {
          r7 = r4.kids;
          r6 = r7.some;
          r5 = make24573(r3);
          r2 = Reflect.apply(r6, r7, [r5]);
        }
        r1 = r2;
      }
      if (!(r1)) {
        r5 = r4.t;
        r2 = "del";
        r2 = r5 === r2;
        if (r2) {
          r7 = r4.kids;
          r6 = r7.some;
          r5 = make24573(r3);
          r2 = Reflect.apply(r6, r7, [r5]);
        }
        r1 = r2;
      }
      if (!(r1)) {
        r5 = r4.t;
        r2 = "link";
        r2 = r5 === r2;
        if (r2) {
          r5 = r4.kids;
          r4 = r5.some;
          r3 = make24573(r3);
          r2 = Reflect.apply(r4, r5, [r3]);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F24574
  function make24574(env) {
    return H.capture(function fn24574(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = r4.t;
      r1 = "math";
      r1 = r2 === r1;
      if (!(r1)) {
        r3 = r4.t;
        r2 = "styled";
        r2 = r3 === r2;
        if (!(r2)) {
          r5 = r4.t;
          r3 = "strong";
          r2 = r5 === r3;
        }
        if (!(r2)) {
          r5 = r4.t;
          r3 = "em";
          r2 = r5 === r3;
        }
        if (!(r2)) {
          r5 = r4.t;
          r3 = "del";
          r2 = r5 === r3;
        }
        if (!(r2)) {
          r5 = r4.t;
          r3 = "link";
          r2 = r5 === r3;
        }
        if (r2) {
          r3 = env;
          r5 = r4.kids;
          r4 = r5.some;
          r3 = make24574(r3);
          r2 = Reflect.apply(r4, r5, [r3]);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F24575 · _loop
  function make24575(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r8 = H.scope(env);
              r2 = arg1;
              r8[0] = r2;
              r1 = void 0;
              r9 = void 0;
              r4 = r2.t;
              r3 = "styled";
              if (r4 === r3) { block = 87; continue; }
              r4 = r2.t;
              r3 = "strong";
              if (r4 === r3) { block = 87; continue; }
              r4 = r2.t;
              r3 = "em";
              if (r4 === r3) { block = 87; continue; }
              r4 = r2.t;
              r3 = "del";
              if (r4 === r3) { block = 87; continue; }
              r4 = r2.t;
              r3 = "link";
              if (!(r4 === r3)) { block = 239; continue; }
            case 87:
              handler = -1;
              r3 = env.p;
              r5 = r3[10];
              r4 = r2.kids;
              r3 = r0[0];
              r4 = Reflect.apply(r5, r1, [r4, r3]);
              r3 = [];
              r8[1] = r3;
              r3 = make32818(r8);
              r7 = r4;
              r5 = H.begin(r7);
              r6 = "img";
              r4 = "math";
            case 139:
              handler = -1;
              r10 = r7;
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r11 = r5;
              if (r11 === r1) { block = 233; continue; }
              handler = 226;
              r9 = r10;
              r10 = r10.t;
              if (r10 === r4) { block = 203; continue; }
              r10 = r0[0];
              if (!r10) { block = 184; continue; }
              r10 = r9;
              r10 = r10.t;
              if (r10 === r6) { block = 203; continue; }
            case 184:
              handler = 226;
              r12 = r8[1];
              r11 = r12.push;
              r10 = r9;
              r10 = Reflect.apply(r11, r12, [r10]);
              block = 224; continue;
            case 203:
              handler = 226;
              r10 = Reflect.apply(r3, r1, []);
              r12 = r0[1];
              r11 = r12.push;
              r10 = r9;
              r10 = Reflect.apply(r11, r12, [r10]);
            case 224:
              handler = 226;
              block = 139; continue;
            case 226:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 233:
              handler = -1;
              r3 = Reflect.apply(r3, r1, []);
              return r1;
            case 239:
              handler = -1;
              r1 = r0[1];
              r0 = r1.push;
              r0 = Reflect.apply(r0, r1, [r2]);
              r0 = 1;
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

  // F24576
  function make24576(env) {
    return H.capture(function fn24576(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r9 = arg1;
            r10 = r11[1];
            r5 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r8 = r6.concat;
            r7 = "-";
            r17 = "";
            r6 = arg2;
            r8 = Reflect.apply(r8, r17, [r10, r7, r6]);
            r7 = r9.t;
            r6 = "text";
            if (r6 === r7) { block = 1827; continue; }
            r6 = "strong";
            if (r6 === r7) { block = 1675; continue; }
            r6 = "em";
            if (r6 === r7) { block = 1523; continue; }
            r6 = "del";
            if (r6 === r7) { block = 1371; continue; }
            r6 = "styled";
            if (r6 === r7) { block = 758; continue; }
            r6 = "code";
            if (r6 === r7) { block = 642; continue; }
            r6 = "link";
            if (r6 === r7) { block = 492; continue; }
            r6 = "math";
            if (r6 === r7) { block = 373; continue; }
            r6 = "img";
            if (r6 === r7) { block = 150; continue; }
            r2 = null;
            return r2;
          case 150:
            r6 = r11[2];
            if (!r6) { block = 198; continue; }
            r6 = env.p;
            r10 = r6[0];
            r7 = r6[1];
            r7 = r7[17];
            r2 = void 0;
            r7 = Reflect.apply(r10, r2, [r7]);
            r10 = r7.isRenderableImageUrl;
            r7 = r9.url;
            r7 = Reflect.apply(r10, r2, [r7]);
            if (r7) { block = 289; continue; }
          case 198:
            r7 = env.p;
            r10 = r7[5];
            r12 = r10.jsxs;
            r7 = r7[4];
            r10 = r7.default;
            r7 = {children: null};
            r14 = r9.alt;
            r13 = ["!["];
            r13[1] = r14;
            r14 = "](";
            r13[2] = r14;
            r14 = r9.url;
            r13[3] = r14;
            r14 = ")";
            r13[4] = r14;
            r7.children = r13;
            r3 = void 0;
            r7 = Reflect.apply(r12, r3, [r10, r7, r8]);
            return r7;
          case 289:
            r7 = r6[5];
            r10 = r7.jsx;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[18];
            r6 = Reflect.apply(r7, r2, [r6]);
            r7 = r6.MarkdownImage;
            r6 = {alt: null, url: null, selectionColor: null};
            r12 = r9.alt;
            r6.alt = r12;
            r12 = r9.url;
            r6.url = r12;
            r12 = r11[0];
            r12 = r12.selectionColor;
            r6.selectionColor = r12;
            r6 = Reflect.apply(r10, r2, [r7, r6, r8]);
            return r6;
          case 373:
            r12 = env.p;
            r6 = r12[5];
            r10 = r6.jsx;
            r6 = r12[4];
            r7 = r6.default;
            r6 = {selectionColor: null, style: null, children: null};
            r14 = r11[0];
            r13 = r14.selectionColor;
            r6.selectionColor = r13;
            r13 = r12[0];
            r12 = r12[1];
            r12 = r12[16];
            r2 = void 0;
            r12 = Reflect.apply(r13, r2, [r12]);
            r13 = r12.mathInlineStyle;
            r12 = [];
            r12[0] = r13;
            r13 = {color: null};
            r14 = r14.text;
            r13.color = r14;
            r12[1] = r13;
            r6.style = r12;
            r12 = r9.s;
            r6.children = r12;
            r6 = Reflect.apply(r10, r2, [r7, r6, r8]);
            return r6;
          case 492:
            r12 = env.p;
            r6 = r12[5];
            r10 = r6.jsx;
            r7 = r12[6];
            r6 = {href: null, theme: null, children: null};
            r13 = r9.url;
            r6.href = r13;
            r18 = r11[0];
            r6.theme = r18;
            r14 = r9.kids;
            r16 = r11[2];
            r15 = r11[3];
            r13 = r11[4];
            r12 = H.scope(r12);
            r2 = void 0;
            r12[1] = r2;
            r12[2] = r2;
            r12[3] = r2;
            r12[4] = r2;
            r12[0] = r18;
            r18 = r8;
            if (!(r8 === r2)) { block = 592; continue; }
            r18 = r17;
          case 592:
            r12[1] = r18;
            if (!(r16 === r2)) { block = 602; continue; }
            r16 = false;
          case 602:
            r12[2] = r16;
            r12[3] = r15;
            r12[4] = r13;
            r13 = r14.map;
            r12 = make24576(r12);
            r12 = Reflect.apply(r13, r14, [r12]);
            r6.children = r12;
            r6 = Reflect.apply(r10, r2, [r7, r6, r8]);
            return r6;
          case 642:
            r15 = r11[3];
            r3 = typeof r15 === "number";
            if (!(typeof r15 === "number")) { block = 665; continue; }
            r0 = 0;
            r3 = r15 > r0;
          case 665:
            r6 = env.p;
            r7 = r6[5];
            r10 = r7.jsx;
            r7 = r6[8];
            r6 = {value: null, theme: null, fontSize: null};
            r12 = r9.s;
            r6.value = r12;
            r12 = r11[0];
            r6.theme = r12;
            r2 = void 0;
            r12 = void 0;
            if (!r3) { block = 745; continue; }
            r14 = H.globalValue("Math");
            r13 = r14.round;
            r0 = 0.75;
            r0 = r15 * r0;
            r12 = Reflect.apply(r13, r14, [r0]);
          case 745:
            r6.fontSize = r12;
            r6 = Reflect.apply(r10, r2, [r7, r6, r8]);
            return r6;
          case 758:
            r14 = r11[3];
            r0 = 16;
            r16 = r0;
            if (!(typeof r14 === "number")) { block = 791; continue; }
            r1 = 0;
            r2 = r14 > r1;
            r16 = r0;
            if (!r2) { block = 791; continue; }
            r16 = r14;
          case 791:
            r6 = r9.style;
            r6 = r6.fontScale;
            r2 = false;
            r13 = r16;
            if (!r6) { block = 863; continue; }
            r10 = H.globalValue("Math");
            r7 = r10.max;
            r15 = H.globalValue("Math");
            r12 = r15.round;
            r6 = r9.style;
            r6 = r6.fontScale;
            r6 = r16 * r6;
            r6 = Reflect.apply(r12, r15, [r6]);
            r0 = 6;
            r13 = Reflect.apply(r7, r10, [r0, r6]);
            r2 = true;
          case 863:
            r6 = r9.style;
            r6 = r6.baseline;
            r12 = r13;
            if (!r6) { block = 932; continue; }
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r10 = H.globalValue("Math");
            r5 = r10.round;
            r0 = 0.75;
            r0 = r13 * r0;
            r5 = Reflect.apply(r5, r10, [r0]);
            r0 = 6;
            r12 = Reflect.apply(r6, r7, [r0, r5]);
            r2 = true;
          case 932:
            r5 = r9.style;
            r7 = r5.backgroundColor;
            r4 = null;
            if (!(r7 == r4)) { block = 977; continue; }
            r5 = r9.style;
            r6 = r5.mark;
            r5 = void 0;
            if (!r6) { block = 974; continue; }
            r6 = r11[0];
            r5 = r6.highlightBg;
          case 974:
            r7 = r5;
          case 977:
            r5 = r9.style;
            r5 = r5.color;
            if (r5) { block = 994; continue; }
            r5 = {};
            block = 1017; continue;
          case 994:
            r6 = {color: null};
            r10 = r9.style;
            r10 = r10.color;
            r6.color = r10;
            r5 = r6;
          case 1017:
            r13 = {};
            r21 = r13;
            r20 = r5;
            r5 = H.spread(r21, r20);
            if (r7) { block = 1036; continue; }
            r5 = {};
            block = 1049; continue;
          case 1036:
            r6 = {backgroundColor: null};
            r6.backgroundColor = r7;
            r5 = r6;
          case 1049:
            r21 = r13;
            r20 = r5;
            r5 = H.spread(r21, r20);
            r5 = r9.style;
            r5 = r5.fontWeight;
            if (r5) { block = 1076; continue; }
            r5 = {};
            block = 1099; continue;
          case 1076:
            r6 = {fontWeight: null};
            r7 = r9.style;
            r7 = r7.fontWeight;
            r6.fontWeight = r7;
            r5 = r6;
          case 1099:
            r21 = r13;
            r20 = r5;
            r5 = H.spread(r21, r20);
            r5 = r9.style;
            r5 = r5.fontStyle;
            if (r5) { block = 1127; continue; }
            r5 = {};
            block = 1151; continue;
          case 1127:
            r6 = {fontStyle: null};
            r7 = r9.style;
            r7 = r7.fontStyle;
            r6.fontStyle = r7;
            r5 = r6;
          case 1151:
            r21 = r13;
            r20 = r5;
            r5 = H.spread(r21, r20);
            r5 = r9.style;
            r5 = r5.textDecorationLine;
            if (r5) { block = 1179; continue; }
            r5 = {};
            block = 1203; continue;
          case 1179:
            r6 = {textDecorationLine: null};
            r7 = r9.style;
            r7 = r7.textDecorationLine;
            r6.textDecorationLine = r7;
            r5 = r6;
          case 1203:
            r21 = r13;
            r20 = r5;
            r5 = H.spread(r21, r20);
            if (r2) { block = 1220; continue; }
            r5 = {};
            block = 1233; continue;
          case 1220:
            r6 = {fontSize: null};
            r6.fontSize = r12;
            r5 = r6;
          case 1233:
            r21 = r13;
            r20 = r5;
            r5 = H.spread(r21, r20);
            r10 = env.p;
            r5 = r10[5];
            r7 = r5.jsx;
            r5 = r10[4];
            r6 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r13;
            r13 = r9.kids;
            r16 = r11[0];
            r15 = r11[2];
            if (!r2) { block = 1294; continue; }
            r14 = r12;
          case 1294:
            r12 = r11[4];
            r10 = H.scope(r10);
            r10[0] = r16;
            r2 = void 0;
            r16 = r8;
            if (!(r8 === r2)) { block = 1321; continue; }
            r16 = r17;
          case 1321:
            r10[1] = r16;
            if (!(r15 === r2)) { block = 1331; continue; }
            r15 = false;
          case 1331:
            r10[2] = r15;
            r10[3] = r14;
            r10[4] = r12;
            r12 = r13.map;
            r10 = make24576(r10);
            r10 = Reflect.apply(r12, r13, [r10]);
            r5.children = r10;
            r5 = Reflect.apply(r7, r2, [r6, r5, r8]);
            return r5;
          case 1371:
            r10 = env.p;
            r5 = r10[5];
            r7 = r5.jsx;
            r5 = r10[4];
            r6 = r5.default;
            r5 = {style: null, children: null};
            r12 = r10[12];
            r12 = r12.inlineDel;
            r5.style = r12;
            r13 = r9.kids;
            r16 = r11[0];
            r15 = r11[2];
            r14 = r11[3];
            r12 = r11[4];
            r10 = H.scope(r10);
            r2 = void 0;
            r10[1] = r2;
            r10[2] = r2;
            r10[3] = r2;
            r10[4] = r2;
            r10[0] = r16;
            r16 = r8;
            if (!(r8 === r2)) { block = 1473; continue; }
            r16 = r17;
          case 1473:
            r10[1] = r16;
            if (!(r15 === r2)) { block = 1483; continue; }
            r15 = false;
          case 1483:
            r10[2] = r15;
            r10[3] = r14;
            r10[4] = r12;
            r12 = r13.map;
            r10 = make24576(r10);
            r10 = Reflect.apply(r12, r13, [r10]);
            r5.children = r10;
            r5 = Reflect.apply(r7, r2, [r6, r5, r8]);
            return r5;
          case 1523:
            r10 = env.p;
            r5 = r10[5];
            r7 = r5.jsx;
            r5 = r10[4];
            r6 = r5.default;
            r5 = {style: null, children: null};
            r12 = r10[12];
            r12 = r12.inlineEm;
            r5.style = r12;
            r13 = r9.kids;
            r16 = r11[0];
            r15 = r11[2];
            r14 = r11[3];
            r12 = r11[4];
            r10 = H.scope(r10);
            r2 = void 0;
            r10[1] = r2;
            r10[2] = r2;
            r10[3] = r2;
            r10[4] = r2;
            r10[0] = r16;
            r16 = r8;
            if (!(r8 === r2)) { block = 1625; continue; }
            r16 = r17;
          case 1625:
            r10[1] = r16;
            if (!(r15 === r2)) { block = 1635; continue; }
            r15 = false;
          case 1635:
            r10[2] = r15;
            r10[3] = r14;
            r10[4] = r12;
            r12 = r13.map;
            r10 = make24576(r10);
            r10 = Reflect.apply(r12, r13, [r10]);
            r5.children = r10;
            r5 = Reflect.apply(r7, r2, [r6, r5, r8]);
            return r5;
          case 1675:
            r10 = env.p;
            r5 = r10[5];
            r7 = r5.jsx;
            r5 = r10[4];
            r6 = r5.default;
            r5 = {style: null, children: null};
            r12 = r10[12];
            r12 = r12.inlineStrong;
            r5.style = r12;
            r13 = r9.kids;
            r16 = r11[0];
            r15 = r11[2];
            r14 = r11[3];
            r12 = r11[4];
            r10 = H.scope(r10);
            r2 = void 0;
            r10[1] = r2;
            r10[2] = r2;
            r10[3] = r2;
            r10[4] = r2;
            r10[0] = r16;
            r16 = r8;
            if (!(r16 === r2)) { block = 1777; continue; }
            r16 = r17;
          case 1777:
            r10[1] = r16;
            if (!(r15 === r2)) { block = 1787; continue; }
            r15 = false;
          case 1787:
            r10[2] = r15;
            r10[3] = r14;
            r10[4] = r12;
            r12 = r13.map;
            r10 = make24576(r10);
            r10 = Reflect.apply(r12, r13, [r10]);
            r5.children = r10;
            r5 = Reflect.apply(r7, r2, [r6, r5, r8]);
            return r5;
          case 1827:
            r10 = r11[4];
            r5 = env.p;
            if (r10) { block = 1881; continue; }
            r6 = r5[5];
            r12 = r6.jsx;
            r6 = r5[4];
            r7 = r6.default;
            r6 = {children: null};
            r13 = r9.s;
            r6.children = r13;
            r2 = void 0;
            r6 = Reflect.apply(r12, r2, [r7, r6, r8]);
            return r6;
          case 1881:
            r7 = r5[0];
            r6 = r5[1];
            r6 = r6[15];
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6]);
            r7 = r6.splitHighlight;
            r6 = r9.s;
            r13 = Reflect.apply(r7, r2, [r6, r10]);
            r6 = r13.length;
            r0 = 1;
            if (r6 === r0) { block = 1981; continue; }
            r6 = r5[5];
            r10 = r6.jsx;
            r6 = r5[4];
            r7 = r6.default;
            r6 = {children: null};
            r12 = r13.map;
            r11 = make32819(r11);
            r11 = Reflect.apply(r12, r13, [r11]);
            r6.children = r11;
            r6 = Reflect.apply(r10, r2, [r7, r6, r8]);
            return r6;
          case 1981:
            r6 = r5[5];
            r7 = r6.jsx;
            r5 = r5[4];
            r6 = r5.default;
            r5 = {children: null};
            r9 = r9.s;
            r5.children = r9;
            r5 = Reflect.apply(r7, r2, [r6, r5, r8]);
            return r5;
        }
      }
    }, env);
  }

  // F24577 · t2
  function make24577(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r4 = r4.nativeEvent;
      r4 = r4.lines;
      r1 = null;
      r3 = r4 == r1;
      r2 = void 0;
      r5 = void 0;
      if (!(r3)) {
        r4 = r4[0];
        r1 = r4 == r1;
        r5 = void 0;
        if (!(r1)) {
          r5 = r4.ascender;
        }
      }
      r4 = H.scope(null);
      r4[0] = r5;
      if (!(!(typeof r5 === "number"))) {
        r0 = 0;
        if (!(!(r5 > r0))) {
          r5 = env;
          r5 = r5[8];
          r4 = make32820(r4);
          r4 = Reflect.apply(r5, r2, [r4]);
          return r2;
        }
      }
      return r2;
    }, env);
  }

  // F24578 · flush
  function make24578(env) {
    return H.capture(function flush(arg1) {
    }, env);
  }

  // F24579
  function make24579(env) {
    return H.capture(function fn24579(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r14 = arg1;
            r13 = arg2;
            r4 = r10[6];
            if (!r4) { block = 75; continue; }
            r5 = r14.t;
            r4 = "img";
            if (!(r5 === r4)) { block = 75; continue; }
            r7 = env.p;
            r5 = r7[0];
            r4 = r7[1];
            r4 = r4[17];
            r2 = void 0;
            r4 = Reflect.apply(r5, r2, [r4]);
            r5 = r4.isRenderableImageUrl;
            r4 = r14.url;
            r4 = Reflect.apply(r5, r2, [r4]);
            if (r4) { block = 672; continue; }
          case 75:
            r5 = r14.t;
            r4 = "math";
            if (r5 === r4) { block = 257; continue; }
            r6 = r10[11];
            r5 = r6.push;
            r9 = [];
            r9[0] = r14;
            r16 = r10[0];
            r11 = r10[1];
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r8 = r4.concat;
            r4 = "-n";
            r15 = "";
            r12 = Reflect.apply(r8, r15, [r11, r4, r13]);
            r11 = r10[3];
            r8 = r10[4];
            r4 = env.p;
            r4 = H.scope(r4);
            r1 = void 0;
            r4[1] = r1;
            r4[2] = r1;
            r4[3] = r1;
            r4[4] = r1;
            r4[0] = r16;
            if (!(r12 === r1)) { block = 193; continue; }
            r12 = r15;
          case 193:
            r4[1] = r12;
            r1 = false;
            r4[2] = r1;
            r4[3] = r11;
            r4[4] = r8;
            r8 = r9.map;
            r4 = make24576(r4);
            r24 = Reflect.apply(r8, r9, [r4]);
            r4 = [];
            r23 = 0;
            r25 = r4;
            r0 = H.append(r25, r24, r23);
            r25 = r5;
            r24 = r4;
            r23 = r6;
            r4 = Reflect.apply(r25, r23, r24);
            block = 1057; continue;
          case 257:
            r5 = r10[12];
            r16 = r10[1];
            r4 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r8 = r6.concat;
            r6 = "-t";
            r15 = "";
            r12 = Reflect.apply(r8, r15, [r16, r6, r13]);
            if (typeof r5 === "function") { block = 313; continue; }
            r25 = "Trying to call a non-function";
            r5 = H.invalid(r25);
          case 313:
            r5 = r10[11];
            r6 = r5.length;
            if (!r6) { block = 527; continue; }
            r6 = r5.slice;
            r17 = Reflect.apply(r6, r5, []);
            r0 = 0;
            r5.length = r0;
            r8 = r10[10];
            r6 = r8.push;
            r21 = env.p;
            r5 = r21[5];
            r11 = r5.jsx;
            r5 = r21[4];
            r9 = r5.default;
            r5 = {};
            r19 = r21[0];
            r18 = r21[1];
            r18 = r18[16];
            r1 = void 0;
            r18 = Reflect.apply(r19, r1, [r18]);
            r24 = r18.NO_FONT_PADDING;
            r25 = r5;
            r18 = H.spread(r25, r24);
            r3 = true;
            H.own(r5, "selectable", r3);
            r18 = r10[0];
            r18 = r18.selectionColor;
            H.own(r5, "selectionColor", r18);
            r18 = r10[9];
            H.own(r5, "onTextLayout", r18);
            r18 = r21[3];
            r20 = r18.StyleSheet;
            r19 = r20.flatten;
            r18 = r21[12];
            r22 = r18.bodyText;
            r18 = [];
            r18[0] = r22;
            r22 = r10[2];
            r18[1] = r22;
            r21 = r21[12];
            r21 = r21.bodyTextRow;
            r18[2] = r21;
            r18 = Reflect.apply(r19, r20, [r18]);
            H.own(r5, "style", r18);
            H.own(r5, "children", r17);
            r5 = Reflect.apply(r11, r1, [r9, r5, r12]);
            r5 = Reflect.apply(r6, r8, [r5]);
          case 527:
            r6 = r10[10];
            r5 = r6.push;
            r8 = env.p;
            r9 = r8[5];
            r11 = r9.jsx;
            r9 = r8[0];
            r8 = r8[1];
            r8 = r8[19];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r9 = r8.MathInline;
            r8 = {tex: null, fontSize: null, color: null, baseline: null};
            r12 = r14.s;
            r8.tex = r12;
            r12 = r10[3];
            r8.fontSize = r12;
            r12 = r10[5];
            r3 = null;
            if (!(r12 == r3)) { block = 619; continue; }
            r17 = r10[0];
            r12 = r17.text;
          case 619:
            r8.color = r12;
            r12 = r10[7];
            r8.baseline = r12;
            r4 = H.globalValue("HermesInternal");
            r12 = r4.concat;
            r4 = "-math";
            r4 = Reflect.apply(r12, r15, [r16, r4, r13]);
            r4 = Reflect.apply(r11, r1, [r9, r8, r4]);
            r4 = Reflect.apply(r5, r6, [r4]);
            block = 1057; continue;
          case 672:
            r5 = r10[12];
            r12 = r10[1];
            r4 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r8 = r6.concat;
            r6 = "-t";
            r11 = "";
            r16 = Reflect.apply(r8, r11, [r12, r6, r13]);
            if (typeof r5 === "function") { block = 728; continue; }
            r25 = "Trying to call a non-function";
            r5 = H.invalid(r25);
          case 728:
            r5 = r10[11];
            r6 = r5.length;
            if (!r6) { block = 937; continue; }
            r6 = r5.slice;
            r17 = Reflect.apply(r6, r5, []);
            r0 = 0;
            r5.length = r0;
            r8 = r10[10];
            r6 = r8.push;
            r5 = r7[5];
            r15 = r5.jsx;
            r5 = r7[4];
            r9 = r5.default;
            r5 = {};
            r19 = r7[0];
            r18 = r7[1];
            r18 = r18[16];
            r18 = Reflect.apply(r19, r2, [r18]);
            r24 = r18.NO_FONT_PADDING;
            r25 = r5;
            r18 = H.spread(r25, r24);
            r1 = true;
            H.own(r5, "selectable", r1);
            r18 = r10[0];
            r18 = r18.selectionColor;
            H.own(r5, "selectionColor", r18);
            r18 = r10[9];
            H.own(r5, "onTextLayout", r18);
            r18 = r7[3];
            r20 = r18.StyleSheet;
            r19 = r20.flatten;
            r18 = r7[12];
            r21 = r18.bodyText;
            r18 = [];
            r18[0] = r21;
            r21 = r10[2];
            r18[1] = r21;
            r21 = r7[12];
            r21 = r21.bodyTextRow;
            r18[2] = r21;
            r18 = Reflect.apply(r19, r20, [r18]);
            H.own(r5, "style", r18);
            H.own(r5, "children", r17);
            r5 = Reflect.apply(r15, r2, [r9, r5, r16]);
            r5 = Reflect.apply(r6, r8, [r5]);
          case 937:
            r6 = r10[10];
            r5 = r6.push;
            r8 = r7[5];
            r9 = r8.jsx;
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[18];
            r7 = Reflect.apply(r8, r2, [r7]);
            r8 = r7.MarkdownImage;
            r7 = {alt: null, url: null, selectionColor: null};
            r15 = r14.alt;
            r7.alt = r15;
            r14 = r14.url;
            r7.url = r14;
            r10 = r10[0];
            r10 = r10.selectionColor;
            r7.selectionColor = r10;
            r4 = H.globalValue("HermesInternal");
            r10 = r4.concat;
            r4 = "-img";
            r4 = Reflect.apply(r10, r11, [r12, r4, r13]);
            r4 = Reflect.apply(r9, r2, [r8, r7, r4]);
            r4 = Reflect.apply(r5, r6, [r4]);
          case 1057:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F32814
  function make32814(env) {
    return H.capture(function fn32814() {
      const value = env[1];
      const get_api = value.api;
      return get_api.session;
    }, env);
  }

  // F32815
  function make32815(env) {
    return H.capture(function fn32815(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      if (r1) {
        r2 = env;
        r4 = r2[4];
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

  // F32816
  function make32816(env) {
    return H.capture(function fn32816() {
      const value = env[0];
      const get_api = value.api;
      return get_api.session;
    }, env);
  }

  // F32817
  function make32817(env) {
    return H.capture(function fn32817(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      if (r1) {
        r2 = env;
        r4 = r2[3];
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

  // F32818 · flush
  function make32818(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[1];
            r1 = r1.length;
            if (r1) { block = 19; continue; }
            r0 = void 0;
            return r0;
          case 19:
            r5 = r2[0];
            r3 = r5.t;
            r1 = "styled";
            if (r3 === r1) { block = 139; continue; }
            r3 = r5.t;
            r1 = "link";
            if (r3 === r1) { block = 93; continue; }
            r1 = env.p;
            r4 = r1[1];
            r3 = r4.push;
            r1 = {t: null, kids: null};
            r6 = r5.t;
            r1.t = r6;
            r6 = r2[1];
            r1.kids = r6;
            r1 = Reflect.apply(r3, r4, [r1]);
            block = 183; continue;
          case 93:
            r1 = env.p;
            r4 = r1[1];
            r3 = r4.push;
            r1 = {t: "link", url: null, kids: null};
            r6 = r5.url;
            r1.url = r6;
            r6 = r2[1];
            r1.kids = r6;
            r1 = Reflect.apply(r3, r4, [r1]);
            block = 183; continue;
          case 139:
            r1 = env.p;
            r4 = r1[1];
            r3 = r4.push;
            r1 = {t: "styled", style: null, kids: null};
            r5 = r5.style;
            r1.style = r5;
            r5 = r2[1];
            r1.kids = r5;
            r1 = Reflect.apply(r3, r4, [r1]);
          case 183:
            r1 = [];
            r2[1] = r1;
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F32819
  function make32819(env) {
    return H.capture(function fn32819(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arg1;
      r5 = arg2;
      r1 = r6.hit;
      r7 = env.p;
      r2 = r7[5];
      r4 = r2.jsx;
      r2 = r7[4];
      r3 = r2.default;
      if (!(r1)) {
        r1 = {children: null};
        r2 = r6.text;
        r1.children = r2;
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3, r1, r5]);
      } else {
        r9 = env;
        r2 = {style: null, children: null};
        r7 = r7[12];
        r8 = r7.inlineHighlight;
        r7 = [];
        r7[0] = r8;
        r8 = {backgroundColor: null};
        r9 = r9[0];
        r9 = r9.highlightBg;
        r8.backgroundColor = r9;
        r7[1] = r8;
        r2.style = r7;
        r6 = r6.text;
        r2.children = r6;
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3, r2, r5]);
      }
      return r1;
    }, env);
  }

  // F32820
  function make32820(env) {
    return H.capture(function fn32820(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r1 = null;
            if (r2 === r1) { block = 52; continue; }
            r4 = globalThis;
            r6 = H.globalValue("Math");
            r5 = r6.abs;
            r4 = r3[0];
            r4 = r2 - r4;
            r4 = Reflect.apply(r5, r6, [r4]);
            r0 = 0.5;
            if (r4 < r0) { block = 56; continue; }
          case 52:
            r2 = r3[0];
          case 56:
            return r2;
        }
      }
    }, env);
  }

  return make1952(void 0);
};
