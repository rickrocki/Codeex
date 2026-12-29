// Metro 2038 · EnrichedMarkdownTextInput
module.exports = function(H) {
  // F2039
  function make2039(env) {
    return H.capture(function module2038(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EnrichedMarkdownTextInput = void 0;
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
      const value6 = dependencies[3];
      metroRequire(value6);
      const value7 = dependencies[4];
      const imported4 = metroRequire(value7);
      scope[4] = imported4;
      const fn_EnrichedMarkdownTextInput = make14405(scope);
      exports.EnrichedMarkdownTextInput = fn_EnrichedMarkdownTextInput;
      exports.default = fn_EnrichedMarkdownTextInput;
      return void 0;
    }, env);
  }

  // F14405 · EnrichedMarkdownTextInput
  function make14405(env) {
    return H.capture(function EnrichedMarkdownTextInput(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61;
      r18 = arg1;
      r46 = r18.ref;
      r36 = r18.markdownStyle;
      r44 = r18.style;
      r20 = r18.defaultValue;
      r41 = r18.placeholder;
      r40 = r18.placeholderTextColor;
      r39 = r18.editable;
      r1 = void 0;
      if (!(!(r39 === r1))) {
        r39 = true;
      }
      r4 = H.scope(env);
      r4[0] = r39;
      r38 = r18.autoFocus;
      if (!(!(r38 === r1))) {
        r38 = false;
      }
      r37 = r18.scrollEnabled;
      if (!(!(r37 === r1))) {
        r37 = true;
      }
      r29 = r18.markdownShortcuts;
      r4[1] = r29;
      r35 = r18.autoCapitalize;
      if (!(!(r35 === r1))) {
        r35 = "sentences";
      }
      r34 = r18.multiline;
      if (!(!(r34 === r1))) {
        r34 = true;
      }
      r33 = r18.cursorColor;
      r32 = r18.selectionColor;
      r28 = r18.onChangeText;
      r4[2] = r28;
      r31 = r18.onChangeMarkdown;
      r4[3] = r31;
      r27 = r18.onChangeSelection;
      r4[4] = r27;
      r26 = r18.onChangeState;
      r4[5] = r26;
      r23 = r18.onChangeHistoryState;
      r4[6] = r23;
      r25 = r18.onKeyPress;
      r19 = r18.onCaretRectChange;
      r4[7] = r19;
      r24 = r18.onLinkDetected;
      r4[8] = r24;
      r15 = r18.mentionIndicators;
      r11 = r18.onStartMention;
      r4[9] = r11;
      r10 = r18.onChangeMention;
      r4[10] = r10;
      r9 = r18.onEndMention;
      r4[11] = r9;
      r22 = r18.onFocus;
      r4[12] = r22;
      r21 = r18.onBlur;
      r4[13] = r21;
      r50 = r18.onPress;
      r4[14] = r50;
      r49 = r18.onPressIn;
      r4[15] = r49;
      r48 = r18.onPressOut;
      r4[16] = r48;
      r8 = r18.hitSlop;
      r4[17] = r8;
      r14 = r18.rejectResponderTermination;
      if (!(!(r14 === r1))) {
        r14 = true;
      }
      r6 = r18.contextMenuItems;
      r4[18] = r6;
      r17 = r18.selectionMenuConfig;
      r4[19] = r17;
      r16 = r18.formatMenuConfig;
      r4[20] = r16;
      r13 = r18.linkRegex;
      r4[21] = r13;
      r12 = r18.writingDirection;
      if (!(!(r12 === r1))) {
        r12 = "first-strong";
      }
      r3 = env;
      r53 = {};
      r2 = null;
      r51 = Object.setPrototypeOf({ref: 0, markdownStyle: 0, style: 0, defaultValue: 0, placeholder: 0, placeholderTextColor: 0, editable: 0, autoFocus: 0, scrollEnabled: 0, markdownShortcuts: 0, autoCapitalize: 0, multiline: 0, cursorColor: 0, selectionColor: 0, onChangeText: 0, onChangeMarkdown: 0, onChangeSelection: 0, onChangeState: 0, onChangeHistoryState: 0, onKeyPress: 0, onCaretRectChange: 0, onLinkDetected: 0, mentionIndicators: 0, onStartMention: 0, onChangeMention: 0, onEndMention: 0, onFocus: 0, onBlur: 0, onPress: 0, onPressIn: 0, onPressOut: 0, hitSlop: 0, rejectResponderTermination: 0, contextMenuItems: 0, selectionMenuConfig: 0, formatMenuConfig: 0, linkRegex: 0, writingDirection: 0}, r2);
      r52 = r18;
      r7 = H.spread(r53, r52, r51);
      r4[22] = r1;
      r4[23] = r1;
      r4[24] = r1;
      r4[25] = r1;
      r4[26] = r1;
      r5 = r3[2];
      r18 = r5.useRef;
      r45 = Reflect.apply(r18, r1, [r2]);
      r4[22] = r45;
      r18 = r5.useRef;
      r18 = Reflect.apply(r18, r1, [r20]);
      r42 = r18.current;
      r18 = r5.useRef;
      r0 = 1;
      r18 = Reflect.apply(r18, r1, [r0]);
      r4[23] = r18;
      r30 = r5.useRef;
      r18 = globalThis;
      r20 = H.globalValue("Map");
      r43 = void 0;
      r54 = r43;
      r20 = Reflect.construct(r20, []);
      r20 = H.isObject(r20) ? r20 : r43;
      r20 = Reflect.apply(r30, r1, [r20]);
      r4[24] = r20;
      r30 = r5.useRef;
      r20 = H.globalValue("Map");
      r43 = void 0;
      r54 = r43;
      r20 = Reflect.construct(r20, []);
      r20 = H.isObject(r20) ? r20 : r43;
      r20 = Reflect.apply(r30, r1, [r20]);
      r4[25] = r20;
      r20 = r5.useRef;
      r18 = H.globalValue("Map");
      r30 = void 0;
      r54 = r30;
      r18 = Reflect.construct(r18, []);
      r18 = H.isObject(r18) ? r18 : r30;
      r18 = Reflect.apply(r20, r1, [r18]);
      r4[26] = r18;
      r30 = r5.useEffect;
      r20 = [];
      r20[0] = r6;
      r18 = make25152(r4);
      r18 = Reflect.apply(r30, r1, [r18, r20]);
      r20 = r5.useMemo;
      r18 = [];
      r18[0] = r6;
      r6 = make25153(r4);
      r18 = Reflect.apply(r20, r1, [r6, r18]);
      r30 = r5.useEffect;
      r20 = [];
      r6 = make25154(r4);
      r6 = Reflect.apply(r30, r1, [r6, r20]);
      r30 = r5.useLayoutEffect;
      r20 = [];
      r6 = make25155(r4);
      r6 = Reflect.apply(r30, r1, [r6, r20]);
      r20 = r3[0];
      r6 = r3[1];
      r30 = r6[6];
      r30 = Reflect.apply(r20, r1, [r30]);
      r30 = r30.normalizeMarkdownTextInputStyle;
      r43 = Reflect.apply(r30, r1, [r36]);
      r36 = r5.useMemo;
      r30 = [];
      r30[0] = r17;
      r17 = make25156(r4);
      r17 = Reflect.apply(r36, r1, [r17, r30]);
      r36 = r5.useMemo;
      r30 = [];
      r30[0] = r16;
      r16 = make25157(r4);
      r16 = Reflect.apply(r36, r1, [r16, r30]);
      r36 = r5.useMemo;
      r30 = [];
      r30[0] = r29;
      r29 = make25158(r4);
      r36 = Reflect.apply(r36, r1, [r29, r30]);
      r30 = r5.useMemo;
      r29 = [];
      r29[0] = r13;
      r13 = make25159(r4);
      r13 = Reflect.apply(r30, r1, [r13, r29]);
      r30 = r5.useCallback;
      r29 = [];
      r29[0] = r24;
      r24 = make25160(r4);
      r24 = Reflect.apply(r30, r1, [r24, r29]);
      r30 = r5.useCallback;
      r29 = [];
      r29[0] = r28;
      r28 = make25161(r4);
      r30 = Reflect.apply(r30, r1, [r28, r29]);
      r47 = r5.useCallback;
      r29 = [];
      r29[0] = r31;
      r28 = make25162(r4);
      r29 = Reflect.apply(r47, r1, [r28, r29]);
      r47 = r5.useCallback;
      r28 = [];
      r28[0] = r27;
      r27 = make25163(r4);
      r28 = Reflect.apply(r47, r1, [r27, r28]);
      r47 = r5.useCallback;
      r27 = [];
      r27[0] = r26;
      r26 = make25164(r4);
      r27 = Reflect.apply(r47, r1, [r26, r27]);
      r47 = r5.useCallback;
      r26 = [];
      r26[0] = r23;
      r23 = make25165(r4);
      r26 = Reflect.apply(r47, r1, [r23, r26]);
      r47 = r5.useCallback;
      r23 = [];
      r23[0] = r19;
      r19 = make25166(r4);
      r19 = Reflect.apply(r47, r1, [r19, r23]);
      r47 = r5.useCallback;
      r23 = [];
      r23[0] = r11;
      r11 = make25167(r4);
      r11 = Reflect.apply(r47, r1, [r11, r23]);
      r47 = r5.useCallback;
      r23 = [];
      r23[0] = r10;
      r10 = make25168(r4);
      r10 = Reflect.apply(r47, r1, [r10, r23]);
      r47 = r5.useCallback;
      r23 = [];
      r23[0] = r9;
      r9 = make25169(r4);
      r9 = Reflect.apply(r47, r1, [r9, r23]);
      r47 = r5.useCallback;
      r23 = [];
      r23[0] = r22;
      r22 = make25170(r4);
      r23 = Reflect.apply(r47, r1, [r22, r23]);
      r47 = r5.useCallback;
      r22 = [];
      r22[0] = r21;
      r21 = make25171(r4);
      r22 = Reflect.apply(r47, r1, [r21, r22]);
      r47 = r5.useMemo;
      r21 = [];
      r21[0] = r39;
      r21[1] = r8;
      r21[2] = r50;
      r21[3] = r49;
      r21[4] = r48;
      r21[5] = r14;
      r14 = make25172(r4);
      r14 = Reflect.apply(r47, r1, [r14, r21]);
      r6 = r6[11];
      r6 = Reflect.apply(r20, r1, [r6]);
      r6 = r6.usePressability;
      r20 = Reflect.apply(r6, r1, [r14]);
      if (!(!(r20 == r2))) {
        r20 = {};
      }
      r6 = r20.onBlur;
      r6 = r20.onFocus;
      r53 = {};
      r51 = Object.setPrototypeOf({onBlur: 0, onFocus: 0}, r2);
      r52 = r20;
      r6 = H.spread(r53, r52, r51);
      r21 = r5.useCallback;
      r20 = [];
      r14 = make25173(r4);
      r21 = Reflect.apply(r21, r1, [r14, r20]);
      r47 = r5.useCallback;
      r20 = [];
      r14 = make25174(r4);
      r20 = Reflect.apply(r47, r1, [r14, r20]);
      r48 = r5.useCallback;
      r47 = [];
      r14 = make25175(r4);
      r14 = Reflect.apply(r48, r1, [r14, r47]);
      r5 = r5.useImperativeHandle;
      r4 = make25176(r4);
      r4 = Reflect.apply(r5, r1, [r46, r4]);
      r4 = r3[4];
      r5 = r4.jsx;
      r3 = r3[3];
      r4 = r3.default;
      r3 = {ref: null, style: null, markdownStyle: null, defaultValue: null, placeholder: null, placeholderTextColor: null, editable: null, autoFocus: null, scrollEnabled: null, markdownShortcuts: null, autoCapitalize: null, multiline: null, cursorColor: null, selectionColor: null, isOnChangeMarkdownSet: null, onChangeText: null, onChangeMarkdown: null, onChangeSelection: null, onChangeState: null, onChangeHistoryState: null, onInputKeyPress: null, onLinkDetected: null, onInputFocus: null, onInputBlur: null, onRequestMarkdownResult: null, onRequestCaretRectResult: null, onCaretRectChange: null, contextMenuItems: null, selectionMenuConfig: null, formatMenuConfig: null, mentionIndicators: null, onContextMenuItemPress: null, linkRegex: null, writingDirection: null, onStartMention: null, onChangeMention: null, onEndMention: null, hitSlop: null};
      r3.ref = r45;
      r3.style = r44;
      r3.markdownStyle = r43;
      r3.defaultValue = r42;
      r3.placeholder = r41;
      r3.placeholderTextColor = r40;
      r3.editable = r39;
      r3.autoFocus = r38;
      r3.scrollEnabled = r37;
      r3.markdownShortcuts = r36;
      r3.autoCapitalize = r35;
      r3.multiline = r34;
      r3.cursorColor = r33;
      r3.selectionColor = r32;
      r2 = r31 !== r1;
      r3.isOnChangeMarkdownSet = r2;
      r3.onChangeText = r30;
      r3.onChangeMarkdown = r29;
      r3.onChangeSelection = r28;
      r3.onChangeState = r27;
      r3.onChangeHistoryState = r26;
      r3.onInputKeyPress = r25;
      r3.onLinkDetected = r24;
      r3.onInputFocus = r23;
      r3.onInputBlur = r22;
      r3.onRequestMarkdownResult = r21;
      r3.onRequestCaretRectResult = r20;
      r3.onCaretRectChange = r19;
      r3.contextMenuItems = r18;
      r3.selectionMenuConfig = r17;
      r3.formatMenuConfig = r16;
      r3.mentionIndicators = r15;
      r3.onContextMenuItemPress = r14;
      r3.linkRegex = r13;
      r3.writingDirection = r12;
      r3.onStartMention = r11;
      r3.onChangeMention = r10;
      r3.onEndMention = r9;
      r3.hitSlop = r8;
      r53 = r3;
      r52 = r7;
      r7 = H.spread(r53, r52);
      r53 = r3;
      r52 = r6;
      r6 = H.spread(r53, r52);
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F25152
  function make25152(env) {
    return H.capture(function fn25152() {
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
              r2 = r0[18];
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
              r0 = r0[26];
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

  // F25153
  function make25153(env) {
    return H.capture(function fn25153() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = r2[18];
      r0 = null;
      r1 = r5 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r4 = r5.filter;
        r3 = make33013(r0);
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = r5.map;
        r3 = make33014(r0);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F25154
  function make25154(env) {
    return H.capture(function fn25154() {
      "use strict";
      const scope = H.scope(null);
      const value = env[24];
      const get_current = value.current;
      scope[0] = get_current;
      const value2 = env[25];
      const get_current2 = value2.current;
      scope[1] = get_current2;
      return make33015(scope);
    }, env);
  }

  // F25155
  function make25155(env) {
    return H.capture(function fn25155() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r1 = H.scope(r2);
      r3 = env;
      r3 = r3[22];
      r4 = r3.current;
      r1[0] = r4;
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[5];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.TextInputState;
        r2 = r3.registerInput;
        r2 = Reflect.apply(r2, r3, [r4]);
        r1 = make33016(r1);
        return r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25156
  function make25156(env) {
    return H.capture(function fn25156() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env.p;
      r6 = r3[0];
      r4 = r3[1];
      r3 = r4[7];
      r0 = void 0;
      r3 = Reflect.apply(r6, r0, [r3]);
      r8 = r3.normalizeMenuItem;
      r3 = env;
      r3 = r3[19];
      r1 = null;
      r2 = r3 == r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r3.format;
      }
      r5 = "Format";
      r2 = true;
      r5 = Reflect.apply(r8, r0, [r7, r2, r5]);
      r4 = r4[7];
      r4 = Reflect.apply(r6, r0, [r4]);
      r6 = r4.normalizeMenuItem;
      r1 = r3 == r1;
      r4 = void 0;
      if (!(r1)) {
        r4 = r3.copyAsMarkdown;
      }
      r3 = "Copy as Markdown";
      r4 = Reflect.apply(r6, r0, [r4, r2, r3]);
      r3 = {format: null, formatLabel: null, copyAsMarkdown: null, copyAsMarkdownLabel: null};
      r6 = r5.enabled;
      r3.format = r6;
      r5 = r5.label;
      r3.formatLabel = r5;
      r5 = r4.enabled;
      r3.copyAsMarkdown = r5;
      r4 = r4.label;
      r3.copyAsMarkdownLabel = r4;
      return r3;
    }, env);
  }

  // F25157
  function make25157(env) {
    return H.capture(function fn25157() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = env.p;
      r11 = r4[0];
      r5 = r4[1];
      r4 = r5[7];
      r0 = void 0;
      r4 = Reflect.apply(r11, r0, [r4]);
      r8 = r4.normalizeMenuItem;
      r4 = env;
      r4 = r4[20];
      r1 = null;
      r2 = r4 == r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r4.bold;
      }
      r6 = "Bold";
      r2 = true;
      r10 = Reflect.apply(r8, r0, [r7, r2, r6]);
      r6 = r5[7];
      r6 = Reflect.apply(r11, r0, [r6]);
      r8 = r6.normalizeMenuItem;
      r3 = r4 == r1;
      r7 = void 0;
      if (!(r3)) {
        r7 = r4.italic;
      }
      r6 = "Italic";
      r9 = Reflect.apply(r8, r0, [r7, r2, r6]);
      r6 = r5[7];
      r6 = Reflect.apply(r11, r0, [r6]);
      r8 = r6.normalizeMenuItem;
      r3 = r4 == r1;
      r7 = void 0;
      if (!(r3)) {
        r7 = r4.underline;
      }
      r6 = "Underline";
      r8 = Reflect.apply(r8, r0, [r7, r2, r6]);
      r6 = r5[7];
      r6 = Reflect.apply(r11, r0, [r6]);
      r12 = r6.normalizeMenuItem;
      r3 = r4 == r1;
      r7 = void 0;
      if (!(r3)) {
        r7 = r4.strikethrough;
      }
      r6 = "Strikethrough";
      r7 = Reflect.apply(r12, r0, [r7, r2, r6]);
      r6 = r5[7];
      r6 = Reflect.apply(r11, r0, [r6]);
      r13 = r6.normalizeMenuItem;
      r3 = r4 == r1;
      r12 = void 0;
      if (!(r3)) {
        r12 = r4.spoiler;
      }
      r6 = "Spoiler";
      r6 = Reflect.apply(r13, r0, [r12, r2, r6]);
      r5 = r5[7];
      r5 = Reflect.apply(r11, r0, [r5]);
      r11 = r5.normalizeMenuItem;
      r1 = r4 == r1;
      r5 = void 0;
      if (!(r1)) {
        r5 = r4.link;
      }
      r4 = "Link";
      r5 = Reflect.apply(r11, r0, [r5, r2, r4]);
      r4 = {bold: null, boldLabel: null, italic: null, italicLabel: null, underline: null, underlineLabel: null, strikethrough: null, strikethroughLabel: null, spoiler: null, spoilerLabel: null, link: null, linkLabel: null};
      r11 = r10.enabled;
      r4.bold = r11;
      r10 = r10.label;
      r4.boldLabel = r10;
      r10 = r9.enabled;
      r4.italic = r10;
      r9 = r9.label;
      r4.italicLabel = r9;
      r9 = r8.enabled;
      r4.underline = r9;
      r8 = r8.label;
      r4.underlineLabel = r8;
      r8 = r7.enabled;
      r4.strikethrough = r8;
      r7 = r7.label;
      r4.strikethroughLabel = r7;
      r7 = r6.enabled;
      r4.spoiler = r7;
      r6 = r6.label;
      r4.spoilerLabel = r6;
      r6 = r5.enabled;
      r4.link = r6;
      r5 = r5.label;
      r4.linkLabel = r5;
      return r4;
    }, env);
  }

  // F25158
  function make25158(env) {
    return H.capture(function fn25158() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_normalizeMarkdownShortcuts = value4.normalizeMarkdownShortcuts;
      const value5 = env[1];
      return get_normalizeMarkdownShortcuts(value5);
    }, env);
  }

  // F25159
  function make25159(env) {
    return H.capture(function fn25159() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_toNativeRegexConfig = value4.toNativeRegexConfig;
      const value5 = env[21];
      return get_toNativeRegexConfig(value5);
    }, env);
  }

  // F25160
  function make25160(env) {
    return H.capture(function fn25160(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r6 = r1.text;
      r5 = r1.url;
      r4 = r1.start;
      r3 = r1.end;
      r1 = env;
      r2 = r1[8];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {text: null, url: null, start: null, end: null};
        r1.text = r6;
        r1.url = r5;
        r1.start = r4;
        r1.end = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25161
  function make25161(env) {
    return H.capture(function fn25161(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[2];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = r1.nativeEvent;
        r1 = r1.value;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25162
  function make25162(env) {
    return H.capture(function fn25162(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[3];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = r1.nativeEvent;
        r1 = r1.value;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25163
  function make25163(env) {
    return H.capture(function fn25163(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r4 = r1.start;
      r3 = r1.end;
      r1 = env;
      r2 = r1[4];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {start: null, end: null};
        r1.start = r4;
        r1.end = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25164
  function make25164(env) {
    return H.capture(function fn25164(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r11 = r1.bold;
      r10 = r1.italic;
      r9 = r1.underline;
      r8 = r1.strikethrough;
      r7 = r1.spoiler;
      r5 = r1.link;
      r6 = r1.heading;
      r4 = r1.unorderedList;
      r3 = r1.orderedList;
      r1 = env;
      r2 = r1[5];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {bold: null, italic: null, underline: null, strikethrough: null, spoiler: null, link: null, heading: null, unorderedList: null, orderedList: null};
        r1.bold = r11;
        r1.italic = r10;
        r1.underline = r9;
        r1.strikethrough = r8;
        r1.spoiler = r7;
        r1.link = r5;
        r5 = {};
        r13 = r5;
        r12 = r6;
        r7 = H.spread(r13, r12);
        r7 = env.p;
        r8 = r7[0];
        r7 = r7[1];
        r7 = r7[10];
        r0 = void 0;
        r7 = Reflect.apply(r8, r0, [r7]);
        r7 = r7.toHeadingLevel;
        r6 = r6.level;
        r6 = Reflect.apply(r7, r0, [r6]);
        H.own(r5, "level", r6);
        r1.heading = r5;
        r1.unorderedList = r4;
        r1.orderedList = r3;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25165
  function make25165(env) {
    return H.capture(function fn25165(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r4 = r1.canUndo;
      r3 = r1.canRedo;
      r1 = env;
      r2 = r1[6];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {canUndo: null, canRedo: null};
        r1.canUndo = r4;
        r1.canRedo = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25166
  function make25166(env) {
    return H.capture(function fn25166(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r6 = r1.x;
      r5 = r1.y;
      r4 = r1.width;
      r3 = r1.height;
      r1 = env;
      r2 = r1[7];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {x: null, y: null, width: null, height: null};
        r1.x = r6;
        r1.y = r5;
        r1.width = r4;
        r1.height = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25167
  function make25167(env) {
    return H.capture(function fn25167(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[9];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = r1.nativeEvent;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25168
  function make25168(env) {
    return H.capture(function fn25168(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[10];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = r1.nativeEvent;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25169
  function make25169(env) {
    return H.capture(function fn25169(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[11];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = r1.nativeEvent;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25170
  function make25170(env) {
    return H.capture(function fn25170() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[5];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.TextInputState;
      r4 = r5.focusInput;
      r3 = r2[22];
      r3 = r3.current;
      r3 = Reflect.apply(r4, r5, [r3]);
      r2 = r2[12];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F25171
  function make25171(env) {
    return H.capture(function fn25171() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[5];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.TextInputState;
      r4 = r5.blurInput;
      r3 = r2[22];
      r3 = r3.current;
      r3 = Reflect.apply(r4, r5, [r3]);
      r2 = r2[13];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F25172
  function make25172(env) {
    return H.capture(function fn25172() {
      "use strict";
      const value = {cancelable: void 0, hitSlop: null, onPress: null, onPressIn: null, onPressOut: null};
      const value2 = env[17];
      value.hitSlop = value2;
      value.onPress = make33017(env);
      const value3 = env[15];
      value.onPressIn = value3;
      const value4 = env[16];
      value.onPressOut = value4;
      return value;
    }, env);
  }

  // F25173
  function make25173(env) {
    return H.capture(function fn25173(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r3 = r1.requestId;
      r5 = r1.markdown;
      r1 = env;
      r1 = r1[24];
      r4 = r1.current;
      r2 = r4.get;
      r4 = Reflect.apply(r2, r4, [r3]);
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r2 = r4.resolve;
      r2 = Reflect.apply(r2, r4, [r5]);
      r2 = r1.current;
      r1 = r2.delete;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25174
  function make25174(env) {
    return H.capture(function fn25174(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r3 = r1.requestId;
      r9 = r1.x;
      r8 = r1.y;
      r7 = r1.width;
      r6 = r1.height;
      r1 = env;
      r1 = r1[25];
      r4 = r1.current;
      r2 = r4.get;
      r5 = Reflect.apply(r2, r4, [r3]);
      if (!(r5)) {
        r0 = void 0;
        return r0;
      }
      r4 = r5.resolve;
      r2 = {x: null, y: null, width: null, height: null};
      r2.x = r9;
      r2.y = r8;
      r2.width = r7;
      r2.height = r6;
      r2 = Reflect.apply(r4, r5, [r2]);
      r2 = r1.current;
      r1 = r2.delete;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25175
  function make25175(env) {
    return H.capture(function fn25175(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      r1 = r1.nativeEvent;
      r7 = r1.itemText;
      r3 = r1.selectedText;
      r6 = r1.selectionStart;
      r4 = r1.selectionEnd;
      r5 = r1.styleState;
      r1 = env;
      r1 = r1[26];
      r2 = r1.current;
      r1 = r2.get;
      r2 = Reflect.apply(r1, r2, [r7]);
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {text: null, selection: null, styleState: null};
        r1.text = r3;
        r3 = {start: null, end: null};
        r3.start = r6;
        r3.end = r4;
        r1.selection = r3;
        r3 = {};
        r9 = r3;
        r8 = r5;
        r4 = H.spread(r9, r8);
        r4 = {};
        r8 = r5.heading;
        r9 = r4;
        r6 = H.spread(r9, r8);
        r6 = env.p;
        r7 = r6[0];
        r6 = r6[1];
        r6 = r6[10];
        r0 = void 0;
        r6 = Reflect.apply(r7, r0, [r6]);
        r6 = r6.toHeadingLevel;
        r5 = r5.heading;
        r5 = r5.level;
        r5 = Reflect.apply(r6, r0, [r5]);
        H.own(r4, "level", r5);
        H.own(r3, "heading", r4);
        r1.styleState = r3;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25176
  function make25176(env) {
    return H.capture(function fn25176() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[22];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r2 = H.scope(env);
        r1 = r1.current;
        r2[0] = r1;
        r2[1] = r1;
        r1 = {measure: null, measureInWindow: null, measureLayout: null, focus: null, blur: null, setValue: null, setSelection: null, toggleBold: null, toggleItalic: null, toggleUnderline: null, toggleStrikethrough: null, toggleSpoiler: null, toggleHeading: null, toggleUnorderedList: null, toggleOrderedList: null, indentList: null, outdentList: null, setLink: null, insertLink: null, insertText: null, insertMention: null, startMention: null, removeLink: null, copyToClipboard: null, undo: null, redo: null, getMarkdown: null, getCaretRect: null};
        r3 = make33018(r2);
        r1.measure = r3;
        r3 = make33019(r2);
        r1.measureInWindow = r3;
        r3 = make33020(r2);
        r1.measureLayout = r3;
        r3 = make33021(r2);
        r1.focus = r3;
        r3 = make33022(r2);
        r1.blur = r3;
        r3 = make33023(r2);
        r1.setValue = r3;
        r3 = make33024(r2);
        r1.setSelection = r3;
        r3 = make33025(r2);
        r1.toggleBold = r3;
        r3 = make33026(r2);
        r1.toggleItalic = r3;
        r3 = make33027(r2);
        r1.toggleUnderline = r3;
        r3 = make33028(r2);
        r1.toggleStrikethrough = r3;
        r3 = make33029(r2);
        r1.toggleSpoiler = r3;
        r3 = make33030(r2);
        r1.toggleHeading = r3;
        r3 = make33031(r2);
        r1.toggleUnorderedList = r3;
        r3 = make33032(r2);
        r1.toggleOrderedList = r3;
        r3 = make33033(r2);
        r1.indentList = r3;
        r3 = make33034(r2);
        r1.outdentList = r3;
        r3 = make33035(r2);
        r1.setLink = r3;
        r3 = make33036(r2);
        r1.insertLink = r3;
        r3 = make33037(r2);
        r1.insertText = r3;
        r3 = make33038(r2);
        r1.insertMention = r3;
        r3 = make33039(r2);
        r1.startMention = r3;
        r3 = make33040(r2);
        r1.removeLink = r3;
        r3 = make33041(r2);
        r1.copyToClipboard = r3;
        r3 = make33042(r2);
        r1.undo = r3;
        r3 = make33043(r2);
        r1.redo = r3;
        r3 = make33044(r2);
        r1.getMarkdown = r3;
        r2 = make33045(r2);
        r1.getCaretRect = r2;
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r4 = "EnrichedMarkdownTextInput: native ref is not attached. Ensure the component is mounted.";
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F33013
  function make33013(env) {
    return H.capture(function fn33013(arg1) {
      "use strict";
      const get_visible = arg1.visible;
      return get_visible !== false;
    }, env);
  }

  // F33014
  function make33014(env) {
    return H.capture(function fn33014(arg1) {
      "use strict";
      const value = {text: null, icon: null};
      const get_text = arg1.text;
      value.text = get_text;
      const get_icon = arg1.icon;
      value.icon = get_icon;
      return value;
    }, env);
  }

  // F33015
  function make33015(env) {
    return H.capture(function fn33015() {
      "use strict";
      const scope = H.scope(null);
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["Component unmounted"]);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const value3 = env[0];
      const get_forEach = value3.forEach;
      const value4 = make37061(scope);
      Reflect.apply(get_forEach, value3, [value4]);
      const get_clear = value3.clear;
      Reflect.apply(get_clear, value3, []);
      const value5 = env[1];
      const get_forEach2 = value5.forEach;
      const value6 = make37062(scope);
      Reflect.apply(get_forEach2, value5, [value6]);
      const get_clear2 = value5.clear;
      Reflect.apply(get_clear2, value5, []);
      return void 0;
    }, env);
  }

  // F33016
  function make33016(env) {
    return H.capture(function fn33016() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r3 = r1[5];
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r4 = r3.TextInputState;
      r3 = r4.currentlyFocusedInput;
      r4 = Reflect.apply(r3, r4, []);
      r3 = env;
      r3 = r3[0];
      if (!(!(r4 === r3))) {
        r4 = r1[5];
        r4 = Reflect.apply(r2, r0, [r4]);
        r5 = r4.TextInputState;
        r4 = r5.blurTextInput;
        r4 = Reflect.apply(r4, r5, [r3]);
      }
      r1 = r1[5];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.TextInputState;
      r1 = r2.unregisterInput;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r0;
    }, env);
  }

  // F33017 · onPress
  function make33017(env) {
    return H.capture(function onPress(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[14];
      r0 = null;
      if (!(r3 == r0)) {
        r2 = arg1;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = r1[0];
      r0 = false;
      if (!(r2 === r0)) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[5];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.TextInputState;
        r2 = r3.focusTextInput;
        r1 = r1[22];
        r1 = r1.current;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33018 · measure
  function make33018(env) {
    return H.capture(function measure(arg1) {
      "use strict";
      const value = env[0];
      const get_measure = value.measure;
      return Reflect.apply(get_measure, value, [arg1]);
    }, env);
  }

  // F33019 · measureInWindow
  function make33019(env) {
    return H.capture(function measureInWindow(arg1) {
      "use strict";
      const value = env[0];
      const get_measureInWindow = value.measureInWindow;
      return Reflect.apply(get_measureInWindow, value, [arg1]);
    }, env);
  }

  // F33020 · measureLayout
  function make33020(env) {
    return H.capture(function measureLayout(arg1, arg2, arg3) {
      "use strict";
      const value = env[0];
      const get_measureLayout = value.measureLayout;
      return Reflect.apply(get_measureLayout, value, [arg1, arg2, arg3]);
    }, env);
  }

  // F33021 · focus
  function make33021(env) {
    return H.capture(function focus() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_focus = get_Commands.focus;
      const value3 = env[1];
      return Reflect.apply(get_focus, get_Commands, [value3]);
    }, env);
  }

  // F33022 · blur
  function make33022(env) {
    return H.capture(function blur() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_blur = get_Commands.blur;
      const value3 = env[1];
      return Reflect.apply(get_blur, get_Commands, [value3]);
    }, env);
  }

  // F33023 · setValue
  function make33023(env) {
    return H.capture(function setValue(arg1) {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_setValue = get_Commands.setValue;
      const value3 = env[1];
      return Reflect.apply(get_setValue, get_Commands, [value3, arg1]);
    }, env);
  }

  // F33024 · setSelection
  function make33024(env) {
    return H.capture(function setSelection(arg1, arg2) {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_setSelection = get_Commands.setSelection;
      const value3 = env[1];
      return Reflect.apply(get_setSelection, get_Commands, [value3, arg1, arg2]);
    }, env);
  }

  // F33025 · toggleBold
  function make33025(env) {
    return H.capture(function toggleBold() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_toggleBold = get_Commands.toggleBold;
      const value3 = env[1];
      return Reflect.apply(get_toggleBold, get_Commands, [value3]);
    }, env);
  }

  // F33026 · toggleItalic
  function make33026(env) {
    return H.capture(function toggleItalic() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_toggleItalic = get_Commands.toggleItalic;
      const value3 = env[1];
      return Reflect.apply(get_toggleItalic, get_Commands, [value3]);
    }, env);
  }

  // F33027 · toggleUnderline
  function make33027(env) {
    return H.capture(function toggleUnderline() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_toggleUnderline = get_Commands.toggleUnderline;
      const value3 = env[1];
      return Reflect.apply(get_toggleUnderline, get_Commands, [value3]);
    }, env);
  }

  // F33028 · toggleStrikethrough
  function make33028(env) {
    return H.capture(function toggleStrikethrough() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_toggleStrikethrough = get_Commands.toggleStrikethrough;
      const value3 = env[1];
      return Reflect.apply(get_toggleStrikethrough, get_Commands, [value3]);
    }, env);
  }

  // F33029 · toggleSpoiler
  function make33029(env) {
    return H.capture(function toggleSpoiler() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_toggleSpoiler = get_Commands.toggleSpoiler;
      const value3 = env[1];
      return Reflect.apply(get_toggleSpoiler, get_Commands, [value3]);
    }, env);
  }

  // F33030 · toggleHeading
  function make33030(env) {
    return H.capture(function toggleHeading(arg1) {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_toggleHeading = get_Commands.toggleHeading;
      const value3 = env[1];
      return Reflect.apply(get_toggleHeading, get_Commands, [value3, arg1]);
    }, env);
  }

  // F33031 · toggleUnorderedList
  function make33031(env) {
    return H.capture(function toggleUnorderedList() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_toggleUnorderedList = get_Commands.toggleUnorderedList;
      const value3 = env[1];
      return Reflect.apply(get_toggleUnorderedList, get_Commands, [value3]);
    }, env);
  }

  // F33032 · toggleOrderedList
  function make33032(env) {
    return H.capture(function toggleOrderedList() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_toggleOrderedList = get_Commands.toggleOrderedList;
      const value3 = env[1];
      return Reflect.apply(get_toggleOrderedList, get_Commands, [value3]);
    }, env);
  }

  // F33033 · indentList
  function make33033(env) {
    return H.capture(function indentList() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_indentList = get_Commands.indentList;
      const value3 = env[1];
      return Reflect.apply(get_indentList, get_Commands, [value3]);
    }, env);
  }

  // F33034 · outdentList
  function make33034(env) {
    return H.capture(function outdentList() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_outdentList = get_Commands.outdentList;
      const value3 = env[1];
      return Reflect.apply(get_outdentList, get_Commands, [value3]);
    }, env);
  }

  // F33035 · setLink
  function make33035(env) {
    return H.capture(function setLink(arg1) {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_setLink = get_Commands.setLink;
      const value3 = env[1];
      return Reflect.apply(get_setLink, get_Commands, [value3, arg1]);
    }, env);
  }

  // F33036 · insertLink
  function make33036(env) {
    return H.capture(function insertLink(arg1, arg2) {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_insertLink = get_Commands.insertLink;
      const value3 = env[1];
      return Reflect.apply(get_insertLink, get_Commands, [value3, arg1, arg2]);
    }, env);
  }

  // F33037 · insertText
  function make33037(env) {
    return H.capture(function insertText(arg1) {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_insertText = get_Commands.insertText;
      const value3 = env[1];
      return Reflect.apply(get_insertText, get_Commands, [value3, arg1]);
    }, env);
  }

  // F33038 · insertMention
  function make33038(env) {
    return H.capture(function insertMention(arg1, arg2) {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_insertMention = get_Commands.insertMention;
      const value3 = env[1];
      return Reflect.apply(get_insertMention, get_Commands, [value3, arg1, arg2]);
    }, env);
  }

  // F33039 · startMention
  function make33039(env) {
    return H.capture(function startMention(arg1) {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_startMention = get_Commands.startMention;
      const value3 = env[1];
      return Reflect.apply(get_startMention, get_Commands, [value3, arg1]);
    }, env);
  }

  // F33040 · removeLink
  function make33040(env) {
    return H.capture(function removeLink() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_removeLink = get_Commands.removeLink;
      const value3 = env[1];
      return Reflect.apply(get_removeLink, get_Commands, [value3]);
    }, env);
  }

  // F33041 · copyToClipboard
  function make33041(env) {
    return H.capture(function copyToClipboard() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_copyToClipboard = get_Commands.copyToClipboard;
      const value3 = env[1];
      return Reflect.apply(get_copyToClipboard, get_Commands, [value3]);
    }, env);
  }

  // F33042 · undo
  function make33042(env) {
    return H.capture(function undo() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_undo = get_Commands.undo;
      const value3 = env[1];
      return Reflect.apply(get_undo, get_Commands, [value3]);
    }, env);
  }

  // F33043 · redo
  function make33043(env) {
    return H.capture(function redo() {
      "use strict";
      const value = env.p.p;
      const value2 = value[3];
      const get_Commands = value2.Commands;
      const get_redo = get_Commands.redo;
      const value3 = env[1];
      return Reflect.apply(get_redo, get_Commands, [value3]);
    }, env);
  }

  // F33044 · getMarkdown
  function make33044(env) {
    return H.capture(function getMarkdown() {
      "use strict";
      const global_Promise = H.globalValue("Promise");
      const value = make37063(env);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F33045 · getCaretRect
  function make33045(env) {
    return H.capture(function getCaretRect() {
      "use strict";
      const global_Promise = H.globalValue("Promise");
      const value = make37064(env);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F37061
  function make37061(env) {
    return H.capture(function fn37061(arg1) {
      "use strict";
      const get_reject = arg1.reject;
      const value = env[0];
      return get_reject(value);
    }, env);
  }

  // F37062
  function make37062(env) {
    return H.capture(function fn37062(arg1) {
      "use strict";
      const get_reject = arg1.reject;
      const value = env[0];
      return get_reject(value);
    }, env);
  }

  // F37063
  function make37063(env) {
    return H.capture(function fn37063(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const value = get_p[23];
      const get_current = value.current;
      const value2 = H.numeric(get_current);
      const value3 = H.inc(value2);
      value.current = value3;
      const value4 = get_p[24];
      const get_current2 = value4.current;
      const get_set = get_current2.set;
      const value5 = {resolve: null, reject: null};
      value5.resolve = arg1;
      value5.reject = arg2;
      Reflect.apply(get_set, get_current2, [value2, value5]);
      const value6 = env.p.p;
      const value7 = value6[3];
      const get_Commands = value7.Commands;
      const get_requestMarkdown = get_Commands.requestMarkdown;
      const value8 = env[1];
      Reflect.apply(get_requestMarkdown, get_Commands, [value8, value2]);
      return void 0;
    }, env);
  }

  // F37064
  function make37064(env) {
    return H.capture(function fn37064(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const value = get_p[23];
      const get_current = value.current;
      const value2 = H.numeric(get_current);
      const value3 = H.inc(value2);
      value.current = value3;
      const value4 = get_p[25];
      const get_current2 = value4.current;
      const get_set = get_current2.set;
      const value5 = {resolve: null, reject: null};
      value5.resolve = arg1;
      value5.reject = arg2;
      Reflect.apply(get_set, get_current2, [value2, value5]);
      const value6 = env.p.p;
      const value7 = value6[3];
      const get_Commands = value7.Commands;
      const get_requestCaretRect = get_Commands.requestCaretRect;
      const value8 = env[1];
      Reflect.apply(get_requestCaretRect, get_Commands, [value8, value2]);
      return void 0;
    }, env);
  }

  return make2039(void 0);
};
