// Metro 2832 · DraftInput
module.exports = function(H) {
  // F2833
  function make2833(env) {
    return H.capture(function module2832(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18457(scope);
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
      scope[10] = 24;
      scope[11] = 2;
      scope[12] = 6;
      scope[13] = 4;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value22 = {fileMentionRow: null, commandChipRow: null, inputRow: null, longTextCard: null, longTextLabel: null, longTextPreview: null, commandChip: null, commandChipText: null, input: null};
      const value23 = {flexDirection: "row", flexWrap: "wrap", alignItems: "center", paddingHorizontal: 16};
      value22.fileMentionRow = value23;
      const value24 = {flexDirection: "row", alignItems: "center", paddingHorizontal: 16};
      value22.commandChipRow = value24;
      const value25 = {flexDirection: "row", alignItems: "flex-start", paddingHorizontal: 16};
      value22.inputRow = value25;
      const value26 = {marginHorizontal: 16, marginBottom: 8, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderCurve: "continuous", borderWidth: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value26.borderWidth = get_hairlineWidth;
      value22.longTextCard = value26;
      const value27 = {fontSize: 14, lineHeight: 20, fontWeight: "600"};
      value22.longTextLabel = value27;
      const value28 = {fontSize: 12, lineHeight: 18};
      value22.longTextPreview = value28;
      const value29 = {flexShrink: 0, maxWidth: "60%", marginTop: 5, marginRight: 6, paddingHorizontal: 8, paddingVertical: 1, borderRadius: 6};
      value22.commandChip = value29;
      const value30 = {fontSize: 14, lineHeight: 20, fontWeight: "600"};
      value22.commandChipText = value30;
      const value31 = {flex: 1, fontSize: 16, lineHeight: 24, paddingHorizontal: 0, paddingTop: 4, textAlignVertical: "top"};
      value22.input = value31;
      const value32 = Reflect.apply(get_create, get_StyleSheet, [value22]);
      scope[14] = value32;
      return void 0;
    }, env);
  }

  // F18457 · DraftInput
  function make18457(env) {
    return H.capture(function DraftInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, step;
      r23 = H.scope(env);
      r10 = arg1;
      r9 = r10.input;
      r23[0] = r9;
      r11 = r10.onChangeInput;
      r23[1] = r11;
      r12 = r10.commandChip;
      r42 = r10.fileMentions;
      r23[2] = r42;
      r41 = r10.fileMentionKey;
      r40 = r10.onRemoveFileMention;
      r23[3] = r40;
      r39 = r10.onRetryFileMentions;
      r38 = r10.onCancelFileMentions;
      r28 = r10.placeholder;
      r31 = r10.longText;
      r23[4] = r31;
      r22 = r10.nativeRevision;
      r3 = void 0;
      if (!(!(r22 === r3))) {
        r22 = 0;
      }
      r11 = r10.focusRevision;
      if (!(!(r11 === r3))) {
        r11 = 0;
      }
      r23[5] = r11;
      r21 = r10.draftKey;
      if (!(!(r21 === r3))) {
        r21 = "";
      }
      r17 = env;
      r23[6] = r21;
      r25 = r10.onSubmit;
      r13 = r10.onHardwareEnter;
      r23[7] = r13;
      r13 = r10.onCommandsOpenChange;
      r23[8] = r13;
      r13 = r10.onDismissBusyMenu;
      r23[9] = r13;
      r10 = r10.onInputFocus;
      r23[10] = r10;
      r23[11] = r3;
      r23[12] = r3;
      r23[13] = r3;
      r23[14] = r3;
      r23[15] = r3;
      r23[16] = r3;
      r23[17] = r3;
      r23[18] = r3;
      r23[19] = r3;
      r23[20] = r3;
      r23[21] = r3;
      r23[22] = r3;
      r23[23] = r3;
      r23[24] = r3;
      r23[25] = r3;
      r23[26] = r3;
      r23[27] = r3;
      r23[28] = r3;
      r23[29] = r3;
      r23[30] = r3;
      r44 = r17[0];
      r43 = r17[1];
      r10 = r43[10];
      r10 = Reflect.apply(r44, r3, [r10]);
      r10 = r10.useVoiceDictation;
      r10 = Reflect.apply(r10, r3, []);
      r16 = r10.dictating;
      r23[11] = r16;
      r20 = r10.base;
      r10 = r43[11];
      r10 = Reflect.apply(r44, r3, [r10]);
      r10 = r10.useT;
      r30 = Reflect.apply(r10, r3, []);
      r10 = r43[12];
      r10 = Reflect.apply(r44, r3, [r10]);
      r10 = r10.useTheme;
      r10 = Reflect.apply(r10, r3, []);
      r19 = r10.colors;
      r10 = r43[13];
      r10 = Reflect.apply(r44, r3, [r10]);
      r10 = r10.useEnterToSend;
      r26 = Reflect.apply(r10, r3, []);
      r23[12] = r26;
      r10 = r17[3];
      r13 = r10.useRef;
      r6 = null;
      r34 = Reflect.apply(r13, r3, [r6]);
      r23[13] = r34;
      r13 = r10.useRef;
      r7 = false;
      r13 = Reflect.apply(r13, r3, [r7]);
      r23[14] = r13;
      r13 = r10.useRef;
      r13 = Reflect.apply(r13, r3, [r7]);
      r23[15] = r13;
      r13 = r10.useRef;
      r2 = 0;
      r13 = Reflect.apply(r13, r3, [r2]);
      r23[16] = r13;
      r13 = r10.useRef;
      r13 = Reflect.apply(r13, r3, [r6]);
      r23[17] = r13;
      r13 = r10.useRef;
      r13 = Reflect.apply(r13, r3, [r9]);
      r23[18] = r13;
      r29 = null;
      if (!(r31)) {
        r29 = r12;
      }
      r23[19] = r29;
      if (!(r31)) {
        r27 = r9;
        if (r29) {
          r27 = r29.body;
        }
      } else {
        r12 = r43[14];
        r12 = Reflect.apply(r44, r3, [r12]);
        r13 = r12.longTextOutside;
        r12 = r31.span;
        r27 = Reflect.apply(r13, r3, [r9, r12]);
      }
      r23[20] = r27;
      r12 = r43[15];
      r12 = Reflect.apply(r44, r3, [r12]);
      r15 = r12.useActionTraceComposer;
      r18 = r27.length;
      r14 = globalThis;
      r12 = H.globalValue("HermesInternal");
      r13 = r12.concat;
      r12 = "chars=";
      r13 = Reflect.apply(r13, r12, [r18]);
      r12 = "input";
      r12 = Reflect.apply(r15, r3, [r12, r13]);
      r23[21] = r12;
      r13 = "";
      r46 = r13;
      if (r31) {
        r18 = r9.slice;
        r12 = r31.span;
        r15 = r12.start;
        r12 = r31.span;
        r12 = r12.end;
        r46 = Reflect.apply(r18, r9, [r15, r12]);
      }
      r23[22] = r46;
      r18 = r10.useMemo;
      r15 = [];
      r15[0] = r46;
      r12 = make29247(r23);
      r47 = Reflect.apply(r18, r3, [r12, r15]);
      r15 = r10.useRef;
      r12 = r9;
      if (r31) {
        r12 = r27;
      }
      r12 = Reflect.apply(r15, r3, [r12]);
      r23[23] = r12;
      r15 = r10.useRef;
      r12 = r9;
      if (r31) {
        r12 = r27;
      }
      r15 = Reflect.apply(r15, r3, [r12]);
      r23[24] = r15;
      r12 = r9;
      if (r31) {
        r12 = r27;
      }
      r15.current = r12;
      r18 = "full";
      if (r31) {
        r18 = "collapsed";
      }
      r12 = H.globalValue("HermesInternal");
      r15 = r12.concat;
      r12 = ":";
      r22 = Reflect.apply(r15, r13, [r22, r12, r18]);
      r23[25] = r22;
      r12 = r10.useRef;
      r12 = Reflect.apply(r12, r3, [r22]);
      r23[26] = r12;
      r12.current = r22;
      r12 = r10.useState;
      r15 = Reflect.apply(r12, r3, []);
      r18 = r15;
      r12 = H.begin(r18);
      r15 = r18;
      step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
      r24 = r12;
      r4 = r24 === r3;
      r24 = void 0;
      if (!(r4)) {
        r24 = r15;
      }
      r15 = void 0;
      if (!(r4)) {
        step = H.next(r12); if (step) { r18 = step.value; } else { r12 = r18 = void 0; };
        r32 = r12;
        r5 = r32 === r3;
        r15 = void 0;
        r4 = r5;
        if (!(r5)) {
          r15 = r18;
          r4 = r5;
        }
      }
      r23[27] = r15;
      if (!(r4)) {
        H.close(r12, false);
      }
      r32 = r10.useSyncExternalStore;
      r18 = make29250(r23);
      r15 = make29249(r23);
      r12 = make29248(r23);
      r12 = Reflect.apply(r32, r3, [r12, r15, r18]);
      r23[28] = r12;
      r18 = r10.useEffect;
      r15 = [];
      r15[0] = r29;
      r15[1] = r21;
      r15[2] = r12;
      r12 = r9.length;
      r15[3] = r12;
      r15[4] = r31;
      r12 = r27.length;
      r15[5] = r12;
      r12 = make29251(r23);
      r12 = Reflect.apply(r18, r3, [r12, r15]);
      r12 = r43[17];
      r12 = Reflect.apply(r44, r3, [r12]);
      r12 = r12.useTextScale;
      r15 = Reflect.apply(r12, r3, []);
      r12 = r43[18];
      r12 = Reflect.apply(r44, r3, [r12]);
      r12 = r12.scaleFontMetric;
      r4 = r17[10];
      r12 = Reflect.apply(r12, r3, [r4, r15]);
      if (!(!(r12 == r6))) {
        r12 = r4;
      }
      r4 = r17[11];
      r1 = r12 * r4;
      r4 = r17[13];
      r5 = r17[12];
      r0 = r12 * r5;
      r12 = r10.useState;
      r15 = Reflect.apply(r12, r3, [r6]);
      r18 = r15;
      r12 = H.begin(r18);
      r15 = r18;
      step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
      r21 = r12;
      r5 = r21 === r3;
      r32 = void 0;
      if (!(r5)) {
        r32 = r15;
      }
      r15 = void 0;
      if (!(r5)) {
        step = H.next(r12); if (step) { r18 = step.value; } else { r12 = r18 = void 0; };
        r21 = r12;
        r8 = r21 === r3;
        r15 = void 0;
        r5 = r8;
        if (!(r8)) {
          r15 = r18;
          r5 = r8;
        }
      }
      r23[29] = r15;
      if (!(r5)) {
        H.close(r12, false);
      }
      r1 = r1 + r4;
      r0 = r0 + r4;
      r33 = {minHeight: null, maxHeight: null, height: null};
      r33.minHeight = r1;
      r33.maxHeight = r0;
      r12 = r1;
      if (!(r27 === r13)) {
        r4 = r32 == r6;
        r13 = void 0;
        if (!(r4)) {
          r18 = H.globalValue("Math");
          r15 = r18.min;
          r21 = H.globalValue("Math");
          r14 = r21.max;
          r14 = Reflect.apply(r14, r21, [r1, r32]);
          r13 = Reflect.apply(r15, r18, [r0, r14]);
        }
        r12 = r13;
      }
      r33.height = r12;
      r14 = r10.useEffect;
      r13 = [];
      r13[0] = r27;
      r12 = make29252(r23);
      r12 = Reflect.apply(r14, r3, [r12, r13]);
      r14 = r10.useEffect;
      r13 = [];
      r13[0] = r9;
      r12 = make29253(r23);
      r12 = Reflect.apply(r14, r3, [r12, r13]);
      r14 = r10.useEffect;
      r13 = [];
      r13[0] = r22;
      r12 = make29254(r23);
      r12 = Reflect.apply(r14, r3, [r12, r13]);
      r12 = r10.useRef;
      r12 = Reflect.apply(r12, r3, [r7]);
      r23[30] = r12;
      r14 = r10.useEffect;
      r13 = [];
      r13[0] = r16;
      r12 = make29255(r23);
      r12 = Reflect.apply(r14, r3, [r12, r13]);
      r13 = r10.useEffect;
      r12 = [];
      r12[0] = r11;
      r11 = make29256(r23);
      r11 = Reflect.apply(r13, r3, [r11, r12]);
      r12 = r10.useEffect;
      r11 = [];
      r10 = make29257(r23);
      r10 = Reflect.apply(r12, r3, [r10, r11]);
      r18 = r17[9];
      r11 = r18.jsxs;
      r13 = r17[4];
      r10 = r13.View;
      r14 = null;
      if (r31) {
        r21 = r18.jsxs;
        r12 = r17[2];
        r15 = r12.default;
        r12 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
        r45 = r17[14];
        r35 = r45.longTextCard;
        r32 = [];
        r32[0] = r35;
        r35 = {backgroundColor: null, borderColor: null};
        r36 = r19.innerBlockBg;
        r35.backgroundColor = r36;
        r36 = r19.border;
        r35.borderColor = r36;
        r32[1] = r35;
        r12.style = r32;
        r32 = make29258(r23);
        r12.onPress = r32;
        r35 = {count: null};
        r35.count = r47;
        r32 = "chat.composer.longTextOpen";
        r32 = Reflect.apply(r30, r3, [r32, r35]);
        r12.accessibilityLabel = r32;
        r37 = r18.jsx;
        r35 = r17[7];
        r36 = r35.default;
        r32 = {style: null, children: null};
        r49 = r45.longTextLabel;
        r48 = [];
        r48[0] = r49;
        r49 = {color: null};
        r50 = r19.text;
        r49.color = r50;
        r48[1] = r49;
        r32.style = r48;
        r48 = {count: null};
        r48.count = r47;
        r47 = "chat.composer.longTextBlock";
        r47 = Reflect.apply(r30, r3, [r47, r48]);
        r32.children = r47;
        r36 = Reflect.apply(r37, r3, [r36, r32]);
        r32 = [];
        r32[0] = r36;
        r37 = r18.jsx;
        r36 = r35.default;
        r35 = {style: null, numberOfLines: 2, ellipsizeMode: "tail", children: null};
        r47 = r45.longTextPreview;
        r45 = [];
        r45[0] = r47;
        r47 = {color: null};
        r48 = r19.placeholder;
        r47.color = r48;
        r45[1] = r47;
        r35.style = r45;
        r45 = r46.slice;
        r0 = 160;
        r45 = Reflect.apply(r45, r46, [r2, r0]);
        r35.children = r45;
        r35 = Reflect.apply(r37, r3, [r36, r35]);
        r32[1] = r35;
        r12.children = r32;
        r14 = Reflect.apply(r21, r3, [r15, r12]);
      }
      r12 = [];
      r12[0] = r14;
      r14 = null;
      if (!(r31)) {
        r7 = r42 == r6;
        r15 = void 0;
        if (!(r7)) {
          r15 = r42.length;
        }
        r14 = null;
        if (r15) {
          r32 = r18.jsx;
          r21 = r13.View;
          r15 = {style: null, children: null};
          r35 = r17[14];
          r35 = r35.fileMentionRow;
          r15.style = r35;
          r37 = r18.jsx;
          r35 = r17[5];
          r36 = r35.default;
          r35 = {files: null, storeKey: null, onRemove: null, onRetry: null, onCancel: null};
          r35.files = r42;
          r35.storeKey = r41;
          r35.onRemove = r40;
          r35.onRetry = r39;
          r35.onCancel = r38;
          r35 = Reflect.apply(r37, r3, [r36, r35]);
          r15.children = r35;
          r14 = Reflect.apply(r32, r3, [r21, r15]);
        }
      }
      r12[1] = r14;
      r14 = null;
      if (r29) {
        r32 = r18.jsx;
        r21 = r13.View;
        r15 = {style: null, children: null};
        r41 = r17[14];
        r35 = r41.commandChipRow;
        r15.style = r35;
        r37 = r18.jsx;
        r35 = r17[2];
        r36 = r35.default;
        r35 = {style: null, onPress: null, accessibilityLabel: null, children: null};
        r39 = r41.commandChip;
        r38 = [];
        r38[0] = r39;
        r39 = {backgroundColor: null};
        r40 = r19.accent;
        r39.backgroundColor = r40;
        r38[1] = r39;
        r35.style = r38;
        r38 = make29259(r23);
        r35.onPress = r38;
        r39 = {name: null};
        r38 = r29.token;
        r39.name = r38;
        r38 = "chat.composer.removeCommand";
        r38 = Reflect.apply(r30, r3, [r38, r39]);
        r35.accessibilityLabel = r38;
        r40 = r18.jsx;
        r38 = r17[7];
        r39 = r38.default;
        r38 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
        r42 = r41.commandChipText;
        r41 = [];
        r41[0] = r42;
        r42 = {color: null};
        r43 = r43[20];
        r43 = Reflect.apply(r44, r3, [r43]);
        r43 = r43.colors;
        r43 = r43.white;
        r42.color = r43;
        r41[1] = r42;
        r38.style = r41;
        r41 = r29.token;
        r38.children = r41;
        r38 = Reflect.apply(r40, r3, [r39, r38]);
        r35.children = r38;
        r35 = Reflect.apply(r37, r3, [r36, r35]);
        r15.children = r35;
        r14 = Reflect.apply(r32, r3, [r21, r15]);
      }
      r12[2] = r14;
      r15 = r18.jsx;
      r14 = r13.View;
      r13 = {style: null, children: null};
      r32 = r17[14];
      r21 = r32.inputRow;
      r13.style = r21;
      r18 = r18.jsx;
      if (!(r16)) {
        r16 = r17[6];
        r21 = r16.default;
        r16 = {ref: null, style: null, placeholder: null, placeholderTextColor: null, value: null, onTouchStart: null, onBlur: null, onLayout: null, onContentSizeChange: null, selection: null, onChangeText: null, multiline: true, submitBehavior: null, onSubmitEditing: null, selectTextOnFocus: false, contextMenuHidden: false, caretHidden: false, disableFullscreenUI: true, selectionColor: null, scrollEnabled: true, onKeyPress: null, onSelectionChange: null, onFocus: null};
        r16.ref = r34;
        r34 = r32.input;
        r32 = [];
        r32[0] = r34;
        r32[1] = r33;
        r33 = {color: null};
        r34 = r19.text;
        r33.color = r34;
        r32[2] = r33;
        r16.style = r32;
        if (!(r31)) {
          if (r29) {
            r29 = "chat.composer.inputContent";
            r28 = Reflect.apply(r30, r3, [r29]);
          }
        } else {
          r29 = "chat.composer.longTextAdd";
          r28 = Reflect.apply(r30, r3, [r29]);
        }
        r16.placeholder = r28;
        r28 = r19.placeholder;
        r16.placeholderTextColor = r28;
        r16.value = r27;
        r27 = make29260(r23);
        r16.onTouchStart = r27;
        r27 = make29261(r17);
        r16.onBlur = r27;
        r27 = make29262(r23);
        r16.onLayout = r27;
        r27 = make29263(r23);
        r16.onContentSizeChange = r27;
        r16.selection = r24;
        r24 = make29264(r23);
        r16.onChangeText = r24;
        r24 = void 0;
        if (r26) {
          r24 = "submit";
        }
        r16.submitBehavior = r24;
        r24 = void 0;
        if (r26) {
          r24 = r25;
        }
        r16.onSubmitEditing = r24;
        r24 = r19.accent;
        r16.selectionColor = r24;
        r24 = make29265(r23);
        r16.onKeyPress = r24;
        r24 = make29266(r23);
        r16.onSelectionChange = r24;
        r23 = make29267(r23);
        r16.onFocus = r23;
        r16 = Reflect.apply(r18, r3, [r21, r16, r22]);
      } else {
        r17 = r17[8];
        r17 = r17.default;
        if (!(r20)) {
          r20 = r9;
        }
        r9 = {base: null, active: true, placeholderColor: null, textColor: null};
        r9.base = r20;
        r20 = r19.placeholder;
        r9.placeholderColor = r20;
        r19 = r19.text;
        r9.textColor = r19;
        r16 = Reflect.apply(r18, r3, [r17, r9]);
      }
      r9 = {children: null};
      r13.children = r16;
      r13 = Reflect.apply(r15, r3, [r14, r13]);
      r12[3] = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r3, [r10, r9]);
      return r9;
    }, env);
  }

  // F29247
  function make29247(env) {
    return H.capture(function fn29247() {
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = env[22];
      const value2 = Reflect.apply(get_from, global_Array, [value]);
      return value2.length;
    }, env);
  }

  // F29248
  function make29248(env) {
    return H.capture(function fn29248(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_subscribeComposerFocus = value4.subscribeComposerFocus;
      const value5 = env[6];
      return get_subscribeComposerFocus(value5, arg1);
    }, env);
  }

  // F29249
  function make29249(env) {
    return H.capture(function fn29249() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_composerFocusSnapshot = value4.composerFocusSnapshot;
      const value5 = env[6];
      return get_composerFocusSnapshot(value5);
    }, env);
  }

  // F29250
  function make29250(env) {
    return H.capture(function fn29250() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_composerFocusSnapshot = value4.composerFocusSnapshot;
      const value5 = env[6];
      return get_composerFocusSnapshot(value5);
    }, env);
  }

  // F29251
  function make29251(env) {
    return H.capture(function fn29251() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = r4[28];
            if (r3) { block = 14; continue; }
            r1 = void 0;
            return r1;
          case 14:
            r5 = r3.selection;
            r11 = r5.start;
            r7 = globalThis;
            r8 = H.globalValue("Math");
            r6 = r8.max;
            r10 = H.globalValue("Math");
            r9 = r10.min;
            r14 = r4[0];
            r5 = r14.length;
            r5 = Reflect.apply(r9, r10, [r5, r11]);
            r0 = 0;
            r8 = Reflect.apply(r6, r8, [r0, r5]);
            r6 = r4[4];
            if (r6) { block = 131; continue; }
            r5 = r4[19];
            r11 = r8;
            if (!r5) { block = 175; continue; }
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r12 = r14.length;
            r5 = r5.body;
            r5 = r5.length;
            r5 = r12 - r5;
            r5 = r8 - r5;
            r11 = Reflect.apply(r9, r10, [r0, r5]);
            block = 175; continue;
          case 131:
            r5 = r6.span;
            r10 = r5.start;
            r5 = r5.end;
            if (!(r8 > r10)) { block = 160; continue; }
            r1 = r8 < r5;
            r9 = null;
            if (r1) { block = 201; continue; }
          case 160:
            r11 = r8;
            if (!(r11 >= r5)) { block = 175; continue; }
            r5 = r5 - r10;
            r11 = r8 - r5;
          case 175:
            r10 = H.globalValue("Math");
            r8 = r10.min;
            r5 = r4[20];
            r5 = r5.length;
            r9 = Reflect.apply(r8, r10, [r5, r11]);
          case 201:
            r5 = H.scope(env);
            r5[0] = r9;
            r8 = r3.selection;
            r15 = r8.end;
            r11 = H.globalValue("Math");
            r10 = r11.max;
            r13 = H.globalValue("Math");
            r12 = r13.min;
            r8 = r14.length;
            r8 = Reflect.apply(r12, r13, [r8, r15]);
            r11 = Reflect.apply(r10, r11, [r0, r8]);
            if (r6) { block = 313; continue; }
            r8 = r4[19];
            r13 = r11;
            if (!r8) { block = 357; continue; }
            r12 = H.globalValue("Math");
            r10 = r12.max;
            r14 = r14.length;
            r8 = r8.body;
            r8 = r8.length;
            r8 = r14 - r8;
            r8 = r11 - r8;
            r13 = Reflect.apply(r10, r12, [r0, r8]);
            block = 357; continue;
          case 313:
            r8 = r6.span;
            r12 = r8.start;
            r10 = r8.end;
            if (!(r11 > r12)) { block = 342; continue; }
            r1 = r11 < r10;
            r8 = null;
            if (r1) { block = 383; continue; }
          case 342:
            r13 = r11;
            if (!(r13 >= r10)) { block = 357; continue; }
            r10 = r10 - r12;
            r13 = r11 - r10;
          case 357:
            r12 = H.globalValue("Math");
            r11 = r12.min;
            r10 = r4[20];
            r10 = r10.length;
            r8 = Reflect.apply(r11, r12, [r10, r13]);
          case 383:
            r5[1] = r8;
            r1 = null;
            if (r9 === r1) { block = 426; continue; }
            if (r8 === r1) { block = 426; continue; }
            r8 = H.globalValue("requestAnimationFrame");
            r2 = void 0;
            r7 = make35196(r5);
            r7 = Reflect.apply(r8, r2, [r7]);
            r5[2] = r7;
            r5 = make35197(r5);
            return r5;
          case 426:
            if (r6 == r1) { block = 440; continue; }
            r5 = r6.onOpen;
            r5 = Reflect.apply(r5, r6, []);
          case 440:
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[16];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.acknowledgeComposerFocus;
            r4 = r4[6];
            r3 = r3.revision;
            r3 = Reflect.apply(r5, r1, [r4, r3]);
            return r1;
        }
      }
    }, env);
  }

  // F29252
  function make29252(env) {
    return H.capture(function fn29252() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[20];
      r3 = "";
      if (!(!(r4 === r3))) {
        r2 = r2[29];
        r1 = null;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29253
  function make29253(env) {
    return H.capture(function fn29253() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = r1[18];
      r2 = r3.current;
      r4 = r1[0];
      r3.current = r4;
      if (r2) {
        r3 = "";
        if (!(!(r4 === r3))) {
          r3 = env.p;
          r4 = r3[0];
          r3 = r3[1];
          r3 = r3[19];
          r0 = void 0;
          r3 = Reflect.apply(r4, r0, [r3]);
          r4 = r3.traceMark;
          r3 = r2.length;
          r2 = "composer:input-cleared-js";
          r2 = Reflect.apply(r4, r0, [r2, r3]);
          r3 = r1[17];
          r2 = {text: null, at: null};
          r4 = r1[23];
          r4 = r4.current;
          r2.text = r4;
          r4 = globalThis;
          r5 = H.globalValue("Date");
          r4 = r5.now;
          r4 = Reflect.apply(r4, r5, []);
          r2.at = r4;
          r3.current = r2;
        }
      }
      r2 = r1[23];
      r1 = r1[24];
      r1 = r1.current;
      r2.current = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29254
  function make29254(env) {
    return H.capture(function fn29254() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[14];
      r2 = r2.current;
      if (r2) {
        r2 = r1[15];
        r2 = r2.current;
        if (!(r2)) {
          r1 = r1[13];
          r2 = r1.current;
          r0 = null;
          if (!(r2 == r0)) {
            r1 = r2.focus;
            r1 = Reflect.apply(r1, r2, []);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29255
  function make29255(env) {
    return H.capture(function fn29255() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[11];
      r1 = r3[30];
      if (!(r2)) {
        r2 = r1.current;
        if (!(r2)) {
          r0 = void 0;
          return r0;
        }
        r2 = H.scope(env);
        r0 = false;
        r1.current = r0;
        r4 = globalThis;
        r4 = H.globalValue("requestAnimationFrame");
        r0 = void 0;
        r3 = make35198(r3);
        r3 = Reflect.apply(r4, r0, [r3]);
        r2[0] = r3;
        r2 = make35199(r2);
        return r2;
      }
      r0 = true;
      r1.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29256
  function make29256(env) {
    return H.capture(function fn29256() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[5];
      r0 = 0;
      if (!(r2 <= r0)) {
        r2 = H.scope(env);
        r4 = globalThis;
        r4 = H.globalValue("requestAnimationFrame");
        r1 = void 0;
        r3 = make35200(r3);
        r3 = Reflect.apply(r4, r1, [r3]);
        r2[0] = r3;
        r2 = make35201(r2);
        return r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29257
  function make29257(env) {
    return H.capture(function fn29257() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[4];
      const get_Keyboard = value.Keyboard;
      const get_addListener = get_Keyboard.addListener;
      const value2 = make35202(env);
      const value3 = Reflect.apply(get_addListener, get_Keyboard, ["keyboardDidHide", value2]);
      scope[0] = value3;
      const get_Keyboard2 = value.Keyboard;
      const get_addListener2 = get_Keyboard2.addListener;
      const value4 = make35203(env);
      const value5 = Reflect.apply(get_addListener2, get_Keyboard2, ["keyboardDidShow", value4]);
      scope[1] = value5;
      return make35204(scope);
    }, env);
  }

  // F29258 · onPress
  function make29258(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[13];
      r4 = r3.current;
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.blur;
        r3 = Reflect.apply(r3, r4, []);
      }
      r3 = r2[9];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r3 = r2[8];
      r1 = false;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[4];
      r2 = r3.onOpen;
      r2 = Reflect.apply(r2, r3, []);
      return r0;
    }, env);
  }

  // F29259 · onPress
  function make29259(env) {
    return H.capture(function onPress() {
      const value = env[1];
      const value2 = env[19];
      const get_body = value2.body;
      return value(get_body);
    }, env);
  }

  // F29260 · onTouchStart
  function make29260(env) {
    return H.capture(function onTouchStart() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_traceMark = value4.traceMark;
      const value5 = env[20];
      const get_length = value5.length;
      return get_traceMark("composer:input-touch-js", get_length);
    }, env);
  }

  // F29261 · onBlur
  function make29261(env) {
    return H.capture(function onBlur() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_traceMark = value4.traceMark;
      return get_traceMark("composer:input-blur-js");
    }, env);
  }

  // F29262 · onLayout
  function make29262(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[21];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      const get_nativeEvent2 = arg1.nativeEvent;
      const get_layout2 = get_nativeEvent2.layout;
      const get_height = get_layout2.height;
      return value(get_width, get_height);
    }, env);
  }

  // F29263 · onContentSizeChange
  function make29263(env) {
    return H.capture(function onContentSizeChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r1 = H.scope(null);
      r3 = arg1;
      r3 = r3.nativeEvent;
      r3 = r3.contentSize;
      r6 = r3.width;
      r5 = r3.height;
      r1[0] = r5;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[19];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.traceMark;
      r3 = "composer:content-size-js";
      r3 = Reflect.apply(r4, r0, [r3, r6, r5]);
      r3 = r2[26];
      r4 = r3.current;
      r3 = r2[25];
      if (!(!(r4 === r3))) {
        r3 = r2[20];
        r4 = "";
        if (!(r3 === r4)) {
          r3 = r2[24];
          r3 = r3.current;
          if (!(r3 === r4)) {
            r2 = r2[29];
            r1 = make35205(r1);
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
          }
        }
      }
      return r0;
    }, env);
  }

  // F29264 · onChangeText
  function make29264(env) {
    return H.capture(function onChangeText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[27];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r0]);
            r3 = r2[26];
            r4 = r3.current;
            r3 = r2[25];
            if (!(r4 === r3)) { block = 334; continue; }
            r9 = arg1;
            r3 = r2[12];
            if (!r3) { block = 86; continue; }
            r3 = env.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[21];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.isTrailingNewlineEnter;
            r3 = r2[20];
            r3 = Reflect.apply(r4, r0, [r3, r9]);
            if (r3) { block = 324; continue; }
          case 86:
            r5 = r2[17];
            r7 = r5.current;
            r3 = r2[0];
            r13 = "";
            if (!(r3 === r13)) { block = 166; continue; }
            if (!r7) { block = 166; continue; }
            r3 = env.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[22];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.draftEchoTail;
            r6 = globalThis;
            r8 = H.globalValue("Date");
            r3 = r8.now;
            r3 = Reflect.apply(r3, r8, []);
            r4 = Reflect.apply(r4, r0, [r7, r9, r3]);
            r1 = null;
            if (!(r4 === r1)) { block = 270; continue; }
          case 166:
            r8 = r2[4];
            if (r8) { block = 257; continue; }
            r3 = r2[19];
            r12 = r9;
            if (!r3) { block = 213; continue; }
            r11 = r3.token;
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r10 = r3.concat;
            r3 = " ";
            r12 = Reflect.apply(r10, r13, [r11, r3, r9]);
          case 213:
            r3 = r2[1];
            r3 = Reflect.apply(r3, r0, [r12]);
            r10 = r2[8];
            r11 = new RegExp("^\\/\\S*$", "");
            r3 = r11.test;
            r3 = Reflect.apply(r3, r11, [r12]);
            r3 = Reflect.apply(r10, r0, [r3]);
            return r0;
          case 257:
            r3 = r8.onChangeText;
            r3 = Reflect.apply(r3, r8, [r9]);
            return r0;
          case 270:
            r3 = {text: null, at: null};
            r7 = r7.text;
            r3.text = r7;
            r7 = H.globalValue("Date");
            r6 = r7.now;
            r6 = Reflect.apply(r6, r7, []);
            r3.at = r6;
            r5.current = r3;
            if (!r4) { block = 322; continue; }
            r3 = r2[1];
            r3 = Reflect.apply(r3, r0, [r4]);
          case 322:
            return r0;
          case 324:
            r2 = r2[7];
            r2 = Reflect.apply(r2, r0, []);
            return r0;
          case 334:
            return r0;
        }
      }
    }, env);
  }

  // F29265 · onKeyPress
  function make29265(env) {
    return H.capture(function onKeyPress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r5 = r6.nativeEvent;
            r5 = r5.key;
            r7 = "Backspace";
            if (r5 === r7) { block = 60; continue; }
            r6 = r4[1];
            if (!r6) { block = 192; continue; }
            r6 = r6.onKeyPress;
            if (!r6) { block = 192; continue; }
            r1 = void 0;
            r6 = Reflect.apply(r6, r1, [r5]);
            block = 192; continue;
          case 60:
            r5 = r4[19];
            if (!r5) { block = 95; continue; }
            r8 = r5.body;
            r5 = "";
            if (r8 === r5) { block = 181; continue; }
            r8 = r4[16];
            r8 = r8.current;
            r0 = 0;
            if (r8 <= r0) { block = 181; continue; }
          case 95:
            r6 = r4[4];
            if (r6) { block = 192; continue; }
            r7 = r4[2];
            r2 = null;
            r3 = r7 == r2;
            r1 = void 0;
            r6 = void 0;
            if (r3) { block = 124; continue; }
            r6 = r7.length;
          case 124:
            if (!r6) { block = 192; continue; }
            r8 = r4[20];
            r6 = "";
            if (r8 === r6) { block = 154; continue; }
            r6 = r4[16];
            r6 = r6.current;
            r0 = 0;
            if (!(r6 <= r0)) { block = 192; continue; }
          case 154:
            r6 = r4[3];
            if (r6 == r2) { block = 192; continue; }
            r7 = r7.length;
            r0 = 1;
            r0 = r7 - r0;
            r6 = Reflect.apply(r6, r1, [r0]);
            block = 192; continue;
          case 181:
            r4 = r4[1];
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r5]);
          case 192:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F29266 · onSelectionChange
  function make29266(env) {
    return H.capture(function onSelectionChange(arg1) {
      const value = env[16];
      const get_nativeEvent = arg1.nativeEvent;
      const get_selection = get_nativeEvent.selection;
      const get_start = get_selection.start;
      value.current = get_start;
      const value2 = env[27];
      value2(void 0);
      return void 0;
    }, env);
  }

  // F29267 · onFocus
  function make29267(env) {
    return H.capture(function onFocus() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r6 = r4[19];
      r0 = void 0;
      r6 = Reflect.apply(r5, r0, [r6]);
      r8 = r6.traceMark;
      r6 = r3[20];
      r7 = r6.length;
      r6 = "composer:input-focus-js";
      r6 = Reflect.apply(r8, r0, [r6, r7]);
      r4 = r4[23];
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.releaseKeyboardClaims;
      r4 = Reflect.apply(r4, r0, []);
      r4 = r3[14];
      r2 = true;
      r4.current = r2;
      r4 = r3[15];
      r1 = false;
      r4.current = r1;
      r4 = r3[9];
      r4 = Reflect.apply(r4, r0, []);
      r4 = r3[10];
      r1 = null;
      if (!(r4 == r1)) {
        r4 = Reflect.apply(r4, r0, []);
      }
      r4 = r3[4];
      if (!(r4)) {
        r6 = new RegExp("^\\/\\S*$", "");
        r5 = r6.test;
        r4 = r3[0];
        r4 = Reflect.apply(r5, r6, [r4]);
        if (r4) {
          r3 = r3[8];
          r3 = Reflect.apply(r3, r0, [r2]);
        }
      }
      return r0;
    }, env);
  }

  // F35196
  function make35196(env) {
    return H.capture(function fn35196() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env.p;
      r2 = r1[13];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.focus;
        r2 = Reflect.apply(r2, r3, []);
      }
      r4 = env;
      r3 = r1[27];
      r2 = {start: null, end: null};
      r5 = r4[0];
      r2.start = r5;
      r4 = r4[1];
      r2.end = r4;
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = env.p.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[16];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.acknowledgeComposerFocus;
      r2 = r1[6];
      r1 = r1[28];
      r1 = r1.revision;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F35197
  function make35197(env) {
    return H.capture(function fn35197() {
      const global_cancelAnimationFrame = H.globalValue("cancelAnimationFrame");
      const value = env[2];
      return global_cancelAnimationFrame(value);
    }, env);
  }

  // F35198
  function make35198(env) {
    return H.capture(function fn35198() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[13];
      r3 = r1.current;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.focus;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F35199
  function make35199(env) {
    return H.capture(function fn35199() {
      const global_cancelAnimationFrame = H.globalValue("cancelAnimationFrame");
      const value = env[0];
      return global_cancelAnimationFrame(value);
    }, env);
  }

  // F35200
  function make35200(env) {
    return H.capture(function fn35200() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[13];
      r3 = r1.current;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.focus;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F35201
  function make35201(env) {
    return H.capture(function fn35201() {
      const global_cancelAnimationFrame = H.globalValue("cancelAnimationFrame");
      const value = env[0];
      return global_cancelAnimationFrame(value);
    }, env);
  }

  // F35202
  function make35202(env) {
    return H.capture(function fn35202() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r1 = r2[15];
      r0 = true;
      r1.current = r0;
      r1 = r2[14];
      r3 = r1.current;
      if (r3) {
        r2 = r2[13];
        r3 = r2.current;
        r0 = null;
        if (!(r3 == r0)) {
          r2 = r3.blur;
          r2 = Reflect.apply(r2, r3, []);
        }
        r0 = false;
        r1.current = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35203
  function make35203(env) {
    return H.capture(function fn35203() {
      const value = env[15];
      value.current = false;
      return void 0;
    }, env);
  }

  // F35204
  function make35204(env) {
    return H.capture(function fn35204() {
      const value = env[0];
      const get_remove = value.remove;
      Reflect.apply(get_remove, value, []);
      const value2 = env[1];
      const get_remove2 = value2.remove;
      Reflect.apply(get_remove2, value2, []);
      return void 0;
    }, env);
  }

  // F35205
  function make35205(env) {
    return H.capture(function fn35205(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r1 = null;
            if (r2 == r1) { block = 52; continue; }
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

  return make2833(void 0);
};
