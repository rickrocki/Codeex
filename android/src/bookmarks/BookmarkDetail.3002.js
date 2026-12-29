// Metro 3002 · BookmarkDetail
module.exports = function(H) {
  // F3003
  function make3003(env) {
    return H.capture(function module3002(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make19153(scope);
      scope[13] = make19154(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BookmarkDetail = make19155(scope);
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
      const value21 = dependencies[0];
      const imported14 = metroRequire(value21);
      const get_default7 = imported14.default;
      const value22 = dependencies[9];
      const imported15 = metroRequire(value22);
      const value23 = Reflect.apply(get_default7, imported14, [imported15]);
      scope[9] = value23;
      const value24 = dependencies[0];
      const imported16 = metroRequire(value24);
      const get_default8 = imported16.default;
      const value25 = dependencies[10];
      const imported17 = metroRequire(value25);
      const value26 = Reflect.apply(get_default8, imported16, [imported17]);
      scope[10] = value26;
      const value27 = dependencies[11];
      const imported18 = metroRequire(value27);
      scope[11] = imported18;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value28 = {content: null, meta: null, body: null, caption: null, actions: null, asset: null, image: null};
      const value29 = {padding: 12, gap: 12};
      value28.content = value29;
      const value30 = {borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 10, gap: 4};
      value28.meta = value30;
      const value31 = {fontSize: 14, lineHeight: 20};
      value28.body = value31;
      const value32 = {fontSize: 12, lineHeight: 18};
      value28.caption = value32;
      const value33 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8};
      value28.actions = value33;
      const value34 = {borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 10, gap: 4};
      value28.asset = value34;
      const value35 = {width: 240, height: 160, maxWidth: "100%"};
      value28.image = value35;
      const value36 = Reflect.apply(get_create, get_StyleSheet, [value28]);
      scope[14] = value36;
      return void 0;
    }, env);
  }

  // F19153 · isBookmarkSvg
  function make19153(env) {
    return H.capture(function isBookmarkSvg(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = arg1;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[12];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.deliverableKindOf;
      r3 = r2.name;
      r4 = Reflect.apply(r4, r0, [r3]);
      r3 = "svg";
      r0 = r4 === r3;
      if (!(r0)) {
        r4 = r2.mediaType;
        r3 = r4.split;
        r2 = ";";
        r2 = Reflect.apply(r3, r4, [r2]);
        r3 = r2[0];
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r3.toLowerCase;
        r3 = Reflect.apply(r2, r3, []);
        r2 = "image/svg+xml";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F19154 · isBookmarkImage
  function make19154(env) {
    return H.capture(function isBookmarkImage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r5 = arg2;
      r7 = r3[0];
      r6 = r3[1];
      r3 = r6[12];
      r1 = void 0;
      r3 = Reflect.apply(r7, r1, [r3]);
      r4 = r3.deliverableKindOf;
      r3 = r5.name;
      r4 = Reflect.apply(r4, r1, [r3]);
      r3 = "svg";
      r0 = r4 === r3;
      if (!(r0)) {
        r8 = r5.mediaType;
        r4 = r8.split;
        r3 = ";";
        r3 = Reflect.apply(r4, r8, [r3]);
        r4 = r3[0];
        r3 = r4.trim;
        r4 = Reflect.apply(r3, r4, []);
        r3 = r4.toLowerCase;
        r4 = Reflect.apply(r3, r4, []);
        r3 = "image/svg+xml";
        r0 = r4 === r3;
      }
      r3 = !r0;
      if (!(r0)) {
        r9 = r5.mediaType;
        r8 = r9.startsWith;
        r4 = "image/";
        r4 = Reflect.apply(r8, r9, [r4]);
        if (!(r4)) {
          r6 = r6[12];
          r6 = Reflect.apply(r7, r1, [r6]);
          r6 = r6.deliverableKindOf;
          r5 = r5.name;
          r6 = Reflect.apply(r6, r1, [r5]);
          r5 = "image";
          r4 = r6 === r5;
        }
        if (!(r4)) {
          r5 = arg1;
          r6 = r5.kind;
          r5 = "image";
          r4 = r6 === r5;
        }
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F19155 · BookmarkDetail
  function make19155(env) {
    return H.capture(function BookmarkDetail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var step;
      r16 = env;
      r14 = H.scope(env);
      r5 = arg1;
      r10 = r5.entry;
      r14[0] = r10;
      r6 = r5.onBack;
      r14[1] = r6;
      r5 = r5.onDelete;
      r14[2] = r5;
      r0 = void 0;
      r14[3] = r0;
      r14[4] = r0;
      r14[5] = r0;
      r14[6] = r0;
      r14[7] = r0;
      r14[8] = r0;
      r14[9] = r0;
      r14[10] = r0;
      r14[11] = r0;
      r14[12] = r0;
      r14[13] = r0;
      r14[14] = r0;
      r14[15] = r0;
      r14[16] = r0;
      r14[17] = r0;
      r14[18] = r0;
      r14[19] = r0;
      r14[20] = r0;
      r14[21] = r0;
      r12 = r16[0];
      r11 = r16[1];
      r5 = r11[13];
      r5 = Reflect.apply(r12, r0, [r5]);
      r5 = r5.useT;
      r29 = Reflect.apply(r5, r0, []);
      r14[3] = r29;
      r5 = r11[14];
      r5 = Reflect.apply(r12, r0, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r0, []);
      r33 = r5.colors;
      r14[4] = r33;
      r5 = r16[3];
      r6 = r5.useState;
      r4 = false;
      r7 = Reflect.apply(r6, r0, [r4]);
      r8 = r7;
      r6 = H.begin(r8);
      r7 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r9 = r6;
      r2 = r9 === r0;
      r15 = void 0;
      if (!(r2)) {
        r15 = r7;
      }
      r14[5] = r15;
      r7 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r1 = r9 === r0;
        r7 = void 0;
        r2 = r1;
        if (!(r1)) {
          r7 = r8;
          r2 = r1;
        }
      }
      r14[6] = r7;
      if (!(r2)) {
        H.close(r6, false);
      }
      r6 = r5.useState;
      r2 = null;
      r7 = Reflect.apply(r6, r0, [r2]);
      r8 = r7;
      r6 = H.begin(r8);
      r7 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r9 = r6;
      r1 = r9 === r0;
      r18 = void 0;
      if (!(r1)) {
        r18 = r7;
      }
      r14[7] = r18;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r0;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r14[8] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = r5.useState;
      r7 = Reflect.apply(r6, r0, [r2]);
      r8 = r7;
      r6 = H.begin(r8);
      r7 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r9 = r6;
      r1 = r9 === r0;
      r27 = void 0;
      if (!(r1)) {
        r27 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r0;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r14[9] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r5.useState;
      r6 = "bookmarks.error.assetUnavailable";
      r7 = Reflect.apply(r7, r0, [r6]);
      r8 = r7;
      r6 = H.begin(r8);
      r7 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r9 = r6;
      r1 = r9 === r0;
      r28 = void 0;
      if (!(r1)) {
        r28 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r0;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r14[10] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = r5.useState;
      r7 = Reflect.apply(r6, r0, [r4]);
      r8 = r7;
      r6 = H.begin(r8);
      r7 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r9 = r6;
      r1 = r9 === r0;
      r39 = void 0;
      if (!(r1)) {
        r39 = r7;
      }
      r14[11] = r39;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r0;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r14[12] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = r5.useState;
      r7 = Reflect.apply(r6, r0, [r2]);
      r8 = r7;
      r6 = H.begin(r8);
      r7 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r9 = r6;
      r1 = r9 === r0;
      r19 = void 0;
      if (!(r1)) {
        r19 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r0;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r14[13] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = r5.useRef;
      r6 = Reflect.apply(r6, r0, [r4]);
      r14[14] = r6;
      r6 = r5.useRef;
      r4 = true;
      r6 = Reflect.apply(r6, r0, [r4]);
      r14[15] = r6;
      r8 = r5.useEffect;
      r7 = [];
      r6 = make30247(r14);
      r6 = Reflect.apply(r8, r0, [r6, r7]);
      r8 = r5.useMemo;
      r7 = [];
      r7[0] = r10;
      r6 = make30248(r14);
      r31 = Reflect.apply(r8, r0, [r6, r7]);
      r14[16] = r31;
      r8 = r5.useMemo;
      r7 = [];
      r7[0] = r10;
      r6 = make30249(r14);
      r6 = Reflect.apply(r8, r0, [r6, r7]);
      r14[17] = r6;
      r6 = r11[16];
      r6 = Reflect.apply(r12, r0, [r6]);
      r7 = r6.useHardwareBack;
      r6 = make30250(r14);
      r6 = Reflect.apply(r7, r0, [r6]);
      r7 = r5.useMemo;
      r6 = [];
      r6[0] = r10;
      r5 = make30251(r14);
      r5 = Reflect.apply(r7, r0, [r5, r6]);
      r14[18] = r5;
      r5 = H.scope(r14);
      r5[0] = r0;
      r6 = r16[2];
      r8 = r6.default;
      r7 = make35774(r5);
      r7 = Reflect.apply(r8, r0, [r7]);
      r5[0] = r7;
      r5 = make35775(r5);
      r14[19] = r5;
      r5 = H.scope(r14);
      r5[0] = r0;
      r8 = r6.default;
      r7 = make35776(r5);
      r7 = Reflect.apply(r8, r0, [r7]);
      r5[0] = r7;
      r5 = make35777(r5);
      r14[20] = r5;
      r5 = H.scope(r14);
      r5[0] = r0;
      r7 = r6.default;
      r6 = make35778(r5);
      r6 = Reflect.apply(r7, r0, [r6]);
      r5[0] = r6;
      r5 = make35779(r5);
      r14[21] = r5;
      r13 = r16[11];
      r7 = r13.jsxs;
      r5 = r16[7];
      r6 = r5.default;
      r8 = r10.title;
      if (!(r8)) {
        r5 = "bookmarks.detail";
        r8 = Reflect.apply(r29, r0, [r5]);
      }
      r5 = {title: null, onBack: null, right: null, children: null};
      r5.title = r8;
      r8 = make30252(r14);
      r5.onBack = r8;
      r17 = r13.jsx;
      r36 = r16[6];
      r9 = r36.default;
      r8 = {compact: true, variant: "text", title: null, disabled: null, onPress: null};
      r20 = "bookmarks.edit";
      r20 = Reflect.apply(r29, r0, [r20]);
      r8.title = r20;
      r4 = r18 !== r2;
      r18 = r4;
      if (!(r4)) {
        r18 = r39;
      }
      r8.disabled = r18;
      r18 = make30253(r14);
      r8.onPress = r18;
      r8 = Reflect.apply(r17, r0, [r9, r8]);
      r5.right = r8;
      r17 = r13.jsx;
      r8 = r11[23];
      r8 = Reflect.apply(r12, r0, [r8]);
      r9 = r8.ChatImageGroupProvider;
      r8 = {group: null, children: null};
      r18 = make30254(r14);
      r8.group = r18;
      r21 = r13.jsxs;
      r25 = r16[4];
      r20 = r25.ScrollView;
      r18 = {showsVerticalScrollIndicator: false, contentContainerStyle: null, keyboardShouldPersistTaps: "handled", children: null};
      r30 = r16[14];
      r22 = r30.content;
      r18.contentContainerStyle = r22;
      r26 = r13.jsxs;
      r23 = r25.View;
      r22 = {style: null, children: null};
      r32 = r30.meta;
      r24 = [];
      r24[0] = r32;
      r32 = {backgroundColor: null};
      r34 = r33.surface;
      r32.backgroundColor = r34;
      r24[1] = r32;
      r22.style = r24;
      r35 = r13.jsxs;
      r24 = r16[5];
      r34 = r24.default;
      r32 = {style: null, children: null};
      r38 = r30.caption;
      r37 = [];
      r37[0] = r38;
      r38 = {color: null};
      r40 = r33.textMuted;
      r38.color = r40;
      r37[1] = r38;
      r32.style = r37;
      r41 = r10.kind;
      if (!(!(r41 == r2))) {
        r41 = "text";
      }
      r38 = globalThis;
      r37 = H.globalValue("HermesInternal");
      r40 = r37.concat;
      r37 = "bookmarks.kind.";
      r37 = Reflect.apply(r40, r37, [r41]);
      r40 = Reflect.apply(r29, r0, [r37]);
      r37 = [];
      r37[0] = r40;
      r41 = " · ";
      r37[1] = r41;
      r40 = r11[24];
      r40 = Reflect.apply(r12, r0, [r40]);
      r42 = r40.bookmarkStamp;
      r40 = r10.createdAt;
      r40 = Reflect.apply(r42, r0, [r40]);
      r37[2] = r40;
      r32.children = r37;
      r34 = Reflect.apply(r35, r0, [r34, r32]);
      r32 = [];
      r32[0] = r34;
      r37 = r13.jsx;
      r35 = r24.default;
      r34 = {style: null, children: null};
      r42 = r30.caption;
      r40 = [];
      r40[0] = r42;
      r42 = {color: null};
      r43 = r33.textSecondary;
      r42.color = r43;
      r40[1] = r42;
      r34.style = r40;
      r40 = r10.sessionTitle;
      if (!(r40)) {
        r42 = "sessions.untitled";
        r40 = Reflect.apply(r29, r0, [r42]);
      }
      r34.children = r40;
      r34 = Reflect.apply(r37, r0, [r35, r34]);
      r32[1] = r34;
      r37 = r13.jsx;
      r35 = r24.default;
      r34 = {style: null, children: null};
      r42 = r30.caption;
      r40 = [];
      r40[0] = r42;
      r42 = {color: null};
      r43 = r33.textMuted;
      r42.color = r43;
      r40[1] = r42;
      r34.style = r40;
      r40 = r10.deviceName;
      if (!(r40)) {
        r40 = r10.deviceId;
      }
      r42 = [];
      r42[0] = r40;
      r44 = r10.role;
      r40 = "localAgentChat.branch.roleAssistant";
      r43 = "user";
      if (!(!(r44 === r43))) {
        r40 = "localAgentChat.branch.roleUser";
      }
      r40 = Reflect.apply(r29, r0, [r40]);
      r42[1] = r40;
      r40 = r42.filter;
      r38 = H.globalValue("Boolean");
      r40 = Reflect.apply(r40, r42, [r38]);
      r38 = r40.join;
      r38 = Reflect.apply(r38, r40, [r41]);
      r34.children = r38;
      r34 = Reflect.apply(r37, r0, [r35, r34]);
      r32[2] = r34;
      r35 = r10.legacyExcerpt;
      r34 = null;
      if (r35) {
        r38 = r13.jsx;
        r37 = r24.default;
        r35 = {style: null, children: null};
        r41 = r30.caption;
        r40 = [];
        r40[0] = r41;
        r41 = {color: null};
        r42 = r33.textMuted;
        r41.color = r42;
        r40[1] = r41;
        r35.style = r40;
        r40 = "bookmarks.legacyExcerpt";
        r40 = Reflect.apply(r29, r0, [r40]);
        r35.children = r40;
        r34 = Reflect.apply(r38, r0, [r37, r35]);
      }
      r32[3] = r34;
      r35 = r10.note;
      r34 = null;
      if (r35) {
        r38 = r13.jsx;
        r37 = r24.default;
        r35 = {selectable: true, style: null, children: null};
        r41 = r30.body;
        r40 = [];
        r40[0] = r41;
        r41 = {color: null};
        r42 = r33.text;
        r41.color = r42;
        r40[1] = r41;
        r35.style = r40;
        r40 = r10.note;
        r35.children = r40;
        r34 = Reflect.apply(r38, r0, [r37, r35]);
      }
      r32[4] = r34;
      r34 = r10.tags;
      r1 = r34 == r2;
      r35 = void 0;
      if (!(r1)) {
        r35 = r34.length;
      }
      r34 = null;
      if (r35) {
        r38 = r13.jsx;
        r37 = r24.default;
        r35 = {selectable: true, style: null, children: null};
        r41 = r30.caption;
        r40 = [];
        r40[0] = r41;
        r41 = {color: null};
        r42 = r33.textSecondary;
        r41.color = r42;
        r40[1] = r41;
        r35.style = r40;
        r42 = r10.tags;
        r41 = r42.map;
        r40 = make30255(r0);
        r42 = Reflect.apply(r41, r42, [r40]);
        r41 = r42.join;
        r40 = " ";
        r40 = Reflect.apply(r41, r42, [r40]);
        r35.children = r40;
        r34 = Reflect.apply(r38, r0, [r37, r35]);
      }
      r32[5] = r34;
      r37 = r13.jsx;
      r35 = r25.View;
      r34 = {style: null, children: null};
      r38 = r30.actions;
      r34.style = r38;
      r41 = r13.jsx;
      r40 = r36.default;
      r38 = {compact: true, variant: "danger", title: null, disabled: null, onPress: null};
      r42 = "bookmarks.delete";
      r42 = Reflect.apply(r29, r0, [r42]);
      r38.title = r42;
      r42 = r4;
      if (!(r42)) {
        r42 = r39;
      }
      r38.disabled = r42;
      r42 = make30256(r14);
      r38.onPress = r42;
      r38 = Reflect.apply(r41, r0, [r40, r38]);
      r34.children = r38;
      r34 = Reflect.apply(r37, r0, [r35, r34]);
      r32[6] = r34;
      r22.children = r32;
      r23 = Reflect.apply(r26, r0, [r23, r22]);
      r22 = [];
      r22[0] = r23;
      r23 = null;
      if (r31) {
        r32 = r13.jsxs;
        r26 = r25.View;
        r25 = {style: null, children: null};
        r34 = r30.actions;
        r25.style = r34;
        r37 = r13.jsx;
        r35 = r36.default;
        r34 = {compact: true, variant: "text", title: null, onPress: null};
        r38 = "bookmarks.copy";
        r38 = Reflect.apply(r29, r0, [r38]);
        r34.title = r38;
        r38 = make30257(r14);
        r34.onPress = r38;
        r35 = Reflect.apply(r37, r0, [r35, r34]);
        r34 = [];
        r34[0] = r35;
        r35 = r11[17];
        r35 = Reflect.apply(r12, r0, [r35]);
        r35 = r35.canShareTextToOtherApp;
        r37 = Reflect.apply(r35, r0, []);
        r35 = null;
        if (r37) {
          r38 = r13.jsx;
          r37 = r36.default;
          r36 = {compact: true, variant: "text", title: null, loading: null, disabled: null, onPress: null};
          r40 = "bookmarks.share";
          r40 = Reflect.apply(r29, r0, [r40]);
          r36.title = r40;
          r36.loading = r39;
          r36.disabled = r4;
          r39 = make30258(r14);
          r36.onPress = r39;
          r35 = Reflect.apply(r38, r0, [r37, r36]);
        }
        r34[1] = r35;
        r25.children = r34;
        r23 = Reflect.apply(r32, r0, [r26, r25]);
      }
      r22[1] = r23;
      r23 = null;
      if (r31) {
        r26 = r10.format;
        r25 = "markdown";
        if (!(r26 === r25)) {
          r26 = r13.jsx;
          r25 = r24.default;
          r24 = {selectable: true, style: null, children: null};
          r32 = r30.body;
          r30 = [];
          r30[0] = r32;
          r32 = {color: null};
          r33 = r33.text;
          r32.color = r33;
          r30[1] = r32;
          r24.style = r30;
          r24.children = r31;
          r24 = Reflect.apply(r26, r0, [r25, r24]);
        } else {
          r30 = r13.jsx;
          r25 = r16[8];
          r26 = r25.default;
          r25 = {children: null};
          r25.children = r31;
          r24 = Reflect.apply(r30, r0, [r26, r25]);
        }
        r23 = r24;
      }
      r22[2] = r23;
      r25 = r10.assets;
      if (!(!(r25 == r2))) {
        r25 = [];
      }
      r24 = r25.map;
      r23 = make30259(r14);
      r23 = Reflect.apply(r24, r25, [r23]);
      r22[3] = r23;
      r23 = null;
      if (r27) {
        r26 = r13.jsx;
        r24 = r11[26];
        r24 = Reflect.apply(r12, r0, [r24]);
        r25 = r24.FailureView;
        r24 = {size: "block", title: null, message: null};
        r28 = Reflect.apply(r29, r0, [r28]);
        r24.title = r28;
        r24.message = r27;
        r23 = Reflect.apply(r26, r0, [r25, r24]);
      }
      r22[4] = r23;
      r18.children = r22;
      r18 = Reflect.apply(r21, r0, [r20, r18]);
      r8.children = r18;
      r9 = Reflect.apply(r17, r0, [r9, r8]);
      r8 = [];
      r8[0] = r9;
      r9 = null;
      if (r19) {
        r18 = r13.jsx;
        r16 = r16[10];
        r17 = r16.default;
        r16 = {uri: null, accessibilityLabel: null, onClose: null};
        r20 = r19.uri;
        r16.uri = r20;
        r19 = r19.label;
        r16.accessibilityLabel = r19;
        r19 = make30260(r14);
        r16.onClose = r19;
        r9 = Reflect.apply(r18, r0, [r17, r16]);
      }
      r8[1] = r9;
      r9 = null;
      if (r15) {
        r13 = r13.jsx;
        r11 = r11[27];
        r11 = Reflect.apply(r12, r0, [r11]);
        r12 = r11.BookmarkEditor;
        r11 = {entry: null, onClose: null};
        r11.entry = r10;
        r14 = make30261(r14);
        r11.onClose = r14;
        r10 = r10.id;
        r9 = Reflect.apply(r13, r0, [r12, r11, r10]);
      }
      r8[2] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      return r5;
    }, env);
  }

  // F30247
  function make30247(env) {
    return H.capture(function fn30247() {
      const value = env[15];
      value.current = true;
      return make35772(env);
    }, env);
  }

  // F30248
  function make30248(env) {
    return H.capture(function fn30248() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_bookmarkTextForDisplay = value4.bookmarkTextForDisplay;
      const value5 = env[0];
      return get_bookmarkTextForDisplay(value5);
    }, env);
  }

  // F30249
  function make30249(env) {
    return H.capture(function fn30249() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_bookmarkTextForSharing = value4.bookmarkTextForSharing;
      const value5 = env[0];
      return get_bookmarkTextForSharing(value5);
    }, env);
  }

  // F30250
  function make30250(env) {
    return H.capture(function fn30250() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[14];
      r2 = r2.current;
      if (!(r2)) {
        r2 = r1[5];
        if (!(r2)) {
          r1 = r1[1];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30251
  function make30251(env) {
    return H.capture(function fn30251() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[0];
      r3 = r2.assets;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = [];
      }
      r2 = r3.filter;
      r1 = make35773(r1);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.map;
      r1 = env.p;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[15];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.bookmarkAssetUriFor;
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F30252 · onBack
  function make30252(env) {
    return H.capture(function onBack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[14];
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

  // F30253 · onPress
  function make30253(env) {
    return H.capture(function onPress() {
      const value = env[6];
      return value(true);
    }, env);
  }

  // F30254 · group
  function make30254(env) {
    return H.capture(function group() {
      return env[18];
    }, env);
  }

  // F30255
  function make30255(env) {
    return H.capture(function fn30255(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "#", [arg1]);
    }, env);
  }

  // F30256 · onPress
  function make30256(env) {
    return H.capture(function onPress() {
      const value = env[2];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F30257 · onPress
  function make30257(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[4];
      const get_Clipboard = value.Clipboard;
      const get_setString = get_Clipboard.setString;
      const value2 = env[17];
      Reflect.apply(get_setString, get_Clipboard, [value2]);
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[20];
      const value6 = value3(value5);
      const get_showToast = value6.showToast;
      const value7 = {text: null};
      const value8 = env[3];
      const value9 = value8("bookmarks.copied");
      value7.text = value9;
      get_showToast(value7);
      return void 0;
    }, env);
  }

  // F30258 · onPress
  function make30258(env) {
    return H.capture(function onPress() {
      const value = env[19];
      value();
      return void 0;
    }, env);
  }

  // F30259
  function make30259(env) {
    return H.capture(function fn30259(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      r12 = env;
      r23 = H.scope(env);
      r3 = arg1;
      r23[0] = r3;
      r20 = env.p;
      r10 = r20[11];
      r6 = r10.jsxs;
      r11 = r20[4];
      r5 = r11.View;
      r4 = {style: null, children: null};
      r13 = r20[14];
      r8 = r13.asset;
      r7 = [];
      r7[0] = r8;
      r8 = {backgroundColor: null};
      r15 = r12[4];
      r9 = r15.surface;
      r8.backgroundColor = r9;
      r7[1] = r8;
      r4.style = r7;
      r17 = r10.jsxs;
      r16 = r11.Pressable;
      r7 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, disabled: null, children: null};
      r8 = make35780(r23);
      r7.onPress = r8;
      r8 = r3.name;
      r7.accessibilityLabel = r8;
      r14 = r12[7];
      r8 = null;
      r24 = r14 !== r8;
      r9 = r24;
      if (!(r24)) {
        r9 = r12[11];
      }
      r7.disabled = r9;
      r22 = r12[0];
      r21 = r20[0];
      r19 = r20[1];
      r9 = r19[12];
      r0 = void 0;
      r9 = Reflect.apply(r21, r0, [r9]);
      r18 = r9.deliverableKindOf;
      r9 = r3.name;
      r18 = Reflect.apply(r18, r0, [r9]);
      r9 = "svg";
      r1 = r18 === r9;
      if (!(r1)) {
        r25 = r3.mediaType;
        r18 = r25.split;
        r9 = ";";
        r9 = Reflect.apply(r18, r25, [r9]);
        r18 = r9[0];
        r9 = r18.trim;
        r18 = Reflect.apply(r9, r18, []);
        r9 = r18.toLowerCase;
        r18 = Reflect.apply(r9, r18, []);
        r9 = "image/svg+xml";
        r1 = r18 === r9;
      }
      r18 = !r1;
      if (!(r1)) {
        r26 = r3.mediaType;
        r25 = r26.startsWith;
        r9 = "image/";
        r9 = Reflect.apply(r25, r26, [r9]);
        if (!(r9)) {
          r25 = r19[12];
          r25 = Reflect.apply(r21, r0, [r25]);
          r26 = r25.deliverableKindOf;
          r25 = r3.name;
          r26 = Reflect.apply(r26, r0, [r25]);
          r25 = "image";
          r9 = r26 === r25;
        }
        if (!(r9)) {
          r25 = r22.kind;
          r22 = "image";
          r9 = r25 === r22;
        }
        r18 = r9;
      }
      r9 = null;
      if (r18) {
        r25 = r10.jsx;
        r18 = r20[9];
        r22 = r18.default;
        r18 = {uri: null, accessibilityLabel: null, style: null, resizeMode: "contain"};
        r26 = r19[15];
        r26 = Reflect.apply(r21, r0, [r26]);
        r26 = r26.bookmarkAssetUriFor;
        r26 = Reflect.apply(r26, r0, [r3]);
        r18.uri = r26;
        r26 = r3.name;
        r18.accessibilityLabel = r26;
        r26 = r13.image;
        r18.style = r26;
        r9 = Reflect.apply(r25, r0, [r22, r18]);
      }
      r18 = [];
      r18[0] = r9;
      r26 = r10.jsx;
      r9 = r20[5];
      r25 = r9.default;
      r22 = {style: null, children: null};
      r28 = r13.body;
      r27 = [];
      r27[0] = r28;
      r28 = {color: null};
      r29 = r15.text;
      r28.color = r29;
      r27[1] = r28;
      r22.style = r27;
      r27 = r3.name;
      r22.children = r27;
      r22 = Reflect.apply(r26, r0, [r25, r22]);
      r18[1] = r22;
      r26 = r10.jsx;
      r25 = r9.default;
      r22 = {style: null, children: null};
      r28 = r13.caption;
      r27 = [];
      r27[0] = r28;
      r28 = {color: null};
      r29 = r15.textMuted;
      r28.color = r29;
      r27[1] = r28;
      r22.style = r27;
      r27 = r19[25];
      r27 = Reflect.apply(r21, r0, [r27]);
      r28 = r27.formatDeliverableSize;
      r27 = r3.size;
      r27 = Reflect.apply(r28, r0, [r27]);
      r22.children = r27;
      r22 = Reflect.apply(r26, r0, [r25, r22]);
      r18[2] = r22;
      r7.children = r18;
      r16 = Reflect.apply(r17, r0, [r16, r7]);
      r7 = [];
      r7[0] = r16;
      r17 = r10.jsxs;
      r16 = r11.View;
      r11 = {style: null, children: null};
      r18 = r13.actions;
      r11.style = r18;
      r18 = r19[19];
      r18 = Reflect.apply(r21, r0, [r18]);
      r18 = r18.canSaveLocalFilesFromPath;
      r18 = Reflect.apply(r18, r0, []);
      r22 = null;
      if (r18) {
        r26 = r10.jsx;
        r18 = r20[6];
        r25 = r18.default;
        r18 = {compact: true, variant: "text", title: null, disabled: null, onPress: null};
        r28 = r12[3];
        r27 = "bookmarks.saveToPhone";
        r27 = Reflect.apply(r28, r0, [r27]);
        r18.title = r27;
        r27 = r24;
        if (!(r24)) {
          r27 = r12[11];
        }
        r18.disabled = r27;
        r27 = make35781(r23);
        r18.onPress = r27;
        r22 = Reflect.apply(r26, r0, [r25, r18]);
      }
      r18 = [];
      r18[0] = r22;
      r19 = r19[21];
      r19 = Reflect.apply(r21, r0, [r19]);
      r19 = r19.canShareFileToOtherApp;
      r21 = Reflect.apply(r19, r0, []);
      r19 = null;
      if (r21) {
        r22 = r10.jsx;
        r20 = r20[6];
        r21 = r20.default;
        r20 = {compact: true, variant: "text", title: null, disabled: null, onPress: null};
        r26 = r12[3];
        r25 = "bookmarks.share";
        r25 = Reflect.apply(r26, r0, [r25]);
        r20.title = r25;
        if (!(r24)) {
          r24 = r12[11];
        }
        r20.disabled = r24;
        r23 = make35782(r23);
        r20.onPress = r23;
        r19 = Reflect.apply(r22, r0, [r21, r20]);
      }
      r18[1] = r19;
      r11.children = r18;
      r11 = Reflect.apply(r17, r0, [r16, r11]);
      r7[1] = r11;
      r11 = r3.id;
      r8 = null;
      if (!(!(r14 === r11))) {
        r11 = r10.jsx;
        r10 = r9.default;
        r9 = {style: null, children: null};
        r14 = r13.caption;
        r13 = [];
        r13[0] = r14;
        r14 = {color: null};
        r15 = r15.textMuted;
        r14.color = r15;
        r13[1] = r14;
        r9.style = r13;
        r13 = r12[3];
        r12 = "bookmarks.loading";
        r12 = Reflect.apply(r13, r0, [r12]);
        r9.children = r12;
        r8 = Reflect.apply(r11, r0, [r10, r9]);
      }
      r7[2] = r8;
      r4.children = r7;
      r3 = r3.id;
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F30260 · onClose
  function make30260(env) {
    return H.capture(function onClose() {
      const value = env[13];
      return value(null);
    }, env);
  }

  // F30261 · onClose
  function make30261(env) {
    return H.capture(function onClose() {
      const value = env[6];
      return value(false);
    }, env);
  }

  // F35772
  function make35772(env) {
    return H.capture(function fn35772() {
      const value = env[15];
      value.current = false;
      return void 0;
    }, env);
  }

  // F35773
  function make35773(env) {
    return H.capture(function fn35773(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      r3 = env.p;
      r4 = env;
      r5 = r4[0];
      r8 = r3[0];
      r7 = r3[1];
      r3 = r7[12];
      r1 = void 0;
      r3 = Reflect.apply(r8, r1, [r3]);
      r4 = r3.deliverableKindOf;
      r3 = r6.name;
      r4 = Reflect.apply(r4, r1, [r3]);
      r3 = "svg";
      r0 = r4 === r3;
      if (!(r0)) {
        r9 = r6.mediaType;
        r4 = r9.split;
        r3 = ";";
        r3 = Reflect.apply(r4, r9, [r3]);
        r4 = r3[0];
        r3 = r4.trim;
        r4 = Reflect.apply(r3, r4, []);
        r3 = r4.toLowerCase;
        r4 = Reflect.apply(r3, r4, []);
        r3 = "image/svg+xml";
        r0 = r4 === r3;
      }
      r3 = !r0;
      if (!(r0)) {
        r10 = r6.mediaType;
        r9 = r10.startsWith;
        r4 = "image/";
        r4 = Reflect.apply(r9, r10, [r4]);
        if (!(r4)) {
          r7 = r7[12];
          r7 = Reflect.apply(r8, r1, [r7]);
          r7 = r7.deliverableKindOf;
          r6 = r6.name;
          r7 = Reflect.apply(r7, r1, [r6]);
          r6 = "image";
          r4 = r7 === r6;
        }
        if (!(r4)) {
          r6 = r5.kind;
          r5 = "image";
          r4 = r6 === r5;
        }
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F35774
  function make35774(env) {
    return H.capture(function fn35774() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38022(scope));
    }, env);
  }

  // F35775 · shareText
  function make35775(env) {
    return H.capture(function shareText() {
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

  // F35776
  function make35776(env) {
    return H.capture(function fn35776(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38023(scope));
    }, env);
  }

  // F35777 · transferAsset
  function make35777(env) {
    return H.capture(function transferAsset(arg1, arg2) {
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

  // F35778
  function make35778(env) {
    return H.capture(function fn35778(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38024(scope));
    }, env);
  }

  // F35779 · openAsset
  function make35779(env) {
    return H.capture(function openAsset(arg1) {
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

  // F35780 · onPress
  function make35780(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[21];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F35781 · onPress
  function make35781(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[20];
      const value2 = env[0];
      value(value2, "save");
      return void 0;
    }, env);
  }

  // F35782 · onPress
  function make35782(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[20];
      const value2 = env[0];
      value(value2, "share");
      return void 0;
    }, env);
  }

  // F38022 · ?anon_0_
  function make38022(env) {
    return H.capture(function fn38022() {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 704; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = true;
              r13 = void 0;
              r12 = null;
              r11 = "bookmarks.error.share";
              r10 = env.p;
              r9 = r10.p;
              r8 = false;
              if (r16 === r7) { block = 670; continue; }
            case 63:
              handler = 622;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 419; continue; }
              if (r5 === r16) { block = 359; continue; }
              if (r4 === r16) { block = 188; continue; }
              if (r3 === r5) { block = 179; continue; }
              if (r3 === r4) { block = 109; continue; }
              r1[3] = r5;
              block = 289; continue;
            case 109:
              handler = 622;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r17 = r16[14];
              r17.current = r8;
              r16 = r16[15];
              r16 = r16.current;
              if (!r16) { block = 160; continue; }
              r16 = r1[1];
              r16 = r16.p;
              r16 = r16[12];
              r16 = Reflect.apply(r16, r13, [r8]);
            case 160:
              handler = 622;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 179:
              handler = 622;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 188:
              handler = 622;
              r18 = r1[0];
              r16 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r5;
              r18[0] = r17;
              r16 = r16.p;
              r16 = r16[15];
              r16 = r16.current;
              if (!r16) { block = 289; continue; }
              r18 = r1[0];
              r19 = r1[1];
              r16 = r19.p;
              r17 = r16[9];
              r19 = r19.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[18];
              r19 = Reflect.apply(r20, r13, [r19]);
              r19 = r19.errMsg;
              r18 = r18[0];
              r16 = r16[3];
              r16 = Reflect.apply(r19, r13, [r18, r16]);
              r16 = Reflect.apply(r17, r13, [r16]);
            case 289:
              handler = 622;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r17 = r16[14];
              r17.current = r8;
              r16 = r16[15];
              r16 = r16.current;
              if (!r16) { block = 340; continue; }
              r16 = r1[1];
              r16 = r16.p;
              r16 = r16[12];
              r16 = Reflect.apply(r16, r13, [r8]);
            case 340:
              handler = 622;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 359:
              handler = 622;
              r17 = r1[1];
              r16 = r1[2];
              r6 = r16;
              r1[3] = r15;
              r17 = r17.p;
              r18 = r17[14];
              r18.current = r8;
              r17 = r17[15];
              r17 = r17.current;
              if (!r17) { block = 417; continue; }
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[12];
              r17 = Reflect.apply(r17, r13, [r8]);
            case 417:
              handler = 622;
              throw r16;
            case 419:
              handler = 622;
              if (r3 === r5) { block = 613; continue; }
              if (r3 === r4) { block = 594; continue; }
              r1[1] = r10;
              r16 = H.scope(null);
              r1[0] = r16;
              r16 = r9[14];
              r16 = r16.current;
              if (r16) { block = 575; continue; }
              r16 = r9[0];
              r16 = r16.text;
              if (!r16) { block = 575; continue; }
              r16 = r9[14];
              r16.current = r14;
              r16 = r9[12];
              r16 = Reflect.apply(r16, r13, [r14]);
              r16 = r9[9];
              r16 = Reflect.apply(r16, r13, [r12]);
              r16 = r9[10];
              r16 = Reflect.apply(r16, r13, [r11]);
              r1[3] = r4;
              r16 = r10.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[17];
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = r16.shareTextToOtherApp;
              r16 = r9[17];
              r17 = Reflect.apply(r17, r13, [r16]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 575:
              handler = 622;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 594:
              handler = 622;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 613:
              handler = 622;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 622:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 661; continue; }
              if (r5 === r16) { block = 652; continue; }
              r1[4] = r4;
              block = 63; continue;
            case 652:
              handler = -1;
              r1[4] = r5;
              block = 63; continue;
            case 661:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 670:
              handler = -1;
              if (r3 === r5) { block = 702; continue; }
              if (r3 === r4) { block = 690; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 690:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 702:
              handler = -1;
              throw r0;
            case 704:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38023 · ?anon_0_
  function make38023(env) {
    return H.capture(function fn38023(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 1031; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = void 0;
              r17 = 4;
              r16 = "bookmarks.error.save";
              r15 = true;
              r14 = null;
              r13 = "save";
              r12 = "bookmarks.error.share";
              r11 = env.p;
              r10 = r11.p;
              r9 = false;
              r8 = "bookmarks.fileSaved";
              if (r20 === r7) { block = 997; continue; }
            case 78:
              handler = 949;
              r2 = r4;
              r1[7] = r4;
              r20 = r1[6];
              if (r19 === r20) { block = 615; continue; }
              if (r5 === r20) { block = 555; continue; }
              if (r4 === r20) { block = 384; continue; }
              if (r7 === r20) { block = 204; continue; }
              if (r3 === r5) { block = 195; continue; }
              if (!(r3 === r4)) { block = 296; continue; }
              r1[5] = r19;
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[14];
              r21.current = r9;
              r20 = r20[15];
              r20 = r20.current;
              if (!r20) { block = 176; continue; }
              r20 = r1[3];
              r20 = r20.p;
              r20 = r20[8];
              r20 = Reflect.apply(r20, r18, [r14]);
            case 176:
              handler = 949;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 195:
              handler = 949;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 204:
              handler = 949;
              if (r3 === r5) { block = 375; continue; }
              if (r3 === r4) { block = 305; continue; }
              if (!r0) { block = 296; continue; }
              r20 = r1[3];
              r20 = r20.p;
              r20 = r20[15];
              r20 = r20.current;
              if (!r20) { block = 296; continue; }
              r22 = r1[3];
              r20 = r22.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[20];
              r20 = Reflect.apply(r21, r18, [r20]);
              r21 = r20.showToast;
              r20 = {text: null};
              r22 = r22.p;
              r22 = r22[3];
              r22 = Reflect.apply(r22, r18, [r8]);
              r20.text = r22;
              r20 = Reflect.apply(r21, r18, [r20]);
            case 296:
              handler = 949;
              r1[5] = r5;
              block = 485; continue;
            case 305:
              handler = 949;
              r1[5] = r19;
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[14];
              r21.current = r9;
              r20 = r20[15];
              r20 = r20.current;
              if (!r20) { block = 356; continue; }
              r20 = r1[3];
              r20 = r20.p;
              r20 = r20[8];
              r20 = Reflect.apply(r20, r18, [r14]);
            case 356:
              handler = 949;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 375:
              handler = 949;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 384:
              handler = 949;
              r22 = r1[2];
              r20 = r1[3];
              r21 = r1[4];
              r6 = r21;
              r1[5] = r5;
              r22[0] = r21;
              r20 = r20.p;
              r20 = r20[15];
              r20 = r20.current;
              if (!r20) { block = 485; continue; }
              r22 = r1[2];
              r23 = r1[3];
              r20 = r23.p;
              r21 = r20[9];
              r23 = r23.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[18];
              r23 = Reflect.apply(r24, r18, [r23]);
              r23 = r23.errMsg;
              r22 = r22[0];
              r20 = r20[3];
              r20 = Reflect.apply(r23, r18, [r22, r20]);
              r20 = Reflect.apply(r21, r18, [r20]);
            case 485:
              handler = 949;
              r1[5] = r19;
              r20 = r1[3];
              r20 = r20.p;
              r21 = r20[14];
              r21.current = r9;
              r20 = r20[15];
              r20 = r20.current;
              if (!r20) { block = 536; continue; }
              r20 = r1[3];
              r20 = r20.p;
              r20 = r20[8];
              r20 = Reflect.apply(r20, r18, [r14]);
            case 536:
              handler = 949;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 555:
              handler = 949;
              r21 = r1[3];
              r20 = r1[4];
              r6 = r20;
              r1[5] = r19;
              r21 = r21.p;
              r22 = r21[14];
              r22.current = r9;
              r21 = r21[15];
              r21 = r21.current;
              if (!r21) { block = 613; continue; }
              r21 = r1[3];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r18, [r14]);
            case 613:
              handler = 949;
              throw r20;
            case 615:
              handler = 949;
              if (r3 === r5) { block = 940; continue; }
              if (r3 === r4) { block = 921; continue; }
              r1[3] = r11;
              r20 = H.scope(null);
              r1[2] = r20;
              r23 = r1[0];
              r20 = r1[1];
              r21 = r10[14];
              r21 = r21.current;
              if (r21) { block = 902; continue; }
              r21 = r10[14];
              r21.current = r15;
              r22 = r10[8];
              r21 = r23.id;
              r21 = Reflect.apply(r22, r18, [r21]);
              r21 = r10[9];
              r21 = Reflect.apply(r21, r18, [r14]);
              r21 = r10[10];
              r24 = r20 === r13;
              r20 = r12;
              if (!r24) { block = 716; continue; }
              r20 = r16;
            case 716:
              handler = 949;
              r20 = Reflect.apply(r21, r18, [r20]);
              r1[5] = r4;
              r20 = r11.p.p;
              r22 = r20[0];
              r21 = r20[1];
              if (r24) { block = 821; continue; }
              r24 = r21[21];
              r24 = Reflect.apply(r22, r18, [r24]);
              r26 = r24.shareFileToOtherApp;
              r25 = r20[0];
              r24 = r20[1];
              r24 = r24[15];
              r24 = Reflect.apply(r25, r18, [r24]);
              r24 = r24.bookmarkAssetPathFor;
              r25 = Reflect.apply(r24, r18, [r23]);
              r24 = r23.name;
              r25 = Reflect.apply(r26, r18, [r25, r24]);
              r1[6] = r17;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 821:
              handler = 949;
              r21 = r21[19];
              r21 = Reflect.apply(r22, r18, [r21]);
              r22 = r21.saveLocalFileFromPath;
              r21 = r23.name;
              r24 = r20[0];
              r20 = r20[1];
              r20 = r20[15];
              r20 = Reflect.apply(r24, r18, [r20]);
              r20 = r20.bookmarkAssetPathFor;
              r20 = Reflect.apply(r20, r18, [r23]);
              r21 = Reflect.apply(r22, r18, [r21, r20]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 902:
              handler = 949;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 921:
              handler = 949;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 940:
              handler = 949;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 949:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[4] = r20;
              r20 = r1[5];
              if (r19 === r20) { block = 988; continue; }
              if (r5 === r20) { block = 979; continue; }
              r1[6] = r4;
              block = 78; continue;
            case 979:
              handler = -1;
              r1[6] = r5;
              block = 78; continue;
            case 988:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 997:
              handler = -1;
              if (r3 === r5) { block = 1029; continue; }
              if (r3 === r4) { block = 1017; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1017:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1029:
              handler = -1;
              throw r0;
            case 1031:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38024 · ?anon_0_
  function make38024(env) {
    return H.capture(function fn38024(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1338; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = void 0;
              r20 = "bookmarks.detail";
              r19 = "bookmarks.error.assetUnavailable";
              r18 = true;
              r17 = null;
              r16 = "open";
              r15 = "svg";
              r14 = "markdown";
              r13 = "file";
              r12 = env.p;
              r11 = r12.p;
              r10 = false;
              r9 = "unsupported";
              r8 = "image";
              if (r23 === r7) { block = 1304; continue; }
            case 91:
              handler = 1256;
              r2 = r4;
              r1[6] = r4;
              r23 = r1[5];
              if (r22 === r23) { block = 575; continue; }
              if (r5 === r23) { block = 515; continue; }
              if (r4 === r23) { block = 344; continue; }
              if (r3 === r5) { block = 335; continue; }
              if (r3 === r4) { block = 265; continue; }
              r23 = r1[1];
              r23[1] = r0;
              r23 = r23[1];
              r23 = r23.type;
              if (r23 === r8) { block = 203; continue; }
              r23 = r1[1];
              r23 = r23[1];
              r23 = r23.type;
              if (!(r23 === r9)) { block = 256; continue; }
              r23 = r1[2];
              r23 = r23.p;
              r24 = r23[9];
              r23 = r23[3];
              r23 = Reflect.apply(r23, r21, [r19]);
              r23 = Reflect.apply(r24, r21, [r23]);
              block = 256; continue;
            case 203:
              handler = 1256;
              r25 = r1[1];
              r23 = r1[2];
              r23 = r23.p;
              r24 = r23[13];
              r23 = {uri: null, label: null};
              r26 = r25[1];
              r26 = r26.uri;
              r23.uri = r26;
              r25 = r25[0];
              r25 = r25.name;
              r23.label = r25;
              r23 = Reflect.apply(r24, r21, [r23]);
            case 256:
              handler = 1256;
              r1[4] = r5;
              block = 445; continue;
            case 265:
              handler = 1256;
              r1[4] = r22;
              r23 = r1[2];
              r23 = r23.p;
              r24 = r23[14];
              r24.current = r10;
              r23 = r23[15];
              r23 = r23.current;
              if (!r23) { block = 316; continue; }
              r23 = r1[2];
              r23 = r23.p;
              r23 = r23[8];
              r23 = Reflect.apply(r23, r21, [r17]);
            case 316:
              handler = 1256;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 335:
              handler = 1256;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 344:
              handler = 1256;
              r25 = r1[1];
              r23 = r1[2];
              r24 = r1[3];
              r6 = r24;
              r1[4] = r5;
              r25[2] = r24;
              r23 = r23.p;
              r23 = r23[15];
              r23 = r23.current;
              if (!r23) { block = 445; continue; }
              r25 = r1[1];
              r26 = r1[2];
              r23 = r26.p;
              r24 = r23[9];
              r26 = r26.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[18];
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r26.errMsg;
              r25 = r25[2];
              r23 = r23[3];
              r23 = Reflect.apply(r26, r21, [r25, r23]);
              r23 = Reflect.apply(r24, r21, [r23]);
            case 445:
              handler = 1256;
              r1[4] = r22;
              r23 = r1[2];
              r23 = r23.p;
              r24 = r23[14];
              r24.current = r10;
              r23 = r23[15];
              r23 = r23.current;
              if (!r23) { block = 496; continue; }
              r23 = r1[2];
              r23 = r23.p;
              r23 = r23[8];
              r23 = Reflect.apply(r23, r21, [r17]);
            case 496:
              handler = 1256;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 515:
              handler = 1256;
              r24 = r1[2];
              r23 = r1[3];
              r6 = r23;
              r1[4] = r22;
              r24 = r24.p;
              r25 = r24[14];
              r25.current = r10;
              r24 = r24[15];
              r24 = r24.current;
              if (!r24) { block = 573; continue; }
              r24 = r1[2];
              r24 = r24.p;
              r24 = r24[8];
              r24 = Reflect.apply(r24, r21, [r17]);
            case 573:
              handler = 1256;
              throw r23;
            case 575:
              handler = 1256;
              if (r3 === r5) { block = 1247; continue; }
              if (r3 === r4) { block = 1228; continue; }
              r1[2] = r12;
              r23 = H.scope(null);
              r1[1] = r23;
              r26 = r1[0];
              r23[0] = r26;
              r23[1] = r21;
              r23 = r11[14];
              r23 = r23.current;
              if (r23) { block = 1209; continue; }
              r25 = r11[0];
              r23 = r25.kind;
              if (!(r23 === r13)) { block = 695; continue; }
              r23 = r25.format;
              if (!(r23 === r14)) { block = 695; continue; }
              r23 = r11[16];
              if (!r23) { block = 695; continue; }
              r27 = new RegExp("\\.(md|markdown)$", "iu");
              r24 = r27.test;
              r23 = r26.name;
              r23 = Reflect.apply(r24, r27, [r23]);
              if (r23) { block = 1148; continue; }
            case 695:
              handler = 1256;
              r27 = r12.p.p;
              r23 = r27[13];
              r23 = Reflect.apply(r23, r21, [r25, r26]);
              if (r23) { block = 1073; continue; }
              r23 = r27[12];
              r23 = Reflect.apply(r23, r21, [r26]);
              r24 = r15;
              if (r23) { block = 763; continue; }
              r28 = r27[0];
              r23 = r27[1];
              r23 = r23[12];
              r23 = Reflect.apply(r28, r21, [r23]);
              r28 = r23.deliverableKindOf;
              r23 = r26.name;
              r24 = Reflect.apply(r28, r21, [r23]);
            case 763:
              handler = 1256;
              r28 = r27[0];
              r23 = r27[1];
              r23 = r23[22];
              r23 = Reflect.apply(r28, r21, [r23]);
              r29 = r23.deliverableTooLargeError;
              r34 = r26.size;
              r33 = r11[3];
              r36 = void 0;
              r35 = r24;
              r32 = r16;
              r23 = Reflect.apply(r29, r36, [r35, r34, r33, r32]);
              if (r23) { block = 1031; continue; }
              r28 = r11[14];
              r28.current = r18;
              r29 = r11[8];
              r28 = r26.id;
              r28 = Reflect.apply(r29, r21, [r28]);
              r28 = r11[9];
              r28 = Reflect.apply(r28, r21, [r17]);
              r28 = r11[10];
              r28 = Reflect.apply(r28, r21, [r19]);
              r1[4] = r4;
              r29 = r27[0];
              r28 = r27[1];
              r28 = r28[22];
              r28 = Reflect.apply(r29, r21, [r28]);
              r30 = r28.openDeliverableFile;
              r29 = {name: null, kind: null};
              r28 = r26.name;
              r29.name = r28;
              r29.kind = r24;
              r28 = {uri: null, path: null, mediaType: null, byteLength: null};
              r31 = r27[0];
              r24 = r27[1];
              r24 = r24[15];
              r24 = Reflect.apply(r31, r21, [r24]);
              r24 = r24.bookmarkAssetUriFor;
              r24 = Reflect.apply(r24, r21, [r26]);
              r28.uri = r24;
              r31 = r27[0];
              r24 = r27[1];
              r24 = r24[15];
              r24 = Reflect.apply(r31, r21, [r24]);
              r24 = r24.bookmarkAssetPathFor;
              r24 = Reflect.apply(r24, r21, [r26]);
              r28.path = r24;
              r24 = r26.mediaType;
              r28.mediaType = r24;
              r24 = r26.size;
              r28.byteLength = r24;
              r24 = r11[3];
              r28 = Reflect.apply(r30, r21, [r29, r28, r24]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r28;
              return r24;
            case 1031:
              handler = 1256;
              r24 = r11[9];
              r23 = r23.message;
              r23 = Reflect.apply(r24, r21, [r23]);
              r23 = r11[10];
              r23 = Reflect.apply(r23, r21, [r19]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1073:
              handler = 1256;
              r24 = r11[13];
              r23 = {uri: null, label: null};
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[15];
              r27 = Reflect.apply(r28, r21, [r27]);
              r27 = r27.bookmarkAssetUriFor;
              r27 = Reflect.apply(r27, r21, [r26]);
              r23.uri = r27;
              r26 = r26.name;
              r23.label = r26;
              r23 = Reflect.apply(r24, r21, [r23]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1148:
              handler = 1256;
              r23 = r12.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[15];
              r23 = Reflect.apply(r24, r21, [r23]);
              r24 = r23.openBookmarkText;
              r23 = r11[3];
              r23 = Reflect.apply(r23, r21, [r20]);
              r23 = Reflect.apply(r24, r21, [r25, r23]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1209:
              handler = 1256;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1228:
              handler = 1256;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1247:
              handler = 1256;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1256:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[3] = r23;
              r23 = r1[4];
              if (r22 === r23) { block = 1295; continue; }
              if (r5 === r23) { block = 1286; continue; }
              r1[5] = r4;
              block = 91; continue;
            case 1286:
              handler = -1;
              r1[5] = r5;
              block = 91; continue;
            case 1295:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1304:
              handler = -1;
              if (r3 === r5) { block = 1336; continue; }
              if (r3 === r4) { block = 1324; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1324:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1336:
              handler = -1;
              throw r0;
            case 1338:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r35 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r35);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make3003(void 0);
};
