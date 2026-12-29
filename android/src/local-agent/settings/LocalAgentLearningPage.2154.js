// Metro 2154 · LocalAgentLearningPage
module.exports = function(H) {
  // F2155
  function make2155(env) {
    return H.capture(function module2154(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15150(scope);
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
      const get_memo = value7.memo;
      const fn_DeviceRow = make15151(scope);
      const value19 = get_memo(fn_DeviceRow);
      scope[9] = value19;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value20 = {flex: null, content: null, list: null, sectionHead: null, headAction: null, headActionText: null, card: null, deviceCard: null, switchCard: null, emptyCard: null, separator: null, switchRow: null, copy: null, switchTitle: null, hint: null, name: null, summary: null, trailing: null, updated: null, icon: null};
      const value21 = {flex: 1};
      value20.flex = value21;
      const value22 = {paddingHorizontal: 16, paddingTop: 12};
      value20.content = value22;
      const value23 = {paddingHorizontal: 16, paddingTop: 8, paddingBottom: 32};
      value20.list = value23;
      const value24 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingRight: 4};
      value20.sectionHead = value24;
      const value25 = {paddingVertical: 2, paddingLeft: 6};
      value20.headAction = value25;
      const value26 = {fontSize: 13, lineHeight: 18};
      value20.headActionText = value26;
      const value27 = {borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 14, paddingVertical: 12};
      value20.card = value27;
      const value28 = {borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 14, paddingVertical: 6, marginBottom: 8, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10};
      value20.deviceCard = value28;
      const value29 = {paddingVertical: 2};
      value20.switchCard = value29;
      const value30 = {marginBottom: 12};
      value20.emptyCard = value30;
      const value31 = {height: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value31.height = get_hairlineWidth;
      value20.separator = value31;
      const value32 = {flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10};
      value20.switchRow = value32;
      const value33 = {flex: 1, minWidth: 0, gap: 2, justifyContent: "center"};
      value20.copy = value33;
      const value34 = {fontSize: 15, lineHeight: 21};
      value20.switchTitle = value34;
      const value35 = {fontSize: 12, lineHeight: 18};
      value20.hint = value35;
      const value36 = {fontSize: 15, lineHeight: 21, flex: 1, minWidth: 0};
      value20.name = value36;
      const value37 = {fontSize: 12, lineHeight: 17, flex: 1, minWidth: 0};
      value20.summary = value37;
      const value38 = {flexDirection: "row", alignItems: "center", gap: 6};
      value20.trailing = value38;
      const value39 = {fontSize: 11, lineHeight: 16, textAlign: "right"};
      value20.updated = value39;
      const value40 = {width: 24, alignItems: "center", justifyContent: "center"};
      value20.icon = value40;
      const value41 = Reflect.apply(get_create, get_StyleSheet, [value20]);
      scope[10] = value41;
      return void 0;
    }, env);
  }

  // F15150 · LocalAgentLearningPage
  function make15150(env) {
    return H.capture(function LocalAgentLearningPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, step;
      r4 = env;
      r29 = H.scope(env);
      r6 = arg1;
      r9 = r6.devices;
      r29[0] = r9;
      r5 = r6.onOpenDevice;
      r29[1] = r5;
      r7 = r6.onBack;
      r1 = void 0;
      r29[2] = r1;
      r29[3] = r1;
      r29[4] = r1;
      r29[5] = r1;
      r29[6] = r1;
      r29[7] = r1;
      r29[8] = r1;
      r29[9] = r1;
      r29[10] = r1;
      r29[11] = r1;
      r29[12] = r1;
      r29[13] = r1;
      r27 = r4[0];
      r26 = r4[1];
      r6 = r26[11];
      r6 = Reflect.apply(r27, r1, [r6]);
      r6 = r6.useT;
      r22 = Reflect.apply(r6, r1, []);
      r29[2] = r22;
      r6 = r26[10];
      r6 = Reflect.apply(r27, r1, [r6]);
      r6 = r6.useTheme;
      r6 = Reflect.apply(r6, r1, []);
      r24 = r6.colors;
      r6 = r26[16];
      r6 = Reflect.apply(r27, r1, [r6]);
      r6 = r6.useDeviceProfiles;
      r17 = Reflect.apply(r6, r1, []);
      r29[3] = r17;
      r6 = r26[17];
      r6 = Reflect.apply(r27, r1, [r6]);
      r6 = r6.useDeviceLearningSwitches;
      r6 = Reflect.apply(r6, r1, []);
      r36 = r6.switches;
      r29[4] = r36;
      r6 = r6.update;
      r29[5] = r6;
      r6 = r26[18];
      r6 = Reflect.apply(r27, r1, [r6]);
      r6 = r6.useDialog;
      r6 = Reflect.apply(r6, r1, []);
      r8 = r6.confirm;
      r29[6] = r8;
      r6 = r6.notice;
      r29[7] = r6;
      r6 = r4[3];
      r8 = r6.useState;
      r2 = false;
      r10 = Reflect.apply(r8, r1, [r2]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r2 = r12 === r1;
      r28 = void 0;
      if (!(r2)) {
        r28 = r10;
      }
      r29[8] = r28;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r29[9] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = "localAgentLearning.title";
      r8 = Reflect.apply(r22, r1, [r8]);
      r29[10] = r8;
      r12 = r6.useMemo;
      r11 = [];
      r11[0] = r9;
      r10 = make25709(r29);
      r14 = Reflect.apply(r12, r1, [r10, r11]);
      r29[11] = r14;
      r10 = r26[17];
      r10 = Reflect.apply(r27, r1, [r10]);
      r11 = r10.useDeviceProfileSync;
      r13 = r6.useMemo;
      r12 = [];
      r12[0] = r9;
      r10 = make25710(r29);
      r10 = Reflect.apply(r13, r1, [r10, r12]);
      r10 = Reflect.apply(r11, r1, [r10]);
      r10 = r26[17];
      r10 = Reflect.apply(r27, r1, [r10]);
      r10 = r10.useStaleProfilePrune;
      r12 = r6.useMemo;
      r11 = [];
      r11[0] = r9;
      r9 = make25711(r29);
      r9 = Reflect.apply(r12, r1, [r9, r11]);
      r9 = Reflect.apply(r10, r1, [r9]);
      r9 = make25712(r29);
      r29[12] = r9;
      r9 = H.scope(r29);
      r9[0] = r1;
      r10 = r4[2];
      r11 = r10.default;
      r10 = make33364(r9);
      r10 = Reflect.apply(r11, r1, [r10]);
      r9[0] = r10;
      r9 = make33365(r9);
      r29[13] = r9;
      r9 = r6.useCallback;
      r6 = [];
      r6[0] = r14;
      r6[1] = r5;
      r6[2] = r22;
      r5 = make25713(r29);
      r16 = Reflect.apply(r9, r1, [r5, r6]);
      r19 = r4[8];
      r9 = r19.jsxs;
      r15 = r4[4];
      r6 = r15.View;
      r5 = {style: null, children: null};
      r21 = r4[10];
      r10 = r21.content;
      r5.style = r10;
      r12 = r19.jsx;
      r18 = r4[6];
      r11 = r18.default;
      r10 = {style: null, children: null};
      r13 = r26[12];
      r13 = Reflect.apply(r27, r1, [r13]);
      r13 = r13.localAgentStyles;
      r20 = r13.groupTitle;
      r13 = [];
      r13[0] = r20;
      r20 = {color: null};
      r23 = r24.textMuted;
      r20.color = r23;
      r13[1] = r20;
      r10.style = r13;
      r13 = "settings.localAgent.learningTitle";
      r13 = Reflect.apply(r22, r1, [r13]);
      r10.children = r13;
      r11 = Reflect.apply(r12, r1, [r11, r10]);
      r10 = [];
      r10[0] = r11;
      r13 = r19.jsxs;
      r12 = r15.View;
      r11 = {style: null, children: null};
      r23 = r21.card;
      r20 = [];
      r20[0] = r23;
      r23 = r21.switchCard;
      r20[1] = r23;
      r23 = {backgroundColor: null};
      r25 = r24.cardBg;
      r23.backgroundColor = r25;
      r20[2] = r23;
      r11.style = r20;
      r25 = r19.jsxs;
      r23 = r15.View;
      r20 = {style: null, children: null};
      r30 = r21.switchRow;
      r20.style = r30;
      r32 = r19.jsxs;
      r31 = r15.View;
      r30 = {style: null, children: null};
      r33 = r21.copy;
      r30.style = r33;
      r37 = r19.jsx;
      r34 = r18.default;
      r33 = {style: null, children: null};
      r38 = r21.switchTitle;
      r35 = [];
      r35[0] = r38;
      r38 = {color: null};
      r39 = r24.text;
      r38.color = r39;
      r35[1] = r38;
      r33.style = r35;
      r35 = "settings.localAgent.learningPassive";
      r38 = Reflect.apply(r22, r1, [r35]);
      r33.children = r38;
      r34 = Reflect.apply(r37, r1, [r34, r33]);
      r33 = [];
      r33[0] = r34;
      r38 = r19.jsx;
      r37 = r18.default;
      r34 = {style: null, children: null};
      r40 = r21.hint;
      r39 = [];
      r39[0] = r40;
      r40 = {color: null};
      r41 = r24.textMuted;
      r40.color = r41;
      r39[1] = r40;
      r34.style = r39;
      r39 = "settings.localAgent.learningPassiveDesc";
      r39 = Reflect.apply(r22, r1, [r39]);
      r34.children = r39;
      r34 = Reflect.apply(r38, r1, [r37, r34]);
      r33[1] = r34;
      r30.children = r33;
      r31 = Reflect.apply(r32, r1, [r31, r30]);
      r30 = [];
      r30[0] = r31;
      r34 = r19.jsx;
      r32 = r4[7];
      r33 = r32.default;
      r31 = {value: null, onValueChange: null, accessibilityLabel: null};
      r37 = r36.passiveEnabled;
      r31.value = r37;
      r37 = make25714(r29);
      r31.onValueChange = r37;
      r35 = Reflect.apply(r22, r1, [r35]);
      r31.accessibilityLabel = r35;
      r31 = Reflect.apply(r34, r1, [r33, r31]);
      r30[1] = r31;
      r20.children = r30;
      r23 = Reflect.apply(r25, r1, [r23, r20]);
      r20 = [];
      r20[0] = r23;
      r30 = r19.jsx;
      r25 = r15.View;
      r23 = {style: null};
      r33 = r21.separator;
      r31 = [];
      r31[0] = r33;
      r33 = {backgroundColor: null};
      r34 = r24.border;
      r33.backgroundColor = r34;
      r31[1] = r33;
      r23.style = r31;
      r23 = Reflect.apply(r30, r1, [r25, r23]);
      r20[1] = r23;
      r30 = r19.jsxs;
      r25 = r15.View;
      r23 = {style: null, children: null};
      r31 = r21.switchRow;
      r23.style = r31;
      r34 = r19.jsxs;
      r33 = r15.View;
      r31 = {style: null, children: null};
      r35 = r21.copy;
      r31.style = r35;
      r39 = r19.jsx;
      r38 = r18.default;
      r37 = {style: null, children: null};
      r40 = r21.switchTitle;
      r35 = [];
      r35[0] = r40;
      r40 = {color: null};
      r41 = r24.text;
      r40.color = r41;
      r35[1] = r40;
      r37.style = r35;
      r35 = "settings.localAgent.learningActive";
      r40 = Reflect.apply(r22, r1, [r35]);
      r37.children = r40;
      r38 = Reflect.apply(r39, r1, [r38, r37]);
      r37 = [];
      r37[0] = r38;
      r40 = r19.jsx;
      r39 = r18.default;
      r38 = {style: null, children: null};
      r42 = r21.hint;
      r41 = [];
      r41[0] = r42;
      r42 = {color: null};
      r43 = r24.textMuted;
      r42.color = r43;
      r41[1] = r42;
      r38.style = r41;
      r41 = "settings.localAgent.learningActiveDesc";
      r41 = Reflect.apply(r22, r1, [r41]);
      r38.children = r41;
      r38 = Reflect.apply(r40, r1, [r39, r38]);
      r37[1] = r38;
      r31.children = r37;
      r33 = Reflect.apply(r34, r1, [r33, r31]);
      r31 = [];
      r31[0] = r33;
      r34 = r19.jsx;
      r33 = r32.default;
      r32 = {value: null, onValueChange: null, accessibilityLabel: null};
      r36 = r36.modelEnabled;
      r32.value = r36;
      r36 = make25715(r29);
      r32.onValueChange = r36;
      r35 = Reflect.apply(r22, r1, [r35]);
      r32.accessibilityLabel = r35;
      r32 = Reflect.apply(r34, r1, [r33, r32]);
      r31[1] = r32;
      r23.children = r31;
      r23 = Reflect.apply(r30, r1, [r25, r23]);
      r20[2] = r23;
      r11.children = r20;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r10[1] = r11;
      r13 = r19.jsxs;
      r12 = r15.View;
      r11 = {style: null, children: null};
      r20 = r21.sectionHead;
      r11.style = r20;
      r25 = r19.jsx;
      r23 = r18.default;
      r20 = {style: null, children: null};
      r26 = r26[12];
      r26 = Reflect.apply(r27, r1, [r26]);
      r26 = r26.localAgentStyles;
      r27 = r26.groupTitle;
      r26 = [];
      r26[0] = r27;
      r27 = {color: null};
      r30 = r24.textMuted;
      r27.color = r30;
      r26[1] = r27;
      r20.style = r26;
      r26 = "localAgentLearning.devicesTitle";
      r26 = Reflect.apply(r22, r1, [r26]);
      r20.children = r26;
      r23 = Reflect.apply(r25, r1, [r23, r20]);
      r20 = [];
      r20[0] = r23;
      r23 = r17.length;
      r0 = 0;
      r2 = r23 > r0;
      r23 = null;
      if (r2) {
        r27 = r19.jsx;
        r26 = r15.Pressable;
        r25 = {style: null, onPress: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, children: null};
        r30 = make25716(r4);
        r25.style = r30;
        r29 = make25717(r29);
        r25.onPress = r29;
        r25.disabled = r28;
        r31 = "localAgentLearning.clearAll";
        r29 = Reflect.apply(r22, r1, [r31]);
        r25.accessibilityLabel = r29;
        r29 = {disabled: null};
        r29.disabled = r28;
        r25.accessibilityState = r29;
        r30 = r19.jsx;
        r29 = r18.default;
        r33 = r21.headActionText;
        r32 = [];
        r32[0] = r33;
        if (!(r28)) {
          r34 = r24.errorSoft;
        } else {
          r34 = r24.textMuted;
        }
        r28 = {style: null, children: null};
        r33 = {color: null};
        r33.color = r34;
        r32[1] = r33;
        r28.style = r32;
        r31 = Reflect.apply(r22, r1, [r31]);
        r28.children = r31;
        r28 = Reflect.apply(r30, r1, [r29, r28]);
        r25.children = r28;
        r23 = Reflect.apply(r27, r1, [r26, r25]);
      }
      r20[1] = r23;
      r11.children = r20;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r10[2] = r11;
      r5.children = r10;
      r11 = Reflect.apply(r9, r1, [r6, r5]);
      r6 = r19.jsx;
      r4 = r4[5];
      r5 = r4.default;
      r4 = {title: null, onBack: null, children: null};
      r4.title = r8;
      r4.onBack = r7;
      r9 = r19.jsxs;
      r8 = r15.View;
      r7 = {style: null, children: null};
      r10 = r21.flex;
      r7.style = r10;
      r10 = [];
      r10[0] = r11;
      r13 = r19.jsx;
      r12 = r15.FlatList;
      r11 = {style: null, contentContainerStyle: null, data: null, keyExtractor: null, renderItem: null, ListEmptyComponent: null, extraData: null, initialNumToRender: 12, maxToRenderPerBatch: 20, windowSize: 7, removeClippedSubviews: true, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled"};
      r20 = r21.flex;
      r11.style = r20;
      r20 = r21.list;
      r11.contentContainerStyle = r20;
      r11.data = r17;
      r17 = make25718(r1);
      r11.keyExtractor = r17;
      r11.renderItem = r16;
      r17 = r19.jsx;
      r16 = r15.View;
      r15 = {style: null, children: null};
      r23 = r21.card;
      r20 = [];
      r20[0] = r23;
      r23 = r21.emptyCard;
      r20[1] = r23;
      r23 = {backgroundColor: null};
      r25 = r24.cardBg;
      r23.backgroundColor = r25;
      r20[2] = r23;
      r15.style = r20;
      r20 = r19.jsx;
      r19 = r18.default;
      r18 = {style: null, children: null};
      r23 = r21.hint;
      r21 = [];
      r21[0] = r23;
      r23 = {color: null};
      r24 = r24.textMuted;
      r23.color = r24;
      r21[1] = r23;
      r18.style = r21;
      r21 = "localAgentLearning.empty";
      r21 = Reflect.apply(r22, r1, [r21]);
      r18.children = r21;
      r18 = Reflect.apply(r20, r1, [r19, r18]);
      r15.children = r18;
      r15 = Reflect.apply(r17, r1, [r16, r15]);
      r11.ListEmptyComponent = r15;
      r11.extraData = r14;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r10[1] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F15151 · DeviceRow
  function make15151(env) {
    return H.capture(function DeviceRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = H.scope(env);
            r7 = arg1;
            r13 = r3[0];
            r2 = r3[1];
            r4 = r2[9];
            r1 = void 0;
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.c;
            r0 = 43;
            r4 = Reflect.apply(r4, r1, [r0]);
            r16 = r7.profile;
            r14 = r7.name;
            r6 = r7.platform;
            r17 = r7.summary;
            r10 = r7.onPress;
            r7 = r2[10];
            r7 = Reflect.apply(r13, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r8 = r7.colors;
            r5[0] = r8;
            r7 = r2[11];
            r7 = Reflect.apply(r13, r1, [r7]);
            r7 = r7.useT;
            r12 = Reflect.apply(r7, r1, []);
            r9 = r4[0];
            r7 = r8.cardBg;
            if (!(r9 === r7)) { block = 132; continue; }
            r9 = r4[1];
            block = 158; continue;
          case 132:
            r5 = make25719(r5);
            r7 = r8.cardBg;
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r5;
            r9 = r5;
          case 158:
            r5 = r4[2];
            if (!(r5 === r14)) { block = 180; continue; }
            r5 = r4[3];
            if (!(r5 === r12)) { block = 180; continue; }
            r7 = r4[4];
            block = 224; continue;
          case 180:
            r11 = {name: null};
            r11.name = r14;
            r5 = "localAgentLearning.openDevice";
            r5 = Reflect.apply(r12, r1, [r5, r11]);
            r0 = 2;
            r4[r0] = r14;
            r0 = 3;
            r4[r0] = r12;
            r0 = 4;
            r4[r0] = r5;
            r7 = r5;
          case 224:
            r5 = r4[5];
            if (!(r5 === r6)) { block = 238; continue; }
            r11 = r4[6];
            block = 275; continue;
          case 238:
            r5 = r2[13];
            r5 = Reflect.apply(r13, r1, [r5]);
            r5 = r5.deviceIconKind;
            r5 = Reflect.apply(r5, r1, [r6]);
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r5;
            r11 = r5;
          case 275:
            r6 = r4[7];
            r5 = r8.textSecondary;
            if (!(r6 === r5)) { block = 305; continue; }
            r5 = r4[8];
            if (!(r5 === r11)) { block = 305; continue; }
            r6 = r4[9];
            block = 430; continue;
          case 305:
            r19 = r3[8];
            r18 = r19.jsx;
            r5 = r3[4];
            r15 = r5.View;
            r5 = {style: null, children: null};
            r20 = r3[10];
            r20 = r20.icon;
            r5.style = r20;
            r21 = r19.jsx;
            r19 = r2[14];
            r19 = Reflect.apply(r13, r1, [r19]);
            r20 = r19.DevicePlatformIcon;
            r19 = {kind: null, size: 20, color: null};
            r19.kind = r11;
            r22 = r8.textSecondary;
            r19.color = r22;
            r19 = Reflect.apply(r21, r1, [r20, r19]);
            r5.children = r19;
            r5 = Reflect.apply(r18, r1, [r15, r5]);
            r15 = r8.textSecondary;
            r0 = 7;
            r4[r0] = r15;
            r0 = 8;
            r4[r0] = r11;
            r0 = 9;
            r4[r0] = r5;
            r6 = r5;
          case 430:
            r11 = r4[10];
            r5 = r8.text;
            if (!(r11 === r5)) { block = 449; continue; }
            r11 = r4[11];
            block = 507; continue;
          case 449:
            r5 = r3[10];
            r15 = r5.name;
            r5 = [];
            r5[0] = r15;
            r15 = {color: null};
            r18 = r8.text;
            r15.color = r18;
            r5[1] = r15;
            r15 = r8.text;
            r0 = 10;
            r4[r0] = r15;
            r0 = 11;
            r4[r0] = r5;
            r11 = r5;
          case 507:
            r5 = r4[12];
            if (!(r5 === r14)) { block = 529; continue; }
            r5 = r4[13];
            if (!(r5 === r11)) { block = 529; continue; }
            r15 = r4[14];
            block = 595; continue;
          case 529:
            r5 = r3[8];
            r19 = r5.jsx;
            r5 = r3[6];
            r18 = r5.default;
            r5 = {style: null, numberOfLines: 1, children: null};
            r5.style = r11;
            r5.children = r14;
            r5 = Reflect.apply(r19, r1, [r18, r5]);
            r0 = 12;
            r4[r0] = r14;
            r0 = 13;
            r4[r0] = r11;
            r0 = 14;
            r4[r0] = r5;
            r15 = r5;
          case 595:
            r11 = r4[15];
            r5 = r8.textMuted;
            if (!(r11 === r5)) { block = 614; continue; }
            r11 = r4[16];
            block = 672; continue;
          case 614:
            r5 = r3[10];
            r14 = r5.summary;
            r5 = [];
            r5[0] = r14;
            r14 = {color: null};
            r18 = r8.textMuted;
            r14.color = r18;
            r5[1] = r14;
            r14 = r8.textMuted;
            r0 = 15;
            r4[r0] = r14;
            r0 = 16;
            r4[r0] = r5;
            r11 = r5;
          case 672:
            r5 = r4[17];
            if (!(r5 === r17)) { block = 694; continue; }
            r5 = r4[18];
            if (!(r5 === r11)) { block = 694; continue; }
            r14 = r4[19];
            block = 760; continue;
          case 694:
            r5 = r3[8];
            r19 = r5.jsx;
            r5 = r3[6];
            r18 = r5.default;
            r5 = {style: null, numberOfLines: 1, children: null};
            r5.style = r11;
            r5.children = r17;
            r5 = Reflect.apply(r19, r1, [r18, r5]);
            r0 = 17;
            r4[r0] = r17;
            r0 = 18;
            r4[r0] = r11;
            r0 = 19;
            r4[r0] = r5;
            r14 = r5;
          case 760:
            r5 = r4[20];
            if (!(r5 === r15)) { block = 782; continue; }
            r5 = r4[21];
            if (!(r5 === r14)) { block = 782; continue; }
            r5 = r4[22];
            block = 866; continue;
          case 782:
            r11 = r3[8];
            r18 = r11.jsxs;
            r11 = r3[4];
            r17 = r11.View;
            r11 = {style: null, children: null};
            r19 = r3[10];
            r19 = r19.copy;
            r11.style = r19;
            r19 = [];
            r19[0] = r15;
            r19[1] = r14;
            r11.children = r19;
            r11 = Reflect.apply(r18, r1, [r17, r11]);
            r0 = 20;
            r4[r0] = r15;
            r0 = 21;
            r4[r0] = r14;
            r0 = 22;
            r4[r0] = r11;
            r5 = r11;
          case 866:
            r14 = r4[23];
            r11 = r8.textMuted;
            if (!(r14 === r11)) { block = 885; continue; }
            r15 = r4[24];
            block = 944; continue;
          case 885:
            r11 = r3[10];
            r14 = r11.updated;
            r11 = [];
            r11[0] = r14;
            r14 = {color: null};
            r17 = r8.textMuted;
            r14.color = r17;
            r11[1] = r14;
            r14 = r8.textMuted;
            r0 = 23;
            r4[r0] = r14;
            r0 = 24;
            r4[r0] = r11;
            r15 = r11;
          case 944:
            r14 = r4[25];
            r11 = r16.updatedAt;
            if (!(r14 === r11)) { block = 972; continue; }
            r11 = r4[26];
            if (!(r11 === r12)) { block = 972; continue; }
            r14 = r4[27];
            block = 1073; continue;
          case 972:
            r17 = {time: null};
            r24 = r16.updatedAt;
            r11 = globalThis;
            r11 = H.globalValue("Date");
            r18 = void 0;
            r25 = r18;
            r11 = Reflect.construct(r11, [r24]);
            r19 = H.isObject(r11) ? r11 : r18;
            r18 = r19.toLocaleString;
            r11 = {month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit"};
            r11 = Reflect.apply(r18, r19, [r1, r11]);
            r17.time = r11;
            r11 = "localAgentLearning.updated";
            r11 = Reflect.apply(r12, r1, [r11, r17]);
            r16 = r16.updatedAt;
            r0 = 25;
            r4[r0] = r16;
            r0 = 26;
            r4[r0] = r12;
            r0 = 27;
            r4[r0] = r11;
            r14 = r11;
          case 1073:
            r11 = r4[28];
            if (!(r11 === r15)) { block = 1095; continue; }
            r11 = r4[29];
            if (!(r11 === r14)) { block = 1095; continue; }
            r12 = r4[30];
            block = 1161; continue;
          case 1095:
            r11 = r3[8];
            r17 = r11.jsx;
            r11 = r3[6];
            r16 = r11.default;
            r11 = {style: null, numberOfLines: 1, children: null};
            r11.style = r15;
            r11.children = r14;
            r11 = Reflect.apply(r17, r1, [r16, r11]);
            r0 = 28;
            r4[r0] = r15;
            r0 = 29;
            r4[r0] = r14;
            r0 = 30;
            r4[r0] = r11;
            r12 = r11;
          case 1161:
            r14 = r4[31];
            r11 = r8.textMuted;
            if (!(r14 === r11)) { block = 1180; continue; }
            r11 = r4[32];
            block = 1251; continue;
          case 1180:
            r14 = r3[8];
            r14 = r14.jsx;
            r2 = r2[15];
            r2 = Reflect.apply(r13, r1, [r2]);
            r13 = r2.IconChevronRightOutline14;
            r2 = {size: 14, color: null};
            r15 = r8.textMuted;
            r2.color = r15;
            r2 = Reflect.apply(r14, r1, [r13, r2]);
            r8 = r8.textMuted;
            r0 = 31;
            r4[r0] = r8;
            r0 = 32;
            r4[r0] = r2;
            r11 = r2;
          case 1251:
            r2 = r4[33];
            if (!(r2 === r12)) { block = 1273; continue; }
            r2 = r4[34];
            if (!(r2 === r11)) { block = 1273; continue; }
            r8 = r4[35];
            block = 1357; continue;
          case 1273:
            r2 = r3[8];
            r14 = r2.jsxs;
            r2 = r3[4];
            r13 = r2.View;
            r2 = {style: null, children: null};
            r15 = r3[10];
            r15 = r15.trailing;
            r2.style = r15;
            r15 = [];
            r15[0] = r12;
            r15[1] = r11;
            r2.children = r15;
            r2 = Reflect.apply(r14, r1, [r13, r2]);
            r0 = 33;
            r4[r0] = r12;
            r0 = 34;
            r4[r0] = r11;
            r0 = 35;
            r4[r0] = r2;
            r8 = r2;
          case 1357:
            r2 = r4[36];
            if (!(r2 === r10)) { block = 1411; continue; }
            r2 = r4[37];
            if (!(r2 === r9)) { block = 1411; continue; }
            r2 = r4[38];
            if (!(r2 === r8)) { block = 1411; continue; }
            r2 = r4[39];
            if (!(r2 === r7)) { block = 1411; continue; }
            r2 = r4[40];
            if (!(r2 === r6)) { block = 1411; continue; }
            r2 = r4[41];
            if (!(r2 === r5)) { block = 1411; continue; }
            r2 = r4[42];
            block = 1529; continue;
          case 1411:
            r11 = r3[8];
            r12 = r11.jsxs;
            r3 = r3[4];
            r11 = r3.Pressable;
            r3 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r3.style = r9;
            r3.onPress = r10;
            r3.accessibilityLabel = r7;
            r13 = [];
            r13[0] = r6;
            r13[1] = r5;
            r13[2] = r8;
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 36;
            r4[r0] = r10;
            r0 = 37;
            r4[r0] = r9;
            r0 = 38;
            r4[r0] = r8;
            r0 = 39;
            r4[r0] = r7;
            r0 = 40;
            r4[r0] = r6;
            r0 = 41;
            r4[r0] = r5;
            r0 = 42;
            r4[r0] = r3;
            r2 = r3;
          case 1529:
            return r2;
        }
      }
    }, env);
  }

  // F25709
  function make25709(env) {
    return H.capture(function fn25709() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = globalThis;
      r3 = H.globalValue("Map");
      r1 = env;
      r4 = r1[0];
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = [];
      }
      r2 = r4.map;
      r0 = void 0;
      r1 = make33360(r0);
      r5 = Reflect.apply(r2, r4, [r1]);
      r2 = void 0;
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      return r1;
    }, env);
  }

  // F25710
  function make25710(env) {
    return H.capture(function fn25710() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = [];
      }
      r2 = r3.map;
      r0 = void 0;
      r1 = make33361(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F25711
  function make25711(env) {
    return H.capture(function fn25711() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r6 = r3[0];
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r5 = r6.map;
        r4 = make33362(r0);
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      if (!(!(r3 == r1))) {
        r3 = [];
      }
      return r3;
    }, env);
  }

  // F25712 · toggle
  function make25712(env) {
    return H.capture(function toggle(arg1, arg2) {
    }, env);
  }

  // F25713
  function make25713(env) {
    return H.capture(function fn25713(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r7 = H.scope(env);
            r4 = arg1;
            r11 = r4.item;
            r7[0] = r11;
            r8 = r6[11];
            r5 = r8.get;
            r4 = r11.deviceId;
            r4 = Reflect.apply(r5, r8, [r4]);
            r2 = null;
            r3 = r4 == r2;
            r1 = void 0;
            r10 = void 0;
            if (r3) { block = 73; continue; }
            r8 = r4.name;
            r3 = r8 == r2;
            r10 = void 0;
            if (r3) { block = 73; continue; }
            r5 = r8.trim;
            r10 = Reflect.apply(r5, r8, []);
          case 73:
            if (r10) { block = 102; continue; }
            r9 = r11.name;
            r3 = r9 == r2;
            r5 = void 0;
            if (r3) { block = 99; continue; }
            r8 = r9.trim;
            r5 = Reflect.apply(r8, r9, []);
          case 99:
            r10 = r5;
          case 102:
            if (r10) { block = 110; continue; }
            r10 = r11.deviceId;
          case 110:
            r3 = r4 == r2;
            r9 = void 0;
            if (r3) { block = 143; continue; }
            r5 = r4.hostPlatform;
            r3 = r5 == r2;
            r9 = void 0;
            if (r3) { block = 143; continue; }
            r4 = r5.trim;
            r9 = Reflect.apply(r4, r5, []);
          case 143:
            if (r9) { block = 173; continue; }
            r8 = r11.platform;
            r3 = r8 == r2;
            r4 = void 0;
            if (r3) { block = 170; continue; }
            r5 = r8.trim;
            r4 = Reflect.apply(r5, r8, []);
          case 170:
            r9 = r4;
          case 173:
            r12 = r11.workspaces;
            if (!(r12 == r2)) { block = 187; continue; }
            r12 = [];
          case 187:
            r8 = r12.filter;
            r4 = globalThis;
            r5 = H.globalValue("Boolean");
            r5 = Reflect.apply(r8, r12, [r5]);
            r13 = r5.length;
            r8 = r11.recentTitles;
            if (!(r8 == r2)) { block = 224; continue; }
            r8 = [];
          case 224:
            r5 = r8.filter;
            r4 = H.globalValue("Boolean");
            r4 = Reflect.apply(r5, r8, [r4]);
            r5 = r4.length;
            r12 = r11.note;
            r2 = r12 == r2;
            r8 = void 0;
            if (r2) { block = 269; continue; }
            r4 = r12.trim;
            r8 = Reflect.apply(r4, r12, []);
          case 269:
            if (r8) { block = 328; continue; }
            r0 = 0;
            if (r13 > r0) { block = 297; continue; }
            if (r5 > r0) { block = 297; continue; }
            r12 = r6[2];
            r4 = "localAgentLearning.noSummary";
            r4 = Reflect.apply(r12, r1, [r4]);
            block = 325; continue;
          case 297:
            r12 = r6[2];
            r6 = {workspaces: null, sessions: null};
            r6.workspaces = r13;
            r6.sessions = r5;
            r5 = "localAgentLearning.signalsSummary";
            r4 = Reflect.apply(r12, r1, [r5, r6]);
          case 325:
            r8 = r4;
          case 328:
            r4 = env.p;
            r5 = r4[8];
            r6 = r5.jsx;
            r5 = r4[9];
            r4 = {profile: null, name: null, platform: null, summary: null, onPress: null};
            r4.profile = r11;
            r4.name = r10;
            r4.platform = r9;
            r4.summary = r8;
            r7 = make33366(r7);
            r4.onPress = r7;
            r4 = Reflect.apply(r6, r1, [r5, r4]);
            return r4;
        }
      }
    }, env);
  }

  // F25714 · onValueChange
  function make25714(env) {
    return H.capture(function onValueChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[12];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r2 = arg1;
      r3 = {};
      r5 = r1[4];
      r6 = r3;
      r4 = H.spread(r6, r5);
      H.own(r3, "passiveEnabled", r2);
      r2 = r1[5];
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.then;
      r1 = make33363(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F25715 · onValueChange
  function make25715(env) {
    return H.capture(function onValueChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[12];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r2 = arg1;
      r3 = {};
      r5 = r1[4];
      r6 = r3;
      r4 = H.spread(r6, r5);
      H.own(r3, "modelEnabled", r2);
      r2 = r1[5];
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.then;
      r1 = make33363(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F25716 · style
  function make25716(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[10];
      r4 = r1.headAction;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[12];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25717 · onPress
  function make25717(env) {
    return H.capture(function onPress() {
      const value = env[13];
      value();
      return void 0;
    }, env);
  }

  // F25718 · keyExtractor
  function make25718(env) {
    return H.capture(function keyExtractor(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F25719 · t1
  function make25719(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = r1.pressed;
      r3 = env.p;
      r1 = r3[10];
      r4 = r1.deviceCard;
      r1 = [];
      r1[0] = r4;
      r4 = {backgroundColor: null};
      r5 = env;
      r5 = r5[0];
      r5 = r5.cardBg;
      r4.backgroundColor = r5;
      r1[1] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[12];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F33360
  function make33360(env) {
    return H.capture(function fn33360(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = [];
      value[0] = get_deviceId;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F33361
  function make33361(env) {
    return H.capture(function fn33361(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F33362
  function make33362(env) {
    return H.capture(function fn33362(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F33363
  function make33363(env) {
    return H.capture(function fn33363(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      if (!(r1)) {
        r3 = env;
        r2 = r3[7];
        r1 = {title: null, message: null};
        r4 = r3[10];
        r1.title = r4;
        r4 = r3[2];
        r3 = "localAgentLearning.switchFailed";
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r1.message = r3;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33364
  function make33364(env) {
    return H.capture(function fn33364() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37220(scope));
    }, env);
  }

  // F33365 · doClear
  function make33365(env) {
    return H.capture(function doClear() {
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

  // F33366 · onPress
  function make33366(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(get_deviceId);
    }, env);
  }

  // F37220 · ?anon_0_
  function make37220(env) {
    return H.capture(function fn37220() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 626; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r16 = 0;
              r15 = "localAgentLearning.clearTitle";
              r14 = void 0;
              r13 = "localAgentLearning.clearMessage";
              r12 = "localAgentLearning.clearAll";
              r5 = 1;
              r11 = env.p;
              r10 = r11.p;
              r9 = true;
              r8 = false;
              if (r17 === r7) { block = 592; continue; }
            case 69:
              handler = 557;
              r2 = r4;
              r1[5] = r4;
              r17 = r1[4];
              if (r16 === r17) { block = 381; continue; }
              if (r5 === r17) { block = 225; continue; }
              if (r4 === r17) { block = 195; continue; }
              if (r3 === r5) { block = 186; continue; }
              if (r3 === r4) { block = 146; continue; }
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[9];
              r17 = Reflect.apply(r17, r14, [r8]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 146:
              handler = 557;
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[9];
              r17 = Reflect.apply(r17, r14, [r8]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 186:
              handler = 557;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 195:
              handler = 557;
              r18 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r16;
              r18 = r18.p;
              r18 = r18[9];
              r18 = Reflect.apply(r18, r14, [r8]);
              throw r17;
            case 225:
              handler = 557;
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 353; continue; }
              r17 = r1[0];
              r17[0] = r0;
              r17 = r17[0];
              if (r17) { block = 270; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 270:
              handler = 557;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[9];
              r17 = Reflect.apply(r17, r14, [r9]);
              r17 = r1[1];
              r1[3] = r5;
              r17 = r17.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[16];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.clearDeviceProfiles;
              r18 = Reflect.apply(r17, r14, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 353:
              handler = 557;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 372:
              handler = 557;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 381:
              handler = 557;
              if (r3 === r5) { block = 548; continue; }
              if (r3 === r4) { block = 529; continue; }
              r1[1] = r11;
              r17 = H.scope(null);
              r1[0] = r17;
              r17[0] = r14;
              r17 = r10[8];
              if (r17) { block = 510; continue; }
              r17 = r10[3];
              r17 = r17.length;
              if (r17 === r16) { block = 510; continue; }
              r18 = r10[6];
              r17 = {title: null, message: null, confirmText: null};
              r19 = r10[2];
              r20 = Reflect.apply(r19, r14, [r15]);
              r17.title = r20;
              r20 = Reflect.apply(r19, r14, [r13]);
              r17.message = r20;
              r19 = Reflect.apply(r19, r14, [r12]);
              r17.confirmText = r19;
              r18 = Reflect.apply(r18, r14, [r17]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 510:
              handler = 557;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 529:
              handler = 557;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 548:
              handler = 557;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 557:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[2] = r17;
              r17 = r1[3];
              if (r16 === r17) { block = 583; continue; }
              r1[4] = r4;
              block = 69; continue;
            case 583:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 592:
              handler = -1;
              if (r3 === r5) { block = 624; continue; }
              if (r3 === r4) { block = 612; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 612:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 624:
              handler = -1;
              throw r0;
            case 626:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2155(void 0);
};
