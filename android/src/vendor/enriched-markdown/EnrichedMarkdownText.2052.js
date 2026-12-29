// Metro 2052 · EnrichedMarkdownText
module.exports = function(H) {
  // F2053
  function make2053(env) {
    return H.capture(function module2052(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EnrichedMarkdownText = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_default = imported2.default;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported2, [imported3]);
      scope[3] = value5;
      const value6 = dependencies[1];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      scope[6] = "Copy";
      scope[7] = "Copy as Markdown";
      scope[8] = "Copy Image URL";
      scope[9] = "Copy {count} Image URLs";
      scope[10] = make14455(void 0);
      const value10 = [];
      scope[11] = value10;
      const value11 = {underline: false, superscript: false, subscript: false, strikethrough: false, latexMath: true, highlight: false, hardSoftBreaks: false, preserveBlankLines: false, admonitions: true};
      scope[12] = value11;
      const fn_EnrichedMarkdownText = make14456(scope);
      exports.EnrichedMarkdownText = fn_EnrichedMarkdownText;
      exports.default = fn_EnrichedMarkdownText;
      return void 0;
    }, env);
  }

  // F14455 · buildPluralTemplates
  function make14455(env) {
    return H.capture(function buildPluralTemplates(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r7 = arg2;
              r8 = void 0;
              if (r0) { block = 17; continue; }
              r1 = [];
              return r1;
            case 17:
              handler = -1;
              r1 = globalThis;
              r1 = H.globalValue("Intl");
              r2 = r1.PluralRules;
              if (!(typeof r2 === "function")) { block = 245; continue; }
              handler = 237;
              r1 = r1.PluralRules;
              r2 = void 0;
              r15 = r2;
              r1 = Reflect.construct(r1, []);
              r8 = H.isObject(r1) ? r1 : r2;
              handler = -1;
              r6 = r0.other;
              r1 = r0.zero;
              r5 = null;
              if (!(r1 == r5)) { block = 81; continue; }
              r1 = r6;
            case 81:
              handler = -1;
              r4 = {zero: null, one: null, two: null, few: null, many: null, other: null};
              r4.zero = r1;
              r1 = r0.one;
              if (!(r1 == r5)) { block = 108; continue; }
              r1 = r6;
            case 108:
              handler = -1;
              r4.one = r1;
              r1 = r0.two;
              if (!(r1 == r5)) { block = 125; continue; }
              r1 = r6;
            case 125:
              handler = -1;
              r4.two = r1;
              r1 = r0.few;
              if (!(r1 == r5)) { block = 142; continue; }
              r1 = r6;
            case 142:
              handler = -1;
              r4.few = r1;
              r0 = r0.many;
              if (!(r0 == r5)) { block = 159; continue; }
              r0 = r6;
            case 159:
              handler = -1;
              r4.many = r0;
              r4.other = r6;
              r0 = [];
              r2 = 1;
              r1 = 100;
              r3 = 0;
            case 179:
              handler = -1;
              r11 = r0.push;
              r9 = r3;
              r10 = r7;
              if (r9 === r2) { block = 222; continue; }
              r13 = r8;
              r12 = r13.select;
              r12 = Reflect.apply(r12, r13, [r9]);
              r12 = r4[r12];
              if (!(r12 == r5)) { block = 219; continue; }
              r12 = r6;
            case 219:
              handler = -1;
              r10 = r12;
            case 222:
              handler = -1;
              r10 = Reflect.apply(r11, r0, [r10]);
              r3 = r9 + r2;
              if (r3 <= r1) { block = 179; continue; }
              return r0;
            case 237:
              handler = -1;
              r0 = caught;
              r0 = [];
              return r0;
            case 245:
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

  // F14456 · EnrichedMarkdownText
  function make14456(env) {
    return H.capture(function EnrichedMarkdownText(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76;
      r48 = arg1;
      r53 = r48.markdown;
      r46 = r48.markdownStyle;
      r0 = void 0;
      if (!(!(r46 === r0))) {
        r46 = {};
      }
      r9 = H.scope(env);
      r27 = r48.containerStyle;
      r42 = r48.onLinkPress;
      r9[0] = r42;
      r36 = r48.onLinkLongPress;
      r9[1] = r36;
      r47 = r48.onImagePress;
      r9[2] = r47;
      r45 = r48.onTextPress;
      r9[3] = r45;
      r41 = r48.onTaskListItemPress;
      r9[4] = r41;
      r43 = r48.enableTaskListItemToggle;
      if (!(!(r43 === r0))) {
        r43 = true;
      }
      r40 = r48.onCopyPress;
      r9[5] = r40;
      r29 = r48.onLatexError;
      r9[6] = r29;
      r39 = r48.onCodeBlockPress;
      r9[7] = r39;
      r10 = r48.enableCodeBlockWrapToggle;
      if (!(!(r10 === r0))) {
        r10 = true;
      }
      r38 = r48.enableBlockContextMenu;
      if (!(!(r38 === r0))) {
        r38 = true;
      }
      r37 = r48.enableLinkPreview;
      r35 = r48.selectable;
      if (!(!(r35 === r0))) {
        r35 = true;
      }
      r5 = env;
      r26 = r48.md4cFlags;
      if (!(!(r26 === r0))) {
        r26 = r5[12];
      }
      r33 = r48.allowFontScaling;
      if (!(!(r33 === r0))) {
        r33 = true;
      }
      r32 = r48.maxFontSizeMultiplier;
      r31 = r48.allowTrailingMargin;
      if (!(!(r31 === r0))) {
        r31 = false;
      }
      r34 = r48.flavor;
      if (!(!(r34 === r0))) {
        r34 = "commonmark";
      }
      r30 = r48.streamingAnimation;
      if (!(!(r30 === r0))) {
        r30 = false;
      }
      r9[8] = r30;
      r21 = r48.streamingConfig;
      r28 = r48.spoilerOverlay;
      if (!(!(r28 === r0))) {
        r28 = "particles";
      }
      r24 = r48.contextMenuItems;
      r9[9] = r24;
      r23 = r48.linkContextMenuItems;
      r9[10] = r23;
      r22 = r48.imageRequestHeaders;
      r9[11] = r22;
      r11 = r48.renderers;
      r54 = r48.resolveImageSource;
      r55 = r48.onLinksChange;
      r19 = r48.linkPillContent;
      r9[12] = r19;
      r25 = r48.linkRecognition;
      r9[13] = r25;
      r20 = r48.selectionMenuConfig;
      r9[14] = r20;
      r18 = r48.onSelectionCopy;
      r9[15] = r18;
      r8 = r48.accessibilityLabels;
      r9[16] = r8;
      r17 = r48.selectionColor;
      r16 = r48.selectionHandleColor;
      r15 = r48.textBreakStrategy;
      r14 = r48.lineBreakStrategyIOS;
      r13 = r48.writingDirection;
      if (!(!(r13 === r0))) {
        r13 = "first-strong";
      }
      r12 = r48.numberOfLines;
      r7 = r48.ellipsizeMode;
      r68 = {};
      r2 = null;
      r66 = Object.setPrototypeOf({markdown: 0, markdownStyle: 0, containerStyle: 0, onLinkPress: 0, onLinkLongPress: 0, onImagePress: 0, onTextPress: 0, onTaskListItemPress: 0, enableTaskListItemToggle: 0, onCopyPress: 0, onLatexError: 0, onCodeBlockPress: 0, enableCodeBlockWrapToggle: 0, enableBlockContextMenu: 0, enableLinkPreview: 0, selectable: 0, md4cFlags: 0, allowFontScaling: 0, maxFontSizeMultiplier: 0, allowTrailingMargin: 0, flavor: 0, streamingAnimation: 0, streamingConfig: 0, spoilerOverlay: 0, contextMenuItems: 0, linkContextMenuItems: 0, imageRequestHeaders: 0, renderers: 0, resolveImageSource: 0, onLinksChange: 0, linkPillContent: 0, linkRecognition: 0, selectionMenuConfig: 0, onSelectionCopy: 0, accessibilityLabels: 0, selectionColor: 0, selectionHandleColor: 0, textBreakStrategy: 0, lineBreakStrategyIOS: 0, writingDirection: 0, numberOfLines: 0, ellipsizeMode: 0}, r2);
      r67 = r48;
      r6 = H.spread(r68, r67, r66);
      r9[17] = r0;
      r9[18] = r0;
      r9[19] = r0;
      r9[20] = r0;
      r9[21] = r0;
      r9[22] = r0;
      r9[23] = r0;
      r9[24] = r0;
      r9[25] = r0;
      r9[26] = r0;
      r9[27] = r0;
      r9[28] = r0;
      r9[29] = r0;
      r9[30] = r0;
      r9[31] = r0;
      r9[32] = r0;
      r9[33] = r0;
      r57 = r5[2];
      r44 = r57.useRef;
      r44 = Reflect.apply(r44, r0, [r0]);
      r9[17] = r44;
      r48 = r57.useMemo;
      r44 = [];
      r44[0] = r25;
      r25 = make25183(r9);
      r52 = Reflect.apply(r48, r0, [r25, r44]);
      r25 = r57.useRef;
      r25 = Reflect.apply(r25, r0, [r2]);
      r58 = r5[0];
      r56 = r5[1];
      r44 = r56[6];
      r44 = Reflect.apply(r58, r0, [r44]);
      r44 = r44.normalizeMarkdownStyle;
      r44 = Reflect.apply(r44, r0, [r46]);
      r46 = r25.current;
      if (!(r46 === r44)) {
        r25.current = r44;
      }
      r51 = r25.current;
      r61 = r26.underline;
      if (!(!(r61 == r2))) {
        r61 = false;
      }
      r9[18] = r61;
      r60 = r26.superscript;
      if (!(!(r60 == r2))) {
        r60 = false;
      }
      r9[19] = r60;
      r59 = r26.subscript;
      if (!(!(r59 == r2))) {
        r59 = false;
      }
      r9[20] = r59;
      r49 = r26.latexMath;
      if (!(!(r49 == r2))) {
        r49 = true;
      }
      r9[21] = r49;
      r48 = r26.highlight;
      if (!(!(r48 == r2))) {
        r48 = false;
      }
      r9[22] = r48;
      r46 = r26.hardSoftBreaks;
      if (!(!(r46 == r2))) {
        r46 = false;
      }
      r9[23] = r46;
      r44 = r26.preserveBlankLines;
      if (!(!(r44 == r2))) {
        r44 = false;
      }
      r9[24] = r44;
      r25 = "github";
      r3 = r34 === r25;
      r25 = false;
      if (r3) {
        r34 = r26.admonitions;
        if (!(!(r34 == r2))) {
          r34 = true;
        }
        r25 = r34;
      }
      r9[25] = r25;
      r50 = false;
      if (!(r3)) {
        r26 = r26.strikethrough;
        if (!(!(r26 == r2))) {
          r26 = false;
        }
        r50 = r26;
      }
      r9[26] = r50;
      r34 = r57.useMemo;
      r26 = [];
      r26[0] = r61;
      r26[1] = r60;
      r26[2] = r59;
      r26[3] = r50;
      r26[4] = r49;
      r26[5] = r48;
      r26[6] = r46;
      r26[7] = r44;
      r26[8] = r25;
      r25 = make25184(r9);
      r34 = Reflect.apply(r34, r0, [r25, r26]);
      r26 = r57.useRef;
      r25 = globalThis;
      r25 = H.globalValue("Map");
      r44 = void 0;
      r69 = r44;
      r25 = Reflect.construct(r25, []);
      r25 = H.isObject(r25) ? r25 : r44;
      r25 = Reflect.apply(r26, r0, [r25]);
      r9[27] = r25;
      r44 = r57.useEffect;
      r26 = [];
      r26[0] = r24;
      r25 = make25185(r9);
      r25 = Reflect.apply(r44, r0, [r25, r26]);
      r26 = r57.useMemo;
      r25 = [];
      r25[0] = r24;
      r24 = make25186(r9);
      r26 = Reflect.apply(r26, r0, [r24, r25]);
      r24 = r57.useRef;
      r24 = Reflect.apply(r24, r0, [r23]);
      r9[28] = r24;
      r24.current = r23;
      r25 = r57.useRef;
      r24 = [];
      r24 = Reflect.apply(r25, r0, [r24]);
      r9[29] = r24;
      r25 = r57.useMemo;
      r24 = [];
      r24[0] = r23;
      r23 = make25187(r9);
      r25 = Reflect.apply(r25, r0, [r23, r24]);
      r44 = r57.useCallback;
      r24 = [];
      r23 = make25188(r9);
      r24 = Reflect.apply(r44, r0, [r23, r24]);
      r44 = r57.useMemo;
      r23 = [];
      r23[0] = r22;
      r22 = make25189(r9);
      r23 = Reflect.apply(r44, r0, [r22, r23]);
      r22 = r57.useRef;
      r22 = Reflect.apply(r22, r0, [r0]);
      r9[30] = r22;
      r44 = r57.useMemo;
      r22 = [];
      r22[0] = r19;
      r19 = make25190(r9);
      r22 = Reflect.apply(r44, r0, [r19, r22]);
      r46 = r57.useCallback;
      r44 = [];
      r19 = make25191(r9);
      r19 = Reflect.apply(r46, r0, [r19, r44]);
      r46 = r57.useCallback;
      r44 = [];
      r44[0] = r42;
      r42 = make25192(r9);
      r50 = Reflect.apply(r46, r0, [r42, r44]);
      r46 = r57.useCallback;
      r44 = [];
      r44[0] = r36;
      r42 = make25193(r9);
      r49 = Reflect.apply(r46, r0, [r42, r44]);
      r46 = r57.useCallback;
      r44 = [];
      r44[0] = r47;
      r42 = make25194(r9);
      r48 = Reflect.apply(r46, r0, [r42, r44]);
      r46 = r57.useCallback;
      r44 = [];
      r44[0] = r45;
      r42 = make25195(r9);
      r46 = Reflect.apply(r46, r0, [r42, r44]);
      r44 = r57.useCallback;
      r42 = [];
      r42[0] = r41;
      r41 = make25196(r9);
      r44 = Reflect.apply(r44, r0, [r41, r42]);
      r42 = r57.useCallback;
      r41 = [];
      r41[0] = r40;
      r40 = make25197(r9);
      r42 = Reflect.apply(r42, r0, [r40, r41]);
      r41 = r57.useCallback;
      r40 = [];
      r40[0] = r29;
      r29 = make25198(r9);
      r41 = Reflect.apply(r41, r0, [r29, r40]);
      r59 = r57.useCallback;
      r40 = [];
      r40[0] = r39;
      r29 = make25199(r9);
      r40 = Reflect.apply(r59, r0, [r29, r40]);
      r59 = r57.useCallback;
      r29 = [];
      r29[0] = r18;
      r18 = make25200(r9);
      r18 = Reflect.apply(r59, r0, [r18, r29]);
      r1 = r21 == r2;
      r63 = void 0;
      if (!(r1)) {
        r63 = r21.tableMode;
      }
      if (!(!(r63 == r2))) {
        r63 = "progressive";
      }
      r9[31] = r63;
      r1 = r21 == r2;
      r62 = void 0;
      if (!(r1)) {
        r62 = r21.codeBlockMode;
      }
      if (!(!(r62 == r2))) {
        r62 = "progressive";
      }
      r9[32] = r62;
      r1 = r21 == r2;
      r61 = void 0;
      if (!(r1)) {
        r61 = r21.mediaMode;
      }
      if (!(!(r61 == r2))) {
        r61 = "progressive";
      }
      r9[33] = r61;
      r59 = r57.useMemo;
      r29 = [];
      r29[0] = r63;
      r29[1] = r62;
      r29[2] = r61;
      r21 = make25201(r9);
      r29 = Reflect.apply(r59, r0, [r21, r29]);
      r59 = r57.useMemo;
      r21 = [];
      r21[0] = r20;
      r20 = make25202(r9);
      r21 = Reflect.apply(r59, r0, [r20, r21]);
      r59 = r57.useMemo;
      r20 = [];
      r20[0] = r8;
      r8 = make25203(r9);
      r20 = Reflect.apply(r59, r0, [r8, r20]);
      r8 = r56[11];
      r8 = Reflect.apply(r58, r0, [r8]);
      r8 = r8.hasRenderers;
      r8 = Reflect.apply(r8, r0, [r11]);
      r59 = r8;
      if (!(r59)) {
        r59 = r54 != r2;
      }
      if (!(r59)) {
        r59 = r55 != r2;
      }
      r60 = r57.useMemo;
      r57 = [];
      r57[0] = r30;
      r57[1] = r63;
      r57[2] = r62;
      r57[3] = r61;
      r9 = make25204(r9);
      r64 = Reflect.apply(r60, r0, [r9, r57]);
      r9 = r56[12];
      r9 = Reflect.apply(r58, r0, [r9]);
      r9 = r9.useCollectedMarkdown;
      r69 = void 0;
      r68 = r53;
      r67 = r34;
      r66 = r3;
      r65 = r59;
      r57 = Reflect.apply(r9, r69, [r68, r67, r66, r65, r64]);
      r9 = r56[12];
      r9 = Reflect.apply(r58, r0, [r9]);
      r9 = r9.useBlockSlots;
      if (!(r8)) {
        r8 = r5[11];
      } else {
        r8 = r57.blocks;
      }
      r8 = Reflect.apply(r9, r0, [r8, r11]);
      r9 = r56[13];
      r9 = Reflect.apply(r58, r0, [r9]);
      r11 = r9.useImageSources;
      r9 = r57.images;
      r1 = r54 != r2;
      if (r1) {
        r1 = r3;
      }
      r9 = Reflect.apply(r11, r0, [r9, r54, r1]);
      r11 = r56[14];
      r11 = Reflect.apply(r58, r0, [r11]);
      r54 = r11.useLinksChange;
      r11 = r57.links;
      r56 = r56[12];
      r56 = Reflect.apply(r58, r0, [r56]);
      r56 = r56.NOT_COLLECTED;
      r1 = r57 !== r56;
      r11 = Reflect.apply(r54, r0, [r11, r55, r1]);
      r11 = {markdown: null, linkRecognition: null, markdownStyle: null, onLinkPress: null, onLinkLongPress: null, onImagePress: null, enableImagePress: null, onTextPress: null, enableTextPress: null, onTaskListItemPress: null, enableTaskListItemToggle: null, onCopyPress: null, onLatexError: null, onCodeBlockPress: null, enableCodeBlockPress: null, enableBlockContextMenu: null, enableLinkPreview: null, selectable: null, md4cFlags: null, isGFM: null, allowFontScaling: null, maxFontSizeMultiplier: null, allowTrailingMargin: null, streamingAnimation: null, streamingConfig: null, spoilerOverlay: null, style: null, contextMenuItems: null, linkContextMenuItems: null, onLinkContextMenuItemPress: null, imageRequestHeaders: null, linkPillContent: null, selectionMenuConfig: null, accessibilityLabels: null, onContextMenuItemPress: null, onSelectionCopy: null, selectionColor: null, selectionHandleColor: null, textBreakStrategy: null, lineBreakStrategyIOS: null, writingDirection: null, numberOfLines: null, ellipsizeMode: null};
      r11.markdown = r53;
      r11.linkRecognition = r52;
      r11.markdownStyle = r51;
      r11.onLinkPress = r50;
      r11.onLinkLongPress = r49;
      r11.onImagePress = r48;
      r1 = r47 != r2;
      r11.enableImagePress = r1;
      r11.onTextPress = r46;
      r1 = r45 != r2;
      r11.enableTextPress = r1;
      r11.onTaskListItemPress = r44;
      r11.enableTaskListItemToggle = r43;
      r11.onCopyPress = r42;
      r11.onLatexError = r41;
      r11.onCodeBlockPress = r40;
      r1 = r39 != r2;
      r11.enableCodeBlockPress = r1;
      r11.enableBlockContextMenu = r38;
      r36 = r36 == r2;
      if (r36) {
        if (!(!(r37 == r2))) {
          r37 = true;
        }
        r36 = r37;
      }
      r11.enableLinkPreview = r36;
      r11.selectable = r35;
      r11.md4cFlags = r34;
      r11.isGFM = r3;
      r11.allowFontScaling = r33;
      r11.maxFontSizeMultiplier = r32;
      r11.allowTrailingMargin = r31;
      r11.streamingAnimation = r30;
      r11.streamingConfig = r29;
      r11.spoilerOverlay = r28;
      r11.style = r27;
      r11.contextMenuItems = r26;
      r11.linkContextMenuItems = r25;
      r11.onLinkContextMenuItemPress = r24;
      r11.imageRequestHeaders = r23;
      r11.linkPillContent = r22;
      r11.selectionMenuConfig = r21;
      r11.accessibilityLabels = r20;
      r11.onContextMenuItemPress = r19;
      r11.onSelectionCopy = r18;
      r11.selectionColor = r17;
      r11.selectionHandleColor = r16;
      r11.textBreakStrategy = r15;
      r11.lineBreakStrategyIOS = r14;
      r11.writingDirection = r13;
      r11.numberOfLines = r12;
      r11.ellipsizeMode = r7;
      r68 = r11;
      r67 = r6;
      r6 = H.spread(r68, r67);
      r6 = r5[5];
      r7 = r6.jsx;
      if (!(r3)) {
        r6 = r5[3];
        r12 = r6.default;
        r6 = {};
        r68 = r6;
        r67 = r11;
        r13 = H.spread(r68, r67);
        r6 = Reflect.apply(r7, r0, [r12, r6]);
        return r6;
      }
      r5 = r5[4];
      r6 = r5.default;
      r5 = {};
      r68 = r5;
      r67 = r11;
      r11 = H.spread(r68, r67);
      H.own(r5, "enableCodeBlockWrapToggle", r10);
      H.own(r5, "imageSources", r9);
      H.own(r5, "children", r8);
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      return r5;
    }, env);
  }

  // F25183
  function make25183(env) {
    return H.capture(function fn25183() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r2 = r3[5];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r5 = r2.toNativeLinkRecognition;
      r2 = r1[13];
      r2 = Reflect.apply(r5, r0, [r2]);
      r3 = r3[5];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.isLinkRecognitionEqual;
      r1 = r1[17];
      r3 = r1.current;
      r3 = Reflect.apply(r4, r0, [r3, r2]);
      if (!(r3)) {
        r1.current = r2;
      }
      r1 = r1.current;
      return r1;
    }, env);
  }

  // F25184
  function make25184(env) {
    return H.capture(function fn25184() {
      "use strict";
      const value = {underline: null, superscript: null, subscript: null, strikethrough: null, latexMath: null, highlight: null, hardSoftBreaks: null, preserveBlankLines: null, admonitions: null};
      const value2 = env[18];
      value.underline = value2;
      const value3 = env[19];
      value.superscript = value3;
      const value4 = env[20];
      value.subscript = value4;
      const value5 = env[26];
      value.strikethrough = value5;
      const value6 = env[21];
      value.latexMath = value6;
      const value7 = env[22];
      value.highlight = value7;
      const value8 = env[23];
      value.hardSoftBreaks = value8;
      const value9 = env[24];
      value.preserveBlankLines = value9;
      const value10 = env[25];
      value.admonitions = value10;
      return value;
    }, env);
  }

  // F25185
  function make25185(env) {
    return H.capture(function fn25185() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r10 = r2;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r2;
              r2 = r0[9];
              if (!r2) { block = 85; continue; }
              r4 = r2;
              r3 = H.begin(r4);
              r2 = void 0;
            case 41:
              handler = -1;
              r5 = r4;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r6 = r3;
              if (r6 === r2) { block = 85; continue; }
              handler = 78;
              r7 = r1.set;
              r6 = r5.text;
              r5 = r5.onPress;
              r5 = Reflect.apply(r7, r1, [r6, r5]);
              block = 41; continue;
            case 78:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 85:
              handler = -1;
              r0 = r0[27];
              r0.current = r1;
              r0 = void 0;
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

  // F25186
  function make25186(env) {
    return H.capture(function fn25186() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = r2[9];
      r0 = null;
      r1 = r5 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r4 = r5.filter;
        r3 = make33046(r0);
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = r5.map;
        r3 = make33047(r0);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F25187
  function make25187(env) {
    return H.capture(function fn25187() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r2 = r3[7];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r5 = r2.normalizeLinkContextMenuItems;
      r2 = r1[10];
      r2 = Reflect.apply(r5, r0, [r2]);
      r3 = r3[7];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.isLinkContextMenuItemsEqual;
      r1 = r1[29];
      r3 = r1.current;
      r3 = Reflect.apply(r4, r0, [r3, r2]);
      if (!(r3)) {
        r1.current = r2;
      }
      r1 = r1.current;
      return r1;
    }, env);
  }

  // F25188
  function make25188(env) {
    return H.capture(function fn25188(arg1) {
      "use strict";
      const get_nativeEvent = arg1.nativeEvent;
      const get_url = get_nativeEvent.url;
      const get_pattern = get_nativeEvent.pattern;
      const get_itemText = get_nativeEvent.itemText;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_dispatchLinkContextMenuItem = value4.dispatchLinkContextMenuItem;
      const value5 = env[28];
      const get_current = value5.current;
      get_dispatchLinkContextMenuItem(get_current, get_pattern, get_itemText, get_url);
      return void 0;
    }, env);
  }

  // F25189
  function make25189(env) {
    return H.capture(function fn25189() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[11];
      r0 = void 0;
      r1 = void 0;
      if (r4) {
        r2 = globalThis;
        r3 = H.globalValue("Object");
        r2 = r3.entries;
        r4 = Reflect.apply(r2, r3, [r4]);
        r3 = r4.map;
        r2 = make33048(r0);
        r4 = Reflect.apply(r3, r4, [r2]);
        r3 = r4.sort;
        r2 = make33049(r0);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F25190
  function make25190(env) {
    return H.capture(function fn25190() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r2 = r3[8];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r5 = r2.normalizeLinkPillContent;
      r2 = r1[12];
      r2 = Reflect.apply(r5, r0, [r2]);
      r3 = r3[8];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.isLinkPillContentEqual;
      r1 = r1[30];
      r3 = r1.current;
      r3 = Reflect.apply(r4, r0, [r3, r2]);
      if (!(r3)) {
        r1.current = r2;
      }
      r1 = r1.current;
      return r1;
    }, env);
  }

  // F25191
  function make25191(env) {
    return H.capture(function fn25191(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r6 = r1.itemText;
      r3 = r1.selectedText;
      r5 = r1.selectionStart;
      r4 = r1.selectionEnd;
      r1 = env;
      r1 = r1[27];
      r2 = r1.current;
      r1 = r2.get;
      r2 = Reflect.apply(r1, r2, [r6]);
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {text: null, selection: null};
        r1.text = r3;
        r3 = {start: null, end: null};
        r3.start = r5;
        r3.end = r4;
        r1.selection = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25192
  function make25192(env) {
    return H.capture(function fn25192(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r3 = r1.url;
      r1 = env;
      r2 = r1[0];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {url: null};
        r1.url = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25193
  function make25193(env) {
    return H.capture(function fn25193(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r3 = r1.url;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {url: null};
        r1.url = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25194
  function make25194(env) {
    return H.capture(function fn25194(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r4 = r1.url;
      r3 = r1.altText;
      r1 = env;
      r2 = r1[2];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {url: null, altText: null};
        r1.url = r4;
        r1.altText = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25195
  function make25195(env) {
    return H.capture(function fn25195(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r4 = r1.index;
      r3 = r1.text;
      r1 = env;
      r2 = r1[3];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {index: null, text: null};
        r1.index = r4;
        r1.text = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25196
  function make25196(env) {
    return H.capture(function fn25196(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r5 = r1.index;
      r4 = r1.checked;
      r3 = r1.text;
      r1 = env;
      r2 = r1[4];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {index: null, checked: null, text: null};
        r1.index = r5;
        r1.checked = r4;
        r1.text = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25197
  function make25197(env) {
    return H.capture(function fn25197(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r4 = r1.code;
      r3 = r1.language;
      r1 = env;
      r2 = r1[5];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {code: null, language: null};
        r1.code = r4;
        r1.language = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25198
  function make25198(env) {
    return H.capture(function fn25198(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r5 = r1.source;
      r4 = r1.message;
      r3 = r1.displayMode;
      r1 = env;
      r2 = r1[6];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {source: null, message: null, displayMode: null};
        r1.source = r5;
        if (!(r4)) {
          r4 = void 0;
        }
        r1.message = r4;
        r1.displayMode = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25199
  function make25199(env) {
    return H.capture(function fn25199(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r4 = r1.code;
      r3 = r1.language;
      r1 = env;
      r2 = r1[7];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {code: null, language: null};
        r1.code = r4;
        r1.language = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25200
  function make25200(env) {
    return H.capture(function fn25200(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r6 = r1.text;
      r3 = r1.format;
      r5 = r1.selectionStart;
      r4 = r1.selectionEnd;
      r1 = env;
      r2 = r1[15];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {text: null, format: null, selection: null};
        r1.text = r6;
        r1.format = r3;
        r3 = {start: null, end: null};
        r3.start = r5;
        r3.end = r4;
        r1.selection = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25201
  function make25201(env) {
    return H.capture(function fn25201() {
      "use strict";
      const value = {tableMode: null, codeBlockMode: null, mediaMode: null};
      const value2 = env[31];
      value.tableMode = value2;
      const value3 = env[32];
      value.codeBlockMode = value3;
      const value4 = env[33];
      value.mediaMode = value4;
      return value;
    }, env);
  }

  // F25202
  function make25202(env) {
    return H.capture(function fn25202() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r5 = env;
      r5 = r5[14];
      r7 = env.p;
      r8 = r7[0];
      r6 = r7[1];
      r9 = r6[9];
      r1 = void 0;
      r9 = Reflect.apply(r8, r1, [r9]);
      r11 = r9.normalizeMenuItem;
      r3 = null;
      r2 = r5 == r3;
      r10 = void 0;
      if (!(r2)) {
        r10 = r5.copy;
      }
      r9 = r7[6];
      r2 = true;
      r10 = Reflect.apply(r11, r1, [r10, r2, r9]);
      r9 = r6[9];
      r9 = Reflect.apply(r8, r1, [r9]);
      r14 = r9.normalizeLegacyBooleanMenuItem;
      r4 = r5 == r3;
      r12 = void 0;
      if (!(r4)) {
        r12 = r5.copyAsMarkdown;
      }
      r15 = r7[7];
      r17 = "copyAsMarkdown";
      r13 = "selectionMenuConfig";
      r20 = void 0;
      r19 = r12;
      r18 = r13;
      r16 = true;
      r9 = Reflect.apply(r14, r20, [r19, r18, r17, r16, r15]);
      r6 = r6[9];
      r6 = Reflect.apply(r8, r1, [r6]);
      r12 = r6.normalizeLegacyBooleanMenuItem;
      r4 = r5 == r3;
      r11 = void 0;
      if (!(r4)) {
        r11 = r5.copyImageUrl;
      }
      r15 = r7[8];
      r17 = "copyImageUrl";
      r20 = void 0;
      r19 = r11;
      r18 = r13;
      r16 = true;
      r6 = Reflect.apply(r12, r20, [r19, r18, r17, r16, r15]);
      r2 = r5 == r3;
      r8 = void 0;
      if (!(r2)) {
        r5 = r5.copyImageUrl;
        r2 = r5 == r3;
        r8 = void 0;
        if (!(r2)) {
          r8 = r5.pluralLabels;
        }
      }
      r5 = {copyAsMarkdown: null, copyImageUrl: null, copyLabel: null, copyAsMarkdownLabel: null, copyImageUrlLabel: null, copyImageUrlsLabel: null, copyImageUrlPluralTemplates: null};
      r11 = r9.enabled;
      r5.copyAsMarkdown = r11;
      r11 = r6.enabled;
      r5.copyImageUrl = r11;
      r10 = r10.label;
      r5.copyLabel = r10;
      r9 = r9.label;
      r5.copyAsMarkdownLabel = r9;
      r9 = r6.label;
      r5.copyImageUrlLabel = r9;
      r2 = r8 == r3;
      r9 = void 0;
      if (!(r2)) {
        r9 = r8.other;
      }
      if (!(!(r9 == r3))) {
        r9 = r7[9];
      }
      r5.copyImageUrlsLabel = r9;
      r7 = r7[10];
      r6 = r6.label;
      r0 = 0;
      r6 = Reflect.apply(r7, r0, [r8, r6]);
      r5.copyImageUrlPluralTemplates = r6;
      return r5;
    }, env);
  }

  // F25203
  function make25203(env) {
    return H.capture(function fn25203() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_resolveAccessibilityLabels = value4.resolveAccessibilityLabels;
      const value5 = env[16];
      return get_resolveAccessibilityLabels(value5);
    }, env);
  }

  // F25204
  function make25204(env) {
    return H.capture(function fn25204() {
      "use strict";
      const value = {enabled: null, tableMode: null, codeBlockMode: null, mediaMode: null};
      const value2 = env[8];
      value.enabled = value2;
      const value3 = env[31];
      value.tableMode = value3;
      const value4 = env[32];
      value.codeBlockMode = value4;
      const value5 = env[33];
      value.mediaMode = value5;
      return value;
    }, env);
  }

  // F33046
  function make33046(env) {
    return H.capture(function fn33046(arg1) {
      "use strict";
      const get_visible = arg1.visible;
      return get_visible !== false;
    }, env);
  }

  // F33047
  function make33047(env) {
    return H.capture(function fn33047(arg1) {
      "use strict";
      const value = {text: null, icon: null};
      const get_text = arg1.text;
      value.text = get_text;
      const get_icon = arg1.icon;
      value.icon = get_icon;
      return value;
    }, env);
  }

  // F33048
  function make33048(env) {
    return H.capture(function fn33048(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = {name: null, value: null};
      r3.name = r5;
      r3.value = r4;
      return r3;
    }, env);
  }

  // F33049
  function make33049(env) {
    return H.capture(function fn33049(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = arg1;
      r4 = arg2;
      r7 = r5.name;
      r6 = r4.name;
      r3 = r7 < r6;
      r0 = -1;
      if (!(r3)) {
        r5 = r5.name;
        r4 = r4.name;
        r3 = r5 > r4;
        r1 = 0;
        if (r3) {
          r1 = 1;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make2053(void 0);
};
