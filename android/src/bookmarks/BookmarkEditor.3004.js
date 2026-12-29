// Metro 3004 · BookmarkEditor
module.exports = function(H) {
  // F3005
  function make3005(env) {
    return H.capture(function module3004(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BookmarkEditor = make19161(scope);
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
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {fields: null, label: null, input: null, note: null, actions: null};
      const value20 = {paddingHorizontal: 12, paddingBottom: 8, gap: 8};
      value19.fields = value20;
      const value21 = {fontSize: 12, lineHeight: 18};
      value19.label = value21;
      const value22 = {borderWidth: null, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 8, fontSize: 14};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value22.borderWidth = get_hairlineWidth;
      value19.input = value22;
      const value23 = {minHeight: 80, textAlignVertical: "top"};
      value19.note = value23;
      const value24 = {flexDirection: "row", justifyContent: "flex-end", gap: 8, paddingHorizontal: 12, paddingVertical: 8};
      value19.actions = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[9] = value25;
      return void 0;
    }, env);
  }

  // F19161 · BookmarkEditor
  function make19161(env) {
    return H.capture(function BookmarkEditor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      r18 = env;
      r28 = H.scope(env);
      r4 = arg1;
      r5 = r4.entry;
      r28[0] = r5;
      r33 = r4.onClose;
      r28[1] = r33;
      r0 = void 0;
      r28[2] = r0;
      r28[3] = r0;
      r28[4] = r0;
      r28[5] = r0;
      r28[6] = r0;
      r28[7] = r0;
      r28[8] = r0;
      r13 = r18[0];
      r12 = r18[1];
      r4 = r12[9];
      r4 = Reflect.apply(r13, r0, [r4]);
      r4 = r4.useT;
      r19 = Reflect.apply(r4, r0, []);
      r4 = r12[10];
      r4 = Reflect.apply(r13, r0, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r0, []);
      r24 = r4.colors;
      r4 = r18[3];
      r7 = r4.useState;
      r6 = r5.title;
      r11 = null;
      if (!(!(r6 == r11))) {
        r6 = "";
      }
      r8 = Reflect.apply(r7, r0, [r6]);
      r7 = r8;
      r6 = H.begin(r7);
      r8 = r7;
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r9 = r6;
      r1 = r9 === r0;
      r32 = void 0;
      if (!(r1)) {
        r32 = r8;
      }
      r28[2] = r32;
      r31 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r2 = r8 === r0;
        r31 = void 0;
        r1 = r2;
        if (!(r2)) {
          r31 = r7;
          r1 = r2;
        }
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r4.useState;
      r6 = r5.note;
      if (!(!(r6 == r11))) {
        r6 = "";
      }
      r8 = Reflect.apply(r7, r0, [r6]);
      r7 = r8;
      r6 = H.begin(r7);
      r8 = r7;
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r9 = r6;
      r1 = r9 === r0;
      r30 = void 0;
      if (!(r1)) {
        r30 = r8;
      }
      r28[3] = r30;
      r29 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r2 = r8 === r0;
        r29 = void 0;
        r1 = r2;
        if (!(r2)) {
          r29 = r7;
          r1 = r2;
        }
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = r4.useState;
      r8 = r5.tags;
      if (!(!(r8 == r11))) {
        r8 = [];
      }
      r7 = r8.join;
      r5 = ", ";
      r5 = Reflect.apply(r7, r8, [r5]);
      r7 = Reflect.apply(r6, r0, [r5]);
      r6 = r7;
      r5 = H.begin(r6);
      r7 = r6;
      step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
      r8 = r5;
      r1 = r8 === r0;
      r26 = void 0;
      if (!(r1)) {
        r26 = r7;
      }
      r28[4] = r26;
      r25 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
        r7 = r5;
        r2 = r7 === r0;
        r25 = void 0;
        r1 = r2;
        if (!(r2)) {
          r25 = r6;
          r1 = r2;
        }
      }
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r4.useState;
      r1 = false;
      r6 = Reflect.apply(r5, r0, [r1]);
      r7 = r6;
      r5 = H.begin(r7);
      r6 = r7;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r8 = r5;
      r2 = r8 === r0;
      r17 = void 0;
      if (!(r2)) {
        r17 = r6;
      }
      r6 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
        r8 = r5;
        r3 = r8 === r0;
        r6 = void 0;
        r2 = r3;
        if (!(r3)) {
          r6 = r7;
          r2 = r3;
        }
      }
      r28[5] = r6;
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = r4.useState;
      r6 = Reflect.apply(r5, r0, [r1]);
      r7 = r6;
      r5 = H.begin(r7);
      r6 = r7;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r8 = r5;
      r2 = r8 === r0;
      r16 = void 0;
      if (!(r2)) {
        r16 = r6;
      }
      r6 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
        r8 = r5;
        r3 = r8 === r0;
        r6 = void 0;
        r2 = r3;
        if (!(r3)) {
          r6 = r7;
          r2 = r3;
        }
      }
      r28[6] = r6;
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = r4.default;
      r4 = r5.useRef;
      r4 = Reflect.apply(r4, r5, [r1]);
      r28[7] = r4;
      r4 = H.scope(r28);
      r4[0] = r0;
      r5 = r18[2];
      r6 = r5.default;
      r5 = make35785(r4);
      r5 = Reflect.apply(r6, r0, [r5]);
      r4[0] = r5;
      r15 = make35786(r4);
      r28[8] = r15;
      r14 = r18[8];
      r6 = r14.jsx;
      r4 = r12[12];
      r4 = Reflect.apply(r13, r0, [r4]);
      r5 = r4.BottomMenuModal;
      r4 = {visible: true, title: null, avoidKeyboard: true, scrollable: true, onCancel: null, footer: null, children: null};
      r7 = "bookmarks.edit";
      r7 = Reflect.apply(r19, r0, [r7]);
      r4.title = r7;
      r7 = make30264(r28);
      r4.onCancel = r7;
      r10 = r14.jsxs;
      r7 = r18[4];
      r9 = r7.View;
      r8 = {style: null, children: null};
      r22 = r18[9];
      r20 = r22.actions;
      r8.style = r20;
      r27 = r14.jsx;
      r21 = r18[5];
      r23 = r21.default;
      r20 = {compact: true, variant: "text", title: null, disabled: null, onPress: null};
      r34 = "bookmarks.action.cancel";
      r34 = Reflect.apply(r19, r0, [r34]);
      r20.title = r34;
      r20.disabled = r17;
      r20.onPress = r33;
      r23 = Reflect.apply(r27, r0, [r23, r20]);
      r20 = [];
      r20[0] = r23;
      r27 = r14.jsx;
      r23 = r21.default;
      r21 = {compact: true, variant: "text", title: null, loading: null, onPress: null};
      r33 = "bookmarks.save";
      r33 = Reflect.apply(r19, r0, [r33]);
      r21.title = r33;
      r21.loading = r17;
      r28 = make30265(r28);
      r21.onPress = r28;
      r21 = Reflect.apply(r27, r0, [r23, r21]);
      r20[1] = r21;
      r8.children = r20;
      r8 = Reflect.apply(r10, r0, [r9, r8]);
      r4.footer = r8;
      r9 = r14.jsxs;
      r8 = r7.View;
      r7 = {style: null, children: null};
      r10 = r22.fields;
      r7.style = r10;
      r23 = r14.jsx;
      r20 = r18[7];
      r21 = r20.default;
      r10 = {style: null, children: null};
      r28 = r22.label;
      r27 = [];
      r27[0] = r28;
      r28 = {color: null};
      r33 = r24.textSecondary;
      r28.color = r33;
      r27[1] = r28;
      r10.style = r27;
      r28 = "bookmarks.content";
      r27 = Reflect.apply(r19, r0, [r28]);
      r10.children = r27;
      r21 = Reflect.apply(r23, r0, [r21, r10]);
      r10 = [];
      r10[0] = r21;
      r27 = r14.jsx;
      r18 = r18[6];
      r23 = r18.default;
      r21 = {value: null, onChangeText: null, editable: null, placeholder: null, placeholderTextColor: null, accessibilityLabel: null, style: null};
      r21.value = r32;
      r21.onChangeText = r31;
      r1 = !r17;
      r21.editable = r1;
      r31 = "bookmarks.titlePlaceholder";
      r31 = Reflect.apply(r19, r0, [r31]);
      r21.placeholder = r31;
      r31 = r24.placeholder;
      r21.placeholderTextColor = r31;
      r28 = Reflect.apply(r19, r0, [r28]);
      r21.accessibilityLabel = r28;
      r31 = r22.input;
      r28 = [];
      r28[0] = r31;
      r31 = {color: null, borderColor: null};
      r32 = r24.text;
      r31.color = r32;
      r32 = r24.border;
      r31.borderColor = r32;
      r28[1] = r31;
      r21.style = r28;
      r21 = Reflect.apply(r27, r0, [r23, r21]);
      r10[1] = r21;
      r27 = r14.jsx;
      r23 = r20.default;
      r21 = {style: null, children: null};
      r31 = r22.label;
      r28 = [];
      r28[0] = r31;
      r31 = {color: null};
      r32 = r24.textSecondary;
      r31.color = r32;
      r28[1] = r31;
      r21.style = r28;
      r28 = "bookmarks.note";
      r31 = Reflect.apply(r19, r0, [r28]);
      r21.children = r31;
      r21 = Reflect.apply(r27, r0, [r23, r21]);
      r10[2] = r21;
      r27 = r14.jsx;
      r23 = r18.default;
      r21 = {value: null, onChangeText: null, editable: null, multiline: true, placeholder: null, placeholderTextColor: null, accessibilityLabel: null, style: null};
      r21.value = r30;
      r21.onChangeText = r29;
      r1 = !r17;
      r21.editable = r1;
      r29 = "bookmarks.notePlaceholder";
      r29 = Reflect.apply(r19, r0, [r29]);
      r21.placeholder = r29;
      r29 = r24.placeholder;
      r21.placeholderTextColor = r29;
      r28 = Reflect.apply(r19, r0, [r28]);
      r21.accessibilityLabel = r28;
      r29 = r22.input;
      r28 = [];
      r28[0] = r29;
      r29 = r22.note;
      r28[1] = r29;
      r29 = {color: null, borderColor: null};
      r30 = r24.text;
      r29.color = r30;
      r30 = r24.border;
      r29.borderColor = r30;
      r28[2] = r29;
      r21.style = r28;
      r21 = Reflect.apply(r27, r0, [r23, r21]);
      r10[3] = r21;
      r27 = r14.jsx;
      r21 = r20.default;
      r20 = {style: null, children: null};
      r28 = r22.label;
      r23 = [];
      r23[0] = r28;
      r28 = {color: null};
      r29 = r24.textSecondary;
      r28.color = r29;
      r23[1] = r28;
      r20.style = r23;
      r23 = "bookmarks.tags";
      r28 = Reflect.apply(r19, r0, [r23]);
      r20.children = r28;
      r20 = Reflect.apply(r27, r0, [r21, r20]);
      r10[4] = r20;
      r21 = r14.jsx;
      r20 = r18.default;
      r18 = {value: null, onChangeText: null, editable: null, placeholder: null, placeholderTextColor: null, accessibilityLabel: null, autoCapitalize: "none", autoCorrect: false, style: null};
      r18.value = r26;
      r18.onChangeText = r25;
      r1 = !r17;
      r18.editable = r1;
      r25 = "bookmarks.tagsPlaceholder";
      r25 = Reflect.apply(r19, r0, [r25]);
      r18.placeholder = r25;
      r25 = r24.placeholder;
      r18.placeholderTextColor = r25;
      r23 = Reflect.apply(r19, r0, [r23]);
      r18.accessibilityLabel = r23;
      r23 = r22.input;
      r22 = [];
      r22[0] = r23;
      r23 = {color: null, borderColor: null};
      r25 = r24.text;
      r23.color = r25;
      r24 = r24.border;
      r23.borderColor = r24;
      r22[1] = r23;
      r18.style = r22;
      r18 = Reflect.apply(r21, r0, [r20, r18]);
      r10[5] = r18;
      r11 = null;
      if (r16) {
        r14 = r14.jsx;
        r12 = r12[13];
        r12 = Reflect.apply(r13, r0, [r12]);
        r13 = r12.FailureView;
        r12 = {size: "inline", title: null, actions: null};
        r16 = "bookmarks.error.save";
        r16 = Reflect.apply(r19, r0, [r16]);
        r12.title = r16;
        r16 = {label: null, busy: null, onPress: null};
        r18 = "bookmarks.retry";
        r18 = Reflect.apply(r19, r0, [r18]);
        r16.label = r18;
        r16.busy = r17;
        r16.onPress = r15;
        r15 = [];
        r15[0] = r16;
        r12.actions = r15;
        r11 = Reflect.apply(r14, r0, [r13, r12]);
      }
      r10[6] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r4.children = r7;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      return r4;
    }, env);
  }

  // F30264 · onCancel
  function make30264(env) {
    return H.capture(function onCancel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[7];
      r2 = r2.current;
      if (!(r2)) {
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30265 · onPress
  function make30265(env) {
    return H.capture(function onPress() {
      const value = env[8];
      value();
      return void 0;
    }, env);
  }

  // F35785
  function make35785(env) {
    return H.capture(function fn35785() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make38025(scope));
    }, env);
  }

  // F35786 · save
  function make35786(env) {
    return H.capture(function save() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F38025 · ?anon_0_
  function make38025(env) {
    return H.capture(function fn38025() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 702; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = true;
              r12 = void 0;
              r11 = false;
              r10 = globalThis;
              r9 = env.p;
              r8 = r9.p;
              if (r15 === r7) { block = 668; continue; }
            case 59:
              handler = 620;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[2];
              if (r14 === r15) { block = 288; continue; }
              if (r5 === r15) { block = 248; continue; }
              if (r4 === r15) { block = 177; continue; }
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 118; continue; }
              r15 = r1[1];
              r15 = r15.p;
              r15 = r15[1];
              r15 = Reflect.apply(r15, r12, []);
              r1[4] = r5;
              block = 198; continue;
            case 118:
              handler = 620;
              r1[4] = r14;
              r15 = r1[1];
              r15 = r15.p;
              r16 = r15[7];
              r16.current = r11;
              r15 = r15[5];
              r15 = Reflect.apply(r15, r12, [r11]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 168:
              handler = 620;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 177:
              handler = 620;
              r15 = r1[1];
              r1[4] = r5;
              r15 = r15.p;
              r15 = r15[6];
              r15 = Reflect.apply(r15, r12, [r13]);
            case 198:
              handler = 620;
              r1[4] = r14;
              r15 = r1[1];
              r15 = r15.p;
              r16 = r15[7];
              r16.current = r11;
              r15 = r15[5];
              r15 = Reflect.apply(r15, r12, [r11]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 248:
              handler = 620;
              r16 = r1[1];
              r15 = r1[3];
              r6 = r15;
              r1[4] = r14;
              r16 = r16.p;
              r17 = r16[7];
              r17.current = r11;
              r16 = r16[5];
              r16 = Reflect.apply(r16, r12, [r11]);
              throw r15;
            case 288:
              handler = 620;
              if (r3 === r5) { block = 611; continue; }
              if (r3 === r4) { block = 592; continue; }
              r1[1] = r9;
              r15 = r8[7];
              r15 = r15.current;
              if (r15) { block = 573; continue; }
              r15 = r8[7];
              r15.current = r13;
              r15 = r8[5];
              r15 = Reflect.apply(r15, r12, [r13]);
              r15 = r8[6];
              r15 = Reflect.apply(r15, r12, [r11]);
              r1[4] = r4;
              r15 = r9.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[11];
              r15 = Reflect.apply(r16, r12, [r15]);
              r17 = r15.updateBookmark;
              r15 = r8[0];
              r16 = r15.id;
              r15 = {title: null, note: null, tags: null};
              r19 = r8[2];
              r18 = r19.trim;
              r18 = Reflect.apply(r18, r19, []);
              r15.title = r18;
              r19 = r8[3];
              r18 = r19.trim;
              r18 = Reflect.apply(r18, r19, []);
              r15.note = r18;
              r1[0] = r14;
              r19 = H.globalValue("Set");
              r21 = r8[4];
              r20 = r21.split;
              r18 = new RegExp("[,，、\\n]+", "");
              r21 = Reflect.apply(r20, r21, [r18]);
              r20 = r21.map;
              r18 = make38808(r12);
              r21 = Reflect.apply(r20, r21, [r18]);
              r20 = r21.filter;
              r18 = H.globalValue("Boolean");
              r24 = Reflect.apply(r20, r21, [r18]);
              r21 = void 0;
              r25 = r21;
              r19 = Reflect.construct(r19, [r24]);
              r18 = [];
              r22 = r1[0];
              r23 = H.isObject(r19) ? r19 : r21;
              r24 = r18;
              r19 = H.append(r24, r23, r22);
              r1[0] = r19;
              r15.tags = r18;
              r16 = Reflect.apply(r17, r12, [r16, r15]);
              r1[2] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 573:
              handler = 620;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 592:
              handler = 620;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 611:
              handler = 620;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 620:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[3] = r15;
              r15 = r1[4];
              if (r14 === r15) { block = 659; continue; }
              if (r5 === r15) { block = 650; continue; }
              r1[2] = r4;
              block = 59; continue;
            case 650:
              handler = -1;
              r1[2] = r5;
              block = 59; continue;
            case 659:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 668:
              handler = -1;
              if (r3 === r5) { block = 700; continue; }
              if (r3 === r4) { block = 688; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 688:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 700:
              handler = -1;
              throw r0;
            case 702:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38808
  function make38808(env) {
    return H.capture(function fn38808(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  return make3005(void 0);
};
