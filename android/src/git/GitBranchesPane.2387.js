// Metro 2387 · GitBranchesPane
module.exports = function(H) {
  // F2388
  function make2388(env) {
    return H.capture(function module2387(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make16529(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GitBranchesPane = make16528(scope);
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
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {content: null, currentCard: null, currentTop: null, currentName: null, currentBadge: null, currentBadgeText: null, tagRow: null, tag: null, tagText: null, currentCommit: null, createBlock: null, createRow: null, createInput: null, createButton: null, createText: null, nameError: null, pressed: null, row: null, rowGlyph: null, rowBody: null, name: null, meta: null, rowHint: null};
      const value17 = {paddingBottom: 24};
      value16.content = value17;
      const value18 = {marginHorizontal: 14, marginTop: 8, marginBottom: 6, borderWidth: null, borderRadius: 10, paddingHorizontal: 12, paddingTop: 10, paddingBottom: 9, gap: 7};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value18.borderWidth = get_hairlineWidth;
      value16.currentCard = value18;
      const value19 = {flexDirection: "row", alignItems: "center", gap: 6};
      value16.currentTop = value19;
      const value20 = {flexShrink: 1, minWidth: 0, fontSize: 14, fontWeight: "700", lineHeight: 19};
      value16.currentName = value20;
      const value21 = {paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4};
      value16.currentBadge = value21;
      const value22 = {fontSize: 10, fontWeight: "700", lineHeight: 14};
      value16.currentBadgeText = value22;
      const value23 = {flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 6};
      value16.tagRow = value23;
      const value24 = {maxWidth: "100%", borderWidth: null, borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value24.borderWidth = get_hairlineWidth2;
      value16.tag = value24;
      const value25 = {fontSize: 10.5, lineHeight: 14};
      value16.tagText = value25;
      const value26 = {fontSize: 11, lineHeight: 15};
      value16.currentCommit = value26;
      const value27 = {borderTopWidth: null, paddingHorizontal: 14, paddingVertical: 8, gap: 4};
      const get_StyleSheet4 = imported5.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value27.borderTopWidth = get_hairlineWidth3;
      value16.createBlock = value27;
      const value28 = {flexDirection: "row", alignItems: "center", gap: 8};
      value16.createRow = value28;
      const value29 = {flex: 1, minWidth: 0, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 7, fontSize: 13};
      value16.createInput = value29;
      const value30 = {paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8};
      value16.createButton = value30;
      const value31 = {fontSize: 12, fontWeight: "700"};
      value16.createText = value31;
      const value32 = {fontSize: 11, lineHeight: 15};
      value16.nameError = value32;
      const value33 = {opacity: 0.85};
      value16.pressed = value33;
      const value34 = {flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 14, paddingVertical: 9, borderTopWidth: null};
      const get_StyleSheet5 = imported5.StyleSheet;
      const get_hairlineWidth4 = get_StyleSheet5.hairlineWidth;
      value34.borderTopWidth = get_hairlineWidth4;
      value16.row = value34;
      const value35 = {width: 16, alignItems: "center"};
      value16.rowGlyph = value35;
      const value36 = {flex: 1, minWidth: 0, gap: 2};
      value16.rowBody = value36;
      const value37 = {fontSize: 13, lineHeight: 18, fontWeight: "600"};
      value16.name = value37;
      const value38 = {fontSize: 11, lineHeight: 15};
      value16.meta = value38;
      const value39 = {fontSize: 11, lineHeight: 15, fontWeight: "600"};
      value16.rowHint = value39;
      const value40 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[9] = value40;
      return void 0;
    }, env);
  }

  // F16528 · GitBranchesPane
  function make16528(env) {
    return H.capture(function GitBranchesPane(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, step;
      r9 = env;
      r14 = H.scope(env);
      r5 = arg1;
      r8 = r5.branches;
      r21 = r5.refreshing;
      r20 = r5.onRefresh;
      r6 = r5.onCheckout;
      r14[0] = r6;
      r6 = r5.onCreate;
      r14[1] = r6;
      r35 = r5.switching;
      r14[2] = r35;
      r1 = void 0;
      r14[3] = r1;
      r14[4] = r1;
      r14[5] = r1;
      r14[6] = r1;
      r14[7] = r1;
      r14[8] = r1;
      r14[9] = r1;
      r14[10] = r1;
      r14[11] = r1;
      r14[12] = r1;
      r14[13] = r1;
      r14[14] = r1;
      r12 = r9[0];
      r10 = r9[1];
      r5 = r10[8];
      r5 = Reflect.apply(r12, r1, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r1, []);
      r29 = r5.colors;
      r14[3] = r29;
      r5 = r10[9];
      r5 = Reflect.apply(r12, r1, [r5]);
      r5 = r5.useT;
      r15 = Reflect.apply(r5, r1, []);
      r5 = r9[3];
      r6 = r5.useState;
      r3 = false;
      r7 = Reflect.apply(r6, r1, [r3]);
      r11 = r7;
      r6 = H.begin(r11);
      r7 = r11;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r13 = r6;
      r2 = r13 === r1;
      r17 = void 0;
      if (!(r2)) {
        r17 = r7;
      }
      r7 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
        r13 = r6;
        r4 = r13 === r1;
        r7 = void 0;
        r2 = r4;
        if (!(r4)) {
          r7 = r11;
          r2 = r4;
        }
      }
      r14[4] = r7;
      if (!(r2)) {
        H.close(r6, false);
      }
      r6 = r5.useState;
      r7 = Reflect.apply(r6, r1, [r3]);
      r11 = r7;
      r6 = H.begin(r11);
      r7 = r11;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r13 = r6;
      r3 = r13 === r1;
      r31 = void 0;
      if (!(r3)) {
        r31 = r7;
      }
      r14[5] = r31;
      r7 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
        r13 = r6;
        r2 = r13 === r1;
        r7 = void 0;
        r3 = r2;
        if (!(r2)) {
          r7 = r11;
          r3 = r2;
        }
      }
      r14[6] = r7;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r5.useState;
      r3 = null;
      r7 = Reflect.apply(r6, r1, [r3]);
      r11 = r7;
      r6 = H.begin(r11);
      r7 = r11;
      step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
      r7 = r6;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r13;
      }
      r14[7] = r7;
      r7 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
        r13 = r6;
        r4 = r13 === r1;
        r7 = void 0;
        r2 = r4;
        if (!(r4)) {
          r7 = r11;
          r2 = r4;
        }
      }
      r14[8] = r7;
      if (!(r2)) {
        H.close(r6, false);
      }
      r7 = r5.useState;
      r6 = "";
      r11 = Reflect.apply(r7, r1, [r6]);
      r7 = r11;
      r6 = H.begin(r7);
      r11 = r7;
      step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
      r13 = r6;
      r2 = r13 === r1;
      r34 = void 0;
      if (!(r2)) {
        r34 = r11;
      }
      r14[9] = r34;
      r33 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r11 = r6;
        r4 = r11 === r1;
        r33 = void 0;
        r2 = r4;
        if (!(r4)) {
          r33 = r7;
          r2 = r4;
        }
      }
      r14[10] = r33;
      if (!(r2)) {
        H.close(r6, false);
      }
      r7 = r8.find;
      r6 = make27096(r1);
      r25 = Reflect.apply(r7, r8, [r6]);
      r7 = r8.filter;
      r6 = make27097(r1);
      r11 = Reflect.apply(r7, r8, [r6]);
      r7 = r11.sort;
      r6 = make27098(r1);
      r18 = Reflect.apply(r7, r11, [r6]);
      r7 = r8.filter;
      r6 = make27099(r1);
      r11 = Reflect.apply(r7, r8, [r6]);
      r6 = r10[10];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.gitBranchNameError;
      r26 = Reflect.apply(r6, r1, [r34, r15]);
      r14[11] = r26;
      r6 = r34.trim;
      r6 = Reflect.apply(r6, r34, []);
      r6 = r6.length;
      r0 = 0;
      r2 = r6 > r0;
      if (r2) {
        r2 = !r26;
      }
      r14[12] = r2;
      r7 = r5.useEffect;
      r6 = [];
      r6[0] = r35;
      r5 = make27100(r14);
      r5 = Reflect.apply(r7, r1, [r5, r6]);
      r5 = H.scope(r14);
      r5[0] = r1;
      r6 = r9[2];
      r7 = r6.default;
      r6 = make34072(r5);
      r6 = Reflect.apply(r7, r1, [r6]);
      r5[0] = r6;
      r30 = make34073(r5);
      r14[13] = r30;
      r5 = make27101(r14);
      r14[14] = r5;
      r13 = r9[7];
      r7 = r13.jsxs;
      r32 = r9[4];
      r6 = r32.ScrollView;
      r5 = {contentContainerStyle: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", refreshControl: null, children: null};
      r27 = r9[9];
      r8 = r27.content;
      r5.contentContainerStyle = r8;
      r19 = r13.jsx;
      r16 = r32.RefreshControl;
      r8 = {refreshing: null, onRefresh: null, tintColor: null, colors: null};
      r8.refreshing = r21;
      r8.onRefresh = r20;
      r20 = r29.textSecondary;
      r8.tintColor = r20;
      r21 = r29.textSecondary;
      r20 = [];
      r20[0] = r21;
      r8.colors = r20;
      r8 = Reflect.apply(r19, r1, [r16, r8]);
      r5.refreshControl = r8;
      r16 = null;
      if (r25) {
        r20 = r13.jsxs;
        r19 = r32.View;
        r8 = {style: null, children: null};
        r22 = r27.currentCard;
        r21 = [];
        r21[0] = r22;
        r22 = {backgroundColor: null, borderColor: null};
        r23 = r29.cardBg;
        r22.backgroundColor = r23;
        r23 = r29.border;
        r22.borderColor = r23;
        r21[1] = r22;
        r8.style = r21;
        r24 = r13.jsxs;
        r23 = r32.View;
        r21 = {style: null, children: null};
        r22 = r27.currentTop;
        r21.style = r22;
        r36 = r13.jsx;
        r22 = r10[11];
        r22 = Reflect.apply(r12, r1, [r22]);
        r28 = r22.IconBranchOutline16;
        r22 = {size: 14, color: null};
        r37 = r29.accent;
        r22.color = r37;
        r22 = Reflect.apply(r36, r1, [r28, r22]);
        r28 = [];
        r28[0] = r22;
        r38 = r13.jsx;
        r22 = r9[6];
        r37 = r22.default;
        r36 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
        r40 = r27.currentName;
        r39 = [];
        r39[0] = r40;
        r40 = {color: null};
        r41 = r29.text;
        r40.color = r41;
        r39[1] = r40;
        r36.style = r39;
        r39 = r25.name;
        r36.children = r39;
        r36 = Reflect.apply(r38, r1, [r37, r36]);
        r28[1] = r36;
        r38 = r13.jsx;
        r37 = r32.View;
        r36 = {style: null, children: null};
        r40 = r27.currentBadge;
        r39 = [];
        r39[0] = r40;
        r40 = {backgroundColor: null};
        r41 = r29.accent;
        r40.backgroundColor = r41;
        r39[1] = r40;
        r36.style = r39;
        r41 = r13.jsx;
        r40 = r22.default;
        r39 = {style: null, children: null};
        r43 = r27.currentBadgeText;
        r42 = [];
        r42[0] = r43;
        r43 = {color: null};
        r44 = r29.white;
        r43.color = r44;
        r42[1] = r43;
        r39.style = r42;
        r42 = "git.branch.current";
        r42 = Reflect.apply(r15, r1, [r42]);
        r39.children = r42;
        r39 = Reflect.apply(r41, r1, [r40, r39]);
        r36.children = r39;
        r36 = Reflect.apply(r38, r1, [r37, r36]);
        r28[2] = r36;
        r21.children = r28;
        r23 = Reflect.apply(r24, r1, [r23, r21]);
        r21 = [];
        r21[0] = r23;
        r28 = r13.jsxs;
        r24 = r32.View;
        r23 = {style: null, children: null};
        r36 = r27.tagRow;
        r23.style = r36;
        r38 = r13.jsx;
        r37 = r32.View;
        r36 = {style: null, children: null};
        r40 = r27.tag;
        r39 = [];
        r39[0] = r40;
        r40 = {borderColor: null};
        r41 = r29.border;
        r40.borderColor = r41;
        r39[1] = r40;
        r36.style = r39;
        r41 = r13.jsx;
        r40 = r22.default;
        r39 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
        r43 = r27.tagText;
        r42 = [];
        r42[0] = r43;
        r43 = {color: null};
        r44 = r29.textSecondary;
        r43.color = r44;
        r42[1] = r43;
        r39.style = r42;
        r42 = r25.upstream;
        if (!(r42)) {
          r42 = "git.branch.noUpstream";
          r42 = Reflect.apply(r15, r1, [r42]);
        } else {
          r44 = {name: null};
          r43 = r25.upstream;
          r44.name = r43;
          r43 = "git.branch.tracking";
          r42 = Reflect.apply(r15, r1, [r43, r44]);
        }
        r39.children = r42;
        r39 = Reflect.apply(r41, r1, [r40, r39]);
        r36.children = r39;
        r37 = Reflect.apply(r38, r1, [r37, r36]);
        r36 = [];
        r36[0] = r37;
        r38 = r25.ahead;
        r37 = null;
        if (r38) {
          r40 = r13.jsx;
          r39 = r32.View;
          r38 = {style: null, children: null};
          r42 = r27.tag;
          r41 = [];
          r41[0] = r42;
          r42 = {borderColor: null};
          r43 = r29.border;
          r42.borderColor = r43;
          r41[1] = r42;
          r38.style = r41;
          r43 = r13.jsx;
          r42 = r22.default;
          r41 = {style: null, children: null};
          r45 = r27.tagText;
          r44 = [];
          r44[0] = r45;
          r45 = {color: null};
          r46 = r29.success;
          r45.color = r46;
          r44[1] = r45;
          r41.style = r44;
          r46 = r25.ahead;
          r44 = globalThis;
          r44 = H.globalValue("HermesInternal");
          r45 = r44.concat;
          r44 = "↑ ";
          r44 = Reflect.apply(r45, r44, [r46]);
          r41.children = r44;
          r41 = Reflect.apply(r43, r1, [r42, r41]);
          r38.children = r41;
          r37 = Reflect.apply(r40, r1, [r39, r38]);
        }
        r36[1] = r37;
        r38 = r25.behind;
        r37 = null;
        if (r38) {
          r40 = r13.jsx;
          r39 = r32.View;
          r38 = {style: null, children: null};
          r42 = r27.tag;
          r41 = [];
          r41[0] = r42;
          r42 = {borderColor: null};
          r43 = r29.border;
          r42.borderColor = r43;
          r41[1] = r42;
          r38.style = r41;
          r43 = r13.jsx;
          r42 = r22.default;
          r41 = {style: null, children: null};
          r45 = r27.tagText;
          r44 = [];
          r44[0] = r45;
          r45 = {color: null};
          r46 = r29.warn;
          r45.color = r46;
          r44[1] = r45;
          r41.style = r44;
          r46 = r25.behind;
          r44 = globalThis;
          r44 = H.globalValue("HermesInternal");
          r45 = r44.concat;
          r44 = "↓ ";
          r44 = Reflect.apply(r45, r44, [r46]);
          r41.children = r44;
          r41 = Reflect.apply(r43, r1, [r42, r41]);
          r38.children = r41;
          r37 = Reflect.apply(r40, r1, [r39, r38]);
        }
        r36[2] = r37;
        r23.children = r36;
        r23 = Reflect.apply(r28, r1, [r24, r23]);
        r21[1] = r23;
        r24 = r13.jsx;
        r23 = r22.default;
        r22 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
        r36 = r27.currentCommit;
        r28 = [];
        r28[0] = r36;
        r36 = {color: null};
        r37 = r29.textMuted;
        r36.color = r37;
        r28[1] = r36;
        r22.style = r28;
        r25 = r25.lastCommitLabel;
        r22.children = r25;
        r22 = Reflect.apply(r24, r1, [r23, r22]);
        r21[2] = r22;
        r8.children = r21;
        r16 = Reflect.apply(r20, r1, [r19, r8]);
      }
      r8 = [];
      r8[0] = r16;
      r20 = r13.jsx;
      r16 = r10[12];
      r16 = Reflect.apply(r12, r1, [r16]);
      r19 = r16.GitSectionHeader;
      r16 = {title: null, count: null, action: null};
      r21 = "git.section.otherLocal";
      r21 = Reflect.apply(r15, r1, [r21]);
      r16.title = r21;
      r22 = r18.filter;
      r21 = make27102(r1);
      r21 = Reflect.apply(r22, r18, [r21]);
      r21 = r21.length;
      r16.count = r21;
      r23 = r13.jsx;
      r21 = r10[12];
      r21 = Reflect.apply(r12, r1, [r21]);
      r22 = r21.GitTextAction;
      if (!(r17)) {
        r21 = "git.action.newBranch";
        r24 = Reflect.apply(r15, r1, [r21]);
      } else {
        r21 = "git.action.cancelCreate";
        r24 = Reflect.apply(r15, r1, [r21]);
      }
      r21 = {label: null, onPress: null};
      r21.label = r24;
      r24 = make27103(r14);
      r21.onPress = r24;
      r21 = Reflect.apply(r23, r1, [r22, r21]);
      r16.action = r21;
      r16 = Reflect.apply(r20, r1, [r19, r16]);
      r8[1] = r16;
      r16 = null;
      if (r17) {
        r20 = r13.jsxs;
        r19 = r32.View;
        r17 = {style: null, children: null};
        r22 = r27.createBlock;
        r21 = [];
        r21[0] = r22;
        r22 = {borderTopColor: null};
        r23 = r29.border;
        r22.borderTopColor = r23;
        r21[1] = r22;
        r17.style = r21;
        r23 = r13.jsxs;
        r22 = r32.View;
        r21 = {style: null, children: null};
        r24 = r27.createRow;
        r21.style = r24;
        r28 = r13.jsx;
        r24 = r9[5];
        r25 = r24.default;
        r24 = {autoFocus: true, value: null, onChangeText: null, onSubmitEditing: null, returnKeyType: "done", placeholder: null, placeholderTextColor: null, style: null, accessibilityLabel: null};
        r24.value = r34;
        r24.onChangeText = r33;
        r24.onSubmitEditing = r30;
        r30 = "git.branch.namePlaceholder";
        r30 = Reflect.apply(r15, r1, [r30]);
        r24.placeholder = r30;
        r30 = r29.placeholder;
        r24.placeholderTextColor = r30;
        r33 = r27.createInput;
        r30 = [];
        r30[0] = r33;
        r33 = {color: null, backgroundColor: null};
        r34 = r29.text;
        r33.color = r34;
        r34 = r29.inputBg;
        r33.backgroundColor = r34;
        r30[1] = r33;
        r24.style = r30;
        r30 = "git.branch.nameA11y";
        r30 = Reflect.apply(r15, r1, [r30]);
        r24.accessibilityLabel = r30;
        r25 = Reflect.apply(r28, r1, [r25, r24]);
        r24 = [];
        r24[0] = r25;
        r30 = r13.jsx;
        r28 = r32.Pressable;
        r25 = {accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, onPress: null, style: null, children: null};
        r33 = "git.action.createA11y";
        r33 = Reflect.apply(r15, r1, [r33]);
        r25.accessibilityLabel = r33;
        r33 = !r2;
        r36 = r33;
        if (r2) {
          r36 = r31;
        }
        if (!(r36)) {
          r34 = globalThis;
          r34 = H.globalValue("Boolean");
          r36 = Reflect.apply(r34, r1, [r35]);
        }
        r34 = {disabled: null, busy: null};
        r34.disabled = r36;
        r34.busy = r31;
        r25.accessibilityState = r34;
        if (r2) {
          r33 = r31;
        }
        if (!(r33)) {
          r34 = globalThis;
          r34 = H.globalValue("Boolean");
          r33 = Reflect.apply(r34, r1, [r35]);
        }
        r25.disabled = r33;
        r33 = make27104(r14);
        r25.onPress = r33;
        r33 = make27105(r14);
        r25.style = r33;
        r34 = r13.jsx;
        if (!(r31)) {
          r31 = r9[6];
          r33 = r31.default;
          r31 = r27.createText;
          r35 = [];
          r35[0] = r31;
          if (!(r2)) {
            r37 = r29.textMuted;
          } else {
            r37 = r29.white;
          }
          r31 = {style: null, children: null};
          r36 = {color: null};
          r36.color = r37;
          r35[1] = r36;
          r31.style = r35;
          r35 = "git.action.create";
          r35 = Reflect.apply(r15, r1, [r35]);
          r31.children = r35;
          r31 = Reflect.apply(r34, r1, [r33, r31]);
        } else {
          r33 = r32.ActivityIndicator;
          r32 = {size: "small", color: null};
          r35 = r29.textMuted;
          r32.color = r35;
          r31 = Reflect.apply(r34, r1, [r33, r32]);
        }
        r25.children = r31;
        r25 = Reflect.apply(r30, r1, [r28, r25]);
        r24[1] = r25;
        r21.children = r24;
        r22 = Reflect.apply(r23, r1, [r22, r21]);
        r21 = [];
        r21[0] = r22;
        r22 = null;
        if (r26) {
          r25 = r13.jsx;
          r23 = r9[6];
          r24 = r23.default;
          r23 = {style: null, children: null};
          r28 = r27.nameError;
          r27 = [];
          r27[0] = r28;
          r28 = {color: null};
          r29 = r29.error;
          r28.color = r29;
          r27[1] = r28;
          r23.style = r27;
          r23.children = r26;
          r22 = Reflect.apply(r25, r1, [r24, r23]);
        }
        r21[1] = r22;
        r17.children = r21;
        r16 = Reflect.apply(r20, r1, [r19, r17]);
      }
      r8[2] = r16;
      r17 = r18.filter;
      r16 = make27106(r1);
      r17 = Reflect.apply(r17, r18, [r16]);
      r16 = r17.map;
      r14 = make27107(r14);
      r14 = Reflect.apply(r16, r17, [r14]);
      r8[3] = r14;
      r13 = r13.jsx;
      r10 = r10[12];
      r10 = Reflect.apply(r12, r1, [r10]);
      r12 = r10.GitSectionHeader;
      r10 = {title: null, count: null, hint: null};
      r14 = "git.section.remote";
      r14 = Reflect.apply(r15, r1, [r14]);
      r10.title = r14;
      r14 = r11.length;
      r10.count = r14;
      r14 = "git.branch.remoteHint";
      r14 = Reflect.apply(r15, r1, [r14]);
      r10.hint = r14;
      r10 = Reflect.apply(r13, r1, [r12, r10]);
      r8[4] = r10;
      r10 = r11.map;
      r9 = make27108(r9);
      r9 = Reflect.apply(r10, r11, [r9]);
      r8[5] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      return r5;
    }, env);
  }

  // F16529 · BranchRow
  function make16529(env) {
    return H.capture(function BranchRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r10 = H.scope(env);
            r3 = arg1;
            r20 = r4[0];
            r12 = r4[1];
            r5 = r12[13];
            r1 = void 0;
            r5 = Reflect.apply(r20, r1, [r5]);
            r5 = r5.c;
            r0 = 60;
            r5 = Reflect.apply(r5, r1, [r0]);
            r18 = r3.branch;
            r10[0] = r18;
            r19 = r3.onCheckout;
            r10[1] = r19;
            r6 = r3.switching;
            r17 = r3.busy;
            r3 = r12[8];
            r3 = Reflect.apply(r20, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r16 = r3.colors;
            r10[2] = r16;
            r3 = r12[9];
            r3 = Reflect.apply(r20, r1, [r3]);
            r3 = r3.useT;
            r14 = Reflect.apply(r3, r1, []);
            r15 = r18.current;
            r13 = r18.remote;
            if (r13) { block = 134; continue; }
            r13 = r15;
          case 134:
            if (r13) { block = 140; continue; }
            r13 = !r19;
          case 140:
            if (r13) { block = 156; continue; }
            r3 = globalThis;
            r3 = H.globalValue("Boolean");
            r13 = Reflect.apply(r3, r1, [r6]);
          case 156:
            if (r13) { block = 172; continue; }
            r3 = globalThis;
            r3 = H.globalValue("Boolean");
            r13 = Reflect.apply(r3, r1, [r17]);
          case 172:
            r10[3] = r13;
            r3 = r18.ahead;
            r7 = "";
            r8 = r7;
            if (!r3) { block = 222; continue; }
            r9 = r18.ahead;
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r6 = r3.concat;
            r3 = "↑";
            r8 = Reflect.apply(r6, r3, [r9]);
          case 222:
            r3 = r18.behind;
            if (!r3) { block = 261; continue; }
            r9 = r18.behind;
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r6 = r3.concat;
            r3 = "↓";
            r7 = Reflect.apply(r6, r3, [r9]);
          case 261:
            r6 = r5[0];
            r3 = r18.upstream;
            if (!(r6 === r3)) { block = 297; continue; }
            r3 = r5[1];
            if (!(r3 === r8)) { block = 297; continue; }
            r3 = r5[2];
            if (!(r3 === r7)) { block = 297; continue; }
            r6 = r5[3];
            block = 373; continue;
          case 297:
            r3 = r18.upstream;
            r11 = [];
            r11[0] = r3;
            r11[1] = r8;
            r11[2] = r7;
            r9 = r11.filter;
            r3 = globalThis;
            r3 = H.globalValue("Boolean");
            r3 = Reflect.apply(r9, r11, [r3]);
            r9 = r18.upstream;
            r0 = 0;
            r5[r0] = r9;
            r0 = 1;
            r5[r0] = r8;
            r0 = 2;
            r5[r0] = r7;
            r0 = 3;
            r5[r0] = r3;
            r6 = r3;
          case 373:
            r3 = r6.join;
            r11 = " · ";
            r22 = Reflect.apply(r3, r6, [r11]);
            r6 = r5[4];
            r3 = r18.name;
            if (!(r6 === r3)) { block = 428; continue; }
            r6 = r5[5];
            r3 = r18.remote;
            if (!(r6 === r3)) { block = 428; continue; }
            r3 = r5[6];
            if (!(r3 === r14)) { block = 428; continue; }
            r9 = r5[7];
            block = 516; continue;
          case 428:
            r3 = r18.remote;
            r7 = {name: null};
            r6 = r18.name;
            r7.name = r6;
            if (r3) { block = 464; continue; }
            r3 = "git.menu.switchBranch";
            r3 = Reflect.apply(r14, r1, [r3, r7]);
            block = 474; continue;
          case 464:
            r6 = "git.branch.remoteA11y";
            r3 = Reflect.apply(r14, r1, [r6, r7]);
          case 474:
            r6 = r18.name;
            r0 = 4;
            r5[r0] = r6;
            r6 = r18.remote;
            r0 = 5;
            r5[r0] = r6;
            r0 = 6;
            r5[r0] = r14;
            r0 = 7;
            r5[r0] = r3;
            r9 = r3;
          case 516:
            r3 = globalThis;
            r6 = H.globalValue("Boolean");
            r7 = Reflect.apply(r6, r1, [r17]);
            r6 = r5[8];
            if (!(r6 === r15)) { block = 559; continue; }
            r6 = r5[9];
            if (!(r6 === r13)) { block = 559; continue; }
            r6 = r5[10];
            if (!(r6 === r7)) { block = 559; continue; }
            r8 = r5[11];
            block = 612; continue;
          case 559:
            r6 = {selected: null, disabled: null, busy: null};
            r6.selected = r15;
            r6.disabled = r13;
            r6.busy = r7;
            r0 = 8;
            r5[r0] = r15;
            r0 = 9;
            r5[r0] = r13;
            r0 = 10;
            r5[r0] = r7;
            r0 = 11;
            r5[r0] = r6;
            r8 = r6;
          case 612:
            r7 = r5[12];
            r6 = r18.name;
            if (!(r7 === r6)) { block = 639; continue; }
            r6 = r5[13];
            if (!(r6 === r19)) { block = 639; continue; }
            r7 = r5[14];
            block = 673; continue;
          case 639:
            r6 = make27109(r10);
            r21 = r18.name;
            r0 = 12;
            r5[r0] = r21;
            r0 = 13;
            r5[r0] = r19;
            r0 = 14;
            r5[r0] = r6;
            r7 = r6;
          case 673:
            r19 = r5[15];
            r6 = r16.border;
            if (!(r19 === r6)) { block = 713; continue; }
            r19 = r5[16];
            r6 = r16.surface;
            if (!(r19 === r6)) { block = 713; continue; }
            r6 = r5[17];
            if (!(r6 === r13)) { block = 713; continue; }
            r6 = r5[18];
            block = 759; continue;
          case 713:
            r10 = make27110(r10);
            r19 = r16.border;
            r0 = 15;
            r5[r0] = r19;
            r19 = r16.surface;
            r0 = 16;
            r5[r0] = r19;
            r0 = 17;
            r5[r0] = r13;
            r0 = 18;
            r5[r0] = r10;
            r6 = r10;
          case 759:
            r19 = r5[19];
            r10 = r16.accent;
            if (!(r19 === r10)) { block = 786; continue; }
            r10 = r5[20];
            if (!(r10 === r15)) { block = 786; continue; }
            r19 = r5[21];
            block = 869; continue;
          case 786:
            r10 = null;
            if (!r15) { block = 840; continue; }
            r21 = r4[7];
            r21 = r21.jsx;
            r12 = r12[11];
            r12 = Reflect.apply(r20, r1, [r12]);
            r20 = r12.IconCheckOutline16;
            r12 = {size: 14, color: null};
            r23 = r16.accent;
            r12.color = r23;
            r10 = Reflect.apply(r21, r1, [r20, r12]);
          case 840:
            r12 = r16.accent;
            r0 = 19;
            r5[r0] = r12;
            r0 = 20;
            r5[r0] = r15;
            r0 = 21;
            r5[r0] = r10;
            r19 = r10;
          case 869:
            r10 = r5[22];
            if (!(r10 === r19)) { block = 883; continue; }
            r12 = r5[23];
            block = 948; continue;
          case 883:
            r10 = r4[7];
            r21 = r10.jsx;
            r10 = r4[4];
            r20 = r10.View;
            r10 = {style: null, children: null};
            r23 = r4[9];
            r23 = r23.rowGlyph;
            r10.style = r23;
            r10.children = r19;
            r10 = Reflect.apply(r21, r1, [r20, r10]);
            r0 = 22;
            r5[r0] = r19;
            r0 = 23;
            r5[r0] = r10;
            r12 = r10;
          case 948:
            r10 = r18.remote;
            if (r10) { block = 974; continue; }
            if (r15) { block = 967; continue; }
            r19 = r16.text;
            block = 972; continue;
          case 967:
            r19 = r16.accent;
          case 972:
            block = 979; continue;
          case 974:
            r19 = r16.textMuted;
          case 979:
            r10 = r5[24];
            if (!(r10 === r19)) { block = 993; continue; }
            r20 = r5[25];
            block = 1041; continue;
          case 993:
            r10 = r4[9];
            r21 = r10.name;
            r10 = [];
            r10[0] = r21;
            r21 = {color: null};
            r21.color = r19;
            r10[1] = r21;
            r0 = 24;
            r5[r0] = r19;
            r0 = 25;
            r5[r0] = r10;
            r20 = r10;
          case 1041:
            r19 = r5[26];
            r10 = r18.name;
            if (!(r19 === r10)) { block = 1068; continue; }
            r10 = r5[27];
            if (!(r10 === r20)) { block = 1068; continue; }
            r19 = r5[28];
            block = 1144; continue;
          case 1068:
            r10 = r4[7];
            r23 = r10.jsx;
            r10 = r4[6];
            r21 = r10.default;
            r10 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r10.style = r20;
            r24 = r18.name;
            r10.children = r24;
            r10 = Reflect.apply(r23, r1, [r21, r10]);
            r21 = r18.name;
            r0 = 26;
            r5[r0] = r21;
            r0 = 27;
            r5[r0] = r20;
            r0 = 28;
            r5[r0] = r10;
            r19 = r10;
          case 1144:
            r20 = r5[29];
            r10 = r16.textMuted;
            if (!(r20 === r10)) { block = 1163; continue; }
            r20 = r5[30];
            block = 1222; continue;
          case 1163:
            r10 = r4[9];
            r21 = r10.meta;
            r10 = [];
            r10[0] = r21;
            r21 = {color: null};
            r23 = r16.textMuted;
            r21.color = r23;
            r10[1] = r21;
            r21 = r16.textMuted;
            r0 = 29;
            r5[r0] = r21;
            r0 = 30;
            r5[r0] = r10;
            r20 = r10;
          case 1222:
            r21 = r5[31];
            r10 = r18.remote;
            if (!(r21 === r10)) { block = 1258; continue; }
            r10 = r5[32];
            if (!(r10 === r22)) { block = 1258; continue; }
            r10 = r5[33];
            if (!(r10 === r14)) { block = 1258; continue; }
            r21 = r5[34];
            block = 1333; continue;
          case 1258:
            r10 = r22;
            if (r10) { block = 1296; continue; }
            r23 = r18.remote;
            if (r23) { block = 1284; continue; }
            r23 = "git.branch.noUpstream";
            r23 = Reflect.apply(r14, r1, [r23]);
            block = 1293; continue;
          case 1284:
            r24 = "git.branch.remoteLabel";
            r23 = Reflect.apply(r14, r1, [r24]);
          case 1293:
            r10 = r23;
          case 1296:
            r23 = r18.remote;
            r0 = 31;
            r5[r0] = r23;
            r0 = 32;
            r5[r0] = r22;
            r0 = 33;
            r5[r0] = r14;
            r0 = 34;
            r5[r0] = r10;
            r21 = r10;
          case 1333:
            r22 = r5[35];
            r10 = r18.lastCommitLabel;
            if (!(r22 === r10)) { block = 1361; continue; }
            r10 = r5[36];
            if (!(r10 === r21)) { block = 1361; continue; }
            r10 = r5[37];
            block = 1425; continue;
          case 1361:
            r23 = [];
            r23[0] = r21;
            r22 = r18.lastCommitLabel;
            r23[1] = r22;
            r22 = r23.filter;
            r3 = H.globalValue("Boolean");
            r3 = Reflect.apply(r22, r23, [r3]);
            r22 = r18.lastCommitLabel;
            r0 = 35;
            r5[r0] = r22;
            r0 = 36;
            r5[r0] = r21;
            r0 = 37;
            r5[r0] = r3;
            r10 = r3;
          case 1425:
            r3 = r10.join;
            r11 = Reflect.apply(r3, r10, [r11]);
            r3 = r5[38];
            if (!(r3 === r20)) { block = 1457; continue; }
            r3 = r5[39];
            if (!(r3 === r11)) { block = 1457; continue; }
            r10 = r5[40];
            block = 1523; continue;
          case 1457:
            r3 = r4[7];
            r22 = r3.jsx;
            r3 = r4[6];
            r21 = r3.default;
            r3 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
            r3.style = r20;
            r3.children = r11;
            r3 = Reflect.apply(r22, r1, [r21, r3]);
            r0 = 38;
            r5[r0] = r20;
            r0 = 39;
            r5[r0] = r11;
            r0 = 40;
            r5[r0] = r3;
            r10 = r3;
          case 1523:
            r3 = r5[41];
            if (!(r3 === r19)) { block = 1545; continue; }
            r3 = r5[42];
            if (!(r3 === r10)) { block = 1545; continue; }
            r11 = r5[43];
            block = 1629; continue;
          case 1545:
            r3 = r4[7];
            r21 = r3.jsxs;
            r3 = r4[4];
            r20 = r3.View;
            r3 = {style: null, children: null};
            r22 = r4[9];
            r22 = r22.rowBody;
            r3.style = r22;
            r22 = [];
            r22[0] = r19;
            r22[1] = r10;
            r3.children = r22;
            r3 = Reflect.apply(r21, r1, [r20, r3]);
            r0 = 41;
            r5[r0] = r19;
            r0 = 42;
            r5[r0] = r10;
            r0 = 43;
            r5[r0] = r3;
            r11 = r3;
          case 1629:
            r10 = r5[44];
            r3 = r18.remote;
            if (!(r10 === r3)) { block = 1702; continue; }
            r3 = r5[45];
            if (!(r3 === r17)) { block = 1702; continue; }
            r10 = r5[46];
            r3 = r16.accent;
            if (!(r10 === r3)) { block = 1702; continue; }
            r10 = r5[47];
            r3 = r16.textMuted;
            if (!(r10 === r3)) { block = 1702; continue; }
            r3 = r5[48];
            if (!(r3 === r15)) { block = 1702; continue; }
            r3 = r5[49];
            if (!(r3 === r14)) { block = 1702; continue; }
            r10 = r5[50];
            block = 1977; continue;
          case 1702:
            if (r17) { block = 1865; continue; }
            r3 = r18.remote;
            r19 = r4[7];
            r21 = r19.jsx;
            r19 = r4[6];
            r20 = r19.default;
            r19 = {style: null, children: null};
            r22 = r4[9];
            r23 = r22.rowHint;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            if (r3) { block = 1827; continue; }
            r3 = r16.accent;
            r23.color = r3;
            r22[1] = r23;
            r19.style = r22;
            if (r15) { block = 1806; continue; }
            r3 = "git.branch.switch";
            r3 = Reflect.apply(r14, r1, [r3]);
            r19.children = r3;
            r3 = Reflect.apply(r21, r1, [r20, r19]);
            block = 1825; continue;
          case 1806:
            r24 = "git.branch.current";
            r24 = Reflect.apply(r14, r1, [r24]);
            r19.children = r24;
            r3 = Reflect.apply(r21, r1, [r20, r19]);
          case 1825:
            block = 1863; continue;
          case 1827:
            r24 = r16.textMuted;
            r23.color = r24;
            r22[1] = r23;
            r19.style = r22;
            r22 = "git.branch.readOnly";
            r22 = Reflect.apply(r14, r1, [r22]);
            r19.children = r22;
            r3 = Reflect.apply(r21, r1, [r20, r19]);
          case 1863:
            block = 1909; continue;
          case 1865:
            r19 = r4[7];
            r21 = r19.jsx;
            r19 = r4[4];
            r20 = r19.ActivityIndicator;
            r19 = {size: "small", color: null};
            r22 = r16.accent;
            r19.color = r22;
            r3 = Reflect.apply(r21, r1, [r20, r19]);
          case 1909:
            r18 = r18.remote;
            r0 = 44;
            r5[r0] = r18;
            r0 = 45;
            r5[r0] = r17;
            r17 = r16.accent;
            r0 = 46;
            r5[r0] = r17;
            r16 = r16.textMuted;
            r0 = 47;
            r5[r0] = r16;
            r0 = 48;
            r5[r0] = r15;
            r0 = 49;
            r5[r0] = r14;
            r0 = 50;
            r5[r0] = r3;
            r10 = r3;
          case 1977:
            r3 = r5[51];
            if (!(r3 === r13)) { block = 2050; continue; }
            r3 = r5[52];
            if (!(r3 === r12)) { block = 2050; continue; }
            r3 = r5[53];
            if (!(r3 === r11)) { block = 2050; continue; }
            r3 = r5[54];
            if (!(r3 === r10)) { block = 2050; continue; }
            r3 = r5[55];
            if (!(r3 === r9)) { block = 2050; continue; }
            r3 = r5[56];
            if (!(r3 === r8)) { block = 2050; continue; }
            r3 = r5[57];
            if (!(r3 === r7)) { block = 2050; continue; }
            r3 = r5[58];
            if (!(r3 === r6)) { block = 2050; continue; }
            r3 = r5[59];
            block = 2190; continue;
          case 2050:
            r14 = r4[7];
            r15 = r14.jsxs;
            r4 = r4[4];
            r14 = r4.Pressable;
            r4 = {accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, onPress: null, style: null, children: null};
            r4.accessibilityLabel = r9;
            r4.accessibilityState = r8;
            r4.disabled = r13;
            r4.onPress = r7;
            r4.style = r6;
            r16 = [];
            r16[0] = r12;
            r16[1] = r11;
            r16[2] = r10;
            r4.children = r16;
            r4 = Reflect.apply(r15, r1, [r14, r4]);
            r0 = 51;
            r5[r0] = r13;
            r0 = 52;
            r5[r0] = r12;
            r0 = 53;
            r5[r0] = r11;
            r0 = 54;
            r5[r0] = r10;
            r0 = 55;
            r5[r0] = r9;
            r0 = 56;
            r5[r0] = r8;
            r0 = 57;
            r5[r0] = r7;
            r0 = 58;
            r5[r0] = r6;
            r0 = 59;
            r5[r0] = r4;
            r3 = r4;
          case 2190:
            return r3;
        }
      }
    }, env);
  }

  // F27096
  function make27096(env) {
    return H.capture(function fn27096(arg1) {
      return arg1.current;
    }, env);
  }

  // F27097
  function make27097(env) {
    return H.capture(function fn27097(arg1) {
      const get_remote = arg1.remote;
      return !get_remote;
    }, env);
  }

  // F27098
  function make27098(env) {
    return H.capture(function fn27098(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r5 = r3.current;
      r4 = arg2;
      r4 = r4.current;
      r0 = 0;
      if (!(r5 === r4)) {
        r3 = r3.current;
        r1 = 1;
        if (r3) {
          r1 = -1;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F27099
  function make27099(env) {
    return H.capture(function fn27099(arg1) {
      return arg1.remote;
    }, env);
  }

  // F27100
  function make27100(env) {
    return H.capture(function fn27100() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[2];
      if (!(r3)) {
        r2 = r2[8];
        r1 = null;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27101 · requestCheckout
  function make27101(env) {
    return H.capture(function requestCheckout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[2];
      r0 = void 0;
      if (!(r2)) {
        r2 = arg1;
        r3 = r1[8];
        r3 = Reflect.apply(r3, r0, [r2]);
        r1 = r1[0];
        r1 = Reflect.apply(r1, r0, [r2]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F27102
  function make27102(env) {
    return H.capture(function fn27102(arg1) {
      const get_current = arg1.current;
      return !get_current;
    }, env);
  }

  // F27103 · onPress
  function make27103(env) {
    return H.capture(function onPress() {
      const value = env[4];
      const value2 = make34074(void 0);
      return value(value2);
    }, env);
  }

  // F27104 · onPress
  function make27104(env) {
    return H.capture(function onPress() {
      const value = env[13];
      value();
      return void 0;
    }, env);
  }

  // F27105 · style
  function make27105(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r2 = arg1;
            r6 = r2.pressed;
            r2 = env.p;
            r4 = r2[9];
            r3 = r4.createButton;
            r2 = [];
            r2[0] = r3;
            r1 = r5[12];
            if (!r1) { block = 64; continue; }
            r3 = r5[5];
            if (r3) { block = 64; continue; }
            r3 = r5[2];
            if (r3) { block = 64; continue; }
            r3 = r5[3];
            r7 = r3.primary;
            block = 73; continue;
          case 64:
            r3 = r5[3];
            r7 = r3.surface;
          case 73:
            r3 = {backgroundColor: null};
            r3.backgroundColor = r7;
            r2[1] = r3;
            r3 = null;
            if (!r6) { block = 120; continue; }
            r3 = null;
            if (!r1) { block = 120; continue; }
            r6 = r5[5];
            r3 = null;
            if (r6) { block = 120; continue; }
            r5 = r5[2];
            r3 = null;
            if (r5) { block = 120; continue; }
            r3 = r4.pressed;
          case 120:
            r2[2] = r3;
            return r2;
        }
      }
    }, env);
  }

  // F27106
  function make27106(env) {
    return H.capture(function fn27106(arg1) {
      const get_current = arg1.current;
      return !get_current;
    }, env);
  }

  // F27107
  function make27107(env) {
    return H.capture(function fn27107(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[8];
      const value3 = {branch: null, onCheckout: null, switching: null, busy: null};
      value3.branch = arg1;
      const value4 = env[14];
      value3.onCheckout = value4;
      const value5 = env[2];
      value3.switching = value5;
      const value6 = env[7];
      const get_name = arg1.name;
      const value7 = value6 === get_name;
      value3.busy = value7;
      const get_name2 = arg1.name;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value8 = Reflect.apply(get_concat, "local:", [get_name2]);
      return get_jsx(value2, value3, value8);
    }, env);
  }

  // F27108
  function make27108(env) {
    return H.capture(function fn27108(arg1) {
      const value = env[7];
      const get_jsx = value.jsx;
      const value2 = env[8];
      const value3 = {branch: null};
      value3.branch = arg1;
      const get_name = arg1.name;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value4 = Reflect.apply(get_concat, "remote:", [get_name]);
      return get_jsx(value2, value3, value4);
    }, env);
  }

  // F27109 · t7
  function make27109(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[1];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = r3[0];
        r3 = r3.name;
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F27110 · t8
  function make27110(env) {
    return H.capture(function t8(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r1 = r1[9];
      r4 = r1.row;
      r1 = [];
      r1[0] = r4;
      r5 = {borderTopColor: null};
      r4 = r3[2];
      r6 = r4.border;
      r5.borderTopColor = r6;
      r1[1] = r5;
      if (r2) {
        r3 = r3[3];
        r2 = !r3;
      }
      if (r2) {
        r3 = {backgroundColor: null};
        r4 = r4.surface;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F34072
  function make34072(env) {
    return H.capture(function fn34072() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37407(scope));
    }, env);
  }

  // F34073 · submit
  function make34073(env) {
    return H.capture(function submit() {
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

  // F34074
  function make34074(env) {
    return H.capture(function fn34074(arg1) {
      return !arg1;
    }, env);
  }

  // F37407 · ?anon_0_
  function make37407(env) {
    return H.capture(function fn37407() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 491; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = true;
              r12 = void 0;
              r11 = env.p;
              r10 = r11.p;
              r9 = false;
              r8 = "";
              if (r15 === r7) { block = 457; continue; }
            case 61:
              handler = 422;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 257; continue; }
              if (r5 === r15) { block = 227; continue; }
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 178; continue; }
              r15 = r1[0];
              r15[0] = r0;
              r15 = r15[0];
              if (!r15) { block = 138; continue; }
              r15 = r1[1];
              r15 = r15.p;
              r16 = r15[10];
              r16 = Reflect.apply(r16, r12, [r8]);
              r15 = r15[4];
              r15 = Reflect.apply(r15, r12, [r9]);
            case 138:
              handler = 422;
              r1[3] = r14;
              r15 = r1[1];
              r15 = r15.p;
              r15 = r15[6];
              r15 = Reflect.apply(r15, r12, [r9]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 178:
              handler = 422;
              r1[3] = r14;
              r15 = r1[1];
              r15 = r15.p;
              r15 = r15[6];
              r15 = Reflect.apply(r15, r12, [r9]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 218:
              handler = 422;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 227:
              handler = 422;
              r16 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r16 = r16.p;
              r16 = r16[6];
              r16 = Reflect.apply(r16, r12, [r9]);
              throw r15;
            case 257:
              handler = 422;
              if (r3 === r5) { block = 413; continue; }
              if (r3 === r4) { block = 394; continue; }
              r1[1] = r11;
              r15 = H.scope(null);
              r1[0] = r15;
              r15[0] = r12;
              r16 = r10[9];
              r15 = r16.trim;
              r16 = Reflect.apply(r15, r16, []);
              if (!r16) { block = 375; continue; }
              r15 = r10[11];
              if (r15) { block = 375; continue; }
              r15 = r10[5];
              if (r15) { block = 375; continue; }
              r15 = r10[2];
              if (r15) { block = 375; continue; }
              r15 = r10[6];
              r15 = Reflect.apply(r15, r12, [r13]);
              r1[3] = r5;
              r15 = r10[1];
              r16 = Reflect.apply(r15, r12, [r16]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 375:
              handler = 422;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 394:
              handler = 422;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 413:
              handler = 422;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 422:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 448; continue; }
              r1[4] = r5;
              block = 61; continue;
            case 448:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 457:
              handler = -1;
              if (r3 === r5) { block = 489; continue; }
              if (r3 === r4) { block = 477; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 477:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 489:
              handler = -1;
              throw r0;
            case 491:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2388(void 0);
};
