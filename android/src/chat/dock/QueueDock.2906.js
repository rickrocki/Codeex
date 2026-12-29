// Metro 2906 · QueueDock
module.exports = function(H) {
  // F2907
  function make2907(env) {
    return H.capture(function module2906(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[14] = make18745(scope);
      scope[15] = make18746(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18747(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      scope[5] = imported7;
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
      const value21 = dependencies[0];
      const imported14 = metroRequire(value21);
      const get_default7 = imported14.default;
      const value22 = dependencies[9];
      const imported15 = metroRequire(value22);
      const value23 = Reflect.apply(get_default7, imported14, [imported15]);
      scope[9] = value23;
      const value24 = dependencies[10];
      const imported16 = metroRequire(value24);
      scope[10] = imported16;
      scope[11] = 3;
      const get_4 = 0.4;
      scope[12] = get_4;
      const value25 = {top: 8, bottom: 8, left: 4, right: 4};
      scope[13] = value25;
      const get_StyleSheet = imported7.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value26 = {dock: null, panel: null, header: null, lead: null, headCount: null, chevron: null, row: null, rowDivider: null, editingRow: null, editHeader: null, editActions: null, thumb: null, thumbImage: null, attachments: null, overflowThumb: null, overflowText: null, preview: null, editor: null, actions: null, action: null};
      const value27 = {flexDirection: "row", paddingHorizontal: 10, marginBottom: -19};
      value26.dock = value27;
      const value28 = {flex: 1, borderTopLeftRadius: 16, borderTopRightRadius: 16, borderWidth: null, borderBottomWidth: 0, overflow: "hidden", paddingTop: 2, paddingBottom: 8};
      const get_StyleSheet2 = imported7.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value28.borderWidth = get_hairlineWidth;
      value26.panel = value28;
      const value29 = {flexDirection: "row", alignItems: "center", gap: 10, height: 36, paddingHorizontal: 12, paddingVertical: 4};
      value26.header = value29;
      const value30 = {width: 16, height: 16, alignItems: "center", justifyContent: "center"};
      value26.lead = value30;
      const value31 = {flex: 1, minWidth: 0, fontSize: 13, fontWeight: "500", lineHeight: 24};
      value26.headCount = value31;
      const value32 = {width: 14, height: 14, alignItems: "center", justifyContent: "center"};
      value26.chevron = value32;
      const value33 = {flexDirection: "row", alignItems: "center", gap: 10, minHeight: 36, paddingHorizontal: 12, paddingVertical: 4, paddingRight: 5};
      value26.row = value33;
      const value34 = {borderTopWidth: 1};
      value26.rowDivider = value34;
      const value35 = {gap: 10, paddingHorizontal: 12, paddingVertical: 6};
      value26.editingRow = value35;
      const value36 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", minHeight: 28};
      value26.editHeader = value36;
      const value37 = {flexDirection: "row", alignItems: "center", gap: 2};
      value26.editActions = value37;
      const value38 = {width: 24, height: 24, borderRadius: 4, borderWidth: null, overflow: "hidden", flexShrink: 0};
      const get_StyleSheet3 = imported7.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value38.borderWidth = get_hairlineWidth2;
      value26.thumb = value38;
      const value39 = {width: "100%", height: "100%"};
      value26.thumbImage = value39;
      const value40 = {flexDirection: "row", alignItems: "center", gap: 4, flexShrink: 0};
      value26.attachments = value40;
      const value41 = {width: 24, height: 24, borderRadius: 4, alignItems: "center", justifyContent: "center", flexShrink: 0};
      value26.overflowThumb = value41;
      const value42 = {fontSize: 11, lineHeight: 14};
      value26.overflowText = value42;
      const value43 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 20};
      value26.preview = value43;
      const value44 = {width: "100%", minHeight: 72, maxHeight: 144, fontSize: 14, lineHeight: 20, borderWidth: 1, borderRadius: 6, paddingHorizontal: 10, paddingVertical: 8};
      value26.editor = value44;
      const value45 = {flexDirection: "row", alignItems: "center", gap: 10};
      value26.actions = value45;
      const value46 = {width: 28, height: 28, borderRadius: 14, borderCurve: "continuous", alignItems: "center", justifyContent: "center"};
      value26.action = value46;
      const value47 = Reflect.apply(get_create, get_StyleSheet, [value26]);
      scope[16] = value47;
      return void 0;
    }, env);
  }

  // F18745 · previewOf
  function make18745(env) {
    return H.capture(function previewOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[11];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r6 = r5.asBlocks;
      r5 = arg1;
      r7 = r5.message;
      r2 = null;
      r3 = r7 == r2;
      r5 = void 0;
      if (!(r3)) {
        r5 = r7.content;
      }
      r7 = Reflect.apply(r6, r1, [r5]);
      r6 = r7.filter;
      r5 = make29589(r1);
      r6 = Reflect.apply(r6, r7, [r5]);
      r5 = r6.map;
      r4 = make29590(r4);
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.filter;
      r4 = make29591(r1);
      r6 = Reflect.apply(r5, r6, [r4]);
      r4 = r6.length;
      r0 = 0;
      if (!(r4 > r0)) {
        r5 = r7.some;
        r4 = make29592(r1);
        r4 = Reflect.apply(r5, r7, [r4]);
        if (!(r4)) {
          r5 = r7.find;
          r4 = make29593(r1);
          r7 = Reflect.apply(r5, r7, [r4]);
          r5 = "";
          r4 = r5;
          if (r7) {
            r9 = r7.attachment;
            r8 = null;
            if (r9) {
              r9 = r7.attachment;
              r8 = null;
              if (!(!(typeof r9 === "object"))) {
                r8 = r7.attachment;
              }
            }
            r7 = r8;
            if (r7) {
              r7 = r8.name;
            }
            if (!(!(typeof r7 === "string"))) {
              r5 = r7;
            }
            r4 = r5;
          }
          return r4;
        }
        r5 = arg2;
        r4 = "chat.queue.imagePlaceholder";
        r4 = Reflect.apply(r5, r1, [r4]);
        return r4;
      }
      r5 = r6.join;
      r4 = "\n";
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F18746 · QueueThumb
  function make18746(env) {
    return H.capture(function QueueThumb(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r13 = r4[0];
            r12 = r4[1];
            r5 = r12[13];
            r1 = void 0;
            r5 = Reflect.apply(r13, r1, [r5]);
            r5 = r5.c;
            r0 = 14;
            r5 = Reflect.apply(r5, r1, [r0]);
            r10 = r3.image;
            r15 = r3.api;
            r14 = r3.sessionId;
            r3 = r12[14];
            r3 = Reflect.apply(r13, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r6 = r3.colors;
            r3 = r5[0];
            if (!(r3 === r10)) { block = 91; continue; }
            r9 = r5[1];
            block = 127; continue;
          case 91:
            r3 = r12[15];
            r3 = Reflect.apply(r13, r1, [r3]);
            r3 = r3.isInlineImage;
            r3 = Reflect.apply(r3, r1, [r10]);
            r0 = 0;
            r5[r0] = r10;
            r0 = 1;
            r5[r0] = r3;
            r9 = r3;
          case 127:
            r3 = r12[16];
            r3 = Reflect.apply(r13, r1, [r3]);
            r11 = r3.useAttachmentUri;
            r8 = void 0;
            if (r9) { block = 153; continue; }
            r8 = r10.attachmentId;
          case 153:
            r17 = r10.mediaType;
            r16 = r10.data;
            r21 = void 0;
            r20 = r15;
            r19 = r14;
            r18 = r8;
            r3 = Reflect.apply(r11, r21, [r20, r19, r18, r17, r16]);
            r7 = r3.view;
            r3 = r5[2];
            if (!(r3 === r10)) { block = 214; continue; }
            r3 = r5[3];
            if (!(r3 === r9)) { block = 214; continue; }
            r3 = r5[4];
            if (!(r3 === r7)) { block = 214; continue; }
            r8 = r5[5];
            block = 292; continue;
          case 214:
            if (r9) { block = 241; continue; }
            r14 = r7.status;
            r3 = "";
            r11 = "ready";
            if (!(r14 === r11)) { block = 239; continue; }
            r3 = r7.uri;
          case 239:
            block = 261; continue;
          case 241:
            r11 = r12[15];
            r11 = Reflect.apply(r13, r1, [r11]);
            r11 = r11.inlineImageUri;
            r3 = Reflect.apply(r11, r1, [r10]);
          case 261:
            r0 = 2;
            r5[r0] = r10;
            r0 = 3;
            r5[r0] = r9;
            r0 = 4;
            r5[r0] = r7;
            r0 = 5;
            r5[r0] = r3;
            r8 = r3;
          case 292:
            r7 = r5[6];
            r3 = r6.background;
            if (!(r7 === r3)) { block = 325; continue; }
            r7 = r5[7];
            r3 = r6.border;
            if (!(r7 === r3)) { block = 325; continue; }
            r7 = r5[8];
            block = 407; continue;
          case 325:
            r3 = r4[16];
            r9 = r3.thumb;
            r3 = [];
            r3[0] = r9;
            r9 = {borderColor: null, backgroundColor: null};
            r10 = r6.border;
            r9.borderColor = r10;
            r10 = r6.background;
            r9.backgroundColor = r10;
            r3[1] = r9;
            r9 = r6.background;
            r0 = 6;
            r5[r0] = r9;
            r6 = r6.border;
            r0 = 7;
            r5[r0] = r6;
            r0 = 8;
            r5[r0] = r3;
            r7 = r3;
          case 407:
            r3 = r5[9];
            if (!(r3 === r8)) { block = 421; continue; }
            r6 = r5[10];
            block = 532; continue;
          case 421:
            r3 = null;
            if (!r8) { block = 515; continue; }
            r9 = r4[10];
            r11 = r9.jsx;
            r9 = r4[6];
            r10 = r9.default;
            r9 = {source: null, style: null, resizeMethod: null};
            r14 = {uri: null};
            r14.uri = r8;
            r9.source = r14;
            r14 = r4[16];
            r14 = r14.thumbImage;
            r9.style = r14;
            r12 = r12[17];
            r12 = Reflect.apply(r13, r1, [r12]);
            r12 = r12.imageDecodeResizeMethod;
            r2 = false;
            r12 = Reflect.apply(r12, r1, [r8, r2]);
            r9.resizeMethod = r12;
            r3 = Reflect.apply(r11, r1, [r10, r9]);
          case 515:
            r0 = 9;
            r5[r0] = r8;
            r0 = 10;
            r5[r0] = r3;
            r6 = r3;
          case 532:
            r3 = r5[11];
            if (!(r3 === r7)) { block = 554; continue; }
            r3 = r5[12];
            if (!(r3 === r6)) { block = 554; continue; }
            r3 = r5[13];
            block = 616; continue;
          case 554:
            r8 = r4[10];
            r9 = r8.jsx;
            r4 = r4[5];
            r8 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r7;
            r4.children = r6;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 11;
            r5[r0] = r7;
            r0 = 12;
            r5[r0] = r6;
            r0 = 13;
            r5[r0] = r4;
            r3 = r4;
          case 616:
            return r3;
        }
      }
    }, env);
  }

  // F18747 · QueueDock
  function make18747(env) {
    return H.capture(function QueueDock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      r16 = env;
      r17 = H.scope(env);
      r8 = arg1;
      r12 = r8.items;
      r17[0] = r12;
      r9 = r8.running;
      r17[1] = r9;
      r9 = r8.api;
      r17[2] = r9;
      r9 = r8.sessionId;
      r17[3] = r9;
      r9 = r8.onAction;
      r17[4] = r9;
      r10 = r8.onError;
      r17[5] = r10;
      r2 = void 0;
      r17[6] = r2;
      r17[7] = r2;
      r17[8] = r2;
      r17[9] = r2;
      r17[10] = r2;
      r17[11] = r2;
      r17[12] = r2;
      r17[13] = r2;
      r17[14] = r2;
      r17[15] = r2;
      r17[16] = r2;
      r17[17] = r2;
      r17[18] = r2;
      r17[19] = r2;
      r17[20] = r2;
      r11 = r16[4];
      r8 = r11.useState;
      r5 = true;
      r8 = Reflect.apply(r8, r2, [r5]);
      r14 = r8;
      r9 = H.begin(r14);
      r8 = r14;
      step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
      r8 = r9;
      r5 = r8 === r2;
      r8 = void 0;
      if (!(r5)) {
        r8 = r13;
      }
      r17[6] = r8;
      r13 = void 0;
      if (!(r5)) {
        step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
        r15 = r9;
        r3 = r15 === r2;
        r13 = void 0;
        r5 = r3;
        if (!(r3)) {
          r13 = r14;
          r5 = r3;
        }
      }
      r17[7] = r13;
      if (!(r5)) {
        H.close(r9, false);
      }
      r9 = r11.useState;
      r5 = null;
      r9 = Reflect.apply(r9, r2, [r5]);
      r15 = r9;
      r13 = H.begin(r15);
      r9 = r15;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r9 = r13;
      r3 = r9 === r2;
      r9 = void 0;
      if (!(r3)) {
        r9 = r14;
      }
      r17[8] = r9;
      r14 = void 0;
      if (!(r3)) {
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r18 = r13;
        r4 = r18 === r2;
        r14 = void 0;
        r3 = r4;
        if (!(r4)) {
          r14 = r15;
          r3 = r4;
        }
      }
      r17[9] = r14;
      if (!(r3)) {
        H.close(r13, false);
      }
      r14 = r11.useState;
      r13 = "";
      r14 = Reflect.apply(r14, r2, [r13]);
      r15 = r14;
      r13 = H.begin(r15);
      r14 = r15;
      step = H.next(r13); if (step) { r18 = step.value; } else { r13 = r18 = void 0; };
      r14 = r13;
      r3 = r14 === r2;
      r14 = void 0;
      if (!(r3)) {
        r14 = r18;
      }
      r17[10] = r14;
      r14 = void 0;
      if (!(r3)) {
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r18 = r13;
        r4 = r18 === r2;
        r14 = void 0;
        r3 = r4;
        if (!(r4)) {
          r14 = r15;
          r3 = r4;
        }
      }
      r17[11] = r14;
      if (!(r3)) {
        H.close(r13, false);
      }
      r13 = r11.useState;
      r14 = Reflect.apply(r13, r2, [r5]);
      r15 = r14;
      r13 = H.begin(r15);
      r14 = r15;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r18 = r13;
      r3 = r18 === r2;
      r23 = void 0;
      if (!(r3)) {
        r23 = r14;
      }
      r17[12] = r23;
      r14 = void 0;
      if (!(r3)) {
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r18 = r13;
        r4 = r18 === r2;
        r14 = void 0;
        r3 = r4;
        if (!(r4)) {
          r14 = r15;
          r3 = r4;
        }
      }
      r17[13] = r14;
      if (!(r3)) {
        H.close(r13, false);
      }
      r30 = r16[0];
      r29 = r16[1];
      r13 = r29[14];
      r13 = Reflect.apply(r30, r2, [r13]);
      r13 = r13.useTheme;
      r13 = Reflect.apply(r13, r2, []);
      r32 = r13.colors;
      r17[14] = r32;
      r13 = r29[18];
      r13 = Reflect.apply(r30, r2, [r13]);
      r13 = r13.useT;
      r35 = Reflect.apply(r13, r2, []);
      r17[15] = r35;
      r13 = r29[19];
      r13 = Reflect.apply(r30, r2, [r13]);
      r13 = r13.useDialog;
      r13 = Reflect.apply(r13, r2, []);
      r13 = r13.confirm;
      r17[16] = r13;
      r13 = r29[20];
      r13 = Reflect.apply(r30, r2, [r13]);
      r13 = r13.useReduceMotionPreference;
      r21 = Reflect.apply(r13, r2, []);
      r20 = r16[5];
      r13 = r20.useWindowDimensions;
      r13 = Reflect.apply(r13, r2, []);
      r15 = r13.height;
      r13 = globalThis;
      r14 = H.globalValue("Math");
      r13 = r14.round;
      r3 = r16[12];
      r0 = r15 * r3;
      r26 = Reflect.apply(r13, r14, [r0]);
      r14 = r11.useMemo;
      r13 = [];
      r13[0] = r12;
      r12 = make29595(r17);
      r25 = Reflect.apply(r14, r2, [r12, r13]);
      r17[17] = r25;
      r14 = r11.useEffect;
      r12 = r25.length;
      r13 = [];
      r13[0] = r12;
      r13[1] = r8;
      r13[2] = r9;
      r13[3] = r25;
      r12 = make29596(r17);
      r12 = Reflect.apply(r14, r2, [r12, r13]);
      r12 = r11.useEffect;
      r11 = [];
      r11[0] = r10;
      r10 = r25.length;
      r11[1] = r10;
      r10 = make29597(r17);
      r10 = Reflect.apply(r12, r2, [r10, r11]);
      r10 = r25.length;
      r1 = 0;
      if (!(r10 === r1)) {
        r6 = !r8;
        if (r8) {
          r6 = r9 !== r5;
        }
        r9 = r25.length;
        r0 = 1;
        r4 = r9 === r0;
        if (!(r4)) {
          r4 = r6;
        }
        r9 = r25.length;
        r3 = r9 > r0;
        if (r3) {
          r3 = !r8;
        }
        r8 = H.scope(r17);
        r9 = r16[2];
        r11 = r9.default;
        r10 = make35382(r8);
        r10 = Reflect.apply(r11, r2, [r10]);
        r8[0] = r10;
        r8 = make35383(r8);
        r17[18] = r8;
        r8 = H.scope(r17);
        r8[0] = r2;
        r10 = r9.default;
        r9 = make35384(r8);
        r9 = Reflect.apply(r10, r2, [r9]);
        r8[0] = r9;
        r8 = make35385(r8);
        r17[19] = r8;
        r8 = make29598(r17);
        r17[20] = r8;
        r19 = r16[10];
        r10 = r19.jsx;
        r9 = r20.View;
        r8 = {style: null, children: null};
        r31 = r16[16];
        r11 = r31.dock;
        r8.style = r11;
        r13 = r19.jsxs;
        r12 = r20.View;
        r11 = {style: null, children: null};
        r15 = r31.panel;
        r14 = [];
        r14[0] = r15;
        r15 = {backgroundColor: null, borderColor: null};
        r18 = r32.menuBg;
        r15.backgroundColor = r18;
        r18 = r32.border;
        r15.borderColor = r18;
        r14[1] = r15;
        r11.style = r14;
        r14 = r25.length;
        r7 = r14 > r0;
        r15 = null;
        if (r7) {
          r22 = r19.jsxs;
          r14 = r16[3];
          r18 = r14.default;
          r14 = {style: null, disabled: null, onPress: null, children: null};
          r24 = r31.header;
          r14.style = r24;
          r7 = r23 !== r5;
          r14.disabled = r7;
          r23 = make29600(r17);
          r14.onPress = r23;
          r27 = r19.jsx;
          r24 = r20.View;
          r23 = {style: null, children: null};
          r28 = r31.lead;
          r23.style = r28;
          r34 = r19.jsx;
          r28 = r29[22];
          r28 = Reflect.apply(r30, r2, [r28]);
          r33 = r28.IconQueueOutline16;
          r28 = {size: 16, color: null};
          r36 = r32.textSecondary;
          r28.color = r36;
          r28 = Reflect.apply(r34, r2, [r33, r28]);
          r23.children = r28;
          r24 = Reflect.apply(r27, r2, [r24, r23]);
          r23 = [];
          r23[0] = r24;
          r28 = r19.jsx;
          r24 = r16[9];
          r27 = r24.default;
          r24 = {style: null, children: null};
          r34 = r31.headCount;
          r33 = [];
          r33[0] = r34;
          r34 = {color: null};
          r36 = r32.text;
          r34.color = r36;
          r33[1] = r34;
          r24.style = r33;
          r34 = {count: null};
          r33 = r25.length;
          r34.count = r33;
          r33 = "chat.queue.count";
          r33 = Reflect.apply(r35, r2, [r33, r34]);
          r24.children = r33;
          r24 = Reflect.apply(r28, r2, [r27, r24]);
          r23[1] = r24;
          r28 = r19.jsx;
          r24 = r29[23];
          r24 = Reflect.apply(r30, r2, [r24]);
          r27 = r24.SpringRotate;
          r0 = 180;
          if (r6) {
            r0 = 0;
          }
          r24 = {degrees: null, style: null, children: null};
          r24.degrees = r0;
          r31 = r31.chevron;
          r24.style = r31;
          r31 = r19.jsx;
          r29 = r29[22];
          r29 = Reflect.apply(r30, r2, [r29]);
          r30 = r29.IconChevronDownOutline14;
          r29 = {size: 14, color: null};
          r32 = r32.textSecondary;
          r29.color = r32;
          r29 = Reflect.apply(r31, r2, [r30, r29]);
          r24.children = r29;
          r24 = Reflect.apply(r28, r2, [r27, r24]);
          r23[2] = r24;
          r14.children = r23;
          r15 = Reflect.apply(r22, r2, [r18, r14]);
        }
        r14 = [];
        r14[0] = r15;
        r15 = null;
        if (r4) {
          r24 = make29599(r17);
          r18 = r19.jsx;
          r16 = r16[8];
          r17 = r16.default;
          r16 = {open: true, fade: null, children: null};
          r4 = false;
          r4 = r21 === r4;
          r16.fade = r4;
          r22 = r19.jsx;
          if (!(r3)) {
            r21 = r19.Fragment;
            r19 = {children: null};
            r23 = r25.map;
            r23 = Reflect.apply(r23, r25, [r24]);
            r19.children = r23;
            r19 = Reflect.apply(r22, r2, [r21, r19]);
          } else {
            r21 = r20.ScrollView;
            r20 = {style: null, nestedScrollEnabled: true, showsVerticalScrollIndicator: false, children: null};
            r23 = {maxHeight: null};
            r23.maxHeight = r26;
            r20.style = r23;
            r23 = r25.map;
            r23 = Reflect.apply(r23, r25, [r24]);
            r20.children = r23;
            r19 = Reflect.apply(r22, r2, [r21, r20]);
          }
          r16.children = r19;
          r15 = Reflect.apply(r18, r2, [r17, r16]);
        }
        r14[1] = r15;
        r11.children = r14;
        r11 = Reflect.apply(r13, r2, [r12, r11]);
        r8.children = r11;
        r8 = Reflect.apply(r10, r2, [r9, r8]);
        return r8;
      }
      return r5;
    }, env);
  }

  // F29589
  function make29589(env) {
    return H.capture(function fn29589(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = r2.type;
      r1 = "text";
      r1 = r3 === r1;
      if (r1) {
        r3 = r2.text;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r1 = r2.text;
      }
      return r1;
    }, env);
  }

  // F29590
  function make29590(env) {
    return H.capture(function fn29590(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_stripPhotoCaptionLines = value4.stripPhotoCaptionLines;
      const get_text = arg1.text;
      return get_stripPhotoCaptionLines(get_text);
    }, env);
  }

  // F29591
  function make29591(env) {
    return H.capture(function fn29591(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F29592
  function make29592(env) {
    return H.capture(function fn29592(arg1) {
      const get_type = arg1.type;
      return get_type === "image";
    }, env);
  }

  // F29593
  function make29593(env) {
    return H.capture(function fn29593(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r2 = r3.type;
      r1 = "file";
      r1 = r2 === r1;
      if (r1) {
        r4 = r3.attachment;
        r2 = null;
        if (r4) {
          r4 = r3.attachment;
          r2 = null;
          if (!(!(typeof r4 === "object"))) {
            r2 = r3.attachment;
          }
        }
        r3 = r2;
        if (r3) {
          r3 = r2.name;
        }
        r2 = "";
        if (!(!(typeof r3 === "string"))) {
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F29594
  function make29594(env) {
    return H.capture(function fn29594(arg1) {
      const get_type = arg1.type;
      return get_type === "text";
    }, env);
  }

  // F29595
  function make29595(env) {
    return H.capture(function fn29595() {
      const value = env[0];
      const get_filter = value.filter;
      const value2 = make35380(void 0);
      return Reflect.apply(get_filter, value, [value2]);
    }, env);
  }

  // F29596
  function make29596(env) {
    return H.capture(function fn29596() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r6 = r3[17];
      r4 = r6.length;
      r0 = 0;
      if (!(!(r4 === r0))) {
        r4 = r3[6];
        if (!(r4)) {
          r4 = r3[7];
          r2 = true;
          r1 = void 0;
          r4 = Reflect.apply(r4, r1, [r2]);
        }
      }
      r4 = r3[8];
      r2 = null;
      if (!(r4 === r2)) {
        r5 = r6.some;
        r4 = make35381(r3);
        r4 = Reflect.apply(r5, r6, [r4]);
        if (!(r4)) {
          r3 = r3[9];
          r1 = void 0;
          r3 = Reflect.apply(r3, r1, [r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29597
  function make29597(env) {
    return H.capture(function fn29597() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[17];
      r4 = r4.length;
      r0 = 0;
      if (!(!(r4 === r0))) {
        r3 = r3[5];
        r2 = null;
        if (!(r3 == r2)) {
          r1 = void 0;
          r3 = Reflect.apply(r3, r1, [r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29598 · saveEdit
  function make29598(env) {
    return H.capture(function saveEdit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = r1[8];
      r0 = null;
      if (!(r3 === r0)) {
        r4 = r1[10];
        r2 = r4.trim;
        r5 = Reflect.apply(r2, r4, []);
        r2 = "";
        if (!(r5 === r2)) {
          r2 = r1[18];
          r1 = {kind: "edit", content: null};
          r5 = {type: "text", text: null};
          r5.text = r4;
          r4 = [];
          r4[0] = r5;
          r1.content = r4;
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r3, r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29599 · renderRow
  function make29599(env) {
    return H.capture(function renderRow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52;
      r19 = env;
      r28 = H.scope(env);
      r7 = arg1;
      r28[0] = r7;
      r9 = r19[8];
      r8 = r7.id;
      r16 = env.p;
      r32 = r16[0];
      r31 = r16[1];
      r10 = r31[11];
      r2 = void 0;
      r10 = Reflect.apply(r32, r2, [r10]);
      r11 = r10.asBlocks;
      r12 = r7.message;
      r4 = null;
      r5 = r12 == r4;
      r10 = void 0;
      if (!(r5)) {
        r10 = r12.content;
      }
      r12 = Reflect.apply(r11, r2, [r10]);
      r10 = r12.length;
      r0 = 0;
      r23 = false;
      if (!(r10 === r0)) {
        r11 = r12.every;
        r10 = make29594(r2);
        r23 = Reflect.apply(r11, r12, [r10]);
      }
      r6 = r9 === r8;
      r34 = r19[12];
      r8 = r7.id;
      r9 = r31[21];
      r9 = Reflect.apply(r32, r2, [r9]);
      r9 = r9.isLocalQueuedItem;
      r18 = Reflect.apply(r9, r2, [r7]);
      r26 = r19[1];
      if (!(r6)) {
        r9 = r31[11];
        r9 = Reflect.apply(r32, r2, [r9]);
        r10 = r9.extractImages;
        r9 = r31[11];
        r9 = Reflect.apply(r32, r2, [r9]);
        r11 = r9.asBlocks;
        r12 = r7.message;
        r5 = r12 == r4;
        r9 = void 0;
        if (!(r5)) {
          r9 = r12.content;
        }
        r9 = Reflect.apply(r11, r2, [r9]);
        r9 = Reflect.apply(r10, r2, [r9]);
      } else {
        r9 = [];
      }
      r10 = r9.slice;
      r5 = r16[11];
      r27 = Reflect.apply(r10, r9, [r0, r5]);
      r11 = r9.length;
      r10 = r27.length;
      r40 = r11 - r10;
      r10 = r19[17];
      r10 = r10.length;
      r1 = 1;
      r3 = r10 === r1;
      if (r3) {
        r9 = r9.length;
        r3 = r9 === r0;
      }
      r17 = r16[10];
      r10 = r17.jsx;
      r36 = r16[5];
      r9 = r36.View;
      r13 = r16[16];
      if (!(r6)) {
        r12 = r13.row;
        r20 = r13;
      } else {
        r12 = r13.editingRow;
        r20 = r13;
      }
      r11 = arg2;
      r5 = r11 === r0;
      r11 = [];
      r11[0] = r12;
      r12 = !r5;
      if (!(r5)) {
        r14 = r20.rowDivider;
        r13 = [];
        r13[0] = r14;
        r14 = {borderTopColor: null};
        r15 = r19[14];
        r15 = r15.border;
        r14.borderTopColor = r15;
        r13[1] = r14;
        r12 = r13;
      }
      r5 = r34 === r8;
      r8 = {style: null, children: null};
      r11[1] = r12;
      r8.style = r11;
      r14 = r17.jsxs;
      r13 = r17.Fragment;
      r12 = {children: null};
      if (!(r6)) {
        r11 = r27.length;
        if (!(r11 > r0)) {
          r15 = null;
          if (r3) {
            r22 = r17.jsx;
            r21 = r36.View;
            r11 = {style: null, children: null};
            r24 = r20.lead;
            r11.style = r24;
            r29 = r17.jsx;
            r24 = r31[22];
            r24 = Reflect.apply(r32, r2, [r24]);
            r25 = r24.IconQueueOutline16;
            r24 = {size: 16, color: null};
            r30 = r19[14];
            r30 = r30.textSecondary;
            r24.color = r30;
            r24 = Reflect.apply(r29, r2, [r25, r24]);
            r11.children = r24;
            r15 = Reflect.apply(r22, r2, [r21, r11]);
          }
        } else {
          r22 = r17.jsxs;
          r21 = r36.View;
          r11 = {style: null, children: null};
          r24 = r20.attachments;
          r11.style = r24;
          r25 = r27.map;
          r24 = make35387(r19);
          r25 = Reflect.apply(r25, r27, [r24]);
          r24 = [];
          r24[0] = r25;
          r25 = null;
          if (!(!(r40 > r0))) {
            r30 = r17.jsx;
            r29 = r36.View;
            r27 = {style: null, children: null};
            r35 = r20.overflowThumb;
            r33 = [];
            r33[0] = r35;
            r35 = {backgroundColor: null};
            r41 = r19[14];
            r37 = r41.surface;
            r35.backgroundColor = r37;
            r33[1] = r35;
            r27.style = r33;
            r37 = r17.jsx;
            r33 = r16[9];
            r35 = r33.default;
            r33 = {style: null, children: null};
            r39 = r20.overflowText;
            r38 = [];
            r38[0] = r39;
            r39 = {color: null};
            r41 = r41.textMuted;
            r39.color = r41;
            r38[1] = r39;
            r33.style = r38;
            r38 = globalThis;
            r38 = H.globalValue("HermesInternal");
            r39 = r38.concat;
            r38 = "+";
            r38 = Reflect.apply(r39, r38, [r40]);
            r33.children = r38;
            r33 = Reflect.apply(r37, r2, [r35, r33]);
            r27.children = r33;
            r25 = Reflect.apply(r30, r2, [r29, r27]);
          }
          r24[1] = r25;
          r11.children = r24;
          r15 = Reflect.apply(r22, r2, [r21, r11]);
        }
        r11 = [];
        r11[0] = r15;
        r22 = r17.jsx;
        r15 = r16[9];
        r21 = r15.default;
        r15 = {style: null, numberOfLines: 1, children: null};
        r25 = r20.preview;
        r24 = [];
        r24[0] = r25;
        r25 = {color: null};
        r35 = r19[14];
        r27 = r35.text;
        r25.color = r27;
        r24[1] = r25;
        r15.style = r24;
        r24 = r16[14];
        r30 = r19[15];
        r29 = Reflect.apply(r24, r2, [r7, r30]);
        r27 = r29.replace;
        r25 = " ";
        r24 = new RegExp("\\s*\\n\\s*", "g");
        r24 = Reflect.apply(r27, r29, [r24, r25]);
        r15.children = r24;
        r15 = Reflect.apply(r22, r2, [r21, r15]);
        r11[1] = r15;
        r15 = null;
        if (!(r18)) {
          r15 = null;
          if (r26) {
            r22 = r17.jsxs;
            r21 = r36.View;
            r18 = {style: null, children: null};
            r24 = r20.actions;
            r18.style = r24;
            r24 = null;
            if (r23) {
              r27 = r17.jsx;
              r23 = r16[3];
              r25 = r23.default;
              r23 = {style: null, hitSlop: null, disabled: null, accessibilityLabel: null, onPress: null, children: null};
              r29 = r20.action;
              r23.style = r29;
              r29 = r16[13];
              r23.hitSlop = r29;
              r3 = r34 !== r4;
              r23.disabled = r3;
              r29 = "common.edit";
              r29 = Reflect.apply(r30, r2, [r29]);
              r23.accessibilityLabel = r29;
              r29 = make35388(r28);
              r23.onPress = r29;
              r37 = r17.jsx;
              r29 = r31[22];
              r29 = Reflect.apply(r32, r2, [r29]);
              r33 = r29.IconEditOutline16;
              r29 = {size: 14, color: null};
              r38 = r35.textSecondary;
              r29.color = r38;
              r29 = Reflect.apply(r37, r2, [r33, r29]);
              r23.children = r29;
              r24 = Reflect.apply(r27, r2, [r25, r23]);
            }
            r23 = [];
            r23[0] = r24;
            r33 = r17.jsx;
            r25 = r16[3];
            r27 = r25.default;
            r24 = {style: null, hitSlop: null, disabled: null, accessibilityLabel: null, onPress: null, children: null};
            r29 = r20.action;
            r24.style = r29;
            r29 = r16[13];
            r24.hitSlop = r29;
            r3 = r34 !== r4;
            r24.disabled = r3;
            r37 = "common.delete";
            r37 = Reflect.apply(r30, r2, [r37]);
            r24.accessibilityLabel = r37;
            r37 = make35389(r28);
            r24.onPress = r37;
            r39 = r17.jsx;
            r37 = r31[22];
            r37 = Reflect.apply(r32, r2, [r37]);
            r38 = r37.IconTrashOutline16;
            r37 = {size: 14, color: null};
            r40 = r35.textSecondary;
            r37.color = r40;
            r37 = Reflect.apply(r39, r2, [r38, r37]);
            r24.children = r37;
            r24 = Reflect.apply(r33, r2, [r27, r24]);
            r23[1] = r24;
            r24 = null;
            if (r26) {
              r27 = r17.jsx;
              r26 = r25.default;
              r25 = {style: null, hitSlop: null, disabled: null, accessibilityLabel: null, onPress: null, children: null};
              r33 = r20.action;
              r25.style = r33;
              r25.hitSlop = r29;
              r25.disabled = r3;
              r29 = "chat.composer.steer";
              r29 = Reflect.apply(r30, r2, [r29]);
              r25.accessibilityLabel = r29;
              r28 = make35390(r28);
              r25.onPress = r28;
              r33 = r17.jsx;
              if (!(r5)) {
                r28 = r31[22];
                r28 = Reflect.apply(r32, r2, [r28]);
                r29 = r28.IconSendArrow;
                r28 = {size: 14, color: null};
                r30 = r35.textSecondary;
                r28.color = r30;
                r28 = Reflect.apply(r33, r2, [r29, r28]);
              } else {
                r30 = r36.ActivityIndicator;
                r29 = {size: "small", color: null};
                r35 = r35.accent;
                r29.color = r35;
                r28 = Reflect.apply(r33, r2, [r30, r29]);
              }
              r25.children = r28;
              r24 = Reflect.apply(r27, r2, [r26, r25]);
            }
            r23[2] = r24;
            r18.children = r23;
            r15 = Reflect.apply(r22, r2, [r21, r18]);
          }
        }
        r11[2] = r15;
        r12.children = r11;
        r11 = Reflect.apply(r14, r2, [r13, r12]);
      } else {
        r21 = r17.jsxs;
        r18 = r36.View;
        r15 = {style: null, children: null};
        r22 = r20.editHeader;
        r15.style = r22;
        r25 = r17.jsx;
        r22 = r31[22];
        r22 = Reflect.apply(r32, r2, [r22]);
        r24 = r22.IconQueueOutline16;
        r23 = {size: 14, color: null};
        r22 = r19[14];
        r26 = r22.textSecondary;
        r23.color = r26;
        r24 = Reflect.apply(r25, r2, [r24, r23]);
        r23 = [];
        r23[0] = r24;
        r26 = r17.jsxs;
        r25 = r36.View;
        r24 = {style: null, children: null};
        r27 = r20.editActions;
        r24.style = r27;
        r30 = r17.jsx;
        r28 = r16[3];
        r29 = r28.default;
        r27 = {style: null, hitSlop: null, disabled: null, onPress: null, accessibilityLabel: null, children: null};
        r33 = r20.action;
        r27.style = r33;
        r33 = r16[13];
        r27.hitSlop = r33;
        r4 = r34 !== r4;
        r3 = r4;
        if (!(r3)) {
          r35 = r19[10];
          r34 = r35.trim;
          r34 = Reflect.apply(r34, r35, []);
          r3 = !r34;
        }
        r27.disabled = r3;
        r34 = r19[20];
        r27.onPress = r34;
        r34 = r19[15];
        r35 = "common.save";
        r35 = Reflect.apply(r34, r2, [r35]);
        r27.accessibilityLabel = r35;
        r38 = r17.jsx;
        if (!(r5)) {
          r35 = r31[22];
          r35 = Reflect.apply(r32, r2, [r35]);
          r37 = r35.IconCheckOutline16;
          r35 = {size: 14, color: null};
          r39 = r22.accent;
          r35.color = r39;
          r35 = Reflect.apply(r38, r2, [r37, r35]);
        } else {
          r37 = r36.ActivityIndicator;
          r36 = {size: "small", color: null};
          r39 = r22.accent;
          r36.color = r39;
          r35 = Reflect.apply(r38, r2, [r37, r36]);
        }
        r27.children = r35;
        r29 = Reflect.apply(r30, r2, [r29, r27]);
        r27 = [];
        r27[0] = r29;
        r30 = r17.jsx;
        r29 = r28.default;
        r28 = {style: null, hitSlop: null, disabled: null, onPress: null, accessibilityLabel: null, children: null};
        r35 = r20.action;
        r28.style = r35;
        r28.hitSlop = r33;
        r28.disabled = r4;
        r33 = make35386(r19);
        r28.onPress = r33;
        r33 = "common.cancel";
        r33 = Reflect.apply(r34, r2, [r33]);
        r28.accessibilityLabel = r33;
        r33 = r17.jsx;
        r31 = r31[22];
        r31 = Reflect.apply(r32, r2, [r31]);
        r32 = r31.IconCloseOutline16;
        r31 = {size: 14, color: null};
        r34 = r22.textMuted;
        r31.color = r34;
        r31 = Reflect.apply(r33, r2, [r32, r31]);
        r28.children = r31;
        r28 = Reflect.apply(r30, r2, [r29, r28]);
        r27[1] = r28;
        r24.children = r27;
        r24 = Reflect.apply(r26, r2, [r25, r24]);
        r23[1] = r24;
        r15.children = r23;
        r18 = Reflect.apply(r21, r2, [r18, r15]);
        r15 = [];
        r15[0] = r18;
        r18 = r17.jsx;
        r16 = r16[7];
        r17 = r16.default;
        r16 = {style: null, value: null, onChangeText: null, autoFocus: true, autoCapitalize: "none", multiline: true, textAlignVertical: "top"};
        r21 = r20.editor;
        r20 = [];
        r20[0] = r21;
        r21 = {color: null, borderColor: null};
        r23 = r22.text;
        r21.color = r23;
        r22 = r22.border;
        r21.borderColor = r22;
        r20[1] = r21;
        r16.style = r20;
        r20 = r19[10];
        r16.value = r20;
        r19 = r19[11];
        r16.onChangeText = r19;
        r16 = Reflect.apply(r18, r2, [r17, r16]);
        r15[1] = r16;
        r12.children = r15;
        r11 = Reflect.apply(r14, r2, [r13, r12]);
      }
      r8.children = r11;
      r7 = r7.id;
      r7 = Reflect.apply(r10, r2, [r9, r8, r7]);
      return r7;
    }, env);
  }

  // F29600 · onPress
  function make29600(env) {
    return H.capture(function onPress() {
      const value = env[7];
      const value2 = make35391(void 0);
      return value(value2);
    }, env);
  }

  // F35380
  function make35380(env) {
    return H.capture(function fn35380(arg1) {
      const get_placement = arg1.placement;
      return get_placement === "queued";
    }, env);
  }

  // F35381
  function make35381(env) {
    return H.capture(function fn35381(arg1) {
      const get_id = arg1.id;
      const value = env[8];
      return get_id === value;
    }, env);
  }

  // F35382
  function make35382(env) {
    return H.capture(function fn35382(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37920(scope));
    }, env);
  }

  // F35383 · run
  function make35383(env) {
    return H.capture(function run(arg1, arg2) {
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

  // F35384
  function make35384(env) {
    return H.capture(function fn35384(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make37921(scope));
    }, env);
  }

  // F35385 · confirmRemove
  function make35385(env) {
    return H.capture(function confirmRemove(arg1) {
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

  // F35386 · onPress
  function make35386(env) {
    return H.capture(function onPress() {
      const value = env[9];
      return value(null);
    }, env);
  }

  // F35387
  function make35387(env) {
    return H.capture(function fn35387(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r1 = arg1;
      r2 = env.p;
      r3 = r2[10];
      r4 = r3.jsx;
      r3 = r2[15];
      r2 = {image: null, api: null, sessionId: null};
      r2.image = r1;
      r6 = r5[2];
      r2.api = r6;
      r5 = r5[3];
      r2.sessionId = r5;
      r8 = r1.attachmentId;
      r0 = null;
      if (!(!(r8 == r0))) {
        r8 = r1.mediaType;
      }
      r7 = arg2;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r6 = r1.concat;
      r5 = ":";
      r1 = "";
      r1 = Reflect.apply(r6, r1, [r8, r5, r7]);
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F35388 · onPress
  function make35388(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[11];
      const value2 = env.p.p;
      const value3 = value2[14];
      const value4 = env[0];
      const value5 = get_p[15];
      const value6 = value3(value4, value5);
      value(value6);
      const value7 = get_p[9];
      const get_id = value4.id;
      value7(get_id);
      return void 0;
    }, env);
  }

  // F35389 · onPress
  function make35389(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[19];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id);
    }, env);
  }

  // F35390 · onPress
  function make35390(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[18];
      const value2 = env[0];
      const get_id = value2.id;
      const value3 = {kind: "steer"};
      return value(get_id, value3);
    }, env);
  }

  // F35391
  function make35391(env) {
    return H.capture(function fn35391(arg1) {
      return !arg1;
    }, env);
  }

  // F37920 · ?anon_0_
  function make37920(env) {
    return H.capture(function fn37920(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 632; continue; }
              r0 = arg2;
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = env.p;
              r14 = r15.p;
              r13 = null;
              r12 = "chat.queue.editFailed";
              r11 = "chat.queue.deleteFailed";
              r10 = "chat.queue.steerFailed";
              r9 = "remove";
              r8 = "edit";
              if (r18 === r7) { block = 598; continue; }
            case 75:
              handler = 550;
              r2 = r4;
              r1[7] = r4;
              r18 = r1[6];
              if (r17 === r18) { block = 404; continue; }
              if (r5 === r18) { block = 374; continue; }
              if (r4 === r18) { block = 204; continue; }
              if (r3 === r5) { block = 195; continue; }
              if (r3 === r4) { block = 155; continue; }
              r18 = r1[2];
              r18 = r18[0];
              r18 = r18.kind;
              if (!(r18 === r8)) { block = 146; continue; }
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[9];
              r18 = Reflect.apply(r18, r16, [r13]);
            case 146:
              handler = 550;
              r1[5] = r5;
              block = 334; continue;
            case 155:
              handler = 550;
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[13];
              r18 = Reflect.apply(r18, r16, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 195:
              handler = 550;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 204:
              handler = 550;
              r18 = r1[2];
              r1[5] = r5;
              r18 = r18[0];
              r18 = r18.kind;
              if (r18 === r8) { block = 280; continue; }
              r18 = r1[2];
              r18 = r18[0];
              r18 = r18.kind;
              if (r18 === r9) { block = 261; continue; }
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[15];
              r20 = Reflect.apply(r18, r16, [r10]);
              block = 278; continue;
            case 261:
              handler = 550;
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[15];
              r20 = Reflect.apply(r18, r16, [r11]);
            case 278:
              handler = 550;
              block = 297; continue;
            case 280:
              handler = 550;
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[15];
              r20 = Reflect.apply(r18, r16, [r12]);
            case 297:
              handler = 550;
              r19 = r1[2];
              r18 = r1[3];
              r19[1] = r20;
              r18 = r18.p;
              r19 = r18[5];
              if (r19 == r13) { block = 334; continue; }
              r18 = r1[2];
              r18 = r18[1];
              r18 = Reflect.apply(r19, r16, [r18]);
            case 334:
              handler = 550;
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[13];
              r18 = Reflect.apply(r18, r16, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 374:
              handler = 550;
              r19 = r1[3];
              r18 = r1[4];
              r6 = r18;
              r1[5] = r17;
              r19 = r19.p;
              r19 = r19[13];
              r19 = Reflect.apply(r19, r16, [r13]);
              throw r18;
            case 404:
              handler = 550;
              if (r3 === r5) { block = 541; continue; }
              if (r3 === r4) { block = 522; continue; }
              r1[3] = r15;
              r18 = H.scope(null);
              r1[2] = r18;
              r20 = r1[0];
              r19 = r1[1];
              r18[0] = r19;
              r18[1] = r16;
              r18 = r14[12];
              if (!(r18 === r13)) { block = 503; continue; }
              r18 = r14[13];
              r18 = Reflect.apply(r18, r16, [r20]);
              r1[5] = r4;
              r18 = r14[4];
              r19 = Reflect.apply(r18, r16, [r20, r19]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 503:
              handler = 550;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 522:
              handler = 550;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 541:
              handler = 550;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 550:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[4] = r18;
              r18 = r1[5];
              if (r17 === r18) { block = 589; continue; }
              if (r5 === r18) { block = 580; continue; }
              r1[6] = r4;
              block = 75; continue;
            case 580:
              handler = -1;
              r1[6] = r5;
              block = 75; continue;
            case 589:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 598:
              handler = -1;
              if (r3 === r5) { block = 630; continue; }
              if (r3 === r4) { block = 618; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 618:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 630:
              handler = -1;
              throw r0;
            case 632:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37921 · ?anon_0_
  function make37921(env) {
    return H.capture(function fn37921(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 475; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 438; continue; }
              handler = 427;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 233; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 125; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 427;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 102:
              handler = 427;
              if (r3 === r5) { block = 224; continue; }
              if (r3 === r4) { block = 205; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              if (r8) { block = 144; continue; }
            case 125:
              handler = 427;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 144:
              handler = 427;
              r8 = r1[2];
              r8 = r8.p;
              r10 = r8[18];
              r9 = r7[0];
              r8 = void 0;
              r7 = {kind: "remove"};
              r7 = Reflect.apply(r10, r8, [r9, r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 205:
              handler = 427;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 224:
              handler = 427;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 233:
              handler = 427;
              r5 = 1;
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 399; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r9 = void 0;
              r8[1] = r9;
              r10 = r7.p;
              r8 = r10[12];
              r7 = null;
              if (!(r8 === r7)) { block = 380; continue; }
              r8 = r10[16];
              r7 = {title: null, confirmText: null, cancelText: null, destructive: true};
              r11 = r10[15];
              r10 = "common.delete";
              r12 = Reflect.apply(r11, r9, [r10]);
              r7.title = r12;
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.confirmText = r10;
              r10 = "common.cancel";
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.cancelText = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 380:
              handler = 427;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 399:
              handler = 427;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 418:
              handler = 427;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 427:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 438:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 473; continue; }
              if (r3 === r4) { block = 461; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 461:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 473:
              handler = -1;
              throw r0;
            case 475:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2907(void 0);
};
