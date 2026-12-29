// Metro 2179 · LocalAgentLearningDetailPage
module.exports = function(H) {
  // F2180
  function make2180(env) {
    return H.capture(function module2179(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15343(scope);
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
      const value19 = {content: null, card: null, actionCard: null, identity: null, identityCopy: null, name: null, hint: null, block: null, deviceId: null, separator: null, sectionTitle: null, noteRow: null, noteText: null, editBlock: null, input: null, editActions: null, actionRow: null, textBtn: null, actionText: null};
      const value20 = {paddingHorizontal: 16, paddingTop: 12, paddingBottom: 32};
      value19.content = value20;
      const value21 = {borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 14, paddingVertical: 12};
      value19.card = value21;
      const value22 = {marginTop: 16, paddingVertical: 2};
      value19.actionCard = value22;
      const value23 = {flexDirection: "row", alignItems: "center", gap: 12};
      value19.identity = value23;
      const value24 = {flex: 1, minWidth: 0, gap: 3};
      value19.identityCopy = value24;
      const value25 = {fontSize: 16, lineHeight: 22};
      value19.name = value25;
      const value26 = {fontSize: 12, lineHeight: 18};
      value19.hint = value26;
      const value27 = {marginTop: 12};
      value19.block = value27;
      const value28 = {fontSize: 11, lineHeight: 16, marginTop: 12};
      value19.deviceId = value28;
      const value29 = {height: null, marginVertical: 8};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value29.height = get_hairlineWidth;
      value19.separator = value29;
      const value30 = {fontSize: 13, lineHeight: 18, marginBottom: 6};
      value19.sectionTitle = value30;
      const value31 = {flexDirection: "row", alignItems: "center", gap: 8, minHeight: 30};
      value19.noteRow = value31;
      const value32 = {flex: 1, fontSize: 14, lineHeight: 20};
      value19.noteText = value32;
      const value33 = {gap: 8};
      value19.editBlock = value33;
      const value34 = {borderWidth: null, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 8, fontSize: 14, lineHeight: 20, minHeight: 70, textAlignVertical: "top"};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value34.borderWidth = get_hairlineWidth2;
      value19.input = value34;
      const value35 = {flexDirection: "row", gap: 16};
      value19.editActions = value35;
      const value36 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", minHeight: 44};
      value19.actionRow = value36;
      const value37 = {paddingVertical: 4, minHeight: 24, justifyContent: "center"};
      value19.textBtn = value37;
      const value38 = {fontSize: 14, lineHeight: 20};
      value19.actionText = value38;
      const value39 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[9] = value39;
      return void 0;
    }, env);
  }

  // F15343 · LocalAgentLearningDetailPage
  function make15343(env) {
    return H.capture(function LocalAgentLearningDetailPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, step;
      r25 = env;
      r24 = H.scope(env);
      r5 = arg1;
      r7 = r5.deviceId;
      r24[0] = r7;
      r42 = r5.deviceName;
      r24[1] = r42;
      r36 = r5.platform;
      r8 = r5.onBack;
      r24[2] = r8;
      r1 = void 0;
      r24[3] = r1;
      r24[4] = r1;
      r24[5] = r1;
      r24[6] = r1;
      r24[7] = r1;
      r24[8] = r1;
      r24[9] = r1;
      r24[10] = r1;
      r24[11] = r1;
      r24[12] = r1;
      r24[13] = r1;
      r24[14] = r1;
      r24[15] = r1;
      r24[16] = r1;
      r21 = r25[0];
      r20 = r25[1];
      r5 = r20[9];
      r5 = Reflect.apply(r21, r1, [r5]);
      r5 = r5.useT;
      r27 = Reflect.apply(r5, r1, []);
      r24[3] = r27;
      r5 = r20[10];
      r5 = Reflect.apply(r21, r1, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r1, []);
      r23 = r5.colors;
      r5 = r20[11];
      r5 = Reflect.apply(r21, r1, [r5]);
      r5 = r5.useDeviceLearningSwitches;
      r5 = Reflect.apply(r5, r1, [r7]);
      r5 = r5.switches;
      r24[4] = r5;
      r5 = r20[12];
      r5 = Reflect.apply(r21, r1, [r5]);
      r5 = r5.useDialog;
      r5 = Reflect.apply(r5, r1, []);
      r6 = r5.confirm;
      r24[5] = r6;
      r5 = r5.notice;
      r24[6] = r5;
      r5 = r20[11];
      r5 = Reflect.apply(r21, r1, [r5]);
      r9 = r5.useDeviceProfileSync;
      r5 = r25[3];
      r11 = r5.useMemo;
      r10 = [];
      r10[0] = r7;
      r6 = make25916(r24);
      r6 = Reflect.apply(r11, r1, [r6, r10]);
      r6 = Reflect.apply(r9, r1, [r6]);
      r6 = r20[13];
      r6 = Reflect.apply(r21, r1, [r6]);
      r6 = r6.useDeviceProfile;
      r29 = Reflect.apply(r6, r1, [r7]);
      r24[7] = r29;
      r6 = r5.useState;
      r3 = null;
      r7 = Reflect.apply(r6, r1, [r3]);
      r9 = r7;
      r6 = H.begin(r9);
      r7 = r9;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r10 = r6;
      r2 = r10 === r1;
      r32 = void 0;
      if (!(r2)) {
        r32 = r7;
      }
      r24[8] = r32;
      r7 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r10 = r6;
        r4 = r10 === r1;
        r7 = void 0;
        r2 = r4;
        if (!(r4)) {
          r7 = r9;
          r2 = r4;
        }
      }
      r24[9] = r7;
      if (!(r2)) {
        H.close(r6, false);
      }
      r6 = r5.useState;
      r2 = false;
      r7 = Reflect.apply(r6, r1, [r2]);
      r9 = r7;
      r6 = H.begin(r9);
      r7 = r9;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r10 = r6;
      r2 = r10 === r1;
      r15 = void 0;
      if (!(r2)) {
        r15 = r7;
      }
      r7 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r10 = r6;
        r4 = r10 === r1;
        r7 = void 0;
        r2 = r4;
        if (!(r4)) {
          r7 = r9;
          r2 = r4;
        }
      }
      r24[10] = r7;
      if (!(r2)) {
        H.close(r6, false);
      }
      r5 = r5.useState;
      r7 = "";
      r9 = Reflect.apply(r5, r1, [r7]);
      r6 = r9;
      r5 = H.begin(r6);
      r9 = r6;
      step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
      r10 = r5;
      r2 = r10 === r1;
      r38 = void 0;
      if (!(r2)) {
        r38 = r9;
      }
      r24[11] = r38;
      r37 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
        r9 = r5;
        r4 = r9 === r1;
        r37 = void 0;
        r2 = r4;
        if (!(r4)) {
          r37 = r6;
          r2 = r4;
        }
      }
      r24[12] = r37;
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = "localAgentChat.common.listSep";
      r34 = Reflect.apply(r27, r1, [r5]);
      r2 = r29 == r3;
      r10 = void 0;
      if (!(r2)) {
        r10 = r29.workspaces;
      }
      if (!(!(r10 == r3))) {
        r10 = [];
      }
      r9 = r10.filter;
      r5 = globalThis;
      r6 = H.globalValue("Boolean");
      r35 = Reflect.apply(r9, r10, [r6]);
      r2 = r29 == r3;
      r10 = void 0;
      if (!(r2)) {
        r10 = r29.recentTitles;
      }
      if (!(!(r10 == r3))) {
        r10 = [];
      }
      r9 = r10.filter;
      r6 = H.globalValue("Boolean");
      r33 = Reflect.apply(r9, r10, [r6]);
      r2 = r29 == r3;
      r6 = void 0;
      if (!(r2)) {
        r6 = r29.updatedAt;
      }
      r44 = r7;
      if (r6) {
        r6 = {time: null};
        r9 = H.globalValue("Date");
        r49 = r29.updatedAt;
        r7 = void 0;
        r50 = r7;
        r5 = Reflect.construct(r9, [r49]);
        r7 = H.isObject(r5) ? r5 : r7;
        r5 = r7.toLocaleString;
        r5 = Reflect.apply(r5, r7, []);
        r6.time = r5;
        r5 = "localAgentLearning.updated";
        r44 = Reflect.apply(r27, r1, [r5, r6]);
      }
      r5 = H.scope(r24);
      r6 = r25[2];
      r9 = r6.default;
      r7 = make33449(r5);
      r7 = Reflect.apply(r9, r1, [r7]);
      r5[0] = r7;
      r5 = make33450(r5);
      r24[13] = r5;
      r5 = H.scope(r24);
      r5[0] = r1;
      r9 = r6.default;
      r7 = make33451(r5);
      r7 = Reflect.apply(r9, r1, [r7]);
      r5[0] = r7;
      r5 = make33452(r5);
      r24[14] = r5;
      r5 = H.scope(r24);
      r5[0] = r1;
      r9 = r6.default;
      r7 = make33453(r5);
      r7 = Reflect.apply(r9, r1, [r7]);
      r5[0] = r7;
      r5 = make33454(r5);
      r24[15] = r5;
      r5 = H.scope(r24);
      r5[0] = r1;
      r7 = r6.default;
      r6 = make33455(r5);
      r6 = Reflect.apply(r7, r1, [r6]);
      r5[0] = r6;
      r5 = make33456(r5);
      r24[16] = r5;
      r22 = r25[8];
      r7 = r22.jsx;
      r5 = r25[5];
      r6 = r5.default;
      r5 = {title: null, onBack: null, children: null};
      r5.title = r42;
      r5.onBack = r8;
      r10 = r22.jsxs;
      r16 = r25[4];
      r9 = r16.ScrollView;
      r8 = {contentContainerStyle: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", children: null};
      r28 = r25[9];
      r11 = r28.content;
      r8.contentContainerStyle = r11;
      r13 = r22.jsxs;
      r12 = r16.View;
      r11 = {style: null, children: null};
      r17 = r28.card;
      r14 = [];
      r14[0] = r17;
      r17 = {backgroundColor: null};
      r18 = r23.cardBg;
      r17.backgroundColor = r18;
      r14[1] = r17;
      r11.style = r14;
      r18 = r22.jsxs;
      r17 = r16.View;
      r14 = {style: null, children: null};
      r19 = r28.identity;
      r14.style = r19;
      r30 = r22.jsx;
      r19 = r20[15];
      r19 = Reflect.apply(r21, r1, [r19]);
      r26 = r19.DevicePlatformIcon;
      r19 = {kind: null, size: 28, color: null};
      r31 = r20[16];
      r31 = Reflect.apply(r21, r1, [r31]);
      r31 = r31.deviceIconKind;
      r31 = Reflect.apply(r31, r1, [r36]);
      r19.kind = r31;
      r31 = r23.primary;
      r19.color = r31;
      r19 = Reflect.apply(r30, r1, [r26, r19]);
      r26 = [];
      r26[0] = r19;
      r36 = r22.jsxs;
      r31 = r16.View;
      r30 = {style: null, children: null};
      r19 = r28.identityCopy;
      r30.style = r19;
      r41 = r22.jsx;
      r19 = r25[6];
      r40 = r19.default;
      r39 = {style: null, numberOfLines: 2, children: null};
      r45 = r28.name;
      r43 = [];
      r43[0] = r45;
      r45 = {color: null};
      r46 = r23.text;
      r45.color = r46;
      r43[1] = r45;
      r39.style = r43;
      r39.children = r42;
      r40 = Reflect.apply(r41, r1, [r40, r39]);
      r39 = [];
      r39[0] = r40;
      r40 = null;
      if (r44) {
        r43 = r22.jsx;
        r42 = r19.default;
        r41 = {style: null, children: null};
        r46 = r28.hint;
        r45 = [];
        r45[0] = r46;
        r46 = {color: null};
        r47 = r23.textMuted;
        r46.color = r47;
        r45[1] = r46;
        r41.style = r45;
        r41.children = r44;
        r40 = Reflect.apply(r43, r1, [r42, r41]);
      }
      r39[1] = r40;
      r30.children = r39;
      r30 = Reflect.apply(r36, r1, [r31, r30]);
      r26[1] = r30;
      r14.children = r26;
      r17 = Reflect.apply(r18, r1, [r17, r14]);
      r14 = [];
      r14[0] = r17;
      r26 = r22.jsx;
      r18 = r16.View;
      r17 = {style: null};
      r31 = r28.separator;
      r30 = [];
      r30[0] = r31;
      r31 = {backgroundColor: null};
      r36 = r23.border;
      r31.backgroundColor = r36;
      r30[1] = r31;
      r17.style = r30;
      r17 = Reflect.apply(r26, r1, [r18, r17]);
      r14[1] = r17;
      r26 = r22.jsx;
      r18 = r19.default;
      r17 = {style: null, children: null};
      r31 = r28.sectionTitle;
      r30 = [];
      r30[0] = r31;
      r31 = {color: null};
      r36 = r23.textMuted;
      r31.color = r36;
      r30[1] = r31;
      r17.style = r30;
      r30 = "localAgentLearning.noteLabel";
      r30 = Reflect.apply(r27, r1, [r30]);
      r17.children = r30;
      r17 = Reflect.apply(r26, r1, [r18, r17]);
      r14[2] = r17;
      r26 = r22.jsx;
      r18 = r19.default;
      r17 = {style: null, children: null};
      r31 = r28.hint;
      r30 = [];
      r30[0] = r31;
      r31 = {color: null};
      r36 = r23.textMuted;
      r31.color = r36;
      r30[1] = r31;
      r17.style = r30;
      r30 = "localAgentLearning.noteLocalOnly";
      r30 = Reflect.apply(r27, r1, [r30]);
      r17.children = r30;
      r17 = Reflect.apply(r26, r1, [r18, r17]);
      r14[3] = r17;
      if (!(r15)) {
        r2 = r29 == r3;
        r15 = void 0;
        if (!(r2)) {
          r15 = r29.note;
        }
        r30 = make25917(r24);
        r26 = r22.jsxs;
        r18 = r16.Pressable;
        r17 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
        if (!(r15)) {
          r15 = make25923(r25);
          r17.style = r15;
          r17.onPress = r30;
          r15 = "localAgentLearning.actionEdit";
          r15 = Reflect.apply(r27, r1, [r15]);
          r17.accessibilityLabel = r15;
          r36 = r22.jsx;
          r31 = r19.default;
          r15 = {style: null, children: null};
          r40 = r28.hint;
          r39 = [];
          r39[0] = r40;
          r40 = {color: null};
          r41 = r23.textMuted;
          r40.color = r41;
          r39[1] = r40;
          r15.style = r39;
          r39 = "localAgentLearning.noNote";
          r39 = Reflect.apply(r27, r1, [r39]);
          r15.children = r39;
          r31 = Reflect.apply(r36, r1, [r31, r15]);
          r15 = [];
          r15[0] = r31;
          r39 = r22.jsx;
          r31 = r20[18];
          r31 = Reflect.apply(r21, r1, [r31]);
          r36 = r31.IconChevronRightOutline14;
          r31 = {size: 14, color: null};
          r40 = r23.textMuted;
          r31.color = r40;
          r31 = Reflect.apply(r39, r1, [r36, r31]);
          r15[1] = r31;
          r17.children = r15;
          r15 = Reflect.apply(r26, r1, [r18, r17]);
        } else {
          r31 = make25922(r25);
          r17.style = r31;
          r17.onPress = r30;
          r30 = "localAgentLearning.actionEdit";
          r30 = Reflect.apply(r27, r1, [r30]);
          r17.accessibilityLabel = r30;
          r36 = r22.jsx;
          r31 = r19.default;
          r30 = {style: null, children: null};
          r40 = r28.noteText;
          r39 = [];
          r39[0] = r40;
          r40 = {color: null};
          r41 = r23.text;
          r40.color = r41;
          r39[1] = r40;
          r30.style = r39;
          r39 = r29.note;
          r30.children = r39;
          r31 = Reflect.apply(r36, r1, [r31, r30]);
          r30 = [];
          r30[0] = r31;
          r39 = r22.jsx;
          r31 = r20[18];
          r31 = Reflect.apply(r21, r1, [r31]);
          r36 = r31.IconChevronRightOutline14;
          r31 = {size: 14, color: null};
          r40 = r23.textMuted;
          r31.color = r40;
          r31 = Reflect.apply(r39, r1, [r36, r31]);
          r30[1] = r31;
          r17.children = r30;
          r15 = Reflect.apply(r26, r1, [r18, r17]);
        }
      } else {
        r26 = r22.jsxs;
        r18 = r16.View;
        r17 = {style: null, children: null};
        r30 = r28.editBlock;
        r17.style = r30;
        r36 = r22.jsx;
        r30 = r25[7];
        r31 = r30.default;
        r30 = {value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, multiline: true, style: null};
        r30.value = r38;
        r30.onChangeText = r37;
        r37 = "localAgentLearning.notePlaceholder";
        r37 = Reflect.apply(r27, r1, [r37]);
        r30.placeholder = r37;
        r37 = r23.textMuted;
        r30.placeholderTextColor = r37;
        r38 = r28.input;
        r37 = [];
        r37[0] = r38;
        r38 = {color: null, borderColor: null};
        r39 = r23.text;
        r38.color = r39;
        r39 = r23.border;
        r38.borderColor = r39;
        r37[1] = r38;
        r30.style = r37;
        r31 = Reflect.apply(r36, r1, [r31, r30]);
        r30 = [];
        r30[0] = r31;
        r37 = r22.jsxs;
        r36 = r16.View;
        r31 = {style: null, children: null};
        r38 = r28.editActions;
        r31.style = r38;
        r40 = r22.jsx;
        r39 = r16.Pressable;
        r38 = {style: null, onPress: null, accessibilityRole: "button", children: null};
        r41 = make25918(r25);
        r38.style = r41;
        r41 = make25919(r24);
        r38.onPress = r41;
        r43 = r22.jsx;
        r42 = r19.default;
        r41 = {style: null, children: null};
        r45 = r28.actionText;
        r44 = [];
        r44[0] = r45;
        r45 = {color: null};
        r46 = r23.primary;
        r45.color = r46;
        r44[1] = r45;
        r41.style = r44;
        r44 = "localAgentLearning.actionSave";
        r44 = Reflect.apply(r27, r1, [r44]);
        r41.children = r44;
        r41 = Reflect.apply(r43, r1, [r42, r41]);
        r38.children = r41;
        r39 = Reflect.apply(r40, r1, [r39, r38]);
        r38 = [];
        r38[0] = r39;
        r41 = r22.jsx;
        r40 = r16.Pressable;
        r39 = {style: null, onPress: null, accessibilityRole: "button", children: null};
        r42 = make25920(r25);
        r39.style = r42;
        r42 = make25921(r24);
        r39.onPress = r42;
        r44 = r22.jsx;
        r43 = r19.default;
        r42 = {style: null, children: null};
        r46 = r28.actionText;
        r45 = [];
        r45[0] = r46;
        r46 = {color: null};
        r47 = r23.textSecondary;
        r46.color = r47;
        r45[1] = r46;
        r42.style = r45;
        r45 = "localAgentLearning.actionCancel";
        r45 = Reflect.apply(r27, r1, [r45]);
        r42.children = r45;
        r42 = Reflect.apply(r44, r1, [r43, r42]);
        r39.children = r42;
        r39 = Reflect.apply(r41, r1, [r40, r39]);
        r38[1] = r39;
        r31.children = r38;
        r31 = Reflect.apply(r37, r1, [r36, r31]);
        r30[1] = r31;
        r17.children = r30;
        r15 = Reflect.apply(r26, r1, [r18, r17]);
      }
      r14[4] = r15;
      r15 = r35.length;
      r0 = 0;
      r2 = r15 > r0;
      r15 = null;
      if (r2) {
        r26 = r22.jsx;
        r18 = r19.default;
        r17 = {style: null, children: null};
        r31 = r28.hint;
        r30 = [];
        r30[0] = r31;
        r31 = r28.block;
        r30[1] = r31;
        r31 = {color: null};
        r36 = r23.textMuted;
        r31.color = r36;
        r30[2] = r31;
        r17.style = r30;
        r31 = {value: null};
        r30 = r35.join;
        r30 = Reflect.apply(r30, r35, [r34]);
        r31.value = r30;
        r30 = "localAgentLearning.workspaces";
        r30 = Reflect.apply(r27, r1, [r30, r31]);
        r17.children = r30;
        r15 = Reflect.apply(r26, r1, [r18, r17]);
      }
      r14[5] = r15;
      r15 = r33.length;
      r2 = r15 > r0;
      r15 = null;
      if (r2) {
        r26 = r22.jsx;
        r18 = r19.default;
        r17 = {style: null, children: null};
        r31 = r28.hint;
        r30 = [];
        r30[0] = r31;
        r31 = r28.block;
        r30[1] = r31;
        r31 = {color: null};
        r35 = r23.textMuted;
        r31.color = r35;
        r30[2] = r31;
        r17.style = r30;
        r31 = {value: null};
        r30 = r33.join;
        r30 = Reflect.apply(r30, r33, [r34]);
        r31.value = r30;
        r30 = "localAgentLearning.recent";
        r30 = Reflect.apply(r27, r1, [r30, r31]);
        r17.children = r30;
        r15 = Reflect.apply(r26, r1, [r18, r17]);
      }
      r14[6] = r15;
      r15 = null;
      if (r29) {
        r26 = r22.jsx;
        r18 = r19.default;
        r17 = {style: null, children: null};
        r31 = r28.deviceId;
        r30 = [];
        r30[0] = r31;
        r31 = {color: null};
        r33 = r23.textMuted;
        r31.color = r33;
        r30[1] = r31;
        r17.style = r30;
        r29 = r29.deviceId;
        r17.children = r29;
        r15 = Reflect.apply(r26, r1, [r18, r17]);
      }
      r14[7] = r15;
      r11.children = r14;
      r12 = Reflect.apply(r13, r1, [r12, r11]);
      r11 = [];
      r11[0] = r12;
      r14 = r22.jsxs;
      r13 = r16.View;
      r12 = {style: null, children: null};
      r17 = r28.card;
      r15 = [];
      r15[0] = r17;
      r17 = r28.actionCard;
      r15[1] = r17;
      r17 = {backgroundColor: null};
      r18 = r23.cardBg;
      r17.backgroundColor = r18;
      r15[2] = r17;
      r12.style = r15;
      r18 = r22.jsxs;
      r17 = r16.Pressable;
      r15 = {style: null, disabled: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r26 = make25924(r25);
      r15.style = r26;
      r2 = r32 !== r3;
      r15.disabled = r2;
      r26 = make25925(r24);
      r15.onPress = r26;
      r31 = "localAgentLearning.actionRefresh";
      r26 = Reflect.apply(r27, r1, [r31]);
      r15.accessibilityLabel = r26;
      r30 = r22.jsx;
      r29 = r19.default;
      r26 = {style: null, children: null};
      r34 = r28.actionText;
      r33 = [];
      r33[0] = r34;
      r34 = {color: null};
      r35 = r23.primary;
      r34.color = r35;
      r33[1] = r34;
      r26.style = r33;
      r31 = Reflect.apply(r27, r1, [r31]);
      r26.children = r31;
      r29 = Reflect.apply(r30, r1, [r29, r26]);
      r26 = [];
      r26[0] = r29;
      r30 = "refresh";
      r29 = null;
      if (!(!(r32 === r30))) {
        r33 = r22.jsx;
        r31 = r16.ActivityIndicator;
        r30 = {size: "small", color: null};
        r34 = r23.primary;
        r30.color = r34;
        r29 = Reflect.apply(r33, r1, [r31, r30]);
      }
      r26[1] = r29;
      r15.children = r26;
      r17 = Reflect.apply(r18, r1, [r17, r15]);
      r15 = [];
      r15[0] = r17;
      r26 = r22.jsx;
      r18 = r16.View;
      r17 = {style: null};
      r30 = r28.separator;
      r29 = [];
      r29[0] = r30;
      r30 = {backgroundColor: null};
      r31 = r23.border;
      r30.backgroundColor = r31;
      r29[1] = r30;
      r17.style = r29;
      r17 = Reflect.apply(r26, r1, [r18, r17]);
      r15[1] = r17;
      r26 = r22.jsxs;
      r18 = r16.Pressable;
      r17 = {style: null, disabled: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r29 = make25926(r25);
      r17.style = r29;
      r17.disabled = r2;
      r29 = make25927(r24);
      r17.onPress = r29;
      r33 = "localAgentLearning.actionRethink";
      r29 = Reflect.apply(r27, r1, [r33]);
      r17.accessibilityLabel = r29;
      r31 = r22.jsx;
      r30 = r19.default;
      r29 = {style: null, children: null};
      r35 = r28.actionText;
      r34 = [];
      r34[0] = r35;
      r35 = {color: null};
      r36 = r23.primary;
      r35.color = r36;
      r34[1] = r35;
      r29.style = r34;
      r33 = Reflect.apply(r27, r1, [r33]);
      r29.children = r33;
      r30 = Reflect.apply(r31, r1, [r30, r29]);
      r29 = [];
      r29[0] = r30;
      r31 = "rethink";
      r30 = null;
      if (!(!(r32 === r31))) {
        r33 = r22.jsx;
        r32 = r16.ActivityIndicator;
        r31 = {size: "small", color: null};
        r34 = r23.primary;
        r31.color = r34;
        r30 = Reflect.apply(r33, r1, [r32, r31]);
      }
      r29[1] = r30;
      r17.children = r29;
      r17 = Reflect.apply(r26, r1, [r18, r17]);
      r15[2] = r17;
      r26 = r22.jsx;
      r18 = r16.View;
      r17 = {style: null};
      r30 = r28.separator;
      r29 = [];
      r29[0] = r30;
      r30 = {backgroundColor: null};
      r31 = r23.border;
      r30.backgroundColor = r31;
      r29[1] = r30;
      r17.style = r29;
      r17 = Reflect.apply(r26, r1, [r18, r17]);
      r15[3] = r17;
      r18 = r22.jsxs;
      r17 = r16.Pressable;
      r16 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r25 = make25928(r25);
      r16.style = r25;
      r24 = make25929(r24);
      r16.onPress = r24;
      r26 = "localAgentLearning.actionDelete";
      r24 = Reflect.apply(r27, r1, [r26]);
      r16.accessibilityLabel = r24;
      r25 = r22.jsx;
      r24 = r19.default;
      r19 = {style: null, children: null};
      r29 = r28.actionText;
      r28 = [];
      r28[0] = r29;
      r29 = {color: null};
      r30 = r23.errorSoft;
      r29.color = r30;
      r28[1] = r29;
      r19.style = r28;
      r26 = Reflect.apply(r27, r1, [r26]);
      r19.children = r26;
      r24 = Reflect.apply(r25, r1, [r24, r19]);
      r19 = [];
      r19[0] = r24;
      r22 = r22.jsx;
      r20 = r20[18];
      r20 = Reflect.apply(r21, r1, [r20]);
      r21 = r20.IconTrashOutline16;
      r20 = {size: 15, color: null};
      r23 = r23.errorSoft;
      r20.color = r23;
      r20 = Reflect.apply(r22, r1, [r21, r20]);
      r19[1] = r20;
      r16.children = r19;
      r16 = Reflect.apply(r18, r1, [r17, r16]);
      r15[4] = r16;
      r12.children = r15;
      r12 = Reflect.apply(r14, r1, [r13, r12]);
      r11[1] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      return r5;
    }, env);
  }

  // F25916
  function make25916(env) {
    return H.capture(function fn25916() {
      const value = env[0];
      const value2 = [];
      value2[0] = value;
      return value2;
    }, env);
  }

  // F25917 · startEdit
  function make25917(env) {
    return H.capture(function startEdit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = r3[12];
      r6 = r3[7];
      r0 = null;
      r2 = r6 == r0;
      r1 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.note;
      }
      if (!(!(r4 == r0))) {
        r4 = "";
      }
      r4 = Reflect.apply(r5, r1, [r4]);
      r3 = r3[10];
      r0 = true;
      r3 = Reflect.apply(r3, r1, [r0]);
      return r1;
    }, env);
  }

  // F25918 · style
  function make25918(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[9];
      r4 = r1.textBtn;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25919 · onPress
  function make25919(env) {
    return H.capture(function onPress() {
      const value = env[15];
      value();
      return void 0;
    }, env);
  }

  // F25920 · style
  function make25920(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[9];
      r4 = r1.textBtn;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25921 · onPress
  function make25921(env) {
    return H.capture(function onPress() {
      const value = env[10];
      return value(false);
    }, env);
  }

  // F25922 · style
  function make25922(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[9];
      r4 = r1.noteRow;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25923 · style
  function make25923(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[9];
      r4 = r1.noteRow;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25924 · style
  function make25924(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[9];
      r4 = r1.actionRow;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25925 · onPress
  function make25925(env) {
    return H.capture(function onPress() {
      const value = env[13];
      value();
      return void 0;
    }, env);
  }

  // F25926 · style
  function make25926(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[9];
      r4 = r1.actionRow;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25927 · onPress
  function make25927(env) {
    return H.capture(function onPress() {
      const value = env[14];
      value();
      return void 0;
    }, env);
  }

  // F25928 · style
  function make25928(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[9];
      r4 = r1.actionRow;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25929 · onPress
  function make25929(env) {
    return H.capture(function onPress() {
      const value = env[16];
      value();
      return void 0;
    }, env);
  }

  // F33449
  function make33449(env) {
    return H.capture(function fn33449() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37254(scope));
    }, env);
  }

  // F33450 · doRefresh
  function make33450(env) {
    return H.capture(function doRefresh() {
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

  // F33451
  function make33451(env) {
    return H.capture(function fn33451() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37255(scope));
    }, env);
  }

  // F33452 · doRethink
  function make33452(env) {
    return H.capture(function doRethink() {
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

  // F33453
  function make33453(env) {
    return H.capture(function fn33453() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make37256(scope));
    }, env);
  }

  // F33454 · saveNote
  function make33454(env) {
    return H.capture(function saveNote() {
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

  // F33455
  function make33455(env) {
    return H.capture(function fn33455() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37257(scope));
    }, env);
  }

  // F33456 · doDelete
  function make33456(env) {
    return H.capture(function doDelete() {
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

  // F37254 · ?anon_0_
  function make37254(env) {
    return H.capture(function fn37254() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 609; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = "refresh";
              r14 = void 0;
              r13 = true;
              r12 = env.p;
              r11 = r12.p;
              r10 = null;
              r9 = "localAgentLearning.refreshDone";
              r8 = "localAgentLearning.refreshFail";
              if (r17 === r7) { block = 575; continue; }
            case 69:
              handler = 540;
              r2 = r4;
              r1[5] = r4;
              r17 = r1[4];
              if (r16 === r17) { block = 377; continue; }
              if (r5 === r17) { block = 347; continue; }
              if (r4 === r17) { block = 195; continue; }
              if (r3 === r5) { block = 186; continue; }
              if (r3 === r4) { block = 146; continue; }
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[9];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 146:
              handler = 540;
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[9];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 186:
              handler = 540;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 195:
              handler = 540;
              if (r3 === r5) { block = 338; continue; }
              if (r3 === r4) { block = 298; continue; }
              r19 = r1[0];
              r17 = r1[1];
              r19[0] = r0;
              r20 = r17.p;
              r18 = r20[6];
              r17 = {title: null, message: null};
              r21 = r20[1];
              r17.title = r21;
              r20 = r20[3];
              r21 = r19[0];
              r19 = r8;
              if (!r21) { block = 257; continue; }
              r19 = r9;
            case 257:
              handler = 540;
              r19 = Reflect.apply(r20, r14, [r19]);
              r17.message = r19;
              r18 = Reflect.apply(r18, r14, [r17]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 298:
              handler = 540;
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[9];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 338:
              handler = 540;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 347:
              handler = 540;
              r18 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r16;
              r18 = r18.p;
              r18 = r18[9];
              r18 = Reflect.apply(r18, r14, [r10]);
              throw r17;
            case 377:
              handler = 540;
              if (r3 === r5) { block = 531; continue; }
              if (r3 === r4) { block = 512; continue; }
              r1[1] = r12;
              r17 = H.scope(null);
              r1[0] = r17;
              r17[0] = r14;
              r17 = r11[8];
              if (r17) { block = 493; continue; }
              r17 = r11[9];
              r17 = Reflect.apply(r17, r14, [r15]);
              r1[3] = r5;
              r17 = r12.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[11];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.pullDeviceProfile;
              r17 = r11[0];
              r18 = Reflect.apply(r18, r14, [r17, r13]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 493:
              handler = 540;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 512:
              handler = 540;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 531:
              handler = 540;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 540:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[2] = r17;
              r17 = r1[3];
              if (r16 === r17) { block = 566; continue; }
              r1[4] = r5;
              block = 69; continue;
            case 566:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 575:
              handler = -1;
              if (r3 === r5) { block = 607; continue; }
              if (r3 === r4) { block = 595; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 595:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 607:
              handler = -1;
              throw r0;
            case 609:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37255 · ?anon_0_
  function make37255(env) {
    return H.capture(function fn37255() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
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
              if (r0 === r4) { block = 970; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r22 = r2;
              r7 = 3;
              r21 = 0;
              r20 = "localAgentLearning.rethinkTitle";
              r19 = void 0;
              r18 = "localAgentLearning.rethinkMessage";
              r17 = "localAgentLearning.actionRethink";
              r5 = 1;
              r16 = "localAgentLearning.rethinkDisabled";
              r15 = env.p;
              r14 = r15.p;
              r13 = "rethink";
              r12 = 4;
              r11 = null;
              r10 = 5;
              r9 = "localAgentLearning.rethinkDone";
              r8 = "localAgentLearning.rethinkFail";
              if (r22 === r7) { block = 936; continue; }
            case 91:
              handler = 901;
              r2 = r4;
              r1[5] = r4;
              r22 = r1[4];
              if (r21 === r22) { block = 647; continue; }
              if (r5 === r22) { block = 592; continue; }
              if (r4 === r22) { block = 418; continue; }
              if (r7 === r22) { block = 388; continue; }
              if (r12 === r22) { block = 231; continue; }
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 182; continue; }
              r1[3] = r21;
              r22 = r1[1];
              r22 = r22.p;
              r22 = r22[9];
              r22 = Reflect.apply(r22, r19, [r11]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 182:
              handler = 901;
              r1[3] = r21;
              r22 = r1[1];
              r22 = r22.p;
              r22 = r22[9];
              r22 = Reflect.apply(r22, r19, [r11]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 222:
              handler = 901;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 231:
              handler = 901;
              if (r3 === r5) { block = 379; continue; }
              if (r3 === r4) { block = 339; continue; }
              r24 = r1[0];
              r22 = r1[1];
              r24[1] = r0;
              r25 = r22.p;
              r23 = r25[6];
              r22 = {title: null, message: null};
              r26 = r25[1];
              r22.title = r26;
              r25 = r25[3];
              r24 = r24[1];
              r26 = r24.ok;
              r24 = r8;
              if (!r26) { block = 298; continue; }
              r24 = r9;
            case 298:
              handler = 901;
              r24 = Reflect.apply(r25, r19, [r24]);
              r22.message = r24;
              r23 = Reflect.apply(r23, r19, [r22]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 339:
              handler = 901;
              r1[3] = r21;
              r22 = r1[1];
              r22 = r22.p;
              r22 = r22[9];
              r22 = Reflect.apply(r22, r19, [r11]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 379:
              handler = 901;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 388:
              handler = 901;
              r23 = r1[1];
              r22 = r1[2];
              r6 = r22;
              r1[3] = r21;
              r23 = r23.p;
              r23 = r23[9];
              r23 = Reflect.apply(r23, r19, [r11]);
              throw r22;
            case 418:
              handler = 901;
              if (r3 === r5) { block = 583; continue; }
              if (r3 === r4) { block = 564; continue; }
              r22 = r1[0];
              r22[0] = r0;
              r22 = r22[0];
              if (r22) { block = 466; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 466:
              handler = 901;
              r22 = r1[1];
              r22 = r22.p;
              r22 = r22[9];
              r22 = Reflect.apply(r22, r19, [r13]);
              r22 = r1[1];
              r1[3] = r5;
              r23 = r22.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[14];
              r23 = Reflect.apply(r24, r19, [r23]);
              r24 = r23.studyDeviceProfile;
              r22 = r22.p;
              r23 = r22[0];
              r22 = r22[3];
              r23 = Reflect.apply(r24, r19, [r23, r19, r22]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 564:
              handler = 901;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 583:
              handler = 901;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 592:
              handler = 901;
              if (r3 === r5) { block = 638; continue; }
              if (r3 === r4) { block = 619; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 619:
              handler = 901;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 638:
              handler = 901;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 647:
              handler = 901;
              if (r3 === r5) { block = 892; continue; }
              if (r3 === r4) { block = 873; continue; }
              r1[1] = r15;
              r22 = H.scope(null);
              r1[0] = r22;
              r22[0] = r19;
              r22[1] = r19;
              r22 = r14[8];
              if (r22) { block = 854; continue; }
              r22 = r14[4];
              r22 = r22.modelEnabled;
              if (r22) { block = 769; continue; }
              r23 = r14[6];
              r22 = {title: null, message: null};
              r24 = r14[1];
              r22.title = r24;
              r24 = r14[3];
              r24 = Reflect.apply(r24, r19, [r16]);
              r22.message = r24;
              r23 = Reflect.apply(r23, r19, [r22]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 769:
              handler = 901;
              r23 = r14[5];
              r22 = {title: null, message: null, confirmText: null};
              r24 = r14[3];
              r24 = Reflect.apply(r24, r19, [r20]);
              r22.title = r24;
              r24 = r14[3];
              r24 = Reflect.apply(r24, r19, [r18]);
              r22.message = r24;
              r24 = r14[3];
              r24 = Reflect.apply(r24, r19, [r17]);
              r22.confirmText = r24;
              r23 = Reflect.apply(r23, r19, [r22]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 854:
              handler = 901;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 873:
              handler = 901;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 892:
              handler = 901;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 901:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[2] = r22;
              r22 = r1[3];
              if (r21 === r22) { block = 927; continue; }
              r1[4] = r7;
              block = 91; continue;
            case 927:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 936:
              handler = -1;
              if (r3 === r5) { block = 968; continue; }
              if (r3 === r4) { block = 956; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 956:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 968:
              handler = -1;
              throw r0;
            case 970:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37256 · ?anon_0_
  function make37256(env) {
    return H.capture(function fn37256() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 303; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 266; continue; }
              handler = 255;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 135; continue; }
              r5 = 1;
              if (r3 === r5) { block = 126; continue; }
              if (r3 === r4) { block = 107; continue; }
              r5 = r1[0];
              r5 = r5.p;
              r8 = r5[10];
              r7 = false;
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 107:
              handler = 255;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 126:
              handler = 255;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 135:
              handler = 255;
              r5 = 1;
              if (r3 === r5) { block = 246; continue; }
              if (r3 === r4) { block = 227; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[13];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.setLocalNote;
              r7 = r7.p;
              r8 = r7[0];
              r7 = r7[11];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 227:
              handler = 255;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 246:
              handler = 255;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 255:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 266:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 301; continue; }
              if (r3 === r4) { block = 289; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 289:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 301:
              handler = -1;
              throw r0;
            case 303:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37257 · ?anon_0_
  function make37257(env) {
    return H.capture(function fn37257() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 520; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 483; continue; }
              handler = 472;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 285; continue; }
              r5 = 1;
              if (r5 === r7) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 111; continue; }
              r7 = r1[1];
              r7 = r7.p;
              r8 = r7[2];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 111:
              handler = 472;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 130:
              handler = 472;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 139:
              handler = 472;
              if (r3 === r5) { block = 276; continue; }
              if (r3 === r4) { block = 257; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r7 = r7[0];
              if (r7) { block = 184; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 184:
              handler = 472;
              r7 = r1[1];
              r8 = r7.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[13];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.deleteDeviceProfile;
              r7 = r7.p;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 257:
              handler = 472;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 276:
              handler = 472;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 285:
              handler = 472;
              r5 = 1;
              if (r3 === r5) { block = 463; continue; }
              if (r3 === r4) { block = 444; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r9 = void 0;
              r8[0] = r9;
              r10 = r7.p;
              r8 = r10[5];
              r7 = {title: null, message: null, confirmText: null};
              r11 = r10[3];
              r13 = {name: null};
              r10 = r10[1];
              r13.name = r10;
              r12 = "localAgentLearning.deleteTitle";
              r12 = Reflect.apply(r11, r9, [r12, r13]);
              r7.title = r12;
              r12 = {name: null};
              r12.name = r10;
              r10 = "localAgentLearning.deleteMessage";
              r10 = Reflect.apply(r11, r9, [r10, r12]);
              r7.message = r10;
              r10 = "localAgentLearning.actionDelete";
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.confirmText = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 444:
              handler = 472;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 463:
              handler = 472;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 472:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 483:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 518; continue; }
              if (r3 === r4) { block = 506; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 506:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 518:
              handler = -1;
              throw r0;
            case 520:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2180(void 0);
};
